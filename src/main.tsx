import React from 'react'
import ReactDOM from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import App from './App'
import './styles.css'
import Bai1Weather from './components/Bai1Weather'
import Bai2Users from './components/Bai2Users'
import Bai2UserDetail from './components/Bai2UserDetail'
import Bai3News from './components/Bai3News'
const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { path: 'bai1', element: <Bai1Weather title="Bài 1: Ứng dụng thời tiết" /> },
      { path: 'bai2', element: <Bai2Users title="Bài 2: Danh sách sinh viên " /> },
      { path: 'bai2/:id', element: <Bai2UserDetail /> },
      { path: 'bai3', element: <Bai3News title="Bài 3: Xem tin tức" /> },
    ]
  }
])

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
)