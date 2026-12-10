# Buscador de Pokémon (Pokédex React)

Aplicação web de **Pokédex / Buscador de Pokémon** desenvolvida em **React + Vite + Tailwind CSS**, consumindo a API pública **[PokeAPI](https://pokeapi.co/)**. O projeto demonstra o consumo de dados externos na prática com tratamento completo dos estados assíncronos de uma requisição: **Loading (Carregando)**, **Error (Erro de conexão/servidor)**, **Success (Sucesso)** e **404 (Não Encontrado)**.

---

## Funcionalidades Implementadas

- **Carga inicial automática:** Busca um Pokémon padrão (`pikachu`) assim que a página abre, utilizando uma função assíncrona (`async/await`) chamada dentro do `useEffect`.
- **Formulário de busca:** Campo controlado com `useState` e envio via `onSubmit`, permitindo pesquisar qualquer Pokémon pelo nome ou número na Pokédex (normalizando o texto com `.toLowerCase().trim()`).
- **Controle visual dos estados da requisição:**
  - **Carregando (`carregando`):** Exibe feedback visual (`"Carregando Pokémon..."`) enquanto os dados estão sendo buscados.
  - **Erro de Conexão (`erro`):** Exibe um alerta amigável caso ocorra falha de rede ou erro inesperado no servidor, com botão **Tentar novamente**.
  - **Sucesso (`pokemon`):** Renderiza um card estilizado (`CardPokemon`) com arte oficial, número na Pokédex (`#id`), nome, tipos, altura e peso.
- **Tratamento dedicado para erro 404 (`naoEncontrado`):** Exibe uma tela amigável (`TelaNaoEncontrado`) quando nenhum Pokémon corresponde ao termo digitado, acompanhada do botão **Limpar** para resetar o campo e recarregar o estado inicial.

---

## Tecnologias Utilizadas

- **React** (`useState`, `useEffect`)
- **Vite**
- **Tailwind CSS**
- **PokeAPI** (`https://pokeapi.co/api/v2/pokemon/`) consumida com **`fetch` nativo** do navegador

---

## Como Executar o Projeto Localmente

1. **Clone o repositório:**
   ```bash
   git clone https://github.com/davizassu/buscador-pokemon-react.git
   cd buscador-pokemon-react
   ```

2. **Instale as dependências:**
   ```bash
   npm install
   ```

3. **Inicie o servidor de desenvolvimento:**
   ```bash
   npm run dev
   ```

4. Acesse no navegador o endereço exibido no terminal (geralmente `http://localhost:5173`).

---

## Reflexão (Parte 4)

### 1. Por que o `useEffect` é o local ideal para chamadas de API?

Buscar dados em uma API externa é considerado um **efeito colateral (side effect)**, pois envolve comunicação com um recurso fora do ciclo puro de renderização do componente React.

Se uma chamada `fetch` fosse colocada diretamente solta no corpo do componente, ela seria executada **toda vez que o componente renderizasse**. Como a resposta da API atualiza o estado (`setPokemon`), essa mudança de estado provocaria uma nova renderização, que dispararia uma nova requisição — gerando chamadas repetidas desnecessárias ou até um **loop infinito** de requisições.

O `useEffect` resolve esse problema porque executa o código **após a renderização** e de forma controlada pelo seu **array de dependências**: ao passar um array vazio `[]`, garantimos que a busca inicial na API aconteça **apenas uma única vez**, logo após o componente ser montado na tela.

### 2. Como o `try/catch` e o `response.ok` nos ajudam a lidar com erros de rede e erros HTTP?

A função nativa `fetch` possui um comportamento importante: ela **só rejeita a Promise e cai automaticamente no bloco `catch`** quando ocorre uma **falha física de rede** — por exemplo, quando o usuário está sem internet, há erro de DNS ou o servidor está completamente inacessível.

Se o servidor conseguir responder à requisição, mesmo retornando códigos de erro HTTP como **`404 Not Found`** (recurso inexistente) ou **`500 Internal Server Error`** (falha interna no servidor), o `fetch` considera que a comunicação HTTP foi concluída e **não lança erro sozinho**.

Por isso, os dois mecanismos trabalham em conjunto:
- **`if (!resposta.ok)` (e checagens de `resposta.status`, como `404`):** Permite inspecionar se o status HTTP está fora da faixa de sucesso (`200–299`). Assim, podemos tratar o `404` de forma amigável ("Pokémon não encontrado") e usar `throw new Error(...)` para outros erros HTTP (como `500`), forçando a execução a ir para o `catch`.
- **`try/catch` (com `finally`):** Captura tanto as falhas reais de conexão quanto os erros HTTP lançados manualmente após checar `resposta.ok`, evitando que a aplicação quebre e permitindo exibir uma mensagem amigável ao usuário enquanto o `finally` encerra o estado de carregamento.
