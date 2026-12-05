/**
 * Danh sách phim bị ẩn khỏi website (không hiển thị nội dung).
 * Khi gặp slug trong danh sách này:
 *  - Server component `/phim/[id]` sẽ trả về notFound() (HTTP 404)
 *  - Client component hiển thị màn "Không tìm thấy phim"
 *  - Danh sách / tìm kiếm / top xem sẽ bỏ qua phim này
 */
export const BLOCKED_MOVIE_SLUGS: string[] = [
  "ham-silo-phan-1",
  "ham-silo-phan-2",
  "ham-silo-phan-3",
];

/** Kiểm tra 1 slug có nằm trong danh sách bị ẩn hay không */
export function isBlockedMovie(slug?: string | null): boolean {
  if (!slug) return false;
  return BLOCKED_MOVIE_SLUGS.includes(slug.toLowerCase());
}

/** Lọc bỏ các phim bị ẩn khỏi một danh sách phim */
export function filterBlockedMovies<T extends { slug?: string }>(
  movies: T[] | null | undefined,
): T[] {
  if (!movies?.length) return [];
  return movies.filter((movie) => !isBlockedMovie(movie?.slug));
}
