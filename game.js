// Game data - 購入品目と課税区分
const quizData = [
    {
        name: "りんご",
        description: "スーパーで購入した新鮮なりんご",
        correctAnswer: 8,
        explanation: "食料品は軽減税率軽8%が適用されます。"
    },
    {
        name: "ノートパソコン",
        description: "新品のビジネス用ノートパソコン",
        correctAnswer: 10,
        explanation: "電子機器は通常の消費税率10%が適用されます。"
    },
    {
        name: "医療用医薬品",
        description: "病院で処方された医療用医薬品",
        correctAnswer: 0,
        explanation: "医療用医薬品は非課税です。"
    },
    {
        name: "牛乳",
        description: "コンビニで購入した1リットル牛乳",
        correctAnswer: 8,
        explanation: "飲料用の牛乳は軽減税率軽8%が適用されます。"
    },
    {
        name: "書籍",
        description: "本屋で購入した新書本",
        correctAnswer: 10,
        explanation: "書籍は通常の消費税率10%が適用されます。"
    },
    {
        name: "映画チケット",
        description: "映画館で購入した映画鑑賞チケット",
        correctAnswer: 10,
        explanation: "娯楽サービスは通常の消費税率10%が適用されます。"
    },
    {
        name: "コーヒー豆",
        description: "カフェで購入した焙煎コーヒー豆（未開封）",
        correctAnswer: 8,
        explanation: "食料品は軽減税率軽8%が適用されます。"
    },
    {
        name: "カフェのコーヒー",
        description: "カフェで飲食したホットコーヒー",
        correctAnswer: 10,
        explanation: "飲食サービスは通常の消費税率10%が適用されます。"
    },
    {
        name: "寄付金",
        description: "赤十字社への寄付金",
        correctAnswer: 0,
        explanation: "寄付金は非課税です。"
    },
    {
        name: "ティッシュペーパー",
        description: "ドラッグストアで購入したティッシュペーパー",
        correctAnswer: 10,
        explanation: "日用雑貨は通常の消費税率10%が適用されます。"
    },
    {
        name: "お弁当（中食）",
        description: "コンビニで購入した弁当（持ち帰り）",
        correctAnswer: 8,
        explanation: "持ち帰り食品は軽減税率軽8%が適用されます。"
    },
    {
        name: "スマートフォン",
        description: "携帯ショップで購入した最新スマートフォン",
        correctAnswer: 10,
        explanation: "電子機器は通常の消費税率10%が適用されます。"
    },
    {
        name: "プリンター用紙",
        description: "オフィス用品店で購入したA4用紙",
        correctAnswer: 10,
        explanation: "事務用品は通常の消費税率10%が適用されます。"
    },
    {
        name: "サプリメント",
        description: "ドラッグストアで購入した栄養補助食品",
        correctAnswer: 8,
        explanation: "医薬品ではないサプリメントは食料品8%が適用されます。"
    },
    {
        name: "国内送金",
        description: "銀行での国内送金（振込手数料を除く）",
        correctAnswer: 0,
        explanation: "金融取引は非課税です。"
    },
    {
        name: "パン",
        description: "ベーカリーで購入した食パン（持ち帰り）",
        correctAnswer: 8,
        explanation: "持ち帰りの食料品は軽減税率軽8%が適用されます。"
    },
    {
        name: "洋服",
        description: "百貨店で購入した洋服",
        correctAnswer: 10,
        explanation: "衣料品は通常の消費税率10%が適用されます。"
    },
    {
        name: "医療保険料",
        description: "生命保険会社への医療保険の保険料",
        correctAnswer: -1,
        explanation: "保険料は非課税です。"
    },
    {
        name: "税金",
        description: "国や地方自治体に納付する税金",
        correctAnswer: 0,
        explanation: "税金の納付は消費税の課税対象外（不課税）です。"
    },
    {
        name: "補助金",
        description: "自治体から受け取った事業用の補助金",
        correctAnswer: 0,
        explanation: "補助金の受け取りは対価を伴わないため、不課税です。"
    },
    {
        name: "慶弔費",
        description: "取引先への慶弔金",
        correctAnswer: 0,
        explanation: "慶弔費は対価を伴わない支出のため、不課税です。"
    },
    {
        name: "保険金（受取）",
        description: "事故により保険会社から受け取った保険金",
        correctAnswer: 0,
        explanation: "受け取る保険金は対価を伴わないため、不課税です。"
    },
    {
        name: "人件費",
        description: "従業員に支払う給与",
        correctAnswer: 0,
        explanation: "給与などの人件費は不課税です。"
    },
    {
        name: "年会費",
        description: "業界団体に支払う年会費",
        correctAnswer: 0,
        explanation: "一般的な年会費は不課税です。"
    },
    {
        name: "減価償却費",
        description: "事業用パソコンの減価償却費",
        correctAnswer: 0,
        explanation: "減価償却費は資産の取得額を費用配分する会計処理であり、不課税です。"
    },
    {
        name: "保険料",
        description: "生命保険会社に支払う生命保険料",
        correctAnswer: -1,
        explanation: "保険料は非課税です。"
    },
    {
        name: "利息",
        description: "銀行預金で受け取った利息",
        correctAnswer: -1,
        explanation: "預貯金の利息は非課税です。"
    },
    {
        name: "地代",
        description: "土地を借りるために支払う地代",
        correctAnswer: -1,
        explanation: "土地の貸付けに係る地代は非課税です。"
    },
    {
        name: "家賃",
        description: "事務所として借りている建物の家賃",
        correctAnswer: 10,
        explanation: "事務所など、居住用以外の建物の家賃は10%課税です。"
    },
    {
        name: "売上高",
        description: "通常の商品の販売による売上高",
        correctAnswer: 10,
        explanation: "通常の商品販売による売上高には、標準税率10%が適用されます。"
    },
    {
        name: "新聞代",
        description: "週2回以上発行される新聞の定期購読料",
        correctAnswer: 8,
        explanation: "定期購読契約に基づく週2回以上発行の新聞は、軽減税率8%の対象です。"
    },
    {
        name: "建物等の代金分",
        description: "土地と建物を一括売却した際の建物部分の代金",
        correctAnswer: 10,
        explanation: "建物部分の譲渡は、標準税率10%の課税対象です。"
    },
    {
        name: "土地等の仲介手数料",
        description: "土地の譲渡または貸付けに関して支払う仲介手数料",
        correctAnswer: 10,
        explanation: "土地等の譲渡・貸付け自体が非課税でも、仲介手数料は役務の提供として10%課税です。"
    },
    {
        name: "1か月未満の土地・住宅の賃貸料",
        description: "3週間だけ借りる土地または住宅の賃貸料",
        correctAnswer: 10,
        explanation: "1か月未満の土地・住宅の貸付けは、非課税の対象外となり10%課税です。"
    },
    {
        name: "駐車場・野球場・テニスコート等の賃貸料",
        description: "施設を利用するための駐車場やスポーツ施設の賃貸料",
        correctAnswer: 10,
        explanation: "施設の利用に伴う土地の使用は、非課税の対象外となり10%課税です。"
    },
    {
        name: "土地・住宅以外の賃貸料",
        description: "事務機器を借りるために支払う賃貸料",
        correctAnswer: 10,
        explanation: "土地・住宅以外の資産の賃貸料は、原則として10%課税です。"
    },
    {
        name: "自由診療報酬",
        description: "保険診療の対象外となる自由診療の報酬",
        correctAnswer: 10,
        explanation: "社会保険診療以外の自由診療は、原則として10%課税です。"
    },
    {
        name: "延払基準の利子・保証料相当額",
        description: "割賦販売契約で明示された利子または保証料相当額",
        correctAnswer: -1,
        explanation: "延払基準による割賦販売等で契約上明示された利子・保証料相当額は、非課税です。"
    },
    {
        name: "賃借料に含まれる利子・保険料相当額",
        description: "特約により明示された、リース賃借料の利子・保険料相当額",
        correctAnswer: -1,
        explanation: "一定のリース取引の賃借料に含まれる利子・保険料相当額は、契約上明示されていれば非課税です。"
    },
    {
        name: "個人事業者の家事消費",
        description: "事業用の商品を個人事業者が家庭用に消費した場合",
        correctAnswer: 10,
        explanation: "個人事業者の家事消費は資産の譲渡とみなされ、時価を基に10%課税されます。"
    },
    {
        name: "国内へのノウハウの提供",
        description: "国内で利用されるノウハウを提供する取引",
        correctAnswer: 10,
        explanation: "国内で行われるノウハウの提供は、原則として10%課税です。"
    },
    {
        name: "国外へのノウハウの提供",
        description: "国外で利用されるノウハウを提供する取引",
        correctAnswer: 0,
        explanation: "国外で利用されるノウハウの提供は国外取引となり、不課税です。"
    },
    {
        name: "収集品としての貨幣・郵便切手等の販売",
        description: "収集目的の古銭や郵便切手を販売する取引",
        correctAnswer: 10,
        explanation: "収集品または販売用の貨幣・郵便切手等の販売は、10%課税です。"
    }
];

// Game state
let gameState = {
    currentQuestion: 0,
    score: 0,
    answered: false,
    shuffledQuestions: []
};

// Initialize game
function shuffleArray(array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}

function startGame() {
    gameState.currentQuestion = 0;
    gameState.score = 0;
    gameState.answered = false;
    gameState.shuffledQuestions = shuffleArray(quizData).slice(0, 10);
    
    document.getElementById('menu').classList.add('hidden');
    document.getElementById('rules').classList.add('hidden');
    document.getElementById('game').classList.remove('hidden');
    document.getElementById('result').classList.add('hidden');
    
    document.getElementById('totalQuestions').textContent = gameState.shuffledQuestions.length;
    document.getElementById('maxScore').textContent = gameState.shuffledQuestions.length;
    
    loadQuestion();
}

function loadQuestion() {
    if (gameState.currentQuestion >= gameState.shuffledQuestions.length) {
        endGame();
        return;
    }
    
    const question = gameState.shuffledQuestions[gameState.currentQuestion];
    
    document.getElementById('itemName').textContent = question.name;
    document.getElementById('itemDescription').textContent = question.description;
    document.getElementById('questionNumber').textContent = gameState.currentQuestion + 1;
    document.getElementById('score').textContent = gameState.score;
    
    // Update progress bar
    const progress = ((gameState.currentQuestion) / gameState.shuffledQuestions.length) * 100;
    document.getElementById('progressBar').style.width = progress + '%';
    
    // Reset UI
    document.querySelectorAll('.option-btn').forEach(btn => {
        btn.disabled = false;
        btn.style.background = 'white';
        btn.style.borderColor = '#ddd';
    });
    
    document.getElementById('feedback').classList.add('hidden');
    gameState.answered = false;
}

function answerQuestion(answer) {
    if (gameState.answered) return;
    
    gameState.answered = true;
    const question = gameState.shuffledQuestions[gameState.currentQuestion];
    const isCorrect = answer === question.correctAnswer;
    
    if (isCorrect) {
        gameState.score++;
    }
    
    // Disable all buttons
    document.querySelectorAll('.option-btn').forEach(btn => {
        btn.disabled = true;
    });
    
    // Show correct answer
    document.querySelectorAll('.option-btn').forEach(btn => {
        const btnAnswer = Number(btn.dataset.answer);
        if (btnAnswer === question.correctAnswer) {
            btn.style.background = '#d4edda';
            btn.style.borderColor = '#28a745';
        }
    });
    
    // Show feedback
    const feedbackDiv = document.getElementById('feedback');
    const feedbackText = document.getElementById('feedbackText');
    
    if (isCorrect) {
        feedbackDiv.classList.remove('incorrect');
        feedbackDiv.classList.add('correct');
        feedbackText.innerHTML = `<strong>正解！</strong><br>${question.explanation}`;
    } else {
        feedbackDiv.classList.remove('correct');
        feedbackDiv.classList.add('incorrect');
        const answerLabels = { 10: '10%', 8: '軽8%', 0: '不課税', '-1': '非課税' };
        const answerLabel = answerLabels[question.correctAnswer];
        feedbackText.innerHTML = `<strong>不正解</strong><br>正解: ${answerLabel}<br>${question.explanation}`;
    }
    
    feedbackDiv.classList.remove('hidden');
    document.getElementById('score').textContent = gameState.score;
}

function nextQuestion() {
    gameState.currentQuestion++;
    loadQuestion();
}

function endGame() {
    const totalQuestions = gameState.shuffledQuestions.length;
    const correctRate = Math.round((gameState.score / totalQuestions) * 100);
    
    document.getElementById('finalScore').textContent = gameState.score;
    document.getElementById('finalTotal').textContent = totalQuestions;
    document.getElementById('correctRate').textContent = correctRate;
    
    let resultMessage = '';
    if (correctRate === 100) {
        resultMessage = '完璧です！税務知識の達人です！🏆';
    } else if (correctRate >= 80) {
        resultMessage = '素晴らしい！税務知識が豊富ですね！👍';
    } else if (correctRate >= 60) {
        resultMessage = '良い成績です！もう少し学習すると完璧になりますよ！';
    } else if (correctRate >= 40) {
        resultMessage = '頑張ってください！もう一度挑戦してみてください！';
    } else {
        resultMessage = '税務知識について学習が必要です。もう一度チャレンジしましょう！';
    }
    
    document.getElementById('resultMessage').textContent = resultMessage;
    
    document.getElementById('game').classList.add('hidden');
    document.getElementById('result').classList.remove('hidden');
}

function restartGame() {
    startGame();
}

function backToMenu() {
    document.getElementById('menu').classList.remove('hidden');
    document.getElementById('result').classList.add('hidden');
    document.getElementById('game').classList.add('hidden');
}

function showRules() {
    document.getElementById('menu').classList.add('hidden');
    document.getElementById('rules').classList.remove('hidden');
}

function closeRules() {
    document.getElementById('rules').classList.add('hidden');
    document.getElementById('menu').classList.remove('hidden');
}
