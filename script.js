const valorInput = document.querySelector('.valorInput')
const btn = document.querySelector('.btn')
const msg = document.querySelector('.msg')

const mensagens = [
  'Filipenses 4:13 — Tudo posso naquele que me fortalece. (Deus nos dá força para superar desafios.)',
  'Salmos 23:1 — O Senhor é o meu pastor; nada me faltará. (Deus cuida de nós em todos os momentos.)',
  'Provérbios 3:5 — Confia no Senhor de todo o teu coração. (Devemos confiar nos planos de Deus.)',
  'Salmos 37:5 — Entrega o teu caminho ao Senhor. (Coloque seus planos nas mãos de Deus.)',
  'Isaías 41:10 — Não temas, porque eu sou contigo. (Deus está ao nosso lado nas dificuldades.)',
  'Mateus 19:26 — Para Deus tudo é possível. (Com Deus, sempre existe esperança.)',
  'Salmos 46:1 — Deus é o nosso refúgio e fortaleza. (Ele é nossa proteção nos momentos difíceis.)',
  'Jeremias 29:11 — Pensamentos de paz e não de mal. (Deus tem planos de esperança para nós.)',
  '1 Coríntios 16:14 — Todas as vossas coisas sejam feitas com amor. (O amor deve estar presente em nossas atitudes.)',
  'Salmos 119:105 — Lâmpada para os meus pés é tua palavra. (A Palavra de Deus guia nossos caminhos.)',
  'Romanos 12:12 — Alegrai-vos na esperança. (Devemos manter a esperança mesmo nas dificuldades.)',
  'João 14:27 — Deixo-vos a paz, a minha paz vos dou. (Jesus oferece uma paz que vai além das circunstâncias.)',
  'Salmos 34:8 — Provai e vede que o Senhor é bom. (Deus demonstra sua bondade em nossa vida.)',
  'Josué 1:9 — Sê forte e corajoso. (Tenha coragem, pois Deus está com você.)',
  'Provérbios 16:3 — Confia ao Senhor as tuas obras. (Entregue seus projetos e objetivos a Deus.)',
  'Mateus 5:16 — Assim resplandeça a vossa luz. (Nossas atitudes podem inspirar outras pessoas.)',
  'Salmos 121:2 — O meu socorro vem do Senhor. (Deus é nossa fonte de ajuda e proteção.)',
  'Romanos 8:28 — Todas as coisas contribuem juntamente para o bem. (Deus pode transformar situações difíceis em aprendizado.)',
  '1 Pedro 5:7 — Lançando sobre ele toda a vossa ansiedade. (Podemos entregar nossas preocupações a Deus.)',
  'Números 6:24 — O Senhor te abençoe e te guarde. (Uma linda mensagem de proteção e bênção.)'
]

let novaMsg
let msgSorteada
let ultimoindice = null

btn.addEventListener('click', () => {
  exibirMensagem()
})

valorInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') exibirMensagem()
})

function exibirMensagem() {
  if (!valorInput.value.trim()) return msg.innerHTML = 'Digite o seu nome por favor!'
  novaMensagem()
  msg.innerHTML = `${valorInput.value}, para a sua reflexção: ${msgSorteada}`
  limpaInput()
}

function novaMensagem() {
  novaMsg = Math.floor(Math.random() * mensagens.length)

  while (novaMsg === ultimoindice) {
    novaMsg = Math.floor(Math.random() * mensagens.length)
  }

  msgSorteada = mensagens[novaMsg]
  ultimoindice = novaMsg

}

function limpaInput() {
  return valorInput.value = ''
}


