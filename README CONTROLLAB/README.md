<div align="center" id="readme-top">

<img src="assets/logo-wave.svg" alt="Logotipo ControlLab sobre fundo branco com ondas suaves" width="100%"/>

# Gestão inteligente. Precisão em cada processo.

**EDUCATION · INVENTORY · TECHNOLOGY**

Uma plataforma que conecta aprendizagem técnica e gestão de recursos em um único ambiente digital.

<a href="https://github.com/RoberthAlboz/ControlLab">
  <img src="https://img.shields.io/badge/REPOSIT%C3%93RIO-000000?style=for-the-badge&logo=github&logoColor=white" alt="Repositório"/>
</a>

<img src="assets/dashboard-docente.png" alt="Prévia do painel docente do ControlLab" width="100%"/>

<sub>Prévia da plataforma · Painel de controle docente</sub>

</div>

---

<details>
<summary><strong>ÍNDICE · Navegue pela documentação</strong></summary>

- [Sobre o projeto](#sobre-o-projeto)
- [O problema e a solução](#o-problema-e-a-solução)
- [Funcionalidades](#funcionalidades)
- [Níveis de acesso](#níveis-de-acesso)
- [Fluxo do estoque](#fluxo-do-estoque)
- [Tecnologias](#tecnologias)
- [Arquitetura](#arquitetura)
- [Começando](#começando)
- [Comandos](#comandos)
- [Testes](#testes)
- [Deploy](#deploy)
- [Documentação](#documentação)
- [Roadmap](#roadmap)
- [Contribuição](#contribuição)
- [Licença](#licença)

</details>

---

## Sobre o projeto

O **ControlLab** é uma plataforma web desenvolvida no contexto dos cursos de Ferramentaria do SENAI A. Jacob Lafer.

O sistema integra dois contextos fundamentais da rotina educacional: o ambiente de aprendizagem e a gestão da ferramentaria.

### Dois pilares. Uma plataforma.

| EDUCATION | INVENTORY |
|:---|:---|
| Biblioteca de módulos | Cadastro de ferramentas e peças |
| Conteúdos técnicos | Controle de materiais |
| Quizzes e atividades | Entradas e saídas |
| Progresso e competências | Reservas e empréstimos |
| Diário de anotações | Devoluções e avarias |
| Acompanhamento dos alunos | Histórico de movimentações |

## O problema e a solução

| Cenário | Proposta do ControlLab |
|:---|:---|
| Informações descentralizadas | Centralização em uma plataforma |
| Controle manual de materiais | Registro digital de movimentações |
| Dificuldade de consultar disponibilidade | Controle de quantidades físicas, reservadas e disponíveis |
| Acompanhamento educacional limitado | Painéis de progresso e competências |
| Conteúdos técnicos dispersos | Biblioteca de módulos |
| Falta de rastreabilidade | Histórico das operações |

## Funcionalidades

### Ambiente educacional

- Biblioteca de módulos e conteúdos técnicos.
- Criação e edição de materiais didáticos.
- Quizzes e atividades interativas.
- Acompanhamento do progresso dos alunos.
- Diário de anotações.
- Competências e conquistas.
- Agenda e notificações.

### Gestão da ferramentaria

- Cadastro de ferramentas, máquinas, materiais e peças.
- Organização por categorias.
- Controle de estoque e disponibilidade.
- Registro de entradas e saídas.
- Reservas, empréstimos e devoluções.
- Registro de avarias.
- Histórico de movimentações.
- Auditoria das operações.

## Níveis de acesso

O ControlLab possui três tipos de acesso, definidos conforme as responsabilidades de cada usuário.

| Recurso | Aluno | Docente | Administração |
|:---|:---:|:---:|:---:|
| Consultar biblioteca | ✓ | ✓ | ✓ |
| Realizar atividades | ✓ | — | — |
| Acompanhar progresso próprio | ✓ | — | — |
| Gerenciar conteúdos | — | ✓ | ✓ |
| Acompanhar alunos | — | ✓ | ✓ |
| Operar estoque | — | ✓ | ✓ |
| Gerenciar usuários e turmas | — | — | ✓ |
| Supervisionar operações | — | — | ✓ |

## Fluxo do estoque

**Disponibilidade = Quantidade física − Quantidade reservada**

```mermaid
flowchart TD
    A([Solicitação]) --> B{Item disponível?}
    B -->|Não| C[Indisponibilidade]
    B -->|Sim| D[Reserva]
    D --> E[Confirmação da retirada]
    E --> F[Atualização do saldo]
    F --> G[Devolução]
    G --> H{Condição do item}
    H -->|Normal| I[Retorno à disponibilidade]
    H -->|Com avaria| J[Registro de avaria]
    I --> K([Finalizado])
    J --> K
```

## Tecnologias

| Tecnologia | Aplicação |
|:---|:---|
| React 19 | Construção das interfaces |
| TypeScript | Tipagem estática |
| Vite | Build e desenvolvimento |
| Tailwind CSS | Estilização |
| Wouter | Rotas |
| TanStack React Query | Gerenciamento de dados |
| Node.js | Ambiente de execução |
| Express | Servidor |
| tRPC | Comunicação tipada |
| Drizzle ORM | Persistência e consultas |
| PostgreSQL | Banco de dados |
| Supabase | Infraestrutura do banco |
| Vitest | Testes unitários |
| Playwright | Testes E2E |
| pnpm | Gerenciamento de dependências |
| Vercel | Hospedagem |

## Arquitetura

```mermaid
flowchart TB
    U["USUÁRIOS"] --> FE["CLIENT<br/>React + TypeScript + Vite"]
    FE <--> RPC["tRPC + React Query"]
    RPC <--> API["SERVER<br/>Express + Node.js"]
    API <--> ORM["Drizzle ORM"]
    ORM <--> DB[("PostgreSQL / Supabase")]
```

## Começando

Você pode obter o projeto de duas maneiras: criando um **Clone** no GitHub ou baixando o código-fonte em ZIP.

### Opção 1 — Clonar
Se você só pretende executar o projeto e não precisa manter uma cópia no GitHub, também pode clonar o repositório original:

```bash
git clone https://github.com/RoberthAlboz/ControlLab.git
cd ControlLab
```

### Opção 2 — Baixar o projeto em ZIP

1. [Baixe o código-fonte em ZIP](https://github.com/RoberthAlboz/ControlLab/archive/refs/heads/main.zip).
2. Extraia o arquivo baixado.
3. Abra a pasta `ControlLab-main` no terminal ou no VS Code.

### Instalar e executar

Depois de obter os arquivos por uma das opções acima, siga os mesmos passos.

**1. Pré-requisitos**

- Node.js 22.16 ou superior.
- pnpm 10.4.1 (versão declarada no `package.json`).
- Um projeto Supabase com banco PostgreSQL para usar a configuração padrão.

Ative o Corepack e confira as ferramentas:

```bash
corepack enable
node --version
pnpm --version
```

**2. Instale as dependências**

Na pasta raiz do projeto, onde está o `package.json`:

```bash
pnpm install
```

**3. Configure as variáveis de ambiente**

Linux/macOS:

```bash
cp .env.example .env
```

Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

Abra o `.env` e configure `DATABASE_URL` com a connection string do Supabase. Para executar `pnpm db:setup` localmente, use a conexão **Session pooler** do Supabase (porta 5432). Não compartilhe nem envie seu `.env` ao GitHub.

**4. Prepare o banco de dados**

```bash
pnpm db:setup
```

Esse comando aplica as migrations e executa a seed de desenvolvimento. A configuração padrão usa PostgreSQL/Supabase. Também existe opção de SQLite local alterando `DATABASE_PROVIDER=sqlite` no `.env`.

**5. Inicie a aplicação**

```bash
pnpm dev
```

Abra [http://localhost:3000](http://localhost:3000) no navegador.

> **Observação:** os comandos e scripts acima foram conferidos no `package.json` e no `.env.example` do repositório. A execução completa com PostgreSQL depende de uma `DATABASE_URL` válida e de acesso ao banco Supabase.

### Se estiver no Windows

Se ocorrer erro relacionado ao limite de tamanho dos caminhos, mova o projeto para uma pasta curta, por exemplo `C:\ControlLab`, e execute novamente `pnpm install`.
## Comandos

| Comando | Descrição |
|:---|:---|
| `pnpm dev` | Inicia o desenvolvimento |
| `pnpm build` | Gera o build de produção |
| `pnpm build:vercel` | Build para Vercel |
| `pnpm start` | Inicia o servidor |
| `pnpm check` | Verifica os tipos TypeScript |
| `pnpm test` | Executa testes unitários |
| `pnpm test:watch` | Testes em modo watch |
| `pnpm test:e2e` | Testes de navegador |
| `pnpm format` | Formata o código |
| `pnpm db:setup` | Configura banco e seed |
| `pnpm db:migrate` | Executa migrations |
| `pnpm db:seed` | Executa seed |
| `pnpm db:generate` | Gera migrations |
| `pnpm db:reset` | Reinicia o banco de desenvolvimento |
| `pnpm db:export-sql` | Exporta SQL |
| `pnpm user:create` | Cria um usuário pelo terminal |

## Testes

```bash
pnpm check
pnpm test
pnpm test:e2e
pnpm build
```

## Deploy

A aplicação possui configuração para publicação na Vercel, utilizando PostgreSQL hospedado no Supabase.

1. Prepare o banco de dados.
2. Importe o repositório na Vercel.
3. Configure as variáveis de ambiente.
4. Configure o comando de build.
5. Realize o deploy.

## Documentação

| Documento | Conteúdo |
|:---|:---|
| [Auditoria da integração](docs/AUDITORIA_INTEGRACAO_DOIS_PROJETOS.md) | Integração dos projetos |
| [Permissões e acessos](docs/PERMISSOES_E_ACESSOS.md) | Regras de acesso |
| [Banco de dados](docs/BANCO_DE_DADOS.md) | Estrutura dos dados |
| [Fluxos do sistema](docs/FLUXOS_DO_SISTEMA.md) | Processos do sistema |
| [Histórico do design](docs/design/HISTORICO_DO_DESIGN.md) | Evolução da interface |

## Roadmap

- [x] Integração do ambiente educacional e gestão da ferramentaria.
- [x] Implementação dos três tipos de acesso.
- [x] Biblioteca e editor de módulos.
- [x] Controle de estoque e movimentações.
- [x] Reservas, empréstimos e devoluções.
- [x] Acompanhamento de progresso e competências.
- [ ] Melhorias contínuas de experiência e funcionalidades.

## Contribuição

1. Faça um clone do projeto.
2. Crie uma branch para sua alteração.
3. Faça suas modificações.
4. Registre suas alterações.
5. Envie sua branch e abra um Pull Request.

## Licença

Consulte o arquivo `package.json` para informações sobre a licença do projeto.

---

<div align="center">

<sub>Desenvolvido no SENAI A. Jacob Lafer · 2026</sub>

<br/>

[Voltar ao topo](#readme-top)

</div>

<!-- Paleta oficial: #000000 | #8E0707 | #C4080C | #FFF6F6 | #FFFFFF -->
<!-- Gradiente oficial: #8E0707 → #C4080C -->
