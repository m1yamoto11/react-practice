import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { useState } from 'react'
import Home from './components/Home'
import Detail from './components/Detail'
import Header from './components/Header'
import './App.css'

function App() {
  const [roadmap, setRoadmap] = useState(null)
  const [progress, setProgress] = useState({})
  const [notes, setNotes] = useState({})
  const [dueDates, setDueDates] = useState({})

  const getProgress = () => {
    if (!roadmap) return 0
    const total = roadmap.items.length
    const completed = Object.values(progress).filter(status => status === 'completed').length
    return Math.round((completed / total) * 100)
  }

  const updateStatus = (id, status) => {
    setProgress(prev => ({
      ...prev,
      [id]: status
    }))
  }

  return (
    <Router>
      <div className="app">
        <Header 
          title={roadmap?.title || 'Roadmap Tracker'} 
          progressPercent={getProgress()}
          onFileLoad={setRoadmap}
          onExport={() => ({ ...roadmap, progress, notes, dueDates })}
        />
        <main className="main">
          <Routes>
            <Route 
              path="/" 
              element={
                <Home 
                  roadmap={roadmap} 
                  progress={progress} 
                />
              } 
            />
            <Route 
              path="/item/:id" 
              element={
                <Detail 
                  roadmap={roadmap} 
                  progress={progress}
                  updateStatus={updateStatus}
                  notes={notes}
                  setNotes={setNotes}
                  dueDates={dueDates}
                  setDueDates={setDueDates}
                />
              } 
            />
          </Routes>
        </main>
      </div>
    </Router>
  )
}

export default App