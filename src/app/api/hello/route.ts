// ============================================
// API Route - 简单示例
// ============================================

import { NextRequest, NextResponse } from 'next/server';

/**
 * 简单的 API 端点示例
 * 
 * 访问路径：/api/hello
 */
export async function GET(request: NextRequest) {
  // 获取查询参数
  const searchParams = request.nextUrl.searchParams;
  const name = searchParams.get('name') || 'World';

  // 获取请求头
  const userAgent = request.headers.get('user-agent');

  return NextResponse.json({
    message: `Hello, ${name}!`,
    timestamp: new Date().toISOString(),
    userAgent,
    environment: process.env.NODE_ENV
  });
}

/**
 * 支持 POST 请求
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    return NextResponse.json({
      received: body,
      message: '数据接收成功'
    });
  } catch (error) {
    return NextResponse.json(
      { error: '无效的 JSON 数据' },
      { status: 400 }
    );
  }
}
