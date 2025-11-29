import { Navigate, Outlet } from 'react-router-dom'
import { useSelector } from 'react-redux'

const AdminRoute = () => {
  const { accessToken, user } = useSelector((state) => state.auth)

  const isAdmin = user?.role === 'ADMIN'

  return accessToken && isAdmin ? <Outlet /> : <Navigate to="/" />
}

export default AdminRoute