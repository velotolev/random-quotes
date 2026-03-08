const quotes = [
  'The only way to do great work is to love what you do. – Steve Jobs',
  'Innovation distinguishes between a leader and a follower. – Steve Jobs',
  "Your time is limited, so don't waste it living someone else's life. – Steve Jobs",
  'Stay hungry, stay foolish. – Steve Jobs',
  "Life is what happens when you're busy making other plans. – John Lennon",
  'Do what you can, with what you have, where you are. – Theodore Roosevelt',
  'Success usually comes to those who are too busy to be looking for it. – Henry David Thoreau',
  'The future belongs to those who believe in the beauty of their dreams. – Eleanor Roosevelt',
  'In the middle of every difficulty lies opportunity. – Albert Einstein',
  "It always seems impossible until it's done. – Nelson Mandela",
];

const quoteElement =
  document.getElementById('quote');
const generateBtn = document.getElementById(
  'generate-btn',
);

function generateRandomQuote() {
  const randomIndex = Math.floor(
    Math.random() * quotes.length,
  );
  const randomQuote = quotes[randomIndex];
  quoteElement.textContent = randomQuote;
}

generateBtn.addEventListener(
  'click',
  generateRandomQuote,
);
