# 🧠 Quiz de Perguntas

Quiz interativo de múltipla escolha sobre conceitos de tecnologia — banco de dados, arquitetura de software, lógica de programação e fundamentos de desenvolvimento web.

Construído com **HTML, CSS e JavaScript puro** (sem frameworks ou bibliotecas), com as perguntas carregadas dinamicamente de um arquivo JSON externo via `fetch()`.

🔗 **[Acessar o projeto](https://ricardobertolucci.github.io/Quiz-Perguntas/)**

![Tela do quiz](./assets/quiz.png)

---

## ✨ Funcionalidades

- **Banco de perguntas externo** — 10 perguntas carregadas de `data/perguntas.json` via `fetch()`, sem nenhum conteúdo fixo no HTML
- **Alternativas embaralhadas** a cada partida, usando o algoritmo **Fisher-Yates**
- **Uma pergunta por vez**, com indicador numérico e barra de progresso
- **Cronômetro de 30 segundos por pergunta**, que pisca em vermelho nos últimos 5 segundos
- **Tempo esgotado conta como erro** e revela a resposta correta
- **Feedback visual imediato** — verde na alternativa correta, vermelho nas incorretas
- **Trava de resposta única** — não é possível responder a mesma pergunta duas vezes
- **Tela de resultado** com total de acertos, erros, porcentagem de aproveitamento e mensagem personalizada por faixa de desempenho
- **Botão de reiniciar**, que zera o placar e reembaralha tudo
- **Layout responsivo** para desktop, tablet e mobile

---

## 🛠️ Tecnologias

- **HTML5** — marcação semântica
- **CSS3** — Flexbox, Grid, variáveis CSS, `clip-path`, animações com `@keyframes` e media queries
- **JavaScript (ES6+)** — manipulação do DOM, `fetch` com `async/await`, spread operator, `setInterval`
- **JSON** — armazenamento do banco de perguntas
- **Metodologia BEM** — convenção de nomenclatura das classes CSS

---

## 📁 Estrutura do projeto

```
quiz/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── quiz.js
├── data/
│   └── perguntas.json
├── assets/
│   └── quiz.png
└── README.md
```

Cada pergunta no JSON segue este formato:

```json
{
  "question": "Texto da pergunta",
  "answers": ["Alternativa A", "Alternativa B", "Alternativa C", "Alternativa D"],
  "correctAnswer": 1
}
```

O campo `correctAnswer` guarda o **índice** da alternativa correta dentro do array `answers`, considerando sempre a ordem original do arquivo.

---

## 🚀 Como executar localmente

O projeto usa `fetch()` para carregar o JSON, e navegadores bloqueiam requisições a arquivos locais por política de segurança (CORS). Por isso **não basta abrir o `index.html` com dois cliques** — é preciso servir os arquivos por HTTP.

**Opção 1 — Extensão Live Server (VS Code)**

1. Instale a extensão **Live Server**
2. Clique com o botão direito no `index.html` → *Open with Live Server*

**Opção 2 — Servidor local via terminal**

```bash
npx serve
```

Depois acesse o endereço exibido no terminal.

---

## 📏 Regras de negócio

| Regra | Comportamento |
|---|---|
| Pontuação | 1 ponto por acerto |
| Tempo por pergunta | 30 segundos |
| Tempo esgotado | Contabilizado como erro, revelando a alternativa correta |
| Resposta repetida | Bloqueada — cada pergunta aceita apenas uma resposta |
| Aproveitamento ≥ 80% | Mensagem de excelente desempenho |
| Aproveitamento entre 50% e 79% | Mensagem de incentivo |
| Aproveitamento < 50% | Mensagem sugerindo revisão dos conceitos |

---

## 🧩 Decisões técnicas

**Fisher-Yates em vez de `sort(() => Math.random() - 0.5)`**
O truque com `sort()` é comum, mas gera um embaralhamento enviesado — algumas ordens saem com probabilidade maior que outras, porque a função de comparação é inconsistente. O Fisher-Yates percorre o array do fim para o começo sorteando um índice dentro da faixa ainda não embaralhada, garantindo distribuição uniforme.

**Cópia do array antes de embaralhar**
Arrays em JavaScript são tipos de referência — atribuí-los com `=` não cria uma cópia, apenas um segundo nome para o mesmo dado na memória. Embaralhar o array vindo do JSON diretamente corromperia a ordem original e invalidaria o índice guardado em `correctAnswer` nas partidas seguintes. A solução foi embaralhar uma cópia criada com spread (`[...]`), preservando o dado original intacto.

**Comparação por texto, não por índice**
Como as alternativas mudam de posição a cada partida, o índice deixa de ser uma referência confiável após o embaralhamento. A verificação da resposta é feita comparando o texto da alternativa escolhida com o texto da alternativa correta, que continua sempre acessível pela ordem original do JSON.

**Classes de estado separadas do BEM**
Classes utilitárias como `.is-hidden` ficam fora da convenção `bloco__elemento--modificador` de propósito: elas não descrevem estilo, e sim um estado momentâneo. Por serem declaradas ao final da folha de estilo, vencem os componentes por ordem de cascata quando aplicadas.

---

## 👤 Autor

**Ricardo Zampolo Bertolucci Cruz**

[LinkedIn](https://www.linkedin.com/in/ricardo-bertolucci/) · [GitHub](https://github.com/RicardoBertolucci)