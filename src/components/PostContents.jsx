import { useEffect } from 'react';

// Adds a small "↑ contents" control to every section heading, so a reader who jumped
// into a section can click it again to get back to the contents list. Posts opt in
// with `contents: true` in their front matter; the list itself is plain markdown
// (`<p id="contents">` plus links to #slugs), falling back to the top of the post.
export default function PostContents({ bodyRef, slug }) {
  useEffect(() => {
    const el = bodyRef.current;
    if (!el) return;
    const back = el.querySelector('#contents') || el;

    el.querySelectorAll('h2').forEach((heading) => {
      if (heading.id === 'contents' || heading.querySelector('.to-contents')) return;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'to-contents';
      btn.textContent = '↑ contents';
      btn.title = 'Back to contents';
      btn.addEventListener('click', () => {
        back.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
      heading.appendChild(btn);
    });
  }, [bodyRef, slug]);

  return null;
}
