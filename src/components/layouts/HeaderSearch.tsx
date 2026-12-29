"use client";

import { useRef, useState, useEffect } from "react";
import { Search } from "lucide-react";
import Empty from "@/components/Common/Empty";
import MovieCardSeach from "@/components/features/Movies/MovieCardSeach";
import SearchHistoryList from "@/components/features/Home/SearchHistoryList";
import type { SearchMovie } from "@/lib/api/movies/movieInterface";
import { Button } from "../ui/button";
import Link from "next/link";

type HeaderSearchProps = {
  search: string;
  debouncedSearch: string;
  results: SearchMovie[];
  isLoading: boolean;
  onSearchChange: (value: string) => void;
};

export function HeaderSearch({
  search,
  debouncedSearch,
  results,
  isLoading,
  onSearchChange,
}: HeaderSearchProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [isFocused, setIsFocused] = useState(false);

  const filteredResults = results.filter(
    (item) => !item.category.some((cat) => cat.slug === "phim-18"),
  );

  const closePanel = () => setIsFocused(false);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (!wrapperRef.current?.contains(event.target as Node)) {
        closePanel();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div
      className="relative"
      ref={wrapperRef}
      onFocus={() => setIsFocused(true)}
    >
      <input
        type="text"
        placeholder="Tìm phim ..."
        className="bg-secondary text-foreground px-4 py-2 rounded-full text-sm w-64 outline-none border border-border focus:border-primary/50 transition-colors"
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
      />
      <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
      {isFocused && (
        <div
          className="absolute top-14 left-0 flex flex-col gap-4 max-h-[80dvh] w-[300px] bg-background p-4 rounded-lg border border-border/50 shadow-lg overflow-y-auto scrollbar-thin scrollbar-thumb-muted scrollbar-track-transparent"
          onClick={(e) => e.stopPropagation()}
        >
          {search && debouncedSearch ? (
            isLoading ? (
              <div className="flex items-center justify-center py-8">
                <div className="w-5 h-5 border-2 border-primary border-t-transparent rounded-full animate-spin" />
              </div>
            ) : filteredResults.length > 0 ? (
              <div className="flex flex-col gap-3">
                {filteredResults.map((item) => (
                  <MovieCardSeach
                    movie={item}
                    source={item.source}
                    key={`${item.source}-${item._id}`}
                    onSelect={() => {
                      onSearchChange("");
                      closePanel();
                    }}
                  />
                ))}
                <Button variant="default" className="w-full" asChild>
                  <Link
                    prefetch={false}
                    href={`/search?q=${encodeURIComponent(debouncedSearch)}&page=1`}
                    onClick={() => {
                      onSearchChange("");
                      closePanel();
                    }}
                  >
                    Xem tất cả
                  </Link>
                </Button>
              </div>
            ) : (
              <Empty
                icon={Search}
                title="Không tìm thấy"
                description={`Không có kết quả cho "${debouncedSearch}"`}
              />
            )
          ) : (
            <SearchHistoryList
              onSelect={() => {
                onSearchChange("");
                closePanel();
              }}
            />
          )}
        </div>
      )}
    </div>
  );
}
