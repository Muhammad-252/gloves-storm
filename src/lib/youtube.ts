// Pulls the 11-character video id out of any common YouTube link:
// youtube.com/shorts/ID, youtube.com/watch?v=ID, youtu.be/ID, youtube.com/embed/ID.
export function getYouTubeId(url: string | null | undefined): string | null {
  if (!url) return null;
  const match = url
    .trim()
    .match(/(?:youtube\.com\/(?:shorts\/|embed\/|live\/|watch\?(?:.*&)?v=)|youtu\.be\/)([A-Za-z0-9_-]{11})/);
  return match ? match[1] : null;
}

export function isYouTubeShort(url: string | null | undefined): boolean {
  return !!url && /youtube\.com\/shorts\//.test(url);
}
