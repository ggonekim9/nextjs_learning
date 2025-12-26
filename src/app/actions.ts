// ============================================
// Server Actions - 服务器端函数
// ============================================

'use server';

/**
 * Server Actions 说明：
 * 
 * 1. 文件顶部使用 'use server' 指令
 * 2. 所有函数都在服务器端执行
 * 3. 可以直接在客户端组件中调用
 * 4. 支持表单提交、数据变更等操作
 * 5. 自动处理序列化和安全性
 * 
 * 优势：
 * - 无需创建 API Route
 * - 类型安全（TypeScript）
 * - 自动处理 CSRF 保护
 * - 支持渐进式增强（无 JS 也能工作）
 */

import { revalidatePath } from 'next/cache';
// import { redirect } from 'next/navigation'; // 保留以供将来使用

/**
 * 创建文章的 Server Action
 * 
 * @param formData - FormData 对象（从表单自动传入）
 * @returns 响应对象
 */
export async function createPost(formData: FormData) {
  // 1. 获取表单数据
  const title = formData.get('title') as string;
  const content = formData.get('content') as string;
  const tags = formData.get('tags') as string;

  // 2. 验证数据
  if (!title || title.length < 3) {
    return {
      success: false,
      error: '标题至少需要 3 个字符'
    };
  }

  if (!content || content.length < 10) {
    return {
      success: false,
      error: '内容至少需要 10 个字符'
    };
  }

  // 3. 模拟延迟（实际项目中这里是数据库操作）
  await new Promise(resolve => setTimeout(resolve, 1000));

  // 4. 模拟保存到数据库
  const newPost = {
    id: Date.now().toString(),
    title,
    content,
    tags: tags ? tags.split(',').map(t => t.trim()) : [],
    author: '当前用户',
    createdAt: new Date().toISOString()
  };

  console.log('✅ 文章创建成功:', newPost);

  // 5. 重新验证相关页面缓存
  // revalidatePath 会使指定路径的缓存失效，触发重新生成
  revalidatePath('/blog');
  revalidatePath('/server-actions');

  // 6. 返回成功响应
  return {
    success: true,
    data: newPost,
    message: '文章创建成功！'
  };
}

/**
 * 更新用户资料的 Server Action
 * 
 * 演示：非表单数据的处理
 */
export async function updateProfile(_prevState: any, formData: FormData) {
  const name = formData.get('name') as string;
  const email = formData.get('email') as string;
  const bio = formData.get('bio') as string;

  // 验证
  if (!name || !email) {
    return {
      success: false,
      error: '姓名和邮箱为必填项',
      timestamp: Date.now()
    };
  }

  // 邮箱格式验证
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return {
      success: false,
      error: '邮箱格式不正确',
      timestamp: Date.now()
    };
  }

  // 模拟保存
  await new Promise(resolve => setTimeout(resolve, 800));

  console.log('✅ 用户资料更新:', { name, email, bio });

  return {
    success: true,
    message: '资料更新成功！',
    data: { name, email, bio },
    timestamp: Date.now()
  };
}

/**
 * 删除操作的 Server Action
 * 
 * 演示：需要重定向的场景
 */
export async function deletePost(postId: string) {
  // 验证权限（实际项目中需要检查用户权限）
  if (!postId) {
    return { success: false, error: '无效的文章 ID' };
  }

  // 模拟删除操作
  await new Promise(resolve => setTimeout(resolve, 500));

  console.log('✅ 文章已删除:', postId);

  // 重新验证缓存
  revalidatePath('/blog');

  // 可以选择重定向到列表页
  // redirect('/blog');

  return {
    success: true,
    message: '文章已删除'
  };
}

/**
 * 切换收藏状态的 Server Action
 * 
 * 演示：简单的状态切换
 */
export async function toggleFavorite(postId: string, currentState: boolean) {
  // 模拟操作
  await new Promise(resolve => setTimeout(resolve, 300));

  const newState = !currentState;

  console.log(`✅ 文章 ${postId} 收藏状态: ${newState}`);

  // 返回新状态
  return {
    success: true,
    isFavorite: newState
  };
}

/**
 * 搜索功能的 Server Action
 * 
 * 演示：查询操作
 */
export async function searchPosts(query: string) {
  if (!query || query.length < 2) {
    return {
      success: false,
      error: '搜索关键词至少需要 2 个字符'
    };
  }

  // 模拟搜索延迟
  await new Promise(resolve => setTimeout(resolve, 600));

  // 模拟搜索结果
  const mockResults = [
    { id: '1', title: `包含 "${query}" 的文章 1`, excerpt: '搜索结果内容...' },
    { id: '2', title: `包含 "${query}" 的文章 2`, excerpt: '搜索结果内容...' }
  ];

  console.log('🔍 搜索关键词:', query);

  return {
    success: true,
    data: mockResults,
    query
  };
}

/**
 * 联系表单提交的返回类型
 */
export type ContactFormState = {
  success: boolean;
  message?: string;
  errors?: {
    name?: string;
    email?: string;
    message?: string;
  };
};

/**
 * 带验证的 Server Action
 * 
 * 演示：复杂的验证逻辑
 */
export async function submitContactForm(
  _prevState: ContactFormState | null,
  formData: FormData
): Promise<ContactFormState> {
  const name = formData.get('name') as string;
  const email = formData.get('email') as string;
  const message = formData.get('message') as string;

  // 多重验证
  const errors: Record<string, string> = {};

  if (!name || name.length < 2) {
    errors.name = '姓名至少需要 2 个字符';
  }

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = '请输入有效的邮箱地址';
  }

  if (!message || message.length < 10) {
    errors.message = '留言至少需要 10 个字符';
  }

  // 如果有错误，返回错误信息
  if (Object.keys(errors).length > 0) {
    return {
      success: false,
      errors
    };
  }

  // 模拟发送邮件
  await new Promise(resolve => setTimeout(resolve, 1000));

  console.log('📧 联系表单提交:', { name, email, message });

  return {
    success: true,
    message: '感谢您的留言！我们会尽快回复。'
  };
}
