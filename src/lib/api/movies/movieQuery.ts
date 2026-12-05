import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { moviesApi, MoviesApi, ophimApi } from "./movieApi";
import { QueryResult } from "@/hooks/useQueryResult";
import { phimApi } from "./phimApi";
import { phimApiDetail } from "../phimapi/phimApi";

export const useQueryMovies = <TData = unknown>(
  query: QueryResult,
  enabled = true,
  key = "movies",
  slug: string,
  isKeepData = false,
) => {
  return useQuery<TData>({
    queryKey: [key, JSON.stringify(query), slug],
    queryFn: () => moviesApi.findAll<TData>(query, slug),
    enabled,
    retry: false,
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
    placeholderData: isKeepData ? keepPreviousData : undefined,
  });
};

export const useQueryMoviesWithoutPrefix = <TData = unknown>(
  slug: string,
  query?: QueryResult,
  enabled = true,
  key = "movies",
) => {
  return useQuery<TData>({
    queryKey: [key, slug, JSON.stringify(query)],
    queryFn: () => moviesApi.findAllWithoutPrefix<TData>(slug, query),
    enabled,
    retry: false,
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
  });
};

export const useQueryMovie = (
  id?: string,
  peoples?: string,
  source?: string,
) => {
  return useQuery({
    queryKey: ["movie", id, peoples, source],
    enabled: !!id,
    queryFn: () =>
      source === "phimapi"
        ? moviesApi.findOne(id as string, peoples)
        : ophimApi.findOne(id as string, peoples),
    retry: false,
    staleTime: 5 * 60 * 1000,
    refetchOnWindowFocus: false,
    refetchOnMount: false,
    refetchOnReconnect: false,
  });
};
export const useQueryPhimApi = (id?: string, enabled = false) => {
  return useQuery({
    queryKey: ["phimapiDetail", id],
    enabled: !!id && enabled,
    queryFn: () => phimApiDetail.findOne(id as string),
    retry: false,
    staleTime: 5 * 60 * 1000,
  });
};

export const useQuerySearchMovie = <TData = unknown>(q: string) => {
  return useQuery<TData>({
    queryKey: ["movies", q],
    enabled: !!q,
    queryFn: () => ophimApi.searchMovie<TData>(q as string),
    retry: false,
    staleTime: 5 * 60 * 1000,
  });
};
export const useQueryPhimApiSearchMovie = <TData = unknown>(q: string) => {
    return useQuery<TData>({
    queryKey: ["phimapi", q],
    enabled: !!q,
    queryFn: () => phimApi.searchMovie<TData>(q as string),
    retry: false,
    staleTime: 5 * 60 * 1000,
  });
};

// Tìm kiếm có phân trang (dùng cho trang /search)
export const useQueryPhimApiSearchMoviePaged = <TData = unknown>(
  q: string,
  page = 1,
  limit = 24,
) => {
  return useQuery<TData>({
    queryKey: ["phimapi-search-paged", q, page, limit],
    enabled: !!q,
    queryFn: () => phimApi.searchMoviePaged<TData>(q, page, limit),
    retry: false,
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
    placeholderData: keepPreviousData,
  });
};
export const useMovieRecommendations = (categorySlug: string) => {
  return useQuery({
    queryKey: ["recommendations", categorySlug],
    enabled: !!categorySlug,
    queryFn: async () => {
      const res = await fetch(
        `https://ophim1.com/v1/api/the-loai/${categorySlug}?limit=12`,
      );
      if (!res.ok) throw new Error("Failed to fetch recommendations");
      const data = await res.json();
      return data?.data || { items: [] };
    },
    retry: false,
    staleTime: 5 * 60 * 1000,
  });
};
