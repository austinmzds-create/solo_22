import { useNavigate } from 'react-router-dom'
import { useData } from '../../store/DataContext'

export default function FeeStats() {
  const { state, getFeeStats } = useData()
  const navigate = useNavigate()
  const stats = getFeeStats()

  const statusEntries = Object.entries(stats.byStatus)
  const maxStatusCount = Math.max(...statusEntries.map(([, v]) => v), 1)

  const statusColors: Record<string, string> = {
    '待确认': '#faad14',
    '待处理': '#fa8c16',
    '催缴中': '#1677ff',
    '待验收': '#722ed1',
    '已缴清': '#52c41a',
  }

  const collectionRate = stats.totalAmount > 0
    ? Math.round((stats.paidAmount / stats.totalAmount) * 100)
    : 0

  const feeTypeMap: Record<string, { count: number; amount: number }> = {}
  state.fees.forEach(f => {
    if (!feeTypeMap[f.feeType]) feeTypeMap[f.feeType] = { count: 0, amount: 0 }
    feeTypeMap[f.feeType].count++
    feeTypeMap[f.feeType].amount += f.amount
  })
  const feeTypeEntries = Object.entries(feeTypeMap).sort((a, b) => b[1].amount - a[1].amount)
  const maxTypeAmount = Math.max(...feeTypeEntries.map(([, v]) => v.amount), 1)

  return (
    <div>
      <div className="breadcrumb">
        <a onClick={() => navigate('/fee')}>费用催缴</a>
        <span className="sep">/</span>
        <span>统计报表</span>
      </div>

      <div className="stat-cards">
        <div className="stat-card primary">
          <div className="stat-label">催缴总数</div>
          <div className="stat-value">{stats.total}</div>
        </div>
        <div className="stat-card warning">
          <div className="stat-label">逾期数</div>
          <div className="stat-value">{stats.overdueCount}</div>
        </div>
        <div className="stat-card danger">
          <div className="stat-label">应收总额</div>
          <div className="stat-value" style={{ fontSize: 22 }}>¥{stats.totalAmount.toLocaleString()}</div>
        </div>
        <div className="stat-card success">
          <div className="stat-label">已收金额</div>
          <div className="stat-value" style={{ fontSize: 22 }}>¥{stats.paidAmount.toLocaleString()}</div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
        <div className="card">
          <div className="card-header">
            <h3>催缴状态分布</h3>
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
            <h3>费用类型金额分布</h3>
          </div>
          <div className="card-body">
            <div className="bar-chart">
              {feeTypeEntries.map(([type, data]) => (
                <div key={type} className="bar-item">
                  <div className="bar-value">¥{(data.amount / 1000).toFixed(0)}k</div>
                  <div
                    className="bar"
                    style={{
                      height: `${(data.amount / maxTypeAmount) * 100}%`,
                      background: '#1677ff',
                    }}
                  />
                  <div className="bar-label">{type}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="card" style={{ marginBottom: 16 }}>
        <div className="card-header">
          <h3>收缴率</h3>
        </div>
        <div className="card-body">
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 12 }}>
            <div style={{ fontSize: 36, fontWeight: 700, color: collectionRate >= 80 ? 'var(--success)' : 'var(--warning)' }}>
              {collectionRate}%
            </div>
            <div style={{ flex: 1 }}>
              <div className="progress-bar" style={{ height: 12 }}>
                <div
                  className="progress-fill"
                  style={{
                    width: `${collectionRate}%`,
                    background: collectionRate >= 80 ? 'var(--success)' : 'var(--warning)',
                  }}
                />
              </div>
            </div>
          </div>
          <div style={{ fontSize: 13, color: 'var(--text-secondary)' }}>
            已收 ¥{stats.paidAmount.toLocaleString()} / 应收 ¥{stats.totalAmount.toLocaleString()}
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <h3>催缴明细</h3>
          <button className="btn btn-sm" onClick={() => navigate('/fee')}>返回列表</button>
        </div>
        <div className="card-body" style={{ padding: 0 }}>
          <table>
            <thead>
              <tr>
                <th>编号</th>
                <th>费用项目</th>
                <th>业主</th>
                <th>金额</th>
                <th>状态</th>
                <th>负责人</th>
              </tr>
            </thead>
            <tbody>
              {state.fees.map(f => (
                <tr key={f.id} onClick={() => navigate(`/fee/${f.id}`)}>
                  <td style={{ fontFamily: 'monospace' }}>{f.id}</td>
                  <td>{f.title}</td>
                  <td>{f.owner}</td>
                  <td className="amount">¥{f.amount.toLocaleString()}</td>
                  <td><span className={`badge ${getStatusBadge(f.status)}`}>{f.status}</span></td>
                  <td>{f.assignee}</td>
                </tr>
              ))}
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
