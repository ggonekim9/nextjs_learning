// ============================================
// 关于页面 - (marketing) 路由组
// ============================================

import Link from 'next/link';

export const metadata = {
  title: '关于我们',
  description: '了解我们的团队和使命',
};

/**
 * AboutPage - 市场营销路由组中的页面
 * 
 * 路由组特性：
 * - 文件位置: app/(marketing)/about/page.tsx
 * - 实际 URL: /about（括号不影响 URL）
 * - 用途: 组织路由，共享布局
 */
export default function AboutPage() {
  return (
    <div>
      <h1>关于我们</h1>

      <div style={{
        marginBottom: '30px',
        padding: '20px',
        backgroundColor: '#e3f2fd',
        borderRadius: '8px'
      }}>
        <p style={{ margin: 0 }}>
          💡 <strong>注意：</strong>
          虽然文件路径是 <code>(marketing)/about</code>，
          但实际 URL 是 <code>/about</code>。
          括号包裹的文件夹不会出现在 URL 中。
        </p>
      </div>

      <section style={{
        padding: '20px',
        backgroundColor: '#fff',
        borderRadius: '8px',
        border: '1px solid #e0e0e0',
        marginBottom: '20px'
      }}>
        <h2>我们的使命</h2>
        <p style={{ lineHeight: '1.8', color: '#666' }}>
          通过创新的技术和优质的服务，帮助开发者更高效地构建现代化的 Web 应用。
          我们致力于提供最佳的开发体验和学习资源。
        </p>
      </section>

      <section style={{
        padding: '20px',
        backgroundColor: '#fff',
        borderRadius: '8px',
        border: '1px solid #e0e0e0',
        marginBottom: '20px'
      }}>
        <h2>团队介绍</h2>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '15px',
          marginTop: '15px'
        }}>
          {[
            { name: '张三', role: '前端工程师', avatar: '👨‍💻' },
            { name: '李四', role: 'UI/UX 设计师', avatar: '👩‍🎨' },
            { name: '王五', role: '后端工程师', avatar: '👨‍💼' }
          ].map((member) => (
            <div
              key={member.name}
              style={{
                padding: '20px',
                backgroundColor: '#f9f9f9',
                borderRadius: '8px',
                textAlign: 'center'
              }}
            >
              <div style={{ fontSize: '48px', marginBottom: '10px' }}>
                {member.avatar}
              </div>
              <h3 style={{ margin: '0 0 5px 0', fontSize: '18px' }}>
                {member.name}
              </h3>
              <p style={{ margin: 0, fontSize: '14px', color: '#666' }}>
                {member.role}
              </p>
            </div>
          ))}
        </div>
      </section>

      <div style={{ display: 'flex', gap: '10px' }}>
        <Link
          href="/pricing"
          style={{
            padding: '10px 20px',
            backgroundColor: '#0070f3',
            color: '#fff',
            textDecoration: 'none',
            borderRadius: '5px'
          }}
        >
          查看定价
        </Link>
        <Link
          href="/contact"
          style={{
            padding: '10px 20px',
            backgroundColor: '#4caf50',
            color: '#fff',
            textDecoration: 'none',
            borderRadius: '5px'
          }}
        >
          联系我们
        </Link>
      </div>
    </div>
  );
}
