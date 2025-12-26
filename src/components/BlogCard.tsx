// ============================================
// 博客卡片组件 - 客户端组件
// ============================================

'use client'; // 标记为客户端组件，因为需要事件处理器

import Link from 'next/link';
import { Post } from '@/types';
import { formatDate } from '@/lib/utils';

interface Props {
  post: Post;
}

/**
 * BlogCard - 博客卡片组件
 * 
 * 为什么是客户端组件：
 * 1. 使用了事件处理器（onMouseEnter, onMouseLeave）
 * 2. 需要浏览器交互功能
 * 
 * 注意：虽然这是客户端组件，但它接收的 props（post 数据）
 * 仍然可以来自服务器组件
 */
export default function BlogCard({ post }: Props) {
  return (
    <Link
      href={`/blog/${post.id}`}
      style={{
        textDecoration: 'none',
        color: 'inherit'
      }}
    >
      <article
        style={{
          padding: '20px',
          border: '1px solid #e0e0e0',
          borderRadius: '8px',
          backgroundColor: '#fff',
          height: '100%',
          transition: 'transform 0.2s, box-shadow 0.2s',
          cursor: 'pointer'
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'translateY(-4px)';
          e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'translateY(0)';
          e.currentTarget.style.boxShadow = 'none';
        }}
      >
        {/* 文章标题 */}
        <h3 style={{ 
          marginTop: 0, 
          marginBottom: '10px',
          color: '#0070f3'
        }}>
          {post.title}
        </h3>

        {/* 文章摘要 */}
        <p style={{ 
          color: '#666', 
          fontSize: '14px',
          lineHeight: '1.6',
          marginBottom: '15px'
        }}>
          {post.excerpt}
        </p>

        {/* 文章元信息 */}
        <div style={{ 
          fontSize: '12px', 
          color: '#999',
          marginBottom: '10px'
        }}>
          <span>作者: {post.author}</span>
          <span style={{ margin: '0 8px' }}>•</span>
          <span>{formatDate(post.createdAt)}</span>
        </div>

        {/* 标签 */}
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          {post.tags.map((tag) => (
            <span
              key={tag}
              style={{
                padding: '4px 8px',
                backgroundColor: '#f0f0f0',
                borderRadius: '4px',
                fontSize: '12px',
                color: '#666'
              }}
            >
              #{tag}
            </span>
          ))}
        </div>
      </article>
    </Link>
  );
}
