// ============================================
// 并行路由 - Analytics 插槽
// ============================================

/**
 * Analytics Slot - 并行路由
 * 
 * 并行路由特性：
 * 1. 使用 @ 开头的文件夹创建插槽（如 @analytics）
 * 2. 插槽作为 props 传递给父 layout
 * 3. 可以同时渲染多个页面在同一个 URL
 * 4. 每个插槽可以有自己的 loading 和 error 状态
 * 
 * 使用场景：
 * - 仪表盘（多个独立区域）
 * - 分栏布局
 * - 模态框（使用拦截路由）
 */
export default function AnalyticsSlot() {
  return (
    <div>
      <p>这是 Analytics 并行路由插槽</p>
      <div style={{
        marginTop: '15px',
        padding: '15px',
        backgroundColor: '#fff',
        borderRadius: '4px'
      }}>
        <h4 style={{ marginTop: 0, fontSize: '16px' }}>访问统计</h4>
        <ul style={{ margin: 0, paddingLeft: '20px', fontSize: '14px' }}>
          <li>今日访问: 567</li>
          <li>本周访问: 3,421</li>
          <li>本月访问: 15,678</li>
        </ul>
      </div>
    </div>
  );
}
