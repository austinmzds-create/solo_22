import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useData } from '../../store/DataContext'
import type { OrderStatus, Priority } from '../../types'

const statusOptions: (OrderStatus | '')[] = ['', '待确认', '待处理', '进行中', '待验收', '已完成']
const priorityOptions: (Priority | '')[] = ['', '高', '中', '低']

export default function RepairList() {
  const { state } = useData()
  const navigate = useNavigate()
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState<OrderStatus | ''>('')
  const [priorityFilter, setPriorityFilter] = useState<Priority | ''>('')

  const filtered = state.repairs.filter(r => {
    if (search && !r.title.includes(search) && !r.id.includes(search) && !r.location.includes(search)) return false
    if (statusFilter && r.status !== statusFilter) return false
    if (priorityFilter && r.priority !== priorityFilter) return false
    return true
  })

  return (
    <div>
      <div className="toolbar">
        <input
          className="search-input"
          placeholder="搜索工单编号、内容、位置..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        <select value={statusFilter} onChange={e => setStatusFilter(e.target.value as OrderStatus | '')}>
          <option value="">全部状态</option>
          {statusOptions.slice(1).map(s => <option key={s} value={s}>{s}</option>)}
        </select>
        <select value={priorityFilter} onChange={e => setPriorityFilter(e.target.value as Priority | '')}>
          <option value="">全部优先级</option>
          {priorityOptions.slice(1).map(p => <option key={p} value={p}>{p}</option>)}
        </select>
        <div style={{ flex: 1 }} />
        <button className="btn" onClick={() => navigate('/repair/stats')}>📊 统计报表</button>
        <button className="btn btn-primary" onClick={() => navigate('/repair/new')}>＋ 新建工单</button>
      </div>

      <div className="card">
        <div className="card-body" style={{ padding: 0 }}>
          <table>
            <thead>
              <tr>
                <th>工单编号</th>
                <th>报修内容</th>
                <th>位置</th>
                <th>报修人</th>
                <th>优先级</th>
                <th>状态</th>
                <th>负责人</th>
                <th>创建时间</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr><td colSpan={8} className="empty-state">暂无数据</td></tr>
              ) : (
                filtered.map(r => (
                  <tr key={r.id} onClick={() => navigate(`/repair/${r.id}`)}>
                    <td style={{ fontFamily: 'monospace' }}>{r.id}</td>
                    <td>{r.title}</td>
                    <td>{r.location}</td>
                    <td>{r.reporter}</td>
                    <td><span className={`badge ${getPriorityBadge(r.priority)}`}>{r.priority}</span></td>
                    <td><span className={`badge ${getStatusBadge(r.status)}`}>{r.status}</span></td>
                    <td>{r.assignee}</td>
                    <td style={{ whiteSpace: 'nowrap' }}>{r.createdAt}</td>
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

function getPriorityBadge(priority: string): string {
  switch (priority) {
    case '高': return 'badge-danger'
    case '中': return 'badge-pending'
    case '低': return 'badge-default'
    default: return 'badge-default'
  }
}

function getStatusBadge(status: string): string {
  switch (status) {
    case '待确认': return 'badge-pending'
    case '待处理': return 'badge-pending'
    case '进行中': return 'badge-processing'
    case '待验收': return 'badge-default'
    case '已完成': return 'badge-done'
    default: return 'badge-default'
  }
}
