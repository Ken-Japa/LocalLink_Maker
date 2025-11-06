
# LocalLink Maker

Este projeto é uma aplicação web desenvolvida com React e TypeScript, utilizando Vite para o ambiente de desenvolvimento e build. O objetivo principal é facilitar a criação e gerenciamento de links locais, conforme inferido pelo nome do projeto e pelo componente `MakerForm`.

## Tecnologias Utilizadas

*   **Frontend Framework**: React
*   **Build Tool**: Vite
*   **Linguagem**: TypeScript
*   **Estilização/UI**: Componentes de UI personalizados (Button, Card, Input, Textarea)

## Estrutura do Projeto

```
.env.local
.gitignore
App.tsx
README.md
components/
├── CatalogView.tsx
├── Header.tsx
├── MakerForm.tsx
├── PlansPage.tsx
├── SuccessPage.tsx
├── icons/
│   ├── CheckIcon.tsx
│   ├── CopyIcon.tsx
│   ├── GridIcon.tsx
│   ├── ListIcon.tsx
│   ├── PlusIcon.tsx
│   ├── StarIcon.tsx
│   ├── TrashIcon.tsx
│   └── WhatsappIcon.tsx
└── ui/
    ├── Button.tsx
    ├── Card.tsx
    ├── Input.tsx
    └── Textarea.tsx
index.html
index.tsx
metadata.json
services/
└── api.ts
tsconfig.json
types.ts
vite.config.ts
```

## Principais Componentes e Funcionalidades

*   **`App.tsx`**: O componente raiz da aplicação, onde todos os outros componentes são renderizados.
*   **`index.tsx`**: O ponto de entrada da aplicação, responsável por renderizar o componente `App` no DOM.
*   **`components/`**: Este diretório contém os principais componentes da interface do usuário:
    *   **`CatalogView.tsx`**: Provavelmente usado para exibir uma lista ou catálogo de itens, como os links locais criados.
    *   **`Header.tsx`**: O cabeçalho da aplicação, que pode conter navegação ou informações da marca.
    *   **`MakerForm.tsx`**: Um formulário central para a criação de novos links locais.
    *   **`PlansPage.tsx`**: Uma página dedicada a exibir diferentes planos ou opções, talvez para recursos premium ou diferentes tipos de links.
    *   **`SuccessPage.tsx`**: Uma página de confirmação exibida após uma ação bem-sucedida, como a criação de um link.
    *   **`components/icons/`**: Contém vários ícones SVG que são usados em toda a aplicação para melhorar a experiência do usuário.
    *   **`components/ui/`**: Contém componentes de interface do usuário reutilizáveis e genéricos, como `Button`, `Card`, `Input` e `Textarea`.
*   **`services/api.ts`**: Este arquivo é responsável por lidar com a comunicação com o backend, fazendo requisições HTTP para a API.
*   **`types.ts`**: Define as interfaces e tipos de dados TypeScript usados em todo o projeto, garantindo a consistência e a segurança de tipo.

## Como Configurar e Executar o Projeto

### Pré-requisitos

Certifique-se de ter o Node.js e o npm (ou Yarn) instalados em sua máquina.

### Instalação

1.  **Clone o repositório:**

    ```bash
    git clone https://github.com/Ken-Japa/LocalLink_Maker.git
    cd LocalLink_Maker
    ```

2.  **Instale as dependências:**

    ```bash
    npm install
    # ou
    yarn install
    ```

### Execução

Para iniciar o servidor de desenvolvimento:

```bash
npm run dev
# ou
yarn dev
```

O aplicativo estará disponível em `http://localhost:5173` (ou outra porta, se configurado no `vite.config.ts`).

### Build para Produção

Para criar uma versão otimizada para produção:

```bash
npm run build
# ou
yarn build
```

Os arquivos de build serão gerados na pasta `dist/`.

## Próximos Passos (Tarefa Futura)

*   **Conectar com Supabase**: Estudar e implementar a conexão do aplicativo com o Supabase para gerenciamento de banco de dados e autenticação.
*   **Configuração de Backend**: Guiar na configuração de um backend, possivelmente utilizando as funcionalidades do Supabase ou outra solução.
