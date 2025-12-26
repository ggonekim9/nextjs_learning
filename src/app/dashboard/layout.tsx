// ============================================
// 仪表盘布局 - 嵌套布局示例
// ============================================

import Link from 'next/link';

/**
 * DashboardLayout - 嵌套布局
 * 
 * 嵌套布局特性：
 * 1. 可以在任何路由段创建 layout.tsx
 * 2. 布局会嵌套在父布局内
 * 3. 布局在路由切换时保持不变（不重新渲染）
 * 4. 可以有自己的 UI 和逻辑
 */
export default function DashboardLayout({
  children,
  analytics,
  team,
}: {
  children: React.ReactNode;
  analytics: React.ReactNode; // 并行路由插槽
  team: React.ReactNode;      // 并行路由插槽
}) {
  return (
    <div>
      <h1>仪表盘</h1>
      
      <div style={{
        marginBottom: '20px',
        padding: '15px',
        backgroundColor: '#e3f2fd',
        borderRadius: '8px'
      }}>
        <p style={{ margin: 0 }}>
          💡 <strong>学习要点：</strong>
          这是一个嵌套布局，包含了并行路由功能。
          注意观察不同路由之间的切换效果。
        </p>
      </div>

      {/* 仪表盘导航 */}
      <nav style={{
        marginBottom: '30px',
        padding: '15px',
        backgroundColor: '#f5f5f5',
        borderRadius: '8px'
      }}>
        <div style={{ display: 'flex', gap: '15px' }}>
          <Link 
            href="/dashboard" 
            style={{
              padding: '8px 16px',
              backgroundColor: '#fff',
              borderRadius: '4px',
              textDecoration: 'none',
              color: '#333',
              border: '1px solid #ddd'
            }}
          >
            概览
          </Link>
          <Link 
            href="/dashboard/settings" 
            style={{
              padding: '8px 16px',
              backgroundColor: '#fff',
              borderRadius: '4px',
              textDecoration: 'none',
              color: '#333',
              border: '1px solid #ddd'
            }}
          >
            设置
          </Link>
        </div>
      </nav>

      {/* 
        并行路由区域
        @analytics 和 @team 是并行路由插槽
        它们同时渲染在同一个页面上
      */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '20px',
        marginBottom: '30px'
      }}>
        {/* Analytics 插槽 */}
        <div style={{
          padding: '20px',
          backgroundColor: '#e8f5e9',
          borderRadius: '8px',
          border: '1px solid #4caf50'
        }}>
          <h3 style={{ marginTop: 0 }}>📊 Analytics</h3>
          {analytics}
        </div>

        {/* Team 插槽 */}
        <div style={{
          padding: '20px',
          backgroundColor: '#fff3e0',
          borderRadius: '8px',
          border: '1px solid #ff9800'
        }}>
          <h3 style={{ marginTop: 0 }}>👥 Team</h3>
          {team}
        </div>
      </div>

      {/* 主内容区域 */}
      <div style={{
        padding: '20px',
        backgroundColor: '#fff',
        borderRadius: '8px',
        border: '1px solid #e0e0e0'
      }}>
        {children}
      </div>
    </div>
  );
}
