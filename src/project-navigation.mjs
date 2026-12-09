export function projectHref(id) {
  return `#/projets/${encodeURIComponent(id)}`;
}

export function projectFromHash(hash, projects) {
  const match = /^#\/projets\/([^/?#]+)\/?$/.exec(hash);
  if (!match) return null;
  try {
    const id = decodeURIComponent(match[1]);
    return projects.some((project) => project.id === id) ? id : null;
  } catch { return null; }
}
