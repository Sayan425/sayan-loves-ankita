const sections = [
    {
        id: 'A',
        title: 'Early Dating Life',
        desc: 'Testing your memory of when we first started dating in 2023-2024. Let’s see how much you remember about our beginnings!',
        questionIndices: [0, 1, 2, 3, 4]
    },
    {
        id: 'B',
        title: 'This or That',
        desc: 'How well do you know Sayan’s preferences? Choose between two options in this visual round!',
        questionIndices: [5, 6, 7, 8, 9]
    },
    {
        id: 'C',
        title: 'Our Inside Jokes',
        desc: 'Inside jokes that only we will understand. Let’s see how many you get correct!',
        questionIndices: [10, 11, 12, 13, 14]
    },
    {
        id: 'D',
        title: 'Guess My Thought',
        desc: 'Each picture has a story. Can you guess what Sayan was thinking at this exact moment?',
        questionIndices: [15, 16, 17, 18, 19]
    },
    {
        id: 'E',
        title: 'Us in the Future',
        desc: 'Fast forward to our life ahead! These are some questions about our dreams and our future together.',
        questionIndices: [20, 21, 22, 23, 24]
    },
    {
        id: 'F',
        title: 'Confessions',
        desc: 'Heartfelt questions about love, admiration, and the moments that matter most from our life.',
        questionIndices: [25, 26, 27, 28, 29]
    }
];

const questions = [
    // Section A
    { q: "When did we have our first proper conversation?", options: ["2023 Independence Day", "2023 Diwali", "2023 Durga Pujo", "2023 Christmas"], correct: 2 },
    { q: "Which platform saw our first real conversation?", options: ["Snapchat", "Instagram", "Facebook", "Whatsapp"], correct: 0 },
    { q: "What was the first struggle I faced when I came to meet you?", options: ["Not able to understand metro routes", "Not able to figure out what to gift you", "Not able to reach on time", "Struggle with carrying luggage"], correct: 1 },
    { q: "What song reminds me of our early days?", options: ["Husn by Anuv Jain", "Rai Komol", "Baarishein by Anuv Jain", "Chor by Justh"], correct: 3 },
    { q: "Where did I stay in Delhi the 1st time I visited?", options: ["Jogeswari", "Chattarpur", "Uttam Nagar", "Vasant Vihar"], correct: 1 },

    // Section B (This or That)
    { q: "If we plan a surprise date, I would secretly prefer:", options: ["Beer + Pizza + Movie", "Fine Dine for absolute free"], correct: 1, type: 'this-or-that' },
    { q: "When I’m upset, I prefer you to:", options: ["Talk about it immediately", "Give it time to cool off"], correct: 0, type: 'this-or-that' },
    { q: "If we had one free weekend, I’d choose:", options: ["A weekend getaway to Bangalore", "A weekend getaway to Goa (Just us)"], correct: 1, type: 'this-or-that' },
    { q: "When we watch something together, I secretly prefer:", options: ["Psychological thrillers", "Light-Heart Comedy"], correct: 0, type: 'this-or-that' },
    { q: "If we had extra money to spend, I’d choose:", options: ["Upgrade our home", "Plan a trip"], correct: 0, type: 'this-or-that' },

    // Section C
    { q: "The food item that started the most unnecessary drama:", options: ["Potato", "Egg", "Soya", "Rice"], correct: 2 },
    { q: "The thing we always pretend we don’t care about but secretly do:", options: ["Who wins the argument", "Who is looking better", "Who has more friends", "Who is more loved by parents"], correct: 0 },
    { q: "Whenever I say “Trust me,” you know it means:", options: ["Gadha r gaar a (We are fucked)", "Nischoe miththe kotha bolche", "Kichu ekta nia irritated ache", "Nischoe mathae kichu ekta plan cholche"], correct: 3 },
    { q: "Our unofficial couple theme song is:", options: ["Mere toh L lag gaye", "Zor ka jhatka zor se laga", "Dilliwaali Girlfriend", "Khoon Choos Le"], correct: 0 },
    { q: "The habit of yours I hate the most and tease you about the most:", options: ["Sleeping", "Not going to gym", "Not eating healthy", "Watching series while eating"], correct: 3 },

    // Section D (Guess My Thought)
    { q: "What was I thinking in this picture?", options: ["This is so comfy", "Let’s embarrass her", "Stop speaking and let me sleep"], correct: 0, image: 'Question 16.jpg' },
    { q: "What was I thinking in this picture?", options: ["Kitna kharcha hoga aaj???", "She won’t complain about a dull Christmas, will she?", "I will try to go out more often"], correct: 2, image: 'Question 17.jpg' },
    { q: "What was I thinking in this picture?", options: ["I am so excited….This is the 1st trip with family", "She looks like a total aunty", "Sexy times after we get back to hotel??!!"], correct: 2, image: 'Question 18.jpg' },
    { q: "What was I thinking in this picture?", options: ["I am so so so drunk", "That cleavage looks pretty amazing", "Hope she likes Sandipan"], correct: 1, image: 'Question 19.jpg' },
    { q: "What was I thinking in this picture?", options: ["I want her by myself for sometime", "Only if we had a pizza and beer", "Would love a Royal twist here"], correct: 0, image: 'Question 20.jpg' },

    // Section E
    { q: "If we move to a new city someday, I would secretly prefer:", options: ["Staying close to Sandipan", "Staying in the mountains", "Living close to family", "Anywhere, as long as we’re together"], correct: 3 },
    { q: "Our dream home would definitely have which one (if I had to choose one):", options: ["A Pool", "A Study Space", "A big balcony with an amazing view", "A home office setup"], correct: 2 },
    { q: "When we have kids, I’d want our parenting style to be:", options: ["Strict but fair", "Fun and friendly", "Calm and structured", "Emotionally open"], correct: 0 },
    { q: "The quality I hope we strengthen the most together is:", options: ["Communication", "Emotional understanding", "Discipline", "Making more friends"], correct: 0 },
    { q: "Financially, I would prefer we:", options: ["Play it safe", "Take bold risks", "Balance risk and security", "Focus more on experiences"], correct: 2 },

    // Section F
    { q: "I don’t say this enough, but I admire:", options: ["Your focus towards career", "You trying to communicate and put efforts", "Your sense of fashion", "Your small guestures"], correct: 1 },
    { q: "The one insecurity about me you rarely know:", options: ["Afraid of not being successful", "Afraid of losing You", "Afraid of being alone", "All of the above"], correct: 3 },
    { q: "If I ever pull away emotionally, it’s because:", options: ["I’m overwhelmed", "I’m scared", "I need reassurance", "I don’t want to hurt you"], correct: 2 },
    { q: "The one memory I replay alone sometimes:", options: ["Our Proposal", "First Kiss", "Engagement Night", "Our Jaipur Trip"], correct: 3 },
    { q: "If I could say one honest thing without fear, it would be:", options: ["I need you more than I show", "You’re my safest place", "I’m still learning how to handle us", "I’m scared of losing this"], correct: 3 }
];

const rewards = [
    "Lunch at place of your choice",
    "Sexy Times",
    "Any Purchase under 500 INR",
    "Any purchase under 1000 INR",
    "Drinks at a bar of your choice",
    "I will cook anything you want",
    "20 min body massage",
    "Waffle date",
    'Whole Day without saying "NO"',
    "Bike ride to SOBO"
];

let currentScreen = 1;
let currentQuestionIndex = 0;
let score = 0;
let isSpinning = false;
let wonPrizes = [];
let mistakes = []; // Array to store {question, chosen}

function nextScreen(screeenId) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));

    let target;
    if (screeenId === 'spin') target = document.getElementById('screen-37');
    else if (screeenId === 'last') target = document.getElementById('screen-last');
    else if (screeenId === 'section-intro') target = document.getElementById('screen-section-intro');
    else target = document.getElementById(`screen-${screeenId}`);

    if (target) {
        target.classList.add('active');
        if (screeenId === 'spin') initWheel();
    }
}

function beMyValentine(answer) {
    if (answer) {
        confetti({
            particleCount: 150,
            spread: 70,
            origin: { y: 0.6 },
            colors: ['#ff0000', '#ff66b2', '#ffffff']
        });
        setTimeout(() => nextScreen(4), 2000);
    } else {
        const msg = document.getElementById('no-message');
        msg.classList.remove('hidden');
        setTimeout(() => msg.classList.add('hidden'), 3000);
    }
}

function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    mistakes = [];
    updateScoreUI();
    checkSectionIntro();
}

function checkSectionIntro() {
    const section = sections.find(s => s.questionIndices.includes(currentQuestionIndex));
    // Only show intro if it's the first question of the section
    if (section && section.questionIndices[0] === currentQuestionIndex) {
        showSectionIntro(section);
    } else {
        showQuestion();
    }
}

function showSectionIntro(section) {
    document.getElementById('section-title').innerText = section.title;
    document.getElementById('section-desc').innerText = section.desc;
    nextScreen('section-intro');
}

function showQuestion() {
    const qData = questions[currentQuestionIndex];
    const container = document.querySelector('.quiz-container');

    // Reset specific classes
    container.className = 'quiz-container';
    if (qData.type === 'this-or-that') {
        container.classList.add('this-or-that-layout');
    }

    // Set Question Text
    document.getElementById('question-text').innerText = `${currentQuestionIndex + 1}. ${qData.q}`;

    // Set Image if exists
    const imgEl = document.getElementById('question-image');
    if (qData.image) {
        imgEl.src = qData.image;
        imgEl.classList.remove('hidden');
    } else {
        imgEl.classList.add('hidden');
    }

    const optionsDiv = document.getElementById('options');
    optionsDiv.innerHTML = '';

    qData.options.forEach((opt, idx) => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';

        if (qData.type === 'this-or-that') {
            const imgPath = getSectionBImage(currentQuestionIndex, idx);
            btn.innerHTML = `
                <div class="option-image-box" style="background-image: url('${imgPath}')"></div>
                <span class="option-label">${opt}</span>
            `;
        } else {
            btn.innerText = `${String.fromCharCode(65 + idx)}. ${opt}`;
        }

        btn.onclick = () => selectOption(idx, btn);
        optionsDiv.appendChild(btn);
    });

    document.getElementById('quiz-next-btn').classList.add('hidden');
    nextScreen('quiz');
}

function getSectionBImage(qIdx, optIdx) {
    const map = {
        5: [
            'https://images.unsplash.com/photo-1541745537411-b8046dc6d66c?w=500&q=80', // Beer/Pizza
            'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=500&q=80'  // Fine Dine
        ],
        6: [
            'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=500&q=80', // Talk
            'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=500&q=80'  // Cool off
        ],
        7: [
            'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=500&q=80', // BLR (Group trip vibey)
            'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=500&q=80'  // Goa
        ],
        8: [
            'https://images.unsplash.com/photo-1509248961158-e54f6934749c?w=500&q=80', // Thriller
            'https://images.unsplash.com/photo-1514306191717-452ec28c7814?w=500&q=80'  // Comedy
        ],
        9: [
            'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=500&q=80', // Home
            'https://images.unsplash.com/photo-1503220317375-aaad61436b1b?w=500&q=80'  // Trip
        ],
    };
    return map[qIdx][optIdx];
}

function selectOption(index, btn) {
    const qData = questions[currentQuestionIndex];
    const options = document.querySelectorAll('.option-btn');

    options.forEach(b => b.disabled = true);

    if (index === qData.correct) {
        btn.classList.add('correct');
        const span = document.createElement('span');
        span.className = 'status-icon';
        span.innerText = '✅';
        btn.appendChild(span);
        score++;
        updateScoreUI();
    } else {
        btn.classList.add('wrong');
        const spanX = document.createElement('span');
        spanX.className = 'status-icon';
        spanX.innerText = '❌';
        btn.appendChild(spanX);

        const correctBtn = options[qData.correct];
        correctBtn.classList.add('correct');
        const spanCheck = document.createElement('span');
        spanCheck.className = 'status-icon';
        spanCheck.innerText = '✅';
        correctBtn.appendChild(spanCheck);

        // Track mistake
        mistakes.push({
            q: qData.q,
            chosen: qData.options[index]
        });
    }

    document.getElementById('quiz-next-btn').classList.remove('hidden');
}

function nextQuestion() {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        checkSectionIntro();
    } else {
        showSummary();
    }
}

function updateScoreUI() {
    document.getElementById('current-points').innerText = score;
    const wheelPoints = document.getElementById('wheel-points');
    if (wheelPoints) wheelPoints.innerText = score;
}

function showSummary() {
    document.getElementById('final-score').innerText = score;
    nextScreen(36);
}

// Spin Wheel Logic
const canvas = document.getElementById('wheelCanvas');
let ctx;
if (canvas) ctx = canvas.getContext('2d');

function initWheel() {
    drawWheel(0);
}

function drawWheel(angle) {
    if (!ctx) return;
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const radius = canvas.width / 2 - 10;
    const sliceAngle = (2 * Math.PI) / rewards.length;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    rewards.forEach((reward, i) => {
        const startAngle = angle + i * sliceAngle;
        const endAngle = startAngle + sliceAngle;

        ctx.beginPath();
        ctx.moveTo(centerX, centerY);
        ctx.arc(centerX, centerY, radius, startAngle, endAngle);
        ctx.fillStyle = i % 2 === 0 ? '#ff66b2' : '#ffffff';
        ctx.fill();
        ctx.stroke();

        ctx.save();
        ctx.translate(centerX, centerY);
        ctx.rotate(startAngle + sliceAngle / 2);
        ctx.textAlign = 'right';
        ctx.fillStyle = i % 2 === 0 ? '#ffffff' : '#e60000';
        ctx.font = 'bold 9px Poppins';
        ctx.fillText(reward.slice(0, 25), radius - 10, 5);
        ctx.restore();
    });
}

function spinWheel() {
    const statusMsg = document.getElementById('spin-status');
    const spinBtn = document.getElementById('spin-btn');

    if (isSpinning || score < 5) {
        if (score < 5) {
            statusMsg.innerText = "Sorry, That's all the points you scored....Better luck next year";
            spinBtn.style.opacity = '0.5';
            spinBtn.disabled = true;
            document.getElementById('finish-btn').classList.remove('hidden');
        }
        return;
    }

    statusMsg.innerText = "";
    isSpinning = true;
    score -= 5;
    updateScoreUI();

    const spinDuration = 3000;
    const startAngle = Math.random() * Math.PI * 2;
    const totalRotation = Math.PI * 2 * 10 + Math.random() * Math.PI * 2;
    const startTime = performance.now();

    function animate(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / spinDuration, 1);
        const easeOut = 1 - Math.pow(1 - progress, 3);
        const currentAngle = startAngle + totalRotation * easeOut;

        drawWheel(currentAngle);

        if (progress < 1) {
            requestAnimationFrame(animate);
        } else {
            isSpinning = false;
            const finalAngle = currentAngle % (Math.PI * 2);
            const sliceSize = (Math.PI * 2) / rewards.length;
            let prizeIndex = Math.floor(((3 * Math.PI / 2) - finalAngle + Math.PI * 10) % (Math.PI * 2) / sliceSize);

            const wonReward = rewards[prizeIndex];
            wonPrizes.push(wonReward);

            if (wonReward !== 'Whole Day without saying "NO"') {
                rewards.splice(prizeIndex, 1);
            }

            showReward(wonReward);

            if (rewards.length > 0) {
                drawWheel(0);
            } else {
                statusMsg.innerText = "Wow! You've won everything!";
            }

            if (score < 5 || rewards.length === 0) {
                document.getElementById('finish-btn').classList.remove('hidden');
            }
        }
    }

    requestAnimationFrame(animate);
}

function showReward(text) {
    const popup = document.getElementById('reward-display');
    document.getElementById('reward-text').innerText = text;
    popup.classList.remove('hidden');
    confetti({
        particleCount: 50,
        spread: 40,
        origin: { y: 0.7 }
    });
}

function closeReward() {
    document.getElementById('reward-display').classList.add('hidden');
}

function shareWinnings() {
    let message = `I played the Valentine Game! ❤️\n\n🏆 MY WINNINGS:\n${wonPrizes.join('\n')}\n\n`;

    if (mistakes.length > 0) {
        message += `🧐 MOMENTS I MISSED:\n`;
        mistakes.forEach(m => {
            message += `- For "${m.q}", I thought it was "${m.chosen}"\n`;
        });
    } else {
        message += `🔥 Perfect Score! I know everything about you!`;
    }

    const encoded = encodeURIComponent(message);
    window.open(`https://wa.me/917980219584?text=${encoded}`, '_blank');
}

document.addEventListener('DOMContentLoaded', () => {
    if (score < 5) {
        const fb = document.getElementById('finish-btn');
        if (fb) fb.classList.remove('hidden');
    }

    // Start music on first click anywhere
    const startMusic = () => {
        const music = document.getElementById('bg-music');
        if (music) {
            music.play().catch(e => console.log("Music play blocked", e));
        }
        document.removeEventListener('click', startMusic);
    };
    document.addEventListener('click', startMusic);
});
