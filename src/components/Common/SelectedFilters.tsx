"use client";

import { FC, useMemo } from "react";
import { X } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useQueryCategories } from "@/lib/api/categories/categorieQuery";
import {
  useQueryMovies,
  useQueryMoviesWithoutPrefix,
} from "@/lib/api/movies/movieQuery";
import { analytics } from "@/lib/analytics";

const SORT_LANG_OPTIONS = [
  { slug: "vietsub", name: "Vietsub" },
  { slug: "thuyet-minh", name: "Thuyết minh" },
  { slug: "long-tieng", name: "Lồng tiếng" },
];

type FilterKey = "category" | "country" | "year" | "sort_lang";

interface ItemsResponse {
  data?: {
    items?: any[];
  };
}

const FILTER_LABELS: Record<FilterKey, string> = {
  category: "Thể loại",
  country: "Quốc gia",
  year: "Năm",
  sort_lang: "Ngôn ngữ",
};

interface SelectedFiltersProps {
  /** Danh sách filter đang chọn (từ useQueryResult) */
  filters?: { key: string; value: string; query: string }[];
  getFilterValue?: (key: string, type?: "string" | "array") => any;
  addQuery?: (params: {
    key: string;
    value: string;
    query: string;
  }) => void;
  clearAll?: () => void;
  className?: string;
}

/**
 * Hiển thị các item đang được chọn trong bộ lọc dưới dạng chip,
 * kèm nút xóa nhanh từng item.
 */
export const SelectedFilters: FC<SelectedFiltersProps> = ({
  filters,
  getFilterValue,
  addQuery,
  clearAll,
  className,
}) => {
  const { data: categoriesData } = useQueryCategories();
  const { data: countriesData } = useQueryMovies<ItemsResponse>(
    {},
    true,
    "quoc-gia",
    "quoc-gia",
  );
  const { data: yearsData } = useQueryMoviesWithoutPrefix<ItemsResponse>(
    "nam-phat-hanh",
    { limit: 100 },
    true,
    "nam-phat-hanh",
  );

  // Fallback: nếu không truyền getFilterValue thì lấy từ filters
  const readValue = (key: FilterKey): string[] => {
    if (getFilterValue) {
      return (getFilterValue(key, "array") as string[]) ?? [];
    }
    const found = filters?.find((f) => f.key === key);
    return found?.value ? found.value.split(",") : [];
  };

  const categories = useMemo(
    () =>
      categoriesData?.data?.items?.filter((c: any) => c.slug !== "phim-18") ??
      [],
    [categoriesData],
  );
  const countries = useMemo(
    () => countriesData?.data?.items ?? [],
    [countriesData],
  );
  const years = useMemo(() => yearsData?.data?.items ?? [], [yearsData]);

  const nameMap = useMemo(() => {
    const map: Record<string, string> = {};
    categories.forEach((c: any) => {
      map[c.slug] = c.name;
    });
    countries.forEach((c: any) => {
      map[c.slug] = c.name;
    });
    years.forEach((y: any) => {
      map[y.year?.toString()] = String(y.year);
    });
    SORT_LANG_OPTIONS.forEach((s) => {
      map[s.slug] = s.name;
    });
    return map;
  }, [categories, countries, years]);

  const selected = useMemo(() => {
    const keys: FilterKey[] = ["category", "country", "year", "sort_lang"];
    const result: { key: FilterKey; value: string; label: string }[] = [];

    keys.forEach((key) => {
      readValue(key).forEach((value) => {
        if (!value) return;
        result.push({
          key,
          value,
          label: nameMap[value] ?? value,
        });
      });
    });

    return result;
  }, [nameMap, filters, getFilterValue]);

  const removeItem = (key: FilterKey, value: string) => {
    if (!addQuery) return;
    const current = readValue(key);
    const next = current.filter((v) => v !== value);

    analytics.filter({
      filter_type: key,
      filter_value: value,
      action: "remove",
    });

    addQuery({
      key,
      value: next.join(","),
      query: next.length ? `${key}=${next.join(",")}` : "",
    });
  };

  if (selected.length === 0) return null;

  return (
    <div className={className}>
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs font-medium text-muted-foreground">
          Đang lọc:
        </span>

        {selected.map((item) => (
          <Badge
            key={`${item.key}-${item.value}`}
            variant="secondary"
            className="gap-1 pl-2.5 pr-1.5 h-7 rounded-full font-medium"
          >
            <span className="text-muted-foreground text-[10px] uppercase tracking-wide">
              {FILTER_LABELS[item.key]}
            </span>
            <span className="text-foreground">{item.label}</span>
            <button
              type="button"
              aria-label={`Xóa bộ lọc ${item.label}`}
              onClick={() => removeItem(item.key, item.value)}
              className="ml-0.5 rounded-full p-0.5 text-muted-foreground hover:bg-background hover:text-foreground transition-colors"
            >
              <X className="w-3 h-3" />
            </button>
          </Badge>
        ))}

        {selected.length > 1 && clearAll && (
          <Button
            size="sm"
            variant="ghost"
            className="h-7 px-2 text-xs text-muted-foreground hover:text-foreground"
            onClick={() => {
              analytics.filterClear();
              clearAll();
            }}
          >
            Xóa tất cả
          </Button>
        )}
      </div>
    </div>
  );
};

export default SelectedFilters;
