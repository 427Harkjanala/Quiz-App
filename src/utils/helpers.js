export const formatDate = (dateString) => {
  return new Date(dateString).toLocaleDateString();
};

export const calculateScore = (answers, questions) => {
  let score = 0;
  questions.forEach((q, index) => {
    if (answers[index] === q.options[q.correctIndex]) score++;
  });
  return score;
};