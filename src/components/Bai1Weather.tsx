import { useEffect, useState } from 'react'
import { http } from '../lib/http'

type WeatherProps = { title: string }

type WttrResponse = {
  current_condition?: Array<{
    FeelsLikeC?: string
    temp_C?: string
    weatherDesc?: Array<{ value: string }>
    humidity?: string
    windspeedKmph?: string
  }>
}

export default function Bai1Weather({ title }: WeatherProps) {
  const [city, setCity] = useState<string>('Hanoi')
  const [loading, setLoading] = useState<boolean>(false)
  const [data, setData] = useState<WttrResponse | null>(null)
  const [error, setError] = useState<string>('')

  async function fetchWeather(targetCity: string) {
    if (!targetCity) return
    setLoading(true)
    setError('')
    try {
      const res = await http.get(`https://wttr.in/${encodeURIComponent(targetCity)}?format=j1`)
      setData(res.data as WttrResponse)
    } catch (e) {
      setError('Không lấy được dữ liệu thời tiết. Hãy thử tên thành phố khác.')
      setData(null)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchWeather(city) }, [])

  const cc = data?.current_condition?.[0]
  const desc = cc?.weatherDesc?.[0]?.value

  return (
    <section className="card">
      <h2>{title}</h2>
      <div className="input-row">
        <input
          type="text"
          placeholder="Nhập tên thành phố, ví dụ: Hanoi, Ho Chi Minh, Da Nang..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <button onClick={() => fetchWeather(city)}>Xem thời tiết</button>
      </div>
      {loading && <p>Đang tải...</p>}
      {error && <p style={{color:'#b91c1c'}}>{error}</p>}
      {!loading && !error && cc && (
        <div>
          <h3>Kết quả</h3>
          <ul>
            <li><b>Nhiệt độ hiện tại:</b> {cc.temp_C ?? '--'}°C </li>
            <li><b>Tình trạng:</b> {desc ?? '—'}</li>
            <li><b>Độ ẩm:</b> {cc.humidity ?? '--'}%</li>
            <li><b>Tốc độ gió:</b> {cc.windspeedKmph ?? '--'} km/h</li>
          </ul>
        </div>
      )}
    </section>
  )
}