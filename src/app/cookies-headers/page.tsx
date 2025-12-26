// ============================================
// Cookie 和 Headers 操作示例
// ============================================

import { cookies, headers } from 'next/headers';
import CookieManager from '@//components/CookieManager';

export const metadata = {
  title: 'Cookie 和 Headers 操作',
};

/**
 * CookiesHeadersPage - 服务器组件
 * 
 * 演示如何在服务器组件中读取 cookies 和 headers
 */
export default function CookiesHeadersPage() {
  // ========================================
  // 读取 Cookies（服务器端）
  // ========================================
  const cookieStore = cookies();
  
  // 获取所有 cookies
  const allCookies = cookieStore.getAll();
  
  // 获取特定 cookie
  const authToken = cookieStore.get('auth-token');
  const username = cookieStore.get('username');
  const userRole = cookieStore.get('user-role');

  // ========================================
  // 读取 Headers（服务器端）
  // ========================================
  const headersList = headers();
  
  const userAgent = headersList.get('user-agent');
  const acceptLanguage = headersList.get('accept-language');
  const referer = headersList.get('referer');
  const host = headersList.get('host');
  
  // 自定义 header（由 middleware 添加）
  const pathname = headersList.get('x-pathname');
  const timestamp = headersList.get('x-timestamp');

  return (
    <div>
      <h1>Cookie 和 Headers 操作 🍪</h1>

      <div style={{
        marginBottom: '30px',
        padding: '20px',
        backgroundColor: '#e3f2fd',
        borderRadius: '8px'
      }}>
        <p style={{ margin: 0 }}>
          💡 <strong>重要概念：</strong><br />
          在 Next.js 中，可以在服务器组件中直接读取 cookies 和 headers。
          这对于认证、国际化、用户偏好等场景非常有用。
        </p>
      </div>

      {/* Cookies 信息 */}
      <section style={{
        padding: '20px',
        backgroundColor: '#fff',
        borderRadius: '8px',
        border: '1px solid #e0e0e0',
        marginBottom: '20px'
      }}>
        <h2 style={{ marginTop: 0 }}>🍪 Cookies 信息</h2>
        
        <h3 style={{ fontSize: '18px' }}>认证相关 Cookies</h3>
        <table style={{
          width: '100%',
          borderCollapse: 'collapse',
          marginBottom: '20px'
        }}>
          <thead>
            <tr style={{ backgroundColor: '#f5f5f5' }}>
              <th style={{ padding: '10px', textAlign: 'left', border: '1px solid #ddd' }}>
                Cookie 名称
              </th>
              <th style={{ padding: '10px', textAlign: 'left', border: '1px solid #ddd' }}>
                值
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={{ padding: '10px', border: '1px solid #ddd' }}>auth-token</td>
              <td style={{ padding: '10px', border: '1px solid #ddd' }}>
                {authToken?.value || <em style={{ color: '#999' }}>未设置</em>}
              </td>
            </tr>
            <tr>
              <td style={{ padding: '10px', border: '1px solid #ddd' }}>username</td>
              <td style={{ padding: '10px', border: '1px solid #ddd' }}>
                {username?.value || <em style={{ color: '#999' }}>未设置</em>}
              </td>
            </tr>
            <tr>
              <td style={{ padding: '10px', border: '1px solid #ddd' }}>user-role</td>
              <td style={{ padding: '10px', border: '1px solid #ddd' }}>
                {userRole?.value || <em style={{ color: '#999' }}>未设置</em>}
              </td>
            </tr>
          </tbody>
        </table>

        <h3 style={{ fontSize: '18px' }}>所有 Cookies</h3>
        {allCookies.length > 0 ? (
          <div style={{
            padding: '15px',
            backgroundColor: '#f9f9f9',
            borderRadius: '4px',
            fontSize: '14px',
            maxHeight: '200px',
            overflow: 'auto'
          }}>
            {allCookies.map((cookie) => (
              <div key={cookie.name} style={{ marginBottom: '5px' }}>
                <strong>{cookie.name}:</strong> {cookie.value}
              </div>
            ))}
          </div>
        ) : (
          <p style={{ color: '#999', fontStyle: 'italic' }}>暂无 cookies</p>
        )}
      </section>

      {/* Headers 信息 */}
      <section style={{
        padding: '20px',
        backgroundColor: '#fff',
        borderRadius: '8px',
        border: '1px solid #e0e0e0',
        marginBottom: '20px'
      }}>
        <h2 style={{ marginTop: 0 }}>📋 Request Headers</h2>
        
        <table style={{
          width: '100%',
          borderCollapse: 'collapse'
        }}>
          <thead>
            <tr style={{ backgroundColor: '#f5f5f5' }}>
              <th style={{ padding: '10px', textAlign: 'left', border: '1px solid #ddd', width: '30%' }}>
                Header 名称
              </th>
              <th style={{ padding: '10px', textAlign: 'left', border: '1px solid #ddd' }}>
                值
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={{ padding: '10px', border: '1px solid #ddd', fontWeight: 'bold' }}>
                user-agent
              </td>
              <td style={{
                padding: '10px',
                border: '1px solid #ddd',
                fontSize: '13px',
                wordBreak: 'break-all'
              }}>
                {userAgent || '未知'}
              </td>
            </tr>
            <tr>
              <td style={{ padding: '10px', border: '1px solid #ddd', fontWeight: 'bold' }}>
                accept-language
              </td>
              <td style={{ padding: '10px', border: '1px solid #ddd' }}>
                {acceptLanguage || '未知'}
              </td>
            </tr>
            <tr>
              <td style={{ padding: '10px', border: '1px solid #ddd', fontWeight: 'bold' }}>
                referer
              </td>
              <td style={{ padding: '10px', border: '1px solid #ddd' }}>
                {referer || <em style={{ color: '#999' }}>无（直接访问）</em>}
              </td>
            </tr>
            <tr>
              <td style={{ padding: '10px', border: '1px solid #ddd', fontWeight: 'bold' }}>
                host
              </td>
              <td style={{ padding: '10px', border: '1px solid #ddd' }}>
                {host || '未知'}
              </td>
            </tr>
            <tr style={{ backgroundColor: '#fff3e0' }}>
              <td style={{ padding: '10px', border: '1px solid #ddd', fontWeight: 'bold' }}>
                x-pathname <br />
                <small style={{ fontWeight: 'normal', color: '#666' }}>(Middleware 添加)</small>
              </td>
              <td style={{ padding: '10px', border: '1px solid #ddd' }}>
                {pathname || '未设置'}
              </td>
            </tr>
            <tr style={{ backgroundColor: '#fff3e0' }}>
              <td style={{ padding: '10px', border: '1px solid #ddd', fontWeight: 'bold' }}>
                x-timestamp <br />
                <small style={{ fontWeight: 'normal', color: '#666' }}>(Middleware 添加)</small>
              </td>
              <td style={{ padding: '10px', border: '1px solid #ddd', fontSize: '13px' }}>
                {timestamp || '未设置'}
              </td>
            </tr>
          </tbody>
        </table>
      </section>

      {/* Cookie 管理组件 */}
      <section>
        <h2>🎛️ Cookie 管理器</h2>
        <CookieManager />
      </section>

      {/* 学习要点 */}
      <section style={{
        marginTop: '30px',
        padding: '20px',
        backgroundColor: '#f9f9f9',
        borderRadius: '8px'
      }}>
        <h2>🎓 学习要点</h2>
        
        <h3>📖 在服务器组件中读取</h3>
        <pre style={{
          backgroundColor: '#f5f5f5',
          padding: '15px',
          borderRadius: '4px',
          overflow: 'auto',
          fontSize: '14px'
        }}>
{`import { cookies, headers } from 'next/headers';

export default function Page() {
  // 读取 cookies
  const cookieStore = cookies();
  const token = cookieStore.get('token');
  const allCookies = cookieStore.getAll();
  
  // 读取 headers
  const headersList = headers();
  const userAgent = headersList.get('user-agent');
  
  return <div>...</div>;
}`}
        </pre>

        <h3>🔧 常见使用场景</h3>
        <ul style={{ lineHeight: '1.8' }}>
          <li>
            <strong>认证：</strong>检查用户登录状态（auth token）
          </li>
          <li>
            <strong>个性化：</strong>读取用户偏好设置
          </li>
          <li>
            <strong>国际化：</strong>根据 accept-language 决定语言
          </li>
          <li>
            <strong>分析：</strong>记录用户来源（referer）和设备信息
          </li>
          <li>
            <strong>A/B 测试：</strong>根据 cookie 显示不同版本
          </li>
        </ul>

        <h3>⚠️ 重要注意事项</h3>
        <ul style={{ lineHeight: '1.8', color: '#d32f2f' }}>
          <li>
            <strong>只读访问：</strong>
            在服务器组件中只能读取 cookies/headers，不能修改
          </li>
          <li>
            <strong>设置 Cookies：</strong>
            需要在 Server Actions、Route Handlers 或 Middleware 中设置
          </li>
          <li>
            <strong>触发动态渲染：</strong>
            使用 cookies() 或 headers() 会使页面变为动态渲染
          </li>
          <li>
            <strong>安全性：</strong>
            敏感 cookies 应设置 httpOnly 和 secure 标志
          </li>
        </ul>
      </section>
    </div>
  );
}
