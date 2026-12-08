/* =============================================================
   도경이 놀이 학습지 · 콘텐츠 데이터
   1~10권 워크북(한글·수·영어·사계절·우주·안전 등)을 인터랙티브로 옮긴 자료
   ============================================================= */

/* ── 영역(진도 계산 단위) ───────────────────────────────── */
const AREAS = {
  hg:    { name: '낱말 쓰기',      group: '한글',      emoji: '🖍️' },
  hg2:   { name: '받침 낱말',      group: '한글',      emoji: '🔤' },
  hg3:   { name: '겹받침 낱말',    group: '한글',      emoji: '✨' },
  hg4:   { name: '쌍자음',         group: '한글',      emoji: '🍓' },
  hgq:   { name: '낱말 문제',      group: '한글',      emoji: '📖' },
  hgo:   { name: '가나다 순서',    group: '한글',      emoji: '🔠' },

  num:    { name: '세기·더하기',   group: '수학',      emoji: '🔢' },
  num20:  { name: '1~20 세기',     group: '수학',      emoji: '🐟' },
  num2:   { name: '두 자리 수',    group: '수학',      emoji: '➕' },
  num100: { name: '100 수판',      group: '수학',      emoji: '💯' },
  money:  { name: '우리 돈',       group: '수학',      emoji: '🪙' },
  make10: { name: '10 만들기',     group: '수학',      emoji: '🔟' },
  skip:   { name: '뛰어 세기',     group: '수학',      emoji: '🐇' },

  clock:   { name: '시계 보기',    group: '시계·생각', emoji: '⏰' },
  opp:     { name: '반대말',       group: '시계·생각', emoji: '🙃' },
  pattern: { name: '규칙 찾기',    group: '시계·생각', emoji: '🔺' },
  measure: { name: '길이·무게',    group: '시계·생각', emoji: '📏' },
  seq:     { name: '이야기 순서',  group: '시계·생각', emoji: '🌱' },

  season:  { name: '사계절',       group: '자연·탐구', emoji: '🍂' },
  bug:     { name: '곤충·바다',    group: '자연·탐구', emoji: '🐞' },
  weather: { name: '날씨',         group: '자연·탐구', emoji: '🌧️' },
  feel:    { name: '내 마음',      group: '자연·탐구', emoji: '😊' },
  korea:   { name: '우리나라',     group: '자연·탐구', emoji: '🇰🇷' },
  world:   { name: '세계 인사',    group: '자연·탐구', emoji: '🌍' },

  abc:   { name: '알파벳 쓰기',    group: '영어',      emoji: '🔤' },
  match: { name: '그림·낱말 짝',   group: '영어',      emoji: '🍎' },
  abcq:  { name: '대소문자',       group: '영어',      emoji: '🅰️' },

  dino:  { name: '공룡',           group: '탐험',      emoji: '🦖' },
  space: { name: '우주',           group: '탐험',      emoji: '🚀' },
  job:   { name: '직업',           group: '탐험',      emoji: '👩‍🚒' },
  music: { name: '악기',           group: '탐험',      emoji: '🥁' },
  safe:  { name: '생활 안전',      group: '탐험',      emoji: '🚦' },
  g1:    { name: '1학년 미리보기', group: '탐험',      emoji: '🎒' },

  maze:  { name: '미로',           group: '미로·도장', emoji: '🗺️' },
  vol:   { name: '1~10권 완주',    group: '미로·도장', emoji: '📚' }
};

/* 탭 구성 (홈 + 8개 영역) */
const TABS = [
  { key: 'home',    label: '홈',            emoji: '🏠' },
  { key: 'hangeul', label: '한글 쓰기',     emoji: '🖍️' },
  { key: 'number',  label: '숫자 놀이',     emoji: '🔢' },
  { key: 'clock',   label: '시계·생각',     emoji: '⏰' },
  { key: 'nature',  label: '자연·탐구',     emoji: '🌱' },
  { key: 'abc',     label: '영어 ABC',      emoji: '🔤' },
  { key: 'explore', label: '공룡·탐험',     emoji: '🦖' },
  { key: 'maze',    label: '미로·도장판',   emoji: '🗺️' },
  { key: 'books',   label: '1~10권',        emoji: '📚' }
];

/* ── 쓰기(따라쓰기) 낱말 ────────────────────────────────── */
const WRITE_GROUPS = [
  {
    area: 'hg', title: '낱말 · 자음 쓰기', note: '점선을 따라 쓱싹쓱싹',
    items: [
      { id: 'dino',    word: '공룡',   emoji: '🦕', hint: '크앙! 공룡' },
      { id: 'lion',    word: '사자',   emoji: '🦁', hint: '어흥! 사자' },
      { id: 'fire',    word: '소방차', emoji: '🚒', hint: '삐뽀삐뽀' },
      { id: 'rocket',  word: '우주선', emoji: '🚀', hint: '슈웅!' },
      { id: 'apple',   word: '사과',   emoji: '🍎', hint: '빨간 사과' },
      { id: 'banana',  word: '바나나', emoji: '🍌', hint: '노란 바나나' },
      { id: 'rainbow', word: '무지개', emoji: '🌈', hint: '비 온 뒤 하늘' },
      { id: 'dokyung', word: '도경',   emoji: '🧒', hint: '내 이름' },
      { id: 'g',       word: 'ㄱ',     emoji: '🦒', hint: '기린 ㄱ' },
      { id: 'n',       word: 'ㄴ',     emoji: '🦋', hint: '나비 ㄴ' },
      { id: 'd',       word: 'ㄷ',     emoji: '🐿️', hint: '다람쥐 ㄷ' },
      { id: 'm',       word: 'ㅁ',     emoji: '🎩', hint: '모자 ㅁ' }
    ]
  },
  {
    area: 'hg2', title: '받침 있는 낱말', note: '받침 자리를 손가락으로 짚어 봐요',
    items: [
      { id: 'byeol', word: '별',  emoji: '⭐', batchim: 'ㄹ', hint: '밤하늘에 반짝반짝' },
      { id: 'dal',   word: '달',  emoji: '🌙', batchim: 'ㄹ', hint: '동그란 달' },
      { id: 'gong',  word: '공',  emoji: '⚽', batchim: 'ㅇ', hint: '데굴데굴 공' },
      { id: 'jip',   word: '집',  emoji: '🏠', batchim: 'ㅂ', hint: '우리 집' },
      { id: 'kkot',  word: '꽃',  emoji: '🌸', batchim: 'ㅊ', hint: '활짝 핀 꽃' },
      { id: 'son',   word: '손',  emoji: '✋', batchim: 'ㄴ', hint: '손을 번쩍' },
      { id: 'bal',   word: '발',  emoji: '🦶', batchim: 'ㄹ', hint: '발로 통통' },
      { id: 'bap',   word: '밥',  emoji: '🍚', batchim: 'ㅂ', hint: '냠냠 밥' },
      { id: 'chaek', word: '책',  emoji: '📚', batchim: 'ㄱ', hint: '재미있는 책' },
      { id: 'mul',   word: '물',  emoji: '💧', batchim: 'ㄹ', hint: '졸졸졸 물' },
      { id: 'bom',   word: '봄',  emoji: '🌷', batchim: 'ㅁ', hint: '따뜻한 봄' },
      { id: 'puppy', word: '강아지', emoji: '🐶', batchim: 'ㅇ', hint: '멍멍 강아지' }
    ]
  },
  {
    area: 'hg3', title: '겹받침 · 어려운 낱말', note: '소리 내어 읽고 천천히 써요',
    items: [
      { id: 'dak',    word: '닭',    emoji: '🐓', batchim: 'ㄺ', hint: '꼬꼬댁! 아침을 알려요' },
      { id: 'heuk',   word: '흙',    emoji: '🌱', batchim: 'ㄺ', hint: '씨앗이 사는 보들보들한 땅' },
      { id: 'sup',    word: '숲',    emoji: '🌳', batchim: 'ㅂ', hint: '나무가 가득한 수풀' },
      { id: 'byeolbit', word: '별빛', emoji: '✨', batchim: 'ㄹ', hint: '밤하늘에 반짝반짝' },
      { id: 'mujigae', word: '무지개', emoji: '🌈', batchim: 'ㄱ', hint: '비가 그친 뒤 하늘에 둥글게' },
      { id: 'library', word: '도서관', emoji: '📚', batchim: 'ㄴ', hint: '책이 가득한 조용한 집' }
    ]
  },
  {
    area: 'hg4', title: '쌍둥이 자음', note: 'ㄲ ㄸ ㅃ ㅆ ㅉ — 같은 자음을 두 번!',
    items: [
      { id: 'kkul',   word: '꿀',  emoji: '🍯', hint: '달콤한 꿀 (ㄲ)' },
      { id: 'ttalgi', word: '딸기', emoji: '🍓', hint: '빨간 딸기 (ㄸ)' },
      { id: 'ppang',  word: '빵',  emoji: '🍞', hint: '폭신폭신 빵 (ㅃ)' },
      { id: 'ssal',   word: '쌀',  emoji: '🌾', hint: '하얀 쌀 (ㅆ)' },
      { id: 'jjaek',  word: '짹짹', emoji: '🐦', hint: '새가 짹짹 (ㅉ)' }
    ]
  }
];

/* ── 알파벳 A~Z ─────────────────────────────────────────── */
const ABC_LETTERS = [
  { L: 'A', w: 'Apple',     ko: '사과',     e: '🍎' },
  { L: 'B', w: 'Ball',      ko: '공',       e: '⚽' },
  { L: 'C', w: 'Cat',       ko: '고양이',   e: '🐱' },
  { L: 'D', w: 'Dog',       ko: '강아지',   e: '🐶' },
  { L: 'E', w: 'Egg',       ko: '달걀',     e: '🥚' },
  { L: 'F', w: 'Fish',      ko: '물고기',   e: '🐟' },
  { L: 'G', w: 'Grape',     ko: '포도',     e: '🍇' },
  { L: 'H', w: 'Hat',       ko: '모자',     e: '🎩' },
  { L: 'I', w: 'Ice cream', ko: '아이스크림', e: '🍦' },
  { L: 'J', w: 'Juice',     ko: '주스',     e: '🧃' },
  { L: 'K', w: 'King',      ko: '왕',       e: '👑' },
  { L: 'L', w: 'Lion',      ko: '사자',     e: '🦁' },
  { L: 'M', w: 'Moon',      ko: '달',       e: '🌙' },
  { L: 'N', w: 'Nose',      ko: '코',       e: '👃' },
  { L: 'O', w: 'Orange',    ko: '오렌지',   e: '🍊' },
  { L: 'P', w: 'Panda',     ko: '판다',     e: '🐼' },
  { L: 'Q', w: 'Queen',     ko: '여왕',     e: '👸' },
  { L: 'R', w: 'Rabbit',    ko: '토끼',     e: '🐰' },
  { L: 'S', w: 'Sun',       ko: '해',       e: '☀️' },
  { L: 'T', w: 'Train',     ko: '기차',     e: '🚂' },
  { L: 'U', w: 'Umbrella',  ko: '우산',     e: '☂️' },
  { L: 'V', w: 'Violin',    ko: '바이올린', e: '🎻' },
  { L: 'W', w: 'Whale',     ko: '고래',     e: '🐳' },
  { L: 'X', w: 'Xylophone', ko: '실로폰',   e: '🎹' },
  { L: 'Y', w: 'Yo-yo',     ko: '요요',     e: '🪀' },
  { L: 'Z', w: 'Zebra',     ko: '얼룩말',   e: '🦓' }
];

/* 그림·낱말 짝짓기 (A~Z 중 6쌍) */
const MATCH_PAIRS = [
  { id: 'apple', w: 'apple', ko: '사과',   e: '🍎' },
  { id: 'cat',   w: 'cat',   ko: '고양이', e: '🐱' },
  { id: 'dog',   w: 'dog',   ko: '강아지', e: '🐶' },
  { id: 'fish',  w: 'fish',  ko: '물고기', e: '🐟' },
  { id: 'moon',  w: 'moon',  ko: '달',     e: '🌙' },
  { id: 'sun',   w: 'sun',   ko: '해',     e: '☀️' }
];

/* ── 퀴즈 세트 ──────────────────────────────────────────────
   각 항목: { id, kind, v(visual), ask, options[], answer }
   visual t: text | count | add | sub | cmp | money | seq | clock
   ──────────────────────────────────────────────────────── */
const QUIZ_SETS = [
  /* ---------- 수학 : 세기 · 더하기 · 빼기 (1권) ---------- */
  {
    area: 'num', title: '세고, 더하고, 빼요', hand: '그림을 손가락으로 짚으며 세어 봐요', layout: 'grid',
    items: [
      { id: 'n1',  kind: '세어 보기', v: { t: 'count', e: '🦕', n: 3 }, ask: '공룡은 몇 마리일까요?', options: ['2', '3', '4'], answer: '3' },
      { id: 'n2',  kind: '세어 보기', v: { t: 'count', e: '🚗', n: 5 }, ask: '자동차는 몇 대일까요?', options: ['5', '4', '6'], answer: '5' },
      { id: 'n3',  kind: '세어 보기', v: { t: 'count', e: '🚀', n: 2 }, ask: '우주선은 몇 대일까요?', options: ['1', '3', '2'], answer: '2' },
      { id: 'n4',  kind: '세어 보기', v: { t: 'count', e: '🍎', n: 4 }, ask: '사과는 몇 개일까요?', options: ['4', '3', '5'], answer: '4' },
      { id: 'n5',  kind: '더하기',   v: { t: 'add', e: '🦕', a: 2, b: 1 }, ask: '모두 몇 마리일까요?', options: ['2', '3', '4'], answer: '3' },
      { id: 'n6',  kind: '더하기',   v: { t: 'add', e: '🚒', a: 3, b: 2 }, ask: '모두 몇 대일까요?', options: ['4', '5', '6'], answer: '5' },
      { id: 'n7',  kind: '더하기',   v: { t: 'add', e: '⭐', a: 4, b: 1 }, ask: '모두 몇 개일까요?', options: ['5', '4', '6'], answer: '5' },
      { id: 'n8',  kind: '더하기',   v: { t: 'add', e: '🍌', a: 2, b: 3 }, ask: '모두 몇 개일까요?', options: ['4', '5', '6'], answer: '5' },
      { id: 'n9',  kind: '빼기',     v: { t: 'sub', e: '🐟', a: 4, b: 1 }, ask: '몇 마리 남았을까요?', options: ['3', '2', '4'], answer: '3' },
      { id: 'n10', kind: '빼기',     v: { t: 'sub', e: '🌙', a: 5, b: 2 }, ask: '몇 개 남았을까요?', options: ['2', '3', '4'], answer: '3' },
      { id: 'n11', kind: '빼기',     v: { t: 'sub', e: '🦖', a: 3, b: 1 }, ask: '몇 마리 남았을까요?', options: ['1', '3', '2'], answer: '2' },
      { id: 'n12', kind: '빼기',     v: { t: 'sub', e: '🍎', a: 4, b: 2 }, ask: '몇 개 남았을까요?', options: ['2', '3', '1'], answer: '2' }
    ]
  },

  /* ---------- 한글 낱말 문제 ---------- */
  {
    area: 'hgq', title: '낱말과 문장', hand: '읽고, 알맞은 것을 골라요', layout: 'grid',
    items: [
      { id: 'q1', kind: '문장 찾기', ask: '‘닭’이 들어 있는 문장은?',
        options: ['닭이 아침에 꼬꼬댁 울었어요.', '화분 흙에 씨앗을 심었어요.', '밤하늘에 별빛이 반짝여요.'],
        answer: '닭이 아침에 꼬꼬댁 울었어요.', cols: 1 },
      { id: 'q2', kind: '문장 찾기', ask: '‘흙’이 들어 있는 문장은?',
        options: ['도서관에서 책을 빌렸어요.', '화분 흙에 씨앗을 심었어요.', '비가 그친 뒤 무지개가 떴어요.'],
        answer: '화분 흙에 씨앗을 심었어요.', cols: 1 },
      { id: 'q3', kind: '뜻 알기', v: { t: 'text', text: '🌈' }, ask: '무지개는 언제 보여요?',
        options: ['비가 그친 뒤', '눈이 올 때', '밤중에'], answer: '비가 그친 뒤' },
      { id: 'q4', kind: '뜻 알기', v: { t: 'text', text: '📚' }, ask: '도서관은 어떤 곳이에요?',
        options: ['책이 가득한 조용한 곳', '불을 끄는 곳', '맛있는 밥을 파는 곳'], answer: '책이 가득한 조용한 곳', cols: 1 },
      { id: 'q5', kind: '받침', v: { t: 'text', text: '닭 🐓' }, ask: '닭의 받침은 무엇일까요?',
        options: ['ㄺ', 'ㄱ', 'ㄴ'], answer: 'ㄺ' },
      { id: 'q6', kind: '받침', v: { t: 'text', text: '별 ⭐' }, ask: '별의 받침은 무엇일까요?',
        options: ['ㄹ', 'ㅂ', 'ㅇ'], answer: 'ㄹ' },
      { id: 'q7', kind: '모음', ask: 'ㅏ, ㅑ, ㅓ, ㅕ 다음에 오는 모음은?',
        options: ['ㅗ', 'ㅜ', 'ㅣ'], answer: 'ㅗ' },
      { id: 'q8', kind: '모음', ask: '모음은 모두 몇 개일까요?',
        options: ['10개', '5개', '14개'], answer: '10개' },
      { id: 'q9', kind: '쌍자음', v: { t: 'text', text: 'ㄲ' }, ask: 'ㄲ은 어떤 자음을 두 번 쓴 걸까요?',
        options: ['ㄱ', 'ㄴ', 'ㅅ'], answer: 'ㄱ' },
      { id: 'q10', kind: '쌍자음', v: { t: 'text', text: '🍞 빵' }, ask: '‘빵’의 첫소리는?',
        options: ['ㅃ', 'ㅂ', 'ㅍ'], answer: 'ㅃ' }
  ]
  },

  /* ---------- 한글 : 가나다 순서 ---------- */
  {
    area: 'hgo', title: '가나다 순서', hand: '차례대로 하나씩 눌러요', layout: 'grid', type: 'order',
    items: [
      { id: 'ho1', kind: '자음', prompt: 'ㄱ부터 차례대로 눌러요', tokens: ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ'] },
      { id: 'ho2', kind: '가나다', prompt: '가부터 차례대로 눌러요', tokens: ['가', '나', '다', '라'] },
      { id: 'ho3', kind: '가나다', prompt: '사부터 차례대로 눌러요', tokens: ['사', '아', '자', '차'] },
      { id: 'ho4', kind: '가나다', prompt: '카부터 차례대로 눌러요', tokens: ['카', '타', '파', '하'] }
    ]
  },

  /* ---------- 수학 : 1~20 ---------- */
  {
    area: 'num20', title: '1~20 세기', hand: '하나씩 짚으며 세어 봐요', layout: 'grid',
    items: [
      { id: 'n20a', kind: '세어 보기', v: { t: 'count', e: '🐟', n: 13 }, ask: '물고기는 몇 마리일까요?',
        options: ['12', '13', '14'], answer: '13' },
      { id: 'n20b', kind: '세어 보기', v: { t: 'count', e: '⭐', n: 17 }, ask: '별은 몇 개일까요?',
        options: ['16', '17', '18'], answer: '17' },
      { id: 'n20c', kind: '10 묶음', v: { t: 'text', text: '🔟🔟🔟 + 4' }, ask: '10이 3묶음, 낱개 4개면 모두 몇 개?',
        options: ['34', '43', '33'], answer: '34' },
      { id: 'n20d', kind: '10 묶음', v: { t: 'text', text: '🔟🔟🔟🔟 + 7' }, ask: '10이 4묶음, 낱개 7개면 모두 몇 개?',
        options: ['47', '74', '44'], answer: '47' },
      { id: 'n20e', kind: '수 순서', ask: '13 다음에 오는 수는?',
        options: ['14', '12', '31'], answer: '14' },
      { id: 'n20f', kind: '수 순서', ask: '20보다 하나 작은 수는?',
        options: ['19', '21', '10'], answer: '19' }
    ]
  },

  /* ---------- 수학 : 두 자리 수 ---------- */
  {
    area: 'num2', title: '두 자리 수 셈', hand: '십의 자리끼리, 일의 자리끼리', layout: 'grid',
    items: [
      { id: 'n2a', kind: '더하기', v: { t: 'text', text: '12 + 3' }, ask: '답은?', options: ['15', '14', '13'], answer: '15' },
      { id: 'n2b', kind: '더하기', v: { t: 'text', text: '21 + 14' }, ask: '답은?', options: ['35', '34', '36'], answer: '35' },
      { id: 'n2c', kind: '더하기', v: { t: 'text', text: '34 + 13' }, ask: '답은?', options: ['47', '46', '48'], answer: '47' },
      { id: 'n2d', kind: '더하기', v: { t: 'text', text: '42 + 25' }, ask: '답은?', options: ['67', '66', '77'], answer: '67' },
      { id: 'n2e', kind: '빼기', v: { t: 'text', text: '15 − 2' }, ask: '답은?', options: ['13', '12', '14'], answer: '13' },
      { id: 'n2f', kind: '빼기', v: { t: 'text', text: '24 − 11' }, ask: '답은?', options: ['13', '12', '14'], answer: '13' },
      { id: 'n2g', kind: '빼기', v: { t: 'text', text: '38 − 16' }, ask: '답은?', options: ['22', '21', '23'], answer: '22' },
      { id: 'n2h', kind: '빼기', v: { t: 'text', text: '47 − 25' }, ask: '답은?', options: ['22', '23', '21'], answer: '22' }
    ]
  },

  /* ---------- 수학 : 100 수판 ---------- */
  {
    area: 'num100', title: '100 수판 · 크기 비교', hand: '이웃한 수와 10 큰 수를 찾아봐요', layout: 'grid',
    items: [
      { id: 'n100a', kind: '이웃한 수', ask: '37 다음에 오는 수는?', options: ['38', '36', '47'], answer: '38' },
      { id: 'n100b', kind: '이웃한 수', ask: '50 바로 앞에 오는 수는?', options: ['49', '51', '40'], answer: '49' },
      { id: 'n100c', kind: '10 큰 수', v: { t: 'text', text: '45 + 10' }, ask: '10 큰 수는?', options: ['55', '46', '54'], answer: '55' },
      { id: 'n100d', kind: '10 작은 수', v: { t: 'text', text: '62 − 10' }, ask: '10 작은 수는?', options: ['52', '61', '72'], answer: '52' },
      { id: 'n100e', kind: '크기 비교', v: { t: 'cmp', a: '24', b: '42' }, ask: '알맞은 기호는?', options: ['>', '<', '='], answer: '<' },
      { id: 'n100f', kind: '크기 비교', v: { t: 'cmp', a: '35', b: '35' }, ask: '알맞은 기호는?', options: ['>', '<', '='], answer: '=' },
      { id: 'n100g', kind: '크기 비교', v: { t: 'cmp', a: '48', b: '38' }, ask: '알맞은 기호는?', options: ['>', '<', '='], answer: '>' },
      { id: 'n100h', kind: '크기 비교', v: { t: 'cmp', a: '29', b: '31' }, ask: '알맞은 기호는?', options: ['>', '<', '='], answer: '<' }
    ]
  },

  /* ---------- 수학 : 우리 돈 ---------- */
  {
    area: 'money', title: '우리 돈 세기', hand: '동전과 지폐를 세어 봐요', layout: 'grid',
    items: [
      { id: 'm1', kind: '동전 세기', v: { t: 'money', items: [[100, 3], [50, 2]] }, ask: '모두 얼마일까요?',
        options: ['350원', '400원', '450원'], answer: '400원' },
      { id: 'm2', kind: '동전 세기', v: { t: 'money', items: [[500, 2]] }, ask: '모두 얼마일까요?',
        options: ['500원', '1,000원', '1,500원'], answer: '1,000원' },
      { id: 'm3', kind: '지폐 세기', v: { t: 'money', items: [[5000, 1], [1000, 2]] }, ask: '모두 얼마일까요?',
        options: ['6,000원', '7,000원', '8,000원'], answer: '7,000원' },
      { id: 'm4', kind: '돈의 값', v: { t: 'money', items: [[1000, 1]] }, ask: '1,000원짜리 한 장은 100원짜리 몇 개와 같을까요?',
        options: ['10개', '5개', '100개'], answer: '10개' },
      { id: 'm5', kind: '돈의 값', v: { t: 'money', items: [[10000, 1]] }, ask: '10,000원짜리 한 장은 1,000원짜리 몇 장과 같을까요?',
        options: ['10장', '5장', '100장'], answer: '10장' },
      { id: 'm6', kind: '돈 고르기', v: { t: 'text', text: '🧸 1,200원' }, ask: '곰인형 값을 낼 수 있는 돈은?',
        options: ['1,000원 + 100원 + 100원', '500원 + 100원', '1,000원 + 500원'], answer: '1,000원 + 100원 + 100원', cols: 1 },
      { id: 'm7', kind: '거스름돈', v: { t: 'text', text: '🍭 700원' }, ask: '1,000원을 냈어요. 거스름돈은?',
        options: ['300원', '400원', '700원'], answer: '300원' },
      { id: 'm8', kind: '동전 세기', v: { t: 'money', items: [[500, 1], [100, 4], [50, 1]] }, ask: '모두 얼마일까요?',
        options: ['900원', '950원', '1,000원'], answer: '950원' }
    ]
  },

  /* ---------- 수학 : 10 만들기 · 뛰어 세기 ---------- */
  {
    area: 'make10', title: '10 만들기', hand: '두 수를 모아 10을 만들어요', layout: 'grid',
    items: [
      { id: 't1', kind: '짝꿍 수', v: { t: 'text', text: '6 + ? = 10' }, ask: '빈칸에 들어갈 수는?', options: ['4', '3', '5'], answer: '4' },
      { id: 't2', kind: '짝꿍 수', v: { t: 'text', text: '7 + ? = 10' }, ask: '빈칸에 들어갈 수는?', options: ['3', '4', '2'], answer: '3' },
      { id: 't3', kind: '짝꿍 수', v: { t: 'text', text: '4 + ? = 10' }, ask: '빈칸에 들어갈 수는?', options: ['6', '5', '7'], answer: '6' },
      { id: 't4', kind: '짝꿍 수', v: { t: 'text', text: '2 + ? = 10' }, ask: '빈칸에 들어갈 수는?', options: ['8', '7', '9'], answer: '8' },
      { id: 't5', kind: '가르기', v: { t: 'text', text: '10 = 3 + ?' }, ask: '빈칸에 들어갈 수는?', options: ['7', '6', '8'], answer: '7' },
      { id: 't6', kind: '가르기', v: { t: 'text', text: '10 = ? + 4' }, ask: '빈칸에 들어갈 수는?', options: ['6', '5', '7'], answer: '6' }
    ]
  },
  {
    area: 'skip', title: '뛰어 세기', hand: '2씩·5씩·10씩 건너뛰어요', layout: 'grid',
    items: [
      { id: 's1', kind: '2씩', v: { t: 'seq', items: ['2', '4', '6', '?', '10'] }, ask: '빈칸에 올 수는?',
        options: ['7', '8', '9'], answer: '8' },
      { id: 's2', kind: '5씩', v: { t: 'seq', items: ['5', '10', '15', '?', '25'] }, ask: '빈칸에 올 수는?',
        options: ['16', '20', '18'], answer: '20' },
      { id: 's3', kind: '10씩', v: { t: 'seq', items: ['10', '20', '?', '40', '50'] }, ask: '빈칸에 올 수는?',
        options: ['25', '30', '35'], answer: '30' },
      { id: 's4', kind: '3씩', v: { t: 'seq', items: ['3', '6', '9', '?'] }, ask: '빈칸에 올 수는?',
        options: ['10', '12', '13'], answer: '12' }
    ]
  },

  /* ---------- 시계 ---------- */
  {
    area: 'clock', title: '몇 시일까요?', hand: '짧은바늘은 시, 긴바늘은 분', layout: 'grid',
    items: [
      { id: 'c1', kind: '몇 시일까요?', v: { t: 'clock', h: 3, m: 0 },  ask: '시계를 읽어 보세요', options: ['3시', '3시 30분', '6시'], answer: '3시' },
      { id: 'c2', kind: '몇 시일까요?', v: { t: 'clock', h: 7, m: 30 }, ask: '시계를 읽어 보세요', options: ['7시 30분', '7시', '8시 30분'], answer: '7시 30분' },
      { id: 'c3', kind: '몇 시일까요?', v: { t: 'clock', h: 9, m: 0 },  ask: '시계를 읽어 보세요', options: ['9시', '9시 30분', '6시'], answer: '9시' },
      { id: 'c4', kind: '몇 시일까요?', v: { t: 'clock', h: 12, m: 30 }, ask: '시계를 읽어 보세요', options: ['12시 30분', '12시', '6시 30분'], answer: '12시 30분' },
      { id: 'c5', kind: '몇 시일까요?', v: { t: 'clock', h: 2, m: 30 }, ask: '시계를 읽어 보세요', options: ['2시 30분', '2시', '12시 30분'], answer: '2시 30분' },
      { id: 'c6', kind: '몇 시일까요?', v: { t: 'clock', h: 6, m: 0 },  ask: '시계를 읽어 보세요', options: ['6시', '6시 30분', '12시'], answer: '6시' }
    ]
  },

  /* ---------- 반대말 ---------- */
  {
    area: 'opp', title: '반대말 · 크기 비교', hand: '반대말을 골라 봐요', layout: 'grid',
    items: [
      { id: 'o1', kind: '반대말', v: { t: 'text', text: '😀 웃다' }, ask: '반대말은?',
        options: ['울다', '뛰다', '자다'], answer: '울다' },
      { id: 'o2', kind: '반대말', v: { t: 'text', text: '🐘 크다' }, ask: '반대말은?',
        options: ['작다', '길다', '높다'], answer: '작다' },
      { id: 'o3', kind: '반대말', v: { t: 'text', text: '🔥 뜨겁다' }, ask: '반대말은?',
        options: ['차갑다', '달다', '무겁다'], answer: '차갑다' },
      { id: 'o4', kind: '반대말', v: { t: 'text', text: '🍬🍬🍬 많다' }, ask: '반대말은?',
        options: ['적다', '빠르다', '밝다'], answer: '적다' },
      { id: 'o5', kind: '반대말', v: { t: 'text', text: '🦒 길다' }, ask: '반대말은?',
        options: ['짧다', '낮다', '작다'], answer: '짧다' },
      { id: 'o6', kind: '반대말', v: { t: 'text', text: '🗼 높다' }, ask: '반대말은?',
        options: ['낮다', '짧다', '가볍다'], answer: '낮다' }
    ]
  },

  /* ---------- 규칙 찾기 ---------- */
  {
    area: 'pattern', title: '규칙을 찾아요', hand: '다음에 올 것을 골라요', layout: 'grid',
    items: [
      { id: 'p1', kind: '규칙', v: { t: 'seq', items: ['🔴', '🔵', '🔴', '🔵', '?'] }, ask: '다음에 올 것은?',
        options: ['🔴', '🔵', '🟢'], answer: '🔴' },
      { id: 'p2', kind: '규칙', v: { t: 'seq', items: ['🦕', '🦕', '🌙', '🦕', '🦕', '🌙', '?'] }, ask: '다음에 올 것은?',
        options: ['🦕', '🌙', '⭐'], answer: '🦕' },
      { id: 'p3', kind: '규칙', v: { t: 'seq', items: ['⭐', '🌙', '⭐', '🌙', '?'] }, ask: '다음에 올 것은?',
        options: ['⭐', '🌙', '☀️'], answer: '⭐' },
      { id: 'p4', kind: '규칙', v: { t: 'seq', items: ['🍎', '🍎', '🍌', '🍎', '🍎', '🍌', '?'] }, ask: '다음에 올 것은?',
        options: ['🍎', '🍌', '🍇'], answer: '🍎' },
      { id: 'p5', kind: '규칙', v: { t: 'seq', items: ['🔺', '🔺', '🔻', '🔻', '🔺', '🔺', '🔻', '🔻', '?'] }, ask: '다음에 올 것은?',
        options: ['🔺', '🔻', '🟦'], answer: '🔺' }
    ]
  },

  /* ---------- 길이·무게 ---------- */
  {
    area: 'measure', title: '길이 · 무게 비교', hand: '더 길고, 더 무거운 것을 골라요', layout: 'grid',
    items: [
      { id: 'me1', kind: '무게', v: { t: 'text', text: '🍉 수박  ·  🍎 사과' }, ask: '어느 것이 더 무거워요?',
        options: ['수박', '사과'], answer: '수박' },
      { id: 'me2', kind: '길이', v: { t: 'text', text: '✏️ 연필  ·  🧽 지우개' }, ask: '어느 것이 더 길어요?',
        options: ['연필', '지우개'], answer: '연필' },
      { id: 'me3', kind: '높이', v: { t: 'text', text: '🌳 나무  ·  🧱 블록' }, ask: '어느 것이 더 높아요?',
        options: ['나무', '블록'], answer: '나무' },
      { id: 'me4', kind: '무게', v: { t: 'text', text: '🪶 · 🍎 · 🍉' }, ask: '가장 무거운 것은?',
        options: ['깃털', '사과', '수박'], answer: '수박' }
    ]
  },

  /* ---------- 이야기 순서 ---------- */
  {
    area: 'seq', title: '이야기 순서', hand: '일어난 차례대로 눌러요', layout: 'grid', type: 'order',
    items: [
      { id: 'sq1', kind: '식물', prompt: '씨앗부터 차례대로 눌러요', tokens: ['🌰 씨앗', '🌱 싹', '🌷 꽃', '🍎 열매'] },
      { id: 'sq2', kind: '나비', prompt: '나비가 되는 차례대로 눌러요', tokens: ['🥚 알', '🐛 애벌레', '🛡️ 번데기', '🦋 나비'] },
      { id: 'sq3', kind: '나무', prompt: '나무가 자라는 차례대로 눌러요', tokens: ['🌰', '🌱', '🌿', '🌸'] }
    ]
  },

  /* ---------- 자연 : 사계절 ---------- */
  {
    area: 'season', title: '사계절', hand: '계절마다 다른 풍경을 떠올려요', layout: 'grid',
    items: [
      { id: 'se1', kind: '봄', v: { t: 'text', text: '🌸 벚꽃' }, ask: '벚꽃이 피는 계절은?', options: ['봄', '여름', '가을', '겨울'], answer: '봄' },
      { id: 'se2', kind: '여름', v: { t: 'text', text: '🍉 수박' }, ask: '수박을 많이 먹는 계절은?', options: ['봄', '여름', '가을', '겨울'], answer: '여름' },
      { id: 'se3', kind: '가을', v: { t: 'text', text: '🍁 단풍' }, ask: '단풍이 물드는 계절은?', options: ['봄', '여름', '가을', '겨울'], answer: '가을' },
      { id: 'se4', kind: '겨울', v: { t: 'text', text: '⛄ 눈사람' }, ask: '눈사람을 만들 수 있는 계절은?', options: ['봄', '여름', '가을', '겨울'], answer: '겨울' },
      { id: 'se5', kind: '계절 순서', v: { t: 'seq', items: ['봄', '? ', '가을', '?'] }, ask: '빈칸에 차례대로 들어갈 계절은?',
        options: ['여름 · 겨울', '겨울 · 여름', '여름 · 봄'], answer: '여름 · 겨울', cols: 1 }
    ]
  },

  /* ---------- 자연 : 곤충·바다 ---------- */
  {
    area: 'bug', title: '곤충 · 바다 생물', hand: '생김새를 떠올리며 골라요', layout: 'grid',
    items: [
      { id: 'b1', kind: '곤충', v: { t: 'text', text: '🐞' }, ask: '빨간 날개에 검은 점이 있는 곤충은?',
        options: ['무당벌레', '나비', '개미'], answer: '무당벌레' },
      { id: 'b2', kind: '곤충', v: { t: 'text', text: '🪲' }, ask: '머리에 뿔이 두 개 있는 곤충은?',
        options: ['장수풍뎅이', '무당벌레', '나비'], answer: '장수풍뎅이' },
      { id: 'b3', kind: '바다', v: { t: 'text', text: '🐙' }, ask: '다리가 여덟 개이고 먹물을 뿜는 동물은?',
        options: ['문어', '상어', '고래'], answer: '문어' },
      { id: 'b4', kind: '사는 곳', ask: '바다에 사는 동물은?',
        options: ['상어', '나비', '무당벌레'], answer: '상어' },
      { id: 'b5', kind: '바다', v: { t: 'text', text: '🐳' }, ask: '물 위로 숨을 크게 내쉬는 동물은?',
        options: ['고래', '문어', '상어'], answer: '고래' },
      { id: 'b6', kind: '사는 곳', ask: '땅 위에 사는 곤충은?',
        options: ['나비', '문어', '고래'], answer: '나비' }
    ]
  },

  /* ---------- 자연 : 날씨 ---------- */
  {
    area: 'weather', title: '날씨와 자연', hand: '하늘을 떠올리며 골라요', layout: 'grid',
    items: [
      { id: 'w1', kind: '날씨', v: { t: 'text', text: '☀️' }, ask: '해가 환하게 비쳐요. 어떤 날씨?', options: ['맑음', '흐림', '비'], answer: '맑음' },
      { id: 'w2', kind: '날씨', v: { t: 'text', text: '☁️' }, ask: '구름이 하늘을 덮었어요. 어떤 날씨?', options: ['맑음', '흐림', '눈'], answer: '흐림' },
      { id: 'w3', kind: '날씨', v: { t: 'text', text: '🌧️' }, ask: '빗방울이 똑똑 떨어져요. 어떤 날씨?', options: ['비', '눈', '맑음'], answer: '비' },
      { id: 'w4', kind: '날씨', v: { t: 'text', text: '❄️' }, ask: '하얀 눈송이가 내려요. 어떤 날씨?', options: ['비', '눈', '번개'], answer: '눈' },
      { id: 'w5', kind: '자연', v: { t: 'text', text: '⚡' }, ask: '번쩍! 하늘이 밝아져요. 무엇일까요?', options: ['번개', '무지개', '구름'], answer: '번개' },
      { id: 'w6', kind: '자연', v: { t: 'text', text: '🌈' }, ask: '비가 그친 뒤 하늘에 보이는 일곱 빛깔은?', options: ['무지개', '번개', '눈'], answer: '무지개' }
    ]
  },

  /* ---------- 자연 : 감정 ---------- */
  {
    area: 'feel', title: '내 마음 낱말', hand: '얼굴을 떠올리며 골라요', layout: 'grid',
    items: [
      { id: 'f1', kind: '마음', v: { t: 'text', text: '😄' }, ask: '입꼬리가 쭉 올라가요. 어떤 마음?', options: ['기뻐요', '슬퍼요', '화나요'], answer: '기뻐요' },
      { id: 'f2', kind: '마음', v: { t: 'text', text: '😢' }, ask: '눈물이 똑똑 떨어져요. 어떤 마음?', options: ['기뻐요', '슬퍼요', '고마워요'], answer: '슬퍼요' },
      { id: 'f3', kind: '마음', v: { t: 'text', text: '😠' }, ask: '눈썹이 꼭 올라가요. 어떤 마음?', options: ['화나요', '놀랐어요', '기뻐요'], answer: '화나요' },
      { id: 'f4', kind: '마음', v: { t: 'text', text: '😲' }, ask: '눈이 동그래졌어요. 어떤 마음?', options: ['놀랐어요', '슬퍼요', '화나요'], answer: '놀랐어요' },
      { id: 'f5', kind: '마음', v: { t: 'text', text: '🤗' }, ask: '마음이 따뜻해져요. 어떤 마음?', options: ['고마워요', '화나요', '놀랐어요'], answer: '고마워요' }
    ]
  },

  /* ---------- 자연 : 우리나라 ---------- */
  {
    area: 'korea', title: '우리나라', hand: '태극기 · 무궁화 · 한복', layout: 'grid',
    items: [
      { id: 'k1', kind: '국기', v: { t: 'text', text: '🇰🇷' }, ask: '대한민국의 국기는?', options: ['태극기', '무궁화', '한복'], answer: '태극기' },
      { id: 'k2', kind: '나라꽃', v: { t: 'text', text: '🌺' }, ask: '우리나라의 나라꽃은?', options: ['무궁화', '벚꽃', '장미'], answer: '무궁화' },
      { id: 'k3', kind: '우리 옷', v: { t: 'text', text: '👘' }, ask: '명절에 입는 우리 옷은?', options: ['한복', '운동복', '잠옷'], answer: '한복' },
      { id: 'k4', kind: '우리 음식', v: { t: 'text', text: '🥬' }, ask: '매콤하고 시원한 우리 음식은?', options: ['김치', '피자', '햄버거'], answer: '김치' },
      { id: 'k5', kind: '궁궐', v: { t: 'text', text: '🏯' }, ask: '조선 시대의 궁궐은?', options: ['경복궁', '에펠탑', '피라미드'], answer: '경복궁' }
    ]
  },

  /* ---------- 자연 : 세계 인사 ---------- */
  {
    area: 'world', title: '세계 친구들', hand: '나라마다 인사말이 달라요', layout: 'grid',
    items: [
      { id: 'wd1', kind: '한국', v: { t: 'text', text: '🇰🇷' }, ask: '우리나라 인사말은?', options: ['안녕하세요', 'Hello', '곤니치와'], answer: '안녕하세요' },
      { id: 'wd2', kind: '미국', v: { t: 'text', text: '🇺🇸' }, ask: '미국 친구의 인사말은?', options: ['Hello', '봉주르', '마르하반'], answer: 'Hello' },
      { id: 'wd3', kind: '일본', v: { t: 'text', text: '🇯🇵' }, ask: '일본 친구의 인사말은?', options: ['곤니치와', 'Hello', '안녕하세요'], answer: '곤니치와' },
      { id: 'wd4', kind: '프랑스', v: { t: 'text', text: '🇫🇷' }, ask: '프랑스 친구의 인사말은?', options: ['봉주르', '곤니치와', 'Hello'], answer: '봉주르' },
      { id: 'wd5', kind: '이집트', v: { t: 'text', text: '🇪🇬' }, ask: '이집트 친구의 인사말은?', options: ['마르하반', '봉주르', '안녕하세요'], answer: '마르하반' }
    ]
  },

  /* ---------- 영어 : 대소문자 ---------- */
  {
    area: 'abcq', title: '대문자 · 소문자', hand: '짝이 되는 소문자를 골라요', layout: 'grid',
    items: [
      { id: 'ab1', kind: '대소문자', v: { t: 'text', text: 'A' }, ask: 'A의 소문자는?', options: ['a', 'b', 'd'], answer: 'a' },
      { id: 'ab2', kind: '대소문자', v: { t: 'text', text: 'G' }, ask: 'G의 소문자는?', options: ['g', 'q', 'j'], answer: 'g' },
      { id: 'ab3', kind: '대소문자', v: { t: 'text', text: 'M' }, ask: 'M의 소문자는?', options: ['m', 'n', 'w'], answer: 'm' },
      { id: 'ab4', kind: '대소문자', v: { t: 'text', text: 'Z' }, ask: 'Z의 소문자는?', options: ['z', 's', 'x'], answer: 'z' }
    ]
  },

  /* ---------- 영어 : 알파벳 순서 ---------- */
  {
    area: 'abcq', title: '알파벳 순서', hand: 'A부터 차례대로 눌러요', layout: 'grid', type: 'order',
    items: [
      { id: 'abo1', kind: 'A~E', prompt: 'A부터 E까지 차례대로', tokens: ['A', 'B', 'C', 'D', 'E'] },
      { id: 'abo2', kind: 'K~O', prompt: 'K부터 O까지 차례대로', tokens: ['K', 'L', 'M', 'N', 'O'] },
      { id: 'abo3', kind: 'U~Z', prompt: 'U부터 Z까지 차례대로', tokens: ['U', 'V', 'W', 'X', 'Y', 'Z'] }
    ]
  },

  /* ---------- 탐험 : 공룡 ---------- */
  {
    area: 'dino', title: '공룡 탐험', hand: '이름과 생김새를 맞춰 봐요', layout: 'grid',
    items: [
      { id: 'dn1', kind: '공룡', v: { t: 'text', text: '🦖' }, ask: '이빨이 뾰족하고 고기를 먹는 공룡은?',
        options: ['티라노사우루스', '트리케라톱스', '브라키오사우루스'], answer: '티라노사우루스', cols: 1 },
      { id: 'dn2', kind: '공룡', v: { t: 'text', text: '🦕' }, ask: '머리에 뿔이 세 개 있는 공룡은?',
        options: ['트리케라톱스', '스테고사우루스', '티라노사우루스'], answer: '트리케라톱스', cols: 1 },
      { id: 'dn3', kind: '공룡', ask: '목이 아주 길고 풀을 먹는 공룡은?',
        options: ['브라키오사우루스', '티라노사우루스', '트리케라톱스'], answer: '브라키오사우루스', cols: 1 },
      { id: 'dn4', kind: '공룡', ask: '등에 큰 판이 있는 공룡은?',
        options: ['스테고사우루스', '브라키오사우루스', '티라노사우루스'], answer: '스테고사우루스', cols: 1 },
      { id: 'dn5', kind: '분류', ask: '풀을 먹는 공룡을 무엇이라고 해요?',
        options: ['초식 공룡', '육식 공룡', '날개 공룡'], answer: '초식 공룡' },
      { id: 'dn6', kind: '분류', ask: '고기를 먹는 공룡을 무엇이라고 해요?',
        options: ['육식 공룡', '초식 공룡', '바다 공룡'], answer: '육식 공룡' }
    ]
  },

  /* ---------- 탐험 : 우주 ---------- */
  {
    area: 'space', title: '우주 탐험', hand: '태양에서 가까운 순서로', layout: 'grid',
    items: [
      { id: 'sp1', kind: '행성', ask: '태양에서 가장 가까운 행성은?', options: ['수성', '금성', '지구'], answer: '수성' },
      { id: 'sp2', kind: '행성', ask: '태양에서 세 번째 행성은?', options: ['지구', '화성', '금성'], answer: '지구' },
      { id: 'sp3', kind: '행성', v: { t: 'text', text: '🌍' }, ask: '우리가 사는 행성은?', options: ['지구', '달', '화성'], answer: '지구' },
      { id: 'sp4', kind: '태양', v: { t: 'text', text: '☀️' }, ask: '태양은 무엇일까요?', options: ['스스로 빛을 내는 별', '행성', '달'], answer: '스스로 빛을 내는 별', cols: 1 },
      { id: 'sp5', kind: '행성', ask: '태양에서 여섯 번째 행성은?', options: ['토성', '목성', '화성'], answer: '토성' },
      { id: 'sp6', kind: '행성', ask: '태양에서 다섯 번째 행성은?', options: ['목성', '토성', '지구'], answer: '목성' }
    ]
  },

  /* ---------- 탐험 : 직업 ---------- */
  {
    area: 'job', title: '고마운 직업', hand: '이 사람이 쓰는 물건을 골라요', layout: 'grid',
    items: [
      { id: 'jb1', kind: '직업', v: { t: 'text', text: '👨‍🚒 소방관' }, ask: '소방관이 쓰는 물건은?',
        options: ['소화기', '청진기', '냄비'], answer: '소화기' },
      { id: 'jb2', kind: '직업', v: { t: 'text', text: '👮 경찰관' }, ask: '경찰관이 쓰는 물건은?',
        options: ['경찰 배지', '책', '소화기'], answer: '경찰 배지' },
      { id: 'jb3', kind: '직업', v: { t: 'text', text: '👩‍⚕️ 의사' }, ask: '의사가 쓰는 물건은?',
        options: ['청진기', '냄비', '경찰 배지'], answer: '청진기' },
      { id: 'jb4', kind: '직업', v: { t: 'text', text: '👩‍🏫 선생님' }, ask: '선생님이 쓰는 물건은?',
        options: ['책', '소화기', '청진기'], answer: '책' },
      { id: 'jb5', kind: '직업', v: { t: 'text', text: '👨‍🍳 요리사' }, ask: '요리사가 쓰는 물건은?',
        options: ['냄비', '경찰 배지', '책'], answer: '냄비' }
    ]
  },

  /* ---------- 탐험 : 악기 ---------- */
  {
    area: 'music', title: '악기와 소리', hand: '어떤 악기 소리일까요?', layout: 'grid',
    items: [
      { id: 'mu1', kind: '악기', v: { t: 'text', text: '🎹 피아노' }, ask: '피아노 소리는?', options: ['딩동댕', '둥둥둥', '챙'], answer: '딩동댕' },
      { id: 'mu2', kind: '악기', v: { t: 'text', text: '🥁 북' }, ask: '북 소리는?', options: ['둥둥둥', '딩딩동', '삐리리'], answer: '둥둥둥' },
      { id: 'mu3', kind: '악기', v: { t: 'text', text: '🎼 실로폰' }, ask: '실로폰 소리는?', options: ['딩딩동', '챙', '둥둥둥'], answer: '딩딩동' },
      { id: 'mu4', kind: '악기', v: { t: 'text', text: '🎻 바이올린' }, ask: '바이올린 소리는?', options: ['삐리리', '딩동댕', '챙'], answer: '삐리리' },
      { id: 'mu5', kind: '악기', v: { t: 'text', text: '🔺 트라이앵글' }, ask: '트라이앵글 소리는?', options: ['챙', '둥둥둥', '삐리리'], answer: '챙' }
    ]
  },

  /* ---------- 탐험 : 생활 안전 ---------- */
  {
    area: 'safe', title: '생활 안전 O/X', hand: '맞으면 O, 틀리면 X', layout: 'grid', type: 'ox',
    items: [
      { id: 'sf1', kind: '길 건너기', ask: '초록불이 깜빡이면 빨리 뛰어서 길을 건너요.', options: ['O', 'X'], answer: 'X' },
      { id: 'sf2', kind: '길 건너기', ask: '횡단보도를 건널 때는 손을 번쩍 들고 건너요.', options: ['O', 'X'], answer: 'O' },
      { id: 'sf3', kind: '길 건너기', ask: '빨간불일 때는 멈춰 서서 기다려요.', options: ['O', 'X'], answer: 'O' },
      { id: 'sf4', kind: '자동차', ask: '자동차에 타면 안전벨트를 꼭 매요.', options: ['O', 'X'], answer: 'O' },
      { id: 'sf5', kind: '자동차', ask: '공이 도로로 굴러가면 혼자서 쫓아가요.', options: ['O', 'X'], answer: 'X' },
      { id: 'sf6', kind: '길 건너기', ask: '횡단보도가 아닌 곳으로도 걸어서 건널 수 있어요.', options: ['O', 'X'], answer: 'X' }
    ]
  },

  /* ---------- 탐험 : 1학년 미리보기 ---------- */
  {
    area: 'g1', title: '초등 1학년 미리보기', hand: '10과 몇, 가르기와 모으기', layout: 'grid',
    items: [
      { id: 'g1a', kind: '10과 몇', v: { t: 'text', text: '10 + 3' }, ask: '답은?', options: ['13', '12', '14'], answer: '13' },
      { id: 'g1b', kind: '10과 몇', v: { t: 'text', text: '10 + 7' }, ask: '답은?', options: ['17', '16', '18'], answer: '17' },
      { id: 'g1c', kind: '가르기', v: { t: 'text', text: '10 = 6 + ?' }, ask: '빈칸에 들어갈 수는?', options: ['4', '3', '5'], answer: '4' },
      { id: 'g1d', kind: '모으기', v: { t: 'text', text: '5 + 2' }, ask: '답은?', options: ['7', '6', '8'], answer: '7' },
      { id: 'g1e', kind: '모으기', v: { t: 'text', text: '8 + 2' }, ask: '답은?', options: ['10', '9', '11'], answer: '10' },
      { id: 'g1f', kind: '10과 몇', v: { t: 'text', text: '10 + 5' }, ask: '답은?', options: ['15', '14', '16'], answer: '15' }
    ]
  }
];

/* ── 미로 ──────────────────────────────────────────────── */
const MAZES = [
  { id: 'm1', title: '공룡이 알 찾아가기', from: '🦕', to: '🥚', msg: '길을 따라 알까지 쭉!',
    sx: 70, sy: 330, ex: 520, ey: 80,
    d: 'M 70 330 Q 70 240 170 240 Q 270 240 270 150 Q 270 70 380 80 Q 480 90 520 80',
    bg: '#f2f9ec',
    deco: '<circle cx="66" cy="62" r="24" fill="#ffe9a8"/><circle cx="300" cy="352" r="17" fill="#d7ecc9"/><circle cx="352" cy="352" r="11" fill="#d7ecc9"/><path d="M480 300c10-16 30-16 40 0" stroke="#cbe4bb" stroke-width="5" fill="none" stroke-linecap="round"/>' },
  { id: 'm2', title: '소방차 출동!', from: '🚒', to: '🔥', msg: '불이야! 소방차를 길로 안내해요',
    sx: 70, sy: 340, ex: 500, ey: 70,
    d: 'M 70 340 L 190 340 Q 210 340 210 320 L 210 240 Q 210 220 230 220 L 340 220 Q 360 220 360 200 L 360 130 Q 360 110 380 110 L 480 110 Q 500 110 500 90 L 500 70',
    bg: '#fff6ec',
    deco: '<circle cx="92" cy="72" r="20" fill="#ffdcc2"/><circle cx="520" cy="316" r="26" fill="#ffe3cb"/><path d="M60 250c12-14 26-14 38 0" stroke="#ffd9bd" stroke-width="5" fill="none" stroke-linecap="round"/>' },
  { id: 'm3', title: '우주선 달 착륙', from: '🚀', to: '🌕', msg: '별 사이 길을 따라 달까지!',
    sx: 80, sy: 340, ex: 540, ey: 80,
    d: 'M 80 340 C 200 340 60 250 180 210 C 300 170 180 110 320 90 C 400 78 460 120 540 80',
    bg: '#eef3fb',
    deco: '<circle cx="90" cy="90" r="2.6" fill="#b9cbe8"/><circle cx="150" cy="60" r="2" fill="#b9cbe8"/><circle cx="250" cy="140" r="2.4" fill="#b9cbe8"/><circle cx="330" cy="300" r="2.2" fill="#b9cbe8"/><circle cx="420" cy="250" r="2.6" fill="#b9cbe8"/><circle cx="470" cy="330" r="2" fill="#b9cbe8"/><circle cx="200" cy="330" r="1.8" fill="#b9cbe8"/><circle cx="560" cy="200" r="2.4" fill="#b9cbe8"/><circle cx="60" cy="200" r="2" fill="#b9cbe8"/>' },
  { id: 'm4', title: '보물섬 대모험', from: '⛵', to: '💰', msg: '배에서 보물 상자까지 길을 찾아요',
    sx: 70, sy: 350, ex: 530, ey: 70,
    d: 'M 70 350 L 180 350 Q 200 350 200 330 L 200 250 Q 200 230 220 230 L 300 230 Q 320 230 320 210 L 320 140 Q 320 120 340 120 L 430 120 Q 450 120 450 100 L 450 80 Q 450 70 470 70 L 530 70',
    bg: '#eaf6f8',
    deco: '<circle cx="500" cy="330" r="22" fill="#ffe9a8"/><path d="M40 300c20-16 40 16 60 0s40 16 60 0" stroke="#bfe3e8" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="110" cy="120" r="14" fill="#d9efe0"/><circle cx="300" cy="330" r="9" fill="#d9efe0"/>' },
  { id: 'm5', title: '알파벳 미로 A→T', from: 'A', to: 'T', msg: 'A부터 T까지 차례대로 지나가요',
    sx: 60, sy: 60, ex: 540, ey: 340,
    d: 'M 60 60 L 280 60 Q 300 60 300 80 L 300 180 Q 300 200 280 200 L 120 200 Q 100 200 100 220 L 100 300 Q 100 320 120 320 L 480 320 Q 500 320 500 300 L 500 220 Q 500 200 520 200 L 540 200 L 540 340',
    bg: '#fdf2f8',
    deco: '<text x="170" y="120" font-size="26" fill="#e7c6dc" font-family="sans-serif">B C D</text><text x="350" y="270" font-size="26" fill="#e7c6dc" font-family="sans-serif">K L M</text><text x="180" y="380" font-size="26" fill="#e7c6dc" font-family="sans-serif">P Q R</text>' },
  { id: 'm6', title: '동굴을 탈출해요', from: '🦖', to: '🏠', msg: '동굴 길을 따라 집으로!',
    sx: 70, sy: 80, ex: 530, ey: 340,
    d: 'M 70 80 Q 70 170 150 170 Q 230 170 230 250 Q 230 330 310 330 Q 390 330 390 250 Q 390 170 470 170 Q 530 170 530 250 L 530 340',
    bg: '#f5f0fb',
    deco: '<circle cx="120" cy="330" r="18" fill="#e4d8f2"/><circle cx="300" cy="60" r="14" fill="#e4d8f2"/><circle cx="480" cy="80" r="10" fill="#e4d8f2"/><path d="M40 250c14-12 28-12 42 0" stroke="#e4d8f2" stroke-width="5" fill="none" stroke-linecap="round"/>' }
];

/* ── 1~10권 워크북 ─────────────────────────────────────── */
const VOLUMES = [
  { n: 1, title: '한글 · 숫자 놀이터', sub: '모음과 자음, 쉬운 낱말, 1~20 세기',
    days: ['모음 10개 · 자음 ㄱㄴㄷㄹ', '낱말 읽기 · 빈칸 채우기', '1~20 세기', '더하기 · 빼기', '종합 복습'],
    areas: ['hangeul', 'number'], pdf: 'pdf/dokyung-vol1-10p.pdf' },
  { n: 2, title: '받침 낱말 · 시계 보기', sub: '쌍자음, 받침 낱말, 20~50, 시계',
    days: ['쌍둥이 자음 ㄲㄸㅃㅆㅉ', '받침 낱말 · 짧은 문장', '20~50 세기 · 크기 비교', '시계 정시 · 30분', '2권 종합 퀴즈'],
    areas: ['hangeul', 'clock'], pdf: 'pdf/dokyung-vol2-10p.pdf' },
  { n: 3, title: '공룡 · 우주 탐험대', sub: '공룡 이름, 태양계, 도형과 패턴',
    days: ['공룡 이름 읽고 쓰기', '태양계 행성 순서', '도형 · 규칙 · 대칭', '이야기 속 수학', '우주 미로 · 숨은 낱말'],
    areas: ['explore', 'clock'], pdf: 'pdf/dokyung-vol3-10p.pdf' },
  { n: 4, title: '영어 · 생활안전 · 생각놀이터', sub: '알파벳 A~J, 안전 OX, 뛰어 세기',
    days: ['A B C D E 쓰기', 'F G H I J 쓰기', '우리 동네 안전 OX', '뛰어 세기 · 10 만들기', '보물섬 생각 놀이'],
    areas: ['abc', 'explore'], pdf: 'pdf/dokyung-vol4-10p.pdf' },
  { n: 5, title: '우리나라 · 우리 돈 · 그림일기', sub: '태극기·무궁화, 동전과 지폐, 100까지',
    days: ['우리나라를 나타내는 것', '우리 돈 10원~1,000원', '의성어 · 의태어', '1~100 세기 · 세 수 더하기', '나의 첫 그림일기'],
    areas: ['nature', 'number'], pdf: 'pdf/dokyung-vol5-10p.pdf' },
  { n: 6, title: '생각 쑥쑥 논리 탐험대', sub: '반대말, 세계 여행, 두 자리 수',
    days: ['반대말 찾기', '세계 친구들의 인사말', '두 자리 수 덧셈 · 뺄셈', '생각하는 힘 기르기', '순서대로 번호 붙이기'],
    areas: ['clock', 'nature'], pdf: 'pdf/dokyung-vol6-10p.pdf' },
  { n: 7, title: '사계절 · 곤충 · 측정', sub: '봄여름가을겨울, 곤충과 바다, 길이와 무게',
    days: ['사계절 이름 쓰기', '곤충 · 바다 생물', '길이 · 높이 · 무게 비교', '내 마음 낱말 · 표정', '계절 종합 복습'],
    areas: ['nature', 'clock'], pdf: 'pdf/dokyung-vol7-10p.pdf' },
  { n: 8, title: '알파벳 · 직업 · 수 100', sub: 'K~T 쓰기, 고마운 직업, 100 수판',
    days: ['K L M N O 쓰기', 'P Q R S T 쓰기', '우리 동네 고마운 분들', '1~100 수판 · 10 큰 수', '알파벳 미로 A~T'],
    areas: ['abc', 'explore'], pdf: 'pdf/dokyung-vol8-10p.pdf' },
  { n: 9, title: '알파벳 · 악기 · 가나다라', sub: 'U~Z 쓰기, 악기 소리, 낱말 만들기',
    days: ['U V W X Y Z 쓰기', '악기 이름과 소리', '자음과 모음이 만나요', '둘씩 묶어 세기 · 나누기', '종합 퀴즈'],
    areas: ['abc', 'explore'], pdf: 'pdf/dokyung-vol9-10p.pdf' },
  { n: 10, title: '초등 1학년 미리보기', sub: '겹받침, 날씨, 그림자, 10과 몇',
    days: ['겹받침 · 어려운 낱말', '날씨와 자연현상', '그림자 · 조각 · 이야기 순서', '10과 몇 · 가르기와 모으기', '100쪽 완주 상장'],
    areas: ['hangeul', 'explore'], pdf: 'pdf/dokyung-vol10-10p.pdf' }
];
