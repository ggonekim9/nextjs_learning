// ============================================
// 404 页面
// ============================================

import Link from 'next/link';

/**
 * NotFound 组件
 * 
 * Next.js 特殊文件 - not-found.tsx
 * 
 * 触发条件：
 * 1. 访问不存在的路由
 * 2. 在组件中调用 notFound() 函数
 * 
 * 特点：
 * - 可以在任何层级定义
 * - 可以是服务器组件
 */
export default function NotFound() {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '400px',
      textAlign: 'center',
      padding: '20px'
    }}>
      <h1 style={{ fontSize: '72px', margin: '0' }}>404</h1>
      <h2 style={{ color: '#666' }}>页面未找到</h2>
      <p style={{ color: '#999', marginBottom: '30px' }}>
        抱歉，您访问的页面不存在
      </p>
      
      {/* 返回首页链接 */}
      <Link
        href="/"
        style={{
          padding: '12px 24px',
          backgroundColor: '#0070f3',
          color: '#fff',
          textDecoration: 'none',
          borderRadius: '5px',
          fontSize: '16px'
        }}
      >
        🏠 返回首页
      </Link>

      {/* 相关链接 */}
      <div style={{ 
        marginTop: '40px',
        display: 'flex',
        gap: '20px',
        flexWrap: 'wrap',
        justifyContent: 'center'
      }}>
        <Link href="/blog" style={{ color: '#0070f3' }}>博客</Link>
        <Link href="/dashboard" style={{ color: '#0070f3' }}>仪表盘</Link>
        <Link href="/streaming" style={{ color: '#0070f3' }}>流式渲染</Link>
      </div>
    </div>
  );
}
