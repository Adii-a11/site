import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.168.0/build/three.module.js';

gsap.registerPlugin(ScrollTrigger);

window.addEventListener('load', () => {
  gsap.to('#loader', {opacity: 0, duration: .8, onComplete: () => document.querySelector('#loader').remove()});
  gsap.from('.hero-copy > *', {y: 35, opacity: 0, duration: 1, stagger: .14, ease: 'power3.out'});
  gsap.from('.hero-art', {scale: .7, opacity: 0, duration: 1.4, delay: .25, ease: 'back.out(1.2)'});
});

// Soft floating petals in the background
const petalField = document.querySelector('#petal-field');
for (let i = 0; i < 18; i++) {
  const petal = document.createElement('span');
  petal.textContent = i % 3 === 0 ? '🌸' : '•';
  petal.style.cssText = `position:absolute;color:#f5a6bd;left:${Math.random()*100}%;top:${Math.random()*100}%;font-size:${10+Math.random()*20}px;opacity:${.12+Math.random()*.25}`;
  petalField.appendChild(petal);
  gsap.to(petal, {y: '120vh', x: `${-100+Math.random()*200}`, rotation: 360+Math.random()*400, duration: 12+Math.random()*15, repeat: -1, delay: -Math.random()*20, ease: 'none'});
}

// Three.js soft glowing heart-particles
const canvas = document.querySelector('#three-canvas');
try {
  const renderer = new THREE.WebGLRenderer({canvas, alpha: true, antialias: true});
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, window.innerWidth/window.innerHeight, .1, 100);
  camera.position.z = 8;

  const positions = [];
  for (let i = 0; i < 900; i++) {
    const t = Math.random() * Math.PI * 2;
    const x = 16 * Math.sin(t) ** 3;
    const y = 13 * Math.cos(t) - 5*Math.cos(2*t) - 2*Math.cos(3*t) - Math.cos(4*t);
    positions.push(x*.025 + (Math.random()-.5)*.18, y*.025 + (Math.random()-.5)*.18, (Math.random()-.5)*.9);
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  const material = new THREE.PointsMaterial({color: 0xff91b1, size: .018, transparent: true, opacity: .22});
  const hearts = new THREE.Points(geometry, material);
  hearts.position.set(3.7, 1.7, 0);
  scene.add(hearts);

  function animate() {
    hearts.rotation.z += .0008;
    hearts.rotation.y = Math.sin(Date.now()*.00025)*.12;
    renderer.render(scene, camera);
    requestAnimationFrame(animate);
  }
  animate();
  window.addEventListener('resize', () => {
    renderer.setSize(window.innerWidth, window.innerHeight);
    camera.aspect = window.innerWidth/window.innerHeight;
    camera.updateProjectionMatrix();
  });
} catch (error) { console.log('Soft 3D fallback active'); }

// Scroll reveal animations
gsap.utils.toArray('.gift-card').forEach((card, i) => {
  gsap.from(card, {scrollTrigger:{trigger:card,start:'top 88%'}, y:60, opacity:0, duration:.8, delay:i*.12, ease:'power3.out'});
});
gsap.from('.letter-card',{scrollTrigger:{trigger:'#sorry',start:'top 68%'},y:80,rotation:3,opacity:0,duration:1.1,ease:'power3.out'});
gsap.from('.memory-card',{scrollTrigger:{trigger:' .final-section',start:'top 72%'},y:90,opacity:0,duration:1.1,ease:'power3.out'});

const questions = [
  {question:'Ham kab mile the first time?', options:['22 Oct','21 Oct','23 Oct','24 Oct'], answer:'23 Oct'},
  {question:'Mujhe kya pasand hai?', options:['Cricket','Sweet','Mutton','Travel'], answer:'Sweet'},
  {question:'Main sabse zyada kya word use karta hoon?', options:['Baby','Babe','Hm','Sex'], answer:'Baby'},
  {question:'Tum mujhse milogi na?', options:['Yes','No'], answer:'Yes'},
  {question:'Maaf kiya tumne?', options:['Yes','No'], answer:'Yes'}
];
let current = 0;
const questionText = document.querySelector('#questionText');
const optionsEl = document.querySelector('#options');
const feedbackEl = document.querySelector('#feedback');
const progress = document.querySelector('#progress');

function renderQuestion() {
  const item = questions[current];
  document.querySelector('#questionNumber').textContent = `Question ${current+1} of ${questions.length}`;
  progress.style.width = `${((current+1)/questions.length)*100}%`;
  questionText.textContent = item.question;
  feedbackEl.textContent = '';
  optionsEl.innerHTML = '';
  item.options.forEach(option => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'option-button';
    button.textContent = option;
    button.addEventListener('click', () => chooseAnswer(button, option));
    optionsEl.appendChild(button);
  });
  gsap.from('#questionText, .option-button', {y:18, opacity:0, duration:.55, stagger:.05, ease:'power2.out'});
}

function chooseAnswer(button, answer) {
  const correct = answer === questions[current].answer;
  document.querySelectorAll('.option-button').forEach(b => b.disabled = true);
  if (correct) {
    button.classList.add('correct');
    feedbackEl.innerHTML = 'Your answer is correct — and I love you! 🌹';
    rainRoses();
  } else {
    button.classList.add('wrong');
    feedbackEl.innerHTML = 'Your answer is wrong, but I still love you 🧸';
    teddyBounce();
  }
  setTimeout(() => {
    if (current < questions.length-1) {
      current++;
      renderQuestion();
    } else {
      questionText.textContent = 'My Richa, you are the happiest answer. ❤️';
      optionsEl.innerHTML = '<button class="option-button correct" style="grid-column:1/-1">I love you too, Adii ✨</button>';
      feedbackEl.textContent = 'Thank you for being in my life.';
      progress.style.width = '100%';
      rainRoses(36);
    }
  }, 1800);
}

function rainRoses(count=22) {
  const container = document.querySelector('#roseRain');
  for (let i=0;i<count;i++) {
    const rose = document.createElement('span');
    rose.className = 'rain-rose';
    rose.textContent = i%4===0?'🌹':'🌸';
    rose.style.left = `${Math.random()*100}%`;
    container.appendChild(rose);
    gsap.to(rose,{y:window.innerHeight+100,x:(Math.random()-.5)*180,rotation:Math.random()*700,duration:3+Math.random()*2,ease:'power1.in',delay:Math.random()*.5,onComplete:()=>rose.remove()});
  }
}

function teddyBounce() {
  gsap.fromTo('.hero-art .teddy',{scale:1},{scale:1.12,duration:.18,yoyo:true,repeat:3,ease:'power2.inOut'});
  for(let i=0;i<8;i++){
    const bubble=document.createElement('span');bubble.textContent='🧸';bubble.style.cssText=`position:fixed;z-index:120;font-size:28px;left:${35+Math.random()*30}%;top:${40+Math.random()*20}%`;document.body.appendChild(bubble);
    gsap.to(bubble,{y:-120-Math.random()*180,x:(Math.random()-.5)*260,rotation:360,opacity:0,duration:1.7,ease:'power2.out',onComplete:()=>bubble.remove()});
  }
}
renderQuestion();

// Simple YouTube music control
let isPlaying = false;
const musicToggle = document.querySelector('#musicToggle');
const songFrame = document.querySelector('#songFrame');
musicToggle.addEventListener('click', () => {
  isPlaying = !isPlaying;
  musicToggle.classList.toggle('playing', isPlaying);
  songFrame.contentWindow.postMessage(JSON.stringify({event:'command',func:isPlaying?'playVideo':'pauseVideo',args:''}),'*');
});
