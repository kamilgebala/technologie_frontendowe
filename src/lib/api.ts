// Warstwa danych – zewnętrzne API JSONPlaceholder (bez klucza).
// Komponenty serwerowe wywołują te funkcje bezpośrednio (async/await), bez useEffect.
import { demoDelay } from "./demo-delay";

export type ApiPost = { userId: number; id: number; title: string; body: string };
export type ApiUser = { id: number; name: string; username: string; email: string; company: { name: string } };
export type ApiComment = { postId: number; id: number; name: string; email: string; body: string };
export type PostWithAuthor = ApiPost & { author: ApiUser };

const API_URL = "https://jsonplaceholder.typicode.com";

/** Błąd odpowiedzi HTTP – przechowuje status, żeby dało się odróżnić np. 404 od awarii serwera. */
export class ApiError extends Error {
  constructor(
    public readonly status: number,
    path: string,
  ) {
    super(`Błąd API ${status} dla ${path}`);
    this.name = "ApiError";
  }
}

/**
 * Pobiera JSON z API. `revalidate` (w sekundach) włącza buforowanie z odświeżaniem w tle (ISR);
 * `false` – bufor bez limitu czasu. Od Next.js 15 fetch domyślnie NIE jest buforowany.
 */
async function fetchJson<T>(path: string, revalidate: number | false = 3600): Promise<T> {
  await demoDelay(); // sztuczne opóźnienie do obserwacji streamingu (DEMO_DELAY_MS)
  const res = await fetch(`${API_URL}${path}`, { next: { revalidate } });
  if (!res.ok) throw new ApiError(res.status, path);
  return (await res.json()) as T;
}

export function getUsers(): Promise<ApiUser[]> {
  return fetchJson<ApiUser[]>("/users");
}

export function getPosts(): Promise<ApiPost[]> {
  return fetchJson<ApiPost[]>("/posts");
}

export async function getPostsWithAuthors(): Promise<PostWithAuthor[]> {
  // Oba zapytania startują jednocześnie – czas oczekiwania to max(posts, users), a nie suma
  const [posts, users] = await Promise.all([getPosts(), getUsers()]);
  const usersById = new Map(users.map((user) => [user.id, user]));

  return posts.flatMap((post) => {
    const author = usersById.get(post.userId);
    return author ? [{ ...post, author }] : [];
  });
}

/** Zwraca wpis z autorem albo null, gdy wpis nie istnieje (API odpowiada 404). */
export async function getPostWithAuthor(id: number | string): Promise<PostWithAuthor | null> {
  let post: ApiPost;
  try {
    post = await fetchJson<ApiPost>(`/posts/${encodeURIComponent(id)}`);
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) return null;
    throw error;
  }

  const author = await fetchJson<ApiUser>(`/users/${post.userId}`);
  return { ...post, author };
}

/** Komentarze zmieniają się częściej niż wpisy – krótszy czas rewalidacji. */
export function getComments(postId: number | string): Promise<ApiComment[]> {
  return fetchJson<ApiComment[]>(`/posts/${encodeURIComponent(postId)}/comments`, 60);
}

/** Adres okładki – stabilny obraz na podstawie id wpisu (serwis picsum.photos). */
export function getCoverUrl(id: number): string {
  return `https://picsum.photos/seed/post-${id}/800/400`;
}

/** Krótki fragment treści do kart wpisów – ucina na granicy słowa. */
export function getExcerpt(body: string, maxLength = 100): string {
  const text = body.replace(/\s+/g, " ").trim();
  if (text.length <= maxLength) return text;
  const cut = text.lastIndexOf(" ", maxLength);
  return `${text.slice(0, cut > 0 ? cut : maxLength)}…`;
}
