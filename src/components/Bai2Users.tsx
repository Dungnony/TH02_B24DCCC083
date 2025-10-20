import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { http } from '../lib/http'

type UsersProps = { title: string }
export interface User {
  id: number
  name: string
  username: string
  email: string
}

export default function Bai2Users({ title }: UsersProps) {
  const [users, setUsers] = useState<User[]>([])
  const [loading, setLoading] = useState<boolean>(false)
  const [error, setError] = useState<string>('')

  async function fetchUsers() {
    setLoading(true)
    setError('')
    try {
      const res = await http.get<User[]>('https://jsonplaceholder.typicode.com/users')
      setUsers(res.data)
    } catch (e) {
      setError('Không tải được danh sách người dùng.')
    } finally {
      setLoading(false)
    }
  }


  useEffect(() => { fetchUsers() }, [])

  return (
    <section className="card">
      <h2>{title}</h2>
      {loading && <p>Đang tải...</p>}
      {error && <p style={{color:'#b91c1c'}}>{error}</p>}
      <ul className="list">
        {users.map(u => (
          <li key={u.id}>
            <div>
              <div style={{fontWeight:700}}>{u.name}</div>
              <div style={{fontSize:12, color:'#64748b'}}>{u.email}</div>
            </div>
            <Link className="ext" to={`/bai2/${u.id}`}>Xem chi tiết →</Link>
          </li>
        ))}
      </ul>
    </section>
  )
}