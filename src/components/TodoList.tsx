// ============================================
// 待办事项列表组件 - 复杂 MobX 示例
// ============================================

'use client';

import { observer } from 'mobx-react-lite';
import { useStore } from '@/stores';
import { useState } from 'react';

/**
 * TodoList 组件
 * 
 * 演示 MobX 的高级特性：
 * 1. 列表渲染和更新
 * 2. Computed values (filteredTodos)
 * 3. 多个 actions 的组合使用
 */
const TodoList = observer(() => {
  const { todoStore } = useStore();
  const [inputValue, setInputValue] = useState('');

  // 处理添加待办事项
  const handleAddTodo = (e: React.FormEvent) => {
    e.preventDefault();
    todoStore.addTodo(inputValue);
    setInputValue(''); // 清空输入框
  };

  return (
    <div style={{ 
      padding: '20px', 
      border: '1px solid #ddd', 
      borderRadius: '8px' 
    }}>
      <h2 style={{ marginTop: 0 }}>待办事项列表</h2>
      
      {/* 添加待办事项表单 */}
      <form onSubmit={handleAddTodo} style={{ marginBottom: '20px' }}>
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="输入新的待办事项..."
          style={{ 
            padding: '8px', 
            width: '300px', 
            marginRight: '10px',
            border: '1px solid #ddd',
            borderRadius: '4px'
          }}
        />
        <button 
          type="submit"
          style={{ padding: '8px 16px', cursor: 'pointer' }}
        >
          添加
        </button>
      </form>

      {/* 过滤器按钮 */}
      <div style={{ marginBottom: '20px', display: 'flex', gap: '10px' }}>
        <button
          onClick={() => todoStore.setFilter('all')}
          style={{
            padding: '6px 12px',
            cursor: 'pointer',
            backgroundColor: todoStore.filter === 'all' ? '#007bff' : '#fff',
            color: todoStore.filter === 'all' ? '#fff' : '#000',
            border: '1px solid #007bff',
            borderRadius: '4px'
          }}
        >
          全部 ({todoStore.todos.length})
        </button>
        <button
          onClick={() => todoStore.setFilter('active')}
          style={{
            padding: '6px 12px',
            cursor: 'pointer',
            backgroundColor: todoStore.filter === 'active' ? '#007bff' : '#fff',
            color: todoStore.filter === 'active' ? '#fff' : '#000',
            border: '1px solid #007bff',
            borderRadius: '4px'
          }}
        >
          进行中 ({todoStore.activeCount})
        </button>
        <button
          onClick={() => todoStore.setFilter('completed')}
          style={{
            padding: '6px 12px',
            cursor: 'pointer',
            backgroundColor: todoStore.filter === 'completed' ? '#007bff' : '#fff',
            color: todoStore.filter === 'completed' ? '#fff' : '#000',
            border: '1px solid #007bff',
            borderRadius: '4px'
          }}
        >
          已完成 ({todoStore.completedCount})
        </button>
      </div>

      {/* 待办事项列表 - 使用 computed value */}
      <div>
        {todoStore.filteredTodos.length === 0 ? (
          <p style={{ color: '#888' }}>暂无待办事项</p>
        ) : (
          todoStore.filteredTodos.map((todo) => (
            <div
              key={todo.id}
              style={{
                display: 'flex',
                alignItems: 'center',
                padding: '10px',
                marginBottom: '8px',
                backgroundColor: '#f9f9f9',
                borderRadius: '4px',
                border: '1px solid #eee'
              }}
            >
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => todoStore.toggleTodo(todo.id)}
                style={{ marginRight: '10px', cursor: 'pointer' }}
              />
              <span
                style={{
                  flex: 1,
                  textDecoration: todo.completed ? 'line-through' : 'none',
                  color: todo.completed ? '#999' : '#000'
                }}
              >
                {todo.title}
              </span>
              <button
                onClick={() => todoStore.removeTodo(todo.id)}
                style={{
                  padding: '4px 8px',
                  cursor: 'pointer',
                  backgroundColor: '#dc3545',
                  color: '#fff',
                  border: 'none',
                  borderRadius: '4px'
                }}
              >
                删除
              </button>
            </div>
          ))
        )}
      </div>

      {/* 批量操作 */}
      {todoStore.todos.length > 0 && (
        <div style={{ marginTop: '20px', display: 'flex', gap: '10px' }}>
          <button
            onClick={() => todoStore.toggleAll()}
            style={{ padding: '6px 12px', cursor: 'pointer' }}
          >
            全部切换
          </button>
          {todoStore.completedCount > 0 && (
            <button
              onClick={() => todoStore.clearCompleted()}
              style={{
                padding: '6px 12px',
                cursor: 'pointer',
                backgroundColor: '#ffc107',
                border: 'none',
                borderRadius: '4px'
              }}
            >
              清除已完成 ({todoStore.completedCount})
            </button>
          )}
        </div>
      )}

      <div style={{ marginTop: '15px', fontSize: '14px', color: '#888' }}>
        💡 这个组件展示了 MobX 的 computed values 和复杂状态管理
      </div>
    </div>
  );
});

TodoList.displayName = 'TodoList';

export default TodoList;
