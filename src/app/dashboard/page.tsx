// ============================================
// 仪表盘主页
// ============================================

export const metadata = {
  title: '仪表盘',
  description: '仪表盘概览页面',
};

export default function DashboardPage() {
  return (
    <div>
      <h2>仪表盘概览</h2>
      <p>欢迎来到仪表盘！这里可以查看各种数据和统计信息。</p>
      
      <div style={{
        marginTop: '20px',
        padding: '20px',
        backgroundColor: '#f9f9f9',
        borderRadius: '8px'
      }}>
        <h3>📈 关键指标</h3>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
          gap: '15px',
          marginTop: '15px'
        }}>
          <div style={{
            padding: '15px',
            backgroundColor: '#fff',
            borderRadius: '4px',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '32px', fontWeight: 'bold', color: '#0070f3' }}>
              1,234
            </div>
            <div style={{ fontSize: '14px', color: '#666', marginTop: '5px' }}>
              总用户数
            </div>
          </div>
          <div style={{
            padding: '15px',
            backgroundColor: '#fff',
            borderRadius: '4px',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '32px', fontWeight: 'bold', color: '#4caf50' }}>
              89%
            </div>
            <div style={{ fontSize: '14px', color: '#666', marginTop: '5px' }}>
              活跃率
            </div>
          </div>
          <div style={{
            padding: '15px',
            backgroundColor: '#fff',
            borderRadius: '4px',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '32px', fontWeight: 'bold', color: '#ff9800' }}>
              567
            </div>
            <div style={{ fontSize: '14px', color: '#666', marginTop: '5px' }}>
              今日访问
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
