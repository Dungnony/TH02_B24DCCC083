import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { http } from '../lib/http'
import type { User } from './Bai2Users'

type FullUser = User & {
  phone?: string
  website?: string
  address?: { street?: string; suite?: string; city?: string }
  company?: { name?: string }
}

export default function Bai2UserDetail() {
  const { id } = useParams()
  const [user, setUser] = useState<FullUser | null>(null)
  const [loading, setLoading] = useState<boolean>(false)
  const [error, setError] = useState<string>('')

  async function fetchUserDetail(uid: string) {
    setLoading(true)
    setError('')
    try {
      const res = await http.get<FullUser>(`https://jsonplaceholder.typicode.com/users/${uid}`)
      setUser(res.data)
    } catch (e) {
      setError('Không tải được chi tiết người dùng.')
      setUser(null)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (id) fetchUserDetail(id)
  }, [id])

  return (
    <section className="card">
      <h2>Chi tiết người dùng</h2>
      <p><Link className="ext" to="/bai2">← Quay lại danh sách</Link></p>
      {loading && <p>Đang tải...</p>}
      {error && <p style={{color:'#b91c1c'}}>{error}</p>}
      {user && (
        <div>
          <p><b>Họ tên:</b> {user.name}</p>
          <p><b>Username:</b> {user.username}</p>
          <p><b>Email:</b> {user.email}</p>
          <p><b>Điện thoại:</b> {user.phone ?? '—'}</p>
          <p><b>Website:</b> <a className="ext" href={`http://${user.website}`} target="_blank" rel="noreferrer">{user.website}</a></p>
          <p><b>Công ty:</b> {user.company?.name ?? '—'}</p>
          <p><b>Địa chỉ:</b> {user.address?.suite}, {user.address?.street}, {user.address?.city}</p>
        </div>
      )}
    </section>
  )
}