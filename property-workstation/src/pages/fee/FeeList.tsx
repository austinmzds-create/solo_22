import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useData } from '../../store/DataContext'
import type { FeeStatus } from '../../types'

const statusOptions: (FeeStatus | '')[] = ['', '待确认', '待处理', '催缴中', '待验收', '已缴清']

export default function FeeList() {
  const { state } = useData()
  const navigate = useNavigate()
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState<FeeStatus | ''>('')

  const filtered = state.fees.filter(f => {
    if (search && !f.title.includes(search) && !f.id.includes(search) && !f.owner.includes(search)) return false
    if (statusFilter && f.status !== statusFilter) return false
    return true
  })

  const totalAmount = filtered.reduce((sum, f) => sum + f.amount, 0)

  return (
    <div>
      <div className="toolbar">
        <input
          className="search-input"
          placeholder="搜索编号、项目、业主..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        <select value={statusFilter} onChange={e => setStatusFilter(e.target.value as FeeStatus | '')}>
          <option value="">全部状态</option>
          {statusOptions.slice(1).map(s => <option key={s} value={s}>{s}</option>)}
        </select>
        <div style={{ flex: 1 }} />
        <span style={{ fontSize: 14, color: 'var(--text-secondary)' }}>
          当前筛选合计：<span className="amount">¥{totalAmount.toLocaleString()}</span>
        </span>
        <button className="btn" onClick={() => navigate('/fee/stats')}>📊 统计报表</button>
        <button className="btn btn-primary" onClick={() => navigate('/fee/new')}>＋ 新建催缴</button>
      </div>

      <div className="card">
        <div className="card-body" style={{ padding: 0 }}>
          <table>
            <thead>
              <tr>
                <th>编号</th>
                <th>费用项目</th>
                <th>业主/对象</th>
                <th>房号/位置</th>
                <th>费用类型</th>
                <th>金额</th>
                <th>到期日</th>
                <th>催缴次数</th>
                <th>状态</th>
                <th>负责人</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr><td colSpan={10} className="empty-state">暂无数据</td></tr>
              ) : (
                filtered.map(f => (
                  <tr key={f.id} onClick={() => navigate(`/fee/${f.id}`)}>
                    <td style={{ fontFamily: 'monospace' }}>{f.id}</td>
                    <td>{f.title}</td>
                    <td>{f.owner}</td>
                    <td>{f.unit}</td>
                    <td>{f.feeType}</td>
                    <td className="amount">¥{f.amount.toLocaleString()}</td>
                    <td>{f.dueDate}</td>
                    <td>{f.reminderCount}</td>
                    <td><span className={`badge ${getStatusBadge(f.status)}`}>{f.status}</span></td>
                    <td>{f.assignee}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

function getStatusBadge(status: string): string {
  switch (status) {
    case '待确认': return 'badge-pending'
    case '待处理': return 'badge-pending'
    case '催缴中': return 'badge-processing'
    case '待验收': return 'badge-default'
    case '已缴清': return 'badge-done'
    default: return 'badge-default'
  }
}
