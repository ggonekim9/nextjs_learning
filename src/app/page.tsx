// ============================================
// 首页 (Home Page)
// ============================================

import Link from 'next/link';
import Image from 'next/image';
import Counter from '@/components/Counter';
import TodoList from '@/components/TodoList';
import ServerComponent from '@/components/ServerComponent';
import { Suspense } from 'react';

/**
 * 页面级别的 Metadata
 * 会覆盖 layout 中的默认 metadata
 */
export const metadata = {
  title: '首页',
  description: 'Next.js 14 学习项目首页',
};

/**
 * Home Page - 服务器组件
 * 
 * Next.js 核心概念展示：
 * 1. 服务器组件和客户端组件的混合使用
 * 2. Next.js 优化组件（Image, Link）
 * 3. Suspense 边界
 */
export default function Home() {
  return (
    <div>
      <h1>欢迎来到 Next.js 14 学习项目 🚀</h1>
      
      <section style={{ marginBottom: '30px' }}>
        <h2>项目介绍</h2>
        <p>
          这是一个完整的 Next.js 14 学习项目，使用 App Router 方案。
          项目包含了 Next.js 的核心功能和最佳实践。
        </p>
      </section>

      {/* 
        Image 组件示例
        Next.js 的 Image 组件提供：
        1. 自动图片优化
        2. 懒加载
        3. 防止布局偏移
        4. 自动响应式
      */}
      <section style={{ marginBottom: '30px' }}>
        <h2>Next.js Image 优化</h2>
        <div style={{ position: 'relative', width: '200px', height: '100px' }}>
          <Image
            src="https://nextjs.org/api/docs-og?title=Next.js%2014"
            alt="Next.js Logo"
            fill
            style={{ objectFit: 'contain' }}
            priority // 优先加载（首屏图片）
          />
        </div>
        <p style={{ fontSize: '14px', color: '#666' }}>
          💡 Image 组件自动优化图片，支持懒加载和响应式
        </p>
      </section>

      {/* 
        Link 组件示例
        Next.js 的 Link 组件提供：
        1. 客户端导航（无刷新）
        2. 预取（Prefetching）
        3. 滚动恢复
      */}
      <section style={{ marginBottom: '30px' }}>
        <h2>快速导航</h2>
        <div style={{ display: 'flex', gap: '15px', flexWrap: 'wrap' }}>
          <Link 
            href="/blog" 
            style={{
              padding: '10px 20px',
              backgroundColor: '#0070f3',
              color: '#fff',
              textDecoration: 'none',
              borderRadius: '5px'
            }}
          >
            📝 博客列表（动态路由）
          </Link>
          <Link 
            href="/dashboard" 
            style={{
              padding: '10px 20px',
              backgroundColor: '#7928ca',
              color: '#fff',
              textDecoration: 'none',
              borderRadius: '5px'
            }}
          >
            📊 仪表盘（并行路由）
          </Link>
          <Link 
            href="/streaming" 
            style={{
              padding: '10px 20px',
              backgroundColor: '#ff0080',
              color: '#fff',
              textDecoration: 'none',
              borderRadius: '5px'
            }}
          >
            🌊 流式渲染（Suspense）
          </Link>
          <Link 
            href="/font-demo" 
            style={{
              padding: '10px 20px',
              backgroundColor: '#ff9800',
              color: '#fff',
              textDecoration: 'none',
              borderRadius: '5px'
            }}
          >
            🔤 字体优化
          </Link>
          <Link 
            href="/isr-demo" 
            style={{
              padding: '10px 20px',
              backgroundColor: '#4caf50',
              color: '#fff',
              textDecoration: 'none',
              borderRadius: '5px'
            }}
          >
            ⚡ ISR 缓存策略
          </Link>
        </div>
      </section>

      {/* 
        服务器组件和客户端组件混合
        - ServerComponent 是服务器组件（可以使用 async/await）
        - Counter 和 TodoList 是客户端组件（使用 MobX 和 hooks）
      */}
      <section style={{ marginBottom: '30px' }}>
        <h2>服务器组件 vs 客户端组件</h2>
        
        {/* 
          Suspense 边界
          用于包裹异步服务器组件，显示加载状态
        */}
        <Suspense fallback={
          <div style={{ 
            padding: '20px', 
            backgroundColor: '#f0f0f0', 
            borderRadius: '8px' 
          }}>
            加载服务器组件中...
          </div>
        }>
          <ServerComponent />
        </Suspense>
      </section>

      {/* MobX 状态管理示例 */}
      <section style={{ marginBottom: '30px' }}>
        <h2>MobX 状态管理示例</h2>
        <Counter />
      </section>

      <section style={{ marginBottom: '30px' }}>
        <h2>复杂状态管理示例</h2>
        <TodoList />
      </section>

      {/* 核心功能清单 */}
      <section style={{ marginBottom: '30px' }}>
        <h2>包含的核心功能</h2>
        <ul style={{ lineHeight: '1.8' }}>
          <li>✅ <strong>App Router</strong> - 新一代路由系统</li>
          <li>✅ <strong>服务器组件</strong> - 默认服务器端渲染</li>
          <li>✅ <strong>客户端组件</strong> - 交互式组件</li>
          <li>✅ <strong>动态路由</strong> - 参数化路由</li>
          <li>✅ <strong>并行路由</strong> - 同时渲染多个页面</li>
          <li>✅ <strong>拦截路由</strong> - 模态框最佳实践</li>
          <li>✅ <strong>客户端导航</strong> - useRouter/usePathname</li>
          <li>✅ <strong>API Routes</strong> - 内置 API 端点</li>
          <li>✅ <strong>Server Actions</strong> - 服务器端函数</li>
          <li>✅ <strong>流式渲染</strong> - Suspense 和 Streaming</li>
          <li>✅ <strong>Font Optimization</strong> - 字体性能优化</li>
          <li>✅ <strong>ISR/Revalidation</strong> - 增量静态再生</li>
          <li>✅ <strong>MobX 状态管理</strong> - 响应式状态</li>
          <li>✅ <strong>Metadata API</strong> - SEO 优化</li>
          <li>✅ <strong>Image 优化</strong> - 自动图片优化</li>
          <li>✅ <strong>错误处理</strong> - error.tsx 和 not-found.tsx</li>
          <li>✅ <strong>加载状态</strong> - loading.tsx</li>
        </ul>
      </section>

      <section>
        <h2>学习建议</h2>
        <div style={{ 
          padding: '20px', 
          backgroundColor: '#fff3cd', 
          borderRadius: '8px',
          border: '1px solid #ffc107'
        }}>
          <p>📚 <strong>推荐学习路径：</strong></p>
          <ol style={{ lineHeight: '1.8' }}>
            <li>理解服务器组件和客户端组件的区别（查看本页示例）</li>
            <li>学习文件路由系统（访问博客页面）</li>
            <li>掌握数据获取方法（查看 API 示例）</li>
            <li>了解 MobX 状态管理（查看计数器和待办事项）</li>
            <li>探索高级路由功能（查看仪表盘）</li>
            <li>学习性能优化（流式渲染页面）</li>
          </ol>
        </div>
      </section>
    </div>
  );
}
