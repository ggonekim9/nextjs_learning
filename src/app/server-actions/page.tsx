// ============================================
// Server Actions 示例页面
// ============================================

import ServerActionsDemo from '@/components/ServerActionsDemo';
import ContactForm from '@/components/ContactForm';

/**
 * Metadata
 */
export const metadata = {
  title: 'Server Actions 示例',
  description: '学习如何使用 Next.js Server Actions 处理表单和数据操作',
};

/**
 * ServerActionsPage - 服务器组件
 * 
 * 展示 Server Actions 的各种用法
 */
export default function ServerActionsPage() {
  return (
    <div>
      <h1>Server Actions 示例 ⚡</h1>

      <div style={{
        marginBottom: '30px',
        padding: '20px',
        backgroundColor: '#e3f2fd',
        borderRadius: '8px'
      }}>
        <p style={{ margin: 0 }}>
          💡 <strong>什么是 Server Actions？</strong><br />
          Server Actions 是 Next.js 14 引入的新特性，允许你直接在组件中定义服务器端函数，
          无需创建 API Routes。它们在服务器端执行，支持表单提交、数据变更等操作。
        </p>
      </div>

      {/* Server Actions 交互示例 */}
      <section style={{ marginBottom: '40px' }}>
        <h2>📝 表单提交示例</h2>
        <ServerActionsDemo />
      </section>

      {/* 联系表单示例 */}
      <section style={{ marginBottom: '40px' }}>
        <h2>📧 联系表单（带验证）</h2>
        <ContactForm />
      </section>

      {/* 学习要点 */}
      <section style={{
        padding: '20px',
        backgroundColor: '#f9f9f9',
        borderRadius: '8px'
      }}>
        <h2>🎓 Server Actions 核心概念</h2>
        
        <h3>✨ 主要特性</h3>
        <ul style={{ lineHeight: '1.8' }}>
          <li>
            <strong>服务器端执行：</strong>
            代码在服务器端运行，可以直接访问数据库、文件系统等
          </li>
          <li>
            <strong>无需 API Routes：</strong>
            不需要单独创建 API 端点，直接在组件中调用
          </li>
          <li>
            <strong>类型安全：</strong>
            完整的 TypeScript 支持，编译时类型检查
          </li>
          <li>
            <strong>自动安全：</strong>
            内置 CSRF 保护，防止跨站请求伪造
          </li>
          <li>
            <strong>渐进式增强：</strong>
            即使禁用 JavaScript，表单仍然可以提交（使用原生表单）
          </li>
          <li>
            <strong>乐观更新：</strong>
            配合 useOptimistic 实现即时 UI 反馈
          </li>
        </ul>

        <h3>📋 使用场景</h3>
        <ul style={{ lineHeight: '1.8' }}>
          <li>✅ 表单提交（登录、注册、创建内容）</li>
          <li>✅ 数据变更（更新、删除、切换状态）</li>
          <li>✅ 文件上传</li>
          <li>✅ 调用外部 API</li>
          <li>✅ 数据库操作</li>
          <li>✅ 发送邮件</li>
        </ul>

        <h3>💻 基本语法</h3>
        <pre style={{
          backgroundColor: '#f5f5f5',
          padding: '15px',
          borderRadius: '4px',
          overflow: 'auto',
          fontSize: '14px'
        }}>
{`// 1. 在文件顶部使用 'use server'
'use server';

export async function createPost(formData: FormData) {
  // 获取表单数据
  const title = formData.get('title');
  
  // 数据库操作
  await db.posts.create({ title });
  
  // 重新验证缓存
  revalidatePath('/blog');
  
  return { success: true };
}

// 2. 在客户端组件中使用
'use client';

export default function Form() {
  return (
    <form action={createPost}>
      <input name="title" />
      <button type="submit">提交</button>
    </form>
  );
}`}
        </pre>

        <h3>🔄 与 API Routes 的对比</h3>
        <table style={{
          width: '100%',
          borderCollapse: 'collapse',
          marginTop: '10px'
        }}>
          <thead>
            <tr style={{ backgroundColor: '#f0f0f0' }}>
              <th style={{ padding: '10px', border: '1px solid #ddd', textAlign: 'left' }}>特性</th>
              <th style={{ padding: '10px', border: '1px solid #ddd', textAlign: 'left' }}>Server Actions</th>
              <th style={{ padding: '10px', border: '1px solid #ddd', textAlign: 'left' }}>API Routes</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={{ padding: '10px', border: '1px solid #ddd' }}>文件结构</td>
              <td style={{ padding: '10px', border: '1px solid #ddd' }}>✅ 简单（同文件）</td>
              <td style={{ padding: '10px', border: '1px solid #ddd' }}>⚠️ 需要单独文件</td>
            </tr>
            <tr>
              <td style={{ padding: '10px', border: '1px solid #ddd' }}>类型安全</td>
              <td style={{ padding: '10px', border: '1px solid #ddd' }}>✅ 完整支持</td>
              <td style={{ padding: '10px', border: '1px solid #ddd' }}>⚠️ 需要手动定义</td>
            </tr>
            <tr>
              <td style={{ padding: '10px', border: '1px solid #ddd' }}>表单集成</td>
              <td style={{ padding: '10px', border: '1px solid #ddd' }}>✅ 原生支持</td>
              <td style={{ padding: '10px', border: '1px solid #ddd' }}>⚠️ 需要手动处理</td>
            </tr>
            <tr>
              <td style={{ padding: '10px', border: '1px solid #ddd' }}>适用场景</td>
              <td style={{ padding: '10px', border: '1px solid #ddd' }}>数据变更、表单</td>
              <td style={{ padding: '10px', border: '1px solid #ddd' }}>公开 API、第三方调用</td>
            </tr>
          </tbody>
        </table>

        <h3>⚠️ 注意事项</h3>
        <ul style={{ lineHeight: '1.8', color: '#d32f2f' }}>
          <li>只能在服务器组件或 'use server' 文件中定义</li>
          <li>只能序列化参数（不能传递函数、类实例等）</li>
          <li>不适合需要公开访问的 API（用 API Routes）</li>
          <li>返回值必须可序列化（JSON）</li>
        </ul>
      </section>
    </div>
  );
}
