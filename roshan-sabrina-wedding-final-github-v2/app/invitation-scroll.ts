import type { MouseEvent } from "react";

let cancelScroll: (() => void) | undefined;

export function scrollToInvitation(event: MouseEvent<HTMLAnchorElement>) {
  if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const target = document.getElementById("celebration");
  if (!target) return;
  event.preventDefault();
  cancelScroll?.();
  const start = window.scrollY;
  const margin = parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
  const end = Math.min(start + target.getBoundingClientRect().top - margin,
    document.documentElement.scrollHeight - window.innerHeight);
  window.history.replaceState(window.history.state, "", "#celebration");
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    window.scrollTo({ top: end, behavior: "instant" });
    return;
  }
  let frame = 0;
  let started: number | undefined;
  const stop = () => {
    cancelAnimationFrame(frame);
    window.removeEventListener("wheel", stop);
    window.removeEventListener("touchstart", stop);
    window.removeEventListener("keydown", stop);
    cancelScroll = undefined;
  };
  cancelScroll = stop;
  window.addEventListener("wheel", stop, { passive: true });
  window.addEventListener("touchstart", stop, { passive: true });
  window.addEventListener("keydown", stop);
  const animate = (now: number) => {
    started ??= now;
    const progress = Math.min((now - started) / 1400, 1);
    const eased = progress * progress * (3 - 2 * progress);
    window.scrollTo({ top: start + (end - start) * eased, behavior: "instant" });
    if (progress < 1) frame = requestAnimationFrame(animate);
    else stop();
  };
  frame = requestAnimationFrame(animate);
}
