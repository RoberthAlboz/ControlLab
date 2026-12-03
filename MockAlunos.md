# MockAlunos

## Proposta

Este arquivo contém dados sintéticos para popular o dashboard com 32 perfis
de alunos, diferentes níveis de atividade e métricas de aprendizagem. O DML
registra contas demonstrativas, último acesso, progresso por módulo e sessões
por etapa. Não contém dados pessoais reais.

As contas são apenas registros de demonstração: `passwordHash` fica `NULL`,
portanto elas **não permitem autenticação**. `lastSignedIn` serve para simular
o último acesso exibido em métricas; não são criadas sessões em `auth_sessions`,
que devem ser emitidas pelo fluxo real de autenticação.

## Compatibilidade com o schema do projeto

O schema foi comparado com `drizzle/schema.ts` e as migrations PostgreSQL em
`drizzle/postgres/`. As colunas e relações usadas abaixo (`users`,
`student_progress`, `student_step_sessions`, `learning_modules` e
`learning_steps`) são compatíveis com o projeto. O DML usa os módulos e etapas
da seed atual: `matriz` (`m1`–`m4`) e `torno` (`t1`–`t3`).

O SQL fornecido é um schema de contexto, não um script executável equivalente
às migrations: ele não lista índices secundários/únicos existentes no projeto,
incluindo os índices de e-mail e `openId` de `users`, a unicidade
`(userId, moduleId)` de `student_progress` e a unicidade
`(userId, moduleId, stepIndex)` de `student_step_sessions`. Além disso, os
defaults com `unixepoch()` dependem da função criada pelas migrations do
projeto no PostgreSQL. O DML abaixo pressupõe que as migrations e a seed já
foram aplicadas e destina-se ao PostgreSQL/Supabase; não é um script SQLite.

## Importar no banco local (SQLite)

Com `DATABASE_PROVIDER=sqlite` no `.env`, aplique primeiro as migrations e a
seed padrão e depois importe estes perfis com:

```powershell
pnpm db:setup
pnpm db:seed-mock-alunos
```

O comando importa os 32 perfis, seus registros de progresso e sessões de etapa
no arquivo definido por `DATABASE_FILE` (padrão `data/forgelab.db`) e os
relaciona à turma **2º Ano Mecânica A**, sob responsabilidade do docente
configurado em `SEED_TEACHER_EMAIL`. É seguro executá-lo novamente: as contas
são identificadas por e-mail/`openId`, e o progresso e as sessões são
atualizados pelas chaves únicas. Os alunos mock não têm senha e não podem
autenticar. O comando recusa rodar em produção ou quando `DATABASE_PROVIDER`
não é `sqlite`.

O bloco DML abaixo é apenas para PostgreSQL/Supabase; não o execute no SQLite.

## Perfis de demonstração

| Aluno | E-mail | Último acesso simulado | Destaque |
|---|---|---:|---|
| Camila Nunes | `aluno.camila@mock.invalid` | 2 horas atrás | Matriz concluída; torno em andamento |
| Lucas Prado | `aluno.lucas@mock.invalid` | 1 dia atrás | Progresso intermediário em dois módulos |
| Rafaela Costa | `aluno.rafaela@mock.invalid` | 4 dias atrás | Bom progresso na matriz; torno ainda não iniciado |
| Diego Martins | `aluno.diego@mock.invalid` | 12 dias atrás | Baixa atividade recente e início do percurso |
| Marina Alves | `aluno.marina@mock.invalid` | 3 horas atrás | Matriz em 50%; torno em 33% |
| Pedro Lima | `aluno.pedro@mock.invalid` | 6 horas atrás | Matriz em 75%; torno em 67% |
| Júlia Rocha | `aluno.julia@mock.invalid` | 10 horas atrás | Matriz concluída; torno em 100% |
| Thiago Barros | `aluno.thiago@mock.invalid` | 1 dia atrás | Matriz sem início; torno em 33% |
| Beatriz Souza | `aluno.beatriz@mock.invalid` | 2 dias atrás | Matriz em 25%; torno em 67% |
| Gabriel Ferreira | `aluno.gabriel@mock.invalid` | 3 dias atrás | Matriz em 50%; torno concluído |
| Isabela Mendes | `aluno.isabela@mock.invalid` | 5 dias atrás | Matriz em 75%; torno sem início |
| Enzo Ribeiro | `aluno.enzo@mock.invalid` | 7 dias atrás | Matriz concluída; torno em 33% |
| Laura Carvalho | `aluno.laura@mock.invalid` | 9 dias atrás | Matriz em 25%; torno em 67% |
| Miguel Santos | `aluno.miguel@mock.invalid` | 11 dias atrás | Matriz em 50%; torno concluído |
| Helena Costa | `aluno.helena@mock.invalid` | 13 dias atrás | Matriz em 75%; torno em 33% |
| Arthur Gomes | `aluno.arthur@mock.invalid` | 15 dias atrás | Matriz concluída; torno em 67% |
| Sofia Martins | `aluno.sofia@mock.invalid` | 18 dias atrás | Matriz sem início; torno concluído |
| Davi Azevedo | `aluno.davi@mock.invalid` | 21 dias atrás | Matriz em 25%; torno sem início |
| Manuela Cardoso | `aluno.manuela@mock.invalid` | 24 dias atrás | Matriz em 50%; torno em 33% |
| Bernardo Teixeira | `aluno.bernardo@mock.invalid` | 27 dias atrás | Matriz em 75%; torno em 67% |
| Valentina Freitas | `aluno.valentina@mock.invalid` | 30 dias atrás | Matriz concluída; torno concluído |
| Heitor Moreira | `aluno.heitor@mock.invalid` | 2 horas atrás | Matriz em 25%; torno em 33% |
| Alice Nascimento | `aluno.alice@mock.invalid` | 4 horas atrás | Matriz em 50%; torno em 67% |
| Lorenzo Castro | `aluno.lorenzo@mock.invalid` | 8 horas atrás | Matriz em 75%; torno concluído |
| Lívia Pires | `aluno.livia@mock.invalid` | 12 horas atrás | Matriz concluída; torno sem início |
| Nicolas Duarte | `aluno.nicolas@mock.invalid` | 2 dias atrás | Matriz sem início; torno em 67% |
| Esther Melo | `aluno.esther@mock.invalid` | 4 dias atrás | Matriz em 25%; torno concluído |
| Samuel Correia | `aluno.samuel@mock.invalid` | 6 dias atrás | Matriz em 50%; torno em 33% |
| Maitê Lopes | `aluno.maite@mock.invalid` | 8 dias atrás | Matriz em 75%; torno em 67% |
| Vinícius Batista | `aluno.vinicius@mock.invalid` | 10 dias atrás | Matriz concluída; torno concluído |
| Clara Monteiro | `aluno.clara@mock.invalid` | 14 dias atrás | Matriz sem início; torno em 33% |
| Theo Xavier | `aluno.theo@mock.invalid` | 17 dias atrás | Matriz em 25%; torno em 67% |

## DML PostgreSQL/Supabase

Execute no SQL Editor do Supabase ou em uma conexão PostgreSQL de
desenvolvimento **depois de aplicar as migrations e a seed**. O script pode ser
reexecutado: contas, progresso e sessões são atualizados pelas chaves únicas
definidas no banco.

```sql
BEGIN;

-- Contas sintéticas; sem senha e sem possibilidade de login.
INSERT INTO "users"
  ("openId", "name", "email", "loginMethod", "passwordHash", "role", "active",
   "createdAt", "updatedAt", "lastSignedIn")
VALUES
  ('mock:dashboard:camila', 'Camila Nunes', 'aluno.camila@mock.invalid',
   'mock', NULL, 'student', 1,
   (EXTRACT(EPOCH FROM (CURRENT_TIMESTAMP - INTERVAL '120 days')) * 1000)::bigint,
   (EXTRACT(EPOCH FROM CURRENT_TIMESTAMP) * 1000)::bigint,
   (EXTRACT(EPOCH FROM (CURRENT_TIMESTAMP - INTERVAL '2 hours')) * 1000)::bigint),
  ('mock:dashboard:lucas', 'Lucas Prado', 'aluno.lucas@mock.invalid',
   'mock', NULL, 'student', 1,
   (EXTRACT(EPOCH FROM (CURRENT_TIMESTAMP - INTERVAL '95 days')) * 1000)::bigint,
   (EXTRACT(EPOCH FROM CURRENT_TIMESTAMP) * 1000)::bigint,
   (EXTRACT(EPOCH FROM (CURRENT_TIMESTAMP - INTERVAL '1 day')) * 1000)::bigint),
  ('mock:dashboard:rafaela', 'Rafaela Costa', 'aluno.rafaela@mock.invalid',
   'mock', NULL, 'student', 1,
   (EXTRACT(EPOCH FROM (CURRENT_TIMESTAMP - INTERVAL '70 days')) * 1000)::bigint,
   (EXTRACT(EPOCH FROM CURRENT_TIMESTAMP) * 1000)::bigint,
   (EXTRACT(EPOCH FROM (CURRENT_TIMESTAMP - INTERVAL '4 days')) * 1000)::bigint),
  ('mock:dashboard:diego', 'Diego Martins', 'aluno.diego@mock.invalid',
   'mock', NULL, 'student', 1,
   (EXTRACT(EPOCH FROM (CURRENT_TIMESTAMP - INTERVAL '30 days')) * 1000)::bigint,
   (EXTRACT(EPOCH FROM CURRENT_TIMESTAMP) * 1000)::bigint,
   (EXTRACT(EPOCH FROM (CURRENT_TIMESTAMP - INTERVAL '12 days')) * 1000)::bigint),
  ('mock:dashboard:marina', 'Marina Alves', 'aluno.marina@mock.invalid', 'mock', NULL, 'student', 1, (EXTRACT(EPOCH FROM (CURRENT_TIMESTAMP - INTERVAL '90 days')) * 1000)::bigint, (EXTRACT(EPOCH FROM CURRENT_TIMESTAMP) * 1000)::bigint, (EXTRACT(EPOCH FROM (CURRENT_TIMESTAMP - INTERVAL '3 hours')) * 1000)::bigint),
  ('mock:dashboard:pedro', 'Pedro Lima', 'aluno.pedro@mock.invalid', 'mock', NULL, 'student', 1, (EXTRACT(EPOCH FROM (CURRENT_TIMESTAMP - INTERVAL '88 days')) * 1000)::bigint, (EXTRACT(EPOCH FROM CURRENT_TIMESTAMP) * 1000)::bigint, (EXTRACT(EPOCH FROM (CURRENT_TIMESTAMP - INTERVAL '6 hours')) * 1000)::bigint),
  ('mock:dashboard:julia', 'Júlia Rocha', 'aluno.julia@mock.invalid', 'mock', NULL, 'student', 1, (EXTRACT(EPOCH FROM (CURRENT_TIMESTAMP - INTERVAL '86 days')) * 1000)::bigint, (EXTRACT(EPOCH FROM CURRENT_TIMESTAMP) * 1000)::bigint, (EXTRACT(EPOCH FROM (CURRENT_TIMESTAMP - INTERVAL '10 hours')) * 1000)::bigint),
  ('mock:dashboard:thiago', 'Thiago Barros', 'aluno.thiago@mock.invalid', 'mock', NULL, 'student', 1, (EXTRACT(EPOCH FROM (CURRENT_TIMESTAMP - INTERVAL '84 days')) * 1000)::bigint, (EXTRACT(EPOCH FROM CURRENT_TIMESTAMP) * 1000)::bigint, (EXTRACT(EPOCH FROM (CURRENT_TIMESTAMP - INTERVAL '1 day')) * 1000)::bigint),
  ('mock:dashboard:beatriz', 'Beatriz Souza', 'aluno.beatriz@mock.invalid', 'mock', NULL, 'student', 1, (EXTRACT(EPOCH FROM (CURRENT_TIMESTAMP - INTERVAL '82 days')) * 1000)::bigint, (EXTRACT(EPOCH FROM CURRENT_TIMESTAMP) * 1000)::bigint, (EXTRACT(EPOCH FROM (CURRENT_TIMESTAMP - INTERVAL '2 days')) * 1000)::bigint),
  ('mock:dashboard:gabriel', 'Gabriel Ferreira', 'aluno.gabriel@mock.invalid', 'mock', NULL, 'student', 1, (EXTRACT(EPOCH FROM (CURRENT_TIMESTAMP - INTERVAL '80 days')) * 1000)::bigint, (EXTRACT(EPOCH FROM CURRENT_TIMESTAMP) * 1000)::bigint, (EXTRACT(EPOCH FROM (CURRENT_TIMESTAMP - INTERVAL '3 days')) * 1000)::bigint),
  ('mock:dashboard:isabela', 'Isabela Mendes', 'aluno.isabela@mock.invalid', 'mock', NULL, 'student', 1, (EXTRACT(EPOCH FROM (CURRENT_TIMESTAMP - INTERVAL '78 days')) * 1000)::bigint, (EXTRACT(EPOCH FROM CURRENT_TIMESTAMP) * 1000)::bigint, (EXTRACT(EPOCH FROM (CURRENT_TIMESTAMP - INTERVAL '5 days')) * 1000)::bigint),
  ('mock:dashboard:enzo', 'Enzo Ribeiro', 'aluno.enzo@mock.invalid', 'mock', NULL, 'student', 1, (EXTRACT(EPOCH FROM (CURRENT_TIMESTAMP - INTERVAL '76 days')) * 1000)::bigint, (EXTRACT(EPOCH FROM CURRENT_TIMESTAMP) * 1000)::bigint, (EXTRACT(EPOCH FROM (CURRENT_TIMESTAMP - INTERVAL '7 days')) * 1000)::bigint),
  ('mock:dashboard:laura', 'Laura Carvalho', 'aluno.laura@mock.invalid', 'mock', NULL, 'student', 1, (EXTRACT(EPOCH FROM (CURRENT_TIMESTAMP - INTERVAL '74 days')) * 1000)::bigint, (EXTRACT(EPOCH FROM CURRENT_TIMESTAMP) * 1000)::bigint, (EXTRACT(EPOCH FROM (CURRENT_TIMESTAMP - INTERVAL '9 days')) * 1000)::bigint),
  ('mock:dashboard:miguel', 'Miguel Santos', 'aluno.miguel@mock.invalid', 'mock', NULL, 'student', 1, (EXTRACT(EPOCH FROM (CURRENT_TIMESTAMP - INTERVAL '72 days')) * 1000)::bigint, (EXTRACT(EPOCH FROM CURRENT_TIMESTAMP) * 1000)::bigint, (EXTRACT(EPOCH FROM (CURRENT_TIMESTAMP - INTERVAL '11 days')) * 1000)::bigint),
  ('mock:dashboard:helena', 'Helena Costa', 'aluno.helena@mock.invalid', 'mock', NULL, 'student', 1, (EXTRACT(EPOCH FROM (CURRENT_TIMESTAMP - INTERVAL '68 days')) * 1000)::bigint, (EXTRACT(EPOCH FROM CURRENT_TIMESTAMP) * 1000)::bigint, (EXTRACT(EPOCH FROM (CURRENT_TIMESTAMP - INTERVAL '13 days')) * 1000)::bigint),
  ('mock:dashboard:arthur', 'Arthur Gomes', 'aluno.arthur@mock.invalid', 'mock', NULL, 'student', 1, (EXTRACT(EPOCH FROM (CURRENT_TIMESTAMP - INTERVAL '66 days')) * 1000)::bigint, (EXTRACT(EPOCH FROM CURRENT_TIMESTAMP) * 1000)::bigint, (EXTRACT(EPOCH FROM (CURRENT_TIMESTAMP - INTERVAL '15 days')) * 1000)::bigint),
  ('mock:dashboard:sofia', 'Sofia Martins', 'aluno.sofia@mock.invalid', 'mock', NULL, 'student', 1, (EXTRACT(EPOCH FROM (CURRENT_TIMESTAMP - INTERVAL '64 days')) * 1000)::bigint, (EXTRACT(EPOCH FROM CURRENT_TIMESTAMP) * 1000)::bigint, (EXTRACT(EPOCH FROM (CURRENT_TIMESTAMP - INTERVAL '18 days')) * 1000)::bigint),
  ('mock:dashboard:davi', 'Davi Azevedo', 'aluno.davi@mock.invalid', 'mock', NULL, 'student', 1, (EXTRACT(EPOCH FROM (CURRENT_TIMESTAMP - INTERVAL '62 days')) * 1000)::bigint, (EXTRACT(EPOCH FROM CURRENT_TIMESTAMP) * 1000)::bigint, (EXTRACT(EPOCH FROM (CURRENT_TIMESTAMP - INTERVAL '21 days')) * 1000)::bigint),
  ('mock:dashboard:manuela', 'Manuela Cardoso', 'aluno.manuela@mock.invalid', 'mock', NULL, 'student', 1, (EXTRACT(EPOCH FROM (CURRENT_TIMESTAMP - INTERVAL '60 days')) * 1000)::bigint, (EXTRACT(EPOCH FROM CURRENT_TIMESTAMP) * 1000)::bigint, (EXTRACT(EPOCH FROM (CURRENT_TIMESTAMP - INTERVAL '24 days')) * 1000)::bigint),
  ('mock:dashboard:bernardo', 'Bernardo Teixeira', 'aluno.bernardo@mock.invalid', 'mock', NULL, 'student', 1, (EXTRACT(EPOCH FROM (CURRENT_TIMESTAMP - INTERVAL '58 days')) * 1000)::bigint, (EXTRACT(EPOCH FROM CURRENT_TIMESTAMP) * 1000)::bigint, (EXTRACT(EPOCH FROM (CURRENT_TIMESTAMP - INTERVAL '27 days')) * 1000)::bigint),
  ('mock:dashboard:valentina', 'Valentina Freitas', 'aluno.valentina@mock.invalid', 'mock', NULL, 'student', 1, (EXTRACT(EPOCH FROM (CURRENT_TIMESTAMP - INTERVAL '56 days')) * 1000)::bigint, (EXTRACT(EPOCH FROM CURRENT_TIMESTAMP) * 1000)::bigint, (EXTRACT(EPOCH FROM (CURRENT_TIMESTAMP - INTERVAL '30 days')) * 1000)::bigint),
  ('mock:dashboard:heitor', 'Heitor Moreira', 'aluno.heitor@mock.invalid', 'mock', NULL, 'student', 1, (EXTRACT(EPOCH FROM (CURRENT_TIMESTAMP - INTERVAL '54 days')) * 1000)::bigint, (EXTRACT(EPOCH FROM CURRENT_TIMESTAMP) * 1000)::bigint, (EXTRACT(EPOCH FROM (CURRENT_TIMESTAMP - INTERVAL '2 hours')) * 1000)::bigint),
  ('mock:dashboard:alice', 'Alice Nascimento', 'aluno.alice@mock.invalid', 'mock', NULL, 'student', 1, (EXTRACT(EPOCH FROM (CURRENT_TIMESTAMP - INTERVAL '52 days')) * 1000)::bigint, (EXTRACT(EPOCH FROM CURRENT_TIMESTAMP) * 1000)::bigint, (EXTRACT(EPOCH FROM (CURRENT_TIMESTAMP - INTERVAL '4 hours')) * 1000)::bigint),
  ('mock:dashboard:lorenzo', 'Lorenzo Castro', 'aluno.lorenzo@mock.invalid', 'mock', NULL, 'student', 1, (EXTRACT(EPOCH FROM (CURRENT_TIMESTAMP - INTERVAL '50 days')) * 1000)::bigint, (EXTRACT(EPOCH FROM CURRENT_TIMESTAMP) * 1000)::bigint, (EXTRACT(EPOCH FROM (CURRENT_TIMESTAMP - INTERVAL '8 hours')) * 1000)::bigint),
  ('mock:dashboard:livia', 'Lívia Pires', 'aluno.livia@mock.invalid', 'mock', NULL, 'student', 1, (EXTRACT(EPOCH FROM (CURRENT_TIMESTAMP - INTERVAL '48 days')) * 1000)::bigint, (EXTRACT(EPOCH FROM CURRENT_TIMESTAMP) * 1000)::bigint, (EXTRACT(EPOCH FROM (CURRENT_TIMESTAMP - INTERVAL '12 hours')) * 1000)::bigint),
  ('mock:dashboard:nicolas', 'Nicolas Duarte', 'aluno.nicolas@mock.invalid', 'mock', NULL, 'student', 1, (EXTRACT(EPOCH FROM (CURRENT_TIMESTAMP - INTERVAL '46 days')) * 1000)::bigint, (EXTRACT(EPOCH FROM CURRENT_TIMESTAMP) * 1000)::bigint, (EXTRACT(EPOCH FROM (CURRENT_TIMESTAMP - INTERVAL '2 days')) * 1000)::bigint),
  ('mock:dashboard:esther', 'Esther Melo', 'aluno.esther@mock.invalid', 'mock', NULL, 'student', 1, (EXTRACT(EPOCH FROM (CURRENT_TIMESTAMP - INTERVAL '44 days')) * 1000)::bigint, (EXTRACT(EPOCH FROM CURRENT_TIMESTAMP) * 1000)::bigint, (EXTRACT(EPOCH FROM (CURRENT_TIMESTAMP - INTERVAL '4 days')) * 1000)::bigint),
  ('mock:dashboard:samuel', 'Samuel Correia', 'aluno.samuel@mock.invalid', 'mock', NULL, 'student', 1, (EXTRACT(EPOCH FROM (CURRENT_TIMESTAMP - INTERVAL '42 days')) * 1000)::bigint, (EXTRACT(EPOCH FROM CURRENT_TIMESTAMP) * 1000)::bigint, (EXTRACT(EPOCH FROM (CURRENT_TIMESTAMP - INTERVAL '6 days')) * 1000)::bigint),
  ('mock:dashboard:maite', 'Maitê Lopes', 'aluno.maite@mock.invalid', 'mock', NULL, 'student', 1, (EXTRACT(EPOCH FROM (CURRENT_TIMESTAMP - INTERVAL '40 days')) * 1000)::bigint, (EXTRACT(EPOCH FROM CURRENT_TIMESTAMP) * 1000)::bigint, (EXTRACT(EPOCH FROM (CURRENT_TIMESTAMP - INTERVAL '8 days')) * 1000)::bigint),
  ('mock:dashboard:vinicius', 'Vinícius Batista', 'aluno.vinicius@mock.invalid', 'mock', NULL, 'student', 1, (EXTRACT(EPOCH FROM (CURRENT_TIMESTAMP - INTERVAL '38 days')) * 1000)::bigint, (EXTRACT(EPOCH FROM CURRENT_TIMESTAMP) * 1000)::bigint, (EXTRACT(EPOCH FROM (CURRENT_TIMESTAMP - INTERVAL '10 days')) * 1000)::bigint),
  ('mock:dashboard:clara', 'Clara Monteiro', 'aluno.clara@mock.invalid', 'mock', NULL, 'student', 1, (EXTRACT(EPOCH FROM (CURRENT_TIMESTAMP - INTERVAL '36 days')) * 1000)::bigint, (EXTRACT(EPOCH FROM CURRENT_TIMESTAMP) * 1000)::bigint, (EXTRACT(EPOCH FROM (CURRENT_TIMESTAMP - INTERVAL '14 days')) * 1000)::bigint),
  ('mock:dashboard:theo', 'Theo Xavier', 'aluno.theo@mock.invalid', 'mock', NULL, 'student', 1, (EXTRACT(EPOCH FROM (CURRENT_TIMESTAMP - INTERVAL '34 days')) * 1000)::bigint, (EXTRACT(EPOCH FROM CURRENT_TIMESTAMP) * 1000)::bigint, (EXTRACT(EPOCH FROM (CURRENT_TIMESTAMP - INTERVAL '17 days')) * 1000)::bigint)
ON CONFLICT ("email") DO UPDATE SET
  "openId" = EXCLUDED."openId",
  "name" = EXCLUDED."name",
  "loginMethod" = EXCLUDED."loginMethod",
  "passwordHash" = NULL,
  "role" = EXCLUDED."role",
  "active" = EXCLUDED."active",
  "updatedAt" = EXCLUDED."updatedAt",
  "lastSignedIn" = EXCLUDED."lastSignedIn";

-- Progresso: stepIndex é a quantidade de etapas concluídas.
INSERT INTO "student_progress"
  ("userId", "moduleId", "stepIndex", "progress", "studiedMinutes", "streakDays", "updatedAt")
VALUES
  ((SELECT "id" FROM "users" WHERE "email" = 'aluno.camila@mock.invalid'), 'matriz', 4, 100, 210, 12, (EXTRACT(EPOCH FROM CURRENT_TIMESTAMP) * 1000)::bigint),
  ((SELECT "id" FROM "users" WHERE "email" = 'aluno.camila@mock.invalid'), 'torno', 2, 67, 95, 12, (EXTRACT(EPOCH FROM CURRENT_TIMESTAMP) * 1000)::bigint),
  ((SELECT "id" FROM "users" WHERE "email" = 'aluno.lucas@mock.invalid'), 'matriz', 2, 50, 100, 2, (EXTRACT(EPOCH FROM CURRENT_TIMESTAMP) * 1000)::bigint),
  ((SELECT "id" FROM "users" WHERE "email" = 'aluno.lucas@mock.invalid'), 'torno', 1, 33, 35, 2, (EXTRACT(EPOCH FROM CURRENT_TIMESTAMP) * 1000)::bigint),
  ((SELECT "id" FROM "users" WHERE "email" = 'aluno.rafaela@mock.invalid'), 'matriz', 3, 75, 165, 6, (EXTRACT(EPOCH FROM CURRENT_TIMESTAMP) * 1000)::bigint),
  ((SELECT "id" FROM "users" WHERE "email" = 'aluno.rafaela@mock.invalid'), 'torno', 0, 0, 0, 6, (EXTRACT(EPOCH FROM CURRENT_TIMESTAMP) * 1000)::bigint),
  ((SELECT "id" FROM "users" WHERE "email" = 'aluno.diego@mock.invalid'), 'matriz', 1, 25, 30, 0, (EXTRACT(EPOCH FROM CURRENT_TIMESTAMP) * 1000)::bigint),
  ((SELECT "id" FROM "users" WHERE "email" = 'aluno.diego@mock.invalid'), 'torno', 0, 0, 0, 0, (EXTRACT(EPOCH FROM CURRENT_TIMESTAMP) * 1000)::bigint),
  ((SELECT "id" FROM "users" WHERE "email" = 'aluno.marina@mock.invalid'), 'matriz', 2, 50, 84, 4, (EXTRACT(EPOCH FROM CURRENT_TIMESTAMP) * 1000)::bigint),
  ((SELECT "id" FROM "users" WHERE "email" = 'aluno.marina@mock.invalid'), 'torno', 1, 33, 46, 4, (EXTRACT(EPOCH FROM CURRENT_TIMESTAMP) * 1000)::bigint),
  ((SELECT "id" FROM "users" WHERE "email" = 'aluno.pedro@mock.invalid'), 'matriz', 3, 75, 126, 8, (EXTRACT(EPOCH FROM CURRENT_TIMESTAMP) * 1000)::bigint),
  ((SELECT "id" FROM "users" WHERE "email" = 'aluno.pedro@mock.invalid'), 'torno', 2, 67, 83, 8, (EXTRACT(EPOCH FROM CURRENT_TIMESTAMP) * 1000)::bigint),
  ((SELECT "id" FROM "users" WHERE "email" = 'aluno.julia@mock.invalid'), 'matriz', 4, 100, 248, 15, (EXTRACT(EPOCH FROM CURRENT_TIMESTAMP) * 1000)::bigint),
  ((SELECT "id" FROM "users" WHERE "email" = 'aluno.julia@mock.invalid'), 'torno', 3, 100, 176, 15, (EXTRACT(EPOCH FROM CURRENT_TIMESTAMP) * 1000)::bigint),
  ((SELECT "id" FROM "users" WHERE "email" = 'aluno.thiago@mock.invalid'), 'matriz', 0, 0, 0, 1, (EXTRACT(EPOCH FROM CURRENT_TIMESTAMP) * 1000)::bigint),
  ((SELECT "id" FROM "users" WHERE "email" = 'aluno.thiago@mock.invalid'), 'torno', 1, 33, 28, 1, (EXTRACT(EPOCH FROM CURRENT_TIMESTAMP) * 1000)::bigint),
  ((SELECT "id" FROM "users" WHERE "email" = 'aluno.beatriz@mock.invalid'), 'matriz', 1, 25, 35, 3, (EXTRACT(EPOCH FROM CURRENT_TIMESTAMP) * 1000)::bigint),
  ((SELECT "id" FROM "users" WHERE "email" = 'aluno.beatriz@mock.invalid'), 'torno', 2, 67, 68, 3, (EXTRACT(EPOCH FROM CURRENT_TIMESTAMP) * 1000)::bigint),
  ((SELECT "id" FROM "users" WHERE "email" = 'aluno.gabriel@mock.invalid'), 'matriz', 2, 50, 118, 9, (EXTRACT(EPOCH FROM CURRENT_TIMESTAMP) * 1000)::bigint),
  ((SELECT "id" FROM "users" WHERE "email" = 'aluno.gabriel@mock.invalid'), 'torno', 3, 100, 142, 9, (EXTRACT(EPOCH FROM CURRENT_TIMESTAMP) * 1000)::bigint),
  ((SELECT "id" FROM "users" WHERE "email" = 'aluno.isabela@mock.invalid'), 'matriz', 3, 75, 190, 5, (EXTRACT(EPOCH FROM CURRENT_TIMESTAMP) * 1000)::bigint),
  ((SELECT "id" FROM "users" WHERE "email" = 'aluno.isabela@mock.invalid'), 'torno', 0, 0, 0, 5, (EXTRACT(EPOCH FROM CURRENT_TIMESTAMP) * 1000)::bigint),
  ((SELECT "id" FROM "users" WHERE "email" = 'aluno.enzo@mock.invalid'), 'matriz', 4, 100, 276, 11, (EXTRACT(EPOCH FROM CURRENT_TIMESTAMP) * 1000)::bigint),
  ((SELECT "id" FROM "users" WHERE "email" = 'aluno.enzo@mock.invalid'), 'torno', 1, 33, 64, 11, (EXTRACT(EPOCH FROM CURRENT_TIMESTAMP) * 1000)::bigint),
  ((SELECT "id" FROM "users" WHERE "email" = 'aluno.laura@mock.invalid'), 'matriz', 1, 25, 52, 2, (EXTRACT(EPOCH FROM CURRENT_TIMESTAMP) * 1000)::bigint),
  ((SELECT "id" FROM "users" WHERE "email" = 'aluno.laura@mock.invalid'), 'torno', 2, 67, 91, 2, (EXTRACT(EPOCH FROM CURRENT_TIMESTAMP) * 1000)::bigint),
  ((SELECT "id" FROM "users" WHERE "email" = 'aluno.miguel@mock.invalid'), 'matriz', 2, 50, 144, 13, (EXTRACT(EPOCH FROM CURRENT_TIMESTAMP) * 1000)::bigint),
  ((SELECT "id" FROM "users" WHERE "email" = 'aluno.miguel@mock.invalid'), 'torno', 3, 100, 203, 13, (EXTRACT(EPOCH FROM CURRENT_TIMESTAMP) * 1000)::bigint),
  ((SELECT "id" FROM "users" WHERE "email" = 'aluno.helena@mock.invalid'), 'matriz', 3, 75, 207, 7, (EXTRACT(EPOCH FROM CURRENT_TIMESTAMP) * 1000)::bigint),
  ((SELECT "id" FROM "users" WHERE "email" = 'aluno.helena@mock.invalid'), 'torno', 1, 33, 42, 7, (EXTRACT(EPOCH FROM CURRENT_TIMESTAMP) * 1000)::bigint),
  ((SELECT "id" FROM "users" WHERE "email" = 'aluno.arthur@mock.invalid'), 'matriz', 4, 100, 320, 16, (EXTRACT(EPOCH FROM CURRENT_TIMESTAMP) * 1000)::bigint),
  ((SELECT "id" FROM "users" WHERE "email" = 'aluno.arthur@mock.invalid'), 'torno', 2, 67, 117, 16, (EXTRACT(EPOCH FROM CURRENT_TIMESTAMP) * 1000)::bigint),
  ((SELECT "id" FROM "users" WHERE "email" = 'aluno.sofia@mock.invalid'), 'matriz', 0, 0, 0, 10, (EXTRACT(EPOCH FROM CURRENT_TIMESTAMP) * 1000)::bigint),
  ((SELECT "id" FROM "users" WHERE "email" = 'aluno.sofia@mock.invalid'), 'torno', 3, 100, 231, 10, (EXTRACT(EPOCH FROM CURRENT_TIMESTAMP) * 1000)::bigint),
  ((SELECT "id" FROM "users" WHERE "email" = 'aluno.davi@mock.invalid'), 'matriz', 1, 25, 24, 0, (EXTRACT(EPOCH FROM CURRENT_TIMESTAMP) * 1000)::bigint),
  ((SELECT "id" FROM "users" WHERE "email" = 'aluno.davi@mock.invalid'), 'torno', 0, 0, 0, 0, (EXTRACT(EPOCH FROM CURRENT_TIMESTAMP) * 1000)::bigint),
  ((SELECT "id" FROM "users" WHERE "email" = 'aluno.manuela@mock.invalid'), 'matriz', 2, 50, 96, 4, (EXTRACT(EPOCH FROM CURRENT_TIMESTAMP) * 1000)::bigint),
  ((SELECT "id" FROM "users" WHERE "email" = 'aluno.manuela@mock.invalid'), 'torno', 1, 33, 38, 4, (EXTRACT(EPOCH FROM CURRENT_TIMESTAMP) * 1000)::bigint),
  ((SELECT "id" FROM "users" WHERE "email" = 'aluno.bernardo@mock.invalid'), 'matriz', 3, 75, 173, 8, (EXTRACT(EPOCH FROM CURRENT_TIMESTAMP) * 1000)::bigint),
  ((SELECT "id" FROM "users" WHERE "email" = 'aluno.bernardo@mock.invalid'), 'torno', 2, 67, 108, 8, (EXTRACT(EPOCH FROM CURRENT_TIMESTAMP) * 1000)::bigint),
  ((SELECT "id" FROM "users" WHERE "email" = 'aluno.valentina@mock.invalid'), 'matriz', 4, 100, 356, 21, (EXTRACT(EPOCH FROM CURRENT_TIMESTAMP) * 1000)::bigint),
  ((SELECT "id" FROM "users" WHERE "email" = 'aluno.valentina@mock.invalid'), 'torno', 3, 100, 289, 21, (EXTRACT(EPOCH FROM CURRENT_TIMESTAMP) * 1000)::bigint),
  ((SELECT "id" FROM "users" WHERE "email" = 'aluno.heitor@mock.invalid'), 'matriz', 1, 25, 41, 2, (EXTRACT(EPOCH FROM CURRENT_TIMESTAMP) * 1000)::bigint),
  ((SELECT "id" FROM "users" WHERE "email" = 'aluno.heitor@mock.invalid'), 'torno', 1, 33, 33, 2, (EXTRACT(EPOCH FROM CURRENT_TIMESTAMP) * 1000)::bigint),
  ((SELECT "id" FROM "users" WHERE "email" = 'aluno.alice@mock.invalid'), 'matriz', 2, 50, 109, 6, (EXTRACT(EPOCH FROM CURRENT_TIMESTAMP) * 1000)::bigint),
  ((SELECT "id" FROM "users" WHERE "email" = 'aluno.alice@mock.invalid'), 'torno', 2, 67, 79, 6, (EXTRACT(EPOCH FROM CURRENT_TIMESTAMP) * 1000)::bigint),
  ((SELECT "id" FROM "users" WHERE "email" = 'aluno.lorenzo@mock.invalid'), 'matriz', 3, 75, 224, 12, (EXTRACT(EPOCH FROM CURRENT_TIMESTAMP) * 1000)::bigint),
  ((SELECT "id" FROM "users" WHERE "email" = 'aluno.lorenzo@mock.invalid'), 'torno', 3, 100, 155, 12, (EXTRACT(EPOCH FROM CURRENT_TIMESTAMP) * 1000)::bigint),
  ((SELECT "id" FROM "users" WHERE "email" = 'aluno.livia@mock.invalid'), 'matriz', 4, 100, 412, 18, (EXTRACT(EPOCH FROM CURRENT_TIMESTAMP) * 1000)::bigint),
  ((SELECT "id" FROM "users" WHERE "email" = 'aluno.livia@mock.invalid'), 'torno', 0, 0, 0, 18, (EXTRACT(EPOCH FROM CURRENT_TIMESTAMP) * 1000)::bigint),
  ((SELECT "id" FROM "users" WHERE "email" = 'aluno.nicolas@mock.invalid'), 'matriz', 0, 0, 0, 3, (EXTRACT(EPOCH FROM CURRENT_TIMESTAMP) * 1000)::bigint),
  ((SELECT "id" FROM "users" WHERE "email" = 'aluno.nicolas@mock.invalid'), 'torno', 2, 67, 96, 3, (EXTRACT(EPOCH FROM CURRENT_TIMESTAMP) * 1000)::bigint),
  ((SELECT "id" FROM "users" WHERE "email" = 'aluno.esther@mock.invalid'), 'matriz', 1, 25, 67, 7, (EXTRACT(EPOCH FROM CURRENT_TIMESTAMP) * 1000)::bigint),
  ((SELECT "id" FROM "users" WHERE "email" = 'aluno.esther@mock.invalid'), 'torno', 3, 100, 184, 7, (EXTRACT(EPOCH FROM CURRENT_TIMESTAMP) * 1000)::bigint),
  ((SELECT "id" FROM "users" WHERE "email" = 'aluno.samuel@mock.invalid'), 'matriz', 2, 50, 132, 5, (EXTRACT(EPOCH FROM CURRENT_TIMESTAMP) * 1000)::bigint),
  ((SELECT "id" FROM "users" WHERE "email" = 'aluno.samuel@mock.invalid'), 'torno', 1, 33, 51, 5, (EXTRACT(EPOCH FROM CURRENT_TIMESTAMP) * 1000)::bigint),
  ((SELECT "id" FROM "users" WHERE "email" = 'aluno.maite@mock.invalid'), 'matriz', 3, 75, 218, 9, (EXTRACT(EPOCH FROM CURRENT_TIMESTAMP) * 1000)::bigint),
  ((SELECT "id" FROM "users" WHERE "email" = 'aluno.maite@mock.invalid'), 'torno', 2, 67, 124, 9, (EXTRACT(EPOCH FROM CURRENT_TIMESTAMP) * 1000)::bigint),
  ((SELECT "id" FROM "users" WHERE "email" = 'aluno.vinicius@mock.invalid'), 'matriz', 4, 100, 388, 24, (EXTRACT(EPOCH FROM CURRENT_TIMESTAMP) * 1000)::bigint),
  ((SELECT "id" FROM "users" WHERE "email" = 'aluno.vinicius@mock.invalid'), 'torno', 3, 100, 312, 24, (EXTRACT(EPOCH FROM CURRENT_TIMESTAMP) * 1000)::bigint),
  ((SELECT "id" FROM "users" WHERE "email" = 'aluno.clara@mock.invalid'), 'matriz', 0, 0, 0, 0, (EXTRACT(EPOCH FROM CURRENT_TIMESTAMP) * 1000)::bigint),
  ((SELECT "id" FROM "users" WHERE "email" = 'aluno.clara@mock.invalid'), 'torno', 1, 33, 17, 0, (EXTRACT(EPOCH FROM CURRENT_TIMESTAMP) * 1000)::bigint),
  ((SELECT "id" FROM "users" WHERE "email" = 'aluno.theo@mock.invalid'), 'matriz', 1, 25, 31, 2, (EXTRACT(EPOCH FROM CURRENT_TIMESTAMP) * 1000)::bigint),
  ((SELECT "id" FROM "users" WHERE "email" = 'aluno.theo@mock.invalid'), 'torno', 2, 67, 72, 2, (EXTRACT(EPOCH FROM CURRENT_TIMESTAMP) * 1000)::bigint)
ON CONFLICT ("userId", "moduleId") DO UPDATE SET
  "stepIndex" = EXCLUDED."stepIndex",
  "progress" = EXCLUDED."progress",
  "studiedMinutes" = EXCLUDED."studiedMinutes",
  "streakDays" = EXCLUDED."streakDays",
  "updatedAt" = EXCLUDED."updatedAt";

-- Sessões de etapa concluídas e em andamento; elapsedSeconds está em segundos.
INSERT INTO "student_step_sessions"
  ("userId", "moduleId", "stepIndex", "startedAt", "completedAt", "elapsedSeconds")
VALUES
  ((SELECT "id" FROM "users" WHERE "email" = 'aluno.camila@mock.invalid'), 'matriz', 0, (EXTRACT(EPOCH FROM (CURRENT_TIMESTAMP - INTERVAL '10 days')) * 1000)::bigint, (EXTRACT(EPOCH FROM (CURRENT_TIMESTAMP - INTERVAL '10 days' + INTERVAL '12 minutes')) * 1000)::bigint, 720),
  ((SELECT "id" FROM "users" WHERE "email" = 'aluno.camila@mock.invalid'), 'matriz', 1, (EXTRACT(EPOCH FROM (CURRENT_TIMESTAMP - INTERVAL '8 days')) * 1000)::bigint, (EXTRACT(EPOCH FROM (CURRENT_TIMESTAMP - INTERVAL '8 days' + INTERVAL '18 minutes')) * 1000)::bigint, 1080),
  ((SELECT "id" FROM "users" WHERE "email" = 'aluno.camila@mock.invalid'), 'matriz', 2, (EXTRACT(EPOCH FROM (CURRENT_TIMESTAMP - INTERVAL '5 days')) * 1000)::bigint, (EXTRACT(EPOCH FROM (CURRENT_TIMESTAMP - INTERVAL '5 days' + INTERVAL '25 minutes')) * 1000)::bigint, 1500),
  ((SELECT "id" FROM "users" WHERE "email" = 'aluno.camila@mock.invalid'), 'matriz', 3, (EXTRACT(EPOCH FROM (CURRENT_TIMESTAMP - INTERVAL '2 days')) * 1000)::bigint, (EXTRACT(EPOCH FROM (CURRENT_TIMESTAMP - INTERVAL '2 days' + INTERVAL '15 minutes')) * 1000)::bigint, 900),
  ((SELECT "id" FROM "users" WHERE "email" = 'aluno.camila@mock.invalid'), 'torno', 0, (EXTRACT(EPOCH FROM (CURRENT_TIMESTAMP - INTERVAL '1 day')) * 1000)::bigint, (EXTRACT(EPOCH FROM (CURRENT_TIMESTAMP - INTERVAL '1 day' + INTERVAL '20 minutes')) * 1000)::bigint, 1200),
  ((SELECT "id" FROM "users" WHERE "email" = 'aluno.camila@mock.invalid'), 'torno', 1, (EXTRACT(EPOCH FROM (CURRENT_TIMESTAMP - INTERVAL '3 hours')) * 1000)::bigint, (EXTRACT(EPOCH FROM (CURRENT_TIMESTAMP - INTERVAL '3 hours' + INTERVAL '25 minutes')) * 1000)::bigint, 1500),
  ((SELECT "id" FROM "users" WHERE "email" = 'aluno.camila@mock.invalid'), 'torno', 2, (EXTRACT(EPOCH FROM (CURRENT_TIMESTAMP - INTERVAL '20 minutes')) * 1000)::bigint, NULL, 1200),
  ((SELECT "id" FROM "users" WHERE "email" = 'aluno.lucas@mock.invalid'), 'matriz', 0, (EXTRACT(EPOCH FROM (CURRENT_TIMESTAMP - INTERVAL '15 days')) * 1000)::bigint, (EXTRACT(EPOCH FROM (CURRENT_TIMESTAMP - INTERVAL '15 days' + INTERVAL '10 minutes')) * 1000)::bigint, 600),
  ((SELECT "id" FROM "users" WHERE "email" = 'aluno.lucas@mock.invalid'), 'matriz', 1, (EXTRACT(EPOCH FROM (CURRENT_TIMESTAMP - INTERVAL '14 days')) * 1000)::bigint, (EXTRACT(EPOCH FROM (CURRENT_TIMESTAMP - INTERVAL '14 days' + INTERVAL '16 minutes')) * 1000)::bigint, 960),
  ((SELECT "id" FROM "users" WHERE "email" = 'aluno.lucas@mock.invalid'), 'torno', 0, (EXTRACT(EPOCH FROM (CURRENT_TIMESTAMP - INTERVAL '2 days')) * 1000)::bigint, (EXTRACT(EPOCH FROM (CURRENT_TIMESTAMP - INTERVAL '2 days' + INTERVAL '18 minutes')) * 1000)::bigint, 1080),
  ((SELECT "id" FROM "users" WHERE "email" = 'aluno.lucas@mock.invalid'), 'torno', 1, (EXTRACT(EPOCH FROM (CURRENT_TIMESTAMP - INTERVAL '1 day')) * 1000)::bigint, NULL, 900),
  ((SELECT "id" FROM "users" WHERE "email" = 'aluno.rafaela@mock.invalid'), 'matriz', 0, (EXTRACT(EPOCH FROM (CURRENT_TIMESTAMP - INTERVAL '20 days')) * 1000)::bigint, (EXTRACT(EPOCH FROM (CURRENT_TIMESTAMP - INTERVAL '20 days' + INTERVAL '14 minutes')) * 1000)::bigint, 840),
  ((SELECT "id" FROM "users" WHERE "email" = 'aluno.rafaela@mock.invalid'), 'matriz', 1, (EXTRACT(EPOCH FROM (CURRENT_TIMESTAMP - INTERVAL '12 days')) * 1000)::bigint, (EXTRACT(EPOCH FROM (CURRENT_TIMESTAMP - INTERVAL '12 days' + INTERVAL '22 minutes')) * 1000)::bigint, 1320),
  ((SELECT "id" FROM "users" WHERE "email" = 'aluno.rafaela@mock.invalid'), 'matriz', 2, (EXTRACT(EPOCH FROM (CURRENT_TIMESTAMP - INTERVAL '4 days')) * 1000)::bigint, (EXTRACT(EPOCH FROM (CURRENT_TIMESTAMP - INTERVAL '4 days' + INTERVAL '19 minutes')) * 1000)::bigint, 1140),
  ((SELECT "id" FROM "users" WHERE "email" = 'aluno.diego@mock.invalid'), 'matriz', 0, (EXTRACT(EPOCH FROM (CURRENT_TIMESTAMP - INTERVAL '12 days')) * 1000)::bigint, (EXTRACT(EPOCH FROM (CURRENT_TIMESTAMP - INTERVAL '12 days' + INTERVAL '8 minutes')) * 1000)::bigint, 480),
  ((SELECT "id" FROM "users" WHERE "email" = 'aluno.diego@mock.invalid'), 'torno', 0, (EXTRACT(EPOCH FROM (CURRENT_TIMESTAMP - INTERVAL '12 days')) * 1000)::bigint, NULL, 180)
ON CONFLICT ("userId", "moduleId", "stepIndex") DO UPDATE SET
  "startedAt" = EXCLUDED."startedAt",
  "completedAt" = EXCLUDED."completedAt",
  "elapsedSeconds" = EXCLUDED."elapsedSeconds";

-- Uma sessão concluída por aluno adicional, com duração e recência variadas.
INSERT INTO "student_step_sessions"
  ("userId", "moduleId", "stepIndex", "startedAt", "completedAt", "elapsedSeconds")
SELECT
  u."id",
  mock."moduleId",
  mock."stepIndex",
  (EXTRACT(EPOCH FROM (CURRENT_TIMESTAMP - mock."ageHours" * INTERVAL '1 hour')) * 1000)::bigint,
  (EXTRACT(EPOCH FROM (CURRENT_TIMESTAMP - mock."ageHours" * INTERVAL '1 hour')) * 1000)::bigint + mock."elapsedSeconds" * 1000,
  mock."elapsedSeconds"
FROM (VALUES
  ('aluno.marina@mock.invalid', 'matriz', 1, 4, 611),
  ('aluno.pedro@mock.invalid', 'matriz', 2, 7, 743),
  ('aluno.julia@mock.invalid', 'matriz', 3, 11, 887),
  ('aluno.thiago@mock.invalid', 'torno', 0, 25, 532),
  ('aluno.beatriz@mock.invalid', 'matriz', 0, 50, 694),
  ('aluno.gabriel@mock.invalid', 'matriz', 1, 75, 826),
  ('aluno.isabela@mock.invalid', 'matriz', 2, 125, 958),
  ('aluno.enzo@mock.invalid', 'matriz', 3, 170, 1091),
  ('aluno.laura@mock.invalid', 'matriz', 0, 220, 1223),
  ('aluno.miguel@mock.invalid', 'matriz', 1, 270, 1355),
  ('aluno.helena@mock.invalid', 'matriz', 2, 320, 1487),
  ('aluno.arthur@mock.invalid', 'matriz', 3, 370, 1619),
  ('aluno.sofia@mock.invalid', 'torno', 2, 440, 1751),
  ('aluno.davi@mock.invalid', 'matriz', 0, 510, 1883),
  ('aluno.manuela@mock.invalid', 'matriz', 1, 580, 2015),
  ('aluno.bernardo@mock.invalid', 'matriz', 2, 650, 2147),
  ('aluno.valentina@mock.invalid', 'matriz', 3, 720, 2279),
  ('aluno.heitor@mock.invalid', 'matriz', 0, 2, 631),
  ('aluno.alice@mock.invalid', 'matriz', 1, 5, 773),
  ('aluno.lorenzo@mock.invalid', 'matriz', 2, 9, 915),
  ('aluno.livia@mock.invalid', 'matriz', 3, 13, 1057),
  ('aluno.nicolas@mock.invalid', 'torno', 1, 50, 1199),
  ('aluno.esther@mock.invalid', 'matriz', 0, 100, 1341),
  ('aluno.samuel@mock.invalid', 'matriz', 1, 150, 1483),
  ('aluno.maite@mock.invalid', 'matriz', 2, 200, 1625),
  ('aluno.vinicius@mock.invalid', 'matriz', 3, 250, 1767),
  ('aluno.clara@mock.invalid', 'torno', 0, 340, 1909),
  ('aluno.theo@mock.invalid', 'matriz', 0, 410, 2051)
) AS mock("email", "moduleId", "stepIndex", "ageHours", "elapsedSeconds")
JOIN "users" u ON u."email" = mock."email"
ON CONFLICT ("userId", "moduleId", "stepIndex") DO UPDATE SET
  "startedAt" = EXCLUDED."startedAt",
  "completedAt" = EXCLUDED."completedAt",
  "elapsedSeconds" = EXCLUDED."elapsedSeconds";

-- Vincula os alunos mock à turma do docente responsável.
UPDATE "users" AS student
SET "classroomId" = classroom."id"
FROM "classrooms" AS classroom
JOIN "users" AS teacher ON teacher."id" = classroom."teacherId"
WHERE student."openId" LIKE 'mock:dashboard:%'
  AND student."role" = 'student'
  AND classroom."name" = '2º Ano Mecânica A'
  AND classroom."archivedAt" IS NULL
  AND teacher."role" = 'teacher'
  AND teacher."active" = 1;

COMMIT;
```
