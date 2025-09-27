const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const swaggerJsdoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');
require('dotenv').config();

const database = require('./src/config/database');
const carteleraRoutes = require('./src/routes/cartelera');

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares de seguridad y utilidad
app.use(helmet());
app.use(cors());
app.use(morgan('combined'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Configuración de Swagger
const swaggerOptions = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'API Cartelera - Oscar Carranza 5573',
            version: '1.0.0',
            description: 'API para gestión de cartelera de películas',
        },
        servers: [
            {
                url: `http://localhost:${PORT}`,
                description: 'Servidor de desarrollo',
            },
        ],
    },
    apis: ['./src/routes/*.js'], // Rutas donde están las definiciones de Swagger
};

const specs = swaggerJsdoc(swaggerOptions);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(specs));

// Rutas principales
app.use('/api', carteleraRoutes);

// Ruta de bienvenida
app.get('/', (req, res) => {
    res.json({
        message: '🎬 API Cartelera - Oscar Carranza 5573',
        version: '1.0.0',
        endpoints: {
            cartelera: '/api/cartelera',
            documentation: '/api-docs'
        },
        status: 'active'
    });
});

// Middleware para rutas no encontradas
app.use((req, res) => {
    res.status(404).json({
        error: 'Endpoint no encontrado',
        message: `La ruta ${req.originalUrl} no existe`,
        availableEndpoints: [
            'GET /',
            'GET /api/cartelera',
            'GET /api-docs'
        ]
    });
});

// Middleware global de manejo de errores
app.use((error, req, res, next) => {
    console.error('❌ Error no manejado:', error);
    res.status(500).json({
        error: 'Error interno del servidor',
        message: 'Ha ocurrido un error inesperado',
        timestamp: new Date().toISOString()
    });
});

// Inicialización del servidor
async function startServer() {
    try {
        // Probar conexión a la base de datos
        await database.connect();
        
        // Iniciar servidor
        app.listen(PORT, () => {
            console.log(`🚀 Servidor iniciado en http://localhost:${PORT}`);
            console.log(`📚 Documentación disponible en http://localhost:${PORT}/api-docs`);
            console.log(`🎬 API Cartelera disponible en http://localhost:${PORT}/api/cartelera`);
        });
    } catch (error) {
        console.error('❌ Error al iniciar el servidor:', error);
        process.exit(1);
    }
}

// Manejo de cierre graceful
process.on('SIGINT', async () => {
    console.log('\n🛑 Cerrando servidor...');
    await database.disconnect();
    process.exit(0);
});

process.on('SIGTERM', async () => {
    console.log('\n🛑 Cerrando servidor...');
    await database.disconnect();
    process.exit(0);
});

// Iniciar servidor
startServer();

module.exports = app;