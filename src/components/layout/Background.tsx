/**
 * Quiet, static backdrop: solid --bg plus a single very subtle radial vignette
 * (~4% accent) anchored top-center. No motion, no particles — it recedes.
 */
export function Background() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 bg-bg"
      style={{
        backgroundImage:
          "radial-gradient(60rem 36rem at 50% -8%, color-mix(in srgb, var(--primary) 5%, transparent), transparent 70%)",
      }}
    />
  );
}

export default Background;
