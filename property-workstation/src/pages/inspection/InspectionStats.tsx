import { useNavigate } from 'react-router-dom'
import { useData } from '../../store/DataContext'

export default function InspectionStats() {
  const { state, getInspectionStats } = useData()
  const navigate = useNavigate()
  const stats = getInspectionStats()

  const statusEntries = Object.entries(stats.byStatus)
  const priorityEntries = Object.entries(stats.byPriority)
  const maxStatusCount = Math.max(...statusEntries.map(([, v]) => v), 1)
  const maxPriorityCount = Math.max(...priorityEntries.map(([, v]) => v), 1)

  const statusColors: Record<string, string> = {
    '待确认': '#faad14',
    '待处理': '#fa8c16',
    '进行中': '#1677ff',
    '待验收': '#722ed1',
    '已完成': '#52c41a',
  }

  const priorityColors: Record<string, string> = {
    '高': '#ff4d4f',
    '中': '#faad14',
    '低': '#1677ff',
  }

  const completionRate = stats.total > 0
    ? Math.round(((stats.byStatus['已完成'] || 0) / stats.total) * 100)
    : 0

  return (
    <div>
      <div className="breadcrumb">
        <a onClick={() => navigate('/inspection')}>巡查计划</a>
        <span className="sep">/</span>
        <span>统计报表</span>
      </div>

      <div className="stat-cards">
        <div className="stat-card primary">
          <div className="stat-label">计划总数</div>
          <div className="stat-value">{stats.total}</div>
        </div>
        <div className="stat-card warning">
          <div className="stat-label">待执行</div>
          <div className="stat-value">{stats.pendingCount}</div>
        </div>
        <div className="stat-card success">
          <div className="stat-label">今日排期</div>
          <div className="stat-value">{stats.todayScheduled}</div>
        </div>
        <div className="stat-card danger">
          <div className="stat-label">今日完成</div>
          <div className="stat-value">{stats.todayCompleted}</div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
        <div className="card">
          <div className="card-header">
            <h3>状态分布</h3>
          </div>
          <div className="card-body">
            <div className="bar-chart">
              {statusEntries.map(([status, count]) => (
                <div key={status} className="bar-item">
                  <div className="bar-value">{count}</div>
                  <div
                    className="bar"
                    style={{
                      height: `${(count / maxStatusCount) * 100}%`,
                      background: statusColors[status] || '#999',
                    }}
                  />
                  <div className="bar-label">{status}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <h3>优先级分布</h3>
          </div>
          <div className="card-body">
            <div className="bar-chart">
              {priorityEntries.map(([priority, count]) => (
                <div key={priority} className="bar-item">
                  <div className="bar-value">{count}</div>
                  <div
                    className="bar"
                    style={{
                      height: `${(count / maxPriorityCount) * 100}%`,
                      background: priorityColors[priority] || '#999',
                    }}
                  />
                  <div className="bar-label">{priority}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <h3>完成率</h3>
        </div>
        <div className="card-body">
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 12 }}>
            <div style={{ fontSize: 36, fontWeight: 700, color: completionRate >= 80 ? 'var(--success)' : 'var(--warning)' }}>
              {completionRate}%
            </div>
            <div style={{ flex: 1 }}>
              <div className="progress-bar" style={{ height: 12 }}>
                <div
                  className="progress-fill"
                  style={{
                    width: `${completionRate}%`,
                    background: completionRate >= 80 ? 'var(--success)' : 'var(--warning)',
                  }}
                />
              </div>
            </div>
          </div>
          <div style={{ fontSize: 13, color: 'var(--text-secondary)' }}>
            已完成 {stats.byStatus['已完成'] || 0} / 总计 {stats.total} 项
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <h3>计划明细</h3>
          <button className="btn btn-sm" onClick={() => navigate('/inspection')}>返回列表</button>
        </div>
        <div className="card-body" style={{ padding: 0 }}>
          <table>
            <thead>
              <tr>
                <th>计划编号</th>
                <th>巡查内容</th>
                <th>优先级</th>
                <th>状态</th>
                <th>巡查人</th>
              </tr>
            </thead>
            <tbody>
              {state.inspections.map(i => (
                <tr key={i.id} onClick={() => navigate(`/inspection/${i.id}`)}>
                  <td style={{ fontFamily: 'monospace' }}>{i.id}</td>
                  <td>{i.title}</td>
                  <td><span className={`badge ${getPriorityBadge(i.priority)}`}>{i.priority}</span></td>
                  <td><span className={`badge ${getStatusBadge(i.status)}`}>{i.status}</span></td>
                  <td>{i.inspector}</td>
                </tr>
              ))}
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
