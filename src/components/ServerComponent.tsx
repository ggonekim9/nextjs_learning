// ============================================
// 服务器组件示例
// ============================================

// 注意：这个文件没有 'use client' 指令，所以它是服务器组件

import { delay } from '@/lib/utils';

/**
 * ServerComponent - 服务器组件
 * 
 * 服务器组件的特点：
 * 1. 默认情况下，App Router 中的所有组件都是服务器组件
 * 2. 在服务器端渲染，不会发送 JavaScript 到客户端
 * 3. 可以直接访问后端资源（数据库、文件系统等）
 * 4. 可以使用 async/await 进行数据获取
 * 5. 不能使用 useState、useEffect 等客户端 Hooks
 * 6. 不能使用浏览器 API（如 window、document）
 * 
 * 优势：
 * - 减少客户端 JavaScript 包大小
 * - 提升首屏加载速度
 * - 更好的 SEO
 * - 直接访问后端资源
 */
async function ServerComponent() {
  // 服务器组件可以直接使用 async/await
  // 模拟数据获取延迟
  await delay(1000);
  
  // 获取服务器端的时间
  const serverTime = new Date().toLocaleString('zh-CN');

  return (
    <div style={{ 
      padding: '20px', 
      border: '1px solid #ddd', 
      borderRadius: '8px',
      marginBottom: '20px',
      backgroundColor: '#f0f8ff'
    }}>
      <h3 style={{ marginTop: 0 }}>服务器组件示例</h3>
      <p>这个组件在服务器端渲染</p>
      <p><strong>服务器时间：</strong>{serverTime}</p>
      <div style={{ fontSize: '14px', color: '#666', marginTop: '10px' }}>
        <p>✅ 可以直接访问后端资源</p>
        <p>✅ 支持 async/await 数据获取</p>
        <p>✅ 不会增加客户端 JavaScript 包大小</p>
        <p>❌ 不能使用 useState、useEffect 等 Hooks</p>
        <p>❌ 不能使用浏览器 API</p>
      </div>
    </div>
  );
}

export default ServerComponent;
