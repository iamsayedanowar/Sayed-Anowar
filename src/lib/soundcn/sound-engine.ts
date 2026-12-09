let audioContext: AudioContext | null = null;
const bufferCache = new Map<string, Promise<AudioBuffer>>();

export function getAudioContext(): AudioContext {
  if (!audioContext) {
    audioContext = new AudioContext();
  }
  return audioContext;
}

export function decodeAudioData(dataUri: string): Promise<AudioBuffer> {
  const cached = bufferCache.get(dataUri);
  if (cached) return cached;

  const ctx = getAudioContext();

  const promise = (async () => {
    let arrayBuffer: ArrayBuffer;

    if (dataUri.startsWith("data:")) {
      const base64 = dataUri.split(",")[1] ?? "";
      const binaryString = atob(base64);
      const bytes = new Uint8Array(binaryString.length);
      for (let i = 0; i < binaryString.length; i++) {
        bytes[i] = binaryString.charCodeAt(i);
      }
      arrayBuffer = bytes.buffer.slice(0);
    } else {
      const response = await fetch(dataUri);
      if (!response.ok) {
        throw new Error(
          `Failed to fetch audio from ${dataUri}: ${response.statusText}`,
        );
      }
      arrayBuffer = await response.arrayBuffer();
    }

    return ctx.decodeAudioData(arrayBuffer.slice(0));
  })().catch((err) => {
    bufferCache.delete(dataUri);
    throw err;
  });

  bufferCache.set(dataUri, promise);
  return promise;
}
