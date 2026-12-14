import { useState } from "react";
import { AlertCircle, CheckCircle2, Download, Loader2 } from "lucide-react";

interface ApkDownloadButtonProps {
  apkUrl: string;
  fileName: string;
  label: string;
  variant?: "primary" | "dark" | "outline";
  className?: string;
  fullWidth?: boolean;
}

type DownloadState = "idle" | "checking" | "started" | "missing";

export function ApkDownloadButton({
  apkUrl,
  fileName,
  label,
  variant = "primary",
  className = "",
  fullWidth = false,
}: ApkDownloadButtonProps) {
  const [status, setStatus] = useState<DownloadState>("idle");
  const isExternal = /^https?:\/\//i.test(apkUrl);

  async function handleDownloadClick(e: React.MouseEvent<HTMLAnchorElement>) {
    // External CDN / R2 / Blob URLs trigger native download/navigation directly
    if (isExternal) {
      setStatus("started");
      window.setTimeout(() => setStatus("idle"), 3500);
      return;
    }

    // For local /downloads/*.apk paths, verify the binary is present and not Vite SPA HTML fallback
    e.preventDefault();
    if (status === "checking") return;

    setStatus("checking");
    try {
      const response = await fetch(apkUrl, { method: "HEAD" });
      const contentType = response.headers.get("content-type") || "";
      const isHtmlFallback = contentType.includes("text/html");

      if (!response.ok || isHtmlFallback) {
        setStatus("missing");
        return;
      }

      // Valid binary present — trigger native browser download
      const tempAnchor = document.createElement("a");
      tempAnchor.href = apkUrl;
      tempAnchor.setAttribute("download", fileName);
      document.body.appendChild(tempAnchor);
      tempAnchor.click();
      document.body.removeChild(tempAnchor);

      setStatus("started");
      window.setTimeout(() => setStatus("idle"), 4000);
    } catch {
      setStatus("missing");
    }
  }

  const variantClasses = {
    primary:
      "bg-[#C84B31] text-white hover:bg-[#B23E26] shadow-[0_12px_30px_-10px_rgba(200,75,49,0.55)]",
    dark: "bg-[#171514] text-white hover:bg-[#2C2826] shadow-[0_12px_28px_-12px_rgba(23,21,20,0.45)]",
    outline:
      "border border-[#171514]/20 bg-white text-[#171514] hover:border-[#171514] hover:bg-[#F7F5F0]",
  }[variant];

  return (
    <div className={fullWidth ? "w-full" : "inline-block"}>
      <a
        href={apkUrl}
        download={fileName}
        onClick={handleDownloadClick}
        className={`group inline-flex items-center justify-center gap-2.5 rounded-full px-6 py-3.5 text-sm font-semibold tracking-tight transition-all duration-300 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C84B31] ${
          fullWidth ? "w-full" : ""
        } ${variantClasses} ${className}`}
      >
        {status === "checking" ? (
          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
        ) : status === "started" ? (
          <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
        ) : (
          <Download
            className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5"
            aria-hidden="true"
          />
        )}
        <span>
          {status === "checking"
            ? "Preparing APK..."
            : status === "started"
            ? "Download Started"
            : label}
        </span>
      </a>

      {status === "missing" && (
        <div
          role="status"
          className="mt-3 flex items-start gap-2 rounded-xl border border-[#C84B31]/25 bg-[#F8E7E2]/70 px-3.5 py-2.5 text-xs leading-relaxed text-[#5D291E]"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#C84B31]" />
          <span>
            APK binary not uploaded yet at{" "}
            <code className="rounded bg-white/80 px-1 py-0.5 font-mono text-[11px]">
              public{apkUrl}
            </code>
            . Place the release APK there or configure its CDN URL in{" "}
            <code className="rounded bg-white/80 px-1 py-0.5 font-mono text-[11px]">
              src/config/links.ts
            </code>
            .
          </span>
        </div>
      )}
    </div>
  );
}
