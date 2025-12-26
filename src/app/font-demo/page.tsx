// ============================================
// Font Optimization - 字体优化演示
// ============================================

import { Inter, Roboto_Mono, Noto_Sans_SC } from 'next/font/google';
import localFont from 'next/font/local';

/**
 * Google Fonts 优化
 * 
 * Next.js 会：
 * 1. 在构建时下载字体文件
 * 2. 将字体文件托管在你的域名下
 * 3. 自动生成字体声明
 * 4. 避免布局偏移（CLS）
 * 5. 零网络请求（不访问 Google Fonts CDN）
 */

// Inter 字体（可变字重）
const inter = Inter({
  subsets: ['latin'],
  display: 'swap', // 字体显示策略
  variable: '--font-inter', // CSS 变量
  weight: ['400', '700'], // 选择需要的字重
});

// Roboto Mono 字体（等宽字体，适合代码）
const robotoMono = Roboto_Mono({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-roboto-mono',
});

// 中文字体（Noto Sans SC）
const notoSansSC = Noto_Sans_SC({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-noto-sans-sc',
  weight: ['400', '700'],
});

/**
 * 本地字体优化
 * 
 * 如果你有自定义字体文件，可以使用 localFont
 */
const customFont = localFont({
  src: [
    {
      path: '../../public/fonts/custom-regular.woff2', // 示例路径
      weight: '400',
      style: 'normal',
    },
    // 可以添加多个字重和样式
  ],
  variable: '--font-custom',
  display: 'swap',
  // fallback: ['system-ui', 'arial'], // 回退字体
});

/**
 * Metadata
 */
export const metadata = {
  title: '字体优化演示',
  description: 'Next.js Font Optimization 最佳实践',
};

/**
 * FontDemoPage - 字体优化演示页面
 */
export default function FontDemoPage() {
  return (
    <div>
      <h1>🔤 Next.js 字体优化</h1>

      <div style={{
        padding: '20px',
        backgroundColor: '#e3f2fd',
        borderRadius: '8px',
        marginBottom: '30px'
      }}>
        <p style={{ margin: 0 }}>
          <strong>💡 核心优势：</strong>
          Next.js 自动优化字体加载，避免布局偏移（CLS），
          提升性能和用户体验，并且无需向 Google 服务器发送请求。
        </p>
      </div>

      {/* Inter 字体示例 */}
      <section style={{ marginBottom: '40px' }}>
        <h2>1. Inter 字体（Google Fonts）</h2>
        
        <div style={{
          padding: '30px',
          backgroundColor: '#fff',
          borderRadius: '8px',
          border: '1px solid #e0e0e0'
        }}>
          <div className={inter.className}>
            <h3 style={{ marginTop: 0, fontSize: '32px' }}>
              The Quick Brown Fox Jumps Over The Lazy Dog
            </h3>
            <p style={{ fontSize: '18px', lineHeight: '1.6' }}>
              Inter is a carefully crafted typeface designed for computer screens.
              这是一个专为屏幕显示优化的字体。
            </p>
            <p style={{ fontSize: '16px', color: '#666' }}>
              Regular Weight • 400
            </p>
          </div>

          <div className={inter.className} style={{ fontWeight: 700, marginTop: '20px' }}>
            <p style={{ fontSize: '18px', marginBottom: '5px' }}>
              Bold Text Example - Inter 粗体示例
            </p>
            <p style={{ fontSize: '16px', color: '#666', margin: 0 }}>
              Bold Weight • 700
            </p>
          </div>
        </div>
      </section>

      {/* Roboto Mono 字体示例 */}
      <section style={{ marginBottom: '40px' }}>
        <h2>2. Roboto Mono 字体（等宽字体）</h2>
        
        <div style={{
          padding: '30px',
          backgroundColor: '#fff',
          borderRadius: '8px',
          border: '1px solid #e0e0e0'
        }}>
          <div className={robotoMono.className}>
            <pre style={{
              padding: '20px',
              backgroundColor: '#f5f5f5',
              borderRadius: '4px',
              overflow: 'auto',
              fontSize: '14px',
              lineHeight: '1.5'
            }}>
{`// TypeScript 代码示例
function fibonacci(n: number): number {
  if (n <= 1) return n;
  return fibonacci(n - 1) + fibonacci(n - 2);
}

const result = fibonacci(10);
console.log('Result:', result);`}
            </pre>
            <p style={{ 
              fontSize: '14px', 
              color: '#666',
              marginTop: '15px',
              marginBottom: 0 
            }}>
              💻 等宽字体适合显示代码、表格等需要对齐的内容
            </p>
          </div>
        </div>
      </section>

      {/* Noto Sans SC 中文字体 */}
      <section style={{ marginBottom: '40px' }}>
        <h2>3. Noto Sans SC 字体（中文优化）</h2>
        
        <div style={{
          padding: '30px',
          backgroundColor: '#fff',
          borderRadius: '8px',
          border: '1px solid #e0e0e0'
        }}>
          <div className={notoSansSC.className}>
            <h3 style={{ fontSize: '28px', marginTop: 0 }}>
              春江潮水连海平，海上明月共潮生
            </h3>
            <p style={{ fontSize: '18px', lineHeight: '1.8' }}>
              Noto Sans SC 是专为简体中文优化的字体，
              具有优秀的可读性和现代感，适合各类中文内容展示。
            </p>
          </div>

          <div className={notoSansSC.className} style={{ fontWeight: 700, marginTop: '20px' }}>
            <p style={{ fontSize: '20px', marginBottom: 0 }}>
              粗体中文示例 - 清晰易读
            </p>
          </div>
        </div>
      </section>

      {/* CSS 变量用法 */}
      <section style={{ marginBottom: '40px' }}>
        <h2>4. 使用 CSS 变量</h2>
        
        <div style={{
          padding: '30px',
          backgroundColor: '#fff',
          borderRadius: '8px',
          border: '1px solid #e0e0e0'
        }}>
          <p style={{ marginTop: 0, marginBottom: '20px' }}>
            你可以在 CSS 中使用这些字体变量：
          </p>

          <pre style={{
            padding: '15px',
            backgroundColor: '#f5f5f5',
            borderRadius: '4px',
            fontSize: '14px',
            lineHeight: '1.6',
            overflow: 'auto'
          }}>
{`/* 在 global.css 中定义 */
:root {
  --font-inter: ${inter.style.fontFamily};
  --font-roboto-mono: ${robotoMono.style.fontFamily};
  --font-noto-sans-sc: ${notoSansSC.style.fontFamily};
}

/* 使用变量 */
body {
  font-family: var(--font-inter);
}

code {
  font-family: var(--font-roboto-mono);
}

.chinese-content {
  font-family: var(--font-noto-sans-sc);
}`}
          </pre>
        </div>
      </section>

      {/* 性能对比 */}
      <section style={{ marginBottom: '40px' }}>
        <h2>5. 性能优化对比</h2>
        
        <div style={{
          padding: '30px',
          backgroundColor: '#fff',
          borderRadius: '8px',
          border: '1px solid #e0e0e0'
        }}>
          <table style={{
            width: '100%',
            borderCollapse: 'collapse',
            fontSize: '14px'
          }}>
            <thead>
              <tr style={{ backgroundColor: '#f5f5f5' }}>
                <th style={{ padding: '12px', textAlign: 'left', border: '1px solid #e0e0e0' }}>
                  方式
                </th>
                <th style={{ padding: '12px', textAlign: 'left', border: '1px solid #e0e0e0' }}>
                  传统方式
                </th>
                <th style={{ padding: '12px', textAlign: 'left', border: '1px solid #e0e0e0' }}>
                  Next.js 优化
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={{ padding: '12px', border: '1px solid #e0e0e0' }}>
                  <strong>字体来源</strong>
                </td>
                <td style={{ padding: '12px', border: '1px solid #e0e0e0' }}>
                  Google Fonts CDN
                </td>
                <td style={{ padding: '12px', border: '1px solid #e0e0e0' }}>
                  ✅ 自托管（构建时下载）
                </td>
              </tr>
              <tr>
                <td style={{ padding: '12px', border: '1px solid #e0e0e0' }}>
                  <strong>网络请求</strong>
                </td>
                <td style={{ padding: '12px', border: '1px solid #e0e0e0' }}>
                  需要额外的 DNS 查询和请求
                </td>
                <td style={{ padding: '12px', border: '1px solid #e0e0e0' }}>
                  ✅ 零额外请求
                </td>
              </tr>
              <tr>
                <td style={{ padding: '12px', border: '1px solid #e0e0e0' }}>
                  <strong>隐私</strong>
                </td>
                <td style={{ padding: '12px', border: '1px solid #e0e0e0' }}>
                  发送用户数据到 Google
                </td>
                <td style={{ padding: '12px', border: '1px solid #e0e0e0' }}>
                  ✅ 不发送数据
                </td>
              </tr>
              <tr>
                <td style={{ padding: '12px', border: '1px solid #e0e0e0' }}>
                  <strong>布局偏移（CLS）</strong>
                </td>
                <td style={{ padding: '12px', border: '1px solid #e0e0e0' }}>
                  可能发生布局偏移
                </td>
                <td style={{ padding: '12px', border: '1px solid #e0e0e0' }}>
                  ✅ 自动避免（size-adjust）
                </td>
              </tr>
              <tr>
                <td style={{ padding: '12px', border: '1px solid #e0e0e0' }}>
                  <strong>预加载</strong>
                </td>
                <td style={{ padding: '12px', border: '1px solid #e0e0e0' }}>
                  需要手动配置
                </td>
                <td style={{ padding: '12px', border: '1px solid #e0e0e0' }}>
                  ✅ 自动预加载
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* 最佳实践 */}
      <section style={{ marginBottom: '40px' }}>
        <div style={{
          padding: '20px',
          backgroundColor: '#fff3cd',
          borderRadius: '8px',
          border: '1px solid #ffc107'
        }}>
          <h3 style={{ marginTop: 0 }}>💡 字体优化最佳实践</h3>
          <ul style={{ lineHeight: '1.8', marginBottom: 0 }}>
            <li>
              <strong>选择合适的字重：</strong>
              只引入需要的字重，减少文件大小
            </li>
            <li>
              <strong>使用 subsets：</strong>
              只包含需要的字符集（如 latin、latin-ext）
            </li>
            <li>
              <strong>display 策略：</strong>
              使用 'swap' 确保文本快速显示
            </li>
            <li>
              <strong>变量字体：</strong>
              如果需要多个字重，考虑使用可变字体
            </li>
            <li>
              <strong>预加载：</strong>
              Next.js 自动为首屏字体添加 preload
            </li>
            <li>
              <strong>回退字体：</strong>
              设置合适的 fallback 字体栈
            </li>
            <li>
              <strong>中文字体：</strong>
              考虑使用 CDN 或字体子集化（文件较大）
            </li>
          </ul>
        </div>
      </section>

      {/* 代码示例 */}
      <section>
        <h2>📝 使用示例</h2>
        
        <div style={{
          padding: '20px',
          backgroundColor: '#f9f9f9',
          borderRadius: '8px'
        }}>
          <pre style={{
            padding: '15px',
            backgroundColor: '#fff',
            borderRadius: '4px',
            fontSize: '13px',
            lineHeight: '1.6',
            overflow: 'auto'
          }}>
{`// app/layout.tsx
import { Inter } from 'next/font/google';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

export default function RootLayout({ children }) {
  return (
    <html lang="zh-CN" className={inter.variable}>
      <body className={inter.className}>
        {children}
      </body>
    </html>
  );
}

// 在组件中使用
<div className={inter.className}>
  使用 Inter 字体的内容
</div>

// 或者使用 CSS 变量
<div style={{ fontFamily: 'var(--font-inter)' }}>
  使用 CSS 变量的内容
</div>`}
          </pre>
        </div>
      </section>
    </div>
  );
}
