// ============================================
// 定价页面 - (marketing) 路由组
// ============================================

import Link from 'next/link';

export const metadata = {
  title: '定价方案',
  description: '选择适合您的定价方案',
};

export default function PricingPage() {
  const plans = [
    {
      name: '免费版',
      price: '¥0',
      period: '永久',
      features: [
        '基础功能',
        '5个项目',
        '社区支持',
        '基础文档'
      ],
      color: '#4caf50'
    },
    {
      name: '专业版',
      price: '¥99',
      period: '每月',
      features: [
        '所有基础功能',
        '无限项目',
        '优先支持',
        '高级功能',
        '团队协作'
      ],
      color: '#0070f3',
      recommended: true
    },
    {
      name: '企业版',
      price: '¥999',
      period: '每月',
      features: [
        '所有专业版功能',
        '定制开发',
        '专属客服',
        'SLA 保障',
        '私有部署',
        '技术培训'
      ],
      color: '#7928ca'
    }
  ];

  return (
    <div>
      <h1 style={{ textAlign: 'center' }}>定价方案</h1>
      <p style={{
        textAlign: 'center',
        color: '#666',
        fontSize: '18px',
        marginBottom: '40px'
      }}>
        选择最适合您的方案
      </p>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: '20px',
        marginBottom: '40px'
      }}>
        {plans.map((plan) => (
          <div
            key={plan.name}
            style={{
              padding: '30px',
              backgroundColor: '#fff',
              borderRadius: '8px',
              border: plan.recommended ? `3px solid ${plan.color}` : '1px solid #e0e0e0',
              position: 'relative',
              boxShadow: plan.recommended ? '0 4px 12px rgba(0,0,0,0.1)' : 'none'
            }}
          >
            {plan.recommended && (
              <div style={{
                position: 'absolute',
                top: '-12px',
                left: '50%',
                transform: 'translateX(-50%)',
                padding: '4px 12px',
                backgroundColor: plan.color,
                color: '#fff',
                fontSize: '12px',
                borderRadius: '12px',
                fontWeight: 'bold'
              }}>
                推荐
              </div>
            )}

            <h2 style={{
              margin: '0 0 10px 0',
              fontSize: '24px',
              textAlign: 'center'
            }}>
              {plan.name}
            </h2>

            <div style={{
              textAlign: 'center',
              marginBottom: '20px',
              padding: '20px 0',
              borderBottom: '1px solid #e0e0e0'
            }}>
              <div style={{
                fontSize: '36px',
                fontWeight: 'bold',
                color: plan.color
              }}>
                {plan.price}
              </div>
              <div style={{
                fontSize: '14px',
                color: '#666',
                marginTop: '5px'
              }}>
                {plan.period}
              </div>
            </div>

            <ul style={{
              listStyle: 'none',
              padding: 0,
              marginBottom: '20px'
            }}>
              {plan.features.map((feature, index) => (
                <li
                  key={index}
                  style={{
                    padding: '8px 0',
                    fontSize: '14px',
                    color: '#666'
                  }}
                >
                  ✓ {feature}
                </li>
              ))}
            </ul>

            <button
              style={{
                width: '100%',
                padding: '12px',
                backgroundColor: plan.color,
                color: '#fff',
                border: 'none',
                borderRadius: '5px',
                fontSize: '16px',
                fontWeight: 'bold',
                cursor: 'pointer'
              }}
            >
              选择方案
            </button>
          </div>
        ))}
      </div>

      <div style={{
        padding: '20px',
        backgroundColor: '#f9f9f9',
        borderRadius: '8px',
        textAlign: 'center'
      }}>
        <p style={{ margin: '0 0 15px 0', fontSize: '16px' }}>
          需要更多信息？
        </p>
        <Link
          href="/contact"
          style={{
            padding: '10px 20px',
            backgroundColor: '#0070f3',
            color: '#fff',
            textDecoration: 'none',
            borderRadius: '5px',
            display: 'inline-block'
          }}
        >
          联系销售团队
        </Link>
      </div>
    </div>
  );
}
