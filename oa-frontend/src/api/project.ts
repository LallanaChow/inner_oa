import api from './auth';
import type { ApiResponse, Project, Task, PaginatedResponse, PaginationParams } from '../types';

export const projectAPI = {
  // 项目 CRUD
  list: (params?: PaginationParams) =>
    api.get<ApiResponse<PaginatedResponse<Project>>>('/projects', { params }),

  getDetail: (id: string) =>
    api.get<ApiResponse<Project>>(`/projects/${id}`),

  create: (data: { name: string; description: string; memberIds: string[] }) =>
    api.post<ApiResponse<Project>>('/projects', data),

  update: (id: string, data: Partial<Project>) =>
    api.patch<ApiResponse<Project>>(`/projects/${id}`, data),

  archive: (id: string) =>
    api.post(`/projects/${id}/archive`),

  // 任务 CRUD
  getTasks: (projectId: string, params?: { status?: string; assigneeId?: string }) =>
    api.get<ApiResponse<Task[]>>(`/projects/${projectId}/tasks`, { params }),

  createTask: (projectId: string, data: {
    title: string;
    description: string;
    assigneeId: string;
    priority: string;
    dueDate: string;
  }) => api.post<ApiResponse<Task>>(`/projects/${projectId}/tasks`, data),

  updateTask: (taskId: string, data: Partial<Task>) =>
    api.patch<ApiResponse<Task>>(`/tasks/${taskId}`, data),

  // 项目成员
  addMember: (projectId: string, userId: string) =>
    api.post(`/projects/${projectId}/members`, { userId }),

  removeMember: (projectId: string, userId: string) =>
    api.delete(`/projects/${projectId}/members/${userId}`),
};
