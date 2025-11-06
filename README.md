# LocalLink Maker

Este projeto é uma aplicação web desenvolvida com Next.js e TypeScript. O objetivo principal é facilitar a criação e gerenciamento de links locais.

## Tecnologias Utilizadas

- **Frontend Framework**: Next.js
- **Linguagem**: TypeScript
- **Estilização/UI**: Componentes de UI personalizados (Button, Card, Input, Textarea)

## Estrutura do Projeto

```
.env.local
.gitignore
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
next-env.d.ts
next.config.js
package.json
package-lock.json
pages/
├── [slug].tsx
├── _app.tsx
├── api/
│   └── catalog/
├── edit/
│   └── [token].tsx
├── index.tsx
├── plans.tsx
└── success.tsx
postcss.config.js
services/
└── api.ts
tailwind.config.js
types.ts
tsconfig.json
```

## Principais Componentes e Funcionalidades

- **`pages/`**: Este diretório contém as páginas da aplicação, onde cada arquivo React se torna uma rota. Por exemplo, `pages/index.tsx` é a página inicial, `pages/[slug].tsx` é uma rota dinâmica para catálogos, e `pages/api/catalog/` contém endpoints de API.
- **`components/`**: Este diretório contém os principais componentes da interface do usuário:
  - **`CatalogView.tsx`**: Provavelmente usado para exibir uma lista ou catálogo de itens, como os links locais criados.
  - **`Header.tsx`**: O cabeçalho da aplicação, que pode conter navegação ou informações da marca.
  - **`MakerForm.tsx`**: Um formulário central para a criação de novos links locais.
  - **`PlansPage.tsx`**: Uma página dedicada a exibir diferentes planos ou opções, talvez para recursos premium ou diferentes tipos de links.
  - **`SuccessPage.tsx`**: Uma página de confirmação exibida após uma ação bem-sucedida, como a criação de um link.
  - **`components/icons/`**: Contém vários ícones SVG que são usados em toda a aplicação para melhorar a experiência do usuário.
  - **`components/ui/`**: Contém componentes de interface do usuário reutilizáveis e genéricos, como `Button`, `Card`, `Input` e `Textarea`.
- **`services/api.ts`**: Este arquivo é responsável por lidar com a comunicação com o backend, fazendo requisições HTTP para a API.
- **`types.ts`**: Define as interfaces e tipos de dados TypeScript usados em todo o projeto, garantindo a consistência e a segurança de tipo.

## Como Configurar e Executar o Projeto

### Pré-requisitos

Certifique-se de ter o Node.js e o npm (ou Yarn) instalados em sua máquina.

### Instalação

1. **Clone o repositório:**

   ```bash
   git clone https://github.com/Ken-Japa/LocalLink_Maker.git
   cd LocalLink_Maker
   ```

2. **Instale as dependências:**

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

O aplicativo estará disponível em `http://localhost:3000`.

### Build para Produção

Para criar uma versão otimizada para produção:

```bash
npm run build
# ou
yarn build
```

Os arquivos de build serão gerados na pasta `.next/`.

## Próximos Passos (Tarefa Futura)

- **Conectar com Supabase**: Estudar e implementar a conexão do aplicativo com o Supabase para gerenciamento de banco de dados e autenticação.
- **Configuração de Backend**: Guiar na configuração de um backend, possivelmente utilizando as funcionalidades do Supabase ou outra solução.
