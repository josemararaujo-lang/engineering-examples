// Exemplo didático independente. Execute com node pontuacao-e-conquistas.js
let pagas = 0b101;
let bonusPago = false;
function registrar(concluidas) {
  const novas = concluidas & ~pagas;
  pagas |= novas;
  const bonus = concluidas === 0b111 && !bonusPago;
  if (bonus) bonusPago = true;
  console.log(novas.toString(2).padStart(3, "0"), "bônus", bonus);
}
registrar(0b111);
registrar(0b111);
