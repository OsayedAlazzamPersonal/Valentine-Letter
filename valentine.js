const intro = document.getElementById("intro");
const main = document.getElementById("main");
const envelope = document.getElementById("envelope");
const explosion = document.getElementById("explosion");
const music = document.getElementById("bgMusic");

const text = "Made With Love By\nOsayed Alazzam";
const typeTarget = document.getElementById("typeText");

const instruction = document.getElementById("instruction");

let index = 0;
let musicPlaying = false;

/* ================= Typewriter ================= */
function typeWriter(){
  if(index < text.length){
    if(text.charAt(index) === "\n"){ typeTarget.innerHTML += "<br>"; }
    else{ typeTarget.innerHTML += text.charAt(index); }
    index++;
    setTimeout(typeWriter,100);
  }else{
    setTimeout(()=>{
      intro.classList.add("remove");
      setTimeout(()=>{
        intro.style.display="none";
        main.classList.remove("hidden");
      },1000);
    },2000);
  }
}
typeWriter();

/* ================= Envelope Click ================= */
envelope.addEventListener("click",()=>{
  envelope.classList.toggle("open"); // يفتح الظرف
  instruction.classList.add("hidden")
  playMusicToggle();
  createExplosion();
});

/* ================= Music Fade ================= */
function playMusicToggle(){
  if(musicPlaying){
    musicPlaying=false;
    music.pause();
  }else{
    musicPlaying=true;
    playMusicWithFade();
  }
}

function playMusicWithFade(){
  music.volume=0;
  music.play();
  let fadeIn=setInterval(()=>{
    if(music.volume < 0.95){ music.volume +=0.01; }
    else{ music.volume=1; clearInterval(fadeIn); }
  },120);
}

/* Fade Out near end */
music.addEventListener("timeupdate",()=>{
  if(music.currentTime >= music.duration-10){ fadeOutMusic(); }
});

function fadeOutMusic(){
  let fadeOut=setInterval(()=>{
    if(music.volume > 0.02){ music.volume -=0.01; }
    else{ music.volume=0; music.pause(); clearInterval(fadeOut); }
  },120);
}

/* ================= Explosion ================= */
function createExplosion(){
  for(let i=0;i<25;i++){
    const heart=document.createElement("div");
    heart.classList.add("particle");
    const x=(Math.random()-0.5)*400+"px";
    const y=(Math.random()-0.5)*400+"px";
    heart.style.setProperty("--x",x);
    heart.style.setProperty("--y",y);
    heart.style.animation="explode 1s ease forwards";
    explosion.appendChild(heart);
    setTimeout(()=>heart.remove(),1000);
  }
}
