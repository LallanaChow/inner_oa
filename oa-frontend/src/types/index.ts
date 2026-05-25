// ========== 基础类型 ==========

export interface User {
  id: string;
  name: string;
  account: string;
  departmentId: string;
  departmentName?: string;
  role: 'admin' | 'boss' | 'dept_head' | 'employee';
  mustChangePassword: boolean;
  createdAt: string;
}

export interface Department {
  id: string;
  name: string;
  parentId: string | null;
  headUserId: string;
  createdAt: string;
}

// ========== 审批类型 ==========

export type ApprovalType = 'reimbursement' | 'purchase' | 'contract' | 'drawing';

export type ApprovalStatus = 'pending' | 'approved' | 'rejected';

export type ApprovalNodeStatus = 'pending' | 'approved' | 'rejected' | 'transferred';

export interface Approval {
  id: string;
  type: ApprovalType;
  title: string;
  content: string;
  formData: Record<string, unknown>;
  submitterId: string;
  submitterName?: string;
  status: ApprovalStatus;
  nodes: ApprovalNode[];
  createdAt: string;
  updatedAt: string;
}

export interface ApprovalNode {
  id: string;
  approvalId: string;
  nodeOrder: number;
  approverId: string;
  approverName?: string;
  status: ApprovalNodeStatus;
  isTransferred: boolean;
  originalApproverId?: string;
  transferReason?: string;
  comment?: string;
  operatedAt?: string;
}

// ========== 项目类型 ==========

export type ProjectStatus = 'active' | 'archived';
export type TaskStatus = 'todo' | 'in_progress' | 'done';
export type TaskPriority = 'high' | 'medium' | 'low';

export interface Project {
  id: string;
  name: string;
  description: string;
  creatorId: string;
  status: ProjectStatus;
  members: ProjectMember[];
  createdAt: string;
}

export interface ProjectMember {
  id: string;
  projectId: string;
  userId: string;
  userName?: string;
  role: 'owner' | 'member';
  joinedAt: string;
}

export interface Task {
  id: string;
  projectId: string;
  title: string;
  description: string;
  assigneeId: string;
  assigneeName?: string;
  priority: TaskPriority;
  status: TaskStatus;
  dueDate: string;
  parentTaskId?: string;
  createdAt: string;
}

// ========== 公告类型 ==========

export interface Announcement {
  id: string;
  title: string;
  content: string;
  publisherId: string;
  publisherName?: string;
  scope: 'company' | 'department';
  departmentId?: string;
  isPinned: boolean;
  readCount?: number;
  totalCount?: number;
  createdAt: string;
}

// ========== 群聊类型 ==========

export type ChatRoomType = 'business' | 'custom';
export type ChatRoomSourceType = 'approval' | 'project' | null;
export type ChatRoomStatus = 'active' | 'archived';

export interface ChatRoom {
  id: string;
  name: string;
  type: ChatRoomType;
  sourceType: ChatRoomSourceType;
  sourceId?: string;
  creatorId: string;
  status: ChatRoomStatus;
  members: ChatRoomMember[];
  createdAt: string;
}

export interface ChatRoomMember {
  id: string;
  roomId: string;
  userId: string;
  userName?: string;
  role: 'owner' | 'member';
  joinedAt: string;
}

export type ChatMessageType = 'text' | 'image' | 'file';

export interface ChatMessage {
  id: string;
  chatRoomId: string;
  senderId: string;
  senderName?: string;
  content: string;
  messageType: ChatMessageType;
  fileUrl?: string;
  createdAt: string;
}

// ========== 通知类型 ==========

export interface Notification {
  id: string;
  userId: string;
  type: string;
  title: string;
  content: string;
  isRead: boolean;
  relatedType?: string;
  relatedId?: string;
  createdAt: string;
}

// ========== 文件类型 ==========

export interface FileItem {
  id: string;
  filename: string;
  originalName: string;
  fileSize: number;
  mimeType: string;
  filePath: string;
  folderId: string;
  uploaderId: string;
  uploaderName?: string;
  createdAt: string;
}

export interface FileFolder {
  id: string;
  name: string;
  parentId: string | null;
  createdBy: string;
  createdAt: string;
}

// ========== API 通用类型 ==========

export interface ApiResponse<T = unknown> {
  code: string;
  message: string;
  data?: T;
  statusCode: number;
  timestamp: string;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
}

export interface PaginationParams {
  page?: number;
  pageSize?: number;
}
