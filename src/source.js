// Work out which post a selection came from.

const POST = 'article[data-testid="tweet"]';
const X_HOSTS = /^(?:www\.|mobile\.|m\.)?(?:x|twitter)\.com$/i;
const USER_STATUS = /^\/(\w{1,15})\/status\/(\d+)/;
const ANON_STATUS = /^\/i\/(?:web\/)?status\/(\d+)/;

function asElement(node) {
  if (!node) return null;
  return node.nodeType === 1 ? node : node.parentElement;
}

export function normalizePostUrl(href, base = 'https://x.com/') {
  let url;
  try { url = new URL(String(href || ''), base); } catch { return null; }
  if (!X_HOSTS.test(url.hostname)) return null;
  const user = USER_STATUS.exec(url.pathname);
  if (user) return { url: `https://x.com/${user[1]}/status/${user[2]}`, author: user[1] };
  const anon = ANON_STATUS.exec(url.pathname);
  if (anon) return { url: `https://x.com/i/status/${anon[1]}`, author: '' };
  return null;
}

// X renders quoted posts as <div role="link" tabindex="0"> inside the outer
// <article data-testid="tweet"> (not as a nested <article>).
export function quotedPostOf(node, post) {
  let el = asElement(node);
  while (el && el !== post) {
    if (el.tagName !== 'A'
      && el.getAttribute?.('role') === 'link'
      && el.querySelector?.('[data-testid="User-Name"], [data-testid="tweetText"]')) {
      return el;
    }
    el = el.parentElement;
  }
  return null;
}

function pickStatusLink(links, base) {
  for (const link of links) {
    const hit = normalizePostUrl(link.getAttribute('href'), base);
    if (hit) return hit;
  }
  return null;
}

export function findPostSource(node, doc = asElement(node)?.ownerDocument || document) {
  const base = doc.defaultView?.location?.href || 'https://x.com/';
  const start = asElement(node);
  const post = start?.closest(POST);
  if (post) {
    // If the selection is inside a quoted post (<div role="link">), use the
    // quoted post's own status link when present; otherwise fall back to the
    // outer post below.
    const quote = quotedPostOf(start, post);
    if (quote) {
      const qLinks = [...quote.querySelectorAll('a[href*="/status/"]')];
      const qHit = pickStatusLink(qLinks.filter((l) => l.querySelector('time')), base)
        || pickStatusLink(qLinks.filter((l) => !l.closest('[data-testid="tweetText"]')), base);
      if (qHit) return qHit;
    }

    const ownLinks = [...post.querySelectorAll('a[href*="/status/"]')].filter(
      (l) => l.closest(POST) === post && !quotedPostOf(l, post)
    );
    // Prefer the post's own timestamp link (<a href=".../status/..."><time>):
    // on /status/ detail pages it sits below the text and any quoted post.
    const hit = pickStatusLink(ownLinks.filter((l) => l.querySelector('time') && !l.closest('[data-testid="tweetText"]')), base)
      || pickStatusLink(ownLinks.filter((l) => !l.closest('[data-testid="tweetText"]')), base);
    if (hit) return hit;
  }
  return normalizePostUrl(base, base) || { url: '', author: '' };
}
