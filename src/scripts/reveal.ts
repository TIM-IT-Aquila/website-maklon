export function observeReveal(elements: Iterable<HTMLElement>) {
  if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches)
    return;

  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      observer.unobserve(entry.target);
      entry.target.animate(
        [
          { transform: "translateY(16px)", opacity: 0.3 },
          { transform: "none", opacity: 1 },
        ],
        { duration: 400, easing: "ease-out" },
      );
    }
  });
  for (const element of elements) observer.observe(element);
}
