// ============================================
// 并行路由默认组件 - Analytics
// ============================================

/**
 * Default Component - 并行路由
 * 
 * 作用：
 * 当并行路由插槽没有匹配的页面时，显示此默认组件
 * 例如：在 /dashboard/settings 路由下，
 * @analytics 插槽需要一个默认状态
 */
export default function AnalyticsDefault() {
  return (
    <div>
      <p>Analytics 默认视图</p>
      <div style={{
        marginTop: '15px',
        padding: '15px',
        backgroundColor: '#fff',
        borderRadius: '4px',
        fontSize: '14px',
        color: '#666'
      }}>
        这是 @analytics 插槽的默认组件
      </div>
    </div>
  );
}
