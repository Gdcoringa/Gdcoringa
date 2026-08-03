const abrir = document.getElementById("abrir");
const inicio = document.querySelector(".inicio");
const conteudo = document.getElementById("conteudo");
const musica = document.getElementById("musica");
const tempo = document.getElementById("tempo");
const surpresa = document.getElementById("surpresa");
const final = document.getElementById("final");
const hearts = document.getElementById("hearts");
const botao = document.getElementById("playPause");

// ==========================
// ABRIR PRESENTE
// ==========================

abrir.addEventListener("click", () => {

    inicio.style.display = "none";
    conteudo.style.display = "block";

    musica.volume = 0;

musica.play().then(() => {

    let volume = 0;

    const fade = setInterval(() => {

        volume += 0.05;

        if (volume >= 1) {

            volume = 1;
            clearInterval(fade);

        }

        musica.volume = volume;

    }, 150);

}).catch(() => {

    console.log("Autoplay bloqueado pelo navegador.");

});

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});

// ==========================
// CONTADOR
// ==========================

const dataInicio = new Date("2026-07-04T00:00:00");

function atualizarTempo() {
    const agora = new Date();

    let diff = agora - dataInicio;

    const dias = Math.floor(diff / (1000 * 60 * 60 * 24));
    diff %= (1000 * 60 * 60 * 24);

    const horas = Math.floor(diff / (1000 * 60 * 60));
    diff %= (1000 * 60 * 60);

    const minutos = Math.floor(diff / (1000 * 60));
    diff %= (1000 * 60);

    const segundos = Math.floor(diff / 1000);

    tempo.innerHTML = `
        <div class="caixa">
            <h3>${dias}</h3>
            <span>Dias</span>
        </div>

        <div class="caixa">
            <h3>${horas}</h3>
            <span>Horas</span>
        </div>

        <div class="caixa">
            <h3>${minutos}</h3>
            <span>Minutos</span>
        </div>

        <div class="caixa">
            <h3>${segundos}</h3>
            <span>Segundos</span>
        </div>
    `;
}

setInterval(atualizarTempo, 1000);
atualizarTempo();

// ==========================
// CORAÇÕES
// ==========================

function criarCoracao() {

    const heart = document.createElement("div");

    heart.className = "heart";
    const emojis=[
"💜",
"🖤",
"✨",
"⭐"
];

heart.innerHTML=
emojis[Math.floor(Math.random()*emojis.length)];
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = (12 + Math.random() * 38) + "px";
    heart.style.animationDuration = (5 + Math.random() * 6) + "s";

    hearts.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 11000);

}

let coracoesAtivos = true;

setInterval(()=>{

if(coracoesAtivos){

criarCoracao();

}

},400);

document.addEventListener("visibilitychange",()=>{

coracoesAtivos=!document.hidden;

});

// ==========================
// ZOOM DAS FOTOS
// ==========================

document.querySelectorAll(".fotos img").forEach(img => {

    img.addEventListener("click", () => {

        const fundo = document.createElement("div");

        fundo.style.position = "fixed";
        fundo.style.inset = "0";
        fundo.style.background = "rgba(0,0,0,.9)";
        fundo.style.display = "flex";
        fundo.style.justifyContent = "center";
        fundo.style.alignItems = "center";
        fundo.style.zIndex = "9999";
        fundo.style.cursor = "pointer";
        fundo.style.opacity = "0";
        fundo.style.transition = ".3s";

        const foto = document.createElement("img");

        foto.src = img.src;
        foto.style.maxWidth = "90%";
        foto.style.maxHeight = "90%";
        foto.style.borderRadius = "20px";
        foto.style.boxShadow = "0 0 40px rgba(255,255,255,.35)";
        foto.style.transform = "scale(.8)";
        foto.style.transition = ".3s";

        fundo.appendChild(foto);
        document.body.appendChild(fundo);

        document.body.style.overflow = "hidden";

        requestAnimationFrame(() => {
            fundo.style.opacity = "1";
            foto.style.transform = "scale(1)";
        });

        function fechar() {

            fundo.style.opacity = "0";
            foto.style.transform = "scale(.8)";

            setTimeout(() => {
                fundo.remove();
                document.body.style.overflow = "";
                document.removeEventListener("keydown", esc);
            }, 300);

        }

        fundo.addEventListener("click", fechar);

        function esc(e) {

            if (e.key === "Escape") {
                fechar();
            }

        }

        document.addEventListener("keydown", esc);

    });

});

// ==========================
// SURPRESA FINAL
// ==========================

surpresa.addEventListener("click", () => {

    conteudo.style.display = "none";
    final.style.display = "flex";
    for(let i=0;i<180;i++){

    const confete=document.createElement("div");

    confete.style.position="fixed";

    confete.style.left=Math.random()*100+"vw";

    confete.style.top="-20px";

    confete.style.width="8px";

    confete.style.height="18px";

    confete.style.background=`hsl(${Math.random()*360},100%,60%)`;

    confete.style.zIndex="99999";

    confete.style.transform=`rotate(${Math.random()*360}deg)`;

    confete.style.transition="4s linear";

    document.body.appendChild(confete);

    requestAnimationFrame(()=>{

        confete.style.top="110vh";

        confete.style.transform+=` translateX(${(Math.random()-0.5)*250}px) rotate(900deg)`;

    });

    setTimeout(()=>{

        confete.remove();

    },4000);

}

    for (let i = 0; i < 350; i++) {
        setTimeout(criarCoracao, i * 15);
    }

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});

// ==========================
// PLAYER DE MÚSICA
// ==========================

botao.addEventListener("click", () => {

    if (musica.paused) {

        musica.play();

    } else {

        musica.pause();

    }

});

musica.addEventListener("play", () => {

    botao.innerHTML = "⏸";

});

musica.addEventListener("pause", () => {

    botao.innerHTML = "▶";

});
// ==========================
// ANIMAÇÃO AO ROLAR
// ==========================

const secoes = document.querySelectorAll("section");

secoes.forEach(secao => {

    secao.classList.add("animar");

});

function revelarSecoes(){

    const alturaTela = window.innerHeight * 0.85;

    secoes.forEach(secao=>{

        if(secao.getBoundingClientRect().top < alturaTela){

            secao.classList.add("ativo");

        }

    });

}

window.addEventListener("scroll", revelarSecoes);

revelarSecoes();
// ==========================
// EFEITO DE DIGITAÇÃO
// ==========================

const textoCarta = document.getElementById("textoCarta");

if (textoCarta) {

    const textoOriginal = textoCarta.innerHTML;

    textoCarta.innerHTML = "";

    let iniciado = false;

    function escreverCarta() {

        if (iniciado) return;

        const topo = textoCarta.getBoundingClientRect().top;

        if (topo < window.innerHeight - 100) {

            iniciado = true;

            let i = 0;

            const intervalo = setInterval(() => {

                textoCarta.innerHTML = textoOriginal.substring(0, i);

                i++;

                if (i > textoOriginal.length) {

                    clearInterval(intervalo);

                }

            }, 15);

        }

    }

    window.addEventListener("scroll", escreverCarta);

    escreverCarta();

}
// ==========================
// INTRO
// ==========================

const intro = document.getElementById("intro");
const gift = document.querySelector(".gift");

if (intro && gift) {
    gift.addEventListener("click", () => {

        const tampa = document.querySelector(".tampa");

        if (tampa) {
            tampa.style.transform = "rotate(-120deg)";
        }

        setTimeout(() => {
            intro.style.display = "none";
        }, 900);

    });
}
// ==========================
// PROGRESSO DA MÚSICA
// ==========================

const progresso = document.querySelector(".progresso");

if (musica && progresso) {

    musica.addEventListener("timeupdate", () => {

        if (!musica.duration) return;

        const porcentagem = (musica.currentTime / musica.duration) * 100;

        progresso.style.width = porcentagem + "%";

    });

}
// ==========================
// BARRA DO AMOR
// ==========================

const amor = document.getElementById("amor");
const textoAmor = document.getElementById("textoAmor");

if (amor && textoAmor) {

    const dataNamoro = new Date("2026-07-04");

    const hoje = new Date();

    const dias = Math.floor((hoje - dataNamoro) / (1000 * 60 * 60 * 24));

    const meta = 365;

    let porcentagem = (dias / meta) * 100;

    if (porcentagem > 100) porcentagem = 100;

    amor.style.width = porcentagem + "%";

    textoAmor.innerHTML =
        `${dias} dias vividos juntos ❤️`;

}
// ==========================
// ANIMAÇÃO DAS FOTOS
// ==========================

const fotos = document.querySelectorAll(".fotos img");

const observerFotos = new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("mostrar");

}

});

},{
threshold:.2
});

fotos.forEach(f=>observerFotos.observe(f))

const fecharFinal = document.getElementById("fecharFinal");

fecharFinal.addEventListener("click", () => {
    final.style.display = "none";
    conteudo.style.display = "block";

    window.scrollTo({
        top: document.body.scrollHeight,
        behavior: "smooth"
    });
});
const ceu = document.getElementById("ceu");

if (ceu) {

    for (let i = 0; i < 90; i++) {

        const estrela = document.createElement("div");

        estrela.className = "estrela";

        estrela.innerHTML = "✦";

        estrela.style.left = Math.random() * 100 + "vw";
        estrela.style.top = Math.random() * 100 + "vh";

        ceu.appendChild(estrela);
    }

}
const sparkles=document.getElementById("sparkles");

function criarSparkle(){

const s=document.createElement("div");

s.className="sparkle";

s.innerHTML="✦";

s.style.left=Math.random()*100+"vw";

s.style.fontSize=(8+Math.random()*18)+"px";

s.style.animationDuration=(6+Math.random()*5)+"s";

sparkles.appendChild(s);

setTimeout(()=>{

s.remove();

},11000);

}

setInterval(criarSparkle,350);
