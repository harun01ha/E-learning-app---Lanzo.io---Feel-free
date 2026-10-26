import { describe, expect, it } from "vitest";

import { resolveDbConnection } from "./connection";

describe("resolveDbConnection", () => {
  it("returns null when no database is configured", () => {
    expect(resolveDbConnection({})).toBeNull();
  });

  it("uses a local database without SSL", () => {
    expect(
      resolveDbConnection({ DATABASE_URL: "postgres://u@localhost:5432/db" }),
    ).toEqual({ connectionString: "postgres://u@localhost:5432/db" });
  });

  it("prefers DATABASE_URL over the Supabase pooled URL", () => {
    const db = resolveDbConnection({
      DATABASE_URL: "postgres://u@localhost:5432/direct",
      POSTGRES_URL: "postgres://u@pooler.example.com:6543/pooled",
    });
    expect(db?.connectionString).toContain("/direct");
  });

  it("strips sslmode and encrypts remote connections", () => {
    const db = resolveDbConnection({
      POSTGRES_URL:
        "postgres://u:p@aws-0-eu-west-1.pooler.supabase.com:6543/postgres?sslmode=require&supa=base-pooler.x",
    });
    expect(db?.connectionString).not.toContain("sslmode");
    expect(db?.connectionString).not.toContain("supa=");
    expect(db?.ssl).toEqual({ rejectUnauthorized: false });
  });

  it("verifies the server when the Supabase CA certificate is set", () => {
    const db = resolveDbConnection({
      POSTGRES_URL: "postgres://u:p@db.example.com:5432/postgres",
      SUPABASE_DB_CA:
        "-----BEGIN CERTIFICATE-----\\nabc\\n-----END CERTIFICATE-----",
    });
    expect(db?.ssl).toEqual({
      rejectUnauthorized: true,
      ca: "-----BEGIN CERTIFICATE-----\nabc\n-----END CERTIFICATE-----",
    });
  });
});
