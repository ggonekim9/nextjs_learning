// ============================================
// Middleware - 请求拦截和处理
// ============================================

import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

/**
 * Middleware 说明：
 * 
 * 1. 在请求到达页面之前执行
 * 2. 可以修改请求、响应、重定向、重写等
 * 3. 运行在 Edge Runtime（性能更好）
 * 4. 可以访问 cookies、headers 等
 * 
 * 常见用途：
 * - 身份认证和授权
 * - 国际化（i18n）
 * - A/B 测试
 * - 日志记录
 * - Bot 检测
 * - 重定向规则
 */

/**
 * 模拟的用户会话检查
 * 实际项目中这里会检查 JWT token 或 session
 */
function isAuthenticated(request: NextRequest): boolean {
  // 从 cookie 中获取 token
  const token = request.cookies.get('auth-token');
  
  // 简单模拟：如果有 token 就认为已登录
  return !!token?.value;
}

/**
 * 检查用户是否有管理员权限
 */
function isAdmin(request: NextRequest): boolean {
  const role = request.cookies.get('user-role');
  return role?.value === 'admin';
}

/**
 * Middleware 主函数
 * 
 * @param request - 请求对象
 * @returns 响应对象或 undefined（继续正常流程）
 */
export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  console.log(`🔍 Middleware 拦截: ${request.method} ${pathname}`);

  // ========================================
  // 1. 认证保护 - 保护需要登录的路由
  // ========================================
  if (pathname.startsWith('/dashboard')) {
    if (!isAuthenticated(request)) {
      console.log('⛔ 未登录，重定向到登录页');
      
      // 重定向到登录页，并保存原始 URL
      const loginUrl = new URL('/auth/login', request.url);
      loginUrl.searchParams.set('from', pathname);
      
      return NextResponse.redirect(loginUrl);
    }
  }

  // ========================================
  // 2. 权限控制 - 保护管理员路由
  // ========================================
  if (pathname.startsWith('/admin')) {
    if (!isAuthenticated(request)) {
      console.log('⛔ 未登录，重定向到登录页');
      return NextResponse.redirect(new URL('/auth/login', request.url));
    }
    
    if (!isAdmin(request)) {
      console.log('⛔ 无管理员权限，重定向到首页');
      return NextResponse.redirect(new URL('/', request.url));
    }
  }

  // ========================================
  // 3. 国际化 - 语言检测和重定向
  // ========================================
  if (pathname.startsWith('/i18n-example')) {
    // 获取浏览器语言偏好
    const acceptLanguage = request.headers.get('accept-language');
    const preferredLang = acceptLanguage?.split(',')[0]?.split('-')[0] || 'en';
    
    // 如果 URL 中没有语言参数，添加语言前缀
    if (pathname === '/i18n-example') {
      console.log(`🌐 检测到语言偏好: ${preferredLang}`);
      return NextResponse.redirect(
        new URL(`/i18n-example/${preferredLang}`, request.url)
      );
    }
  }

  // ========================================
  // 4. A/B 测试 - 随机分配测试组
  // ========================================
  if (pathname.startsWith('/ab-test')) {
    const variant = request.cookies.get('ab-variant');
    
    if (!variant) {
      // 随机分配 A 或 B 组
      const randomVariant = Math.random() < 0.5 ? 'A' : 'B';
      console.log(`🧪 A/B 测试：分配到 ${randomVariant} 组`);
      
      const response = NextResponse.next();
      response.cookies.set('ab-variant', randomVariant, {
        maxAge: 60 * 60 * 24 * 30 // 30 天
      });
      
      return response;
    }
  }

  // ========================================
  // 5. 请求头修改 - 添加自定义请求头
  // ========================================
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set('x-pathname', pathname);
  requestHeaders.set('x-timestamp', new Date().toISOString());
  
  // ========================================
  // 6. 响应头修改 - 添加安全头
  // ========================================
  const response = NextResponse.next({
    request: {
      headers: requestHeaders,
    },
  });

  // 添加安全相关的响应头
  response.headers.set('x-frame-options', 'DENY');
  response.headers.set('x-content-type-options', 'nosniff');
  response.headers.set('x-xss-protection', '1; mode=block');
  
  // 添加自定义响应头（方便调试）
  response.headers.set('x-middleware-processed', 'true');

  // ========================================
  // 7. 重写路径 - URL 重写（用户看不到）
  // ========================================
  if (pathname === '/old-url') {
    console.log('🔄 URL 重写: /old-url -> /new-url');
    return NextResponse.rewrite(new URL('/new-url', request.url));
  }

  // ========================================
  // 8. Bot 检测和限流
  // ========================================
  const userAgent = request.headers.get('user-agent') || '';
  const isBot = /bot|crawler|spider/i.test(userAgent);
  
  if (isBot) {
    console.log('🤖 检测到 Bot:', userAgent);
    // 可以添加特殊处理，比如限流或返回简化版本
    response.headers.set('x-is-bot', 'true');
  }

  return response;
}

/**
 * Matcher 配置 - 指定哪些路由需要运行 Middleware
 * 
 * 注意：
 * 1. 默认情况下，middleware 会在所有路由上运行
 * 2. 使用 matcher 可以优化性能，只在需要的路由上运行
 * 3. 可以使用数组匹配多个路径
 * 4. 支持通配符和正则表达式
 */
export const config = {
  matcher: [
    /*
     * 匹配所有路径，除了：
     * - _next/static (静态文件)
     * - _next/image (图片优化文件)
     * - favicon.ico (网站图标)
     * - public 文件夹中的文件
     */
    '/((?!_next/static|_next/image|favicon.ico|.*\\.svg$|.*\\.png$).*)',
    
    // 也可以明确指定需要 middleware 的路径：
    // '/dashboard/:path*',
    // '/admin/:path*',
    // '/auth/:path*',
  ],
};

/**
 * 工具函数：从请求中获取用户信息
 * 实际项目中可能需要解析 JWT token
 */
export function getUserFromRequest(request: NextRequest) {
  const token = request.cookies.get('auth-token');
  
  if (!token) {
    return null;
  }

  // 在实际项目中，这里应该验证和解析 JWT token
  // 例如：const user = jwt.verify(token.value, process.env.JWT_SECRET);
  
  return {
    id: '1',
    name: '测试用户',
    email: 'user@example.com',
    role: request.cookies.get('user-role')?.value || 'user'
  };
}
