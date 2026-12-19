import { useLayoutEffect } from 'react';

export default function useReveal() {
  useLayoutEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(({ target, isIntersecting }) => {
          if (isIntersecting) {
            target.classList.remove('awaiting-reveal');
            observer.unobserve(target);
          }
        });
      },
      { rootMargin: '0px 0px -6% 0px' },
    );

    // Opt in after mounting so unobserved or replaced content is always readable.
    const elements = document.querySelectorAll('.reveal');
    elements.forEach((element) => {
      element.classList.add('awaiting-reveal');
      observer.observe(element);
    });
    return () => {
      observer.disconnect();
      elements.forEach((element) => element.classList.remove('awaiting-reveal'));
    };
  }, []);
}
