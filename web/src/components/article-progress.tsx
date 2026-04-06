"use client";

import { useEffect, useState } from "react";

export function ArticleProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    function updateProgress() {
      const article = document.querySelector(".article-shell");
      if (!article) {
        setProgress(0);
        return;
      }

      const rect = article.getBoundingClientRect();
      const articleTop = rect.top + window.scrollY;
      const articleHeight = article.scrollHeight;
      const viewportHeight = window.innerHeight;
      const totalScrollable = Math.max(articleHeight - viewportHeight * 0.6, 1);
      const current = Math.min(
        Math.max(window.scrollY - articleTop + viewportHeight * 0.2, 0),
        totalScrollable,
      );
      setProgress(current / totalScrollable);
    }

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);

    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, []);

  return (
    <div aria-hidden="true" className="article-progress">
      <span className="article-progress__bar" style={{ transform: `scaleX(${progress})` }} />
    </div>
  );
}
