const sql = require('mssql');
require('dotenv').config();

const dbConfig = {
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    server: process.env.DB_SERVER,
    database: process.env.DB_DATABASE,
    options: {
        encrypt: true, // Para Azure SQL
        trustServerCertificate: true, // Permitir certificados auto-firmados
        enableArithAbort: true,
        requestTimeout: 30000,
        connectionTimeout: 30000
    },
    pool: {
        max: 10,
        min: 0,
        idleTimeoutMillis: 30000
    }
};

class Database {
    constructor() {
        this.pool = null;
    }

    async connect() {
        try {
            if (!this.pool) {
                this.pool = await sql.connect(dbConfig);
                console.log('✅ Conexión exitosa a la base de datos SQL Server');
            }
            return this.pool;
        } catch (error) {
            console.error('❌ Error al conectar con la base de datos:', error);
            throw error;
        }
    }

    async disconnect() {
        try {
            if (this.pool) {
                await this.pool.close();
                this.pool = null;
                console.log('🔌 Desconectado de la base de datos');
            }
        } catch (error) {
            console.error('❌ Error al desconectar de la base de datos:', error);
        }
    }

    async executeQuery(query, params = {}) {
        try {
            const pool = await this.connect();
            const request = pool.request();
            
            // Agregar parámetros si existen
            Object.keys(params).forEach(key => {
                request.input(key, params[key]);
            });

            const result = await request.query(query);
            return result;
        } catch (error) {
            console.error('❌ Error ejecutando query:', error);
            throw error;
        }
    }
}

module.exports = new Database();