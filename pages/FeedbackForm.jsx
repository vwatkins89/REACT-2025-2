import React, { useState, useCallback } from 'react'
import { submitFeedback } from '../services/feedbackService'

const FeedbackForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    pokemon: '',
    message: '',
  })
  const [status, setStatus] = useState('idle')
  const [responseMessage, setResponseMessage] = useState('')

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = useCallback(
    async (e) => {
      e.preventDefault()
      setStatus('loading')
      setResponseMessage('')

      try {
        const response = await submitFeedback(formData)
        setStatus('success')
        setResponseMessage(
          `Feedback enviado com sucesso! O ID do seu envio é ${response.id}.`
        )
        setFormData({ name: '', email: '', pokemon: '', message: '' })
      } catch (err) {
        setStatus('error')
        setResponseMessage(err.message || 'Erro ao enviar feedback.')
      }
    },
    [formData]
  )

  return (
    <div className="max-w-2xl mx-auto">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-extrabold text-white sm:text-5xl">
          Envie-nos seu Feedback
        </h1>
        <p className="mt-3 text-base text-gray-400 sm:text-lg">
          Tem uma sugestão ou encontrou um problema? Nos avise!
        </p>
      </div>

      <div className="bg-gray-800 p-8 rounded-xl shadow-2xl">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-medium text-gray-300"
              >
                Nome
              </label>
              <input
                type="text"
                name="name"
                id="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="mt-1 block w-full bg-gray-700 border-gray-600 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-gray-300"
              >
                Endereço de E-mail
              </label>
              <input
                type="email"
                name="email"
                id="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="mt-1 block w-full bg-gray-700 border-gray-600 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="pokemon"
              className="block text-sm font-medium text-gray-300"
            >
              Pokémon Favorito (Opcional)
            </label>
            <input
              type="text"
              name="pokemon"
              id="pokemon"
              value={formData.pokemon}
              onChange={handleChange}
              className="mt-1 block w-full bg-gray-700 border-gray-600 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
            />
          </div>

          <div>
            <label
              htmlFor="message"
              className="block text-sm font-medium text-gray-300"
            >
              Mensagem
            </label>
            <textarea
              id="message"
              name="message"
              rows={4}
              value={formData.message}
              onChange={handleChange}
              required
              className="mt-1 block w-full bg-gray-700 border-gray-600 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
            ></textarea>
          </div>

          <button
            type="submit"
            disabled={status === 'loading'}
            className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-indigo-500 transition-colors"
          >
            {status === 'loading' ? 'Enviando...' : 'Enviar Feedback'}
          </button>
        </form>

        {responseMessage && (
          <div
            className={`mt-6 p-4 rounded-md text-sm ${
              status === 'success'
                ? 'bg-green-900/50 text-green-300'
                : 'bg-red-900/50 text-red-300'
            }`}
          >
            {responseMessage}
          </div>
        )}
      </div>
    </div>
  )
}

export default FeedbackForm