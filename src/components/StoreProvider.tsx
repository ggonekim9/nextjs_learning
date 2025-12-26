// ============================================
// MobX Store Provider 组件
// ============================================

'use client'; // 这是一个客户端组件，因为它使用了 React Context

import { ReactNode, useRef } from 'react';
import { StoreProvider, RootStore } from '@/stores';

interface Props {
  children: ReactNode;
}

/**
 * StoreProviderWrapper 组件
 * 
 * 在 Next.js App Router 中使用 MobX 的关键组件
 * 
 * 注意事项：
 * 1. 必须是客户端组件（使用 'use client'）
 * 2. 使用 useRef 确保 Store 实例在组件重渲染时保持不变
 * 3. 在 layout.tsx 中使用此组件包裹子组件
 */
export function StoreProviderWrapper({ children }: Props) {
  /**
   * 使用 useRef 创建 Store 实例
   * useRef 确保实例只创建一次，不会因为组件重渲染而重新创建
   * 
   * 为什么不直接 useState？
   * - useRef 不会触发重渲染
   * - 在严格模式下更稳定
   */
  const storeRef = useRef<RootStore>();
  
  if (!storeRef.current) {
    storeRef.current = new RootStore();
  }

  return (
    <StoreProvider value={storeRef.current}>
      {children}
    </StoreProvider>
  );
}
