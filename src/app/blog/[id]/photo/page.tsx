// ============================================
// 完整照片页面
// ============================================

import Link from 'next/link';
import { getPostById } from '@/lib/data';
import { notFound } from 'next/navigation';

/**
 * 完整照片页面
 * 
 * 当用户：
 * 1. 直接访问 /blog/1/photo
 * 2. 刷新模态框页面
 * 
 * 会显示这个完整页面，而不是模态框
 */

type Props = {
  params: { id: string };
};

export default function PhotoPage({ params }: Props) {
  const post = getPostById(params.id);

  if (!post) {
    notFound();
  }

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
      <Link 
        href={`/blog/${params.id}`}
        style={{
          display: 'inline-block',
          marginBottom: '20px',
          color: '#0070f3',
          textDecoration: 'none'
        }}
      >
        ← 返回文章详情
      </Link>

      <h1>📸 照片详情页（完整页面）</h1>

      <div
        style={{
          width: '100%',
          height: '500px',
          backgroundColor: '#e3f2fd',
          borderRadius: '8px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '72px',
          marginBottom: '30px'
        }}
      >
        🖼️
      </div>

      <div style={{ marginBottom: '30px' }}>
        <h2>{post.title} - 配图</h2>
        <p style={{ color: '#666', lineHeight: '1.6' }}>
          这是文章《{post.title}》的配图页面。
          当你从文章详情页点击"查看照片"时，会以模态框形式打开。
          但如果你刷新页面或直接访问这个 URL，就会看到这个完整页面。
        </p>
      </div>

      <div style={{ 
        padding: '20px', 
        backgroundColor: '#e8f5e9', 
        borderRadius: '8px',
        marginBottom: '20px'
      }}>
        <h3 style={{ marginTop: 0 }}>🎯 拦截路由的优势</h3>
        <ul style={{ lineHeight: '1.8', marginBottom: 0 }}>
          <li>
            <strong>更好的用户体验：</strong>
            模态框保持上下文，用户不会"迷失"在页面中
          </li>
          <li>
            <strong>可分享的URL：</strong>
            即使是模态框，URL 也会更新，可以分享给他人
          </li>
          <li>
            <strong>优雅降级：</strong>
            刷新或直接访问时，显示完整页面，不会出错
          </li>
          <li>
            <strong>SEO 友好：</strong>
            搜索引擎可以索引完整页面
          </li>
        </ul>
      </div>

      <div style={{ 
        padding: '15px', 
        backgroundColor: '#fff3cd', 
        borderRadius: '8px',
        fontSize: '14px'
      }}>
        <strong>💡 使用场景：</strong>
        <ul style={{ lineHeight: '1.8', marginBottom: 0 }}>
          <li>图片/视频画廊（Instagram 式）</li>
          <li>产品快速预览</li>
          <li>登录/注册模态框</li>
          <li>购物车侧边栏</li>
        </ul>
      </div>
    </div>
  );
}
