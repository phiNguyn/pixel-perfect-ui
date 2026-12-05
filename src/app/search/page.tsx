"use client";

import { useEffect, useMemo, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Search } from "lucide-react";
import MovieCard from "@/components/features/Movies/MovieCard";
import { SkeletonCard } from "@/components/features/Movies/Skeletons/SkeletonCard";
import { PaginationBase } from "@/components/layouts/Pagination";
import Empty from "@/components/Common/Empty";
import { useQueryPhimApiSearchMoviePaged } from "@/lib/api/movies/movieQuery";
import type { SearchMoviesListResponse } from "@/lib/api/movies/movieInterface";

const LIMIT = 24;

export default function SearchPage() {
  return (
    <Suspense
      fallback={
        <div className="px-4 md:px-16 mt-16 mx-auto py-6">
          <SkeletonCard className="!w-full h-[230px] md:h-[320px]" count={LIMIT} />
        </div>
      }
    >
      <SearchPageContent />
    </Suspense>
  );
}

function SearchPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const keyword = (searchParams.get("q") || "").trim();

  const currentPage = useMemo(() => {
    const parsed = parseInt(searchParams.get("page") || "1", 10);
    return !Number.isNaN(parsed) && parsed > 0 ? parsed : 1;
  }, [searchParams]);

  const { data, isLoading, isFetching } = useQueryPhimApiSearchMoviePaged<SearchMoviesListResponse>(
    keyword,
    currentPage,
    LIMIT,
  );

  const responseData = data?.data;
  const items = useMemo(
    () =>
      (responseData?.items || []).filter(
        (item) => !item.category?.some((cat) => cat.slug === "phim-18"),
      ),
    [responseData],
  );

  const pagination = responseData?.params?.pagination;

  // Nếu page vượt quá tổng số trang thì đưa về trang cuối
  useEffect(() => {
    if (
      pagination?.totalPages &&
      currentPage > pagination.totalPages &&
      keyword
    ) {
      router.replace(`/search?q=${encodeURIComponent(keyword)}&page=${pagination.totalPages}`);
    }
  }, [pagination, currentPage, keyword, router]);

  const handlePageChange = (page: number) => {
    router.push(`/search?q=${encodeURIComponent(keyword)}&page=${page}`);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (!keyword) {
    return (
      <div className="px-4 md:px-16 mt-16 mx-auto py-6">
        <Empty
          icon={Search}
          title="Chưa có từ khóa tìm kiếm"
          description="Nhập từ khóa ở thanh tìm kiếm để xem danh sách phim"
        />
      </div>
    );
  }

  return (
    <div className="px-4 md:px-16 mt-16 mx-auto py-6">
      <div className="px-2">
        <h1 className="text-lg md:text-xl font-semibold text-foreground">
          Kết quả tìm kiếm:{" "}
          <span className="text-primary">{keyword}</span>
        </h1>
        {pagination && (
          <p className="text-sm text-muted-foreground mt-1">
            {pagination.totalItems} phim được tìm thấy
          </p>
        )}
      </div>

      <div className="mt-6 grid grid-cols-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8 gap-2.5 md:gap-4 items-stretch">
        {isLoading ? (
          <SkeletonCard className="!w-full h-[230px] md:h-[320px]" count={LIMIT} />
        ) : items.length > 0 ? (
          items.map((item) => (
            <MovieCard
              source="phimapi"
              movie={item}
              key={`${item.source}-${item._id}`}
              className="!w-full"
            />
          ))
        ) : !isFetching ? (
          <div className="col-span-full">
            <Empty
              icon={Search}
              title="Không tìm thấy"
              description={`Không có kết quả cho "${keyword}"`}
            />
          </div>
        ) : null}
      </div>

      {pagination && pagination.totalItems > 0 && (
        <div className="mt-8">
          <PaginationBase
            current={pagination.currentPage}
            pageSize={pagination.totalItemsPerPage}
            total={pagination.totalItems}
            pageRanges={4}
            onChange={handlePageChange}
          />
        </div>
      )}
    </div>
  );
}
