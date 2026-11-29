import "dotenv/config";
import { existsSync } from "node:fs";
import { ENV } from "../server/_core/env";
import { openSqlite, resolveDatabaseFile } from "../server/_core/sqlite";
import { describeConnectionError, isProductionEnvironment } from "./lib/database";

type ModuleMetrics = {
  completedSteps: number;
  studiedMinutes: number;
  streakDays: number;
};

type MockStudent = {
  id: string;
  name: string;
  lastSignedInHours: number;
  createdDays: number;
  matriz: ModuleMetrics;
  torno: ModuleMetrics;
};

const STUDENTS: MockStudent[] = [
  { id: "camila", name: "Camila Nunes", lastSignedInHours: 2, createdDays: 120, matriz: { completedSteps: 4, studiedMinutes: 210, streakDays: 12 }, torno: { completedSteps: 2, studiedMinutes: 95, streakDays: 12 } },
  { id: "lucas", name: "Lucas Prado", lastSignedInHours: 24, createdDays: 95, matriz: { completedSteps: 2, studiedMinutes: 100, streakDays: 2 }, torno: { completedSteps: 1, studiedMinutes: 35, streakDays: 2 } },
  { id: "rafaela", name: "Rafaela Costa", lastSignedInHours: 96, createdDays: 70, matriz: { completedSteps: 3, studiedMinutes: 165, streakDays: 6 }, torno: { completedSteps: 0, studiedMinutes: 0, streakDays: 6 } },
  { id: "diego", name: "Diego Martins", lastSignedInHours: 288, createdDays: 30, matriz: { completedSteps: 1, studiedMinutes: 30, streakDays: 0 }, torno: { completedSteps: 0, studiedMinutes: 0, streakDays: 0 } },
  { id: "marina", name: "Marina Alves", lastSignedInHours: 3, createdDays: 90, matriz: { completedSteps: 2, studiedMinutes: 84, streakDays: 4 }, torno: { completedSteps: 1, studiedMinutes: 46, streakDays: 4 } },
  { id: "pedro", name: "Pedro Lima", lastSignedInHours: 6, createdDays: 88, matriz: { completedSteps: 3, studiedMinutes: 126, streakDays: 8 }, torno: { completedSteps: 2, studiedMinutes: 83, streakDays: 8 } },
  { id: "julia", name: "Júlia Rocha", lastSignedInHours: 10, createdDays: 86, matriz: { completedSteps: 4, studiedMinutes: 248, streakDays: 15 }, torno: { completedSteps: 3, studiedMinutes: 176, streakDays: 15 } },
  { id: "thiago", name: "Thiago Barros", lastSignedInHours: 24, createdDays: 84, matriz: { completedSteps: 0, studiedMinutes: 0, streakDays: 1 }, torno: { completedSteps: 1, studiedMinutes: 28, streakDays: 1 } },
  { id: "beatriz", name: "Beatriz Souza", lastSignedInHours: 48, createdDays: 82, matriz: { completedSteps: 1, studiedMinutes: 35, streakDays: 3 }, torno: { completedSteps: 2, studiedMinutes: 68, streakDays: 3 } },
  { id: "gabriel", name: "Gabriel Ferreira", lastSignedInHours: 72, createdDays: 80, matriz: { completedSteps: 2, studiedMinutes: 118, streakDays: 9 }, torno: { completedSteps: 3, studiedMinutes: 142, streakDays: 9 } },
  { id: "isabela", name: "Isabela Mendes", lastSignedInHours: 120, createdDays: 78, matriz: { completedSteps: 3, studiedMinutes: 190, streakDays: 5 }, torno: { completedSteps: 0, studiedMinutes: 0, streakDays: 5 } },
  { id: "enzo", name: "Enzo Ribeiro", lastSignedInHours: 168, createdDays: 76, matriz: { completedSteps: 4, studiedMinutes: 276, streakDays: 11 }, torno: { completedSteps: 1, studiedMinutes: 64, streakDays: 11 } },
  { id: "laura", name: "Laura Carvalho", lastSignedInHours: 216, createdDays: 74, matriz: { completedSteps: 1, studiedMinutes: 52, streakDays: 2 }, torno: { completedSteps: 2, studiedMinutes: 91, streakDays: 2 } },
  { id: "miguel", name: "Miguel Santos", lastSignedInHours: 264, createdDays: 72, matriz: { completedSteps: 2, studiedMinutes: 144, streakDays: 13 }, torno: { completedSteps: 3, studiedMinutes: 203, streakDays: 13 } },
  { id: "helena", name: "Helena Costa", lastSignedInHours: 312, createdDays: 68, matriz: { completedSteps: 3, studiedMinutes: 207, streakDays: 7 }, torno: { completedSteps: 1, studiedMinutes: 42, streakDays: 7 } },
  { id: "arthur", name: "Arthur Gomes", lastSignedInHours: 360, createdDays: 66, matriz: { completedSteps: 4, studiedMinutes: 320, streakDays: 16 }, torno: { completedSteps: 2, studiedMinutes: 117, streakDays: 16 } },
  { id: "sofia", name: "Sofia Martins", lastSignedInHours: 432, createdDays: 64, matriz: { completedSteps: 0, studiedMinutes: 0, streakDays: 10 }, torno: { completedSteps: 3, studiedMinutes: 231, streakDays: 10 } },
  { id: "davi", name: "Davi Azevedo", lastSignedInHours: 504, createdDays: 62, matriz: { completedSteps: 1, studiedMinutes: 24, streakDays: 0 }, torno: { completedSteps: 0, studiedMinutes: 0, streakDays: 0 } },
  { id: "manuela", name: "Manuela Cardoso", lastSignedInHours: 576, createdDays: 60, matriz: { completedSteps: 2, studiedMinutes: 96, streakDays: 4 }, torno: { completedSteps: 1, studiedMinutes: 38, streakDays: 4 } },
  { id: "bernardo", name: "Bernardo Teixeira", lastSignedInHours: 648, createdDays: 58, matriz: { completedSteps: 3, studiedMinutes: 173, streakDays: 8 }, torno: { completedSteps: 2, studiedMinutes: 108, streakDays: 8 } },
  { id: "valentina", name: "Valentina Freitas", lastSignedInHours: 720, createdDays: 56, matriz: { completedSteps: 4, studiedMinutes: 356, streakDays: 21 }, torno: { completedSteps: 3, studiedMinutes: 289, streakDays: 21 } },
  { id: "heitor", name: "Heitor Moreira", lastSignedInHours: 2, createdDays: 54, matriz: { completedSteps: 1, studiedMinutes: 41, streakDays: 2 }, torno: { completedSteps: 1, studiedMinutes: 33, streakDays: 2 } },
  { id: "alice", name: "Alice Nascimento", lastSignedInHours: 4, createdDays: 52, matriz: { completedSteps: 2, studiedMinutes: 109, streakDays: 6 }, torno: { completedSteps: 2, studiedMinutes: 79, streakDays: 6 } },
  { id: "lorenzo", name: "Lorenzo Castro", lastSignedInHours: 8, createdDays: 50, matriz: { completedSteps: 3, studiedMinutes: 224, streakDays: 12 }, torno: { completedSteps: 3, studiedMinutes: 155, streakDays: 12 } },
  { id: "livia", name: "Lívia Pires", lastSignedInHours: 12, createdDays: 48, matriz: { completedSteps: 4, studiedMinutes: 412, streakDays: 18 }, torno: { completedSteps: 0, studiedMinutes: 0, streakDays: 18 } },
  { id: "nicolas", name: "Nicolas Duarte", lastSignedInHours: 48, createdDays: 46, matriz: { completedSteps: 0, studiedMinutes: 0, streakDays: 3 }, torno: { completedSteps: 2, studiedMinutes: 96, streakDays: 3 } },
  { id: "esther", name: "Esther Melo", lastSignedInHours: 96, createdDays: 44, matriz: { completedSteps: 1, studiedMinutes: 67, streakDays: 7 }, torno: { completedSteps: 3, studiedMinutes: 184, streakDays: 7 } },
  { id: "samuel", name: "Samuel Correia", lastSignedInHours: 144, createdDays: 42, matriz: { completedSteps: 2, studiedMinutes: 132, streakDays: 5 }, torno: { completedSteps: 1, studiedMinutes: 51, streakDays: 5 } },
  { id: "maite", name: "Maitê Lopes", lastSignedInHours: 192, createdDays: 40, matriz: { completedSteps: 3, studiedMinutes: 218, streakDays: 9 }, torno: { completedSteps: 2, studiedMinutes: 124, streakDays: 9 } },
  { id: "vinicius", name: "Vinícius Batista", lastSignedInHours: 240, createdDays: 38, matriz: { completedSteps: 4, studiedMinutes: 388, streakDays: 24 }, torno: { completedSteps: 3, studiedMinutes: 312, streakDays: 24 } },
  { id: "clara", name: "Clara Monteiro", lastSignedInHours: 336, createdDays: 36, matriz: { completedSteps: 0, studiedMinutes: 0, streakDays: 0 }, torno: { completedSteps: 1, studiedMinutes: 17, streakDays: 0 } },
  { id: "theo", name: "Theo Xavier", lastSignedInHours: 408, createdDays: 34, matriz: { completedSteps: 1, studiedMinutes: 31, streakDays: 2 }, torno: { completedSteps: 2, studiedMinutes: 72, streakDays: 2 } },
];

const MODULES = [
  { id: "matriz", totalSteps: 4, key: "matriz" as const },
  { id: "torno", totalSteps: 3, key: "torno" as const },
];

function assertPreparedDatabase(database: Awaited<ReturnType<typeof openSqlite>>) {
  const requiredTables = ["users", "classrooms", "learning_modules", "learning_steps", "student_progress", "student_step_sessions"];
  const tableQuery = database.prepare("SELECT name FROM sqlite_master WHERE type = 'table' AND name = ?");
  for (const table of requiredTables) {
    if (!tableQuery.get(table)) {
      throw new Error(`A tabela ${table} não existe. Rode pnpm db:setup antes de importar os mock alunos.`);
    }
  }

  for (const module of MODULES) {
    const row = database.prepare("SELECT COUNT(*) AS count FROM learning_steps WHERE moduleId = ?").get(module.id) as { count: number };
    if (row.count !== module.totalSteps) {
      throw new Error(`O módulo ${module.id} não tem as ${module.totalSteps} etapas esperadas. Rode pnpm db:setup para aplicar a seed.`);
    }
  }

  const teacherEmail = (process.env.SEED_TEACHER_EMAIL || "docente@forgelab.local").trim().toLowerCase();
  const classroom = database.prepare(`
    SELECT classrooms.id
    FROM classrooms
    INNER JOIN users AS teacher ON teacher.id = classrooms.teacherId
    WHERE classrooms.name = ?
      AND classrooms.archivedAt IS NULL
      AND teacher.email = ?
      AND teacher.role = 'teacher'
      AND teacher.active = 1
  `).get("2º Ano Mecânica A", teacherEmail) as { id: number } | undefined;
  if (!classroom) {
    throw new Error("A turma de demonstração 2º Ano Mecânica A, vinculada ao docente da seed, não foi encontrada. Rode pnpm db:setup.");
  }

  const emailQuery = database.prepare("SELECT openId FROM users WHERE email = ?");
  const openIdQuery = database.prepare("SELECT email FROM users WHERE openId = ?");
  for (const student of STUDENTS) {
    const email = `aluno.${student.id}@mock.invalid`;
    const openId = `mock:dashboard:${student.id}`;
    const byEmail = emailQuery.get(email) as { openId: string } | undefined;
    const byOpenId = openIdQuery.get(openId) as { email: string | null } | undefined;
    if ((byEmail && byEmail.openId !== openId) || (byOpenId && byOpenId.email !== email)) {
      throw new Error(`Conflito com uma conta existente para ${email}; nenhum dado foi alterado.`);
    }
  }
  return classroom.id;
}

async function main() {
  if (isProductionEnvironment()) {
    throw new Error("Os mock alunos são dados de desenvolvimento e não podem ser importados em produção.");
  }
  if (ENV.databaseProvider !== "sqlite") {
    throw new Error("Este comando importa apenas para SQLite local. Defina DATABASE_PROVIDER=sqlite no .env.");
  }

  const file = resolveDatabaseFile();
  if (!existsSync(file)) {
    throw new Error(`Banco SQLite não encontrado em ${file}. Rode pnpm db:setup antes da importação.`);
  }

  const database = await openSqlite(file);
  let transactionStarted = false;
  try {
    const classroomId = assertPreparedDatabase(database);
    database.exec("BEGIN IMMEDIATE");
    transactionStarted = true;

    const now = Date.now();
    const hourMs = 60 * 60 * 1000;
    const dayMs = 24 * hourMs;
    const upsertUser = database.prepare(`
      INSERT INTO users
        (openId, name, email, loginMethod, passwordHash, role, active, classroomId, createdAt, updatedAt, lastSignedIn)
      VALUES (?, ?, ?, 'mock', NULL, 'student', 1, ?, ?, ?, ?)
      ON CONFLICT(email) DO UPDATE SET
        openId = excluded.openId,
        name = excluded.name,
        loginMethod = 'mock',
        passwordHash = NULL,
        role = 'student',
        active = 1,
        classroomId = excluded.classroomId,
        updatedAt = excluded.updatedAt,
        lastSignedIn = excluded.lastSignedIn
    `);
    const selectUser = database.prepare("SELECT id FROM users WHERE openId = ?");
    const upsertProgress = database.prepare(`
      INSERT INTO student_progress
        (userId, moduleId, stepIndex, progress, studiedMinutes, streakDays, updatedAt)
      VALUES (?, ?, ?, ?, ?, ?, ?)
      ON CONFLICT(userId, moduleId) DO UPDATE SET
        stepIndex = excluded.stepIndex,
        progress = excluded.progress,
        studiedMinutes = excluded.studiedMinutes,
        streakDays = excluded.streakDays,
        updatedAt = excluded.updatedAt
    `);
    const upsertSession = database.prepare(`
      INSERT INTO student_step_sessions
        (userId, moduleId, stepIndex, startedAt, completedAt, elapsedSeconds)
      VALUES (?, ?, ?, ?, ?, ?)
      ON CONFLICT(userId, moduleId, stepIndex) DO UPDATE SET
        startedAt = excluded.startedAt,
        completedAt = excluded.completedAt,
        elapsedSeconds = excluded.elapsedSeconds
    `);

    let progressRows = 0;
    let sessionRows = 0;
    STUDENTS.forEach((student, studentIndex) => {
      const email = `aluno.${student.id}@mock.invalid`;
      const openId = `mock:dashboard:${student.id}`;
      const lastSignedIn = now - student.lastSignedInHours * hourMs;

      upsertUser.run(
        openId,
        student.name,
        email,
        classroomId,
        now - student.createdDays * dayMs,
        now,
        lastSignedIn,
      );
      const user = selectUser.get(openId) as { id: number } | undefined;
      if (!user) throw new Error(`Não foi possível localizar a conta mock ${student.id} após a gravação.`);

      MODULES.forEach((module, moduleIndex) => {
        const metrics = student[module.key];
        const progress = Math.round((metrics.completedSteps / module.totalSteps) * 100);
        upsertProgress.run(
          user.id,
          module.id,
          metrics.completedSteps,
          progress,
          metrics.studiedMinutes,
          metrics.streakDays,
          now,
        );
        progressRows += 1;

        for (let stepIndex = 0; stepIndex < metrics.completedSteps; stepIndex += 1) {
          const elapsedSeconds = 600 + studentIndex * 47 + moduleIndex * 71 + stepIndex * 29;
          const completedAt = now - (student.lastSignedInHours + 1 + moduleIndex * 12 + stepIndex * 24) * hourMs;
          upsertSession.run(
            user.id,
            module.id,
            stepIndex,
            completedAt - elapsedSeconds * 1000,
            completedAt,
            elapsedSeconds,
          );
          sessionRows += 1;
        }
      });
    });

    database.exec("COMMIT");
    transactionStarted = false;
    console.log(`[db:seed-mock-alunos] ${STUDENTS.length} contas vinculadas à turma 2º Ano Mecânica A; ${progressRows} registros de progresso; ${sessionRows} sessões de etapa importados/atualizados em ${file}.`);
  } catch (error) {
    if (transactionStarted) database.exec("ROLLBACK");
    throw error;
  } finally {
    database.close();
  }
}

main().catch(error => {
  console.error(`[db:seed-mock-alunos] Falhou: ${describeConnectionError(error)}`);
  process.exitCode = 1;
});
