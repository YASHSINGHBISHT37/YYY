import React from 'react'
import StudyResources from './pages/StudyResources'
import Login from './pages/Login'
import Nav from './components/navigation/Nav'
import { Route, Routes } from 'react-router-dom'
import Program from './components/study-resources/Program'
import Footer from './components/navigation/Footer'
import Result from './components/ipu-result/Result'
import Leaderboard from './pages/Leaderboard'
import Loading from './components/ui/Loading'
import About from './pages/About'
import Terms from './pages/Terms'
import PrivacyPolicy from './pages/PrivacyPolicy'
import F from './components/ui/F'
import PageNotFound from './pages/PageNotFound'
import AnimatedNumber from './components/animations/AnimatedNumber'

export default function App() {
  return (
    <div className='w-full min-h-screen overflow-y-hidden'>
      {/* <Loading/> */}
      <F />
      <Nav />
      <Routes>
        <Route path="/ipu-result" element={<Login />} />
        <Route path="/result" element={<Result />} />
        <Route path="/study-resources" element={<StudyResources />} />
        <Route path="/leaderboard" element={<Leaderboard />} />
        <Route path="/about" element={<About />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="*" element={<PageNotFound />} />
      </Routes>

      {/* <PageNotFound /> */}

      
      
      <Footer />
    </div>
  )
}
