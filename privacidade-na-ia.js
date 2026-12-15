// Exemplo didático independente. Execute com node privacidade-na-ia.js
function responder(restrita) {
  const chamadas = ["principal"];
  const principalDisponivel = false;
  if (!principalDisponivel && !restrita) chamadas.push("alternativo");
  return chamadas.join(" → ");
}
console.log("comum", responder(false));
console.log("restrita", responder(true));
