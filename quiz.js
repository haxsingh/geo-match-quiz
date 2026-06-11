const DISCIPLINES = {
  geology: {
    icon: '🪨',
    title: 'Geology',
    tagline: 'You are steady, curious, and built to last.',
    description:
      'Like a patient geologist studying layers of rock, you notice small details that others skip over. You love digging deeper—literally or figuratively—and you understand that big changes often happen slowly over time. Friends might describe you as grounded, thoughtful, and a little bit stubborn (in a good way!). You find beauty in fossils, crystals, volcanoes, and the stories hidden inside the Earth.',
    traits: ['Patient', 'Observant', 'Grounded', 'Curious'],
  },
  geography: {
    icon: '🗺️',
    title: 'Geography',
    tagline: 'You are an explorer with a big-picture mind.',
    description:
      'Your brain works like a world map—you love connecting people, places, and ideas. Whether you are planning a trip, learning about different cultures, or wondering why cities grow where they do, you always ask: "What is over there, and how does it all fit together?" You are adventurous, open-minded, and great at seeing how everything links up across the globe.',
    traits: ['Adventurous', 'Open-minded', 'Connector', 'Big-picture thinker'],
  },
  geohydrology: {
    icon: '💧',
    title: 'Geohydrology',
    tagline: 'You go with the flow—and make things grow.',
    description:
      'Water is your vibe! Like rivers finding their path, you adapt easily and keep moving forward. You might love rain, swimming, long walks by the water, or watching clouds roll in. You are flexible, caring, and good at helping others feel refreshed. When problems show up, you do not force a straight line—you find a clever way around, just like water shaping a canyon over time.',
    traits: ['Adaptable', 'Caring', 'Flexible', 'Persistent'],
  },
  geomythology: {
    icon: '🐉',
    title: 'Geomythology',
    tagline: 'You see magic and meaning in the world around you.',
    description:
      'Long ago, people told stories about mountains, earthquakes, and strange landforms—and you totally get why! You have a vivid imagination and love legends, folklore, and epic tales. You find wonder in everyday things and you are great at spinning stories that make people listen. The Earth is not just science to you—it is full of mystery, heroes, and adventure.',
    traits: ['Imaginative', 'Storyteller', 'Wonder-filled', 'Creative'],
  },
  geomusicology: {
    icon: '🎵',
    title: 'Geomusicology',
    tagline: 'You feel the rhythm of the world.',
    description:
      'You notice patterns everywhere—in songs, in footsteps, in the way wind rustles leaves or waves crash on shore. Music and sound make you happy, and you probably tap, hum, or dance without even thinking about it. You bring energy to groups and you understand that the world has a beat. Even rocks and landscapes "sing" to you in their own quiet way!',
    traits: ['Rhythmic', 'Expressive', 'Energetic', 'Pattern-spotter'],
  },
  geometry: {
    icon: '📐',
    title: 'Geometry',
    tagline: 'You love order, shapes, and clever puzzles.',
    description:
      'Squares, circles, triangles—you see them everywhere and you love how they fit together perfectly. You enjoy building things, solving puzzles, and figuring out how stuff works. Rules and patterns do not bore you; they excite you! You are organized, logical, and great at making sense of messy situations by breaking them into clear, neat pieces.',
    traits: ['Logical', 'Organized', 'Problem-solver', 'Precise'],
  },
  geoart: {
    icon: '🖌️',
    title: 'Geoart',
    tagline: 'You see the world as a canvas waiting to happen.',
    description:
      'For you, the Earth is not just something to study—it is something to shape, sketch, photograph, and beautify. You notice colors, textures, and compositions everywhere: light on a hillside, patterns in sand, the way leaves fall on a path. Whether you are doodling, arranging found objects, or capturing a landscape, you express yourself through what you make—and you love leaving places a little more interesting than you found them.',
    traits: ['Creative', 'Visual', 'Expressive', 'Maker'],
  },
};

const QUESTIONS = [
  {
    text: 'You are waiting in line with time to kill. You…',
    choices: [
      { text: 'Notice cracks, textures, or tiny details around you', discipline: 'geology' },
      { text: 'Wonder where the people around you are headed', discipline: 'geography' },
      { text: 'Invent backstories for strangers nearby', discipline: 'geomythology' },
      { text: 'Sketch, doodle, or rearrange things into a quick design', discipline: 'geoart' },
    ],
  },
  {
    text: 'Pick your ideal way to celebrate a special occasion:',
    choices: [
      { text: 'Cozy gathering with your favorite people', discipline: 'geohydrology' },
      { text: 'Karaoke, dancing, or live music', discipline: 'geomusicology' },
      { text: 'Hosted event you planned down to every detail', discipline: 'geometry' },
      { text: 'Themed night with costumes, stories, or inside jokes', discipline: 'geomythology' },
    ],
  },
  {
    text: 'Someone asks you to share something interesting for two minutes. You talk about…',
    choices: [
      { text: 'What Earth was like before humans existed', discipline: 'geology' },
      { text: 'How a place you know has changed over the years', discipline: 'geography' },
      { text: 'A legend or folktale and where it came from', discipline: 'geomythology' },
      { text: 'Why circles, hexagons, and spirals show up in nature', discipline: 'geometry' },
    ],
  },
  {
    text: 'You are designing your perfect hangout space. Must-have feature?',
    choices: [
      { text: 'Comfy seats and good food so everyone feels welcome', discipline: 'geohydrology' },
      { text: 'A planning wall covered in diagrams and lists', discipline: 'geometry' },
      { text: 'A corner for jam sessions or open-mic nights', discipline: 'geomusicology' },
      { text: 'A creative studio with supplies and inspiration everywhere', discipline: 'geoart' },
    ],
  },
  {
    text: 'Which board-game style sounds the most fun?',
    choices: [
      { text: 'Mystery with secret clues and plot twists', discipline: 'geomythology' },
      { text: 'Co-op—everyone wins or loses together', discipline: 'geohydrology' },
      { text: 'Fast, loud rounds where anything can happen', discipline: 'geomusicology' },
      { text: 'Strategy—you need to think several moves ahead', discipline: 'geometry' },
    ],
  },
  {
    text: 'You wake up with a completely free day. You…',
    choices: [
      { text: 'Meet up with people you like and see where it goes', discipline: 'geohydrology' },
      { text: 'Explore somewhere nearby you have never been', discipline: 'geography' },
      { text: 'Make something outdoors with whatever you find', discipline: 'geoart' },
      { text: 'Sleep in and ease into the morning with no rush', discipline: 'geology' },
    ],
  },
  {
    text: 'You get to try any career for just one week. You pick…',
    choices: [
      { text: 'Fossil dig assistant carefully uncovering finds', discipline: 'geology' },
      { text: 'Travel writer visiting a new place every day', discipline: 'geography' },
      { text: 'Sound designer for films, games, or podcasts', discipline: 'geomusicology' },
      { text: 'Landscape artist creating outdoor installations', discipline: 'geoart' },
    ],
  },
  {
    text: 'You find $20 on the ground in a public place. You…',
    choices: [
      { text: 'Turn it in to staff or lost-and-found', discipline: 'geology' },
      { text: 'Ask people nearby if they dropped it', discipline: 'geography' },
      { text: 'Buy materials for an art piece you have been planning', discipline: 'geoart' },
      { text: 'Treat it like a lucky sign and do something spontaneous', discipline: 'geomythology' },
    ],
  },
  {
    text: 'Pick a superpower that lasts one day only:',
    choices: [
      { text: 'Sense where water wants to flow underground', discipline: 'geohydrology' },
      { text: 'Speak and understand every language instantly', discipline: 'geography' },
      { text: 'Make any room feel like a concert', discipline: 'geomusicology' },
      { text: 'Turn any view into a masterpiece with a wave of your hand', discipline: 'geoart' },
    ],
  },
  {
    text: 'Your screen wallpaper would most likely be…',
    choices: [
      { text: 'Stars, rock layers, or a wide open sky', discipline: 'geology' },
      { text: 'A group photo of people you care about', discipline: 'geohydrology' },
      { text: 'Clean geometric art with sharp lines', discipline: 'geometry' },
      { text: 'A landscape photo or artwork you created yourself', discipline: 'geoart' },
    ],
  },
];

let currentQuestion = 0;
let answers = new Array(QUESTIONS.length).fill(null);

const welcomeScreen = document.getElementById('welcome');
const quizScreen = document.getElementById('quiz');
const resultsScreen = document.getElementById('results');
const questionText = document.getElementById('question-text');
const questionCount = document.getElementById('question-count');
const choicesContainer = document.getElementById('choices');
const progressFill = document.getElementById('progress-fill');
const backBtn = document.getElementById('back-btn');
const nextBtn = document.getElementById('next-btn');
const startBtn = document.getElementById('start-btn');
const retakeBtn = document.getElementById('retake-btn');

function showScreen(screen) {
  [welcomeScreen, quizScreen, resultsScreen].forEach((el) => el.classList.remove('active'));
  screen.classList.add('active');
}

function renderQuestion() {
  const q = QUESTIONS[currentQuestion];
  questionText.textContent = q.text;
  questionCount.textContent = `Question ${currentQuestion + 1} of ${QUESTIONS.length}`;
  progressFill.style.width = `${((currentQuestion + 1) / QUESTIONS.length) * 100}%`;

  choicesContainer.innerHTML = '';
  q.choices.forEach((choice, index) => {
    const btn = document.createElement('button');
    btn.className = 'choice';
    btn.type = 'button';
    btn.textContent = choice.text;
    if (answers[currentQuestion] === index) {
      btn.classList.add('selected');
    }
    btn.addEventListener('click', () => selectChoice(index));
    choicesContainer.appendChild(btn);
  });

  backBtn.disabled = currentQuestion === 0;
  nextBtn.disabled = answers[currentQuestion] === null;
  nextBtn.textContent = currentQuestion === QUESTIONS.length - 1 ? 'See My Result!' : 'Next →';
}

function selectChoice(index) {
  answers[currentQuestion] = index;
  renderQuestion();
}

function calculateResult() {
  const scores = Object.fromEntries(Object.keys(DISCIPLINES).map((key) => [key, 0]));

  answers.forEach((answerIndex, questionIndex) => {
    const discipline = QUESTIONS[questionIndex].choices[answerIndex].discipline;
    scores[discipline]++;
  });

  return Object.entries(scores).reduce((best, [key, value]) =>
    value > best[1] ? [key, value] : best
  )[0];
}

function showResults() {
  const resultKey = calculateResult();
  const result = DISCIPLINES[resultKey];

  document.getElementById('result-icon').textContent = result.icon;
  document.getElementById('result-title').textContent = result.title;
  document.getElementById('result-tagline').textContent = result.tagline;
  document.getElementById('result-description').textContent = result.description;

  const traitsContainer = document.getElementById('result-traits');
  traitsContainer.innerHTML = result.traits
    .map((trait) => `<span class="trait-pill">${trait}</span>`)
    .join('');

  showScreen(resultsScreen);
}

function resetQuiz() {
  currentQuestion = 0;
  answers = new Array(QUESTIONS.length).fill(null);
  renderQuestion();
  showScreen(quizScreen);
}

startBtn.addEventListener('click', () => {
  showScreen(quizScreen);
  renderQuestion();
});

backBtn.addEventListener('click', () => {
  if (currentQuestion > 0) {
    currentQuestion--;
    renderQuestion();
  }
});

nextBtn.addEventListener('click', () => {
  if (answers[currentQuestion] === null) return;

  if (currentQuestion < QUESTIONS.length - 1) {
    currentQuestion++;
    renderQuestion();
  } else {
    showResults();
  }
});

retakeBtn.addEventListener('click', resetQuiz);
