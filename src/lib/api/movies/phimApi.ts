import queryString from "query-string";
import { QueryResult } from "@/hooks/useQueryResult";

import { BaseApi } from "@/lib/client";

export class PhimApi extends BaseApi {
  constructor() {
    super("https://phimapi.com/v1/api");
  }

  async findAll<T>(queryParam: QueryResult, slug: string): Promise<T> {
    const stringified = queryString.stringify(queryParam, {
      skipNull: true,
      skipEmptyString: true,
    });

    return this.get<T>(`/tim-kiem?keyword=${queryParam}&limit=10`);
  }

  async findOne<T>(slug: string, peoples?: string): Promise<T> {
    return this.get<T>(`phim/${slug}${peoples ? peoples : ""}`);
  }
  async searchMovie<T>(queryParam: string): Promise<T> {
    return this.get<T>(`/tim-kiem?keyword=${queryParam}&limit=10`);
  }

  // Tìm kiếm có phân trang
  async searchMoviePaged<T>(
    keyword: string,
    page = 1,
    limit = 24,
  ): Promise<T> {
    return this.get<T>(
      `/tim-kiem?keyword=${encodeURIComponent(keyword)}&limit=${limit}&page=${page}`,
    );
  }
}

export const phimApi = new PhimApi();
