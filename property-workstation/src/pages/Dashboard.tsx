import { useNavigate } from 'react-router-dom'
import { useData } from '../store/DataContext'

export default function Dashboard() {
  const { state, getRepairStats, getInspectionStats, getFeeStats } = useData()
  const navigate = useNavigate()

  const repairStats = getRepairStats()
  const inspectionStats = getInspectionStats()
  const feeStats = getFeeStats()

  const urgentRepairs = state.repairs.filter(r => r.priority === '高' && r.status !== '已完成')
  const todayInspections = state.inspections.filter(i => i.scheduledDate === '2026-06-17')
  const overdueFees = state.fees.filter(f => f.dueDate < '2026-06-17' && f.status !== '已缴清')

  return (
    <div>
      <div className="stat-cards">
        <div className="stat-card primary" onClick={() => navigate('/repair')}>
          <div className="stat-label">报修工单 · 进行中</div>
          <div className="stat-value">{repairStats.pendingCount}</div>
          <div className="stat-footer">今日新增 {repairStats.todayNew} · 今日完成 {repairStats.todayCompleted}</div>
        </div>
        <div className="stat-card success" onClick={() => navigate('/inspection')}>
          <div className="stat-label">巡查计划 · 今日排期</div>
          <div className="stat-value">{inspectionStats.todayScheduled}</div>
          <div className="stat-footer">待执行 {inspectionStats.pendingCount} · 今日完成 {inspectionStats.todayCompleted}</div>
        </div>
        <div className="stat-card warning" onClick={() => navigate('/fee')}>
          <div className="stat-label">费用催缴 · 逾期</div>
          <div className="stat-value">{feeStats.overdueCount}</div>
          <div className="stat-footer">应收总额 ¥{feeStats.totalAmount.toLocaleString()}</div>
        </div>
        <div className="stat-card danger" onClick={() => navigate('/repair')}>
          <div className="stat-label">紧急工单</div>
          <div className="stat-value">{urgentRepairs.length}</div>
          <div className="stat-footer">高优先级待处理</div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 24 }}>
        <div className="card">
          <div className="card-header">
            <h3>🚨 紧急报修工单</h3>
            <button className="btn btn-sm" onClick={() => navigate('/repair')}>查看全部</button>
          </div>
          <div className="card-body" style={{ padding: 0 }}>
            {urgentRepairs.length === 0 ? (
              <div className="empty-state">暂无紧急工单</div>
            ) : (
              <table>
                <thead>
                  <tr>
                    <th>工单编号</th>
                    <th>报修内容</th>
                    <th>位置</th>
                    <th>状态</th>
                  </tr>
                </thead>
                <tbody>
                  {urgentRepairs.slice(0, 5).map(r => (
                    <tr key={r.id} onClick={() => navigate(`/repair/${r.id}`)}>
                      <td>{r.id}</td>
                      <td>{r.title}</td>
                      <td>{r.location}</td>
                      <td><span className={`badge ${getStatusBadge(r.status)}`}>{r.status}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <h3>📅 今日巡查计划</h3>
            <button className="btn btn-sm" onClick={() => navigate('/inspection')}>查看全部</button>
          </div>
          <div className="card-body" style={{ padding: 0 }}>
            {todayInspections.length === 0 ? (
              <div className="empty-state">今日暂无巡查计划</div>
            ) : (
              <table>
                <thead>
                  <tr>
                    <th>计划编号</th>
                    <th>巡查内容</th>
                    <th>区域</th>
                    <th>状态</th>
                  </tr>
                </thead>
                <tbody>
                  {todayInspections.map(i => (
                    <tr key={i.id} onClick={() => navigate(`/inspection/${i.id}`)}>
                      <td>{i.id}</td>
                      <td>{i.title}</td>
                      <td>{i.area}</td>
                      <td><span className={`badge ${getStatusBadge(i.status)}`}>{i.status}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>

      {overdueFees.length > 0 && (
        <div className="card" style={{ marginBottom: 24 }}>
          <div className="card-header">
            <h3>⚠️ 逾期未缴费用</h3>
            <button className="btn btn-sm" onClick={() => navigate('/fee')}>查看全部</button>
          </div>
          <div className="card-body" style={{ padding: 0 }}>
            <table>
              <thead>
                <tr>
                  <th>编号</th>
                  <th>费用项目</th>
                  <th>业主/对象</th>
                  <th>金额</th>
                  <th>到期日</th>
                  <th>状态</th>
                </tr>
              </thead>
              <tbody>
                {overdueFees.slice(0, 5).map(f => (
                  <tr key={f.id} onClick={() => navigate(`/fee/${f.id}`)}>
                    <td>{f.id}</td>
                    <td>{f.title}</td>
                    <td>{f.owner}</td>
                    <td className="amount">¥{f.amount.toLocaleString()}</td>
                    <td>{f.dueDate}</td>
                    <td><span className="badge badge-danger">逾期</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <div className="card">
        <div className="card-header">
          <h3>⚡ 快捷入口</h3>
        </div>
        <div className="card-body">
          <div className="quick-links">
            <a className="quick-link" onClick={() => navigate('/repair/new')}>
              <div className="link-icon" style={{ background: '#e6f4ff', color: '#1677ff' }}>🔧</div>
              <div>
                <div className="link-text">新建报修工单</div>
                <div className="link-desc">快速登记报修信息</div>
              </div>
            </a>
            <a className="quick-link" onClick={() => navigate('/inspection/new')}>
              <div className="link-icon" style={{ background: '#f6ffed', color: '#52c41a' }}>🔍</div>
              <div>
                <div className="link-text">新建巡查计划</div>
                <div className="link-desc">安排巡查任务</div>
              </div>
            </a>
            <a className="quick-link" onClick={() => navigate('/fee/new')}>
              <div className="link-icon" style={{ background: '#fffbe6', color: '#faad14' }}>💰</div>
              <div>
                <div className="link-text">新建催缴记录</div>
                <div className="link-desc">登记催缴信息</div>
              </div>
            </a>
            <a className="quick-link" onClick={() => navigate('/repair/stats')}>
              <div className="link-icon" style={{ background: '#fff2f0', color: '#ff4d4f' }}>📊</div>
              <div>
                <div className="link-text">查看统计报表</div>
                <div className="link-desc">数据分析与报表</div>
              </div>
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

function getStatusBadge(status: string): string {
  switch (status) {
    case '待确认': return 'badge-pending'
    case '待处理': return 'badge-pending'
    case '进行中': return 'badge-processing'
    case '催缴中': return 'badge-processing'
    case '待验收': return 'badge-default'
    case '已完成': return 'badge-done'
    case '已缴清': return 'badge-done'
    default: return 'badge-default'
  }
}
