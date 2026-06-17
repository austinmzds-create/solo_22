import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useData } from '../../store/DataContext'
import type { Priority, OrderStatus } from '../../types'

export default function RepairNew() {
  const navigate = useNavigate()
  const { addRepair } = useData()
  const [form, setForm] = useState({
    title: '',
    location: '',
    reporter: '',
    reporterPhone: '',
    description: '',
    priority: '中' as Priority,
    status: '待确认' as OrderStatus,
    assignee: '',
    remark: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.title || !form.location || !form.reporter) return
    addRepair(form)
    navigate('/repair')
  }

  const update = (field: string, value: string) => {
    setForm(prev => ({ ...prev, [field]: value }))
  }

  return (
    <div>
      <div className="breadcrumb">
        <a onClick={() => navigate('/repair')}>报修工单</a>
        <span className="sep">/</span>
        <span>新建工单</span>
      </div>

      <div className="card">
        <div className="card-header">
          <h3>新建报修工单</h3>
        </div>
        <div className="card-body">
          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label>报修内容 *</label>
                <input value={form.title} onChange={e => update('title', e.target.value)} placeholder="请输入报修内容" required />
              </div>
              <div className="form-group">
                <label>报修位置 *</label>
                <input value={form.location} onChange={e => update('location', e.target.value)} placeholder="如：3号楼1单元电梯厅" required />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>报修人 *</label>
                <input value={form.reporter} onChange={e => update('reporter', e.target.value)} placeholder="请输入报修人姓名" required />
              </div>
              <div className="form-group">
                <label>联系电话</label>
                <input value={form.reporterPhone} onChange={e => update('reporterPhone', e.target.value)} placeholder="请输入联系电话" />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>优先级</label>
                <select value={form.priority} onChange={e => update('priority', e.target.value)}>
                  <option value="高">高</option>
                  <option value="中">中</option>
                  <option value="低">低</option>
                </select>
              </div>
              <div className="form-group">
                <label>负责人</label>
                <input value={form.assignee} onChange={e => update('assignee', e.target.value)} placeholder="请输入负责人" />
              </div>
            </div>
            <div className="form-group">
              <label>报修描述</label>
              <textarea value={form.description} onChange={e => update('description', e.target.value)} placeholder="请详细描述报修问题..." />
            </div>
            <div className="form-group">
              <label>备注</label>
              <textarea value={form.remark} onChange={e => update('remark', e.target.value)} placeholder="备注信息（选填）" />
            </div>
            <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
              <button type="submit" className="btn btn-primary">提交工单</button>
              <button type="button" className="btn" onClick={() => navigate('/repair')}>取消</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
