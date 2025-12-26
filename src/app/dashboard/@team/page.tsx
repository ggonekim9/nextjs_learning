// ============================================
// 并行路由 - Team 插槽
// ============================================

import { mockUsers } from '@/lib/data';

/**
 * Team Slot - 并行路由
 */
export default function TeamSlot() {
  return (
    <div>
      <p>这是 Team 并行路由插槽</p>
      <div style={{
        marginTop: '15px',
        display: 'flex',
        flexDirection: 'column',
        gap: '10px'
      }}>
        {mockUsers.slice(0, 3).map((user) => (
          <div
            key={user.id}
            style={{
              padding: '10px',
              backgroundColor: '#fff',
              borderRadius: '4px',
              display: 'flex',
              alignItems: 'center',
              gap: '10px'
            }}
          >
            <div
              style={{
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                backgroundColor: '#e0e0e0',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '18px'
              }}
            >
              {user.name.charAt(0)}
            </div>
            <div>
              <div style={{ fontSize: '14px', fontWeight: 'bold' }}>
                {user.name}
              </div>
              <div style={{ fontSize: '12px', color: '#666' }}>
                {user.email}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
