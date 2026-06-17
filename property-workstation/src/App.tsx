import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import RepairList from './pages/repair/RepairList'
import RepairDetail from './pages/repair/RepairDetail'
import RepairNew from './pages/repair/RepairNew'
import RepairStats from './pages/repair/RepairStats'
import InspectionList from './pages/inspection/InspectionList'
import InspectionDetail from './pages/inspection/InspectionDetail'
import InspectionNew from './pages/inspection/InspectionNew'
import InspectionStats from './pages/inspection/InspectionStats'
import FeeList from './pages/fee/FeeList'
import FeeDetail from './pages/fee/FeeDetail'
import FeeNew from './pages/fee/FeeNew'
import FeeStats from './pages/fee/FeeStats'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/repair" element={<RepairList />} />
          <Route path="/repair/new" element={<RepairNew />} />
          <Route path="/repair/stats" element={<RepairStats />} />
          <Route path="/repair/:id" element={<RepairDetail />} />
          <Route path="/inspection" element={<InspectionList />} />
          <Route path="/inspection/new" element={<InspectionNew />} />
          <Route path="/inspection/stats" element={<InspectionStats />} />
          <Route path="/inspection/:id" element={<InspectionDetail />} />
          <Route path="/fee" element={<FeeList />} />
          <Route path="/fee/new" element={<FeeNew />} />
          <Route path="/fee/stats" element={<FeeStats />} />
          <Route path="/fee/:id" element={<FeeDetail />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
