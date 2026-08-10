const $=s=>document.querySelector(s), $$=s=>document.querySelectorAll(s);

const typing=$('#typing');
const words=['beautiful websites.','interactive experiences.','AI-powered interfaces.','responsive designs.'];
let wi=0,ci=0,del=false;
function type(){const w=words[wi];typing.textContent=w.slice(0,ci);if(!del&&ci<w.length){ci++;setTimeout(type,75)}else if(!del){del=true;setTimeout(type,1200)}else if(ci>0){ci--;setTimeout(type,40)}else{del=false;wi=(wi+1)%words.length;setTimeout(type,300)}} type();

$('#menuToggle').onclick=()=>$('#navbar').classList.toggle('open');
$$('.navbar a').forEach(a=>a.onclick=()=>$('#navbar').classList.remove('open'));

$('#themeToggle').onclick=()=>{document.body.classList.toggle('light');$('#themeToggle i').className=document.body.classList.contains('light')?'fas fa-sun':'fas fa-moon'};

const observer=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('visible')}),{threshold:.12});
$$('.reveal').forEach(e=>observer.observe(e));

const glow=$('#mouseGlow');
window.addEventListener('pointermove',e=>{glow.style.left=e.clientX+'px';glow.style.top=e.clientY+'px';});
if(matchMedia('(pointer:fine)').matches){
  $$('.tilt-card').forEach(card=>{
    card.addEventListener('pointermove',e=>{
      const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
      card.style.transform=`perspective(900px) rotateY(${x*7}deg) rotateX(${-y*7}deg) translateY(-4px)`;
    });
    card.addEventListener('pointerleave',()=>card.style.transform='');
  });
}

const answers={
skills:'My main skills include HTML5, CSS3, JavaScript, Python, Java, Git and GitHub.',
projects:'I have built a ToDo List Application, an AI Chatbot Assistant and a browser Voice Assistant.',
internships:'I completed a Python internship at Slash Mark IT Solutions and I am working as a Frontend Developer Intern at ShadowFox.',
about:'I am Shaik Faseeha, a passionate frontend developer and Computer Science student focused on modern, responsive and user-friendly experiences.'
};
function botReply(q){q=q.toLowerCase();if(q.includes('skill'))return answers.skills;if(q.includes('project'))return answers.projects;if(q.includes('intern'))return answers.internships;if(q.includes('about')||q.includes('who'))return answers.about;return 'I can tell you about Faseeha’s skills, projects, internships and frontend journey.'}
function addMsg(text,who){const d=document.createElement('div');d.className='chat-message '+who;d.textContent=text;$('#chatWindow').appendChild(d);$('#chatWindow').scrollTop=99999}
function sendChat(q){if(!q.trim())return;addMsg(q,'user');setTimeout(()=>addMsg(botReply(q),'bot'),350)}
$('#chatForm').addEventListener('submit',e=>{e.preventDefault();const i=$('#chatInput');sendChat(i.value);i.value=''});
$$('.quick-actions button').forEach(b=>b.onclick=()=>sendChat(b.dataset.question));

const SpeechRecognition=window.SpeechRecognition||window.webkitSpeechRecognition;
let recognition;
if(SpeechRecognition){
  recognition=new SpeechRecognition();recognition.lang='en-IN';recognition.interimResults=false;
  recognition.onstart=()=>{$('#voiceStatus').textContent='Listening...';$('#voiceOrb').classList.add('listening')};
  recognition.onend=()=>$('#voiceOrb').classList.remove('listening');
  recognition.onresult=e=>{const q=e.results[0][0].transcript;$('#voiceStatus').textContent='You said: '+q;const reply=botReply(q);setTimeout(()=>speechSynthesis.speak(new SpeechSynthesisUtterance(reply)),100);};
  $('#voiceStart').onclick=()=>recognition.start();$('#voiceStop').onclick=()=>recognition.stop();
}else{$('#voiceStatus').textContent='Voice recognition is not supported in this browser. Try Chrome.';$('#voiceStart').disabled=true}
$('#contactForm').onsubmit=e=>{e.preventDefault();$('#formMessage').textContent='Thanks! Your message form is validated. Connect through email or LinkedIn to send it.';$('#formMessage').style.color='#67e8f9';e.target.reset()};

const back=$('#backTop');window.addEventListener('scroll',()=>back.classList.toggle('show',scrollY>500));back.onclick=()=>scrollTo({top:0,behavior:'smooth'});
