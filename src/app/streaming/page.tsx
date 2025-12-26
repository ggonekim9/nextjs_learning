// ============================================
// 流式渲染示例页面
// ============================================

import { Suspense } from 'react';
import { delay } from '@/lib/utils';

/**
 * 页面 Metadata
 */
export const metadata = {
  title: '流式渲染',
  description: '演示 Next.js 的流式渲染和 Suspense 功能',
};

/**
 * 慢速组件 - 模拟耗时数据获取
 */
async function SlowComponent({ name, delayMs }: { name: string; delayMs: number }) {
  // 模拟长时间数据获取
  await delay(delayMs);
  
  return (
    <div style={{
      padding: '20px',
      backgroundColor: '#e8f5e9',
      borderRadius: '8px',
      border: '1px solid #4caf50'
    }}>
      <h3 style={{ marginTop: 0 }}>✅ {name}</h3>
      <p>这个组件加载了 {delayMs}ms</p>
      <p>当前时间: {new Date().toLocaleTimeString('zh-CN')}</p>
    </div>
  );
}

/**
 * 加载骨架屏组件
 */
function LoadingSkeleton({ name }: { name: string }) {
  return (
    <>
      <div 
        className="loading-skeleton"
        style={{
          padding: '20px',
          backgroundColor: '#f5f5f5',
          borderRadius: '8px',
          border: '1px solid #e0e0e0'
        }}
      >
        <h3 style={{ marginTop: 0, color: '#999' }}>⏳ {name}</h3>
        <p style={{ color: '#999' }}>加载中...</p>
      </div>
      
      <style dangerouslySetInnerHTML={{
        __html: `
          @keyframes pulse {
            0%, 100% { opacity: 1; }
            50% { opacity: 0.5; }
          }
          .loading-skeleton {
            animation: pulse 1.5s ease-in-out infinite;
          }
        `
      }} />
    </>
  );
}

/**
 * StreamingPage - 流式渲染示例
 * 
 * 流式渲染（Streaming）特性：
 * 1. 使用 Suspense 包裹异步组件
 * 2. 页面可以部分渲染，不需要等待所有数据
 * 3. 提升用户感知性能（TTFB 和 FCP）
 * 4. 每个 Suspense 边界独立流式传输
 * 
 * 好处：
 * - 更快的首次内容绘制（FCP）
 * - 更好的用户体验
 * - 避免阻塞整个页面
 */
export default function StreamingPage() {
  return (
    <div>
      <h1>流式渲染示例 🌊</h1>

      <div style={{
        marginBottom: '30px',
        padding: '20px',
        backgroundColor: '#e3f2fd',
        borderRadius: '8px'
      }}>
        <p style={{ margin: 0 }}>
          💡 <strong>观察要点：</strong>
          页面会立即显示，然后各个部分逐步加载。
          这就是流式渲染 - 不需要等待所有数据就能显示页面。
        </p>
      </div>

      {/* 立即显示的内容 */}
      <section style={{ marginBottom: '30px' }}>
        <h2>立即可见的内容</h2>
        <div style={{
          padding: '20px',
          backgroundColor: '#f0f4ff',
          borderRadius: '8px'
        }}>
          <p>这部分内容立即显示，不需要等待</p>
          <p>当前时间: {new Date().toLocaleTimeString('zh-CN')}</p>
        </div>
      </section>

      {/* 使用 Suspense 的异步内容 */}
      <section style={{ marginBottom: '30px' }}>
        <h2>流式加载的内容</h2>
        
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '20px',
          marginTop: '20px'
        }}>
          {/* 
            第一个 Suspense 边界
            fallback: 加载时显示的内容
          */}
          <Suspense fallback={<LoadingSkeleton name="快速组件" />}>
            <SlowComponent name="快速组件" delayMs={1000} />
          </Suspense>

          {/* 第二个 Suspense 边界 */}
          <Suspense fallback={<LoadingSkeleton name="中速组件" />}>
            <SlowComponent name="中速组件" delayMs={2000} />
          </Suspense>

          {/* 第三个 Suspense 边界 */}
          <Suspense fallback={<LoadingSkeleton name="慢速组件" />}>
            <SlowComponent name="慢速组件" delayMs={3000} />
          </Suspense>
        </div>
      </section>

      {/* 嵌套 Suspense */}
      <section style={{ marginBottom: '30px' }}>
        <h2>嵌套 Suspense</h2>
        <Suspense fallback={
          <div style={{ 
            padding: '20px', 
            backgroundColor: '#f5f5f5', 
            borderRadius: '8px' 
          }}>
            加载外层内容...
          </div>
        }>
          <div style={{
            padding: '20px',
            backgroundColor: '#fff3e0',
            borderRadius: '8px',
            border: '1px solid #ff9800'
          }}>
            <h3>外层内容（1秒后显示）</h3>
            <SlowComponent name="外层组件" delayMs={1000} />
            
            {/* 嵌套的 Suspense */}
            <div style={{ marginTop: '20px' }}>
              <Suspense fallback={
                <div style={{ padding: '15px', backgroundColor: '#f5f5f5' }}>
                  加载内层内容...
                </div>
              }>
                <SlowComponent name="内层组件" delayMs={2000} />
              </Suspense>
            </div>
          </div>
        </Suspense>
      </section>

      {/* 学习要点 */}
      <section style={{
        padding: '20px',
        backgroundColor: '#f9f9f9',
        borderRadius: '8px'
      }}>
        <h2>🎓 流式渲染核心概念</h2>
        <ul style={{ lineHeight: '1.8' }}>
          <li>
            <strong>Suspense：</strong>
            React 18 的特性，用于处理异步组件的加载状态
          </li>
          <li>
            <strong>流式传输：</strong>
            服务器可以在数据准备好时立即发送，不需要等待所有内容
          </li>
          <li>
            <strong>渐进式增强：</strong>
            页面可以先显示静态内容，再逐步加载动态内容
          </li>
          <li>
            <strong>独立边界：</strong>
            每个 Suspense 边界独立工作，互不影响
          </li>
          <li>
            <strong>性能优化：</strong>
            - 降低 TTFB（Time to First Byte）
            <br />
            - 提升 FCP（First Contentful Paint）
            <br />
            - 改善用户感知性能
          </li>
          <li>
            <strong>使用场景：</strong>
            - 数据库查询
            <br />
            - API 调用
            <br />
            - 复杂计算
            <br />
            - 任何耗时操作
          </li>
        </ul>
      </section>

      {/* 代码示例 */}
      <section style={{
        marginTop: '30px',
        padding: '20px',
        backgroundColor: '#fff',
        borderRadius: '8px',
        border: '1px solid #e0e0e0'
      }}>
        <h3>💻 代码示例</h3>
        <pre style={{
          backgroundColor: '#f5f5f5',
          padding: '15px',
          borderRadius: '4px',
          overflow: 'auto',
          fontSize: '14px'
        }}>
{`// 使用 Suspense 包裹异步组件
<Suspense fallback={<Loading />}>
  <AsyncComponent />
</Suspense>

// 异步服务器组件
async function AsyncComponent() {
  const data = await fetchData(); // 在服务器端获取数据
  return <div>{data}</div>;
}`}
        </pre>
      </section>
    </div>
  );
}
