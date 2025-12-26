// ============================================
// API Route - 获取单个文章（动态路由）
// ============================================

import { NextRequest, NextResponse } from 'next/server';
import { getPostById } from '@/lib/data';
import { delay } from '@/lib/utils';

/**
 * 动态 API Route
 * 
 * 文件路径：app/api/posts/[id]/route.ts
 * 访问路径：/api/posts/1, /api/posts/2 等
 * 
 * [id] 是动态参数，可以通过 params 获取
 */

/**
 * GET 方法 - 根据 ID 获取文章
 * 
 * @param request - 请求对象
 * @param params - 路由参数 { params: { id: string } }
 */
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    // 模拟数据库查询延迟
    await delay(300);

    // 获取路由参数
    const { id } = params;

    // 查找文章
    const post = getPostById(id);

    if (!post) {
      return NextResponse.json(
        {
          success: false,
          error: '文章未找到'
        },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: post
    });
  } catch (error) {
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
 * PUT 方法 - 更新文章
 */
export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params;
    const body = await request.json();

    // 在实际应用中，这里会更新数据库
    // await db.posts.update(id, body);

    return NextResponse.json({
      success: true,
      message: `文章 ${id} 更新成功`,
      data: { id, ...body }
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: '更新文章失败'
      },
      { status: 500 }
    );
  }
}

/**
 * DELETE 方法 - 删除文章
 */
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params;

    // 在实际应用中，这里会从数据库删除
    // await db.posts.delete(id);

    return NextResponse.json({
      success: true,
      message: `文章 ${id} 删除成功`
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: '删除文章失败'
      },
      { status: 500 }
    );
  }
}
