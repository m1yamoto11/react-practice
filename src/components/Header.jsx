import { useState } from 'react'
import './Header.css'

function Header({ title, progressPercent, onFileLoad, onExport }) {
  const [error, setError] = useState('')

  const handleFileLoad = (event) => {
    const file = event.target.files[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = (e) => {
      try {
        const json = JSON.parse(e.target.result)
        if (!json.title || !json.items) {
          setError('Неверный формат файла')
          return
        }
        onFileLoad(json)
        setError('')
      } catch (err) {
        setError('Ошибка чтения файла')
      }
    }
    reader.readAsText(file)
  }

  const handleExport = () => {
    const data = onExport()
    if (!data) return
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'roadmap-progress.json'
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <header className="header">
      <h1>{title}</h1>
      <div className="header-controls">
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${progressPercent}%` }}></div>
          <span className="progress-text">{progressPercent}%</span>
        </div>
        <input 
          type="file" 
          accept=".json" 
          onChange={handleFileLoad}
          className="file-input"
        />
        <button onClick={handleExport} className="btn btn-primary">Экспорт</button>
      </div>
      {error && <div className="error">{error}</div>}
    </header>
  )
}

export default Header