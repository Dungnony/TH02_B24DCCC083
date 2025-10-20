import { useEffect, useState } from 'react'
import { http } from '../lib/http'

type NewsProps = { title: string }

type Article = {
  id: number
  title: string
  url: string
  image_url?: string
  summary?: string
  published_at?: string
  publishedAt?: string
}

type ApiResponse = {
  count?: number
  results?: Article[]
}

export default function Bai3News({ title }: NewsProps) {
  const [items, setItems] = useState<Article[]>([])
  const [loading, setLoading] = useState<boolean>(false)
  const [error, setError] = useState<string>('')

  async function fetchNews() {
    setLoading(true)
    setError('')
    try {
      const res = await http.get<ApiResponse>('https://api.spaceflightnewsapi.net/v4/articles?limit=10')
      const list = res.data?.results ?? []
      setItems(list)
    } catch (e) {
      setError('Không tải được danh sách bài viết.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchNews() }, [])

  return (
    <section>
      <div className="card">
        <h2>{title}</h2>
      </div>
      {loading && <p>Đang tải...</p>}
      {error && <p style={{color:'#b91c1c'}}>{error}</p>}
      <div className="grid">
        {items.map(a => (
          <article key={a.id} className="news-card">
            {a.image_url && <img src={a.image_url} alt={a.title} />}
            <div className="body">
              <div className="title">{a.title}</div>
              {a.summary && <div style={{fontSize:14, color:'#334155'}}>{a.summary}</div>}
              <div className="meta">
                {a.publishedAt || a.published_at ? new Date(a.publishedAt ?? a.published_at!).toLocaleString() : ''}
              </div>
              <a className="ext" href={a.url} target="_blank" rel="noreferrer">xem chi tiết →</a>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}