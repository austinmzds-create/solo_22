import { NavLink, Outlet } from 'react-router-dom'

export default function Layout() {
  return (
    <div className="app-layout">
      <aside className="sidebar">
        <div className="sidebar-brand">
          <h1>星河社区</h1>
          <p>物业服务中心工作台</p>
        </div>
        <nav className="sidebar-nav">
          <NavLink to="/" end className={({ isActive }) => isActive ? 'active' : ''}>
            <span className="nav-icon">📊</span>
            <span className="nav-text">工作台首页</span>
          </NavLink>
          <NavLink to="/repair" className={({ isActive }) => isActive ? 'active' : ''}>
            <span className="nav-icon">🔧</span>
            <span className="nav-text">报修工单</span>
          </NavLink>
          <NavLink to="/inspection" className={({ isActive }) => isActive ? 'active' : ''}>
            <span className="nav-icon">🔍</span>
            <span className="nav-text">巡查计划</span>
          </NavLink>
          <NavLink to="/fee" className={({ isActive }) => isActive ? 'active' : ''}>
            <span className="nav-icon">💰</span>
            <span className="nav-text">费用催缴</span>
          </NavLink>
        </nav>
      </aside>
      <main className="main-content">
        <Outlet />
      </main>
    </div>
  )
}
