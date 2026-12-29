"use client";

import { Search, XIcon } from "lucide-react";
import Link from "next/link";
import BaseDrawer from "./BaseDrawer";
import MovieCardSeach from "@/components/features/Movies/MovieCardSeach";
import SearchHistoryList from "@/components/features/Home/SearchHistoryList";
import Empty from "@/components/Common/Empty";
import { Button } from "@/components/ui/button";
import type { Movie, SearchMovie } from "@/lib/api/movies/movieInterface";

type MobileSearchSheetProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  search: string;
  onSearchChange: (value: string) => void;
  debouncedSearch: string;
  results: SearchMovie[];
  isLoading: boolean;
};

export default function MobileSearchSheet({
  open,
  onOpenChange,
  search,
  onSearchChange,
  debouncedSearch,
  results,
  isLoading,
}: MobileSearchSheetProps) {
  const closeSearch = () => {
    onSearchChange("");
    onOpenChange(false);
  };

  return (
    <BaseDrawer
      open={open}
      onOpenChange={onOpenChange}
      title="Tìm kiếm"
      contentClassName="p-0 min-h-[60dvh] max-h-[80dvh] overflow-hidden"
    >
      <div className="p-4 flex flex-col gap-4 flex-1 min-h-0 overflow-hidden">
        <div className="py-2 flex-1 overflow-y-auto flex flex-col gap-2 scrollbar-thin scrollbar-thumb-muted scrollbar-track-transparent">
          {search && debouncedSearch ? (
            isLoading ? (
              <div className="flex items-center justify-center py-8">
                <div className="w-5 h-5 border-2 border-primary border-t-transparent rounded-full animate-spin" />
              </div>
            ) : results.length > 0 ? (
              <>
                {results
                  .filter(
                    (item) =>
                      !item.category.some((cat) => cat.slug === "phim-18"),
                  )
                  .map((item) => (
                    <MovieCardSeach
                      movie={item as Movie}
                      source={item.source}
                      key={`sheet-${item.source}-${item._id}`}
                      onSelect={closeSearch}
                    />
                  ))}
                <Button variant="default" className="w-full mt-1" asChild>
                  <Link
                    prefetch={false}
                    href={`/search?q=${encodeURIComponent(debouncedSearch)}&page=1`}
                    onClick={closeSearch}
                  >
                    Xem tất cả
                  </Link>
                </Button>
              </>
            ) : (
              <Empty
                icon={Search}
                title="Không tìm thấy"
                description={`Không có kết quả cho "${debouncedSearch}"`}
              />
            )
          ) : (
            <SearchHistoryList onSelect={closeSearch} />
          )}
        </div>
        <div className="relative shrink-0">
          <input
            type="text"
            placeholder="Tìm phim ..."
            className="bg-secondary text-foreground px-4 py-2.5 pr-10 rounded-full text-base w-full outline-none border border-border focus:border-primary/50 transition-colors"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
          />
          {search ? (
            <button
              type="button"
              aria-label="Xóa tìm kiếm"
              onClick={() => onSearchChange("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground"
            >
              <XIcon className="w-4 h-4" />
            </button>
          ) : (
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          )}
        </div>
      </div>
    </BaseDrawer>
  );
}
