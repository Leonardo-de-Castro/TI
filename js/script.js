/* ===== EDITE AQUI: seus dados de contato ===== */
const WHATSAPP = "5500000000000";            // país + DDD + número, só dígitos
const EMAIL = "seuemail@exemplo.com";

const $ = (s) => document.querySelector(s);
const linkWhats = (texto) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`;
document.documentElement.classList.add("js");
$("#ano").textContent = new Date().getFullYear();
document.querySelectorAll("[data-whatsapp]").forEach((a) => { a.href = linkWhats("Olá! Vi seu site e gostaria de um atendimento."); });

/* Menu no celular */
const botao = $(".menu-btn"), menu = $("#menu");
const abrirMenu = (abrir) => { menu.classList.toggle("aberto", abrir); botao.setAttribute("aria-expanded", abrir); };
botao.addEventListener("click", () => abrirMenu(!menu.classList.contains("aberto")));
menu.addEventListener("click", (e) => { if (e.target.matches("a")) abrirMenu(false); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") abrirMenu(false); });

/* Animação de entrada e link ativo no menu */
if ("IntersectionObserver" in window) {
  const revelar = new IntersectionObserver((itens) => itens.forEach((i) => {
    if (i.isIntersecting) { i.target.classList.add("visivel"); revelar.unobserve(i.target); }
  }), { rootMargin: "0px 0px -60px" });
  document.querySelectorAll(".revelar").forEach((el) => revelar.observe(el));

  const ativo = new IntersectionObserver((itens) => itens.forEach((i) => {
    if (i.isIntersecting) menu.querySelectorAll("a").forEach((a) =>
      a.classList.toggle("ativo", a.hash === "#" + i.target.id));
  }), { rootMargin: "-40% 0px -55%" });
  document.querySelectorAll("main section").forEach((s) => ativo.observe(s));
} else {
  document.querySelectorAll(".revelar").forEach((el) => el.classList.add("visivel"));
}

/* Validação e envio do formulário */
const form = $("#form"), status = $("#status");
const campos = [...form.querySelectorAll("input, textarea")];
function validar(campo) {
  const valor = campo.value.trim();
  let erro = "";
  if (!valor) erro = "Preencha este campo.";
  else if (campo.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valor)) erro = "Use um e-mail como nome@dominio.com.";
  else if (valor.length < campo.minLength) erro = `Digite pelo menos ${campo.minLength} caracteres.`;
  campo.setAttribute("aria-invalid", Boolean(erro));
  $("#erro-" + campo.id).textContent = erro;
  return !erro;
}
campos.forEach((c) => c.addEventListener("blur", () => validar(c)));
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const invalidos = campos.filter((c) => !validar(c));
  if (invalidos.length) { invalidos[0].focus(); status.textContent = "Corrija os campos marcados."; return; }
  const { nome, email, mensagem } = Object.fromEntries(new FormData(form));
  const texto = `Olá! Sou ${nome.trim()} (${email.trim()}).\n\n${mensagem.trim()}`;
  const porEmail = e.submitter && e.submitter.value === "email";
  const url = porEmail ? `mailto:${EMAIL}?subject=${encodeURIComponent("Contato pelo site")}&body=${encodeURIComponent(texto)}` : linkWhats(texto);
  const link = document.createElement("a");
  link.href = url; link.target = "_blank"; link.rel = "noopener";
  link.textContent = porEmail ? "Abrir o e-mail" : "Abrir o WhatsApp";
  status.replaceChildren("Mensagem pronta. Toque para enviar: ", link);
});

/* Diagnóstico por sintoma: [botão, causas prováveis, o que fazer antes] */
const SINTOMAS = [
  ["Está lento", "Programas demais iniciando juntos, disco cheio ou HD antigo.", "Anote desde quando começou."],
  ["Não liga", "Fonte, cabo, bateria, memória ou disco.", "Teste outra tomada e não force várias tentativas."],
  ["Sem internet", "Roteador, cabo, configuração ou driver de rede.", "Desligue o roteador por 30 segundos e ligue de novo."],
  ["Pop-ups estranhos", "Extensões ou programas indesejados, possivelmente vírus.", "Não digite senhas nele até ser verificado."],
  ["Quero formatar", "Sistema corrompido, muito pesado ou troca de dono.", "Liste os arquivos que não podem ser perdidos."]
];
let atual = 0;
const chips = SINTOMAS.map(([nome], i) => {
  const b = document.createElement("button");
  b.type = "button"; b.textContent = nome;
  b.addEventListener("click", () => mostrar(i));
  $("#sintomas").append(b);
  return b;
});
function mostrar(i) {
  atual = i;
  chips.forEach((b, n) => b.setAttribute("aria-pressed", n === i));
  const [, causa, antes] = SINTOMAS[i];
  $("#resposta").innerHTML = `<p><b>Causas comuns:</b> ${causa}</p><p><b>Antes do atendimento:</b> ${antes}</p>`;
}
mostrar(0);

/* Leva o assunto escolhido para o formulário */
function pedir(assunto) {
  const caixa = $("#mensagem");
  caixa.value = `Olá! Preciso de ajuda com: ${assunto}.`;
  validar(caixa);
  $("#contato").classList.add("visivel");
  $("#contato").scrollIntoView();
  $("#nome").focus({ preventScroll: true });
}
$("#pedir-diagnostico").addEventListener("click", () => pedir(SINTOMAS[atual][0].toLowerCase()));
document.querySelectorAll("[data-pedido]").forEach((b) => b.addEventListener("click", () => pedir(b.dataset.pedido.toLowerCase())));

/* Filtro do portfólio */
const filtros = document.querySelectorAll("[data-filtro]");
filtros.forEach((b) => b.addEventListener("click", () => {
  filtros.forEach((f) => f.setAttribute("aria-pressed", f === b));
  document.querySelectorAll("[data-cat]").forEach((p) => { p.hidden = b.dataset.filtro !== "todos" && p.dataset.cat !== b.dataset.filtro; });
}));
