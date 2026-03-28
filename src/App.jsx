import { Navigate, Route, Routes } from 'react-router-dom'
import Dashboard from './Dashboard'
import FakePostList from './FakePostList'
import LocalUserList from './LocalUserList'
import UserList from './userlist'
import './App.css'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />}>
        <Route index element={<Navigate to="local-users" replace />} />
        <Route path="local-users" element={<LocalUserList />} />
        <Route path="users-api" element={<UserList />} />
        <Route path="fake-api-posts" element={<FakePostList />} />
      </Route>
      <Route path="*" element={<Navigate to="/local-users" replace />} />
    </Routes>
  )
}

export default App
