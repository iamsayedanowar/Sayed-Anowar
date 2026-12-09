import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import type { SoundAsset } from "@/lib/soundcn/sound-types";

type EffectEntry = {
  deps?: unknown[];
  cleanup?: () => void;
};

const hookState = {
  slots: [] as unknown[],
  index: 0,
  pendingEffects: [] as Array<() => void>,
  effectCleanups: new Map<number, EffectEntry>(),
  reset() {
    this.slots = [];
    this.index = 0;
    this.pendingEffects = [];
    this.effectCleanups.clear();
  },
  flushEffects() {
    while (this.pendingEffects.length > 0) {
      const run = this.pendingEffects.shift();
      run?.();
    }
  },
  unmount() {
    for (const entry of this.effectCleanups.values()) {
      entry.cleanup?.();
    }
    this.effectCleanups.clear();
  },
};

function depsChanged(prev?: unknown[], next?: unknown[]) {
  if (!prev || !next) return true;
  if (prev.length !== next.length) return true;
  return next.some((item, i) => !Object.is(item, prev[i]));
}

vi.mock("react", () => ({
  useState: <T>(initial: T | (() => T)) => {
    const i = hookState.index++;
    if (!(i in hookState.slots)) {
      hookState.slots[i] =
        typeof initial === "function" ? (initial as () => T)() : initial;
    }
    const setState = (next: T | ((prev: T) => T)) => {
      hookState.slots[i] =
        typeof next === "function"
          ? (next as (prev: T) => T)(hookState.slots[i] as T)
          : next;
    };
    return [hookState.slots[i] as T, setState] as const;
  },
  useRef: <T>(initial: T) => {
    const i = hookState.index++;
    if (!(i in hookState.slots)) {
      hookState.slots[i] = { current: initial };
    }
    return hookState.slots[i] as { current: T };
  },
  useCallback: <T extends (...args: never[]) => unknown>(
    fn: T,
    deps: unknown[],
  ) => {
    const i = hookState.index++;
    const prev = hookState.slots[i] as { fn: T; deps: unknown[] } | undefined;
    if (!prev || depsChanged(prev.deps, deps)) {
      hookState.slots[i] = { fn, deps };
    }
    return (hookState.slots[i] as { fn: T }).fn;
  },
  useEffect: (fn: () => void | (() => void), deps?: unknown[]) => {
    const i = hookState.index++;
    const prev = hookState.effectCleanups.get(i);
    if (!prev || depsChanged(prev.deps, deps)) {
      hookState.pendingEffects.push(() => {
        prev?.cleanup?.();
        const cleanup = fn();
        hookState.effectCleanups.set(i, {
          deps,
          cleanup: typeof cleanup === "function" ? cleanup : undefined,
        });
      });
    }
  },
}));

vi.mock("motion/react", () => ({
  useReducedMotion: () => false,
}));

const mockDecodeAudioData = vi.fn();
const mockGetAudioContext = vi.fn();
vi.mock("@/lib/soundcn/sound-engine", () => ({
  decodeAudioData: (uri: string) => mockDecodeAudioData(uri),
  getAudioContext: () => mockGetAudioContext(),
}));

import { useSound } from "./use-sound";

type MockSource = {
  buffer: AudioBuffer | null;
  playbackRate: { value: number };
  onended: (() => void) | null;
  connect: ReturnType<typeof vi.fn>;
  start: ReturnType<typeof vi.fn>;
  stop: ReturnType<typeof vi.fn>;
};

function createMockContext(state: AudioContextState = "running") {
  const sources: MockSource[] = [];
  let resolveResume: (() => void) | null = null;
  const resume = vi.fn(
    () =>
      new Promise<void>((resolve) => {
        resolveResume = resolve;
      }),
  );

  const ctx = {
    state,
    destination: {},
    resume,
    createGain: vi.fn(() => ({
      gain: { value: 1 },
      connect: vi.fn(),
    })),
    createBufferSource: vi.fn(() => {
      const source: MockSource = {
        buffer: null,
        playbackRate: { value: 1 },
        onended: null,
        connect: vi.fn(),
        start: vi.fn(),
        stop: vi.fn(),
      };
      sources.push(source);
      return source;
    }),
  };

  return {
    ctx,
    sources,
    resolveResume: () => resolveResume?.(),
  };
}

function makeAsset(dataUri = "data:audio/mpeg;base64,AAA"): SoundAsset {
  return {
    name: "click",
    dataUri,
    duration: 0.01,
    format: "mp3",
    license: "CC0",
    author: "Test",
  };
}

function renderUseSound(
  sound: SoundAsset,
  options?: Parameters<typeof useSound>[1],
) {
  hookState.index = 0;
  // eslint-disable-next-line react-hooks/rules-of-hooks
  const res = useSound(sound, options);
  hookState.flushEffects();
  return res;
}

describe("useSound", () => {
  beforeEach(() => {
    hookState.reset();
    vi.clearAllMocks();
    vi.stubGlobal("AudioContext", class {});
  });

  afterEach(() => {
    hookState.unmount();
    vi.unstubAllGlobals();
  });

  it("keeps isPlaying true until all overlapping sources finish", async () => {
    const { ctx, sources } = createMockContext("running");
    mockGetAudioContext.mockReturnValue(ctx);
    mockDecodeAudioData.mockResolvedValue({ duration: 0.05 } as AudioBuffer);

    const sound = makeAsset();
    const [play] = renderUseSound(sound);
    await Promise.resolve();

    play();
    play();
    expect(sources).toHaveLength(2);

    let [, controls] = renderUseSound(sound);
    expect(controls.isPlaying).toBe(true);

    sources[0].onended?.();
    [, controls] = renderUseSound(sound);
    expect(controls.isPlaying).toBe(true);

    sources[1].onended?.();
    [, controls] = renderUseSound(sound);
    expect(controls.isPlaying).toBe(false);
  });

  it("clears the cached buffer immediately when sound.dataUri changes", async () => {
    const { ctx, sources } = createMockContext("running");
    mockGetAudioContext.mockReturnValue(ctx);
    mockDecodeAudioData.mockResolvedValueOnce({
      duration: 0.05,
    } as AudioBuffer);

    const [play] = renderUseSound(makeAsset("data:audio/mpeg;base64,ONE"));
    await Promise.resolve();

    let rejectSecond: (err: Error) => void = () => {};
    mockDecodeAudioData.mockReturnValueOnce(
      new Promise<AudioBuffer>((_, reject) => {
        rejectSecond = reject;
      }),
    );

    const [playNext] = renderUseSound(makeAsset("data:audio/mpeg;base64,TWO"));
    playNext();
    expect(sources).toHaveLength(0);
    play();
    expect(sources).toHaveLength(0);

    rejectSecond(new Error("decode failed"));
    await Promise.resolve();
  });

  it("skips suspended playback if stop() or unmount runs before resume resolves", async () => {
    const { ctx, sources, resolveResume } = createMockContext("suspended");
    mockGetAudioContext.mockReturnValue(ctx);
    mockDecodeAudioData.mockResolvedValue({ duration: 0.05 } as AudioBuffer);

    const sound = makeAsset();
    const [play, controls] = renderUseSound(sound);
    await Promise.resolve();

    play();
    expect(ctx.resume).toHaveBeenCalledTimes(1);
    controls.stop();

    resolveResume();
    await Promise.resolve();
    expect(sources).toHaveLength(0);

    play();
    expect(ctx.resume).toHaveBeenCalledTimes(2);
    hookState.unmount();

    resolveResume();
    await Promise.resolve();
    expect(sources).toHaveLength(0);
  });
});
