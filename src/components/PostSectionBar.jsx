import { useEffect, useState } from 'react';

// Keeps the section you are reading visible at the top once its heading has
// scrolled off screen. Hidden while the heading itself is still in view.
export default function PostSectionBar({ bodyRef, slug }) {
  const [label, setLabel] = useState(null);

  useEffect(() => {
    const el = bodyRef.current;
    if (!el) return;
    const headings = Array.from(el.querySelectorAll('h2'));

    const onScroll = () => {
      let current = null;
      headings.forEach((h) => {
        if (h.getBoundingClientRect().bottom < 0) {
          current = h.innerText.replace('↑ contents', '').trim();
        }
      });
      setLabel(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [bodyRef, slug]);

  if (!label) return null;
  return <div className="section-bar">{label}</div>;
}
