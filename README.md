# Synapse

App de notas para desktop, inspirado no Obsidian, feito para organizar informações sobre agentes de IA.

> Em desenvolvimento.

## O problema

Quem usa vários agentes de IA acaba com prompts, configurações e anotações espalhados em chats, arquivos soltos e ferramentas diferentes. Fica difícil encontrar e reaproveitar o que já funcionou.

O Synapse reúne tudo em um só lugar, em pastas e notas, com os dados salvos no próprio computador.

## Funcionalidades planejadas

- Criar, renomear e excluir pastas, subpastas e notas
- Editor com menu `/` para inserir títulos, listas, tarefas e código
- Busca nas notas
- Tema claro e escuro

## Tecnologias

| Tecnologia | Uso |
|---|---|
| Electron | Aplicativo de desktop |
| electron-vite | Ambiente de desenvolvimento e build |
| React | Interface |
| Node.js | Regras de negócio |
| SQLite | Banco de dados local |
| Sequelize 6 | ORM que mapeia o banco |

## Estrutura

```
synapse/
├── backend/    → banco de dados e regras de negócio
├── preload/    → ponte entre a interface e o backend
└── frontend/   → interface em React
```

## Como instalar

Você precisa do [Node.js](https://nodejs.org) (versão LTS) e do [Git](https://git-scm.com).

```powershell
git clone https://github.com/ViniciusBraga9/synapse.git
cd synapse
npm install
npm run dev
```

O `npm install` baixa todas as bibliotecas do projeto.