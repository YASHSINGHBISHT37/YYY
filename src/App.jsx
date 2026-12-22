import { Route, Routes } from 'react-router-dom'
import About from './pages/About'
import PageNotFound from './pages/PageNotFound'

import Nav from './components/navigation/Nav'
import Footer from './components/navigation/Footer'

import Result from './pages/Result'
import StudyResource from './pages/StudyResource'
import Leaderboard from './pages/Leaderboard'
import PrivacyPolicy from './pages/PrivacyPolicy'
import Terms from './pages/Terms'
import Login from './Login'

export default function App() {
  return (
    <div className='w-full min-h-screen select-none pt-26 md:pt-28 bg-bg'>
      <Nav />

      <Routes>
        <Route path="/" element={<Login/>} />
        <Route path="/result" element={<Result/>} />
        <Route path="/study-resources" element={<StudyResource />} />
        <Route path="/leaderboard" element={<Leaderboard />} />
        <Route path="/about" element={<About />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="*" element={<PageNotFound />} />
      </Routes>

      {/* <div className='w-full bg-transparent h-130'></div> */}


      <Footer />
    </div>
  )
}
