// ============================================
// 客户端导航组件 - useRouter & usePathname 演示
// ============================================

'use client';

import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import { useState, useEffect } from 'react';
import { mockPosts } from '@/lib/data';

/**
 * ClientNavigation - 演示客户端导航 Hooks
 * 
 * 重要 Hooks：
 * 1. useRouter - 编程式导航
 * 2. usePathname - 获取当前路径
 * 3. useSearchParams - 获取查询参数
 */

type Props = {
  currentPostId: string;
};

export default function ClientNavigation({ currentPostId }: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isNavigating, setIsNavigating] = useState(false);

  // 获取当前文章索引
  const currentIndex = mockPosts.findIndex(p => p.id === currentPostId);
  const hasPrev = currentIndex > 0;
  const hasNext = currentIndex < mockPosts.length - 1;

  // 监听路由变化
  useEffect(() => {
    setIsNavigating(false);
  }, [pathname]);

  // 导航到上一篇
  const goToPrev = () => {
    if (hasPrev) {
      setIsNavigating(true);
      const prevPost = mockPosts[currentIndex - 1];
      router.push(`/blog/${prevPost.id}`);
    }
  };

  // 导航到下一篇
  const goToNext = () => {
    if (hasNext) {
      setIsNavigating(true);
      const nextPost = mockPosts[currentIndex + 1];
      router.push(`/blog/${nextPost.id}`);
    }
  };

  // 返回列表
  const goBack = () => {
    setIsNavigating(true);
    router.back(); // 或者 router.push('/blog')
  };

  // 刷新页面
  const handleRefresh = () => {
    router.refresh();
  };

  // 预取下一篇（提升性能）
  useEffect(() => {
    if (hasNext) {
      const nextPost = mockPosts[currentIndex + 1];
      router.prefetch(`/blog/${nextPost.id}`);
    }
  }, [currentIndex, hasNext, router]);

  return (
    <div style={{ marginTop: '40px' }}>
      {/* 导航按钮 */}
      <section style={{
        padding: '20px',
        backgroundColor: '#fff',
        borderRadius: '8px',
        border: '1px solid #e0e0e0',
        marginBottom: '20px'
      }}>
        <h3 style={{ marginTop: 0, marginBottom: '15px' }}>
          🧭 客户端导航控制
        </h3>

        <div style={{ 
          display: 'flex', 
          gap: '10px', 
          flexWrap: 'wrap',
          marginBottom: '15px' 
        }}>
          <button
            onClick={goBack}
            disabled={isNavigating}
            style={{
              padding: '10px 20px',
              backgroundColor: isNavigating ? '#ccc' : '#666',
              color: '#fff',
              border: 'none',
              borderRadius: '5px',
              cursor: isNavigating ? 'not-allowed' : 'pointer',
              fontSize: '14px'
            }}
          >
            ← 返回（router.back）
          </button>

          <button
            onClick={goToPrev}
            disabled={!hasPrev || isNavigating}
            style={{
              padding: '10px 20px',
              backgroundColor: !hasPrev || isNavigating ? '#ccc' : '#0070f3',
              color: '#fff',
              border: 'none',
              borderRadius: '5px',
              cursor: !hasPrev || isNavigating ? 'not-allowed' : 'pointer',
              fontSize: '14px'
            }}
          >
            ← 上一篇（router.push）
          </button>

          <button
            onClick={goToNext}
            disabled={!hasNext || isNavigating}
            style={{
              padding: '10px 20px',
              backgroundColor: !hasNext || isNavigating ? '#ccc' : '#0070f3',
              color: '#fff',
              border: 'none',
              borderRadius: '5px',
              cursor: !hasNext || isNavigating ? 'not-allowed' : 'pointer',
              fontSize: '14px'
            }}
          >
            下一篇 →（router.push）
          </button>

          <button
            onClick={handleRefresh}
            style={{
              padding: '10px 20px',
              backgroundColor: '#ff9800',
              color: '#fff',
              border: 'none',
              borderRadius: '5px',
              cursor: 'pointer',
              fontSize: '14px'
            }}
          >
            🔄 刷新（router.refresh）
          </button>
        </div>

        {isNavigating && (
          <div style={{
            padding: '10px',
            backgroundColor: '#e3f2fd',
            borderRadius: '4px',
            fontSize: '14px',
            color: '#0070f3'
          }}>
            ⏳ 导航中...
          </div>
        )}
      </section>

      {/* 路径信息展示 */}
      <section style={{
        padding: '20px',
        backgroundColor: '#f9f9f9',
        borderRadius: '8px',
        marginBottom: '20px'
      }}>
        <h3 style={{ marginTop: 0, marginBottom: '15px' }}>
          📍 当前路由信息
        </h3>

        <div style={{ fontSize: '14px', lineHeight: '2' }}>
          <div>
            <strong>pathname:</strong>{' '}
            <code style={{
              padding: '2px 6px',
              backgroundColor: '#e0e0e0',
              borderRadius: '3px'
            }}>
              {pathname}
            </code>
          </div>
          
          <div>
            <strong>当前文章 ID:</strong>{' '}
            <code style={{
              padding: '2px 6px',
              backgroundColor: '#e0e0e0',
              borderRadius: '3px'
            }}>
              {currentPostId}
            </code>
          </div>

          <div>
            <strong>文章位置:</strong>{' '}
            {currentIndex + 1} / {mockPosts.length}
          </div>

          {searchParams.toString() && (
            <div>
              <strong>查询参数:</strong>{' '}
              <code style={{
                padding: '2px 6px',
                backgroundColor: '#e0e0e0',
                borderRadius: '3px'
              }}>
                ?{searchParams.toString()}
              </code>
            </div>
          )}
        </div>
      </section>

      {/* 学习要点 */}
      <section style={{
        padding: '20px',
        backgroundColor: '#fff3cd',
        borderRadius: '8px',
        border: '1px solid #ffc107'
      }}>
        <h3 style={{ marginTop: 0 }}>📚 客户端导航 Hooks</h3>
        
        <div style={{ fontSize: '14px', lineHeight: '1.8' }}>
          <h4 style={{ marginBottom: '10px', fontSize: '16px' }}>
            1️⃣ useRouter（编程式导航）
          </h4>
          <ul style={{ marginBottom: '15px' }}>
            <li>
              <code>router.push('/path')</code> - 导航到新页面（添加历史记录）
            </li>
            <li>
              <code>router.replace('/path')</code> - 替换当前历史记录
            </li>
            <li>
              <code>router.back()</code> - 返回上一页
            </li>
            <li>
              <code>router.forward()</code> - 前进到下一页
            </li>
            <li>
              <code>router.refresh()</code> - 刷新当前路由（重新获取数据）
            </li>
            <li>
              <code>router.prefetch('/path')</code> - 预取页面（提升性能）
            </li>
          </ul>

          <h4 style={{ marginBottom: '10px', fontSize: '16px' }}>
            2️⃣ usePathname（获取当前路径）
          </h4>
          <ul style={{ marginBottom: '15px' }}>
            <li>返回当前路径字符串，如 <code>/blog/1</code></li>
            <li>不包含域名和查询参数</li>
            <li>常用于高亮当前导航项</li>
          </ul>

          <h4 style={{ marginBottom: '10px', fontSize: '16px' }}>
            3️⃣ useSearchParams（查询参数）
          </h4>
          <ul style={{ marginBottom: 0 }}>
            <li>返回 URLSearchParams 对象</li>
            <li>
              <code>searchParams.get('key')</code> - 获取参数值
            </li>
            <li>常用于筛选、搜索等功能</li>
          </ul>
        </div>
      </section>
    </div>
  );
}
