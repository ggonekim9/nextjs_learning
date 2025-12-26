// ============================================
// API 调用示例页面
// ============================================

'use client';

import { useState } from 'react';
import { useStore } from '@/stores';
import { observer } from 'mobx-react-lite';

/**
 * APIExamplePage - API 调用和 Server Actions 示例
 * 
 * 这是一个客户端组件，演示：
 * 1. 如何调用 API Routes
 * 2. 如何处理响应
 * 3. 如何显示加载和错误状态
 */
const APIExamplePage = observer(() => {
  const [posts, setPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [apiResponse, setApiResponse] = useState<any>(null);

  // 获取文章列表
  const fetchPosts = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch('/api/posts');
      const data = await response.json();
      
      if (data.success) {
        setPosts(data.data);
        setApiResponse(data);
      } else {
        setError(data.error || '获取失败');
      }
    } catch (err) {
      setError('网络请求失败');
    } finally {
      setLoading(false);
    }
  };

  // 获取单个文章
  const fetchPost = async (id: string) => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch(`/api/posts/${id}`);
      const data = await response.json();
      setApiResponse(data);
    } catch (err) {
      setError('网络请求失败');
    } finally {
      setLoading(false);
    }
  };

  // 创建文章
  const createPost = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch('/api/posts', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          title: '新文章标题',
          content: '这是一篇通过 API 创建的新文章',
          tags: ['API', 'Next.js']
        })
      });
      
      const data = await response.json();
      setApiResponse(data);
    } catch (err) {
      setError('创建失败');
    } finally {
      setLoading(false);
    }
  };

  // 测试简单 API
  const testHelloAPI = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch('/api/hello?name=Next.js学习者');
      const data = await response.json();
      setApiResponse(data);
    } catch (err) {
      setError('请求失败');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h1>API 调用示例</h1>

      <div style={{
        marginBottom: '30px',
        padding: '20px',
        backgroundColor: '#e3f2fd',
        borderRadius: '8px'
      }}>
        <p style={{ margin: 0 }}>
          💡 <strong>学习要点：</strong>
          演示如何在客户端组件中调用 API Routes，
          以及如何处理加载状态和错误。
        </p>
      </div>

      {/* API 测试按钮 */}
      <section style={{ marginBottom: '30px' }}>
        <h2>测试 API Routes</h2>
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <button
            onClick={fetchPosts}
            disabled={loading}
            style={{
              padding: '10px 20px',
              backgroundColor: '#0070f3',
              color: '#fff',
              border: 'none',
              borderRadius: '5px',
              cursor: loading ? 'not-allowed' : 'pointer',
              opacity: loading ? 0.6 : 1
            }}
          >
            GET /api/posts
          </button>

          <button
            onClick={() => fetchPost('1')}
            disabled={loading}
            style={{
              padding: '10px 20px',
              backgroundColor: '#7928ca',
              color: '#fff',
              border: 'none',
              borderRadius: '5px',
              cursor: loading ? 'not-allowed' : 'pointer',
              opacity: loading ? 0.6 : 1
            }}
          >
            GET /api/posts/1
          </button>

          <button
            onClick={createPost}
            disabled={loading}
            style={{
              padding: '10px 20px',
              backgroundColor: '#4caf50',
              color: '#fff',
              border: 'none',
              borderRadius: '5px',
              cursor: loading ? 'not-allowed' : 'pointer',
              opacity: loading ? 0.6 : 1
            }}
          >
            POST /api/posts
          </button>

          <button
            onClick={testHelloAPI}
            disabled={loading}
            style={{
              padding: '10px 20px',
              backgroundColor: '#ff9800',
              color: '#fff',
              border: 'none',
              borderRadius: '5px',
              cursor: loading ? 'not-allowed' : 'pointer',
              opacity: loading ? 0.6 : 1
            }}
          >
            GET /api/hello
          </button>
        </div>
      </section>

      {/* 加载状态 */}
      {loading && (
        <div style={{
          padding: '20px',
          backgroundColor: '#f0f0f0',
          borderRadius: '8px',
          marginBottom: '20px'
        }}>
          ⏳ 加载中...
        </div>
      )}

      {/* 错误状态 */}
      {error && (
        <div style={{
          padding: '20px',
          backgroundColor: '#ffebee',
          color: '#c62828',
          borderRadius: '8px',
          marginBottom: '20px'
        }}>
          ❌ 错误: {error}
        </div>
      )}

      {/* API 响应 */}
      {apiResponse && !loading && (
        <section style={{ marginBottom: '30px' }}>
          <h2>API 响应</h2>
          <pre style={{
            backgroundColor: '#f5f5f5',
            padding: '20px',
            borderRadius: '8px',
            overflow: 'auto',
            fontSize: '14px',
            lineHeight: '1.5'
          }}>
            {JSON.stringify(apiResponse, null, 2)}
          </pre>
        </section>
      )}

      {/* 文章列表 */}
      {posts.length > 0 && (
        <section>
          <h2>文章列表</h2>
          <div style={{
            display: 'grid',
            gap: '15px'
          }}>
            {posts.map((post) => (
              <div
                key={post.id}
                style={{
                  padding: '15px',
                  backgroundColor: '#fff',
                  border: '1px solid #e0e0e0',
                  borderRadius: '8px'
                }}
              >
                <h3 style={{ marginTop: 0, color: '#0070f3' }}>
                  {post.title}
                </h3>
                <p style={{ color: '#666', fontSize: '14px' }}>
                  {post.excerpt}
                </p>
                <div style={{ fontSize: '12px', color: '#999' }}>
                  作者: {post.author} | {post.createdAt}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 学习要点 */}
      <section style={{
        marginTop: '30px',
        padding: '20px',
        backgroundColor: '#f9f9f9',
        borderRadius: '8px'
      }}>
        <h2>📚 API 调用要点</h2>
        <ul style={{ lineHeight: '1.8' }}>
          <li>
            <strong>API Routes 位置：</strong>
            app/api 目录下的 route.ts 文件
          </li>
          <li>
            <strong>HTTP 方法：</strong>
            导出 GET, POST, PUT, DELETE 等函数
          </li>
          <li>
            <strong>客户端调用：</strong>
            使用 fetch 或其他 HTTP 客户端
          </li>
          <li>
            <strong>响应格式：</strong>
            使用 NextResponse.json() 返回 JSON
          </li>
          <li>
            <strong>错误处理：</strong>
            使用 try-catch 捕获错误，返回适当的状态码
          </li>
          <li>
            <strong>动态路由：</strong>
            使用 [param] 创建动态 API 端点
          </li>
        </ul>

        <h3 style={{ marginTop: '20px' }}>💻 代码示例</h3>
        <pre style={{
          backgroundColor: '#f5f5f5',
          padding: '15px',
          borderRadius: '4px',
          overflow: 'auto',
          fontSize: '13px'
        }}>
{`// API Route (app/api/posts/route.ts)
export async function GET(request: NextRequest) {
  const data = await fetchData();
  return NextResponse.json({ success: true, data });
}

// 客户端调用
const response = await fetch('/api/posts');
const data = await response.json();`}
        </pre>
      </section>
    </div>
  );
});

APIExamplePage.displayName = 'APIExamplePage';

export default APIExamplePage;
