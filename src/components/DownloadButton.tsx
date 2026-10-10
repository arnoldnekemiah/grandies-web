import { site } from "@/lib/site";
import { DownloadIcon } from "./icons";

/** Links straight to the DMG of the newest published GitHub release. */
export function DownloadButton({ size = "lg" }: { size?: "sm" | "lg" }) {
  const large = size === "lg";
  return (
    <a
      href={site.downloadUrl}
      className={`inline-flex items-center justify-center gap-2 rounded-xl bg-grandie-deep font-semibold text-white shadow-[0_8px_30px_-8px_rgb(228_32_45/0.6)] transition hover:bg-grandie active:bg-grandie-darker ${
        large ? "h-13 px-6 text-base" : "h-9 px-3.5 text-sm"
      }`}
    >
      <DownloadIcon className={large ? "size-5" : "size-4"} />
      {large ? "Download for macOS" : "Download"}
    </a>
  );
}

/** "v0.1.0 · Universal · macOS 13+" under the main download buttons. */
export function ReleaseFacts() {
  return (
    <p className="text-sm text-muted">
      v{site.version} · Universal (Apple Silicon and Intel) · macOS {site.minMacOS}+
    </p>
  );
}
