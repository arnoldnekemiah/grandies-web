"use client";

import { useLayoutEffect } from "react";

/** Re-applies what `platformScript` set on <html>. In development, React's
 *  Strict Mode remount resets <html> to the attributes in the JSX, which
 *  clears it; in production this does nothing new. */
export function PlatformAttribute() {
  useLayoutEffect(() => {
    if (/Windows/.test(navigator.userAgent)) document.documentElement.setAttribute("data-os", "windows");
  }, []);
  return null;
}
