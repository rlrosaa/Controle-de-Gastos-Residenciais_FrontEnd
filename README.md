# Controle de Gastos Residenciais - Frontend

Sistema de controle financeiro residencial desenvolvido em React + TypeScript.

## 🏗️ Arquitetura

Este projeto foi arquitetado seguindo princípios de **Clean Architecture** adaptados para React:

- **Feature-Based Layers**: Organização por domínio (pessoas, categorias, transações)
- **Type Safety**: TypeScript strict mode + tipos gerados do OpenAPI
- **Separation of Concerns**: Camadas bem definidas (Domain, Application, Infrastructure, Presentation)
- **API-First**: Integração type-safe com backend REST



## 🚀 Quick Start

### Pré-requisitos
- Node.js 18+ 
- Backend API rodando em `http://localhost:5000`

### Instalação
```bash
npm install
```

### Desenvolvimento
```bash
npm run dev
```

Acesse: `http://localhost:5173`

### Build
```bash
npm run build
```

## 📁 Estrutura do Projeto

```
src/
├── config/          # Configurações (env, routes)
├── domain/          # Camada de domínio (types, rules)
├── features/        # Features por domínio (pessoas, categorias, transações)
│   ├── pessoas/     # API service + hooks
│   ├── categorias/  # API service + hooks
│   └── transacoes/  # API service + hooks
├── hooks/           # Custom hooks genéricos
├── lib/             # Infraestrutura (API client, errors)
├── pages/           # Páginas roteadas
├── utils/           # Utilitários (formatters, validators)
├── components/      # Componentes reutilizáveis (a implementar)
└── contexts/        # Context API (a implementar)
```

## 🎯 Funcionalidades

- ✅ Listagem de Pessoas com totais
- ✅ Listagem de Categorias com totais
- ✅ Listagem de Transações
- ✅ Dashboard com visão geral

## 🛠️ Stack Tecnológico

- **React 19** - UI library
- **TypeScript 5.9** - Type safety
- **Vite 7** - Build tool
- **React Router 7** - Routing
- **openapi-typescript** - Type generation from API schema

## 📝 Scripts

| Comando | Descrição |
|---------|-----------|
| `npm run dev` | Inicia servidor de desenvolvimento |
| `npm run build` | Build de produção |
| `npm run preview` | Preview do build |
| `npm run lint` | Executa ESLint |

## 🔗 Integração com API

Tipos TypeScript são gerados automaticamente do swagger.json:

```bash
npx openapi-typescript src/api/swagger.json -o src/domain/types/api-schema.d.ts
```

## 🤝 Desenvolvimento

Para adicionar novas features, siga a arquitetura em camadas:

1. **Domain**: Defina tipos e regras de negócio
2. **API Service**: Crie service em `features/{feature}/api.ts`
3. **Hooks**: Implemente hooks customizados em `features/{feature}/hooks.ts`
4. **Pages**: Crie página em `pages/{Feature}Page.tsx`
5. **Routes**: Adicione rota em `config/routes.tsx`


