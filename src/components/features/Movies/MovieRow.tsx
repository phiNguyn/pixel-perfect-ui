"use client";

import { ChevronRight } from "lucide-react";
import { useRef, useState } from "react";
import MovieCard from "./MovieCard";
import { Movie } from "@/lib/api/movies/movieInterface";
import Link from "next/link";
import { SkeletonCard } from "./Skeletons/SkeletonCard";
import { Button } from "@/components/ui/button";

interface MovieRowProps {
  title: string;
  movies: Movie[];
  showRank?: boolean;
  loading?: boolean;
  type_list?: string;
  type?: string;
}

export default function MovieRow({
  title,
  movies,
  showRank,
  type_list,
  type = "quoc-gia",
  loading,
}: MovieRowProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  // Trạng thái kéo ngang (drag) bằng chuột / bút cảm ứng.
  // const dragState = useRef({
  //   isDown: false,
  //   startX: 0,
  //   startScrollLeft: 0,
  //   moved: false,
  // });
  // const [isDragging, setIsDragging] = useState(false);

  // const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
  //   // Bỏ qua chuột phải / giữa.
  //   if (e.pointerType === "mouse" && e.button !== 0) return;
  //   const el = scrollRef.current;
  //   if (!el) return;

  //   dragState.current = {
  //     isDown: true,
  //     startX: e.clientX,
  //     startScrollLeft: el.scrollLeft,
  //     moved: false,
  //   };
  //   setIsDragging(true);
  // };

  // const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
  //   const el = scrollRef.current;
  //   const s = dragState.current;
  //   if (!el || !s.isDown) return;

  //   const dx = e.clientX - s.startX;
  //   if (Math.abs(dx) > 5) s.moved = true;
  //   if (s.moved) el.scrollLeft = s.startScrollLeft - dx;
  // };

  // const endDrag = () => {
  //   if (!dragState.current.isDown) return;
  //   dragState.current.isDown = false;
  //   setIsDragging(false);
  // };

  // // Chặn click vào card nếu người dùng vừa kéo.
  // // Chỉ preventDefault (chặn Link điều hướng), không stopPropagation để
  // // các handler con khác vẫn hoạt động bình thường.
  // const onClickCapture = (e: React.MouseEvent<HTMLDivElement>) => {
  //   if (dragState.current.moved) {
  //     e.preventDefault();
  //     e.stopPropagation();
  //     dragState.current.moved = false;
  //   }
  // };

  const scroll = (dir: "left" | "right") => {
    if (scrollRef.current) {
      const amount = dir === "left" ? -400 : 400;
      scrollRef.current.scrollBy({ left: amount, behavior: "smooth" });
    }
  };

  return (
    <>
      <section className="py-4">
        <div className="max-w-[1560px] mx-auto px-0 md:px-4">
          <div className="flex items-center justify-between mb-3">
            <div className="text-base md:text-lg font-semibold text-foreground tracking-tight">
              {title}
            </div>
            <Link
              prefetch={false}
              href={`/${type}/${type_list}`}
              className="flex items-center gap-1 text-base text-primary hover:text-primary/80 transition-colors font-medium"
            >
              <Button
                size="sm"
                variant="secondary"
                className="rounded-lg text-xs md:text-base"
              >
                Xem toàn bộ <ChevronRight className="w-3.5 h-3.5" />
              </Button>
            </Link>
          </div>
        </div>

        <div className="relative group/row max-w-[1560px] mx-auto px-0 md:px-4">
          <button
            onClick={() => scroll("left")}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-8 h-16 bg-background/80 backdrop-blur-sm rounded-r-lg flex items-center justify-center text-foreground opacity-0 group-hover/row:opacity-100 transition-opacity"
          >
            <ChevronRight className="w-4 h-4 rotate-180" />
          </button>

          <div
            ref={scrollRef}
            className="flex gap-2.5 md:gap-4 overflow-x-auto scrollbar-hide pb-2"
            // onPointerDown={onPointerDown}
            // onPointerMove={onPointerMove}
            // onPointerUp={endDrag}
            // onPointerCancel={endDrag}
            // onPointerLeave={endDrag}
            // onClickCapture={onClickCapture}
            // className={`flex gap-2.5 md:gap-4 overflow-x-auto scrollbar-hide pb-2 select-none touch-pan-y ${
            //   isDragging ? "cursor-grabbing" : "cursor-grab"
            // }`}
          >
            {loading ? (
              <SkeletonCard
                count={5}
                className="h-[244px] md:h-[313px] !w-full"
              />
            ) : (
              movies?.map((movie, i) => (
                <MovieCard
                  key={movie._id}
                  movie={movie}
                  rank={showRank ? i + 1 : undefined}
                  listName={title}
                  position={i + 1}
                  className="w-[124px]"
                />
              ))
            )}
          </div>

          <button
            onClick={() => scroll("right")}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-10 w-8 h-16 bg-background/80 backdrop-blur-sm rounded-l-lg flex items-center justify-center text-foreground opacity-0 group-hover/row:opacity-100 transition-opacity"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </section>
    </>
  );
}
