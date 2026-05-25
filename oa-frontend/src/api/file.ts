import api from './auth';
import type { ApiResponse, FileItem, FileFolder, PaginatedResponse, PaginationParams } from '../types';

export const fileAPI = {
  // 目录
  getFolders: () =>
    api.get<ApiResponse<FileFolder[]>>('/files/folders'),

  createFolder: (data: { name: string; parentId?: string }) =>
    api.post<ApiResponse<FileFolder>>('/files/folders', data),

  // 文件列表
  list: (folderId: string, params?: PaginationParams) =>
    api.get<ApiResponse<PaginatedResponse<FileItem>>>('/files', { params: { ...params, folderId } }),

  // 上传文件
  upload: (folderId: string, file: File) => {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('folderId', folderId);
    return api.post<ApiResponse<FileItem>>('/files/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },

  // 下载文件
  getDownloadUrl: (id: string) =>
    api.get<ApiResponse<{ url: string }>>(`/files/${id}/download-url`),

  // 删除文件
  delete: (id: string) =>
    api.delete(`/files/${id}`),
};
