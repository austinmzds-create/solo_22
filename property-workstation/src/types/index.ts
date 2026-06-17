export type OrderStatus = '待确认' | '待处理' | '进行中' | '待验收' | '已完成'
export type RepairStatus = OrderStatus
export type InspectionStatus = OrderStatus
export type Priority = '高' | '中' | '低'
export type RepairPriority = Priority

export interface RepairOrder {
  id: string
  title: string
  location: string
  reporter: string
  reporterPhone: string
  description: string
  priority: Priority
  status: RepairStatus
  assignee: string
  createdAt: string
  updatedAt: string
  completedAt?: string
  remark?: string
}

export interface InspectionPlan {
  id: string
  title: string
  area: string
  inspector: string
  description: string
  priority: Priority
  status: InspectionStatus
  scheduledDate: string
  completedAt?: string
  findings?: string
  remark?: string
}

export type FeeType = '物业费' | '水费' | '电费' | '停车费' | '系统排查' | string
export type FeeStatus = '待确认' | '待处理' | '催缴中' | '待验收' | '已缴清'

export interface FeeCollection {
  id: string
  title: string
  owner: string
  unit: string
  amount: number
  feeType: FeeType
  status: FeeStatus
  dueDate: string
  reminderCount: number
  lastReminderDate?: string
  assignee: string
  paidAt?: string
  remark?: string
}

export type FeeRecord = FeeCollection

export interface AppState {
  repairs: RepairOrder[]
  inspections: InspectionPlan[]
  fees: FeeCollection[]
}

export type AppAction =
  | { type: 'ADD_REPAIR'; payload: RepairOrder }
  | { type: 'UPDATE_REPAIR'; payload: { id: string; updates: Partial<RepairOrder> } }
  | { type: 'ADD_INSPECTION'; payload: InspectionPlan }
  | { type: 'UPDATE_INSPECTION'; payload: { id: string; updates: Partial<InspectionPlan> } }
  | { type: 'ADD_FEE'; payload: FeeCollection }
  | { type: 'UPDATE_FEE'; payload: { id: string; updates: Partial<FeeCollection> } }
