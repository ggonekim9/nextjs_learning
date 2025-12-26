// ============================================
// 登录页面 - 演示 Middleware 认证流程
// ============================================

'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { useState } from 'react';

/**
 * LoginPage - 登录页面
 * 
 * 演示如何配合 Middleware 实现认证流程
 */
export default function LoginPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const from = searchParams.get('from') || '/dashboard';
  
  const [username, setUsername] = useState('');
  const [role, setRole] = useState<'user' | 'admin'>('user');

  /**
   * 模拟登录
   * 实际项目中这里应该调用后端 API 验证用户名密码
   */
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!username) {
      alert('请输入用户名');
      return;
    }

    // 设置 cookie（模拟登录）
    // 实际项目中应该由后端设置 httpOnly cookie
    document.cookie = `auth-token=${username}-token; path=/; max-age=3600`;
    document.cookie = `user-role=${role}; path=/; max-age=3600`;
    document.cookie = `username=${username}; path=/; max-age=3600`;

    console.log('✅ 登录成功:', { username, role });

    // 跳转到原来想访问的页面
    router.push(from);
    router.refresh(); // 刷新以触发 middleware 重新检查
  };

  return (
    <div style={{ maxWidth: '400px', margin: '50px auto' }}>
      <div style={{
        padding: '30px',
        backgroundColor: '#fff',
        borderRadius: '8px',
        border: '1px solid #e0e0e0',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
      }}>
        <h1 style={{ marginTop: 0, textAlign: 'center' }}>🔐 登录</h1>
        
        {from !== '/dashboard' && (
          <div style={{
            padding: '10px',
            marginBottom: '20px',
            backgroundColor: '#fff3cd',
            borderRadius: '4px',
            fontSize: '14px'
          }}>
            ℹ️ 需要登录才能访问 <strong>{from}</strong>
          </div>
        )}

        <form onSubmit={handleLogin}>
          <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
              用户名
            </label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="输入任意用户名"
              style={{
                width: '100%',
                padding: '10px',
                border: '1px solid #ddd',
                borderRadius: '4px',
                fontSize: '14px'
              }}
            />
          </div>

          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
              角色
            </label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value as 'user' | 'admin')}
              style={{
                width: '100%',
                padding: '10px',
                border: '1px solid #ddd',
                borderRadius: '4px',
                fontSize: '14px'
              }}
            >
              <option value="user">普通用户</option>
              <option value="admin">管理员</option>
            </select>
            <p style={{ 
              fontSize: '12px', 
              color: '#666', 
              marginTop: '5px',
              marginBottom: 0
            }}>
              💡 选择"管理员"可以访问 /admin 路由
            </p>
          </div>

          <button
            type="submit"
            style={{
              width: '100%',
              padding: '12px',
              backgroundColor: '#0070f3',
              color: '#fff',
              border: 'none',
              borderRadius: '5px',
              fontSize: '16px',
              cursor: 'pointer',
              fontWeight: 'bold'
            }}
          >
            登录
          </button>
        </form>

        <div style={{
          marginTop: '20px',
          padding: '15px',
          backgroundColor: '#f0f4ff',
          borderRadius: '8px',
          fontSize: '13px'
        }}>
          <strong>💡 说明：</strong>
          <ul style={{ margin: '10px 0 0 0', paddingLeft: '20px', lineHeight: '1.6' }}>
            <li>这是模拟登录，输入任意用户名即可</li>
            <li>登录后可以访问受保护的路由</li>
            <li>Middleware 会检查 auth-token cookie</li>
            <li>实际项目中应使用真实的认证系统</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
