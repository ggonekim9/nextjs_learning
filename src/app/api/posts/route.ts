// ============================================
// API Route - 获取文章列表
// ============================================

import { NextRequest, NextResponse } from 'next/server';
import { mockPosts } from '@/lib/data';
import { delay } from '@/lib/utils';

/**
 * API Routes - Next.js 的后端 API 端点
 * 
 * 文件位置：app/api/-/route.ts
 * 
 * 支持的 HTTP 方法：
 * - GET, POST, PUT, PATCH, DELETE, HEAD, OPTIONS
 * 
 * 特点：
 * 1. 在服务器端运行
 * 2. 可以访问数据库、文件系统等
 * 3. 自动处理请求和响应
 * 4. 支持动态路由参数
 */

/**
 * GET 方法 - 获取所有文章
 * 
 * 访问路径：/api/posts
 * 
 * 查询参数：
 * - tag: 按标签过滤（可选）
 */
export async function GET(request: NextRequest) {
  try {
    // 模拟数据库查询延迟
    await delay(500);

    // 获取查询参数
    const searchParams = request.nextUrl.searchParams;
    const tag = searchParams.get('tag');

    // 过滤文章
    let posts = mockPosts;
    if (tag) {
      posts = posts.filter(post => 
        post.tags.some(t => t.toLowerCase() === tag.toLowerCase())
      );
    }

    // 返回 JSON 响应
    return NextResponse.json({
      success: true,
      data: posts,
      count: posts.length
    });
  } catch (error) {
    // 错误处理
    return NextResponse.json(
      {
        success: false,
        error: '获取文章失败'
      },
      { status: 500 }
    );
  }
}

/**
 * POST 方法 - 创建新文章
 * 
 * 访问路径：/api/posts
 * 
 * 请求体：
 * {
 *   "title": "文章标题",
 *   "content": "文章内容",
 *   "tags": ["标签1", "标签2"]
 * }
 */
export async function POST(request: NextRequest) {
  try {
    // 解析请求体
    const body = await request.json();
    const { title, content, tags } = body;

    // 验证必填字段
    if (!title || !content) {
      return NextResponse.json(
        {
          success: false,
          error: '标题和内容为必填项'
        },
        { status: 400 }
      );
    }

    // 模拟创建文章
    const newPost = {
      id: String(Date.now()),
      title,
      content,
      excerpt: content.substring(0, 100),
      author: '匿名用户',
      createdAt: new Date().toISOString(),
      tags: tags || []
    };

    // 在实际应用中，这里会保存到数据库
    // await db.posts.create(newPost);

    return NextResponse.json(
      {
        success: true,
        data: newPost,
        message: '文章创建成功'
      },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: '创建文章失败'
      },
      { status: 500 }
    );
  }
}
