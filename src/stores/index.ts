// ============================================
// Store 统一导出和上下文配置
// ============================================

import { createContext, useContext } from 'react';
import { TodoStore } from './TodoStore';
import { CounterStore } from './CounterStore';

/**
 * RootStore 类
 * 组合所有的 Store，便于管理和访问
 */
export class RootStore {
  todoStore: TodoStore;
  counterStore: CounterStore;

  constructor() {
    this.todoStore = new TodoStore();
    this.counterStore = new CounterStore();
  }
}

/**
 * 创建 React Context
 * 用于在组件树中共享 Store 实例
 */
const StoreContext = createContext<RootStore | null>(null);

/**
 * Store Provider 组件的 Props
 */
export const StoreProvider = StoreContext.Provider;

/**
 * useStore Hook
 * 在组件中使用此 Hook 访问 Store
 * 
 * 使用示例：
 * const { todoStore, counterStore } = useStore();
 */
export function useStore(): RootStore {
  const store = useContext(StoreContext);
  
  if (!store) {
    throw new Error('useStore 必须在 StoreProvider 内部使用');
  }
  
  return store;
}

/**
 * 导出各个 Store 类，便于类型定义
 */
export { TodoStore, CounterStore };
