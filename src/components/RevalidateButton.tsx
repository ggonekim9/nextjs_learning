// ============================================
// 手动重新验证按钮组件
// ============================================

'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';

/**
 * RevalidateButton - 手动触发页面重新验证
 * 
 * 使用 router.refresh() 可以：
 * 1. 重新获取服务器组件的数据
 * 2. 重新渲染服务器组件
 * 3. 保持客户端状态（不刷新整个页面）
 */
export default function RevalidateButton() {
  const router = useRouter();
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [lastRefresh, setLastRefresh] = useState<string | null>(null);

  const handleRefresh = async () => {
    setIsRefreshing(true);
    
    // 调用 Server Action 或 API Route 进行重新验证
    // 这里我们使用 router.refresh() 演示效果
    router.refresh();
    
    // 模拟异步操作
    await new Promise(resolve => setTimeout(resolve, 500));
    
    setIsRefreshing(false);
    setLastRefresh(new Date().toLocaleTimeString('zh-CN'));
  };

  return (
    <div>
      <button
        onClick={handleRefresh}
        disabled={isRefreshing}
        style={{
          padding: '12px 24px',
          backgroundColor: isRefreshing ? '#ccc' : '#4caf50',
          color: '#fff',
          border: 'none',
          borderRadius: '5px',
          cursor: isRefreshing ? 'not-allowed' : 'pointer',
          fontSize: '16px',
          fontWeight: 'bold',
          display: 'flex',
          alignItems: 'center',
          gap: '8px'
        }}
      >
        <span>{isRefreshing ? '🔄' : '♻️'}</span>
        {isRefreshing ? '刷新中...' : '手动刷新页面'}
      </button>

      {lastRefresh && (
        <div style={{
          marginTop: '15px',
          padding: '10px',
          backgroundColor: '#e8f5e9',
          borderRadius: '4px',
          fontSize: '14px',
          color: '#2e7d32'
        }}>
          ✅ 上次刷新时间: {lastRefresh}
        </div>
      )}

      <div style={{
        marginTop: '15px',
        padding: '15px',
        backgroundColor: '#f5f5f5',
        borderRadius: '4px',
        fontSize: '14px'
      }}>
        <strong>💡 提示：</strong>
        <ul style={{ margin: '10px 0 0 0', lineHeight: '1.8' }}>
          <li>
            <strong>router.refresh()：</strong>
            重新获取服务器组件数据，不刷新整个页面
          </li>
          <li>
            <strong>保持客户端状态：</strong>
            客户端组件的状态不会丢失
          </li>
          <li>
            <strong>使用场景：</strong>
            用户提交表单后更新页面数据
          </li>
        </ul>
      </div>

      <div style={{
        marginTop: '15px',
        padding: '15px',
        backgroundColor: '#fff',
        border: '1px solid #e0e0e0',
        borderRadius: '4px',
        fontSize: '13px'
      }}>
        <strong>🔧 实际项目中的用法：</strong>
        <pre style={{
          marginTop: '10px',
          padding: '10px',
          backgroundColor: '#f5f5f5',
          borderRadius: '4px',
          overflow: 'auto'
        }}>
{`// app/actions.ts
'use server';
import { revalidatePath } from 'next/cache';

export async function updateData() {
  // 更新数据...
  
  // 重新验证当前页面
  revalidatePath('/isr-demo');
  
  return { success: true };
}

// 在组件中调用
const handleUpdate = async () => {
  await updateData();
  router.refresh(); // 刷新显示
};`}
        </pre>
      </div>
    </div>
  );
}
