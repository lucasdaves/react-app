# React App - Template de Projeto

Um template/boilerplate moderno para criação de aplicações React com suporte a **design system**, **internacionalização** e ferramentas de desenvolvimento profissionais.

## 🎯 Características Principais

- **React 19 + TypeScript + Vite** - Stack moderno com HMR rápido
- **Design Tokens com Style Dictionary** - Gere tokens CSS e JavaScript automaticamente a partir de um único arquivo de configuração
- **Internacionalização (i18n)** - Suporte multi-idioma com detecção automática de idioma do navegador
- **Tailwind CSS 4** - Framework CSS utility-first
- **Validação com Zod** - Schema validation em TypeScript
- **Gerenciamento de Estado com Zustand** - Estado global leve e minimalista
- **React Router v7** - Roteamento moderno
- **React Hook Form** - Gerenciamento eficiente de formulários
- **Axios** - Cliente HTTP para requisições
- **ESLint** - Linting automático

## 📁 Estrutura do Projeto

```
src/
├── components/        # Componentes reutilizáveis
├── configs/          # Configurações (API, i18n, etc)
├── contexts/         # React Contexts
├── hooks/            # Custom hooks
├── locales/          # Arquivos de tradução JSON
├── pages/            # Páginas da aplicação
├── routes/           # Configuração de rotas
├── services/         # Serviços e APIs
├── store/            # Estado global (Zustand)
├── tokens/           # Tokens de design system
└── utils/            # Funções utilitárias

build/
├── web/              # Saída de tokens CSS (variables.css)
└── mobile/           # Saída de tokens JavaScript (tokens.ts)
```

## 🚀 Começando

### Instalação

```bash
npm install
```

### Desenvolvimento

```bash
npm run dev
```

A aplicação abrirá em `http://localhost:5173` com HMR ativado.

### Build

```bash
npm run build
```

Compila TypeScript e cria uma build otimizada.

### Lint

```bash
npm run lint
```

Verifica a qualidade do código com ESLint.

## 🎨 Design Tokens

Os tokens de design são gerenciados centralizadamente e convertidos automaticamente para diferentes plataformas.

### Compilar Tokens

```bash
npm run build-tokens
```

Isso gera:

- **Web**: `build/web/variables.css` - variáveis CSS prontas para usar
- **Mobile**: `build/mobile/tokens.ts` - tokens em JavaScript

Configure seus tokens em `src/tokens/design-tokens.json` e defina a lógica de transformação em `sd-config.js`.

## 🌍 Internacionalização

A aplicação suporta múltiplos idiomas com detecção automática.

### Idiomas Suportados

- 🇧🇷 Português Brasil (`pt-BR`)
- 🇺🇸 English (`en-US`)

### Adicionar Novo Idioma

1. Crie um arquivo em `src/locales/{idioma}.json`
2. Adicione as traduções
3. Importe em `src/configs/i18n.ts` e registre nos recursos

### Usar Traduções

```tsx
import { useTranslation } from "react-i18next";

export function MyComponent() {
  const { t } = useTranslation();

  return <h1>{t("home.title")}</h1>;
}
```

## 📦 Dependências Principais

- **react-i18next** - Integração do i18next com React
- **i18next-browser-languagedetector** - Detecção automática de idioma
- **class-variance-authority** - Variações de estilo para componentes
- **tailwind-merge** - Merge de classes Tailwind com sobrescrita
- **style-dictionary** - Geração de tokens multi-plataforma

## 🔧 Configuração

- `tsconfig.json` - Configuração TypeScript
- `vite.config.ts` - Configuração Vite
- `eslint.config.js` - Regras de linting
- `sd-config.js` - Configuração do Style Dictionary
- `tailwind.config.js` - Configuração do Tailwind CSS

## 📝 Licença

MIT
