# front-management-user-account

Infraestrutura frontend construída com [React](https://react.dev/) e [Vite](https://vitejs.dev/) para
um painel de gerenciamento de informações do usuário, similar ao centro de contas pessoais do
Google. O projeto prioriza componentização, clean code e responsividade.

## Requisitos

- Node.js 18+
- npm 9+

## Instalação

```bash
npm install
```

## Scripts disponíveis

- `npm run dev`: inicia o servidor de desenvolvimento com Vite.
- `npm run build`: gera o bundle de produção.
- `npm run preview`: serve o bundle de produção localmente.
- `npm run lint`: executa o ESLint com as regras definidas para React e TypeScript.

## Estrutura de pastas

```
src/
├─ app/                # Providers globais e roteamento
├─ components/         # Componentes compartilhados (UI e layout)
├─ config/             # Configurações globais (tema, constantes)
├─ features/           # Domínios funcionais da aplicação
├─ hooks/              # Hooks reutilizáveis
├─ lib/                # Utilitários puros
├─ pages/              # Páginas do roteamento
├─ styles/             # Estilos globais e tokens CSS
└─ types/              # Tipagens compartilhadas
```

## Convenções de código

- Utilize imports absolutos começando por `@` para acessar arquivos dentro de `src`.
- Componentes seguem organização `common`, `layout` e `features`, facilitando reuso.
- Estilos utilitários são fornecidos pelo Tailwind CSS, complementados por classes globais.
- Preferimos componentes funcionais com TypeScript e hooks.

## Responsividade

A interface usa breakpoints móveis-first e componentes flexíveis, prontos para funcionar em telas de
celular, tablets e desktops sem ajustes adicionais.
