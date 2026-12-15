// Modelo didático. Execute com node cota-de-voz.js. Nenhuma chamada externa.
const cenarios = [
  { nome: "Repetição", tipo: "aula", cache: true, pedidosDeNarracao: 0 },
  { nome: "Aula nova", tipo: "aula", cache: false, pedidosDeNarracao: 0 },
  { nome: "Pergunta", tipo: "conversa", cache: false, pedidosDeNarracao: 0 },
  { nome: "Falha", tipo: "conversa", cache: false, pedidosDeNarracao: 0, falha: true },
];

function decidir({ tipo, cache, pedidosDeNarracao, falha }) {
  if (cache) return "reproduzir";
  if (tipo === "aula" && pedidosDeNarracao === 0) return "adiar";
  if (tipo === "conversa" && falha) return "tentar voz do aparelho";
  return "sintetizar";
}

for (const cenario of cenarios) console.log(cenario.nome, "→", decidir(cenario));
