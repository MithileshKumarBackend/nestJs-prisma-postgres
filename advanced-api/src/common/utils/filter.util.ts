export interface TaskFilters {
  status?: string;
  title?: string;
  projectId?: number;
  userId?: number;
}

export class FilterBuilder {
  static buildTaskFilters(query: any): TaskFilters {
    const filters: TaskFilters = {};

    if (query.status) {
      filters.status = query.status;
    }

    if (query.title) {
      filters.title = query.title;
    }

    if (query.projectId) {
      filters.projectId = parseInt(query.projectId, 10);
    }

    if (query.userId) {
      filters.userId = parseInt(query.userId, 10);
    }

    return filters;
  }

  static buildPrismaWhereClause(filters: TaskFilters) {
    const where: any = {};

    if (filters.status) {
      where.status = filters.status;
    }

    if (filters.title) {
      where.title = { contains: filters.title, mode: 'insensitive' };
    }

    if (filters.projectId) {
      where.projectId = filters.projectId;
    }

    if (filters.userId) {
      where.userId = filters.userId;
    }

    return where;
  }
}