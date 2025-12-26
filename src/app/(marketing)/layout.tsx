// ============================================
// Marketing 路由组的共享布局
// ============================================

import Link from 'next/link';

/**
 * MarketingLayout - 市场营销路由组的布局
 * 
 * 路由组布局特性：
 * 1. 只对组内的页面生效
 * 2. 可以添加组专属的 UI 和逻辑
 * 3. 不影响 URL 结构
 */
export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div>
      {/* 市场营销页面专属的顶部横幅 */}
      <div style={{
        padding: '15px 20px',
        backgroundColor: '#4caf50',
        color: '#fff',
        marginBottom: '30px',
        borderRadius: '8px',
        textAlign: 'center'
      }}>
        <strong>🎉 限时优惠！</strong> 新用户注册即享首月半价优惠
      </div>

      {/* 市场营销页面专属导航 */}
      <nav style={{
        marginBottom: '30px',
        padding: '15px',
        backgroundColor: '#f5f5f5',
        borderRadius: '8px'
      }}>
        <div style={{
          display: 'flex',
          gap: '20px',
          justifyContent: 'center',
          flexWrap: 'wrap'
        }}>
          <Link
            href="/about"
            style={{
              color: '#0070f3',
              textDecoration: 'none',
              fontWeight: 'bold'
            }}
          >
            关于我们
          </Link>
          <Link
            href="/pricing"
            style={{
              color: '#0070f3',
              textDecoration: 'none',
              fontWeight: 'bold'
            }}
          >
            定价方案
          </Link>
          <Link
            href="/contact"
            style={{
              color: '#0070f3',
              textDecoration: 'none',
              fontWeight: 'bold'
            }}
          >
            联系我们
          </Link>
        </div>
      </nav>

      {/* 页面内容 */}
      {children}

      {/* 市场营销页面专属的页脚 CTA */}
      <div style={{
        marginTop: '40px',
        padding: '30px',
        backgroundColor: '#e3f2fd',
        borderRadius: '8px',
        textAlign: 'center'
      }}>
        <h3 style={{ marginTop: 0 }}>准备好开始了吗？</h3>
        <p style={{ color: '#666', marginBottom: '20px' }}>
          立即注册，免费试用所有功能
        </p>
        <button
          style={{
            padding: '12px 30px',
            backgroundColor: '#0070f3',
            color: '#fff',
            border: 'none',
            borderRadius: '5px',
            fontSize: '16px',
            fontWeight: 'bold',
            cursor: 'pointer'
          }}
        >
          免费开始
        </button>
      </div>

      {/* 说明 */}
      <div style={{
        marginTop: '20px',
        padding: '15px',
        backgroundColor: '#fff3cd',
        borderRadius: '8px',
        fontSize: '14px'
      }}>
        <strong>💡 路由组说明：</strong>
        <ul style={{ marginBottom: 0, lineHeight: '1.6' }}>
          <li>这些页面都在 <code>(marketing)</code> 路由组中</li>
          <li>共享这个布局（顶部横幅、导航、页脚）</li>
          <li>但 URL 中不包含 "marketing" 路径</li>
          <li>例如：<code>/about</code>, <code>/pricing</code>, <code>/contact</code></li>
        </ul>
      </div>
    </div>
  );
}
