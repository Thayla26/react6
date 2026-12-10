# Buscador de Pokémon · Entregável 6

Aplicação web feita com **React** e **Tailwind CSS** que consome a API pública [PokeAPI](https://pokeapi.co). O usuário digita o nome (ou o número) de um Pokémon e vê um card com imagem, tipos, altura e peso.

## Funcionalidades

- Busca de Pokémon por nome ou número (ex.: `charmander` ou `25`).
- Busca automática do **Pikachu** ao abrir a página.
- Quatro estados de tela bem definidos:
  - **Carregando:** spinner animado enquanto a API responde.
  - **Sucesso:** card com imagem oficial, número, nome, tipos, altura e peso.
  - **Não encontrado (404):** tela amigável com o botão **Limpar**, que reseta a busca.
  - **Erro de conexão:** aviso quando não é possível falar com o servidor.

## Tecnologias

- [React 19](https://react.dev) (hooks `useState` e `useEffect`)
- [Vite](https://vite.dev) como ferramenta de build e servidor de desenvolvimento
- [Tailwind CSS 3](https://tailwindcss.com) para os estilos
- [ESLint](https://eslint.org) para padronização do código
- [PokeAPI](https://pokeapi.co) como fonte dos dados

## Como rodar o projeto

Pré-requisito: ter o [Node.js](https://nodejs.org) instalado.

```bash
# 1. Clone o repositório
git clone https://github.com/manuelevian4-pixel/entregavel6-api.git

# 2. Entre na pasta
cd entregavel6-api

# 3. Instale as dependências
npm install

# 4. Inicie o servidor de desenvolvimento
npm run dev
```

Depois, abra no navegador o endereço que aparecer no terminal (normalmente `http://localhost:5173`).

### Outros comandos

| Comando           | O que faz                                   |
| ----------------- | ------------------------------------------- |
| `npm run dev`     | Inicia o servidor de desenvolvimento        |
| `npm run build`   | Gera a versão de produção na pasta `dist/`  |
| `npm run preview` | Mostra localmente a versão de produção      |
| `npm run lint`    | Verifica o código com o ESLint              |

## Estrutura do projeto

```
entregavel6-api/
├── public/
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── assets/             # Imagens do projeto
│   ├── components/
│   │   └── PokemonCard.jsx # Card que exibe os dados do Pokémon
│   ├── App.jsx             # Componente principal (busca, estados e tela)
│   ├── main.jsx            # Ponto de entrada do React
│   └── index.css           # Estilos globais e diretivas do Tailwind
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── eslint.config.js
```

## O que foi feito em cada parte

- **Parte 1:** função assíncrona `buscarPokemon` com `async/await`, chamada dentro de um `useEffect` ao abrir a página.
- **Parte 2:** formulário de busca controlado com `useState` e tratamento dos estados de Loading (spinner), Error (falha na conexão) e Success (dados em um card do Tailwind).
- **Parte 3:** quando a API retorna 404, aparece a tela "Pokémon não encontrado" com o botão **Limpar**.
- **Parte 4:** reflexão abaixo.

## Parte 4: Reflexão

**Por que o `useEffect` é o local ideal para chamadas de API? Como o `try/catch` e o `response.ok` nos ajudam a lidar com erros de rede e erros HTTP?**

O `useEffect` roda depois que o componente aparece na tela, fora da renderização. Se a chamada de API ficasse direto no corpo do componente, ela seria feita a cada nova renderização, e como a resposta atualiza o estado e o estado provoca uma nova renderização, isso viraria um loop infinito de requisições. Com o `useEffect` e o array de dependências, controlamos exatamente quando a busca acontece. Com `[]`, por exemplo, ela roda só uma vez, ao abrir a página.

O `try/catch` captura os erros de rede, como falta de internet ou servidor fora do ar, situações em que o `fetch` nem consegue receber uma resposta. Sem ele, a aplicação quebraria. Já o `response.ok` resolve outro problema: o `fetch` não considera erro quando o servidor responde com status 404 ou 500, porque, para ele, a requisição funcionou. Por isso conferimos o `response.ok` (ou o `status`) e, se der problema, mostramos uma mensagem ou lançamos um erro com `throw new Error()`. Juntos, eles garantem que o usuário sempre veja um retorno claro: carregando, erro, não encontrado ou os dados.

## Autoria

Projeto desenvolvido como atividade acadêmica (Entregável 6 · Consumo de API Pública).
