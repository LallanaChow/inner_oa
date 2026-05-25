import api from './auth';
import type { ApiResponse, Announcement, PaginatedResponse, PaginationParams } from '../types';

export const announcementAPI = {
  // 公告列表
  list: (params?: PaginationParams & { scope?: 'company' | 'department' }) =>
    api.get<ApiResponse<PaginatedResponse<Announcement>>>('/announcements', { params }),

  // 公告详情
  getDetail: (id: string) =>
    api.get<ApiResponse<Announcement>>(`/announcements/${id}`),

  // 创建公告
  create: (data: {
    title: string;
    content: string;
    scope: 'company' | 'department';
    departmentId?: string;
    isPinned?: boolean;
  }) => api.post<ApiResponse<Announcement>>('/announcements', data),

  // 更新公告
  update: (id: string, data: Partial<Announcement>) =>
    api.patch<ApiResponse<Announcement>>(`/announcements/${id}`, data),

  // 删除公告
  delete: (id: string) =>
    api.delete(`/announcements/${id}`),

  // 标记已读
  markRead: (id: string) =>
    api.post(`/announcements/${id}/read`),

  // 已读统计
  getReadStats: (id: string) =>
    api.get<ApiResponse<{ readCount: number; totalCount: number }>>(`/announcements/${id}/read-stats`),
};
