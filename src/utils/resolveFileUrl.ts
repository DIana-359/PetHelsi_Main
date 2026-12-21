const ABSOLUTE_URL = /^(https?:|blob:|data:)/;

/**
 * Builds a loadable URL from the relative path the backend returns while it
 * stores files locally (`app.storage.provider=local`). Absolute URLs pass
 * through untouched, so moving back to S3 needs no change here.
 */
export function resolveFileUrl(path?: string | null): string | null {
  if (!path) return null;
  if (ABSOLUTE_URL.test(path)) return path;

  const base = process.env.NEXT_PUBLIC_BACKEND_URL?.replace(/\/+$/, "");
  if (!base) return null;

  const normalized = path.startsWith("/") ? path : `/${path}`;
  // Pet avatars arrive prefixed with `/uploads`, owner avatars don't.
  const withRoot = normalized.startsWith("/uploads")
    ? normalized
    : `/uploads${normalized}`;

  return `${base}/api${withRoot}`;
}
