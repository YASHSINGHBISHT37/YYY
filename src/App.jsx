import React from 'react'
import Login from './Login'
import { Route, Routes } from 'react-router-dom'
import Loading from './components/ui/Loading'
import About from './pages/About'
import F from './components/ui/F'
import PageNotFound from './pages/PageNotFound'

import Nav from './components/navigation/Nav'
import Footer from './components/navigation/Footer'

import Result from './pages/Result'
import StudyResource from './pages/StudyResource'
import Leaderboard from './pages/Leaderboard'
import PrivacyPolicy from './pages/PrivacyPolicy'
import Terms from './pages/Terms'

import ScrollToTop from './ScrollToTop';
export default function App() {
  return (
    <div className='w-full min-h-screen select-none pt-28'>
      <Nav />
      
      <Routes>
<ScrollTotop/>

        {/* <Route path="/" element={<F />} /> */}
        <Route path="/" element={<Result/>} />
        <Route path="/study-resources" element={<StudyResource />} />
        <Route path="/leaderboard" element={<Leaderboard/>} />
        <Route path="/about" element={<About />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="*" element={<PageNotFound />} />
      </Routes>



      <Footer />
    </div>
  )
}
