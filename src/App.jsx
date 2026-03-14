import { Routes, Route } from 'react-router-dom'
import Nav from './components/Nav'
import Footer from './components/Footer'
import GrammarMap from './pages/GrammarMap'
import ChapterPage from './pages/ChapterPage'
import QuizPage from './pages/QuizPage'

export default function App() {
  return (
    <div className="app">
      <Nav />
      <Routes>
        <Route path="/" element={<GrammarMap />} />
        <Route path="/ch/r1" element={<QuizPage />} />
        <Route path="/ch/r2" element={<QuizPage />} />
        <Route path="/ch/r3" element={<QuizPage />} />
        <Route path="/ch/r4" element={<QuizPage />} />
        <Route path="/ch/r5" element={<QuizPage />} />
        <Route path="/ch/:id" element={<ChapterPage />} />
        <Route path="/ch/:id/quiz" element={<QuizPage />} />
      </Routes>
      <Footer />
    </div>
  )
}
