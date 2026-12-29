// Resizes images with Cloudflare Image Transformations, which only work on the jasonthorsness.com
// zone. Set NEXT_PUBLIC_RAW_IMAGES=true to serve originals elsewhere (e.g. workers.dev previews).
const raw =
  process.env.NODE_ENV === "development" || process.env["NEXT_PUBLIC_RAW_IMAGES"] === "true";

export default function imageLoader({
  src,
  width,
  quality,
}: {
  src: string;
  width: number;
  quality?: number;
}) {
  return raw
    ? `${src}?w=${width}`
    : `/cdn-cgi/image/width=${width},quality=${quality ?? 75},format=auto,onerror=redirect${src}`;
}
