// ============================================
// Server Actions 演示组件
// ============================================

'use client';

import { useState, useTransition } from 'react';
import { createPost, searchPosts } from '@/app/actions';
// import { updateProfile } from '@/app/actions'; // 保留以供将来使用

/**
 * ServerActionsDemo - 客户端组件
 * 
 * 演示如何在客户端组件中使用 Server Actions
 * 
 * 关键概念：
 * 1. useTransition - 处理异步状态转换
 * 2. formData - 原生表单数据
 * 3. action - 表单的 action 属性可以是函数
 */
export default function ServerActionsDemo() {
  const [result, setResult] = useState<any>(null);
  const [isPending, startTransition] = useTransition();
  const [searchResults, setSearchResults] = useState<any>(null);

  /**
   * 处理表单提交（方式一：使用 action 属性）
   */
  const handleSubmit = async (formData: FormData) => {
    // 使用 startTransition 包裹异步操作
    startTransition(async () => {
      const result = await createPost(formData);
      setResult(result);
      
      // 如果成功，清空表单
      if (result.success) {
        const form = document.getElementById('post-form') as HTMLFormElement;
        form?.reset();
      }
    });
  };

  /**
   * 处理搜索（方式二：手动调用）
   */
  const handleSearch = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const query = formData.get('query') as string;

    startTransition(async () => {
      const result = await searchPosts(query);
      setSearchResults(result);
    });
  };

  return (
    <div>
      {/* 创建文章表单 */}
      <div style={{
        padding: '20px',
        backgroundColor: '#fff',
        borderRadius: '8px',
        border: '1px solid #e0e0e0',
        marginBottom: '20px'
      }}>
        <h3 style={{ marginTop: 0 }}>创建新文章</h3>
        
        {/* 
          方式一：使用 action 属性
          这是最简单的方式，支持渐进式增强
        */}
        <form id="post-form" action={handleSubmit}>
          <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
              标题 *
            </label>
            <input
              type="text"
              name="title"
              required
              placeholder="输入文章标题"
              style={{
                width: '100%',
                padding: '8px',
                border: '1px solid #ddd',
                borderRadius: '4px',
                fontSize: '14px'
              }}
            />
          </div>

          <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
              内容 *
            </label>
            <textarea
              name="content"
              required
              placeholder="输入文章内容"
              rows={4}
              style={{
                width: '100%',
                padding: '8px',
                border: '1px solid #ddd',
                borderRadius: '4px',
                fontSize: '14px',
                resize: 'vertical'
              }}
            />
          </div>

          <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
              标签（逗号分隔）
            </label>
            <input
              type="text"
              name="tags"
              placeholder="例如: Next.js, React, TypeScript"
              style={{
                width: '100%',
                padding: '8px',
                border: '1px solid #ddd',
                borderRadius: '4px',
                fontSize: '14px'
              }}
            />
          </div>

          <button
            type="submit"
            disabled={isPending}
            style={{
              padding: '10px 20px',
              backgroundColor: isPending ? '#ccc' : '#0070f3',
              color: '#fff',
              border: 'none',
              borderRadius: '5px',
              cursor: isPending ? 'not-allowed' : 'pointer',
              fontSize: '16px'
            }}
          >
            {isPending ? '提交中...' : '创建文章'}
          </button>
        </form>

        {/* 显示结果 */}
        {result && (
          <div style={{
            marginTop: '20px',
            padding: '15px',
            backgroundColor: result.success ? '#e8f5e9' : '#ffebee',
            borderRadius: '4px',
            border: `1px solid ${result.success ? '#4caf50' : '#f44336'}`
          }}>
            <strong>{result.success ? '✅ 成功' : '❌ 失败'}</strong>
            <p style={{ margin: '5px 0 0 0' }}>
              {result.message || result.error}
            </p>
            {result.data && (
              <pre style={{
                marginTop: '10px',
                fontSize: '12px',
                backgroundColor: 'rgba(0,0,0,0.05)',
                padding: '10px',
                borderRadius: '4px',
                overflow: 'auto'
              }}>
                {JSON.stringify(result.data, null, 2)}
              </pre>
            )}
          </div>
        )}
      </div>

      {/* 搜索示例 */}
      <div style={{
        padding: '20px',
        backgroundColor: '#fff',
        borderRadius: '8px',
        border: '1px solid #e0e0e0'
      }}>
        <h3 style={{ marginTop: 0 }}>搜索文章</h3>
        
        {/* 
          方式二：手动处理表单提交
          适用于需要自定义逻辑的场景
        */}
        <form onSubmit={handleSearch}>
          <div style={{ display: 'flex', gap: '10px', marginBottom: '15px' }}>
            <input
              type="text"
              name="query"
              placeholder="输入搜索关键词..."
              style={{
                flex: 1,
                padding: '8px',
                border: '1px solid #ddd',
                borderRadius: '4px',
                fontSize: '14px'
              }}
            />
            <button
              type="submit"
              disabled={isPending}
              style={{
                padding: '8px 20px',
                backgroundColor: isPending ? '#ccc' : '#ff9800',
                color: '#fff',
                border: 'none',
                borderRadius: '5px',
                cursor: isPending ? 'not-allowed' : 'pointer'
              }}
            >
              {isPending ? '搜索中...' : '搜索'}
            </button>
          </div>
        </form>

        {/* 搜索结果 */}
        {searchResults && (
          <div>
            {searchResults.success ? (
              <div>
                <p style={{ fontWeight: 'bold', marginBottom: '10px' }}>
                  找到 {searchResults.data.length} 条结果（关键词: "{searchResults.query}"）
                </p>
                {searchResults.data.map((item: any) => (
                  <div
                    key={item.id}
                    style={{
                      padding: '10px',
                      marginBottom: '10px',
                      backgroundColor: '#f9f9f9',
                      borderRadius: '4px',
                      border: '1px solid #e0e0e0'
                    }}
                  >
                    <div style={{ fontWeight: 'bold', marginBottom: '5px' }}>
                      {item.title}
                    </div>
                    <div style={{ fontSize: '14px', color: '#666' }}>
                      {item.excerpt}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div style={{
                padding: '15px',
                backgroundColor: '#ffebee',
                borderRadius: '4px',
                color: '#d32f2f'
              }}>
                ❌ {searchResults.error}
              </div>
            )}
          </div>
        )}
      </div>

      {/* 使用说明 */}
      <div style={{
        marginTop: '20px',
        padding: '15px',
        backgroundColor: '#fff3cd',
        borderRadius: '8px',
        fontSize: '14px'
      }}>
        <strong>💡 实现说明：</strong>
        <ul style={{ marginBottom: 0, lineHeight: '1.6' }}>
          <li>
            <strong>useTransition:</strong> 跟踪异步操作状态，提供 isPending 标志
          </li>
          <li>
            <strong>action 属性:</strong> 表单的 action 可以直接接收 Server Action 函数
          </li>
          <li>
            <strong>FormData:</strong> Server Action 自动接收 FormData 对象
          </li>
          <li>
            <strong>渐进式增强:</strong> 即使 JavaScript 被禁用，表单仍然可以提交
          </li>
        </ul>
      </div>
    </div>
  );
}
