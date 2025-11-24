import { useParams, Link } from 'react-router-dom'
import { useState, useEffect } from 'react'
import './Detail.css'

function Detail({ roadmap, progress, updateStatus, notes, setNotes, dueDates, setDueDates }) {
  const { id } = useParams()
  const [note, setNote] = useState('')
  const [dueDate, setDueDate] = useState('')

  const item = roadmap?.items.find(item => item.id === id)
  const currentStatus = progress[id] || 'not-started'

  useEffect(() => {
    setNote(notes[id] || '')
    setDueDate(dueDates[id] || '')
  }, [id, notes, dueDates])

  const handleStatusChange = (newStatus) => {
    updateStatus(id, newStatus)
  }

  const handleNoteChange = (value) => {
    setNote(value)
    setNotes({ ...notes, [id]: value })
  }

  const handleDueDateChange = (value) => {
    setDueDate(value)
    setDueDates({ ...dueDates, [id]: value })
  }

  if (!roadmap || !item) {
    return (
      <div className="detail">
        <div className="detail-error">
          <h2>Пункт не найден</h2>
          <Link to="/" className="btn btn-back">Назад к карте</Link>
        </div>
      </div>
    )
  }

  return (
    <div className="detail">
      <div className="detail-header">
        <Link to="/" className="btn btn-back">← Назад к карте</Link>
      </div>
      
      <div className="detail-content">
        <h1>{item.title}</h1>
        <p className="item-description">{item.description}</p>
        
        {item.links && item.links.length > 0 && (
          <div className="links-section">
            <h3>Полезные ссылки:</h3>
            <ul>
              {item.links.map((link, index) => (
                <li key={index}>
                  <a href={link.url} target="_blank" rel="noopener noreferrer">
                    {link.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="status-section">
          <h3>Статус:</h3>
          <div className="status-buttons">
            <button 
              className={`btn ${currentStatus === 'not-started' ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => handleStatusChange('not-started')}
            >
              Не начато
            </button>
            <button 
              className={`btn ${currentStatus === 'in-progress' ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => handleStatusChange('in-progress')}
            >
              В работе
            </button>
            <button 
              className={`btn ${currentStatus === 'completed' ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => handleStatusChange('completed')}
            >
              Выполнено
            </button>
          </div>
        </div>

        <div className="date-section">
          <h3>Планируемая дата завершения:</h3>
          <input 
            type="date" 
            value={dueDate}
            onChange={(e) => handleDueDateChange(e.target.value)}
            className="date-input"
          />
        </div>

        <div className="notes-section">
          <h3>Заметки:</h3>
          <textarea 
            value={note}
            onChange={(e) => handleNoteChange(e.target.value)}
            placeholder="Добавьте свои заметки..."
            className="notes-textarea"
          />
        </div>
      </div>
    </div>
  )
}

export default Detail