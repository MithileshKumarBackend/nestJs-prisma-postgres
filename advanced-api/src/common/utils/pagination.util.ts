export interface PaginationOptions {
  page: number;
  limit: number;
}

export interface PaginationResult<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  hasNext: boolean;
  hasPrev: boolean;
}

export class Pagination {
  static getPaginationOptions(page: number = 1, limit: number = 10): { skip: number; take: number } {
    page = page < 1 ? 1 : page;
    limit = limit > 100 ? 100 : limit;
    
    return {
      skip: (page - 1) * limit,
      take: limit,
    };
  }

  static buildPaginationResult<T>(
    data: T[],
    total: number,
    page: number,
    limit: number,
  ): PaginationResult<T> {
    const totalPages = Math.ceil(total / limit);
    
    return {
      data,
      total,
      page,
      limit,
      totalPages,
      hasNext: page < totalPages,
      hasPrev: page > 1,
    };
  }
}