import { useEffect, useState } from 'react';

// Keeps the section you are reading visible at the top once its heading has
// scrolled off screen. Hidden while the heading itself is still in view, and
// clicking it jumps back to the start of that section.
export default function PostSectionBar({ bodyRef, slug }) {
  const [current, setCurrent] = useState(null);

  useEffect(() => {
    const el = bodyRef.current;
    if (!el) return;
    const headings = Array.from(el.querySelectorAll('h2'));

    const onScroll = () => {
      let active = null;
      headings.forEach((h) => {
        if (h.getBoundingClientRect().top <= 4) active = h;
      });
      setCurrent(active);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [bodyRef, slug]);

  if (!current) return null;
  return (
    <button
      type="button"
      className="section-bar"
      title="Jump to the start of this section"
      onClick={() => current.scrollIntoView({ behavior: 'smooth', block: 'start' })}
    >
      {current.innerText.replace('↑ contents', '').trim()}
    </button>
  );
}
