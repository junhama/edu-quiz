// Edu Quiz App - Main Script

const categories = {
    history: [
        {
            question: "日本の最初の首相は誰ですか？",
            options: ["伊藤博文", "山県有朋", "松方正義", "黒田清隆"],
            answer: 0,
            explanation: "伊藤博文は1885年に初代内閣総理大臣に就任しました。"
        },
        {
            question: "ベルリンの壁が崩壊した年は何年ですか？",
            options: ["1987年", "1988年", "1989年", "1990年"],
            answer: 2,
            explanation: "ベルリンの壁は1989年11月9日に崩壊しました。"
        },
        {
            question: "古代ローマでコロッセウムが建設された時代は？",
            options: ["共和政時代", "初期帝国時代", "後期帝国時代", "ビザンティン時代"],
            answer: 1,
            explanation: "コロッセウムは70-80年頃、フラウィウス朝（初期帝国時代）に建設されました。"
        }
    ],
    science: [
        {
            question: "水の化学式は何ですか？",
            options: ["H2O", "CO2", "O2", "NaCl"],
            answer: 0,
            explanation: "水は2つの水素原子と1つの酸素原子からなるため、H2Oです。"
        },
        {
            question: "人間の体で最も大きな臓器は何ですか？",
            options: ["肝臓", "脳", "皮膚", "肺"],
            answer: 2,
            explanation: "皮膚は人体で最大の臓器で、外部からの保護や体温調節などの役割があります。"
        },
        {
            question: "光の速度は約何km/sですか？",
            options: ["30,000 km/s", "150,000 km/s", "300,000 km/s", "1,000,000 km/s"],
            answer: 2,
            explanation: "真空中の光の速度は約300,000km/s（正確には299,792km/s）です。"
        }
    ],
    language: [
        {
            question: "英語で「図書館」を何と言いますか？",
            options: ["bookstore", "library", "museum", "school"],
            answer: 1,
            explanation: "図書館は英語で \"library\" です。\"bookstore\" は書店を意味します。"
        },
        {
            question: "フランス語で「ありがとう」は何と言いますか？",
            options: ["por favor", "danke", "merci", "grazie"],
            answer: 2,
            explanation: "フランス語で \"ありがとう\" は \"merci\" です。"
        },
        {
            question: "日本語の「こんにちは」の漢字表記は？",
            options: ["今日出来", "今日間", "今日叭", "今日間"],
            answer: 3,
            explanation: "「こんにちは」は漢字で \"今日間\" と書きます。（実際は当て字で、本来の意味とは関係ありません）"
        }
    ],
    geography: [
        {
            question: "日本で最も高い山は何ですか？",
            options: ["北岳", "奥穂高岳", "富士山", "立山"],
            answer: 2,
            explanation: "日本で最も高い山は富士山で、標高は3,776mです。"
        },
        {
            question: "アフリカ大陸で最も長い川は何ですか？",
            options: ["ナイル川", "コンゴ川", "ニジェール川", "ザンベジ川"],
            answer: 0,
            explanation: "アフリカ大陸で最も長い川はナイル川で、全長は約6,650kmです。"
        },
        {
            question: "ヨーロッパで面積が最も大きい国はどこですか？",
            options: ["フランス", "ドイツ", "スペイン", "ロシア（欧州部分）"],
            answer: 3,
            explanation: "ロシアの欧州部分がヨーロッパで最も面積が大きい地域です。"
        }
    ]
};

let currentCategory = '';
let questions = [];
let currentQuestionIndex = 0;
let score = 0;
let answered = false;

const categoryScreen = document.getElementById('category-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');

const categoryNameEl = document.getElementById('category-name');
const questionCountEl = document.getElementById('question-count');
const questionTextEl = document.getElementById('question-text');
const optionsEl = document.getElementById('options');
const feedbackEl = document.getElementById('feedback');
const feedbackTextEl = document.getElementById('feedback-text');
const explanationEl = document.getElementById('explanation');
const nextBtnEl = document.getElementById('next-btn');
const scoreEl = document.getElementById('score');
const scoreMessageEl = document.getElementById('score-message');
const retryBtnEl = document.getElementById('retry-btn');
const homeBtnEl = document.getElementById('home-btn');

function init() {
    // カテゴリボタンのイベントリスナー
    document.querySelectorAll('.category-btn').forEach(button => {
        button.addEventListener('click', () => {
            currentCategory = button.dataset.category;
            startQuiz();
        });
    });

    nextBtnEl.addEventListener('click', () => {
        if (answered) {
            currentQuestionIndex++;
            if (currentQuestionIndex < questions.length) {
                showQuestion();
            } else {
                showResult();
            }
        }
    });

    retryBtnEl.addEventListener('click', () => {
        resetQuiz();
        showCategoryScreen();
    });

    homeBtnEl.addEventListener('click', () => {
        resetQuiz();
        showCategoryScreen();
    });
}

function startQuiz() {
    questions = [...categories[currentCategory]]; // 配列をコピー
    // 問題をシャッフル
    for (let i = questions.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [questions[i], questions[j]] = [questions[j], questions[i]];
    }
    // 最初の10問を取得（またはそれ以下）
    questions = questions.slice(0, Math.min(10, questions.length));
    currentQuestionIndex = 0;
    score = 0;
    answered = false;
    
    categoryNameEl.textContent = getCategoryName(currentCategory);
    showQuestion();
    showQuizScreen();
}

function getCategoryName(category) {
    const names = {
        history: '歴史',
        science: '科学',
        language: '語学',
        geography: '地理'
    };
    return names[category] || category;
}

function showQuestion() {
    if (currentQuestionIndex >= questions.length) {
        showResult();
        return;
    }
    
    const question = questions[currentQuestionIndex];
    questionCountEl.textContent = `${currentQuestionIndex + 1}/${questions.length}`;
    questionTextEl.textContent = question.question;
    
    // オプションを表示
    optionsEl.innerHTML = '';
    question.options.forEach((option, index) => {
        const button = document.createElement('button');
        button.className = 'option-btn';
        button.textContent = option;
        button.addEventListener('click', () => selectAnswer(index));
        optionsEl.appendChild(button);
    });
    
    feedbackEl.classList.add('hidden');
    answered = false;
}

function selectAnswer(selectedIndex) {
    if (answered) return;
    
    answered = true;
    const question = questions[currentQuestionIndex];
    const correctIndex = question.answer;
    
    // すべてのボタンを無効化
    document.querySelectorAll('.option-btn').forEach((button, index) => {
        button.disabled = true;
        if (index === correctIndex) {
            button.classList.add('correct');
        } else if (index === selectedIndex) {
            button.classList.add('wrong');
        }
    });
    
    if (selectedIndex === correctIndex) {
        score++;
        feedbackTextEl.textContent = '正解！';
        feedbackTextEl.classList.remove('wrong');
        feedbackTextEl.classList.add('correct');
    } else {
        feedbackTextEl.textContent = '不正解...';
        feedbackTextEl.classList.remove('correct');
        feedbackTextEl.classList.add('wrong');
    }
    
    explanationEl.textContent = question.explanation;
    feedbackEl.classList.remove('hidden');
}

function showResult() {
    let message = '';
    if (score === questions.length) {
        message = '完璧！全問正解です！';
    } else if (score >= questions.length * 0.7) {
        message = '素晴らしい！よくできました！';
    } else if (score >= questions.length * 0.5) {
        message = 'いい感じ！もう少し頑張りましょう！';
    } else {
        message = 'もう一度挑戦すればきっとできる！';
    }
    
    scoreEl.textContent = score;
    scoreMessageEl.textContent = message;
    showResultScreen();
}

function showCategoryScreen() {
    categoryScreen.classList.add('active');
    quizScreen.classList.remove('active');
    resultScreen.classList.remove('active');
}

function showQuizScreen() {
    categoryScreen.classList.remove('active');
    quizScreen.classList.add('active');
    resultScreen.classList.remove('active');
}

function showResultScreen() {
    categoryScreen.classList.remove('active');
    quizScreen.classList.remove('active');
    resultScreen.classList.add('active');
}

function resetQuiz() {
    currentCategory = '';
    questions = [];
    currentQuestionIndex = 0;
    score = 0;
    answered = false;
}

// 初期化
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

// Service Worker登録
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('sw.js').then(registration => {
            console.log('ServiceWorker registration successful with scope: ', registration.scope);
        }).catch(error => {
            console.log('ServiceWorker registration failed: ', error);
        });
    });
}