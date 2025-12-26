// ============================================
// 博客详情页面 - 动态路由示例
// ============================================

import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getPostById, mockPosts } from '@/lib/data';
import { formatDate } from '@/lib/utils';
import type { Metadata } from 'next';
import ClientNavigation from '@/components/ClientNavigation';

/**
 * 动态路由参数类型
 */
type Props = {
  params: { id: string };
};

/**
 * generateStaticParams - 静态生成路径
 * 
 * 在构建时生成所有可能的动态路由
 * 这是 Next.js 14 App Router 的静态生成方式
 * 
 * 返回值：参数对象数组
 */
export async function generateStaticParams() {
  // 返回所有文章的 ID
  // 在构建时，Next.js 会为每个 ID 生成静态页面
  return mockPosts.map((post) => ({
    id: post.id,
  }));
}

/**
 * generateMetadata - 动态生成 Metadata
 * 
 * 根据页面参数生成不同的 metadata
 * 这对 SEO 非常重要
 */
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getPostById(params.id);

  if (!post) {
    return {
      title: '文章未找到',
    };
  }

  return {
    title: post.title,
    description: post.excerpt,
    keywords: post.tags,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: 'article',
    },
  };
}

/**
 * BlogPostPage - 博客详情页
 * 
 * 动态路由特性：
 * 1. 文件路径：app/blog/[id]/page.tsx
 * 2. 访问路径：/blog/1, /blog/2 等
 * 3. 参数通过 params 获取
 * 4. 可以使用 generateStaticParams 预生成静态页面
 */
export default async function BlogPostPage({ params }: Props) {
  // 获取路由参数
  const { id } = params;

  // 根据 ID 获取文章数据
  const post = getPostById(id);

  // 如果文章不存在，显示 404 页面
  if (!post) {
    notFound(); // 这会触发最近的 not-found.tsx
  }

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
      {/* 返回链接 */}
      <Link 
        href="/blog"
        style={{
          display: 'inline-block',
          marginBottom: '20px',
          color: '#0070f3',
          textDecoration: 'none'
        }}
      >
        ← 返回博客列表
      </Link>

      {/* 文章头部 */}
      <article>
        <header style={{ marginBottom: '30px' }}>
          <h1 style={{ 
            fontSize: '36px', 
            marginBottom: '15px',
            lineHeight: '1.3'
          }}>
            {post.title}
          </h1>

          {/* 元信息 */}
          <div style={{ 
            color: '#666', 
            fontSize: '14px',
            marginBottom: '15px'
          }}>
            <span>作者: {post.author}</span>
            <span style={{ margin: '0 10px' }}>•</span>
            <span>发布于 {formatDate(post.createdAt)}</span>
          </div>

          {/* 标签 */}
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {post.tags.map((tag) => (
              <span
                key={tag}
                style={{
                  padding: '6px 12px',
                  backgroundColor: '#e3f2fd',
                  borderRadius: '4px',
                  fontSize: '14px',
                  color: '#0070f3'
                }}
              >
                #{tag}
              </span>
            ))}
          </div>
        </header>

        {/* 文章内容 */}
        <div style={{
          lineHeight: '1.8',
          fontSize: '16px',
          color: '#333'
        }}>
          <p>{post.content}</p>
        </div>

        {/* 拦截路由演示 - 照片模态框 */}
        <div style={{
          marginTop: '30px',
          padding: '20px',
          backgroundColor: '#f3e5f5',
          borderRadius: '8px'
        }}>
          <h3 style={{ marginTop: 0 }}>📸 文章配图</h3>
          <p style={{ fontSize: '14px', color: '#666', marginBottom: '15px' }}>
            点击下方按钮，体验拦截路由的模态框效果
          </p>
          <Link
            href={`/blog/${id}/photo`}
            style={{
              display: 'inline-block',
              padding: '10px 20px',
              backgroundColor: '#9c27b0',
              color: '#fff',
              textDecoration: 'none',
              borderRadius: '5px',
              fontSize: '14px'
            }}
          >
            🖼️ 查看照片（模态框演示）
          </Link>
          <p style={{ 
            fontSize: '12px', 
            color: '#666', 
            marginTop: '10px',
            marginBottom: 0 
          }}>
            💡 从这里点击会打开模态框，直接访问或刷新则显示完整页面
          </p>
        </div>
      </article>

      {/* 客户端导航组件 */}
      <ClientNavigation currentPostId={id} />

      {/* 相关文章 */}
      <section style={{
        marginTop: '60px',
        padding: '30px',
        backgroundColor: '#f9f9f9',
        borderRadius: '8px'
      }}>
        <h2>相关文章</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          {mockPosts
            .filter(p => p.id !== id)
            .slice(0, 3)
            .map((relatedPost) => (
              <Link
                key={relatedPost.id}
                href={`/blog/${relatedPost.id}`}
                style={{
                  padding: '15px',
                  backgroundColor: '#fff',
                  borderRadius: '4px',
                  textDecoration: 'none',
                  color: 'inherit',
                  border: '1px solid #e0e0e0'
                }}
              >
                <h3 style={{ 
                  margin: '0 0 8px 0', 
                  fontSize: '18px',
                  color: '#0070f3'
                }}>
                  {relatedPost.title}
                </h3>
                <p style={{ 
                  margin: 0, 
                  fontSize: '14px', 
                  color: '#666' 
                }}>
                  {relatedPost.excerpt}
                </p>
              </Link>
            ))}
        </div>
      </section>

      {/* 学习要点 */}
      <div style={{
        marginTop: '40px',
        padding: '20px',
        backgroundColor: '#fff3cd',
        borderRadius: '8px',
        border: '1px solid #ffc107'
      }}>
        <h3>📚 动态路由学习要点</h3>
        <ul style={{ lineHeight: '1.8', marginBottom: 0 }}>
          <li>
            <strong>文件命名：</strong>
            使用 [id] 创建动态路由参数
          </li>
          <li>
            <strong>获取参数：</strong>
            通过 params 对象获取路由参数
          </li>
          <li>
            <strong>静态生成：</strong>
            使用 generateStaticParams 预生成所有页面
          </li>
          <li>
            <strong>动态 Metadata：</strong>
            使用 generateMetadata 为每个页面生成不同的 SEO 信息
          </li>
          <li>
            <strong>404 处理：</strong>
            使用 notFound() 函数触发 not-found.tsx
          </li>
        </ul>
      </div>
    </div>
  );
}
