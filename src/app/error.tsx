// ============================================
// 全局错误处理组件
// ============================================

'use client'; // 错误组件必须是客户端组件

import { useEffect } from 'react';

/**
 * Error 组件
 * 
 * Next.js 特殊文件 - error.tsx
 * 
 * 功能：
 * 1. 捕获页面和子组件的运行时错误
 * 2. 必须是客户端组件
 * 3. 可以在任何层级定义
 * 4. 不会捕获 layout.tsx 中的错误（需要用 global-error.tsx）
 * 
 * Props:
 * - error: 错误对象
 * - reset: 重置函数，重新渲染错误边界
 */
export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // 可以将错误日志发送到错误报告服务
    console.error('页面错误:', error);
  }, [error]);

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '400px',
      padding: '20px'
    }}>
      <div style={{
        maxWidth: '600px',
        padding: '30px',
        backgroundColor: '#fff3cd',
        border: '1px solid #ffc107',
        borderRadius: '8px',
        textAlign: 'center'
      }}>
        <h2 style={{ color: '#856404', marginTop: 0 }}>⚠️ 出错了！</h2>
        <p style={{ color: '#856404' }}>
          页面加载时发生了错误
        </p>
        
        {/* 开发环境显示错误信息 */}
        {process.env.NODE_ENV === 'development' && (
          <details style={{ 
            marginTop: '20px', 
            textAlign: 'left',
            backgroundColor: '#f8f9fa',
            padding: '15px',
            borderRadius: '4px'
          }}>
            <summary style={{ cursor: 'pointer', fontWeight: 'bold' }}>
              错误详情
            </summary>
            <pre style={{ 
              marginTop: '10px', 
              fontSize: '12px',
              overflow: 'auto'
            }}>
              {error.message}
            </pre>
          </details>
        )}

        {/* 重试按钮 */}
        <button
          onClick={reset}
          style={{
            marginTop: '20px',
            padding: '10px 20px',
            backgroundColor: '#0070f3',
            color: '#fff',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer',
            fontSize: '16px'
          }}
        >
          🔄 重试
        </button>
      </div>
    </div>
  );
}
