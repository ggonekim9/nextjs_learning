// ============================================
// 博客列表页面 - 数据获取示例
// ============================================

import { mockPosts } from '@/lib/data';
import BlogCard from '@/components/BlogCard';

/**
 * 页面 Metadata
 */
export const metadata = {
  title: '博客列表',
  description: '浏览所有博客文章',
};

/**
 * BlogPage - 服务器组件
 * 
 * 数据获取方式：
 * 1. 在服务器组件中直接获取数据（无需 useEffect）
 * 2. 可以使用 async/await
 * 3. 数据在服务器端获取，不暴露 API 细节给客户端
 * 
 * 服务器组件 + 客户端组件混合使用：
 * - BlogPage（服务器组件）：负责数据获取
 * - BlogCard（客户端组件）：负责交互（悬停效果）
 */
export default async function BlogPage() {
  // 在服务器组件中直接获取数据
  // 可以直接访问数据库、文件系统等
  const posts = mockPosts;

  // 也可以调用外部 API
  // const response = await fetch('https://api.example.com/posts', {
  //   // Next.js 扩展的 fetch 选项
  //   next: { 
  //     revalidate: 3600 // 重新验证时间（秒），ISR（增量静态再生）
  //   }
  // });
  // const posts = await response.json();

  return (
    <div>
      <h1>博客文章列表</h1>
      
      <div style={{ 
        marginBottom: '20px', 
        padding: '15px', 
        backgroundColor: '#e3f2fd',
        borderRadius: '8px'
      }}>
        <p style={{ margin: 0 }}>
          💡 <strong>学习要点：</strong>
          这是一个服务器组件，数据在服务器端获取。
          BlogCard 是客户端组件，负责处理交互（悬停效果）。
          这是服务器组件和客户端组件混合使用的典型模式。
        </p>
      </div>

      {/* 
        文章列表
        注意：服务器组件可以渲染客户端组件
        数据在服务器端获取，然后作为 props 传递给客户端组件
      */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
        gap: '20px',
        marginTop: '20px'
      }}>
        {posts.map((post) => (
          <BlogCard key={post.id} post={post} />
        ))}
      </div>

      {/* 提示信息 */}
      <div style={{
        marginTop: '40px',
        padding: '20px',
        backgroundColor: '#f9f9f9',
        borderRadius: '8px'
      }}>
        <h3>📖 关于数据获取</h3>
        <ul style={{ lineHeight: '1.8' }}>
          <li>
            <strong>服务器组件数据获取：</strong>
            在服务器组件中可以直接使用 async/await 获取数据
          </li>
          <li>
            <strong>缓存控制：</strong>
            使用 fetch 的 next.revalidate 选项控制缓存
          </li>
          <li>
            <strong>动态渲染：</strong>
            使用 cookies()、headers() 或 searchParams 会触发动态渲染
          </li>
          <li>
            <strong>静态生成：</strong>
            默认情况下，页面在构建时静态生成
          </li>
        </ul>
      </div>
    </div>
  );
}
