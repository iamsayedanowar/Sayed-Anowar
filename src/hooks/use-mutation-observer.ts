import { useEffect, useRef } from "react";

const DEFAULT_OPTIONS: MutationObserverInit = {
  attributes: true,
  characterData: true,
  childList: true,
  subtree: true,
};

export const useMutationObserver = (
  ref: React.RefObject<HTMLElement | null>,
  callback: MutationCallback,
  options: MutationObserverInit = DEFAULT_OPTIONS,
) => {
  const callbackRef = useRef(callback);

  useEffect(() => {
    callbackRef.current = callback;
  });

  useEffect(() => {
    const target = ref.current;
    if (!target) return;

    const observer = new MutationObserver((mutations, obs) => {
      callbackRef.current(mutations, obs);
    });
    observer.observe(target, options);
    return () => observer.disconnect();
  }, [ref, options]);
};
