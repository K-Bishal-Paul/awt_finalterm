const GRADIENTS = [
  ['#6366f1', '#8b5cf6'],
  ['#0ea5e9', '#0369a1'],
  ['#14b8a6', '#0f766e'],
  ['#f59e0b', '#b45309'],
  ['#f472b6', '#be185d'],
  ['#22c55e', '#15803d'],
];

const escapeXml = (value) =>
  value.replace(
    /[<>&'"]/g,
    (character) =>
      ({
        '<': '&lt;',
        '>': '&gt;',
        '&': '&amp;',
        "'": '&apos;',
        '"': '&quot;',
      })[character]
  );

const hashName = (name) =>
  [...name].reduce((hash, character) => (hash * 31 + character.charCodeAt(0)) % 100000, 7);

/**
 * Builds a self-contained SVG avatar (data URI) from a student's name.
 * Used for students added at runtime so nothing depends on a file server.
 */
export const createAvatar = (name) => {
  const words = name.trim().split(/\s+/).filter(Boolean);
  const initials =
    escapeXml(
      words
        .slice(0, 2)
        .map((word) => word[0].toUpperCase())
        .join('')
    ) || '?';

  const [from, to] = GRADIENTS[hashName(name) % GRADIENTS.length];

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 200 200"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${from}"/><stop offset="1" stop-color="${to}"/></linearGradient></defs><rect width="200" height="200" fill="url(#g)"/><circle cx="162" cy="34" r="64" fill="#ffffff" opacity="0.12"/><circle cx="28" cy="182" r="52" fill="#000000" opacity="0.08"/><text x="50%" y="53%" dominant-baseline="middle" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="74" font-weight="700" fill="#ffffff">${initials}</text></svg>`;

  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
};
