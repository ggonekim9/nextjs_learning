// ============================================
// 联系页面 - (marketing) 路由组
// ============================================

export const metadata = {
  title: '联系我们',
};

export default function ContactPage() {
  return (
    <div>
      <h1>联系我们</h1>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '20px'
      }}>
        <div style={{
          padding: '20px',
          backgroundColor: '#fff',
          borderRadius: '8px',
          border: '1px solid #e0e0e0'
        }}>
          <h2 style={{ marginTop: 0 }}>📧 电子邮件</h2>
          <p style={{ color: '#666' }}>contact@example.com</p>
          <p style={{ fontSize: '14px', color: '#999' }}>
            我们会在24小时内回复您的邮件
          </p>
        </div>

        <div style={{
          padding: '20px',
          backgroundColor: '#fff',
          borderRadius: '8px',
          border: '1px solid #e0e0e0'
        }}>
          <h2 style={{ marginTop: 0 }}>📱 电话</h2>
          <p style={{ color: '#666' }}>+86 400-123-4567</p>
          <p style={{ fontSize: '14px', color: '#999' }}>
            工作日 9:00 - 18:00
          </p>
        </div>

        <div style={{
          padding: '20px',
          backgroundColor: '#fff',
          borderRadius: '8px',
          border: '1px solid #e0e0e0'
        }}>
          <h2 style={{ marginTop: 0 }}>🏢 办公地址</h2>
          <p style={{ color: '#666' }}>北京市朝阳区xxx路xxx号</p>
          <p style={{ fontSize: '14px', color: '#999' }}>
            欢迎预约参观
          </p>
        </div>
      </div>
    </div>
  );
}
