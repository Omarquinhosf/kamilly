const dataAniversario =
new Date("2026-06-06T00:00:00");

function mostrarVideo(){

document.getElementById("tela1")
.classList.remove("ativa");

document.getElementById("tela2")
.classList.add("ativa");

}

function atualizarContador(){

const agora = new Date();

const diferenca =
dataAniversario - agora;

if(diferenca <= 0){

mostrarVideo();
return;

}

const horas =
Math.floor((diferenca %
(1000*60*60*24))
/
(1000*60*60));

const minutos =
Math.floor((diferenca %
(1000*60*60))
/
(1000*60));

const segundos =
Math.floor((diferenca %
(1000*60))
/
1000);

document.getElementById("contador")
.innerHTML =
`${String(horas).padStart(2,'0')}:${String(minutos).padStart(2,'0')}:${String(segundos).padStart(2,'0')}`;

}

setInterval(atualizarContador,1000);

atualizarContador();

document.addEventListener("keydown",(e)=>{

if(e.key.toLowerCase()==="k"){
mostrarVideo();
}

});

function abrirCaixa(){

document.getElementById("tela2")
.classList.remove("ativa");

document.getElementById("tela3")
.style.display="flex";

verificarCartas();

}

function verificarCartas(){

let todas=true;

for(let i=1;i<=6;i++){

const status=
localStorage.getItem("carta"+i);

const elemento=
document.getElementById("carta"+i);

if(status==="lida"){

if(elemento){
elemento.style.display="none";
}

}else{

todas=false;

}

}

if(todas){

document.getElementById("tela3")
.style.display="none";

document.getElementById("muralFinal")
.style.display="flex";

}

}

verificarCartas();