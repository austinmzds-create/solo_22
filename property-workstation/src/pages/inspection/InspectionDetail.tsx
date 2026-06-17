import { useParams, useNavigate } from 'react-router-dom'
import { useData } from '../../store/DataContext'
import type { OrderStatus } from '../../types'

const STATUS_FLOW: OrderStatus[] = ['待确认', '待处理', '进行中', '待验收', '已完成']

export default function InspectionDetail() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { state, updateInspectionStatus } = useData()

  const inspection = state.inspections.find(i => i.id === id)
  if (!inspection) {
    return <div className="empty-state">巡查计划不存在</div>
  }

  const currentIdx = STATUS_FLOW.indexOf(inspection.status)
  const nextStatus = currentIdx < STATUS_FLOW.length - 1 ? STATUS_FLOW[currentIdx + 1] : null

  const handleStatusChange = (status: OrderStatus) => {
    updateInspectionStatus(inspection.id, status)
  }

  return (
    <div>
      <div className="breadcrumb">
        <a onClick={() => navigate('/inspection')}>巡查计划</a>
        <span className="sep">/</span>
        <span>{inspection.id}</span>
      </div>

      <div className="card">
        <div className="card-header">
          <h3>{inspection.title}</h3>
          <div style={{ display: 'flex', gap: 8 }}>
            <button className="btn btn-sm" onClick={() => navigate('/inspection/stats')}>📊 查看统计</button>
            <button className="btn btn-sm" onClick={() => navigate('/inspection')}>← 返回列表</button>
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
              <div className="detail-label">计划编号</div>
              <div className="detail-value" style={{ fontFamily: 'monospace' }}>{inspection.id}</div>
            </div>
            <div className="detail-item">
              <div className="detail-label">当前状态</div>
              <div className="detail-value">
                <span className={`badge ${getStatusBadge(inspection.status)}`}>{inspection.status}</span>
              </div>
            </div>
            <div className="detail-item">
              <div className="detail-label">优先级</div>
              <div className="detail-value">
                <span className={`badge ${getPriorityBadge(inspection.priority)}`}>{inspection.priority}</span>
              </div>
            </div>
            <div className="detail-item">
              <div className="detail-label">巡查人</div>
              <div className="detail-value">{inspection.inspector}</div>
            </div>
            <div className="detail-item">
              <div className="detail-label">巡查区域</div>
              <div className="detail-value">{inspection.area}</div>
            </div>
            <div className="detail-item">
              <div className="detail-label">计划日期</div>
              <div className="detail-value">{inspection.scheduledDate}</div>
            </div>
            {inspection.completedAt && (
              <div className="detail-item">
                <div className="detail-label">完成时间</div>
                <div className="detail-value">{inspection.completedAt}</div>
              </div>
            )}
            <div className="detail-item full-width">
              <div className="detail-label">巡查描述</div>
              <div className="detail-value">{inspection.description}</div>
            </div>
            {inspection.findings && (
              <div className="detail-item full-width">
                <div className="detail-label">巡查发现</div>
                <div className="detail-value">{inspection.findings}</div>
              </div>
            )}
            {inspection.remark && (
              <div className="detail-item full-width">
                <div className="detail-label">备注</div>
                <div className="detail-value">{inspection.remark}</div>
              </div>
            )}
          </div>

          {inspection.status !== '已完成' && (
            <div style={{ marginTop: 24, display: 'flex', gap: 8 }}>
              {nextStatus && (
                <button className="btn btn-primary" onClick={() => handleStatusChange(nextStatus!)}>
                  推进到「{nextStatus}」
                </button>
              )}
              {inspection.status !== '待确认' && (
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
