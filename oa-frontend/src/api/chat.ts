import { io, Socket } from 'socket.io-client';
import api from './auth';
import type { ApiResponse, ChatRoom, ChatMessage, PaginatedResponse } from '../types';

let socket: Socket | null = null;

export const chatAPI = {
  // 连接 WebSocket
  connect: () => {
    if (socket?.connected) return socket;
    const token = localStorage.getItem('access_token');
    socket = io(import.meta.env.VITE_WS_URL || '/chat', {
      auth: { token },
      transports: ['websocket'],
    });
    return socket;
  },

  disconnect: () => {
    socket?.disconnect();
    socket = null;
  },

  getSocket: () => socket,

  // 群聊 CRUD（HTTP）
  getMyRooms: () =>
    api.get<ApiResponse<ChatRoom[]>>('/chat/rooms'),

  createRoom: (data: { name: string; memberIds: string[] }) =>
    api.post<ApiResponse<ChatRoom>>('/chat/rooms', data),

  getRoomDetail: (roomId: string) =>
    api.get<ApiResponse<ChatRoom>>(`/chat/rooms/${roomId}`),

  archiveRoom: (roomId: string) =>
    api.post(`/chat/rooms/${roomId}/archive`),

  inviteMember: (roomId: string, userId: string) =>
    api.post(`/chat/rooms/${roomId}/members`, { userId }),

  removeMember: (roomId: string, userId: string) =>
    api.delete(`/chat/rooms/${roomId}/members/${userId}`),

  // 消息历史（HTTP）
  getMessages: (roomId: string, params?: { before?: string; limit?: number }) =>
    api.get<ApiResponse<PaginatedResponse<ChatMessage>>>(`/chat/rooms/${roomId}/messages`, { params }),

  // 实时消息（WebSocket）
  sendMessage: (roomId: string, data: { content: string; messageType: 'text' | 'image' | 'file'; fileUrl?: string }) => {
    socket?.emit('chat:message', { roomId, ...data });
  },

  joinRoom: (roomId: string) => {
    socket?.emit('chat:join', { roomId });
  },

  leaveRoom: (roomId: string) => {
    socket?.emit('chat:leave', { roomId });
  },
};
