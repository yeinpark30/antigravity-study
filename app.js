/* ==========================================================================
   차이니즈 마스터 (Chinese Master) 전용 JavaScript 소스코드
   기획: 고려대학교 중어중문학과 박예인
   기능: SPA 뷰 제어, TTS 발음 재생, 3D 플래시 카드, 성조 퀴즈, 오답노트(localStorage)
   ========================================================================== */

// 1. 단어 데이터셋 정의 (HSK 1급 20개, HSK 2급 20개)
const HSK_WORDS = [
  // --- HSK 1급 (20개) ---
  { id: "HSK1_001", level: "1", hanzi: "苹果", pinyin: "píngguǒ", basePinyin: "pingguo", tones: [2, 3], meaning: "사과" },
  { id: "HSK1_002", level: "1", hanzi: "爸爸", pinyin: "bàba", basePinyin: "baba", tones: [4, 5], meaning: "아빠" },
  { id: "HSK1_003", level: "1", hanzi: "妈妈", pinyin: "māma", basePinyin: "mama", tones: [1, 5], meaning: "엄마" },
  { id: "HSK1_004", level: "1", hanzi: "谢谢", pinyin: "xièxie", basePinyin: "xiexie", tones: [4, 5], meaning: "고맙다" },
  { id: "HSK1_005", level: "1", hanzi: "不客气", pinyin: "búkèqi", basePinyin: "bukeqi", tones: [2, 4, 5], meaning: "천만에요" },
  { id: "HSK1_006", level: "1", hanzi: "再见", pinyin: "zàijiàn", basePinyin: "zaijian", tones: [4, 4], meaning: "작별 인사, 또 만나요" },
  { id: "HSK1_007", level: "1", hanzi: "老师", pinyin: "lǎoshī", basePinyin: "laoshi", tones: [3, 1], meaning: "선생님" },
  { id: "HSK1_008", level: "1", hanzi: "学生", pinyin: "xuéshēng", basePinyin: "xuesheng", tones: [2, 5], meaning: "학생" },
  { id: "HSK1_009", level: "1", hanzi: "汉语", pinyin: "hànyǔ", basePinyin: "hanyu", tones: [4, 3], meaning: "중국어" },
  { id: "HSK1_010", level: "1", hanzi: "医生", pinyin: "yīshēng", basePinyin: "yisheng", tones: [1, 1], meaning: "의사" },
  { id: "HSK1_011", level: "1", hanzi: "医院", pinyin: "yīyuàn", basePinyin: "yiyuan", tones: [1, 4], meaning: "병원" },
  { id: "HSK1_012", level: "1", hanzi: "星期", pinyin: "xīngqī", basePinyin: "xingqi", tones: [1, 1], meaning: "요일" },
  { id: "HSK1_013", level: "1", hanzi: "昨天", pinyin: "zuótiān", basePinyin: "zuotian", tones: [2, 1], meaning: "어제" },
  { id: "HSK1_014", level: "1", hanzi: "今天", pinyin: "jīntiān", basePinyin: "jintian", tones: [1, 1], meaning: "오늘" },
  { id: "HSK1_015", level: "1", hanzi: "明天", pinyin: "míngtiān", basePinyin: "mingtian", tones: [2, 1], meaning: "내일" },
  { id: "HSK1_016", level: "1", hanzi: "谁", pinyin: "shéi", basePinyin: "shei", tones: [2], meaning: "누구" },
  { id: "HSK1_017", level: "1", hanzi: "多少", pinyin: "duōshao", basePinyin: "duoshao", tones: [1, 5], meaning: "얼마, 몇" },
  { id: "HSK1_018", level: "1", hanzi: "名字", pinyin: "míngzi", basePinyin: "mingzi", tones: [2, 5], meaning: "이름" },
  { id: "HSK1_019", level: "1", hanzi: "衣服", pinyin: "yīfu", basePinyin: "yifu", tones: [1, 5], meaning: "옷" },
  { id: "HSK1_020", level: "1", hanzi: "飞机", pinyin: "fēijī", basePinyin: "feiji", tones: [1, 1], meaning: "비행기" },
  
  // --- HSK 2급 (20개) ---
  { id: "HSK2_001", level: "2", hanzi: "唱歌", pinyin: "chànggē", basePinyin: "changge", tones: [4, 1], meaning: "노래하다" },
  { id: "HSK2_002", level: "2", hanzi: "跳舞", pinyin: "tiàowǔ", basePinyin: "tiaowu", tones: [4, 3], meaning: "춤추다" },
  { id: "HSK2_003", level: "2", hanzi: "跑步", pinyin: "pǎobù", basePinyin: "paobu", tones: [3, 4], meaning: "달리다" },
  { id: "HSK2_004", level: "2", hanzi: "旅游", pinyin: "lǚyóu", basePinyin: "lvyou", tones: [3, 2], meaning: "여행하다" },
  { id: "HSK2_005", level: "2", hanzi: "运动", pinyin: "yùndòng", basePinyin: "yundong", tones: [4, 4], meaning: "운동하다" },
  { id: "HSK2_006", level: "2", hanzi: "身体", pinyin: "shēntǐ", basePinyin: "shenti", tones: [1, 3], meaning: "몸, 건강" },
  { id: "HSK2_007", level: "2", hanzi: "眼睛", pinyin: "yǎnjing", basePinyin: "yanjing", tones: [3, 5], meaning: "눈" },
  { id: "HSK2_008", level: "2", hanzi: "鸡蛋", pinyin: "jīdàn", basePinyin: "jidan", tones: [1, 4], meaning: "계란" },
  { id: "HSK2_009", level: "2", hanzi: "牛奶", pinyin: "niúnǎi", basePinyin: "niunai", tones: [2, 3], meaning: "우유" },
  { id: "HSK2_010", level: "2", hanzi: "咖啡", pinyin: "kāfēi", basePinyin: "kafei", tones: [1, 1], meaning: "커피" },
  { id: "HSK2_011", level: "2", hanzi: "手机", pinyin: "shǒujī", basePinyin: "shouji", tones: [3, 1], meaning: "휴대폰" },
  { id: "HSK2_012", level: "2", hanzi: "报纸", pinyin: "bàozhǐ", basePinyin: "baozhi", tones: [4, 3], meaning: "신문" },
  { id: "HSK2_013", level: "2", hanzi: "准备", pinyin: "zhǔnbèi", basePinyin: "zhunbei", tones: [3, 4], meaning: "준비하다" },
  { id: "HSK2_014", level: "2", hanzi: "介绍", pinyin: "jièshào", basePinyin: "jieshao", tones: [4, 4], meaning: "소개하다" },
  { id: "HSK2_015", level: "2", hanzi: "帮助", pinyin: "bāngzhù", basePinyin: "bangzhu", tones: [1, 4], meaning: "돕다" },
  { id: "HSK2_016", level: "2", hanzi: "便宜", pinyin: "piányi", basePinyin: "pianyi", tones: [2, 5], meaning: "싸다" },
  { id: "HSK2_017", level: "2", hanzi: "贵", pinyin: "guì", basePinyin: "gui", tones: [4], meaning: "비싸다" },
  { id: "HSK2_018", level: "2", hanzi: "晴", pinyin: "qíng", basePinyin: "qing", tones: [2], meaning: "맑다" },
  { id: "HSK2_019", level: "2", hanzi: "阴", pinyin: "yīn", basePinyin: "yin", tones: [1], meaning: "흐리다" },
  { id: "HSK2_020", level: "2", hanzi: "方便", pinyin: "fāngbiàn", basePinyin: "fangbian", tones: [1, 4], meaning: "편리하다" }
];

// 2. 애플리케이션 상태 관리 변수
let currentLevel = "all"; // HSK 필터: "all", "1", "2"
let wrongWords = []; // 오답 노트에 저장된 단어들

// 모드별 상태 변수
let flashcardsState = {
  wordsList: [],
  currentIndex: 0,
  isFlipped: false,
  isWrongNotesMode: false
};

let quizState = {
  questionsList: [],
  currentIndex: 0,
  score: 0,
  correctCount: 0,
  totalQuestions: 5,
  isAnswered: false,
  correctChoiceIndex: -1,
  isWrongNotesMode: false
};

// 3. 브라우저 로딩 시 초기화
document.addEventListener("DOMContentLoaded", () => {
  initWrongWords();
  initSpeechSynthesis();
  bindEvents();
});

// 4. 오답 노트 관리 (localStorage)
function initWrongWords() {
  const stored = localStorage.getItem("wrong_words_db");
  if (stored) {
    try {
      wrongWords = JSON.parse(stored);
    } catch (e) {
      wrongWords = [];
    }
  } else {
    wrongWords = [];
  }
  updateWrongBadge();
}

function saveWrongWords() {
  localStorage.setItem("wrong_words_db", JSON.stringify(wrongWords));
  updateWrongBadge();
}

function addWrongWord(word) {
  if (!wrongWords.some(w => w.id === word.id)) {
    wrongWords.push(word);
    saveWrongWords();
    return true;
  }
  return false;
}

function removeWrongWord(wordId) {
  const index = wrongWords.findIndex(w => w.id === wordId);
  if (index !== -1) {
    wrongWords.splice(index, 1);
    saveWrongWords();
    return true;
  }
  return false;
}

function clearAllWrongWords() {
  if (confirm("정말로 오답 노트를 완전히 비우시겠습니까?")) {
    wrongWords = [];
    saveWrongWords();
    renderWrongWordsTable();
  }
}

function updateWrongBadge() {
  const count = wrongWords.length;
  document.getElementById("wrong-count-badge").textContent = count;
  const wrongCountTextEl = document.getElementById("wrong-count-text");
  if (wrongCountTextEl) wrongCountTextEl.textContent = count;
}

// 5. 음성 합성 (TTS) 헬퍼 함수
let speakVoice = null;

function initSpeechSynthesis() {
  if ('speechSynthesis' in window) {
    // 목소리가 로드되는 이벤트를 감지하여 미리 캐싱
    window.speechSynthesis.onvoiceschanged = () => {
      const voices = window.speechSynthesis.getVoices();
      // 중국어 목소리 우선 매칭 (zh-CN)
      speakVoice = voices.find(voice => voice.lang.includes("zh") || voice.lang.includes("ZH"));
    };
  }
}

function speakChinese(text) {
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel(); // 말하고 있는 것이 있다면 취소
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "zh-CN";
    
    // 만약 사전에 캐싱된 중국어 목소리가 있다면 적용
    if (speakVoice) {
      utterance.voice = speakVoice;
    } else {
      const voices = window.speechSynthesis.getVoices();
      const voice = voices.find(v => v.lang.includes("zh") || v.lang.includes("ZH"));
      if (voice) utterance.voice = voice;
    }
    
    window.speechSynthesis.speak(utterance);
  } else {
    console.warn("TTS 기능이 지원되지 않는 브라우저입니다.");
  }
}

// 6. SPA 뷰 전환 핸들러
function switchView(targetViewId) {
  // 모든 뷰 숨김
  document.querySelectorAll(".app-view").forEach(view => {
    view.classList.remove("active");
  });
  // 타겟 뷰 표시
  const targetView = document.getElementById(targetViewId);
  if (targetView) {
    targetView.classList.add("active");
  }

  // 네비게이션 액티브 탭 동기화
  document.querySelectorAll(".nav-btn").forEach(btn => {
    btn.classList.remove("active");
    if (btn.getAttribute("data-target") === targetViewId) {
      btn.classList.add("active");
    }
  });

  // 홈 뷰를 띄울 때 헤더 메뉴 바 활성화 동기화
  if (targetViewId === "home-view") {
    document.getElementById("nav-btn-home").classList.add("active");
  }

  // 뷰 전환 시 추가 초기화 액션
  if (targetViewId === "words-view") {
    renderWordsList();
  } else if (targetViewId === "wrong-notes-view") {
    renderWrongWordsTable();
  }
}

// 7. 이벤트 바인딩
function bindEvents() {
  // 로고 및 홈 버튼 클릭
  document.getElementById("btn-logo-home").addEventListener("click", () => switchView("home-view"));
  document.getElementById("nav-btn-home").addEventListener("click", () => switchView("home-view"));
  
  // 네비게이션 메뉴 클릭
  document.getElementById("nav-btn-words").addEventListener("click", () => switchView("words-view"));
  document.getElementById("nav-btn-wrong").addEventListener("click", () => switchView("wrong-notes-view"));

  // 홈 메뉴 카드 이동
  document.getElementById("menu-to-words").addEventListener("click", () => switchView("words-view"));
  document.getElementById("menu-to-flashcards").addEventListener("click", () => startFlashcards(false));
  document.getElementById("menu-to-quiz").addEventListener("click", () => setupQuizScreen());
  document.getElementById("menu-to-wrong").addEventListener("click", () => switchView("wrong-notes-view"));

  // 뒤로 가기 버튼들
  document.querySelectorAll(".btn-to-home").forEach(btn => {
    btn.addEventListener("click", () => switchView("home-view"));
  });

  // 급수 선택 버튼 클릭
  document.querySelectorAll(".level-btn").forEach(btn => {
    btn.addEventListener("click", (e) => {
      document.querySelectorAll(".level-btn").forEach(b => b.classList.remove("active"));
      e.target.classList.add("active");
      currentLevel = e.target.getAttribute("data-level");
    });
  });

  // 단어 검색 필터
  document.getElementById("words-search").addEventListener("input", (e) => {
    renderWordsList(e.target.value.trim());
  });

  // 3D 플래시 카드 뒤집기
  document.getElementById("flashcard-trigger").addEventListener("click", () => {
    const card = document.getElementById("flashcard-element");
    card.classList.toggle("flipped");
    flashcardsState.isFlipped = card.classList.contains("flipped");
    
    // 카드를 뒤집어서 병음이 보일 때 소리를 자동으로 읽어줌 (학습 편의 향상)
    if (flashcardsState.isFlipped) {
      const activeWord = flashcardsState.wordsList[flashcardsState.currentIndex];
      speakChinese(activeWord.hanzi);
    }
  });

  // 플래시 카드 🔊 발음 재생 버튼
  document.getElementById("flash-tts-btn").addEventListener("click", (e) => {
    e.stopPropagation(); // 카드 플립 트리거 방지
    const activeWord = flashcardsState.wordsList[flashcardsState.currentIndex];
    speakChinese(activeWord.hanzi);
  });

  // 플래시 카드 - 알아요/모르겠어요
  document.getElementById("btn-flash-know").addEventListener("click", () => handleFlashcardChoice(true));
  document.getElementById("btn-flash-dontknow").addEventListener("click", () => handleFlashcardChoice(false));

  // 플래시 카드 - 이전/건너뛰기
  document.getElementById("btn-flash-prev").addEventListener("click", () => navigateFlashcard(-1));
  document.getElementById("btn-flash-next").addEventListener("click", () => navigateFlashcard(1));

  // 퀴즈 시작 버튼
  document.getElementById("btn-start-quiz").addEventListener("click", startQuizGame);
  
  // 퀴즈 발음 듣기
  document.getElementById("quiz-tts-btn").addEventListener("click", () => {
    const qWord = quizState.questionsList[quizState.currentIndex];
    speakChinese(qWord.hanzi);
  });

  // 퀴즈 보기 선택 버튼들
  document.querySelectorAll(".choice-btn").forEach(btn => {
    btn.addEventListener("click", (e) => {
      if (quizState.isAnswered) return;
      const choiceIdx = parseInt(e.target.getAttribute("data-choice")) - 1;
      submitQuizAnswer(choiceIdx);
    });
  });

  // 퀴즈 피드백 - 다음 문제 버튼
  document.getElementById("btn-quiz-next").addEventListener("click", loadNextQuizQuestion);

  // 퀴즈 완료 결과창 - 다시 풀기/오답 복습
  document.getElementById("btn-quiz-retry").addEventListener("click", startQuizGame);
  document.getElementById("btn-quiz-to-wrong").addEventListener("click", () => switchView("wrong-notes-view"));

  // 오답 노트 액션 버튼들
  document.getElementById("btn-wrong-flashcards").addEventListener("click", () => startFlashcards(true));
  document.getElementById("btn-wrong-quiz").addEventListener("click", startWrongQuizGame);
  document.getElementById("btn-wrong-clear-all").addEventListener("click", clearAllWrongWords);
}

// 8. [단어장 조회] 기능 구현
function renderWordsList(query = "") {
  const container = document.getElementById("words-list-container");
  container.innerHTML = "";
  
  // HSK 레벨 필터링
  let filtered = HSK_WORDS;
  if (currentLevel !== "all") {
    filtered = HSK_WORDS.filter(w => w.level === currentLevel);
  }

  // 제목 갱신
  document.getElementById("words-title").textContent = `단어장 학습 (HSK ${currentLevel === "all" ? "전체" : currentLevel + "급"})`;

  // 검색 쿼리 필터링
  if (query) {
    const q = query.toLowerCase();
    filtered = filtered.filter(w => 
      w.hanzi.includes(q) || 
      w.basePinyin.toLowerCase().includes(q) || 
      w.pinyin.toLowerCase().includes(q) || 
      w.meaning.includes(q)
    );
  }

  if (filtered.length === 0) {
    container.innerHTML = `<div class="empty-state" style="display:flex; grid-column: 1 / -1;">
      <div class="empty-icon">🔍</div>
      <h3>검색 결과가 없습니다.</h3>
      <p>단어 철자나 한국어 뜻을 다시 한번 확인해보세요.</p>
    </div>`;
    return;
  }

  filtered.forEach(word => {
    const card = document.createElement("div");
    card.className = "word-card";
    
    // 카드 내용 템플릿
    card.innerHTML = `
      <div class="word-card-header">
        <span class="word-level-badge">HSK ${word.level}급</span>
        <button class="tts-icon-btn" title="발음 재생">🔊 듣기</button>
      </div>
      <div class="word-hanzi">${word.hanzi}</div>
      <div class="word-pinyin-container">
        <span class="word-pinyin">${word.pinyin}</span>
      </div>
      <div class="word-meaning">${word.meaning}</div>
    `;

    // 발음 듣기 이벤트 바인딩
    card.querySelector(".tts-icon-btn").addEventListener("click", () => {
      speakChinese(word.hanzi);
    });

    container.appendChild(card);
  });
}

// 9. [3D 플래시 카드] 기능 구현
function startFlashcards(wrongNotesMode = false) {
  flashcardsState.isWrongNotesMode = wrongNotesMode;
  
  let sourceList = HSK_WORDS;
  let titleText = `플래시 카드 (HSK ${currentLevel === "all" ? "전체" : currentLevel + "급"})`;
  
  if (wrongNotesMode) {
    sourceList = wrongWords;
    titleText = "오답 노트 플래시 카드";
  } else if (currentLevel !== "all") {
    sourceList = HSK_WORDS.filter(w => w.level === currentLevel);
  }

  if (sourceList.length === 0) {
    alert(wrongNotesMode ? "오답 노트가 비어 있어 학습을 시작할 수 없습니다!" : "학습 가능한 단어가 없습니다.");
    return;
  }

  // 단어 무작위 셔플 복사본
  flashcardsState.wordsList = [...sourceList].sort(() => Math.random() - 0.5);
  flashcardsState.currentIndex = 0;
  
  // 뷰 전환
  document.getElementById("flashcards-title").textContent = titleText;
  switchView("flashcards-view");
  loadFlashcard();
}

function loadFlashcard() {
  const state = flashcardsState;
  const word = state.wordsList[state.currentIndex];
  
  // 3D 플립 카드 강제 초기화 (앞면으로)
  const card = document.getElementById("flashcard-element");
  card.classList.remove("flipped");
  state.isFlipped = false;

  // 텍스트 매핑
  document.getElementById("flash-hanzi").textContent = word.hanzi;
  document.getElementById("flash-back-hanzi").textContent = word.hanzi;
  document.getElementById("flash-pinyin").textContent = word.pinyin;
  document.getElementById("flash-meaning").textContent = word.meaning;
  
  // 성조 포맷팅 (예: 2, 3 -> 2성, 3성)
  const toneText = word.tones.map(t => t === 5 ? "경성" : `${t}성`).join(", ");
  document.getElementById("flash-tones").textContent = toneText;

  // 진척도 게이지 및 숫자 업데이트
  const total = state.wordsList.length;
  const current = state.currentIndex + 1;
  const progressPercent = (current / total) * 100;
  
  document.getElementById("flash-progress-inner").style.width = `${progressPercent}%`;
  document.getElementById("flash-progress-text").textContent = `${current} / ${total}`;

  // 오답노트 모드일 때는 버튼 라벨링 다르게 구성
  const btnDontknow = document.getElementById("btn-flash-dontknow");
  const btnKnow = document.getElementById("btn-flash-know");
  
  if (state.isWrongNotesMode) {
    btnDontknow.textContent = "아직 헷갈려요 ❌";
    btnKnow.textContent = "다 외웠어요 (삭제) ⭕";
  } else {
    btnDontknow.textContent = "모르겠어요 ❌";
    btnKnow.textContent = "알아요 ⭕";
  }
}

function handleFlashcardChoice(isKnow) {
  const state = flashcardsState;
  const currentWord = state.wordsList[state.currentIndex];

  if (state.isWrongNotesMode) {
    if (isKnow) {
      // 오답 복습 중이고 다 외웠다고 판단한 경우 -> 오답 노트에서 실시간 제거
      removeWrongWord(currentWord.id);
    }
  } else {
    if (!isKnow) {
      // 일반 모드에서 모름 선택 시 -> 오답 노트에 추가
      addWrongWord(currentWord);
    }
  }

  // 다음 카드로 이동
  navigateFlashcard(1);
}

function navigateFlashcard(direction) {
  const state = flashcardsState;
  const total = state.wordsList.length;
  
  state.currentIndex += direction;
  
  if (state.currentIndex >= total) {
    // 모든 카드 학습 완료
    alert("학습이 완료되었습니다! 첫 화면으로 이동합니다.");
    switchView("home-view");
  } else if (state.currentIndex < 0) {
    state.currentIndex = 0; // 첫 카드 이전으론 이동 불가
  } else {
    loadFlashcard();
  }
}

// 10. [성조 퀴즈] 기능 구현
function setupQuizScreen() {
  switchView("quiz-view");
  // 초기 게임 셋업 화면 켜고 나머지 숨김
  document.getElementById("quiz-setup-box").classList.remove("hidden");
  document.getElementById("quiz-play-box").classList.add("hidden");
  document.getElementById("quiz-result-box").classList.add("hidden");
}

function startQuizGame() {
  quizState.isWrongNotesMode = false;
  
  let sourceList = HSK_WORDS;
  if (currentLevel !== "all") {
    sourceList = HSK_WORDS.filter(w => w.level === currentLevel);
  }

  const countSelect = document.getElementById("quiz-question-count");
  const requestedCount = parseInt(countSelect.value);
  
  // 가용한 최대 단어 수 확보
  const finalCount = Math.min(requestedCount, sourceList.length);
  
  quizState.totalQuestions = finalCount;
  // 단어 풀 구축 및 무작위 샘플링
  quizState.questionsList = [...sourceList].sort(() => Math.random() - 0.5).slice(0, finalCount);
  
  initQuizStatsAndPlay();
}

function startWrongQuizGame() {
  quizState.isWrongNotesMode = true;
  
  if (wrongWords.length === 0) {
    alert("오답 노트가 비어 있어서 퀴즈를 진행할 수 없습니다!");
    return;
  }

  // 오답 전체를 가지고 퀴즈 문제로 삼기 (최대 10개)
  const finalCount = Math.min(10, wrongWords.length);
  quizState.totalQuestions = finalCount;
  quizState.questionsList = [...wrongWords].sort(() => Math.random() - 0.5).slice(0, finalCount);
  
  switchView("quiz-view");
  initQuizStatsAndPlay();
}

function initQuizStatsAndPlay() {
  quizState.currentIndex = 0;
  quizState.score = 0;
  quizState.correctCount = 0;
  quizState.isAnswered = false;

  document.getElementById("quiz-setup-box").classList.add("hidden");
  document.getElementById("quiz-result-box").classList.add("hidden");
  document.getElementById("quiz-play-box").classList.remove("hidden");

  loadQuizQuestion();
}

// 4지선다 성조 보기 생성 알고리즘
function generateQuizChoices(correctTones) {
  const n = correctTones.length;
  
  function formatTones(tonesList) {
    return tonesList.map(t => t === 5 ? "경성" : `${t}성`).join(", ");
  }

  const correctStr = formatTones(correctTones);
  const options = new Set([correctStr]);
  
  const maxAttempts = 100;
  let attempts = 0;
  
  // 중복이 없고 정답이 포함된 4개 보기가 모일 때까지 무작위 조합 생성
  while (options.size < 4 && attempts < maxAttempts) {
    attempts++;
    const cand = Array.from({ length: n }, () => Math.floor(Math.random() * 5) + 1); // 1~5성
    options.add(formatTones(cand));
  }
  
  const choicesList = Array.from(options);
  // 보기 무작위 셔플
  choicesList.sort(() => Math.random() - 0.5);
  
  const correctIndex = choicesList.indexOf(correctStr);
  return { choicesList, correctIndex };
}

function loadQuizQuestion() {
  const state = quizState;
  state.isAnswered = false;
  
  const word = state.questionsList[state.currentIndex];
  
  // 해설 및 결과창 초기 숨김
  document.getElementById("quiz-feedback-box").classList.add("hidden");

  // 질문 한자 및 기본 힌트 세팅
  document.getElementById("quiz-hanzi").textContent = word.hanzi;
  document.getElementById("quiz-meaning").textContent = `뜻: ${word.meaning}`;
  document.getElementById("quiz-pinyin").textContent = `기본 병음: ${word.basePinyin}`;

  // 프로그레스바 및 점수 표시 업데이트
  const current = state.currentIndex + 1;
  const progressPercent = (current / state.totalQuestions) * 100;
  document.getElementById("quiz-progress-inner").style.width = `${progressPercent}%`;
  document.getElementById("quiz-progress-text").textContent = `문제 ${current} / ${state.totalQuestions}`;
  document.getElementById("quiz-current-score").textContent = `점수: ${state.score}점`;

  // 4지선다 보기 세팅
  const { choicesList, correctIndex } = generateQuizChoices(word.tones);
  state.correctChoiceIndex = correctIndex;

  const choicesContainer = document.getElementById("quiz-choices-container");
  choicesContainer.innerHTML = "";

  choicesList.forEach((choice, idx) => {
    const btn = document.createElement("button");
    btn.className = "choice-btn";
    btn.setAttribute("data-choice", idx + 1);
    btn.textContent = `${idx + 1}) ${choice}`;
    btn.addEventListener("click", () => submitQuizAnswer(idx));
    choicesContainer.appendChild(btn);
  });
  
  // 로딩 시 자동으로 해당 단어 중국어 발음을 한 번 재생하여 퀴즈 몰입도 향상
  speakChinese(word.hanzi);
}

function submitQuizAnswer(choiceIdx) {
  const state = quizState;
  state.isAnswered = true;
  
  const word = state.questionsList[state.currentIndex];
  const buttons = document.querySelectorAll("#quiz-choices-container .choice-btn");
  
  // 버튼 비활성화 처리
  buttons.forEach(btn => btn.setAttribute("disabled", "true"));

  const feedbackBox = document.getElementById("quiz-feedback-box");
  const feedbackStatus = document.getElementById("quiz-feedback-status");
  const feedbackDesc = document.getElementById("quiz-feedback-desc");

  // 채점
  if (choiceIdx === state.correctChoiceIndex) {
    // 정답
    buttons[choiceIdx].classList.add("correct");
    state.correctCount++;
    const pointsPerQuestion = Math.round(100 / state.totalQuestions);
    state.score = Math.min(100, state.score + pointsPerQuestion);
    
    feedbackStatus.textContent = "정답입니다! 🎉";
    feedbackStatus.style.color = "#10b981";
    feedbackDesc.innerHTML = `정확한 병음 표기는 <strong>${word.pinyin}</strong> 입니다.`;
    
    // 오답 모드인 경우 정답 시 오답 노트에서 해제 선택 모달 대응
    if (state.isWrongNotesMode) {
      // UX 간소화를 위해 맞춘 문제의 경우 오답 노트에서 실시간 즉시 삭제 처리
      removeWrongWord(word.id);
      feedbackDesc.innerHTML += `<br><span style="color:#a855f7; font-size:12px;">(외운 단어로 판단되어 오답 노틀에서 제외되었습니다.)</span>`;
    }
  } else {
    // 오답
    buttons[choiceIdx].classList.add("incorrect");
    buttons[state.correctChoiceIndex].classList.add("correct"); // 정답 버튼도 같이 보여줌
    
    feedbackStatus.textContent = "틀렸습니다! 😢";
    feedbackStatus.style.color = "#ef4444";
    feedbackDesc.innerHTML = `정답은 <strong>${buttons[state.correctChoiceIndex].textContent.substring(3)}</strong> 입니다. (실제 병음: <strong>${word.pinyin}</strong>)`;
    
    // 일반 모드에서 오답 시 오답 노트 자동 저장
    if (!state.isWrongNotesMode) {
      addWrongWord(word);
    }
  }

  // 발음 재생 (사용자가 한 번 더 귀로 기억하도록 들려줌)
  speakChinese(word.hanzi);
  
  // 결과창 활성화
  feedbackBox.classList.remove("hidden");
}

function loadNextQuizQuestion() {
  const state = quizState;
  state.currentIndex++;
  
  if (state.currentIndex >= state.totalQuestions) {
    // 모든 퀴즈가 종료됨
    showQuizResult();
  } else {
    loadQuizQuestion();
  }
}

function showQuizResult() {
  document.getElementById("quiz-play-box").classList.add("hidden");
  
  const resultBox = document.getElementById("quiz-result-box");
  resultBox.classList.remove("hidden");

  // 이모지 및 점수 연출
  const finalScore = quizState.score;
  document.getElementById("quiz-final-score").textContent = `${finalScore}점`;
  document.getElementById("quiz-final-count").textContent = `${quizState.correctCount} / ${quizState.totalQuestions}`;

  const emojiEl = document.getElementById("quiz-result-emoji");
  if (finalScore === 100) {
    emojiEl.textContent = "👑";
  } else if (finalScore >= 80) {
    emojiEl.textContent = "🏆";
  } else if (finalScore >= 50) {
    emojiEl.textContent = "⭐";
  } else {
    emojiEl.textContent = "📚";
  }
}

// 11. [오답 노트] 관리 화면 렌더링
function renderWrongWordsTable() {
  const tbody = document.getElementById("wrong-words-table-body");
  const emptyState = document.getElementById("wrong-empty-state");
  const table = document.querySelector(".wrong-table");

  tbody.innerHTML = "";

  if (wrongWords.length === 0) {
    emptyState.style.display = "flex";
    table.style.display = "none";
    return;
  }

  emptyState.style.display = "none";
  table.style.display = "table";

  wrongWords.forEach(word => {
    const tr = document.createElement("tr");
    
    // 성조 변환
    const toneText = word.tones.map(t => t === 5 ? "경성" : `${t}성`).join(", ");

    tr.innerHTML = `
      <td><span class="hanzi-col">${word.hanzi}</span></td>
      <td><span class="pinyin-col">${word.pinyin}</span></td>
      <td><span class="tone-badge">${toneText}</span></td>
      <td>${word.meaning}</td>
      <td><button class="tts-icon-btn speak-row-btn">🔊 재생</button></td>
      <td><button class="delete-btn del-row-btn">삭제</button></td>
    `;

    // 행별 발음 및 삭제 이벤트 바인딩
    tr.querySelector(".speak-row-btn").addEventListener("click", () => {
      speakChinese(word.hanzi);
    });

    tr.querySelector(".del-row-btn").addEventListener("click", () => {
      if (confirm(`[${word.hanzi}] 단어를 오답 노트에서 삭제하시겠습니까?`)) {
        removeWrongWord(word.id);
        renderWrongWordsTable();
      }
    });

    tbody.appendChild(tr);
  });
}
