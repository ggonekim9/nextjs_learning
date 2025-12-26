// ============================================
// 类型定义文件
// ============================================

/**
 * 博客文章类型
 */
export interface Post {
  id: string;
  title: string;
  content: string;
  excerpt: string;
  author: string;
  createdAt: string;
  tags: string[];
}

/**
 * 用户类型
 */
export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
}

/**
 * API 响应类型
 */
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

/**
 * 待办事项类型
 */
export interface Todo {
  id: string;
  title: string;
  completed: boolean;
  createdAt: string;
}
