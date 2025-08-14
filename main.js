// main.js

// Bank Soal (Minimal 20 soal per materi)
// Untuk demo, setiap soal adalah objek dengan question, options, correct (index jawaban benar mulai dari 0)

const questions = {
    grammar: [
        { question: "What is the correct form: I _____ to school every day.", options: ["go", "goes", "going", "went"], correct: 0 },
        { question: "Choose the right tense: She _____ a book now.", options: ["reads", "is reading", "read", "reading"], correct: 1 },
        { question: "What is the plural of 'child'?", options: ["childs", "childrens", "children", "childes"], correct: 2 },
        { question: "Identify the adjective: The quick brown fox.", options: ["fox", "brown", "the", "quick"], correct: 3 },
        { question: "Correct sentence: He don't like apples.", options: ["He doesn't like apples.", "He don't likes apples.", "He do not like apples.", "He doesn't likes apples."], correct: 0 },
        { question: "What is the past tense of 'eat'?", options: ["eated", "ate", "eaten", "eat"], correct: 1 },
        { question: "Choose the correct article: _____ apple a day.", options: ["A", "An", "The", "No article"], correct: 1 },
        { question: "What is a synonym for 'happy'?", options: ["Sad", "Joyful", "Angry", "Tired"], correct: 1 },
        { question: "Correct form: They _____ playing football.", options: ["is", "am", "are", "be"], correct: 2 },
        { question: "What is the comparative of 'good'?", options: ["Gooder", "Better", "Best", "More good"], correct: 1 },
        { question: "Identify the verb: Run quickly to the store.", options: ["Quickly", "Store", "Run", "To"], correct: 2 },
        { question: "Correct: I have _____ books.", options: ["much", "many", "a lot", "few"], correct: 1 },
        { question: "What is the superlative of 'big'?", options: ["Bigger", "Biggest", "More big", "Most big"], correct: 1 },
        { question: "Choose: She _____ her homework yesterday.", options: ["did", "does", "do", "doing"], correct: 0 },
        { question: "What is a pronoun? Example:", options: ["Run", "He", "Quick", "Book"], correct: 1 },
        { question: "Correct: This is _____ book.", options: ["mine", "my", "me", "I"], correct: 1 },
        { question: "Past participle of 'go':", options: ["Goed", "Went", "Gone", "Going"], correct: 2 },
        { question: "Choose the adverb: She sings beautifully.", options: ["Sings", "She", "Beautifully", "Beautiful"], correct: 2 },
        { question: "Correct: We _____ to the park last week.", options: ["go", "went", "goes", "going"], correct: 1 },
        { question: "What is the negative of 'I am'?", options: ["I am not", "I not am", "Am not I", "I no am"], correct: 0 }
    ],
    vocabulary: [
        { question: "Synonym of 'big':", options: ["Small", "Large", "Tiny", "Little"], correct: 1 },
        { question: "Antonym of 'happy':", options: ["Sad", "Joyful", "Excited", "Content"], correct: 0 },
        { question: "Meaning of 'abundant':", options: ["Scarce", "Plentiful", "Rare", "Few"], correct: 1 },
        { question: "Synonym of 'quick':", options: ["Slow", "Fast", "Lazy", "Tired"], correct: 1 },
        { question: "Antonym of 'hot':", options: ["Warm", "Cold", "Boiling", "Heated"], correct: 1 },
        { question: "Meaning of 'courage':", options: ["Fear", "Bravery", "Weakness", "Timid"], correct: 1 },
        { question: "Synonym of 'beautiful':", options: ["Ugly", "Pretty", "Plain", "Dull"], correct: 1 },
        { question: "Antonym of 'rich':", options: ["Wealthy", "Poor", "Affluent", "Prosperous"], correct: 1 },
        { question: "Meaning of 'diligent':", options: ["Lazy", "Hardworking", "Idle", "Slothful"], correct: 1 },
        { question: "Synonym of 'angry':", options: ["Calm", "Furious", "Peaceful", "Happy"], correct: 1 },
        { question: "Antonym of 'light':", options: ["Bright", "Dark", "Shiny", "Glowing"], correct: 1 },
        { question: "Meaning of 'enormous':", options: ["Tiny", "Huge", "Small", "Miniature"], correct: 1 },
        { question: "Synonym of 'smart':", options: ["Dumb", "Intelligent", "Stupid", "Foolish"], correct: 1 },
        { question: "Antonym of 'old':", options: ["Ancient", "Young", "Elderly", "Aged"], correct: 1 },
        { question: "Meaning of 'fragile':", options: ["Strong", "Breakable", "Durable", "Tough"], correct: 1 },
        { question: "Synonym of 'quiet':", options: ["Noisy", "Silent", "Loud", "Boisterous"], correct: 1 },
        { question: "Antonym of 'full':", options: ["Empty", "Packed", "Loaded", "Filled"], correct: 0 },
        { question: "Meaning of 'generous':", options: ["Selfish", "Giving", "Stingy", "Greedy"], correct: 1 },
        { question: "Synonym of 'brave':", options: ["Cowardly", "Courageous", "Fearful", "Timid"], correct: 1 },
        { question: "Antonym of 'easy':", options: ["Simple", "Difficult", "Effortless", "Straightforward"], correct: 1 }
    ],
    pronunciation: [
        { question: "How to pronounce 'through':", options: ["/θruː/", "/θrəʊ/", "/θrʌ/", "/θriː/"], correct: 0 },
        { question: "Pronunciation of 'schedule' (US):", options: ["/ˈskɛdjuːl/", "/ˈʃɛdjuːl/", "/ˈskɛdʒuːl/", "/ˈʃɛdʒuːl/"], correct: 0 },
        { question: "How to say 'colonel':", options: ["/kɒlənəl/", "/ˈkɜːrnəl/", "/kəˈloʊnəl/", "/kɒlən/"], correct: 1 },
        { question: "Pronunciation of 'queue':", options: ["/kjuː/", "/kwiː/", "/kwɛ/", "/kju/"], correct: 0 },
        { question: "How to pronounce 'knight':", options: ["/naɪt/", "/knaɪt/", "/niːt/", "/knɪt/"], correct: 0 },
        { question: "Pronunciation of 'psychology':", options: ["/saɪˈkɒlədʒi/", "/psaɪˈkɒlədʒi/", "/ˈsaɪkələdʒi/", "/ˈpsɪkələdʒi/"], correct: 0 },
        { question: "How to say 'island':", options: ["/ˈaɪlənd/", "/ˈɪslənd/", "/aɪˈlænd/", "/ɪsˈlænd/"], correct: 0 },
        { question: "Pronunciation of 'debt':", options: ["/dɛbt/", "/dɛt/", "/diːbt/", "/dɛb/"], correct: 1 },
        { question: "How to pronounce 'thumb':", options: ["/θʌmb/", "/tʌmb/", "/θʊm/", "/tʊmb/"], correct: 1 },
        { question: "Pronunciation of 'receipt':", options: ["/rɪˈsiːpt/", "/rɪˈsiːt/", "/rɛˈsiːpt/", "/rɛˈsɪpt/"], correct: 1 },
        { question: "How to say 'often':", options: ["/ˈɒfən/", "/ˈɒftən/", "/ˈɔːfən/", "/ˈɔːftən/"], correct: 0 },
        { question: "Pronunciation of 'sword':", options: ["/swɔːrd/", "/sɔːrd/", "/swɔːd/", "/sɔːd/"], correct: 2 },
        { question: "How to pronounce 'Wednesday':", options: ["/ˈwɛdnzdeɪ/", "/ˈwɛdnəzdeɪ/", "/ˈwɛnzdeɪ/", "/ˈwɛnzədeɪ/"], correct: 3 },
        { question: "Pronunciation of 'choir':", options: ["/kɔɪər/", "/tʃɔɪər/", "/kwaɪər/", "/tʃwaɪər/"], correct: 2 },
        { question: "How to say 'subtle':", options: ["/ˈsʌbtl/", "/ˈsʌbtəl/", "/ˈsʌtl/", "/ˈsʌtəl/"], correct: 2 },
        { question: "Pronunciation of 'honest':", options: ["/ˈɒnɪst/", "/ˈhɒnɪst/", "/ˈɒnɛst/", "/ˈhɒnɛst/"], correct: 0 },
        { question: "How to pronounce 'knowledge':", options: ["/ˈnɒlɪdʒ/", "/ˈknɒlɪdʒ/", "/ˈnəʊlɪdʒ/", "/ˈknəʊlɪdʒ/"], correct: 0 },
        { question: "Pronunciation of 'comb':", options: ["/kɒmb/", "/kəʊmb/", "/kɒm/", "/kəʊm/"], correct: 2 },
        { question: "How to say 'yacht':", options: ["/jɒt/", "/jæt/", "/jɒkt/", "/jækt/"], correct: 0 },
        { question: "Pronunciation of 'rhythm':", options: ["/ˈrɪðəm/", "/ˈrɪθm/", "/ˈrɪðm/", "/ˈrɪθəm/"], correct: 0 }
    ],
    writing: [
        { question: "Best way to start an essay:", options: ["Conclusion", "Introduction", "Body", "Reference"], correct: 1 },
        { question: "What is a thesis statement?", options: ["Main idea", "Supporting detail", "Example", "Quote"], correct: 0 },
        { question: "Purpose of paragraph:", options: ["One idea", "Many ideas", "No idea", "Random"], correct: 0 },
        { question: "Correct punctuation: Hello how are you", options: ["Hello, how are you?", "Hello how are you.", "Hello, how are you.", "Hello. how are you?"], correct: 0 },
        { question: "What is coherence in writing?", options: ["Logical flow", "Random thoughts", "Spelling errors", "Grammar mistakes"], correct: 0 },
        { question: "Best transition word: However,", options: ["And", "But", "So", "However"], correct: 3 },
        { question: "What is plagiarism?", options: ["Original work", "Copying without credit", "Citing sources", "Paraphrasing"], correct: 1 },
        { question: "Structure of letter: Dear [Name],", options: ["Greeting", "Closing", "Body", "Signature"], correct: 0 },
        { question: "What is a topic sentence?", options: ["First sentence in paragraph", "Last sentence", "Middle sentence", "No sentence"], correct: 0 },
        { question: "Correct capitalization: i like english.", options: ["I like English.", "i like english.", "I like english.", "i Like English."], correct: 0 },
        { question: "Purpose of editing:", options: ["Fix errors", "Add more words", "Change topic", "Delete everything"], correct: 0 },
        { question: "What is a narrative essay?", options: ["Tells a story", "Argues a point", "Describes something", "Explains process"], correct: 0 },
        { question: "Best closing: Sincerely,", options: ["Hello", "Goodbye", "Sincerely", "Hi"], correct: 2 },
        { question: "What is brainstorming?", options: ["Generating ideas", "Writing final draft", "Proofreading", "Publishing"], correct: 0 },
        { question: "Correct: Its raining.", options: ["It's raining.", "Its' raining.", "It is raining.", "Its raining."], correct: 0 },
        { question: "What is descriptive writing?", options: ["Uses senses", "Argues", "Narrates", "Exposes"], correct: 0 },
        { question: "Purpose of outline:", options: ["Organize thoughts", "Write essay", "Edit", "Publish"], correct: 0 },
        { question: "Correct: Your welcome.", options: ["You're welcome.", "Your welcome.", "Youre welcome.", "Your' welcome."], correct: 0 },
        { question: "What is persuasive writing?", options: ["Convinces reader", "Describes", "Tells story", "Informs"], correct: 0 },
        { question: "Best for conclusion:", options: ["Summarize points", "Introduce new ideas", "Ask questions", "End abruptly"], correct: 0 }
    ],
    reading: [
        { question: "What is main idea in a passage?", options: ["Central theme", "Supporting detail", "Example", "Quote"], correct: 0 },
        { question: "Infer means:", options: ["Guess from context", "Read directly", "Skip", "Ignore"], correct: 0 },
        { question: "Skimming is:", options: ["Quick reading for overview", "Detailed reading", "Slow reading", "Rereading"], correct: 0 },
        { question: "Context clues help with:", options: ["Unknown words", "Known words", "Grammar", "Punctuation"], correct: 0 },
        { question: "Scanning is:", options: ["Looking for specific info", "Reading whole text", "Summarizing", "Analyzing"], correct: 0 },
        { question: "What is summary?", options: ["Short version of text", "Long version", "Copy of text", "New text"], correct: 0 },
        { question: "Tone in reading:", options: ["Author's attitude", "Reader's attitude", "Character's attitude", "Neutral"], correct: 0 },
        { question: "Fact vs Opinion: Fact is", options: ["Provable", "Personal belief", "Guess", "Fiction"], correct: 0 },
        { question: "What is theme?", options: ["Underlying message", "Plot", "Setting", "Character"], correct: 0 },
        { question: "Predicting means:", options: ["Guess what happens next", "Read backward", "Skip parts", "Ignore"], correct: 0 },
        { question: "Vocabulary in context:", options: ["Use surrounding words", "Dictionary always", "Guess randomly", "Skip word"], correct: 0 },
        { question: "What is plot?", options: ["Sequence of events", "Characters", "Setting", "Theme"], correct: 0 },
        { question: "Author's purpose:", options: ["Inform, entertain, persuade", "Confuse", "Bore", "Mislead"], correct: 0 },
        { question: "Compare and contrast:", options: ["Similarities and differences", "Only similarities", "Only differences", "None"], correct: 0 },
        { question: "Cause and effect:", options: ["Reason and result", "Only cause", "Only effect", "Random"], correct: 0 },
        { question: "What is inference?", options: ["Conclusion from evidence", "Direct statement", "Quote", "Summary"], correct: 0 },
        { question: "Reading strategy: Visualize", options: ["Picture in mind", "Read aloud", "Write notes", "Skip"], correct: 0 },
        { question: "What is bias?", options: ["One-sided view", "Neutral", "Fact-based", "Objective"], correct: 0 },
        { question: "Sequence in reading:", options: ["Order of events", "Random order", "Alphabetical", "Numerical"], correct: 0 },
        { question: "Comprehension means:", options: ["Understanding text", "Memorizing", "Copying", "Translating"], correct: 0 }
    ],
    games: [ // Mini games sebagai quiz edukasi dengan elemen game-like, misal tebak kata cepat
        { question: "Tebak kata: Synonym of 'fast' (Game Mode)", options: ["Slow", "Quick", "Lazy", "Tired"], correct: 1 },
        { question: "Mini Game: Antonym of 'up'", options: ["Down", "Above", "High", "Top"], correct: 0 },
        { question: "Tebak: Capital of England", options: ["Paris", "London", "Berlin", "Madrid"], correct: 1 },
        { question: "Game: What is H2O?", options: ["Water", "Air", "Fire", "Earth"], correct: 0 },
        { question: "Tebak kata: 'Happy' in opposite", options: ["Sad", "Joy", "Angry", "Excited"], correct: 0 },
        { question: "Mini Game: Spell 'Beautiful'", options: ["Beutiful", "Beautiful", "Beautifull", "Beautifel"], correct: 1 },
        { question: "Tebak: Past of 'run'", options: ["Ran", "Runed", "Runned", "Run"], correct: 0 },
        { question: "Game: Synonym 'Small'", options: ["Big", "Tiny", "Large", "Huge"], correct: 1 },
        { question: "Tebak: 'Cat' in plural", options: ["Cats", "Caties", "Cates", "Catten"], correct: 0 },
        { question: "Mini Game: What is 'Hello' in Spanish?", options: ["Hola", "Bonjour", "Hallo", "Ciao"], correct: 0 },
        { question: "Tebak kata: Antonym 'Light'", options: ["Heavy", "Bright", "Dark", "Shiny"], correct: 0 },
        { question: "Game: Correct grammar 'I am go'", options: ["I am going", "I go", "I goes", "I going"], correct: 0 },
        { question: "Tebak: Number after ten", options: ["Eleven", "Nine", "Twelve", "Ten"], correct: 0 },
        { question: "Mini Game: Synonym 'Eat'", options: ["Drink", "Consume", "Sleep", "Run"], correct: 1 },
        { question: "Tebak: 'Book' plural", options: ["Books", "Bookes", "Bookies", "Booken"], correct: 0 },
        { question: "Game: What is sun?", options: ["Star", "Planet", "Moon", "Comet"], correct: 0 },
        { question: "Tebak kata: 'Cold' opposite", options: ["Hot", "Warm", "Cool", "Freezing"], correct: 0 },
        { question: "Mini Game: Spell 'Elephant'", options: ["Elefant", "Elephant", "Elephent", "Elephante"], correct: 1 },
        { question: "Tebak: Past of 'see'", options: ["Saw", "Seen", "Seed", "Seeed"], correct: 0 },
        { question: "Game: Synonym 'Friend'", options: ["Enemy", "Pal", "Foe", "Rival"], correct: 1 }
    ]
};

// Variabel global
let currentMateri = new URLSearchParams(window.location.search).get('materi');
let currentQuestions = questions[currentMateri] || questions.grammar; // Default grammar jika tidak ada
let currentIndex = 0;
let answers = new Array(currentQuestions.length).fill(null); // Simpan jawaban user
let score = 0;
let timerInterval;
let timeLeft;

// Fungsi untuk menampilkan soal
function displayQuestion() {
    const questionEl = document.getElementById('question');
    const optionsEl = document.getElementById('options');
    const feedbackEl = document.getElementById('feedback');
    const progressEl = document.getElementById('progress');

    questionEl.textContent = currentQuestions[currentIndex].question;
    optionsEl.innerHTML = '';

    currentQuestions[currentIndex].options.forEach((option, i) => {
        const div = document.createElement('div');
        const input = document.createElement('input');
        input.type = 'radio';
        input.name = 'answer';
        input.id = `option${i}`;
        input.classList.add('custom-radio');
        input.checked = answers[currentIndex] === i;
        input.addEventListener('change', () => checkAnswer(i));

        const label = document.createElement('label');
        label.htmlFor = `option${i}`;
        label.textContent = option;

        div.appendChild(input);
        div.appendChild(label);
        optionsEl.appendChild(div);
    });

    // Tampilkan feedback jika sudah dijawab
    if (answers[currentIndex] !== null) {
        const isCorrect = answers[currentIndex] === currentQuestions[currentIndex].correct;
        feedbackEl.textContent = isCorrect ? 'Benar!' : 'Salah!';
        feedbackEl.classList.toggle('text-green-500', isCorrect);
        feedbackEl.classList.toggle('text-red-500', !isCorrect);
    } else {
        feedbackEl.textContent = '';
    }

    // Update progress
    progressEl.value = answers.filter(a => a !== null).length;
}

// Fungsi cek jawaban dan feedback langsung
function checkAnswer(selected) {
    const correct = currentQuestions[currentIndex].correct;
    const feedbackEl = document.getElementById('feedback');

    answers[currentIndex] = selected;
    const isCorrect = selected === correct;

    feedbackEl.textContent = isCorrect ? 'Benar!' : 'Salah!';
    feedbackEl.classList.toggle('text-green-500', isCorrect);
    feedbackEl.classList.toggle('text-red-500', !isCorrect);

    if (isCorrect) score++;
}

// Fungsi timer
function startTimer(duration) {
    timeLeft = duration;
    const timerEl = document.getElementById('timer');
    timerEl.textContent = `Waktu tersisa: ${timeLeft} detik`;

    timerInterval = setInterval(() => {
        timeLeft--;
        timerEl.textContent = `Waktu tersisa: ${timeLeft} detik`;
        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            submitQuiz();
        }
    }, 1000);
}

// Fungsi submit quiz
function submitQuiz() {
    clearInterval(timerInterval);
    const scoreEl = document.getElementById('score');
    scoreEl.textContent = `Skor Anda: ${score} / ${currentQuestions.length}`;

    // Rekap jawaban (console untuk demo)
    console.log('Rekap Jawaban:', answers);
}

// Event listeners
document.addEventListener('DOMContentLoaded', () => {
    const startBtn = document.getElementById('start-quiz');
    const prevBtn = document.getElementById('prev');
    const nextBtn = document.getElementById('next');
    const submitBtn = document.getElementById('submit');
    const customTimer = document.getElementById('custom-timer');

    startBtn.addEventListener('click', () => {
        const duration = parseInt(customTimer.value) || 60;
        startTimer(duration);
        displayQuestion();
    });

    prevBtn.addEventListener('click', () => {
        if (currentIndex > 0) {
            currentIndex--;
            displayQuestion();
        }
    });

    nextBtn.addEventListener('click', () => {
        if (currentIndex < currentQuestions.length - 1) {
            currentIndex++;
            displayQuestion();
        }
    });

    submitBtn.addEventListener('click', submitQuiz);
});