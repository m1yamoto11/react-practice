import { Link } from 'react-router-dom'
import './Home.css'

function Home({ roadmap, progress }) {
  if (!roadmap) {
    return (
      <div className="home">
        <div className="no-roadmap">
          <h2>Загрузите дорожную карту для начала</h2>
          <p>Выберите JSON файл с дорожной картой в заголовке</p>
        </div>
      </div>
    )
  }

  const getStatusColor = (itemId) => {
    const status = progress[itemId] || 'not-started'
    switch (status) {
      case 'completed': return '#4caf50'
      case 'in-progress': return '#ff9800'
      default: return '#e0e0e0'
    }
  }

  const getStatusText = (itemId) => {
    const status = progress[itemId] || 'not-started'
    switch (status) {
      case 'completed': return 'Выполнено'
      case 'in-progress': return 'В работе'
      default: return 'Не начато'
    }
  }

  return (
    <div className="home">
      <div className="roadmap-header">
        <h2>{roadmap.title}</h2>
        <p>{roadmap.description}</p>
      </div>
      <div className="items-grid">
        {roadmap.items.map(item => (
          <Link to={`/item/${item.id}`} key={item.id} className="item-card">
            <div 
              className="status-indicator"
              style={{ backgroundColor: getStatusColor(item.id) }}
            ></div>
            <h3>{item.title}</h3>
            <p className="item-description">{item.description}</p>
            <div className="item-status">{getStatusText(item.id)}</div>
          </Link>
        ))}
      </div>
    </div>
  )
}

export default Home