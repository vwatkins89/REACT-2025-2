import React, { useState, useCallback } from 'react'
import Header from './components/Header'
import PokemonSearch from './pages/PokemonSearch'
import FeedbackForm from './pages/FeedbackForm'

function App() {
  const [currentPage, setCurrentPage] = useState('search')

  const handleNavigate = useCallback((page) => {
    setCurrentPage(page)
  }, [])

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 font-sans">
      <Header currentPage={currentPage} onNavigate={handleNavigate} />
      <main className="p-4 sm:p-6 md:p-8">
        <div className="max-w-4xl mx-auto">
          {currentPage === 'search' ? <PokemonSearch /> : <FeedbackForm />}
        </div>
      </main>
      <footer className="text-center p-4 mt-8 text-gray-500 text-sm">
        <p>Desenvolvido por Victor Pinheiro Watkins. Dados de Pokémon da PokéAPI.</p>
      </footer>
    </div>
  )
}

export default App