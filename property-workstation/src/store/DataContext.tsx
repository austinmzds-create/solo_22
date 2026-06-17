import React, { createContext, useContext, useReducer, type ReactNode } from 'react'
import type { AppState, AppAction, RepairOrder, InspectionPlan, FeeCollection, OrderStatus, FeeStatus } from '../types'
import { initialRepairs, initialInspections, initialFees } from '../data/mockData'

const initialState: AppState = {
  repairs: initialRepairs,
  inspections: initialInspections,
  fees: initialFees,
}

function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'ADD_REPAIR':
      return { ...state, repairs: [action.payload, ...state.repairs] }
    case 'UPDATE_REPAIR':
      return {
        ...state,
        repairs: state.repairs.map(r =>
          r.id === action.payload.id ? { ...r, ...action.payload.updates } : r
        ),
      }
    case 'ADD_INSPECTION':
      return { ...state, inspections: [action.payload, ...state.inspections] }
    case 'UPDATE_INSPECTION':
      return {
        ...state,
        inspections: state.inspections.map(i =>
          i.id === action.payload.id ? { ...i, ...action.payload.updates } : i
        ),
      }
    case 'ADD_FEE':
      return { ...state, fees: [action.payload, ...state.fees] }
    case 'UPDATE_FEE':
      return {
        ...state,
        fees: state.fees.map(f =>
          f.id === action.payload.id ? { ...f, ...action.payload.updates } : f
        ),
      }
    default:
      return state
  }
}

interface DataContextValue {
  state: AppState
  dispatch: React.Dispatch<AppAction>
  addRepair: (order: Omit<RepairOrder, 'id' | 'createdAt' | 'updatedAt'>) => void
  updateRepairStatus: (id: string, status: OrderStatus) => void
  addInspection: (plan: Omit<InspectionPlan, 'id'>) => void
  updateInspectionStatus: (id: string, status: OrderStatus) => void
  addFee: (fee: Omit<FeeCollection, 'id'>) => void
  updateFeeStatus: (id: string, status: FeeStatus) => void
  getRepairStats: () => {
    total: number
    byStatus: Record<string, number>
    byPriority: Record<string, number>
    todayNew: number
    todayCompleted: number
    pendingCount: number
  }
  getInspectionStats: () => {
    total: number
    byStatus: Record<string, number>
    byPriority: Record<string, number>
    todayScheduled: number
    todayCompleted: number
    pendingCount: number
  }
  getFeeStats: () => {
    total: number
    byStatus: Record<string, number>
    totalAmount: number
    paidAmount: number
    overdueCount: number
    todayNew: number
  }
}

const DataContext = createContext<DataContextValue | null>(null)

let repairCounter = initialRepairs.length
let inspectionCounter = initialInspections.length
let feeCounter = initialFees.length

export function DataProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, initialState)

  const now = () => {
    const d = new Date()
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')} ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`
  }

  const addRepair: DataContextValue['addRepair'] = (order) => {
    repairCounter++
    const newOrder: RepairOrder = {
      ...order,
      id: `RP-2026-${String(repairCounter).padStart(3, '0')}`,
      createdAt: now(),
      updatedAt: now(),
    }
    dispatch({ type: 'ADD_REPAIR', payload: newOrder })
  }

  const updateRepairStatus: DataContextValue['updateRepairStatus'] = (id, status) => {
    const updates: Partial<RepairOrder> = { status, updatedAt: now() }
    if (status === '已完成') updates.completedAt = now()
    dispatch({ type: 'UPDATE_REPAIR', payload: { id, updates } })
  }

  const addInspection: DataContextValue['addInspection'] = (plan) => {
    inspectionCounter++
    const newPlan: InspectionPlan = {
      ...plan,
      id: `IP-2026-${String(inspectionCounter).padStart(3, '0')}`,
    }
    dispatch({ type: 'ADD_INSPECTION', payload: newPlan })
  }

  const updateInspectionStatus: DataContextValue['updateInspectionStatus'] = (id, status) => {
    const updates: Partial<InspectionPlan> = { status }
    if (status === '已完成') updates.completedAt = now()
    dispatch({ type: 'UPDATE_INSPECTION', payload: { id, updates } })
  }

  const addFee: DataContextValue['addFee'] = (fee) => {
    feeCounter++
    const newFee: FeeCollection = {
      ...fee,
      id: `FC-2026-${String(feeCounter).padStart(3, '0')}`,
    }
    dispatch({ type: 'ADD_FEE', payload: newFee })
  }

  const updateFeeStatus: DataContextValue['updateFeeStatus'] = (id, status) => {
    const updates: Partial<FeeCollection> = { status }
    if (status === '已缴清') updates.paidAt = now()
    dispatch({ type: 'UPDATE_FEE', payload: { id, updates } })
  }

  const getRepairStats = () => {
    const repairs = state.repairs
    const todayStr = new Date().toISOString().slice(0, 10)
    const byStatus: Record<string, number> = {}
    const byPriority: Record<string, number> = {}
    let todayNew = 0
    let todayCompleted = 0
    repairs.forEach(r => {
      byStatus[r.status] = (byStatus[r.status] || 0) + 1
      byPriority[r.priority] = (byPriority[r.priority] || 0) + 1
      if (r.createdAt.startsWith(todayStr)) todayNew++
      if (r.completedAt?.startsWith(todayStr)) todayCompleted++
    })
    const pendingCount = (byStatus['待确认'] || 0) + (byStatus['待处理'] || 0) + (byStatus['进行中'] || 0)
    return { total: repairs.length, byStatus, byPriority, todayNew, todayCompleted, pendingCount }
  }

  const getInspectionStats = () => {
    const inspections = state.inspections
    const todayStr = new Date().toISOString().slice(0, 10)
    const byStatus: Record<string, number> = {}
    const byPriority: Record<string, number> = {}
    let todayScheduled = 0
    let todayCompleted = 0
    inspections.forEach(i => {
      byStatus[i.status] = (byStatus[i.status] || 0) + 1
      byPriority[i.priority] = (byPriority[i.priority] || 0) + 1
      if (i.scheduledDate === todayStr) todayScheduled++
      if (i.completedAt?.startsWith(todayStr)) todayCompleted++
    })
    const pendingCount = (byStatus['待确认'] || 0) + (byStatus['待处理'] || 0) + (byStatus['进行中'] || 0)
    return { total: inspections.length, byStatus, byPriority, todayScheduled, todayCompleted, pendingCount }
  }

  const getFeeStats = () => {
    const fees = state.fees
    const todayStr = new Date().toISOString().slice(0, 10)
    const byStatus: Record<string, number> = {}
    let totalAmount = 0
    let paidAmount = 0
    let overdueCount = 0
    let todayNew = 0
    fees.forEach(f => {
      byStatus[f.status] = (byStatus[f.status] || 0) + 1
      totalAmount += f.amount
      if (f.status === '已缴清') paidAmount += f.amount
      if (f.dueDate < todayStr && f.status !== '已缴清') overdueCount++
      if (f.lastReminderDate?.startsWith(todayStr)) todayNew++
    })
    return { total: fees.length, byStatus, totalAmount, paidAmount, overdueCount, todayNew }
  }

  return (
    <DataContext.Provider value={{
      state, dispatch,
      addRepair, updateRepairStatus,
      addInspection, updateInspectionStatus,
      addFee, updateFeeStatus,
      getRepairStats, getInspectionStats, getFeeStats,
    }}>
      {children}
    </DataContext.Provider>
  )
}

export function useData(): DataContextValue {
  const ctx = useContext(DataContext)
  if (!ctx) throw new Error('useData must be used within DataProvider')
  return ctx
}
