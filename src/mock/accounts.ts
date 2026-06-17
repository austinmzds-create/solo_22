export type UserRole = 'admin' | 'operator' | 'auditor'

export interface MockUser {
  username: string
  password: string
  name: string
  role: UserRole
  roleLabel: string
}

export const mockUsers: MockUser[] = [
  {
    username: 'admin',
    password: 'admin123',
    name: '物业经理',
    role: 'admin',
    roleLabel: '管理员'
  },
  {
    username: 'operator',
    password: 'operator123',
    name: '客服管家',
    role: 'operator',
    roleLabel: '管家'
  },
  {
    username: 'auditor',
    password: 'auditor123',
    name: '品质督导',
    role: 'auditor',
    roleLabel: '督导'
  }
]
