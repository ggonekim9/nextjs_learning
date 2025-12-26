// ============================================
// 模拟数据库数据
// ============================================

import { Post, User } from '@/types';

/**
 * 模拟博客文章数据
 */
export const mockPosts: Post[] = [
  {
    id: '1',
    title: 'Next.js 14 App Router 入门',
    content: '这是一篇关于 Next.js 14 App Router 的详细介绍文章。App Router 是 Next.js 13 引入的新路由系统，它带来了许多强大的功能，如服务器组件、流式渲染、并行路由等。',
    excerpt: 'Next.js 14 App Router 新特性介绍',
    author: '张三',
    createdAt: '2024-01-15',
    tags: ['Next.js', 'React', 'App Router']
  },
  {
    id: '2',
    title: 'React Server Components 深入理解',
    content: 'React Server Components (RSC) 是 React 团队推出的新特性，允许组件在服务器端渲染，减少客户端 JavaScript 包大小。',
    excerpt: '深入了解 React 服务器组件的工作原理',
    author: '李四',
    createdAt: '2024-01-20',
    tags: ['React', 'Server Components']
  },
  {
    id: '3',
    title: 'MobX 状态管理最佳实践',
    content: 'MobX 是一个简单、可扩展的状态管理库。本文将介绍如何在 Next.js 项目中使用 MobX 进行状态管理。',
    excerpt: '在 Next.js 中使用 MobX 的最佳实践',
    author: '王五',
    createdAt: '2024-01-25',
    tags: ['MobX', '状态管理', 'Next.js']
  }
];

/**
 * 模拟用户数据
 */
export const mockUsers: User[] = [
  {
    id: '1',
    name: '张三',
    email: 'zhangsan@example.com',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Zhang'
  },
  {
    id: '2',
    name: '李四',
    email: 'lisi@example.com',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Li'
  },
  {
    id: '3',
    name: '王五',
    email: 'wangwu@example.com',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Wang'
  }
];

/**
 * 根据ID获取文章
 */
export function getPostById(id: string): Post | undefined {
  return mockPosts.find(post => post.id === id);
}

/**
 * 根据ID获取用户
 */
export function getUserById(id: string): User | undefined {
  return mockUsers.find(user => user.id === id);
}
