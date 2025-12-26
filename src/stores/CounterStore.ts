// ============================================
// MobX Store 示例 - 简单计数器
// ============================================

import { makeAutoObservable } from 'mobx';

/**
 * CounterStore 类
 * 一个简单的计数器示例，演示 MobX 的基本用法
 */
export class CounterStore {
  // 可观察的状态
  count = 0;

  constructor() {
    // 使所有属性和方法变为可观察和动作
    makeAutoObservable(this);
  }

  /**
   * Computed Value: 判断是否为偶数
   */
  get isEven(): boolean {
    return this.count % 2 === 0;
  }

  /**
   * Computed Value: 计数的双倍值
   */
  get doubleCount(): number {
    return this.count * 2;
  }

  /**
   * Action: 增加计数
   */
  increment() {
    this.count++;
  }

  /**
   * Action: 减少计数
   */
  decrement() {
    this.count--;
  }

  /**
   * Action: 重置计数
   */
  reset() {
    this.count = 0;
  }

  /**
   * Action: 设置特定值
   * @param value 新的计数值
   */
  setValue(value: number) {
    this.count = value;
  }
}
