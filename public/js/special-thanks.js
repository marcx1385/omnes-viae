(function () {
  const reducedMotion =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!("IntersectionObserver" in window) || reducedMotion) return;

  const observer = new IntersectionObserver(
    (entries, currentObserver) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        entry.target.classList.add("is-visible");
        currentObserver.unobserve(entry.target);
      });
    },
    { threshold: 0.2 }
  );

  document.documentElement.classList.add("js");

  function observeItems() {
    const items = document.querySelectorAll(".thanks-item");

    if (items.length === 0) {
      document.documentElement.classList.remove("js");
      return;
    }

    items.forEach((item) => observer.observe(item));
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", observeItems, { once: true });
  } else {
    observeItems();
  }
})();
