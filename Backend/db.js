require("dotenv").config();

const { Pool } = require("pg");

const production = process.env.NODE_ENV === "production";
const databaseUrl = process.env.DATABASE_URL;

console.log("Diagnóstico PostgreSQL:", {
    databaseUrlExiste: !!databaseUrl,
    nodeEnv: process.env.NODE_ENV,
    hostConfigurado: !!process.env.DB_HOST,
    ssl: production
});

const config = databaseUrl
    ? {
        connectionString: databaseUrl,
        ssl: process.env.DB_SSL === "false"
            ? false
            : (production ? { rejectUnauthorized: false } : undefined)
    }
    : {
        host: process.env.DB_HOST || process.env.PGHOST || "localhost",
        port: Number(process.env.DB_PORT || process.env.PGPORT || 5432),
        database: process.env.DB_NAME || process.env.PGDATABASE || "sistemaWade",
        user: process.env.DB_USER || process.env.PGUSER || "postgres",
        password: process.env.DB_PASSWORD || process.env.PGPASSWORD,
        ssl: production ? { rejectUnauthorized: false } : undefined
    };

const pool = new Pool({
    ...config,
    connectionTimeoutMillis: 10000,
    idleTimeoutMillis: 30000
});

pool.on("error", erro => {
    console.error("ERRO POOL:", {
        message: erro.message,
        code: erro.code,
        severity: erro.severity,
        detail: erro.detail
    });
});

module.exports = pool;