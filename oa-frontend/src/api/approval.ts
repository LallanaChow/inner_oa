import api from './auth';
import type { ApiResponse, Approval, PaginatedResponse, PaginationParams } from '../types';

export const approvalAPI = {
  // 发起审批
  create: (data: {
    type: string;
    title: string;
    content: string;
    formData: Record<string, unknown>;
  }) => api.post<ApiResponse<Approval>>('/approvals', data),

  // 我的申请列表
  getMyApplications: (params?: PaginationParams) =>
    api.get<ApiResponse<PaginatedResponse<Approval>>>('/approvals/my-applications', { params }),

  // 待我审批列表
  getPendingApprovals: (params?: PaginationParams) =>
    api.get<ApiResponse<PaginatedResponse<Approval>>>('/approvals/pending', { params }),

  // 审批详情
  getDetail: (id: string) =>
    api.get<ApiResponse<Approval>>(`/approvals/${id}`),

  // 审批操作
  approve: (nodeId: string, data: { action: 'approve' | 'reject'; comment?: string }) =>
    api.post(`/approvals/nodes/${nodeId}/action`, data),

  // 转审
  transfer: (nodeId: string, data: { transfereeId: string; reason?: string }) =>
    api.post(`/approvals/nodes/${nodeId}/transfer`, data),
};
