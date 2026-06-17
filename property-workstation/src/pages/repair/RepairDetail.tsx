import { useParams, useNavigate } from 'react-router-dom'
import { useData } from '../../store/DataContext'
import type { OrderStatus } from '../../types'

const STATUS_FLOW: OrderStatus[] = ['待确认', '待处理', '进行中', '待验收', '已完成']

export default function RepairDetail() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { state, updateRepairStatus } = useData()

  const repair = state.repairs.find(r => r.id === id)
  if (!repair) {
    return <div className="empty-state">工单不存在</div>
  }

  const currentIdx = STATUS_FLOW.indexOf(repair.status)
  const nextStatus = currentIdx < STATUS_FLOW.length - 1 ? STATUS_FLOW[currentIdx + 1] : null

  const handleStatusChange = (status: OrderStatus) => {
    updateRepairStatus(repair.id, status)
  }

  return (
    <div>
      <div className="breadcrumb">
        <a onClick={() => navigate('/repair')}>报修工单</a>
        <span className="sep">/</span>
        <span>{repair.id}</span>
      </div>

      <div className="card">
        <div className="card-header">
          <h3>{repair.title}</h3>
          <div style={{ display: 'flex', gap: 8 }}>
            <button className="btn btn-sm" onClick={() => navigate('/repair/stats')}>📊 查看统计</button>
            <button className="btn btn-sm" onClick={() => navigate('/repair')}>← 返回列表</button>
          </div>
        </div>
        <div className="card-body">
          <div className="status-flow">
            {STATUS_FLOW.map((s, idx) => (
              <span key={s}>
                <span className={`status-step ${idx < currentIdx ? 'completed' : ''} ${idx === currentIdx ? 'active' : ''}`}>
                  {s}
                </span>
                {idx < STATUS_FLOW.length - 1 && <span className="status-arrow">→</span>}
              </span>
            ))}
          </div>

          <div className="detail-grid" style={{ marginTop: 20 }}>
            <div className="detail-item">
              <div className="detail-label">工单编号</div>
              <div className="detail-value" style={{ fontFamily: 'monospace' }}>{repair.id}</div>
            </div>
            <div className="detail-item">
              <div className="detail-label">当前状态</div>
              <div className="detail-value">
                <span className={`badge ${getStatusBadge(repair.status)}`}>{repair.status}</span>
              </div>
            </div>
            <div className="detail-item">
              <div className="detail-label">优先级</div>
              <div className="detail-value">
                <span className={`badge ${getPriorityBadge(repair.priority)}`}>{repair.priority}</span>
              </div>
            </div>
            <div className="detail-item">
              <div className="detail-label">负责人</div>
              <div className="detail-value">{repair.assignee}</div>
            </div>
            <div className="detail-item">
              <div className="detail-label">报修位置</div>
              <div className="detail-value">{repair.location}</div>
            </div>
            <div className="detail-item">
              <div className="detail-label">报修人</div>
              <div className="detail-value">{repair.reporter}（{repair.reporterPhone}）</div>
            </div>
            <div className="detail-item">
              <div className="detail-label">创建时间</div>
              <div className="detail-value">{repair.createdAt}</div>
            </div>
            <div className="detail-item">
              <div className="detail-label">更新时间</div>
              <div className="detail-value">{repair.updatedAt}</div>
            </div>
            {repair.completedAt && (
              <div className="detail-item">
                <div className="detail-label">完成时间</div>
                <div className="detail-value">{repair.completedAt}</div>
              </div>
            )}
            <div className="detail-item full-width">
              <div className="detail-label">报修描述</div>
              <div className="detail-value">{repair.description}</div>
            </div>
            {repair.remark && (
              <div className="detail-item full-width">
                <div className="detail-label">备注</div>
                <div className="detail-value">{repair.remark}</div>
              </div>
            )}
          </div>

          {repair.status !== '已完成' && (
            <div style={{ marginTop: 24, display: 'flex', gap: 8 }}>
              {nextStatus && (
                <button className="btn btn-primary" onClick={() => handleStatusChange(nextStatus!)}>
                  推进到「{nextStatus}」
                </button>
              )}
              {repair.status !== '待确认' && (
                <button className="btn btn-success" onClick={() => handleStatusChange('已完成')}>
                  直接完成
                </button>
              )}
            </div>
          )}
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
