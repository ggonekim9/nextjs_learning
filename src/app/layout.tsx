// ============================================
// 根布局组件 (Root Layout)
// ============================================

import type { Metadata } from 'next';
import { StoreProviderWrapper } from '@/components/StoreProvider';
import Link from 'next/link';

/**
 * Metadata API - SEO 优化
 * 
 * Next.js 14 提供了强大的 Metadata API 用于 SEO
 * 可以是静态对象或动态函数
 */
export const metadata: Metadata = {
  title: {
    // 默认标题
    default: 'Next.js 学习项目',
    // 标题模板，%s 会被子页面的标题替换
    template: '%s | Next.js 学习项目'
  },
  description: '一个完整的 Next.js 14 学习项目，包含 App Router、Server Components、MobX 等核心功能',
  keywords: ['Next.js', 'React', 'App Router', 'MobX', '学习项目'],
  authors: [{ name: 'Your Name' }],
  // Open Graph 标签（社交媒体分享）
  openGraph: {
    title: 'Next.js 学习项目',
    description: 'Next.js 14 完整学习示例',
    type: 'website',
  },
};

/**
 * RootLayout 组件
 * 
 * 布局特性：
 * 1. layout.tsx 是必需的根布局
 * 2. 必须包含 <html> 和 <body> 标签
 * 3. 布局在路由切换时不会重新渲染（保持状态）
 * 4. 布局可以嵌套
 * 5. 默认是服务器组件，但可以包含客户端组件
 */
export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="zh-CN">
      <body style={{ margin: 0, fontFamily: 'system-ui, sans-serif' }}>
        {/* 
          StoreProviderWrapper 是客户端组件
          它为整个应用提供 MobX store
          虽然 layout 是服务器组件，但可以包含客户端组件作为子组件
        */}
        <StoreProviderWrapper>
          {/* 全局导航栏 */}
          <nav style={{
            backgroundColor: '#333',
            color: '#fff',
            padding: '1rem 2rem',
            marginBottom: '20px'
          }}>
            <div style={{ 
              maxWidth: '1200px', 
              margin: '0 auto',
              display: 'flex',
              gap: '20px',
              alignItems: 'center',
              flexWrap: 'wrap'
            }}>
              <Link 
                href="/" 
                style={{ color: '#fff', textDecoration: 'none', fontWeight: 'bold' }}
              >
                首页
              </Link>
              <Link 
                href="/blog" 
                style={{ color: '#fff', textDecoration: 'none' }}
              >
                博客
              </Link>
              <Link 
                href="/dashboard" 
                style={{ color: '#fff', textDecoration: 'none' }}
              >
                仪表盘
              </Link>
              <Link 
                href="/streaming" 
                style={{ color: '#fff', textDecoration: 'none' }}
              >
                流式渲染
              </Link>
              <Link 
                href="/api-example" 
                style={{ color: '#fff', textDecoration: 'none' }}
              >
                API示例
              </Link>
              <Link 
                href="/server-actions" 
                style={{ color: '#fff', textDecoration: 'none' }}
              >
                Server Actions
              </Link>
              <Link 
                href="/cookies-headers" 
                style={{ color: '#fff', textDecoration: 'none' }}
              >
                Cookies/Headers
              </Link>
              <Link 
                href="/font-demo" 
                style={{ color: '#fff', textDecoration: 'none' }}
              >
                字体优化
              </Link>
              <Link 
                href="/isr-demo" 
                style={{ color: '#fff', textDecoration: 'none' }}
              >
                ISR缓存
              </Link>
              <Link 
                href="/about" 
                style={{ color: '#fff', textDecoration: 'none' }}
              >
                关于
              </Link>
            </div>
          </nav>

          {/* 主内容区域 */}
          <main style={{ 
            maxWidth: '1200px', 
            margin: '0 auto', 
            padding: '0 20px' 
          }}>
            {children}
          </main>

          {/* 全局页脚 */}
          <footer style={{
            marginTop: '40px',
            padding: '20px',
            textAlign: 'center',
            backgroundColor: '#f5f5f5',
            color: '#666'
          }}>
            <p>Next.js 14 学习项目 © 2024</p>
          </footer>
        </StoreProviderWrapper>
      </body>
    </html>
  );
}
