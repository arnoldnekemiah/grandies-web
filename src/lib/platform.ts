/** The platforms Grandie Chess is released for. */
export type Platform = "mac" | "windows";

export const platformNames: Record<Platform, string> = { mac: "macOS", windows: "Windows" };

/** Marks <html> with data-os="windows" for visitors on Windows, which the
 *  `win:` Tailwind variant (globals.css) uses to show them the Windows
 *  download. Everyone else, including Linux and phones, sees the macOS one,
 *  with a link to the other. It runs inline in <head>, before first paint,
 *  because the page is prerendered and can't know the visitor's system. */
export const platformScript = `if(/Windows/.test(navigator.userAgent))document.documentElement.setAttribute("data-os","windows")`;
