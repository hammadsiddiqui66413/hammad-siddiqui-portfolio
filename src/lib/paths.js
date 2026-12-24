/** Resolve a /public asset against Vite's BASE_URL so it works locally and under /<repo>/ on GitHub Pages. */
export const withBase = (path) => `${import.meta.env.BASE_URL}${String(path).replace(/^\/+/, '')}`
