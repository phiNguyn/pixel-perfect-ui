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
export const excludedSlugs = [
  "tinh-nguoi-kiep-ran-phan-1",
  "tinh-nguoi-kiep-ran-phan-2",
  "gia-dinh-hien-dai-phan-9",
  "gia-dinh-hien-dai-phan-8",
  "gia-dinh-hien-dai-phan-7",
  "gia-dinh-hien-dai-phan-6",
  "gia-dinh-hien-dai-phan-5",
  "gia-dinh-hien-dai-phan-4",
  "gia-dinh-hien-dai-phan-3",
  "gia-dinh-hien-dai-phan-2",
  "gia-dinh-hien-dai-phan-1",
  "lach-luat-phan-1",
  "lach-luat-phan-2",
  "lach-luat-phan-3",
  "lach-luat-phan-4",
  "lach-luat-phan-5",
  "lach-luat-phan-6",
  "lach-luat-phan-7",
  "hoi-ba-tam-co-nang-lam-chuyen-phan-2",
  "hoi-ba-tam-co-nang-lam-chuyen-phan-3",
  "dao-bep-va-ot-sung-xanh-phan-2",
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
