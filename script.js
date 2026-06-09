const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');

menuToggle.addEventListener('click', () => {
  navMenu.classList.toggle('open');
  menuToggle.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', navMenu.classList.contains('open'));
});

document.querySelectorAll('.nav a').forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('open');
    menuToggle.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

const startScreen = document.getElementById('startScreen');
const aiForm = document.getElementById('aiForm');
const meditationScreen = document.getElementById('meditationScreen');
const beginTest = document.getElementById('beginTest');
const iaText = document.getElementById('iaText');
const medTitle = document.getElementById('medTitle');
const breathLabel = document.getElementById('breathLabel');

const scripts = {
  ansiedade: {
    title: 'Meditação para ansiedade',
    text: 'A IA percebeu que você precisa de calma e segurança. Sente-se com conforto, solte os ombros e inspire contando até quatro. Segure por dois segundos e expire lentamente. Por estes cinco minutos, você não precisa resolver tudo: apenas voltar para a sua respiração.'
  },
  estresse: {
    title: 'Meditação para aliviar o estresse',
    text: 'A IA criou uma pausa para diminuir a tensão. Relaxe a testa, descruze a mandíbula e solte o ar devagar. Imagine que cada expiração retira um pouco do peso do dia. Sua única tarefa agora é respirar.'
  },
  cansaco: {
    title: 'Meditação para recuperar energia',
    text: 'A IA entendeu que seu corpo pede descanso. Feche os olhos se puder, acolha seu cansaço sem culpa e inspire uma energia calma. Ao expirar, permita que o corpo fique mais leve e presente.'
  },
  tristeza: {
    title: 'Meditação de acolhimento',
    text: 'A IA preparou uma prática mais delicada. Coloque uma mão no peito e perceba sua respiração. Nem todo dia precisa ser perfeito. Durante estes cinco minutos, se trate com a mesma gentileza que ofereceria a alguém querido.'
  },
  foco: {
    title: 'Meditação para foco',
    text: 'A IA escolheu uma prática de atenção. Observe o ar entrando e saindo. Quando um pensamento aparecer, reconheça sem brigar com ele e volte para a respiração. Um retorno de cada vez também é concentração.'
  },
  calma: {
    title: 'Meditação para manter a calma',
    text: 'A IA criou uma pausa para fortalecer o bem-estar. Inspire gratidão, expire presença e aproveite o silêncio. Use estes cinco minutos para cuidar de uma sensação boa que já existe em você.'
  }
};

beginTest.addEventListener('click', () => {
  startScreen.classList.replace('active-screen', 'hidden-screen');
  aiForm.classList.replace('hidden-screen', 'active-screen');
});

aiForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(aiForm);
  const mood = data.get('mood');
  const place = data.get('place');
  const need = data.get('need');
  const chosen = scripts[mood];

  medTitle.textContent = chosen.title;
  iaText.textContent = `${chosen.text} Como você está em ${place} e busca ${need}, mantenha uma postura confortável e faça essa prática no seu ritmo.`;

  aiForm.classList.replace('active-screen', 'hidden-screen');
  meditationScreen.classList.replace('hidden-screen', 'active-screen');
  resetTimer();
});

let totalSeconds = 300;
let interval = null;
let breathInterval = null;
const timeEl = document.getElementById('time');
const startBtn = document.getElementById('startBtn');
const resetBtn = document.getElementById('resetBtn');
const breathSteps = ['Inspire', 'Segure', 'Expire'];
let breathIndex = 0;

function updateTime(){
  const minutes = Math.floor(totalSeconds / 60).toString().padStart(2, '0');
  const seconds = (totalSeconds % 60).toString().padStart(2, '0');
  timeEl.textContent = `${minutes}:${seconds}`;
}

function startBreathGuide(){
  breathLabel.textContent = breathSteps[0];
  breathInterval = setInterval(() => {
    breathIndex = (breathIndex + 1) % breathSteps.length;
    breathLabel.textContent = breathSteps[breathIndex];
  }, 2500);
}

function stopBreathGuide(){
  clearInterval(breathInterval);
  breathInterval = null;
  breathIndex = 0;
  breathLabel.textContent = 'Inspire';
}

function resetTimer(){
  clearInterval(interval);
  interval = null;
  totalSeconds = 300;
  updateTime();
  startBtn.textContent = 'Começar';
  stopBreathGuide();
}

startBtn.addEventListener('click', () => {
  if(interval) return;
  startBtn.textContent = 'Respirando...';
  startBreathGuide();

  interval = setInterval(() => {
    if(totalSeconds > 0){
      totalSeconds--;
      updateTime();
    } else {
      clearInterval(interval);
      interval = null;
      stopBreathGuide();
      startBtn.textContent = 'Começar';
      iaText.textContent = 'Prática concluída. Respire fundo e perceba como você está se sentindo agora. Você conseguiu criar uma pausa para si.';
    }
  }, 1000);
});

resetBtn.addEventListener('click', resetTimer);
updateTime();
