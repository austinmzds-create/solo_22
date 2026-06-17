import { useParams, useNavigate } from 'react-router-dom'
import { useData } from '../../store/DataContext'
import type { FeeStatus } from '../../types'

const STATUS_FLOW: FeeStatus[] = ['待确认', '待处理', '催缴中', '待验收', '已缴清']

export default function FeeDetail() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { state, updateFeeStatus } = useData()

  const fee = state.fees.find(f => f.id === id)
  if (!fee) {
    return <div className="empty-state">催缴记录不存在</div>
  }

  const currentIdx = STATUS_FLOW.indexOf(fee.status)
  const nextStatus = currentIdx < STATUS_FLOW.length - 1 ? STATUS_FLOW[currentIdx + 1] : null

  const handleStatusChange = (status: FeeStatus) => {
    updateFeeStatus(fee.id, status)
  }

  const isOverdue = fee.dueDate < new Date().toISOString().slice(0, 10) && fee.status !== '已缴清'

  return (
    <div>
      <div className="breadcrumb">
        <a onClick={() => navigate('/fee')}>费用催缴</a>
        <span className="sep">/</span>
        <span>{fee.id}</span>
      </div>

      <div className="card">
        <div className="card-header">
          <h3>{fee.title}</h3>
          <div style={{ display: 'flex', gap: 8 }}>
            <button className="btn btn-sm" onClick={() => navigate('/fee/stats')}>📊 查看统计</button>
            <button className="btn btn-sm" onClick={() => navigate('/fee')}>← 返回列表</button>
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

          {isOverdue && (
            <div style={{
              marginTop: 16,
              padding: '10px 16px',
              background: 'var(--danger-light)',
              borderRadius: 6,
              color: 'var(--danger)',
              fontSize: 14,
            }}>
              ⚠️ 该笔费用已逾期，到期日：{fee.dueDate}
            </div>
          )}

          <div className="detail-grid" style={{ marginTop: 20 }}>
            <div className="detail-item">
              <div className="detail-label">记录编号</div>
              <div className="detail-value" style={{ fontFamily: 'monospace' }}>{fee.id}</div>
            </div>
            <div className="detail-item">
              <div className="detail-label">当前状态</div>
              <div className="detail-value">
                <span className={`badge ${getStatusBadge(fee.status)}`}>{fee.status}</span>
              </div>
            </div>
            <div className="detail-item">
              <div className="detail-label">业主/对象</div>
              <div className="detail-value">{fee.owner}</div>
            </div>
            <div className="detail-item">
              <div className="detail-label">房号/位置</div>
              <div className="detail-value">{fee.unit}</div>
            </div>
            <div className="detail-item">
              <div className="detail-label">费用类型</div>
              <div className="detail-value">{fee.feeType}</div>
            </div>
            <div className="detail-item">
              <div className="detail-label">费用金额</div>
              <div className="detail-value amount">¥{fee.amount.toLocaleString()}</div>
            </div>
            <div className="detail-item">
              <div className="detail-label">到期日</div>
              <div className="detail-value">{fee.dueDate}</div>
            </div>
            <div className="detail-item">
              <div className="detail-label">催缴次数</div>
              <div className="detail-value">{fee.reminderCount} 次</div>
            </div>
            <div className="detail-item">
              <div className="detail-label">负责人</div>
              <div className="detail-value">{fee.assignee}</div>
            </div>
            <div className="detail-item">
              <div className="detail-label">最近催缴日期</div>
              <div className="detail-value">{fee.lastReminderDate || '-'}</div>
            </div>
            {fee.paidAt && (
              <div className="detail-item">
                <div className="detail-label">缴清时间</div>
                <div className="detail-value">{fee.paidAt}</div>
              </div>
            )}
            {fee.remark && (
              <div className="detail-item full-width">
                <div className="detail-label">备注</div>
                <div className="detail-value">{fee.remark}</div>
              </div>
            )}
          </div>

          {fee.status !== '已缴清' && (
            <div style={{ marginTop: 24, display: 'flex', gap: 8 }}>
              {nextStatus && (
                <button className="btn btn-primary" onClick={() => handleStatusChange(nextStatus!)}>
                  推进到「{nextStatus}」
                </button>
              )}
              {fee.status !== '待确认' && fee.amount > 0 && (
                <button className="btn btn-success" onClick={() => handleStatusChange('已缴清')}>
                  确认缴清
                </button>
              )}
            </div>
          )}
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
