// ============================================
// MobX Store 示例 - 待办事项管理
// ============================================

import { makeAutoObservable } from 'mobx';
import { Todo } from '@/types';
import { generateId } from '@/lib/utils';

/**
 * TodoStore 类
 * 使用 MobX 管理待办事项状态
 * 
 * MobX 核心概念：
 * 1. Observable State（可观察状态）：使用 makeAutoObservable 自动将属性变为可观察
 * 2. Actions（动作）：修改状态的方法
 * 3. Computed Values（计算值）：基于状态派生的值
 */
export class TodoStore {
  // 可观察的状态：待办事项列表
  todos: Todo[] = [];

  // 可观察的状态：过滤器
  filter: 'all' | 'active' | 'completed' = 'all';

  constructor() {
    // makeAutoObservable 会自动将所有属性变为 observable
    // 所有方法变为 action，所有 getter 变为 computed
    makeAutoObservable(this);
    
    // 初始化一些示例数据
    this.initializeTodos();
  }

  /**
   * 初始化待办事项
   */
  private initializeTodos() {
    this.todos = [
      {
        id: generateId(),
        title: '学习 Next.js App Router',
        completed: false,
        createdAt: new Date().toISOString()
      },
      {
        id: generateId(),
        title: '理解服务器组件和客户端组件',
        completed: false,
        createdAt: new Date().toISOString()
      },
      {
        id: generateId(),
        title: '掌握 MobX 状态管理',
        completed: false,
        createdAt: new Date().toISOString()
      }
    ];
  }

  /**
   * Computed Value（计算值）
   * 根据当前过滤器返回过滤后的待办事项
   * MobX 会自动缓存计算结果，只有依赖的 observable 改变时才重新计算
   */
  get filteredTodos(): Todo[] {
    switch (this.filter) {
      case 'active':
        return this.todos.filter(todo => !todo.completed);
      case 'completed':
        return this.todos.filter(todo => todo.completed);
      default:
        return this.todos;
    }
  }

  /**
   * Computed Value: 未完成的待办事项数量
   */
  get activeCount(): number {
    return this.todos.filter(todo => !todo.completed).length;
  }

  /**
   * Computed Value: 已完成的待办事项数量
   */
  get completedCount(): number {
    return this.todos.filter(todo => todo.completed).length;
  }

  /**
   * Action: 添加待办事项
   * @param title 待办事项标题
   */
  addTodo(title: string) {
    if (!title.trim()) return;
    
    const newTodo: Todo = {
      id: generateId(),
      title: title.trim(),
      completed: false,
      createdAt: new Date().toISOString()
    };
    
    this.todos.push(newTodo);
  }

  /**
   * Action: 切换待办事项完成状态
   * @param id 待办事项ID
   */
  toggleTodo(id: string) {
    const todo = this.todos.find(t => t.id === id);
    if (todo) {
      todo.completed = !todo.completed;
    }
  }

  /**
   * Action: 删除待办事项
   * @param id 待办事项ID
   */
  removeTodo(id: string) {
    this.todos = this.todos.filter(t => t.id !== id);
  }

  /**
   * Action: 设置过滤器
   * @param filter 过滤器类型
   */
  setFilter(filter: 'all' | 'active' | 'completed') {
    this.filter = filter;
  }

  /**
   * Action: 清除所有已完成的待办事项
   */
  clearCompleted() {
    this.todos = this.todos.filter(t => !t.completed);
  }

  /**
   * Action: 切换所有待办事项的完成状态
   */
  toggleAll() {
    const allCompleted = this.todos.every(t => t.completed);
    this.todos.forEach(t => {
      t.completed = !allCompleted;
    });
  }
}
