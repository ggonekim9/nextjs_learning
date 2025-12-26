// ============================================
// ISR (Incremental Static Regeneration) 演示
// 增量静态再生 - 缓存与重新验证策略
// ============================================

import { revalidatePath, revalidateTag } from 'next/cache';
import RevalidateButton from '@/components/RevalidateButton';

/**
 * ISR 配置
 * 
 * revalidate: 自动重新验证时间（秒）
 * - 0: 每次请求都重新生成（动态渲染）
 * - 60: 60秒后重新验证
 * - false: 永久缓存，直到手动重新验证
 */
export const revalidate = 60; // 60秒后重新验证

/**
 * 或者在 fetch 中配置（更细粒度的控制）
 */
async function getData() {
  // 方式1: 时间基础的重新验证
  const res1 = await fetch('https://api.example.com/data', {
    next: { revalidate: 3600 } // 1小时后重新验证
  });

  // 方式2: 标签基础的重新验证
  const res2 = await fetch('https://api.example.com/posts', {
    next: { tags: ['posts'] } // 通过标签手动重新验证
  });

  // 方式3: 不缓存（每次都获取最新数据）
  const res3 = await fetch('https://api.example.com/dynamic', {
    cache: 'no-store' // 等同于 revalidate: 0
  });

  return {
    staticData: { message: '这是静态生成的数据' },
    timestamp: new Date().toISOString(),
  };
}

/**
 * Metadata
 */
export const metadata = {
  title: 'ISR 缓存策略演示',
  description: 'Next.js Incremental Static Regeneration 最佳实践',
};

/**
 * ISRDemoPage - 演示各种缓存和重新验证策略
 */
export default async function ISRDemoPage() {
  const data = await getData();

  // 模拟从数据库/API获取的数据
  const posts = [
    { id: 1, title: '文章 1', updatedAt: '2024-01-15' },
    { id: 2, title: '文章 2', updatedAt: '2024-01-16' },
    { id: 3, title: '文章 3', updatedAt: '2024-01-17' },
  ];

  return (
    <div>
      <h1>⚡ ISR - 增量静态再生</h1>

      <div style={{
        padding: '20px',
        backgroundColor: '#e3f2fd',
        borderRadius: '8px',
        marginBottom: '30px'
      }}>
        <p style={{ margin: 0 }}>
          <strong>💡 什么是 ISR？</strong>
          <br />
          ISR 允许你在构建后更新静态内容，无需重新构建整个站点。
          它结合了静态生成的性能优势和动态渲染的灵活性。
        </p>
      </div>

      {/* 当前状态 */}
      <section style={{
        padding: '30px',
        backgroundColor: '#fff',
        borderRadius: '8px',
        border: '1px solid #e0e0e0',
        marginBottom: '30px'
      }}>
        <h2 style={{ marginTop: 0 }}>📊 当前页面状态</h2>
        
        <div style={{
          padding: '20px',
          backgroundColor: '#f5f5f5',
          borderRadius: '8px',
          marginBottom: '20px'
        }}>
          <div style={{ fontSize: '14px', lineHeight: '2' }}>
            <div>
              <strong>生成时间：</strong>{' '}
              <code style={{
                padding: '2px 8px',
                backgroundColor: '#fff',
                borderRadius: '3px',
                fontSize: '13px'
              }}>
                {data.timestamp}
              </code>
            </div>
            <div>
              <strong>重新验证间隔：</strong>{' '}
              <code style={{
                padding: '2px 8px',
                backgroundColor: '#fff',
                borderRadius: '3px',
                fontSize: '13px'
              }}>
                {revalidate} 秒
              </code>
            </div>
            <div>
              <strong>数据：</strong>{' '}
              {data.staticData.message}
            </div>
          </div>
        </div>

        <div style={{
          padding: '15px',
          backgroundColor: '#fff3cd',
          borderRadius: '8px',
          fontSize: '14px',
          marginBottom: '20px'
        }}>
          <strong>🔄 重新验证机制：</strong>
          <br />
          首次请求后 60 秒内，所有访问者看到相同的缓存内容（快速响应）。
          60 秒后的第一个请求会触发后台重新生成，并更新缓存。
        </div>

        {/* 手动重新验证按钮 */}
        <RevalidateButton />
      </section>

      {/* 缓存策略对比 */}
      <section style={{ marginBottom: '30px' }}>
        <h2>🎯 缓存策略对比</h2>
        
        <div style={{
          backgroundColor: '#fff',
          borderRadius: '8px',
          border: '1px solid #e0e0e0',
          overflow: 'hidden'
        }}>
          <table style={{
            width: '100%',
            borderCollapse: 'collapse',
            fontSize: '14px'
          }}>
            <thead>
              <tr style={{ backgroundColor: '#f5f5f5' }}>
                <th style={{ 
                  padding: '15px', 
                  textAlign: 'left',
                  borderBottom: '2px solid #e0e0e0'
                }}>
                  策略
                </th>
                <th style={{ 
                  padding: '15px', 
                  textAlign: 'left',
                  borderBottom: '2px solid #e0e0e0'
                }}>
                  配置
                </th>
                <th style={{ 
                  padding: '15px', 
                  textAlign: 'left',
                  borderBottom: '2px solid #e0e0e0'
                }}>
                  使用场景
                </th>
                <th style={{ 
                  padding: '15px', 
                  textAlign: 'left',
                  borderBottom: '2px solid #e0e0e0'
                }}>
                  性能
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={{ 
                  padding: '15px',
                  borderBottom: '1px solid #e0e0e0'
                }}>
                  <strong>SSG</strong>
                  <br />
                  <span style={{ fontSize: '12px', color: '#666' }}>
                    静态生成
                  </span>
                </td>
                <td style={{ 
                  padding: '15px',
                  borderBottom: '1px solid #e0e0e0'
                }}>
                  <code style={{
                    padding: '2px 6px',
                    backgroundColor: '#f5f5f5',
                    borderRadius: '3px'
                  }}>
                    revalidate: false
                  </code>
                </td>
                <td style={{ 
                  padding: '15px',
                  borderBottom: '1px solid #e0e0e0'
                }}>
                  内容很少变化的页面
                  <br />
                  （营销页面、文档）
                </td>
                <td style={{ 
                  padding: '15px',
                  borderBottom: '1px solid #e0e0e0'
                }}>
                  ⚡⚡⚡ 最快
                </td>
              </tr>
              <tr>
                <td style={{ 
                  padding: '15px',
                  borderBottom: '1px solid #e0e0e0'
                }}>
                  <strong>ISR</strong>
                  <br />
                  <span style={{ fontSize: '12px', color: '#666' }}>
                    增量静态再生
                  </span>
                </td>
                <td style={{ 
                  padding: '15px',
                  borderBottom: '1px solid #e0e0e0'
                }}>
                  <code style={{
                    padding: '2px 6px',
                    backgroundColor: '#f5f5f5',
                    borderRadius: '3px'
                  }}>
                    revalidate: 60
                  </code>
                </td>
                <td style={{ 
                  padding: '15px',
                  borderBottom: '1px solid #e0e0e0'
                }}>
                  定期更新的内容
                  <br />
                  （博客、产品列表）
                </td>
                <td style={{ 
                  padding: '15px',
                  borderBottom: '1px solid #e0e0e0'
                }}>
                  ⚡⚡ 非常快
                </td>
              </tr>
              <tr>
                <td style={{ 
                  padding: '15px',
                  borderBottom: '1px solid #e0e0e0'
                }}>
                  <strong>SSR</strong>
                  <br />
                  <span style={{ fontSize: '12px', color: '#666' }}>
                    服务器端渲染
                  </span>
                </td>
                <td style={{ 
                  padding: '15px',
                  borderBottom: '1px solid #e0e0e0'
                }}>
                  <code style={{
                    padding: '2px 6px',
                    backgroundColor: '#f5f5f5',
                    borderRadius: '3px'
                  }}>
                    cache: 'no-store'
                  </code>
                </td>
                <td style={{ 
                  padding: '15px',
                  borderBottom: '1px solid #e0e0e0'
                }}>
                  实时数据
                  <br />
                  （个人仪表盘、实时价格）
                </td>
                <td style={{ 
                  padding: '15px',
                  borderBottom: '1px solid #e0e0e0'
                }}>
                  ⚡ 较快
                </td>
              </tr>
              <tr>
                <td style={{ 
                  padding: '15px'
                }}>
                  <strong>On-Demand</strong>
                  <br />
                  <span style={{ fontSize: '12px', color: '#666' }}>
                    按需重新验证
                  </span>
                </td>
                <td style={{ 
                  padding: '15px'
                }}>
                  <code style={{
                    padding: '2px 6px',
                    backgroundColor: '#f5f5f5',
                    borderRadius: '3px'
                  }}>
                    revalidatePath()
                  </code>
                </td>
                <td style={{ 
                  padding: '15px'
                }}>
                  内容更新时立即刷新
                  <br />
                  （CMS 更新、表单提交）
                </td>
                <td style={{ 
                  padding: '15px'
                }}>
                  ⚡⚡ 非常快
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* 文章列表示例 */}
      <section style={{ marginBottom: '30px' }}>
        <h2>📝 文章列表（ISR 示例）</h2>
        
        <div style={{
          backgroundColor: '#fff',
          borderRadius: '8px',
          border: '1px solid #e0e0e0',
          padding: '20px'
        }}>
          <p style={{ color: '#666', fontSize: '14px', marginBottom: '20px' }}>
            这个列表使用 ISR，每 60 秒自动更新一次
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {posts.map((post) => (
              <div
                key={post.id}
                style={{
                  padding: '15px',
                  backgroundColor: '#f9f9f9',
                  borderRadius: '4px',
                  border: '1px solid #e0e0e0'
                }}
              >
                <h3 style={{ margin: '0 0 8px 0', fontSize: '16px' }}>
                  {post.title}
                </h3>
                <div style={{ fontSize: '12px', color: '#666' }}>
                  更新时间: {post.updatedAt}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 重新验证方式 */}
      <section style={{ marginBottom: '30px' }}>
        <h2>🔄 重新验证方式</h2>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
          {/* 时间基础 */}
          <div style={{
            padding: '20px',
            backgroundColor: '#fff',
            borderRadius: '8px',
            border: '1px solid #e0e0e0'
          }}>
            <h3 style={{ marginTop: 0, fontSize: '18px' }}>
              ⏰ 时间基础
            </h3>
            <p style={{ fontSize: '14px', color: '#666', lineHeight: '1.6' }}>
              设置固定的时间间隔，自动重新验证缓存
            </p>
            <pre style={{
              padding: '10px',
              backgroundColor: '#f5f5f5',
              borderRadius: '4px',
              fontSize: '12px',
              overflow: 'auto'
            }}>
{`// 页面级别
export const revalidate = 3600;

// fetch 级别
fetch(url, {
  next: { revalidate: 3600 }
})`}
            </pre>
          </div>

          {/* 标签基础 */}
          <div style={{
            padding: '20px',
            backgroundColor: '#fff',
            borderRadius: '8px',
            border: '1px solid #e0e0e0'
          }}>
            <h3 style={{ marginTop: 0, fontSize: '18px' }}>
              🏷️ 标签基础
            </h3>
            <p style={{ fontSize: '14px', color: '#666', lineHeight: '1.6' }}>
              使用标签标记缓存，按需重新验证
            </p>
            <pre style={{
              padding: '10px',
              backgroundColor: '#f5f5f5',
              borderRadius: '4px',
              fontSize: '12px',
              overflow: 'auto'
            }}>
{`// 标记缓存
fetch(url, {
  next: { tags: ['posts'] }
});

// 重新验证
revalidateTag('posts')`}
            </pre>
          </div>

          {/* 路径基础 */}
          <div style={{
            padding: '20px',
            backgroundColor: '#fff',
            borderRadius: '8px',
            border: '1px solid #e0e0e0'
          }}>
            <h3 style={{ marginTop: 0, fontSize: '18px' }}>
              📂 路径基础
            </h3>
            <p style={{ fontSize: '14px', color: '#666', lineHeight: '1.6' }}>
              重新验证特定路径的缓存
            </p>
            <pre style={{
              padding: '10px',
              backgroundColor: '#f5f5f5',
              borderRadius: '4px',
              fontSize: '12px',
              overflow: 'auto'
            }}>
{`// Server Action 中
'use server'

import { revalidatePath } from 'next/cache';

revalidatePath('/blog');
revalidatePath('/blog/[id]', 'page')`}
            </pre>
          </div>
        </div>
      </section>

      {/* 最佳实践 */}
      <section style={{ marginBottom: '30px' }}>
        <div style={{
          padding: '20px',
          backgroundColor: '#fff3cd',
          borderRadius: '8px',
          border: '1px solid #ffc107'
        }}>
          <h3 style={{ marginTop: 0 }}>💡 ISR 最佳实践</h3>
          <ul style={{ lineHeight: '1.8', marginBottom: 0 }}>
            <li>
              <strong>选择合适的重新验证间隔：</strong>
              根据数据更新频率决定（不要太短）
            </li>
            <li>
              <strong>组合使用多种策略：</strong>
              不同类型的数据使用不同的缓存策略
            </li>
            <li>
              <strong>按需重新验证：</strong>
              内容更新时使用 revalidatePath/revalidateTag
            </li>
            <li>
              <strong>使用标签分组：</strong>
              相关的缓存使用相同的标签，方便批量更新
            </li>
            <li>
              <strong>监控缓存命中率：</strong>
              确保 ISR 配置达到预期效果
            </li>
            <li>
              <strong>考虑 stale-while-revalidate：</strong>
              ISR 天然支持，用户总是看到快速响应
            </li>
            <li>
              <strong>错误处理：</strong>
              重新验证失败时，继续使用旧缓存
            </li>
          </ul>
        </div>
      </section>

      {/* 代码示例 */}
      <section>
        <h2>📝 完整代码示例</h2>
        
        <div style={{
          padding: '20px',
          backgroundColor: '#f9f9f9',
          borderRadius: '8px'
        }}>
          <pre style={{
            padding: '15px',
            backgroundColor: '#fff',
            borderRadius: '4px',
            fontSize: '13px',
            lineHeight: '1.6',
            overflow: 'auto'
          }}>
{`// app/blog/page.tsx
export const revalidate = 3600; // 1小时

async function getPosts() {
  const res = await fetch('https://api.example.com/posts', {
    next: { 
      revalidate: 3600,
      tags: ['posts'] 
    }
  });
  return res.json();
}

export default async function BlogPage() {
  const posts = await getPosts();
  return <div>{/* 渲染内容 */}</div>;
}

// app/actions.ts (Server Action)
'use server';
import { revalidatePath, revalidateTag } from 'next/cache';

export async function createPost(formData: FormData) {
  // 创建文章...
  
  // 重新验证博客列表
  revalidatePath('/blog');
  
  // 或使用标签
  revalidateTag('posts');
}

// API Route
export async function POST(request: Request) {
  // 更新数据...
  
  // 触发重新验证
  revalidatePath('/blog');
  
  return Response.json({ success: true });
}`}
          </pre>
        </div>
      </section>
    </div>
  );
}
