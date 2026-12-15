// Exemplo didático independente. Execute com node escolha-de-modelos.js
const perfis = { conversa: "forte", tecnica: "forte", treino: "principal" };
function escolher(tarefa, modelos, excecoes = {}) {
  if (!Object.hasOwn(perfis, tarefa)) throw Error("Tarefa desconhecida");
  return excecoes[tarefa] ?? modelos[perfis[tarefa]] ?? modelos.principal;
}
const modelos = { principal: "A", forte: "B" };
for (const tarefa of Object.keys(perfis)) {
  console.log(tarefa, escolher(tarefa, modelos, { conversa: "A" }));
}
console.log("sem perfil forte", escolher("tecnica", { principal: "A" }));
