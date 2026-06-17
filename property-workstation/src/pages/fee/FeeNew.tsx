import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useData } from '../../store/DataContext'
import type { FeeStatus } from '../../types'

export default function FeeNew() {
  const navigate = useNavigate()
  const { addFee } = useData()
  const [form, setForm] = useState({
    title: '',
    owner: '',
    unit: '',
    amount: '',
    feeType: '物业费',
    status: '待确认' as FeeStatus,
    dueDate: '',
    reminderCount: 0,
    lastReminderDate: '',
    assignee: '',
    remark: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.title || !form.owner) return
    addFee({
      ...form,
      amount: Number(form.amount) || 0,
    })
    navigate('/fee')
  }

  const update = (field: string, value: string | number) => {
    setForm(prev => ({ ...prev, [field]: value }))
  }

  return (
    <div>
      <div className="breadcrumb">
        <a onClick={() => navigate('/fee')}>费用催缴</a>
        <span className="sep">/</span>
        <span>新建催缴</span>
      </div>

      <div className="card">
        <div className="card-header">
          <h3>新建费用催缴记录</h3>
        </div>
        <div className="card-body">
          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label>费用项目 *</label>
                <input value={form.title} onChange={e => update('title', e.target.value)} placeholder="如：核实重复缴费退款申请" required />
              </div>
              <div className="form-group">
                <label>业主/对象 *</label>
                <input value={form.owner} onChange={e => update('owner', e.target.value)} placeholder="请输入业主姓名或对象" required />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>房号/位置</label>
                <input value={form.unit} onChange={e => update('unit', e.target.value)} placeholder="如：3号楼1502" />
              </div>
              <div className="form-group">
                <label>费用类型</label>
                <select value={form.feeType} onChange={e => update('feeType', e.target.value)}>
                  <option value="物业费">物业费</option>
                  <option value="车位管理费">车位管理费</option>
                  <option value="车位租赁费">车位租赁费</option>
                  <option value="商铺管理费">商铺管理费</option>
                  <option value="水电公摊">水电公摊</option>
                  <option value="物业费减免">物业费减免</option>
                  <option value="其他">其他</option>
                </select>
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>金额（元）</label>
                <input type="number" value={form.amount} onChange={e => update('amount', e.target.value)} placeholder="请输入金额" min="0" />
              </div>
              <div className="form-group">
                <label>到期日</label>
                <input type="date" value={form.dueDate} onChange={e => update('dueDate', e.target.value)} />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>负责人</label>
                <input value={form.assignee} onChange={e => update('assignee', e.target.value)} placeholder="请输入负责人" />
              </div>
              <div className="form-group">
                <label>催缴次数</label>
                <input type="number" value={form.reminderCount} onChange={e => update('reminderCount', Number(e.target.value))} min="0" />
              </div>
            </div>
            <div className="form-group">
              <label>备注</label>
              <textarea value={form.remark} onChange={e => update('remark', e.target.value)} placeholder="备注信息（选填）" />
            </div>
            <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
              <button type="submit" className="btn btn-primary">提交催缴</button>
              <button type="button" className="btn" onClick={() => navigate('/fee')}>取消</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
