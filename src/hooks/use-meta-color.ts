import * as React from "react";

export function useMetaColor() {
  const setMetaColor = React.useCallback((color: string) => {
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", color);
  }, []);

  return {
    setMetaColor,
  };
}
