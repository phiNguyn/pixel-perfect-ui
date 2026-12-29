"use client";

import Link from "next/link";
import { useLayoutEffect, useRef, useState } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { useQueryTrendingMovies } from "@/lib/api/trending/trendingQuery";
import { TrendingMovie } from "@/lib/api/viewLog/viewLogInterface";
import { cn } from "@/lib/utils";

interface TrendingMoviesProps {
  excludeSlug?: string;
  title?: string;
  limit?: number;
}

function TrendingMovieSkeleton() {
  return (
    <div className="space-y-3">
      {Array.from({ length: 8 }).map((_, i) => (
        <div key={i} className="flex items-center gap-3">
          <Skeleton className="h-5 w-6" />
          <Skeleton className="w-12 h-16 rounded object-cover flex-shrink-0" />
          <div className="flex-1 space-y-2">
            <Skeleton className="h-3 w-3/4" />
            <Skeleton className="h-2 w-1/2" />
          </div>
        </div>
      ))}
    </div>
  );
}

function TrendingPosterImage({
  src,
  alt,
}: {
  src: string | null;
  alt: string;
}) {
  const imgRef = useRef<HTMLImageElement>(null);
  const [loaded, setLoaded] = useState(false);

  useLayoutEffect(() => {
    if (!src) {
      setLoaded(false);
      return;
    }

    const img = imgRef.current;
    if (img?.complete && img.naturalHeight > 0) {
      setLoaded(true);
      return;
    }

    setLoaded(false);
  }, [src]);

  if (!src) {
    return <Skeleton className="w-12 h-16 rounded flex-shrink-0" />;
  }

  return (
    <div className="relative w-12 h-16 flex-shrink-0">
      {!loaded && <Skeleton className="absolute inset-0 rounded" />}
      <img
        ref={imgRef}
        loading="lazy"
        width={48}
        height={64}
        src={src}
        alt={alt}
        decoding="async"
        onLoad={() => setLoaded(true)}
        className={cn(
          "w-12 h-16 rounded object-cover transition-opacity duration-300",
          loaded ? "opacity-100" : "opacity-0",
        )}
      />
    </div>
  );
}

function TrendingItem({ movie, rank }: { movie: TrendingMovie; rank: number }) {
  const isTop3 = rank <= 3;
  // Image URL - có thể là full URL hoặc path tương đối
  const getImageUrl = () => {
    if (!movie.moviePoster) return null;
    if (movie.moviePoster.startsWith("http")) {
      return movie.moviePoster;
    }
    return `https://img.ophim.live/uploads/movies/${movie.moviePoster}`;
  };

  const imageUrl = getImageUrl();

  return (
    <Link
      prefetch={false}
      href={`/phim/${movie.movieId}?source=${movie.source || "ophim"}`}
      className="flex items-center gap-3 group cursor-pointer"
    >
      <span
        className={`text-lg font-black w-6 text-center flex-shrink-0 ${
          isTop3 ? "text-primary" : "text-muted-foreground"
        }`}
      >
        {rank}
      </span>

      <TrendingPosterImage src={imageUrl} alt={movie.movieTitle || "Movie"} />

      <div className="flex-1 min-w-0">
        <p className="text-xs font-medium text-foreground line-clamp-2 group-hover:text-primary transition-colors">
          {movie.movieTitle || movie.movieId}
        </p>
        <p className="text-[10px] text-muted-foreground mt-0.5">
          {movie.year && `${movie.year}`}
          {movie.year && movie.quality && " · "}
          {movie.quality}
        </p>
        <p className="text-[10px] text-muted-foreground flex items-center gap-1">
          <span className="text-primary font-medium">{movie.viewCount}</span>{" "}
          lượt xem
        </p>
      </div>
    </Link>
  );
}

export default function TrendingMovies({
  title = "🔥 Top phim được xem nhiều nhất",
  limit = 10,
  excludeSlug,
}: TrendingMoviesProps) {
  const {
    data: trendingMovies,
    isLoading,
    isError,
  } = useQueryTrendingMovies(excludeSlug, limit);

  if (isLoading) {
    return (
      <aside className="md:w-[300px] 2xl:w-[420px] flex-shrink-0 hidden md:block">
        <h3 className="text-base font-semibold text-foreground mb-4 flex items-center gap-2">
          {title}
        </h3>
        <TrendingMovieSkeleton />
      </aside>
    );
  }

  if (isError || !trendingMovies || trendingMovies.length === 0) {
    return null;
  }

  return (
    <aside className="md:w-[300px] 2xl:w-[420px] flex-shrink-0 hidden md:block sticky top-[80px] self-start">
      <h3 className="text-base font-semibold text-foreground mb-4 flex items-center gap-2">
        {title}
      </h3>
      <div className="space-y-3">
        {trendingMovies.map((movie, index) => (
          <TrendingItem key={movie.movieId} movie={movie} rank={index + 1} />
        ))}
      </div>
    </aside>
  );
}
