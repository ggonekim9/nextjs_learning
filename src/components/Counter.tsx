// ============================================
// 计数器组件 - MobX 使用示例
// ============================================

'use client'; // 客户端组件，因为需要交互和使用 MobX

import { observer } from 'mobx-react-lite';
import { useStore } from '@/stores';

/**
 * Counter 组件
 * 
 * 重要概念：
 * 1. 'use client' 指令：标记为客户端组件
 * 2. observer：MobX 的 HOC，使组件能响应 observable 的变化
 * 3. useStore：自定义 Hook，获取 MobX store
 * 
 * observer 的作用：
 * - 自动追踪组件中使用的 observable
 * - 当 observable 变化时，自动重新渲染组件
 * - 只有实际使用的 observable 变化才会触发重渲染（性能优化）
 */
const Counter = observer(() => {
  // 从 context 中获取 store
  const { counterStore } = useStore();

  return (
    <div style={{ 
      padding: '20px', 
      border: '1px solid #ddd', 
      borderRadius: '8px',
      marginBottom: '20px'
    }}>
      <h2 style={{ marginTop: 0 }}>计数器示例</h2>
      
      {/* 显示当前计数 - 这是 observable 值 */}
      <div style={{ fontSize: '24px', marginBottom: '10px' }}>
        当前计数: <strong>{counterStore.count}</strong>
      </div>
      
      {/* 显示计算值 - computed values */}
      <div style={{ marginBottom: '10px', color: '#666' }}>
        <div>双倍值: {counterStore.doubleCount}</div>
        <div>是否为偶数: {counterStore.isEven ? '是' : '否'}</div>
      </div>
      
      {/* 操作按钮 - 触发 actions */}
      <div style={{ display: 'flex', gap: '10px' }}>
        <button 
          onClick={() => counterStore.decrement()}
          style={{ padding: '8px 16px', cursor: 'pointer' }}
        >
          -1
        </button>
        <button 
          onClick={() => counterStore.increment()}
          style={{ padding: '8px 16px', cursor: 'pointer' }}
        >
          +1
        </button>
        <button 
          onClick={() => counterStore.reset()}
          style={{ padding: '8px 16px', cursor: 'pointer' }}
        >
          重置
        </button>
      </div>
      
      <div style={{ marginTop: '15px', fontSize: '14px', color: '#888' }}>
        💡 这个组件使用了 MobX 的 observer，当 count 变化时会自动重渲染
      </div>
    </div>
  );
});

// 设置显示名称，便于调试
Counter.displayName = 'Counter';

export default Counter;
