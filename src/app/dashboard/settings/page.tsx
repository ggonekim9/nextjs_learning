// ============================================
// 仪表盘设置页面
// ============================================

export const metadata = {
  title: '设置',
};

export default function SettingsPage() {
  return (
    <div>
      <h2>设置</h2>
      <p>在这里配置您的仪表盘设置</p>
      
      <div style={{
        marginTop: '20px',
        display: 'flex',
        flexDirection: 'column',
        gap: '20px'
      }}>
        <div style={{
          padding: '15px',
          backgroundColor: '#f9f9f9',
          borderRadius: '8px'
        }}>
          <h3 style={{ marginTop: 0, fontSize: '18px' }}>通知设置</h3>
          <label style={{ display: 'block', marginBottom: '10px' }}>
            <input type="checkbox" defaultChecked style={{ marginRight: '8px' }} />
            接收邮件通知
          </label>
          <label style={{ display: 'block' }}>
            <input type="checkbox" style={{ marginRight: '8px' }} />
            接收短信通知
          </label>
        </div>

        <div style={{
          padding: '15px',
          backgroundColor: '#f9f9f9',
          borderRadius: '8px'
        }}>
          <h3 style={{ marginTop: 0, fontSize: '18px' }}>显示设置</h3>
          <label style={{ display: 'block', marginBottom: '10px' }}>
            <input type="checkbox" defaultChecked style={{ marginRight: '8px' }} />
            显示图表
          </label>
          <label style={{ display: 'block' }}>
            <input type="checkbox" defaultChecked style={{ marginRight: '8px' }} />
            显示统计数据
          </label>
        </div>
      </div>

      <div style={{
        marginTop: '30px',
        padding: '20px',
        backgroundColor: '#fff3cd',
        borderRadius: '8px',
        border: '1px solid #ffc107'
      }}>
        <p style={{ margin: 0 }}>
          💡 注意：切换到"设置"页面时，上方的并行路由插槽（Analytics 和 Team）
          仍然保持显示。这就是并行路由的特性。
        </p>
      </div>
    </div>
  );
}
