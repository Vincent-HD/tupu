import { useEffect } from "react";

export const useWakeLock = (active: boolean) => {
  useEffect(() => {
    if (!active || !("wakeLock" in navigator)) return;
    let sentinel: WakeLockSentinel | undefined;
    let cancelled = false;
    const acquire = () => {
      if (cancelled || document.visibilityState !== "visible") return;
      if (sentinel && !sentinel.released) return;
      navigator.wakeLock.request("screen").then(
        (lock) => {
          if (cancelled) {
            void lock.release();
            return;
          }
          sentinel = lock;
          // The system can drop the lock while the page stays visible (iOS does).
          lock.addEventListener("release", acquire, { once: true });
        },
        () => undefined,
      );
    };
    acquire();
    document.addEventListener("visibilitychange", acquire);
    return () => {
      cancelled = true;
      document.removeEventListener("visibilitychange", acquire);
      void sentinel?.release();
    };
  }, [active]);
};
