// ============================================================
// MATEMATIKA MILLIY SERTIFIKATI — APP.JS
// Haqiqiy Milliy Sertifikat Matematika simulyatori 2026 yil
// ============================================================

// ===== SAVOLLAR BANKI — 40 ta savol =====
const QUESTIONS = [
  // SONLAR VA AMALLAR (1-5)
  {id:1,topic:"Sonlar va amallar",type:"choice",question:"125 sonining kub ildizi qanchaga teng?",
    options:["3","5","15","25"],answer:"5",explanation:"∛125 = 5, chunki 5³ = 125."},
  {id:2,topic:"Sonlar va amallar",type:"choice",question:"0.75 kasr sonini oddiy kasr ko'rinishida yozing.",
    options:["3/4","7/5","1/4","7/10"],answer:"3/4",explanation:"0.75 = 75/100 = 3/4."},
  {id:3,topic:"Sonlar va amallar",type:"choice",question:"|-7| + |3| - |-2| ifodaning qiymati nechaga teng?",
    options:["8","12","6","2"],answer:"8",explanation:"7+3-2 = 8."},
  {id:4,topic:"Sonlar va amallar",type:"choice",question:"2⁸ qiymatini toping.",
    options:["64","128","256","512"],answer:"256",explanation:"2⁸ = 256."},
  {id:5,topic:"Sonlar va amallar",type:"open",question:"√(144) + √(49) ifodaning qiymati nechaga teng? (Faqat son kiriting)",
    answer:"19",explanation:"√144=12, √49=7. 12+7=19."},
  // ALGEBRA (6-13)
  {id:6,topic:"Algebra",type:"choice",question:"x² - 9 = 0 tenglamaning ildizlari yig'indisi nechaga teng?",
    options:["0","6","-6","9"],answer:"0",explanation:"x=±3, yig'indi: 0."},
  {id:7,topic:"Algebra",type:"choice",question:"(a+b)² formulasini yoying.",
    options:["a²+b²","a²+2ab+b²","a²-2ab+b²","2a²+2b²"],answer:"a²+2ab+b²",explanation:"Qisqartma ko'paytirish formulasi."},
  {id:8,topic:"Algebra",type:"choice",question:"3x + 7 = 22 tenglamasidan x ni toping.",
    options:["3","5","7","15"],answer:"5",explanation:"3x=15, x=5."},
  {id:9,topic:"Algebra",type:"choice",question:"x² - 5x + 6 = 0 tenglamaning ildizlarini toping.",
    options:["x=2, x=3","x=1, x=6","x=-2, x=-3","x=0, x=5"],answer:"x=2, x=3",explanation:"Viyet: x₁+x₂=5, x₁·x₂=6."},
  {id:10,topic:"Algebra",type:"choice",question:"log₂(16) qiymatini toping.",
    options:["2","4","8","16"],answer:"4",explanation:"2⁴=16, log₂(16)=4."},
  {id:11,topic:"Algebra",type:"open",question:"2x - 3 = 11 tenglamasidan x ni toping. (Faqat son kiriting)",
    answer:"7",explanation:"2x=14, x=7."},
  {id:12,topic:"Algebra",type:"choice",question:"Arifmetik progressiyada a₁=3, d=4. a₁₀ ni toping.",
    options:["39","43","35","40"],answer:"39",explanation:"aₙ=a₁+(n-1)d = 3+36=39."},
  {id:13,topic:"Algebra",type:"choice",question:"Geometrik progressiyada b₁=2, q=3. b₅ ni toping.",
    options:["162","243","54","486"],answer:"162",explanation:"bₙ=b₁·qⁿ⁻¹ = 2·81=162."},
  // GEOMETRIYA (14-21)
  {id:14,topic:"Geometriya",type:"choice",question:"Radiusi 7 cm bo'lgan doira yuzini toping. (π ≈ 22/7)",
    options:["154 cm²","148 cm²","144 cm²","160 cm²"],answer:"154 cm²",explanation:"S=πr²=(22/7)·49=154 cm²."},
  {id:15,topic:"Geometriya",type:"choice",question:"Tomonlari 3, 4 va 5 bo'lgan uchburchak qanday uchburchak?",
    options:["To'g'ri burchakli","O'tkir burchakli","O'tmas burchakli","Teng tomonli"],answer:"To'g'ri burchakli",
    explanation:"3²+4²=25=5². Pifagor teoremasi."},
  {id:16,topic:"Geometriya",type:"choice",question:"Kubning qirrasi 5 cm. Hajmini toping.",
    options:["125 cm³","25 cm³","150 cm³","75 cm³"],answer:"125 cm³",explanation:"V=a³=125 cm³."},
  {id:17,topic:"Geometriya",type:"choice",question:"To'g'ri to'rtburchakning perimetri 34 cm, eni 7 cm. Bo'yi necha cm?",
    options:["10","13","12","17"],answer:"10",explanation:"P=2(a+b), a=17-7=10."},
  {id:18,topic:"Geometriya",type:"open",question:"Uchburchakning ikki burchagi 45° va 75°. Uchinchi burchak necha gradus? (Faqat son kiriting)",
    answer:"60",explanation:"180-45-75=60°."},
  {id:19,topic:"Geometriya",type:"choice",question:"Silindrning balandligi 10 cm, asosining radiusi 3 cm. Hajmi? (π≈3.14)",
    options:["282.6 cm³","94.2 cm³","188.4 cm³","314 cm³"],answer:"282.6 cm³",explanation:"V=πr²h=282.6 cm³."},
  {id:20,topic:"Geometriya",type:"choice",question:"Parallelogrammning asosi 12 cm, balandligi 8 cm. Yuzini toping.",
    options:["96 cm²","48 cm²","20 cm²","80 cm²"],answer:"96 cm²",explanation:"S=a·h=96 cm²."},
  {id:21,topic:"Geometriya",type:"open",question:"Teng tomonli uchburchakning perimetri 36 cm. Bir tomoni necha cm? (Faqat son kiriting)",
    answer:"12",explanation:"36/3=12 cm."},
  // FUNKSIYALAR (22-26)
  {id:22,topic:"Funksiyalar",type:"choice",question:"f(x) = 2x + 3 funksiyada f(4) ni toping.",
    options:["8","11","14","7"],answer:"11",explanation:"f(4)=2·4+3=11."},
  {id:23,topic:"Funksiyalar",type:"choice",question:"y = x² parabolaning uchi qayerda joylashgan?",
    options:["(0,0)","(1,1)","(0,1)","(1,0)"],answer:"(0,0)",explanation:"Standart parabola uchi (0,0)."},
  {id:24,topic:"Funksiyalar",type:"choice",question:"f(x) = sin(x) funksiyaning davrini toping.",
    options:["π","2π","π/2","4π"],answer:"2π",explanation:"sin(x) davri T=2π."},
  {id:25,topic:"Funksiyalar",type:"open",question:"f(x) = x² - 4x + 3 funksiyada f(1) ni hisoblang. (Faqat son kiriting)",
    answer:"0",explanation:"f(1)=1-4+3=0."},
  {id:26,topic:"Funksiyalar",type:"choice",question:"y = |x| funksiyaning grafigi qanday shaklda?",
    options:["V-shakl","U-shakl","To'g'ri chiziq","Doira"],answer:"V-shakl",explanation:"y=|x| V-shaklda, uchi (0,0)."},
  // MATEMATIK ANALIZ (27-30)
  {id:27,topic:"Matematik analiz",type:"choice",question:"f(x) = x³ funksiyaning hosilasi f'(x) ni toping.",
    options:["x²","3x²","3x","x³"],answer:"3x²",explanation:"(x³)'=3x²."},
  {id:28,topic:"Matematik analiz",type:"choice",question:"∫x dx integralni hisoblang.",
    options:["x²/2 + C","x + C","x²+ C","2x + C"],answer:"x²/2 + C",explanation:"∫x dx = x²/2 + C."},
  {id:29,topic:"Matematik analiz",type:"open",question:"f(x) = 5x⁴ funksiyaning hosilasi f'(x) = ax³. a ni toping. (Faqat son kiriting)",
    answer:"20",explanation:"f'(x)=20x³, a=20."},
  {id:30,topic:"Matematik analiz",type:"choice",question:"lim(x→0) sin(x)/x limitning qiymati nechaga teng?",
    options:["0","1","∞","Aniqlanmagan"],answer:"1",explanation:"Birinchi ajoyib limit: 1."},
  // KOMBINATORIKA (31-34)
  {id:31,topic:"Kombinatorika",type:"choice",question:"5! (5 faktorial) qiymatini toping.",
    options:["60","100","120","150"],answer:"120",explanation:"5!=120."},
  {id:32,topic:"Kombinatorika",type:"choice",question:"C(6,2) kombinatsiyalar sonini toping.",
    options:["12","15","30","6"],answer:"15",explanation:"C(6,2)=15."},
  {id:33,topic:"Kombinatorika",type:"open",question:"4 ta kitobni javonga necha xil tartibda joylashtirish mumkin? (Faqat son kiriting)",
    answer:"24",explanation:"4!=24."},
  {id:34,topic:"Kombinatorika",type:"choice",question:"7 ta o'quvchidan 3 tasini tanlash necha xil usulda mumkin?",
    options:["21","35","42","210"],answer:"35",explanation:"C(7,3)=35."},
  // EHTIMOLLIK (35-37)
  {id:35,topic:"Ehtimollik",type:"choice",question:"Bitta zar tashlanganda 6 tushish ehtimoli qancha?",
    options:["1/2","1/3","1/6","1/4"],answer:"1/6",explanation:"P=1/6."},
  {id:36,topic:"Ehtimollik",type:"choice",question:"52 ta o'yin kartasidan 1 ta olishda kresli tushish ehtimoli?",
    options:["1/2","1/4","1/13","1/52"],answer:"1/4",explanation:"13/52=1/4."},
  {id:37,topic:"Ehtimollik",type:"open",question:"Xaltada 3 ta qizil, 5 ta ko'k, 2 ta oq shar bor. Ko'k tushish ehtimoli? (kasr: masalan 1/2)",
    answer:"1/2",explanation:"5/10=1/2."},
  // LOGIKA (38-40)
  {id:38,topic:"Logika",type:"choice",question:"Agar 'Barcha olimlar aqlli' va 'Ahmad olim' bo'lsa, xulosa nima?",
    options:["Ahmad aqlli","Ahmad olim emas","Barcha aqlli odamlar olim","Xulosa chiqarib bo'lmaydi"],
    answer:"Ahmad aqlli",explanation:"Deduksiya: Ahmad aqlli."},
  {id:39,topic:"Logika",type:"choice",question:"1, 4, 9, 16, 25, ... ketma-ketlikda keyingi son nima?",
    options:["30","36","49","32"],answer:"36",explanation:"Kvadratlar: 6²=36."},
  {id:40,topic:"Logika",type:"open",question:"2, 6, 18, 54, ... ketma-ketlikdagi keyingi sonni toping. (Faqat son kiriting)",
    answer:"162",explanation:"×3: 54×3=162."}
];

const TOPICS = ["Sonlar va amallar","Algebra","Geometriya","Funksiyalar","Matematik analiz","Kombinatorika","Ehtimollik","Logika"];
const TOTAL_TIME = 150 * 60; // 150 daqiqa soniyalarda

// ===== STATE =====
let state = {
  page: 'home',
  currentQ: 0,
  answers: {},
  userName: '',
  questionsOrder: [],
  startTime: null,
  timerInterval: null,
  finished: false
};

// ===== PARTICLES SYSTEM =====
function initParticles() {
  const canvas = document.getElementById('particlesCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let particles = [];
  const symbols = ['∑','∫','π','√','Δ','∞','±','×','÷','=','∂','∏','α','β','θ','λ','φ','ω'];

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  for (let i = 0; i < 35; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.3 - 0.15,
      symbol: symbols[Math.floor(Math.random() * symbols.length)],
      size: 12 + Math.random() * 16,
      opacity: 0.04 + Math.random() * 0.08,
      rotation: Math.random() * 360,
      rotSpeed: (Math.random() - 0.5) * 0.5
    });
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      p.rotation += p.rotSpeed;
      if (p.x < -50) p.x = canvas.width + 50;
      if (p.x > canvas.width + 50) p.x = -50;
      if (p.y < -50) p.y = canvas.height + 50;
      if (p.y > canvas.height + 50) p.y = -50;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rotation * Math.PI) / 180);
      ctx.font = `${p.size}px Poppins, sans-serif`;
      ctx.fillStyle = `rgba(212,175,55,${p.opacity})`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(p.symbol, 0, 0);
      ctx.restore();
    });
    requestAnimationFrame(animate);
  }
  animate();
}

// ===== PAGE MANAGEMENT =====
function showPage(pageId) {
  document.querySelectorAll('.page').forEach(p => p.style.display = 'none');
  const page = document.getElementById(pageId);
  if (page) {
    page.style.display = 'block';
    page.classList.remove('fadeUp');
    void page.offsetWidth;
    page.style.animation = 'fadeUp 0.5s ease';
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ===== SHUFFLE =====
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// ===== START TEST =====
function startTest() {
  const nameInput = document.getElementById('userName');
  const name = nameInput ? nameInput.value.trim() : '';
  if (!name) {
    nameInput.style.borderColor = '#ff4444';
    nameInput.style.boxShadow = '0 0 15px rgba(255,68,68,0.3)';
    nameInput.setAttribute('placeholder', '⚠️ Iltimos, ismingizni kiriting!');
    setTimeout(() => {
      nameInput.style.borderColor = '';
      nameInput.style.boxShadow = '';
      nameInput.setAttribute('placeholder', 'Masalan: Abdullayev Jasur');
    }, 2000);
    return;
  }
  state.userName = name;
  state.currentQ = 0;
  state.answers = {};
  state.finished = false;
  state.questionsOrder = shuffle([...Array(QUESTIONS.length).keys()]);
  state.startTime = Date.now();

  showPage('testPage');
  renderQuestion();
  startTimer();
  renderQMap();
}

// ===== TIMER =====
function startTimer() {
  if (state.timerInterval) clearInterval(state.timerInterval);
  const circle = document.getElementById('timerCircle');
  const text = document.getElementById('timerText');
  const circumference = 2 * Math.PI * 54; // ~339.29

  state.timerInterval = setInterval(() => {
    if (state.finished) { clearInterval(state.timerInterval); return; }
    const elapsed = (Date.now() - state.startTime) / 1000;
    const remaining = Math.max(0, TOTAL_TIME - elapsed);
    const mins = Math.floor(remaining / 60);
    const secs = Math.floor(remaining % 60);
    text.textContent = `${String(mins).padStart(2,'0')}:${String(secs).padStart(2,'0')}`;

    const progress = remaining / TOTAL_TIME;
    const offset = circumference * (1 - progress);
    circle.style.strokeDashoffset = offset;

    if (mins < 10) {
      circle.classList.add('danger');
      text.classList.add('danger');
    } else {
      circle.classList.remove('danger');
      text.classList.remove('danger');
    }

    if (remaining <= 0) {
      clearInterval(state.timerInterval);
      state.finished = true;
      showResults();
    }
  }, 1000);
}

// ===== RENDER QUESTION =====
function renderQuestion() {
  const idx = state.questionsOrder[state.currentQ];
  const q = QUESTIONS[idx];
  const total = QUESTIONS.length;

  document.getElementById('currentQNum').textContent = state.currentQ + 1;
  document.getElementById('totalQNum').textContent = total;
  document.getElementById('qNumber').textContent = `Savol ${state.currentQ + 1}`;
  document.getElementById('qType').textContent = q.type === 'choice' ? 'Test' : 'Ochiq javob';
  document.getElementById('qText').textContent = q.question;
  document.getElementById('currentTopic').textContent = q.topic;

  // Progress
  const pct = ((state.currentQ + 1) / total) * 100;
  document.getElementById('progressFill').style.width = pct + '%';

  // Answered count
  document.getElementById('answeredCount').textContent = Object.keys(state.answers).length;

  // Options
  const optDiv = document.getElementById('qOptions');
  optDiv.innerHTML = '';
  const letterMap = ['A','B','C','D'];

  if (q.type === 'choice') {
    q.options.forEach((opt, i) => {
      const btn = document.createElement('div');
      btn.className = 'option-btn' + (state.answers[idx] === opt ? ' selected' : '');
      btn.innerHTML = `<div class="opt-letter">${letterMap[i]}</div><div class="opt-text">${opt}</div>`;
      btn.onclick = () => selectOption(idx, opt);
      optDiv.appendChild(btn);
    });
  } else {
    const input = document.createElement('input');
    input.type = 'text';
    input.className = 'open-input';
    input.placeholder = 'Javobingizni kiriting...';
    input.value = state.answers[idx] || '';
    input.oninput = (e) => {
      const val = e.target.value.trim();
      if (val) state.answers[idx] = val;
      else delete state.answers[idx];
      updateQMap();
      document.getElementById('answeredCount').textContent = Object.keys(state.answers).length;
    };
    optDiv.appendChild(input);
  }

  // Nav buttons
  document.getElementById('prevBtn').disabled = state.currentQ === 0;
  document.getElementById('nextBtn').disabled = state.currentQ === total - 1;

  updateQMap();
}

function selectOption(qIdx, value) {
  state.answers[qIdx] = value;
  renderQuestion();
}

function prevQuestion() {
  if (state.currentQ > 0) { state.currentQ--; renderQuestion(); }
}

function nextQuestion() {
  if (state.currentQ < QUESTIONS.length - 1) { state.currentQ++; renderQuestion(); }
}

function goToQuestion(i) {
  state.currentQ = i;
  renderQuestion();
  document.getElementById('qMap').style.display = 'none';
}

// ===== QUESTION MAP =====
function renderQMap() {
  const grid = document.getElementById('qMapGrid');
  grid.innerHTML = '';
  for (let i = 0; i < QUESTIONS.length; i++) {
    const item = document.createElement('div');
    item.className = 'q-map-item';
    item.textContent = i + 1;
    item.onclick = () => goToQuestion(i);
    grid.appendChild(item);
  }
  updateQMap();
}

function updateQMap() {
  const items = document.querySelectorAll('.q-map-item');
  items.forEach((item, i) => {
    const idx = state.questionsOrder[i];
    item.classList.toggle('answered', idx in state.answers);
    item.classList.toggle('current', i === state.currentQ);
  });
}

function toggleQMap() {
  const map = document.getElementById('qMap');
  map.style.display = map.style.display === 'none' ? 'block' : 'none';
}

// ===== FINISH TEST =====
function finishTest() {
  const unanswered = QUESTIONS.length - Object.keys(state.answers).length;
  if (unanswered > 0) {
    if (!confirm(`⚠️ Sizda hali ${unanswered} ta javob berilmagan savol bor.\nTestni yakunlashni xohlaysizmi?`)) return;
  }
  state.finished = true;
  if (state.timerInterval) clearInterval(state.timerInterval);
  showResults();
}

// ===== SHOW RESULTS =====
function showResults() {
  let correct = 0;
  const topicStats = {};
  TOPICS.forEach(t => topicStats[t] = { total: 0, correct: 0 });

  QUESTIONS.forEach((q, i) => {
    topicStats[q.topic].total++;
    const userAns = (state.answers[i] || '').trim().toLowerCase();
    if (userAns === q.answer.trim().toLowerCase()) {
      correct++;
      topicStats[q.topic].correct++;
    }
  });

  const score = (correct / QUESTIONS.length) * 100;
  const { grade, emoji, color } = getGrade(score);
  const rec = getRecommendation(score);

  showPage('resultPage');

  // Animate score
  animateNumber('resultScore', 0, score, 2000);
  document.getElementById('resultGrade').textContent = `${emoji} ${grade} daraja`;
  document.getElementById('resultRec').textContent = rec;

  document.getElementById('statCorrect').textContent = correct;
  document.getElementById('statWrong').textContent = QUESTIONS.length - correct;
  document.getElementById('statAnswered').textContent = Object.keys(state.answers).length;
  document.getElementById('statSkipped').textContent = QUESTIONS.length - Object.keys(state.answers).length;

  // Topic bars
  const barsDiv = document.getElementById('topicBars');
  barsDiv.innerHTML = '';
  TOPICS.forEach(topic => {
    const ts = topicStats[topic];
    const pct = ts.total > 0 ? (ts.correct / ts.total) * 100 : 0;
    const barColor = pct >= 70 ? '#FFD700' : (pct >= 50 ? '#FFA500' : '#ff4444');
    const row = document.createElement('div');
    row.className = 'topic-bar-row';
    row.innerHTML = `
      <div class="topic-bar-header">
        <span class="topic-bar-name">${topic}</span>
        <span class="topic-bar-pct" style="color:${barColor}">${ts.correct}/${ts.total} (${pct.toFixed(0)}%)</span>
      </div>
      <div class="topic-bar-bg"><div class="topic-bar-fill" style="width:0;background:${barColor}"></div></div>`;
    barsDiv.appendChild(row);
    setTimeout(() => {
      row.querySelector('.topic-bar-fill').style.width = pct + '%';
    }, 300);
  });

  // Certificate
  if (score >= 46) {
    document.getElementById('certSection').style.display = 'block';
    setTimeout(() => drawCertificate(score, grade, emoji), 500);
  }

  // Answers detail
  renderAnswersDetail();
}

function getGrade(score) {
  if (score >= 70) return { grade:'A+', emoji:'🏆', color:'#FFD700' };
  if (score >= 65) return { grade:'A', emoji:'🥇', color:'#FFA500' };
  if (score >= 60) return { grade:'B+', emoji:'🥈', color:'#C0C0C0' };
  if (score >= 55) return { grade:'B', emoji:'📘', color:'#4A90D9' };
  if (score >= 50) return { grade:'C+', emoji:'📗', color:'#50C878' };
  if (score >= 46) return { grade:'C', emoji:'📙', color:'#FF8C00' };
  return { grade:'—', emoji:'📕', color:'#DC3545' };
}

function getRecommendation(score) {
  if (score >= 70) return '🎓 Grantga tavsiya etiladi! Eng yuqori natija!';
  if (score >= 60) return '📚 Kontraktga tavsiya. Yaxshi natija!';
  if (score >= 50) return '💪 O\'rtacha natija. Ko\'proq mashq qiling.';
  return '📖 Qayta tayyorlaning. Mavzularni chuqurroq o\'rganing.';
}

function animateNumber(elId, start, end, duration) {
  const el = document.getElementById(elId);
  const startTime = Date.now();
  function update() {
    const elapsed = Date.now() - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = (start + (end - start) * eased).toFixed(1);
    if (progress < 1) requestAnimationFrame(update);
  }
  update();
}

// ===== ANSWERS DETAIL =====
function renderAnswersDetail() {
  const div = document.getElementById('answersDetail');
  div.innerHTML = '';
  QUESTIONS.forEach((q, i) => {
    const userAns = state.answers[i] || '—';
    const isCorrect = userAns.trim().toLowerCase() === q.answer.trim().toLowerCase();
    const item = document.createElement('div');
    item.className = 'answer-item ' + (isCorrect ? 'correct-item' : 'wrong-item');
    item.innerHTML = `
      <div class="answer-q">${isCorrect ? '✅' : '❌'} ${i+1}. ${q.question}</div>
      <div class="answer-detail">Sizning javobingiz: <b>${userAns}</b> | To'g'ri javob: <b>${q.answer}</b></div>
      <div class="answer-explain">💡 ${q.explanation}</div>`;
    div.appendChild(item);
  });
}

function toggleAnswers() {
  const d = document.getElementById('answersDetail');
  d.style.display = d.style.display === 'none' ? 'block' : 'none';
}

// ===== CERTIFICATE CANVAS =====
function drawCertificate(score, grade, emoji) {
  const canvas = document.getElementById('certCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const W = 900, H = 640;

  // Background
  const grad = ctx.createLinearGradient(0, 0, W, H);
  grad.addColorStop(0, '#fffbe6');
  grad.addColorStop(1, '#fff8dc');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, H);

  // Border
  ctx.strokeStyle = '#d4af37';
  ctx.lineWidth = 6;
  ctx.strokeRect(15, 15, W - 30, H - 30);
  ctx.strokeStyle = 'rgba(212,175,55,0.4)';
  ctx.lineWidth = 2;
  ctx.strokeRect(25, 25, W - 50, H - 50);

  // Corner decorations
  const corners = [[35,35],[W-35,35],[35,H-35],[W-35,H-35]];
  corners.forEach(([x, y]) => {
    ctx.fillStyle = '#d4af37';
    ctx.font = '20px serif';
    ctx.textAlign = 'center';
    ctx.fillText('✦', x, y + 7);
  });

  // Header
  ctx.fillStyle = '#666';
  ctx.font = '14px Poppins, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText("O'ZBEKISTON RESPUBLIKASI", W / 2, 80);

  ctx.fillStyle = '#003366';
  ctx.font = 'bold 32px Poppins, sans-serif';
  ctx.fillText('MATEMATIKA MILLIY SERTIFIKATI', W / 2, 130);

  // Line
  ctx.strokeStyle = '#d4af37';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(200, 150);
  ctx.lineTo(700, 150);
  ctx.stroke();

  // Body
  ctx.fillStyle = '#444';
  ctx.font = '16px Poppins, sans-serif';
  ctx.fillText('Ushbu sertifikat quyidagi shaxsga beriladi:', W / 2, 200);

  ctx.fillStyle = '#001f3f';
  ctx.font = 'bold 28px Poppins, sans-serif';
  ctx.fillText(state.userName || 'Abituriyent', W / 2, 250);

  // Line 2
  ctx.strokeStyle = 'rgba(212,175,55,0.5)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(250, 270);
  ctx.lineTo(650, 270);
  ctx.stroke();

  // Score
  ctx.fillStyle = '#003366';
  ctx.font = 'bold 22px Poppins, sans-serif';
  ctx.fillText(`Umumiy ball: ${score.toFixed(1)} / 100`, W / 2, 320);

  ctx.font = 'bold 26px Poppins, sans-serif';
  ctx.fillStyle = '#003366';
  ctx.fillText(`Daraja: ${emoji} ${grade}`, W / 2, 370);

  // Recommendation
  const rec = score >= 70 ? 'Grantga tavsiya etiladi' : (score >= 60 ? 'Kontraktga tavsiya' : 'Qoniqarli natija');
  ctx.fillStyle = '#666';
  ctx.font = '16px Poppins, sans-serif';
  ctx.fillText(rec, W / 2, 420);

  // Footer
  const d = new Date();
  const dateStr = `${String(d.getDate()).padStart(2,'0')}.${String(d.getMonth()+1).padStart(2,'0')}.${d.getFullYear()}`;
  ctx.fillStyle = '#999';
  ctx.font = '13px Poppins, sans-serif';
  ctx.fillText(`Sana: ${dateStr}`, W / 2, 510);
  ctx.fillText(`Sertifikat №: MS-${Math.floor(100000 + Math.random()*900000)}-2026`, W / 2, 535);

  // Stamp circle
  ctx.beginPath();
  ctx.arc(W / 2, 580, 30, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(0,51,102,0.3)';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = 'rgba(0,51,102,0.2)';
  ctx.font = 'bold 12px sans-serif';
  ctx.fillText('TASDIQLANGAN', W / 2, 584);
}

function downloadCert() {
  const canvas = document.getElementById('certCanvas');
  if (!canvas) return;
  const link = document.createElement('a');
  link.download = `Sertifikat_${state.userName || 'natija'}_2026.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
}

// ===== RESTART =====
function restartTest() {
  state = {
    page: 'home',
    currentQ: 0,
    answers: {},
    userName: '',
    questionsOrder: [],
    startTime: null,
    timerInterval: null,
    finished: false
  };
  document.getElementById('certSection').style.display = 'none';
  document.getElementById('answersDetail').style.display = 'none';
  showPage('homePage');
}

// ===== LOADING & INIT =====
window.addEventListener('DOMContentLoaded', () => {
  initParticles();
  setTimeout(() => {
    const loader = document.getElementById('loadingScreen');
    loader.classList.add('hidden');
    setTimeout(() => { loader.style.display = 'none'; }, 800);
    showPage('homePage');
  }, 2500);
});
