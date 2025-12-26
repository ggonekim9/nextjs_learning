// ============================================
// 联系表单组件 - 带字段级验证
// ============================================

'use client';

import { useFormState } from 'react-dom';
import { submitContactForm, type ContactFormState } from '@/app/actions';

/**
 * ContactForm - 演示 useFormState 的用法
 * 
 * useFormState 是 React 19 的新 Hook，用于：
 * 1. 跟踪表单状态
 * 2. 处理 Server Action 返回值
 * 3. 显示验证错误
 */

const initialState: ContactFormState = {
  success: false,
  message: '',
  errors: {}
};

export default function ContactForm() {
  // useFormState 接收 Server Action 和初始状态
  // 明确指定类型，避免类型推断错误
  const [state, formAction] = useFormState<ContactFormState, FormData>(
    submitContactForm,
    initialState
  );

  return (
    <div style={{
      padding: '20px',
      backgroundColor: '#fff',
      borderRadius: '8px',
      border: '1px solid #e0e0e0'
    }}>
      <form action={formAction}>
        {/* 姓名字段 */}
        <div style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
            姓名 *
          </label>
          <input
            type="text"
            name="name"
            placeholder="请输入您的姓名"
            style={{
              width: '100%',
              padding: '8px',
              border: `1px solid ${state?.errors?.name ? '#f44336' : '#ddd'}`,
              borderRadius: '4px',
              fontSize: '14px'
            }}
          />
          {state?.errors?.name && (
            <p style={{ color: '#f44336', fontSize: '12px', margin: '5px 0 0 0' }}>
              {state.errors.name}
            </p>
          )}
        </div>

        {/* 邮箱字段 */}
        <div style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
            邮箱 *
          </label>
          <input
            type="email"
            name="email"
            placeholder="your.email@example.com"
            style={{
              width: '100%',
              padding: '8px',
              border: `1px solid ${state?.errors?.email ? '#f44336' : '#ddd'}`,
              borderRadius: '4px',
              fontSize: '14px'
            }}
          />
          {state?.errors?.email && (
            <p style={{ color: '#f44336', fontSize: '12px', margin: '5px 0 0 0' }}>
              {state.errors.email}
            </p>
          )}
        </div>

        {/* 留言字段 */}
        <div style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
            留言 *
          </label>
          <textarea
            name="message"
            placeholder="请输入您的留言..."
            rows={5}
            style={{
              width: '100%',
              padding: '8px',
              border: `1px solid ${state?.errors?.message ? '#f44336' : '#ddd'}`,
              borderRadius: '4px',
              fontSize: '14px',
              resize: 'vertical'
            }}
          />
          {state?.errors?.message && (
            <p style={{ color: '#f44336', fontSize: '12px', margin: '5px 0 0 0' }}>
              {state.errors.message}
            </p>
          )}
        </div>

        <button
          type="submit"
          style={{
            padding: '10px 20px',
            backgroundColor: '#4caf50',
            color: '#fff',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer',
            fontSize: '16px'
          }}
        >
          提交留言
        </button>
      </form>

      {/* 成功消息 */}
      {state?.success && (
        <div style={{
          marginTop: '20px',
          padding: '15px',
          backgroundColor: '#e8f5e9',
          borderRadius: '4px',
          border: '1px solid #4caf50',
          color: '#2e7d32'
        }}>
          ✅ {state.message}
        </div>
      )}

      {/* 使用说明 */}
      <div style={{
        marginTop: '20px',
        padding: '15px',
        backgroundColor: '#f0f4ff',
        borderRadius: '8px',
        fontSize: '14px'
      }}>
        <strong>💡 useFormState 特性：</strong>
        <ul style={{ marginBottom: 0, lineHeight: '1.6' }}>
          <li>自动处理表单提交状态</li>
          <li>保留上一次的返回值（用于显示错误）</li>
          <li>支持字段级验证</li>
          <li>无需手动管理 loading 状态</li>
        </ul>
      </div>
    </div>
  );
}
