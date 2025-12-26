// ============================================
// 全局加载状态组件
// ============================================

/**
 * Loading 组件
 * 
 * Next.js 特殊文件 - loading.tsx
 * 
 * 功能：
 * 1. 在页面或布局加载时自动显示
 * 2. 基于 Suspense 实现
 * 3. 可以在任何层级定义（layout 同级）
 * 4. 自动包裹 page.tsx 和 layout.tsx
 */
export default function Loading() {
  return (
    <div style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      minHeight: '400px',
      flexDirection: 'column',
      gap: '20px'
    }}>
      {/* 简单的加载动画 */}
      <div 
        className="spinner"
        style={{
          width: '50px',
          height: '50px',
          border: '5px solid #f3f3f3',
          borderTop: '5px solid #0070f3',
          borderRadius: '50%'
        }} 
      />
      <p style={{ color: '#666' }}>加载中...</p>
      
      {/* 使用全局样式而不是 styled-jsx */}
      <style dangerouslySetInnerHTML={{
        __html: `
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
          .spinner {
            animation: spin 1s linear infinite;
          }
        `
      }} />
    </div>
  );
}
