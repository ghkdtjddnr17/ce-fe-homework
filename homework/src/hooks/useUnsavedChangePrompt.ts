"use client";

import { useEffect } from "react";

export function useUnsavedChangePrompt(enabled: boolean, message = "작성 중인 내용이 있습니다. 페이지를 떠나시겠습니까?") {
  useEffect(() => {
    const beforeUnload = (e: BeforeUnloadEvent) => {
      if (!enabled) return;
      e.preventDefault();
      e.returnValue = message;
    };

    const onClickCapture = (e: MouseEvent) => {
      if (!enabled) return;

      const path: EventTarget[] = (e.composedPath && e.composedPath()) || [];
      let anchor: HTMLAnchorElement | null = null;
      for (const el of path) {
        if ((el as HTMLElement)?.tagName === "A") {
          anchor = el as HTMLAnchorElement;
          break;
        }
      }
      if (!anchor) return;
      if (anchor.hasAttribute("download")) return;
      const href = anchor.getAttribute("href") || "";
      if (!href || href.startsWith("#")) return;
      const proceed = confirm(message);
      if (!proceed) {
        e.preventDefault();
        e.stopPropagation();
      }
    };

    const onPopState = (e: PopStateEvent) => {
      if (!enabled) return;
      const proceed = confirm(message);
      if (!proceed) {
        history.pushState(null, "", window.location.href);
      }
    };

    window.addEventListener("beforeunload", beforeUnload);
    document.addEventListener("click", onClickCapture, true);
 
    history.pushState(null, "", window.location.href);
    window.addEventListener("popstate", onPopState);

    return () => {
      window.removeEventListener("beforeunload", beforeUnload);
      document.removeEventListener("click", onClickCapture, true);
      window.removeEventListener("popstate", onPopState);
    };
  }, [enabled, message]);
}

