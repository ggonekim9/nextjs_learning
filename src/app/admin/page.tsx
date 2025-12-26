// ============================================
// 管理员页面 - 需要管理员权限
// ============================================

import { cookies } from 'next/headers';
import Link from 'next/link';

export const metadata = {
  title: '管理后台',
};

/**
 * AdminPage - 管理员专属页面
 * 
 * Middleware 会检查：
 * 1. 是否已登录（auth-token）
 * 2. 是否有管理员权限（user-role = admin）
 */
export default function AdminPage() {
  // 在服务器组件中读取 cookies
  const cookieStore = cookies();
  const username = cookieStore.get('username')?.value || '未知';
  const role = cookieStore.get('user-role')?.value || 'user';

  return (
    <div>
      <h1>🔒 管理后台</h1>

      <div style={{
        marginBottom: '20px',
        padding: '15px',
        backgroundColor: '#e8f5e9',
        borderRadius: '8px',
        border: '1px solid #4caf50'
      }}>
        <p style={{ margin: 0 }}>
          ✅ 您已通过 Middleware 的权限验证
        </p>
      </div>

      <div style={{
        padding: '20px',
        backgroundColor: '#fff',
        borderRadius: '8px',
        border: '1px solid #e0e0e0',
        marginBottom: '20px'
      }}>
        <h2 style={{ marginTop: 0 }}>当前用户信息</h2>
        <table style={{ width: '100%' }}>
          <tbody>
            <tr>
              <td style={{ padding: '8px', fontWeight: 'bold' }}>用户名:</td>
              <td style={{ padding: '8px' }}>{username}</td>
            </tr>
            <tr>
              <td style={{ padding: '8px', fontWeight: 'bold' }}>角色:</td>
              <td style={{ padding: '8px' }}>
                <span style={{
                  padding: '4px 8px',
                  backgroundColor: role === 'admin' ? '#4caf50' : '#ff9800',
                  color: '#fff',
                  borderRadius: '4px',
                  fontSize: '12px'
                }}>
                  {role}
                </span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div style={{
        padding: '20px',
        backgroundColor: '#fff',
        borderRadius: '8px',
        border: '1px solid #e0e0e0',
        marginBottom: '20px'
      }}>
        <h2 style={{ marginTop: 0 }}>管理员功能</h2>
        <div style={{ display: 'grid', gap: '15px' }}>
          <div style={{
            padding: '15px',
            backgroundColor: '#f9f9f9',
            borderRadius: '4px',
            border: '1px solid #e0e0e0'
          }}>
            <h3 style={{ margin: '0 0 10px 0', fontSize: '16px' }}>👥 用户管理</h3>
            <p style={{ margin: 0, fontSize: '14px', color: '#666' }}>
              查看和管理系统用户
            </p>
          </div>
          
          <div style={{
            padding: '15px',
            backgroundColor: '#f9f9f9',
            borderRadius: '4px',
            border: '1px solid #e0e0e0'
          }}>
            <h3 style={{ margin: '0 0 10px 0', fontSize: '16px' }}>⚙️ 系统设置</h3>
            <p style={{ margin: 0, fontSize: '14px', color: '#666' }}>
              配置系统参数和选项
            </p>
          </div>
          
          <div style={{
            padding: '15px',
            backgroundColor: '#f9f9f9',
            borderRadius: '4px',
            border: '1px solid #e0e0e0'
          }}>
            <h3 style={{ margin: '0 0 10px 0', fontSize: '16px' }}>📊 数据统计</h3>
            <p style={{ margin: 0, fontSize: '14px', color: '#666' }}>
              查看系统运营数据和报表
            </p>
          </div>
        </div>
      </div>

      <div style={{
        padding: '20px',
        backgroundColor: '#fff3cd',
        borderRadius: '8px',
        border: '1px solid #ffc107'
      }}>
        <h3 style={{ marginTop: 0 }}>🛡️ Middleware 保护机制</h3>
        <ul style={{ lineHeight: '1.8', marginBottom: 0 }}>
          <li>
            <strong>第一层：</strong>检查是否已登录（auth-token cookie）
          </li>
          <li>
            <strong>第二层：</strong>检查是否有管理员权限（user-role = admin）
          </li>
          <li>
            <strong>未登录：</strong>重定向到 /auth/login
          </li>
          <li>
            <strong>无权限：</strong>重定向到首页
          </li>
          <li>
            <strong>权限验证：</strong>在请求到达页面之前完成
          </li>
        </ul>
      </div>

      <div style={{ marginTop: '20px', display: 'flex', gap: '10px' }}>
        <Link
          href="/dashboard"
          style={{
            padding: '10px 20px',
            backgroundColor: '#0070f3',
            color: '#fff',
            textDecoration: 'none',
            borderRadius: '5px'
          }}
        >
          返回仪表盘
        </Link>
        <Link
          href="/auth/logout"
          style={{
            padding: '10px 20px',
            backgroundColor: '#f44336',
            color: '#fff',
            textDecoration: 'none',
            borderRadius: '5px'
          }}
        >
          登出
        </Link>
      </div>
    </div>
  );
}
