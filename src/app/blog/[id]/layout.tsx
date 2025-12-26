// ============================================
// 博客详情页布局 - 支持模态框插槽
// ============================================

/**
 * 支持并行路由和拦截路由的布局
 * 
 * @modal 是一个命名插槽，用于显示模态框
 */
export default function BlogPostLayout({
  children,
  modal,
}: {
  children: React.ReactNode;
  modal: React.ReactNode;
}) {
  return (
    <>
      {children}
      {modal}
    </>
  );
}
