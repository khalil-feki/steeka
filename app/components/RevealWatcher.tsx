"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function RevealWatcher() {
  const pathname = usePathname();

  useEffect(() => {
    let observer: IntersectionObserver | null = null;

    function initObserver() {
      const elements = document.querySelectorAll(".reveal:not(.visible)");
      if (elements.length === 0) return;

      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("visible");
              observer?.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.1 }
      );

      elements.forEach((el) => observer?.observe(el));
    }

    initObserver();

    // Re-check for new elements when DOM changes (debounced for performance)
    let timeout: NodeJS.Timeout;
    const mutationObserver = new MutationObserver(() => {
      clearTimeout(timeout);
      timeout = setTimeout(() => {
        initObserver();
      }, 500); // Only run every 500ms at most
    });

    mutationObserver.observe(document.body, {
      childList: true,
      subtree: true
    });

    return () => {
      observer?.disconnect();
      mutationObserver.disconnect();
    };
  }, [pathname]);

  return null;
}
