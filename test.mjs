import assert from 'node:assert/strict'
import {execFileSync} from 'node:child_process'

const cases = [
  [
    "avaliacao-de-respostas.js",
    "\"7 dias\" true\n\"7 dias e acesso vitalício\" false\n\"\" false\n\"Não são sete dias\" true"
  ],
  [
    "cota-de-voz.js",
    "Repetição → reproduzir\nAula nova → adiar\nPergunta → sintetizar\nFalha → tentar voz do aparelho"
  ],
  [
    "escolha-de-modelos.js",
    "conversa A\ntecnica B\ntreino A\nsem perfil forte A"
  ],
  [
    "fontes-e-rag.js",
    "[\"Regulamento de avaliação\"]\n[]"
  ],
  [
    "pontuacao-e-conquistas.js",
    "010 bônus true\n000 bônus false"
  ],
  [
    "privacidade-na-ia.js",
    "comum principal → alternativo\nrestrita principal"
  ],
  [
    "revisao-diaria.js",
    "B, A, D"
  ],
  [
    "voz-em-tempo-real.js",
    "chegada 2, 1\nreprodução 1, 2"
  ]
]
for(const [file, expected] of cases){
  const actual = execFileSync(process.execPath,[file],{encoding:'utf8',timeout:5000})
  assert.equal(actual.trim(),expected,file)
}
console.log('8 examples passed.')
