import { afterEach, describe, expect, it, vi } from "vitest";

afterEach(() => {
  vi.unstubAllEnvs();
  vi.resetModules();
});

describe("configuração do banco por ambiente", () => {
  it("usa Postgres e armazenamento no banco por padrão na Vercel", async () => {
    vi.stubEnv("VERCEL", "1");
    vi.stubEnv("DATABASE_PROVIDER", "");
    vi.stubEnv("STORAGE_DRIVER", "");
    vi.resetModules();

    const { ENV } = await import("./_core/env");

    expect(ENV.databaseProvider).toBe("postgres");
    expect(ENV.storageDriver).toBe("database");
  });

  it("mantém SQLite como padrão fora da Vercel", async () => {
    vi.stubEnv("VERCEL", "");
    vi.stubEnv("DATABASE_PROVIDER", "");
    vi.stubEnv("STORAGE_DRIVER", "");
    vi.resetModules();

    const { ENV } = await import("./_core/env");

    expect(ENV.databaseProvider).toBe("sqlite");
    expect(ENV.storageDriver).toBe("disk");
  });
});
