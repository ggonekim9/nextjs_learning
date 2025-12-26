// ============================================
// 登出页面
// ============================================

'use client';

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function LogoutPage() {
  const router = useRouter();

  useEffect(() => {
    // 清除所有认证相关的 cookie
    document.cookie = 'auth-token=; path=/; max-age=0';
    document.cookie = 'user-role=; path=/; max-age=0';
    document.cookie = 'username=; path=/; max-age=0';

    console.log('✅ 已登出');

    // 延迟跳转，让用户看到登出消息
    setTimeout(() => {
      router.push('/');
      router.refresh();
    }, 2000);
  }, [router]);

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '400px'
    }}>
      <div style={{
        padding: '40px',
        backgroundColor: '#fff',
        borderRadius: '8px',
        border: '1px solid #e0e0e0',
        textAlign: 'center',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
      }}>
        <div style={{ fontSize: '48px', marginBottom: '20px' }}>👋</div>
        <h2 style={{ margin: '0 0 10px 0' }}>已成功登出</h2>
        <p style={{ color: '#666', margin: 0 }}>即将跳转到首页...</p>
      </div>
    </div>
  );
}
