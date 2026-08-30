const VERBOS = [
  {v:"abrir",p:"abierto",g:"c1",gl:"to open"},
  {v:"cubrir",p:"cubierto",g:"c1",gl:"to cover"},
  {v:"escribir",p:"escrito",g:"c1",gl:"to write"},
  {v:"poner",p:"puesto",g:"c1",gl:"to put"},
  {v:"romper",p:"roto",g:"c1",gl:"to break"},
  {v:"ver",p:"visto",g:"c1",gl:"to see"},
  {v:"volver",p:"vuelto",g:"c1",gl:"to come back"},
  {v:"morir",p:"muerto",g:"c1",gl:"to die"},
  {v:"resolver",p:"resuelto",g:"c1",gl:"to solve"},
  {v:"hacer",p:"hecho",g:"c2",gl:"to do / to make"},
  {v:"decir",p:"dicho",g:"c2",gl:"to say"},
  {v:"satisfacer",p:"satisfecho",g:"c2",gl:"to satisfy"},
  {v:"leer",p:"leído",g:"c3",gl:"to read"},
  {v:"creer",p:"creído",g:"c3",gl:"to believe"},
  {v:"traer",p:"traído",g:"c3",gl:"to bring"},
  {v:"oír",p:"oído",g:"c3",gl:"to hear"},
  {v:"caer",p:"caído",g:"c3",gl:"to fall"},
  {v:"reír",p:"reído",g:"c3",gl:"to laugh"},
  {v:"sonreír",p:"sonreído",g:"c3",gl:"to smile"},
  {v:"poseer",p:"poseído",g:"c3",gl:"to own"},
  {v:"descubrir",p:"descubierto",g:"c4",gl:"to discover"},
  {v:"describir",p:"descrito",g:"c4",gl:"to describe"},
  {v:"inscribir",p:"inscrito",g:"c4",gl:"to enroll"},
  {v:"transcribir",p:"transcrito",g:"c4",gl:"to transcribe"},
  {v:"componer",p:"compuesto",g:"c4",gl:"to compose"},
  {v:"suponer",p:"supuesto",g:"c4",gl:"to suppose"},
  {v:"reponer",p:"repuesto",g:"c4",gl:"to put back"},
  {v:"devolver",p:"devuelto",g:"c4",gl:"to give back"},
  {v:"envolver",p:"envuelto",g:"c4",gl:"to wrap"},
  {v:"deshacer",p:"deshecho",g:"c4",gl:"to undo"},
  {v:"predecir",p:"predicho",g:"c4",gl:"to predict"},
  {v:"prever",p:"previsto",g:"c4",gl:"to foresee"},
  {v:"freír",p:"frito · freído",g:"c5",gl:"to fry"},
  {v:"imprimir",p:"impreso · imprimido",g:"c5",gl:"to print"},
  {v:"proveer",p:"provisto · proveído",g:"c5",gl:"to supply"},
  {v:"hablar",p:"hablado",g:"c6",gl:"to speak"},
  {v:"comer",p:"comido",g:"c6",gl:"to eat"},
  {v:"vivir",p:"vivido",g:"c6",gl:"to live"},
  {v:"ser",p:"sido",g:"c6",gl:"to be (essence)"},
  {v:"ir",p:"ido",g:"c6",gl:"to go"},
  {v:"estar",p:"estado",g:"c6",gl:"to be (state)"},
  {v:"tener",p:"tenido",g:"c6",gl:"to have"},
  {v:"dar",p:"dado",g:"c6",gl:"to give"},
  {v:"salir",p:"salido",g:"c6",gl:"to go out"},
  {v:"construir",p:"construido",g:"c6",gl:"to build"},
  {v:"incluir",p:"incluido",g:"c6",gl:"to include"}
];

const AUX = ["he","has","ha","hemos","habéis","han"];
const PRON = ["yo","tú","él / ella / usted","nosotros / nosotras","vosotros / vosotras","ustedes / ellos / ellas"];
const FILTROS = [
  ["todos","Todos",""],
  ["c1","‑to","c1"],
  ["c2","‑cho","c2"],
  ["c3","‑ído","c3"],
  ["c4","derivados","c4"],
  ["c5","dobles","c5"],
  ["c6","regulares","c6"]
];

const picker = document.getElementById("picker");
const conjbox = document.getElementById("conjbox");
const filtros = document.getElementById("filtros");
const conteo = document.getElementById("conteo");
let filtroActivo = "todos";
let seleccion = 0;

function pintarVerbo(i){
  const d = VERBOS[i];
  seleccion = i;
  const primero = d.p.split(" · ")[0];
  const filas = AUX.map((a,k)=>
    `<tr><th>${PRON[k]}</th><td><span class="aux">${a}</span> <span class="ch">${primero}</span></td></tr>`).join("");
  const doble = d.p.includes(" · ")
    ? `<div class="note-box" style="--accent:var(--${d.g})"><span class="tag">Participio doble</span>También es correcto <span class="mono">${d.p.split(" · ")[1]}</span> con el auxiliar.</div>`
    : "";
  conjbox.innerHTML =
    `<table class="conj" style="--accent:var(--${d.g})">
       <caption>${d.v} <span class="gl gloss">${d.gl}</span></caption>${filas}
     </table>${doble}`;
  [...picker.children].forEach(b=>b.setAttribute("aria-pressed", Number(b.dataset.i)===i));
}

function pintarPicker(){
  picker.innerHTML = "";
  const visibles = VERBOS.map((d,i)=>[d,i]).filter(([d])=> filtroActivo==="todos" || d.g===filtroActivo);
  visibles.forEach(([d,i])=>{
    const b = document.createElement("button");
    b.type="button"; b.textContent=d.v; b.dataset.i=i;
    b.style.setProperty("--pc",`var(--${d.g})`);
    b.setAttribute("aria-pressed", String(i===seleccion));
    b.addEventListener("click",()=>pintarVerbo(i));
    picker.appendChild(b);
  });
  conteo.textContent = visibles.length + " verbos";
}

FILTROS.forEach(([id,texto,gcol])=>{
  const b = document.createElement("button");
  b.type="button"; b.textContent=texto;
  if(gcol) b.style.setProperty("--pc",`var(--${gcol})`);
  b.setAttribute("aria-pressed", String(id==="todos"));
  b.addEventListener("click",()=>{
    filtroActivo = id;
    [...filtros.children].forEach(x=>x.setAttribute("aria-pressed", x===b));
    pintarPicker();
  });
  filtros.appendChild(b);
});
pintarPicker();
pintarVerbo(0);

const QUIZ = [
  {s:"Yo nunca ___ esa serie.", o:["he visto","he veído","he vido"], ok:0},
  {s:"¿Tú le ___ la verdad?", o:["has dicido","has dicho","has decido"], ok:1},
  {s:"Nosotros ___ el informe esta mañana.", o:["hemos escribido","hemos escrito","hemos escripto"], ok:1},
  {s:"Ellos ___ la puerta sin permiso.", o:["han abrido","han abierto","han abrito"], ok:1},
  {s:"Vosotros ___ muy tarde otra vez.", o:["habéis volvido","habéis vuelto","habéis volvado"], ok:1},
  {s:"Yo ___ el periódico entero.", o:["he leido","he leído","he leyido"], ok:1},
  {s:"La empresa ___ un puente nuevo.", o:["ha construído","ha construido","ha construto"], ok:1},
  {s:"¿Quién ___ el vaso?", o:["ha rompido","ha roto","ha rompto"], ok:1},
  {s:"Ella ___ el libro en dos páginas.", o:["ha describido","ha descrito","ha descripto"], ok:1},
  {s:"Ustedes ya ___ el dinero.", o:["han devolvido","han devuelto","han devolvado"], ok:1},
  {s:"Todavía no me ___ el paquete.", o:["han traido","han traído","han trayido"], ok:1},
  {s:"Yo ___ terminado el trabajo.", o:["he ya","ya he","he ya no"], ok:1},
  {s:"Las cartas las ___ esta mañana.", o:["he escritas","he escrito","han escritas"], ok:1},
  {s:"Nosotros ___ a Lisboa dos veces.", o:["hemos ido","somos idos","hemos ida"], ok:0},
  {s:"El técnico ___ el problema.", o:["ha resolvido","ha resuelto","ha resolvado"], ok:1},
  {s:"¿Vosotras ___ el documento?", o:["habéis imprimido","habéis imprimado","habéis imprimir"], ok:0},
  {s:"Nadie ___ nada todavía.", o:["ha oído","ha oido","ha oyido"], ok:0},
  {s:"Yo ___ la mesa hace un rato.", o:["he ponido","he puesto","he pongo"], ok:1}
];
function pintarQuiz(el, desde, hasta){
  el.innerHTML = QUIZ.slice(desde,hasta).map(q=>
    `<div class="q"><div class="stem">${q.s}</div><div class="opts">${
      q.o.map((t,i)=>`<span class="opt${i===q.ok?' ok':''}">${t}</span>`).join("")
    }</div></div>`).join("");
}
pintarQuiz(document.getElementById("quizA"),0,6);
pintarQuiz(document.getElementById("quizB"),6,12);
pintarQuiz(document.getElementById("quizC"),12,18);

const slides = [...document.querySelectorAll(".slide")];
const bar = document.querySelector("#progress i");
const count = document.getElementById("count");
const label = document.getElementById("label");
let cur = 0;

function ir(n){
  cur = Math.max(0, Math.min(slides.length-1, n));
  slides.forEach((s,i)=>s.classList.toggle("active", i===cur));
  const s = slides[cur];
  const color = `var(--${s.dataset.color||"c4"})`;
  document.documentElement.style.setProperty("--accent", color);
  s.style.setProperty("--accent", color);
  bar.style.width = ((cur+1)/slides.length*100)+"%";
  count.textContent = String(cur+1).padStart(2,"0")+" / "+slides.length;
  label.textContent = s.dataset.label||"";
  s.scrollTop = 0;
}
document.getElementById("next").onclick = ()=>ir(cur+1);
document.getElementById("prev").onclick = ()=>ir(cur-1);
document.addEventListener("keydown", e=>{
  if(e.key==="ArrowRight"||e.key==="PageDown"||e.key===" "){e.preventDefault();ir(cur+1);}
  else if(e.key==="ArrowLeft"||e.key==="PageUp"){e.preventDefault();ir(cur-1);}
  else if(e.key==="Home"){ir(0);}
  else if(e.key==="End"){ir(slides.length-1);}
  else if(e.key==="r"||e.key==="R"){slides[cur].classList.toggle("revealed");}
});
document.querySelectorAll("[data-reveal]").forEach(b=>{
  b.addEventListener("click", ()=>{
    const s = b.closest(".slide");
    s.classList.toggle("revealed");
    b.textContent = s.classList.contains("revealed") ? "Ocultar respuestas" : "Mostrar respuestas";
  });
});
ir(0);
