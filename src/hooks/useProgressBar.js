import { useLayoutEffect, useRef } from 'react';
import { useScroll } from 'framer-motion';

// Only update the bar, keeping scroll events out of the React render cycle.
export default function useProgressBar(axis, options, complete = false) {
  const bar = useRef(null);
  const { scrollYProgress } = useScroll(options);
  useLayoutEffect(() => {
    const element = bar.current;
    const update = value => { element.style.transform = 'scale' + axis + '(' + value + ')'; };
    update(complete ? 1 : scrollYProgress.get());
    if (!complete) return scrollYProgress.on('change', update);
  }, [axis, complete, scrollYProgress]);
  return bar;
}
