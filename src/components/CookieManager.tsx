// ============================================
// Cookie 管理器组件
// ============================================

'use client';

import { useState } from 'react';

/**
 * CookieManager - 客户端 Cookie 管理
 * 
 * 演示如何在客户端设置和删除 cookies
 */
export default function CookieManager() {
  const [cookieName, setCookieName] = useState('');
  const [cookieValue, setCookieValue] = useState('');
  const [message, setMessage] = useState('');

  /**
   * 设置 Cookie（客户端）
   */
  const handleSetCookie = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!cookieName || !cookieValue) {
      setMessage('❌ 请填写 Cookie 名称和值');
      return;
    }

    // 设置 cookie（7天过期）
    document.cookie = `${cookieName}=${cookieValue}; path=/; max-age=${60 * 60 * 24 * 7}`;
    
    setMessage(`✅ Cookie "${cookieName}" 已设置`);
    setCookieName('');
    setCookieValue('');
    
    // 刷新页面以显示新的 cookie
    setTimeout(() => {
      window.location.reload();
    }, 1500);
  };

  /**
   * 删除 Cookie（客户端）
   */
  const handleDeleteCookie = (name: string) => {
    document.cookie = `${name}=; path=/; max-age=0`;
    setMessage(`✅ Cookie "${name}" 已删除`);
    
    setTimeout(() => {
      window.location.reload();
    }, 1500);
  };

  /**
   * 获取所有 Cookies（客户端）
   */
  const getAllCookies = () => {
    const cookies = document.cookie.split(';').filter(c => c.trim());
    return cookies.map(cookie => {
      const [name, ...valueParts] = cookie.split('=');
      return {
        name: name.trim(),
        value: valueParts.join('=').trim()
      };
    });
  };

  const clientCookies = getAllCookies();

  return (
    <div style={{
      padding: '20px',
      backgroundColor: '#fff',
      borderRadius: '8px',
      border: '1px solid #e0e0e0'
    }}>
      {/* 设置 Cookie 表单 */}
      <h3 style={{ marginTop: 0 }}>设置新 Cookie</h3>
      <form onSubmit={handleSetCookie}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr auto',
          gap: '10px',
          marginBottom: '15px'
        }}>
          <input
            type="text"
            placeholder="Cookie 名称"
            value={cookieName}
            onChange={(e) => setCookieName(e.target.value)}
            style={{
              padding: '8px',
              border: '1px solid #ddd',
              borderRadius: '4px',
              fontSize: '14px'
            }}
          />
          <input
            type="text"
            placeholder="Cookie 值"
            value={cookieValue}
            onChange={(e) => setCookieValue(e.target.value)}
            style={{
              padding: '8px',
              border: '1px solid #ddd',
              borderRadius: '4px',
              fontSize: '14px'
            }}
          />
          <button
            type="submit"
            style={{
              padding: '8px 20px',
              backgroundColor: '#4caf50',
              color: '#fff',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              whiteSpace: 'nowrap'
            }}
          >
            设置
          </button>
        </div>
      </form>

      {/* 消息提示 */}
      {message && (
        <div style={{
          padding: '10px',
          marginBottom: '15px',
          backgroundColor: message.startsWith('✅') ? '#e8f5e9' : '#ffebee',
          borderRadius: '4px',
          fontSize: '14px'
        }}>
          {message}
        </div>
      )}

      {/* 当前 Cookies 列表 */}
      <h3>当前 Cookies（客户端读取）</h3>
      {clientCookies.length > 0 ? (
        <div style={{
          border: '1px solid #e0e0e0',
          borderRadius: '4px',
          overflow: 'hidden'
        }}>
          {clientCookies.map((cookie, index) => (
            <div
              key={index}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '10px 15px',
                borderBottom: index < clientCookies.length - 1 ? '1px solid #e0e0e0' : 'none',
                backgroundColor: index % 2 === 0 ? '#f9f9f9' : '#fff'
              }}
            >
              <div style={{ flex: 1 }}>
                <strong>{cookie.name}:</strong>{' '}
                <span style={{
                  fontSize: '14px',
                  color: '#666',
                  wordBreak: 'break-all'
                }}>
                  {cookie.value}
                </span>
              </div>
              <button
                onClick={() => handleDeleteCookie(cookie.name)}
                style={{
                  marginLeft: '10px',
                  padding: '4px 12px',
                  backgroundColor: '#f44336',
                  color: '#fff',
                  border: 'none',
                  borderRadius: '4px',
                  fontSize: '12px',
                  cursor: 'pointer'
                }}
              >
                删除
              </button>
            </div>
          ))}
        </div>
      ) : (
        <p style={{ color: '#999', fontStyle: 'italic' }}>
          暂无 cookies（或浏览器不允许访问）
        </p>
      )}

      {/* 说明 */}
      <div style={{
        marginTop: '20px',
        padding: '15px',
        backgroundColor: '#f0f4ff',
        borderRadius: '8px',
        fontSize: '14px'
      }}>
        <strong>💡 客户端 vs 服务器端：</strong>
        <ul style={{ marginBottom: 0, lineHeight: '1.6' }}>
          <li>
            <strong>客户端（这里）：</strong>
            使用 <code>document.cookie</code> 读写
          </li>
          <li>
            <strong>服务器端（上方）：</strong>
            使用 <code>cookies()</code> 读取，只在服务器组件中可用
          </li>
          <li>
            <strong>安全性：</strong>
            httpOnly cookies 无法通过 JavaScript 访问（更安全）
          </li>
        </ul>
      </div>
    </div>
  );
}
