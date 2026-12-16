"use client";

import { useEffect, useRef, useState } from "react";
import { Check } from "@/components/ui/icons";

/**
 * Turns every `mailto:` link on the site into "copy the address".
 *
 * A mailto: click hands off to whatever mail app the operating system has
 * registered, and on most of the devices this site's visitors use (school
 * Chromebooks, phones browsing in an in-app browser, desktops with webmail
 * only) there is none, so the click does nothing at all. Copying the address
 * works everywhere and says so, with a small "Copied!" pop-up next to the
 * link that was clicked.
 *
 * It is one document-level listener rather than a prop on each link, so a
 * mailto: added anywhere later gets the same behaviour without anyone having
 * to remember to wire it up. The links keep their real `href`: without
 * JavaScript, or on right-click → "Copy email address", they still work the
 * way they always did.
 */

export type ParsedMailto = { address: string; subject: string | null };

/** Splits a mailto: href into its address and (decoded) subject line. */
export function parseMailto(href: string): ParsedMailto | null {
  if (!/^mailto:/i.test(href)) return null;
  const [rawAddress, query = ""] = href.slice("mailto:".length).split("?");
  const address = decodeURIComponent(rawAddress).trim();
  if (!address) return null;
  const subject = new URLSearchParams(query).get("subject");
  return { address, subject: subject?.trim() || null };
}

/**
 * Clipboard API first; the hidden-textarea fallback covers insecure contexts
 * (a plain-http preview) and browsers that refuse the async API.
 */
async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Fall through to the legacy path.
  }
  try {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand("copy");
    area.remove();
    return ok;
  } catch {
    return false;
  }
}

type Toast = ParsedMailto & {
  id: number;
  ok: boolean;
  x: number;
  y: number;
  /** Rendered under the link instead of above it (link is near the top). */
  below: boolean;
};

const TOAST_HALF_WIDTH = 140;

export function MailtoCopy() {
  const [toast, setToast] = useState<Toast | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => {
    const onClick = async (event: MouseEvent) => {
      // Leave modified clicks and anything another handler already claimed
      // to the browser.
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }
      const target = event.target;
      if (!(target instanceof Element)) return;
      const link = target.closest<HTMLAnchorElement>('a[href^="mailto:" i]');
      if (!link) return;
      const parsed = parseMailto(link.getAttribute("href") ?? "");
      if (!parsed) return;

      event.preventDefault();
      const ok = await copyText(parsed.address);

      const rect = link.getBoundingClientRect();
      const below = rect.top < 96;
      const x = Math.min(
        Math.max(rect.left + rect.width / 2, TOAST_HALF_WIDTH + 8),
        window.innerWidth - TOAST_HALF_WIDTH - 8
      );
      setToast({
        ...parsed,
        ok,
        id: Date.now(),
        x,
        y: below ? rect.bottom : rect.top,
        below,
      });
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setToast(null), parsed.subject ? 4000 : 2200);
    };

    const dismiss = () => setToast(null);
    document.addEventListener("click", onClick);
    window.addEventListener("scroll", dismiss, { passive: true });
    return () => {
      document.removeEventListener("click", onClick);
      window.removeEventListener("scroll", dismiss);
      clearTimeout(timer.current);
    };
  }, []);

  return (
    <>
      {toast ? (
        <div
          key={toast.id}
          aria-hidden="true"
          data-testid="mailto-toast"
          className="pointer-events-none fixed z-[60] w-max max-w-[280px] rounded-[4px] border border-court/50 bg-ink px-3.5 py-2.5 text-paper shadow-[var(--shadow-lift)] motion-safe:animate-in motion-safe:fade-in motion-safe:zoom-in-95 motion-safe:duration-200"
          style={{
            left: toast.x,
            top: toast.y,
            transform: toast.below
              ? "translate(-50%, 10px)"
              : "translate(-50%, calc(-100% - 10px))",
          }}
        >
          <p className="flex items-center gap-1.5 text-sm font-semibold">
            {toast.ok ? (
              <>
                <Check className="size-4 text-court" />
                Copied!
              </>
            ) : (
              "Copy this address:"
            )}
          </p>
          <p className="mt-0.5 font-mono text-xs text-paper/70 break-all">{toast.address}</p>
          {toast.subject ? (
            <p className="mt-1.5 text-xs leading-snug text-paper/60">
              Subject: <span className="text-paper">{toast.subject}</span>
            </p>
          ) : null}
        </div>
      ) : null}

      {/* What a screen reader hears. The visual pop-up is aria-hidden so the
          confirmation is announced once, from a polite live region. */}
      <span role="status" aria-live="polite" className="sr-only">
        {toast
          ? toast.ok
            ? `${toast.address} copied to the clipboard${
                toast.subject ? `. Suggested subject: ${toast.subject}` : ""
              }`
            : `Could not copy automatically. The address is ${toast.address}`
          : ""}
      </span>
    </>
  );
}
