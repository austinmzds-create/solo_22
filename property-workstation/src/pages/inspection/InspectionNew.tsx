import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useData } from '../../store/DataContext'
import type { Priority, OrderStatus } from '../../types'

export default function InspectionNew() {
  const navigate = useNavigate()
  const { addInspection } = useData()
  const [form, setForm] = useState({
    title: '',
    area: '',
    inspector: '',
    description: '',
    priority: '中' as Priority,
    status: '待确认' as OrderStatus,
    scheduledDate: new Date().toISOString().slice(0, 10),
    remark: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.title || !form.area || !form.inspector) return
    addInspection(form)
    navigate('/inspection')
  }

  const update = (field: string, value: string) => {
    setForm(prev => ({ ...prev, [field]: value }))
  }

  return (
    <div>
      <div className="breadcrumb">
        <a onClick={() => navigate('/inspection')}>巡查计划</a>
        <span className="sep">/</span>
        <span>新建计划</span>
      </div>

      <div className="card">
        <div className="card-header">
          <h3>新建巡查计划</h3>
        </div>
        <div className="card-body">
          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label>巡查内容 *</label>
                <input value={form.title} onChange={e => update('title', e.target.value)} placeholder="请输入巡查内容" required />
              </div>
              <div className="form-group">
                <label>巡查区域 *</label>
                <input value={form.area} onChange={e => update('area', e.target.value)} placeholder="如：各楼栋垃圾分类点" required />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>巡查人 *</label>
                <input value={form.inspector} onChange={e => update('inspector', e.target.value)} placeholder="请输入巡查人" required />
              </div>
              <div className="form-group">
                <label>计划日期</label>
                <input type="date" value={form.scheduledDate} onChange={e => update('scheduledDate', e.target.value)} />
              </div>
            </div>
            <div className="form-group">
              <label>优先级</label>
              <select value={form.priority} onChange={e => update('priority', e.target.value)}>
                <option value="高">高</option>
                <option value="中">中</option>
                <option value="低">低</option>
              </select>
            </div>
            <div className="form-group">
              <label>巡查描述</label>
              <textarea value={form.description} onChange={e => update('description', e.target.value)} placeholder="请详细描述巡查任务..." />
            </div>
            <div className="form-group">
              <label>备注</label>
              <textarea value={form.remark} onChange={e => update('remark', e.target.value)} placeholder="备注信息（选填）" />
            </div>
            <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
              <button type="submit" className="btn btn-primary">提交计划</button>
              <button type="button" className="btn" onClick={() => navigate('/inspection')}>取消</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
