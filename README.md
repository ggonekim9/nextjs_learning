# Next.js 学习项目

这是一个完整的 Next.js 14 学习项目，使用 App Router 和 TypeScript。

## 核心功能

### 1. **App Router 特性**
- ✅ 服务器组件 (Server Components)
- ✅ 客户端组件 (Client Components)
- ✅ 文件路由系统
- ✅ 嵌套布局 (Nested Layouts)
- ✅ 动态路由 (Dynamic Routes)
- ✅ 路由组 (Route Groups) - **(marketing) 示例**
- ✅ 并行路由 (Parallel Routes)

### 2. **数据获取**
- ✅ Server Components 数据获取
- ✅ API Routes
- ✅ **Server Actions** - **表单处理和数据变更**
- ✅ 流式渲染 (Streaming)
- ✅ Suspense 边界

### 3. **认证和安全**
- ✅ **Middleware** - **请求拦截、认证、权限控制**
- ✅ **Cookie 操作** - **服务器端和客户端**
- ✅ **Headers 读取** - **用户信息、语言检测**
- ✅ 登录/登出流程

### 4. **状态管理**
- ✅ MobX 集成
- ✅ 客户端状态管理
- ✅ Provider 模式

### 5. **其他核心功能**
- ✅ Metadata API (SEO)
- ✅ 图片优化
- ✅ 错误处理
- ✅ 加载状态
- ✅ 环境变量

## 快速开始

### 安装依赖
```bash
npm install
```

### 运行开发服务器
```bash
npm run dev
```

在浏览器中打开 [http://localhost:3000](http://localhost:3000)

### 构建生产版本
```bash
npm run build
npm start
```

## 项目结构

```
src/
├── app/                    # App Router 目录
│   ├── layout.tsx         # 根布局
│   ├── page.tsx           # 首页
│   ├── actions.ts         # ⭐ Server Actions
│   ├── middleware.ts      # ⭐ Middleware（在根目录）
│   ├── api/               # API 路由
│   ├── blog/              # 博客功能（动态路由示例）
│   ├── dashboard/         # 仪表盘（并行路由示例）
│   ├── server-actions/    # ⭐ Server Actions 示例页
│   ├── cookies-headers/   # ⭐ Cookie/Headers 操作示例
│   ├── auth/              # ⭐ 认证相关（登录/登出）
│   ├── admin/             # ⭐ 管理后台（需要权限）
│   └── (marketing)/       # ⭐ 路由组（about, pricing, contact）
├── components/            # 可复用组件
├── stores/               # MobX 状态管理
├── lib/                  # 工具函数
└── types/                # TypeScript 类型定义
```

## 学习路径

1. **从 `src/app/page.tsx` 开始** - 了解基本的服务器组件
2. **查看 `src/app/layout.tsx`** - 理解布局和元数据
3. **探索 `src/app/blog`** - 学习动态路由
4. **查看 `src/app/api`** - 了解 API Routes
5. **研究 `src/stores`** - 学习 MobX 状态管理
6. **探索 `src/app/dashboard`** - 了解并行路由
7. **⭐ 学习 `src/app/server-actions`** - 掌握 Server Actions（现代表单处理）
8. **⭐ 查看 `src/middleware.ts`** - 理解 Middleware（认证/权限）
9. **⭐ 探索 `src/app/(marketing)`** - 了解路由组
10. **⭐ 研究 `src/app/cookies-headers`** - 掌握 Cookie/Headers 操作

## 重要概念

- **服务器组件**：默认所有组件都是服务器组件，在服务器端渲染
- **客户端组件**：使用 `'use client'` 标记，可以使用 hooks 和浏览器 API
- **Server Actions**：直接在组件中定义的服务器端函数，使用 `'use server'`
- **Middleware**：在请求到达页面前执行，用于认证、重定向等
- **路由组**：使用 `(folder)` 组织路由但不影响 URL
- **Cookies/Headers**：在服务器组件中读取请求信息
