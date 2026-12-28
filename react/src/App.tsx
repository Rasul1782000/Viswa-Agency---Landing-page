import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './features/home/Home'
import About from './features/about/About'
import Services from './features/services/Services'
import Journal from './features/journal/Journal'
import JournalArticle from './features/journal/JournalArticle'
import Contact from './features/contact/Contact'
import Book from './features/booking/Book'

const App: React.FC = () => {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Navigate to="/home" replace />} />
        <Route path="home" element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="services" element={<Services />} />
        <Route path="journal" element={<Journal />} />
        <Route path="journal/:id" element={<JournalArticle />} />
        <Route path="contact" element={<Contact />} />
        <Route path="book" element={<Book />} />
        <Route path="*" element={<Navigate to="/home" replace />} />
      </Route>
    </Routes>
  )
}

export default App
