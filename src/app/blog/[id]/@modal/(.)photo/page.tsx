// ============================================
// 拦截路由 - 模态框示例
// ============================================

'use client';

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

/**
 * 拦截路由示例 - 照片模态框
 * 
 * 路径说明：
 * - (.) 表示拦截同级路由
 * - @modal 是一个命名插槽
 * 
 * 当用户从博客列表点击"查看照片"时：
 * - 浅层路由：在当前页面打开模态框
 * - 直接访问：显示完整页面
 * 
 * 这是 Instagram 式的 URL 分享功能
 */
export default function PhotoModal() {
  const router = useRouter();

  // ESC 键关闭模态框
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        router.back();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [router]);

  return (
    <>
      {/* 背景遮罩 */}
      <div
        onClick={() => router.back()}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0, 0, 0, 0.8)',
          zIndex: 1000,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '20px'
        }}
      >
        {/* 模态框内容 */}
        <div
          onClick={(e) => e.stopPropagation()}
          style={{
            backgroundColor: '#fff',
            borderRadius: '12px',
            maxWidth: '800px',
            width: '100%',
            maxHeight: '90vh',
            overflow: 'auto',
            position: 'relative',
            boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1)'
          }}
        >
          {/* 关闭按钮 */}
          <button
            onClick={() => router.back()}
            style={{
              position: 'sticky',
              top: '10px',
              right: '10px',
              float: 'right',
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              border: 'none',
              backgroundColor: '#f0f0f0',
              cursor: 'pointer',
              fontSize: '20px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 1
            }}
          >
            ×
          </button>

          {/* 照片内容 */}
          <div style={{ padding: '40px' }}>
            <h2 style={{ marginTop: 0 }}>📸 照片预览（模态框）</h2>
            
            <div
              style={{
                width: '100%',
                height: '400px',
                backgroundColor: '#e3f2fd',
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '48px',
                marginBottom: '20px'
              }}
            >
              🖼️
            </div>

            <div style={{ 
              padding: '20px', 
              backgroundColor: '#fff3cd', 
              borderRadius: '8px',
              marginBottom: '20px'
            }}>
              <h3 style={{ marginTop: 0 }}>✨ 拦截路由的魔力</h3>
              <ul style={{ lineHeight: '1.8', marginBottom: 0 }}>
                <li>
                  <strong>从列表打开：</strong> 显示模态框（保持列表页面可见）
                </li>
                <li>
                  <strong>刷新页面：</strong> 显示完整页面（没有拦截）
                </li>
                <li>
                  <strong>分享URL：</strong> 其他人打开是完整页面
                </li>
                <li>
                  <strong>按 ESC 或点击背景：</strong> 关闭模态框
                </li>
              </ul>
            </div>

            <div style={{ 
              padding: '15px', 
              backgroundColor: '#f9f9f9', 
              borderRadius: '8px',
              fontSize: '14px'
            }}>
              <strong>📁 文件结构：</strong>
              <pre style={{ 
                marginTop: '10px', 
                padding: '10px',
                backgroundColor: '#fff',
                borderRadius: '4px',
                overflow: 'auto'
              }}>
{`app/blog/[id]/
  ├── page.tsx                    # 完整页面
  ├── @modal/                     # 模态框插槽
  │   └── (.)photo/              # 拦截同级路由
  │       └── page.tsx           # 模态框内容
  └── photo/                      # 完整照片页面
      └── page.tsx               # 直接访问/刷新时显示`}
              </pre>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
