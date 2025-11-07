const API_BASE_URL = 'https://jsonplaceholder.typicode.com/posts';

export const submitFeedback = async (feedbackData) => {
  try {
    const response = await fetch(API_BASE_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json; charset=UTF-8',
      },
      body: JSON.stringify({
        title: `Feedback de ${feedbackData.name}`,
        body: feedbackData.message,
        userId: feedbackData.email, 
        pokemon: feedbackData.pokemon,
      }),
    });

    if (!response.ok) {
      throw new Error(`Erro na API: ${response.statusText} (Status: ${response.status})`);
    }

    const data = await response.json();

    
    return { id: data.id };
  } catch (error) {
    console.error('Falha ao enviar feedback:', error);
    throw new Error('Ocorreu um erro ao enviar seu feedback. Tente novamente mais tarde.');
  }
};
