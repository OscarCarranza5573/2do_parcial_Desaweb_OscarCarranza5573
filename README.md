# API Cartelera - Oscar Carranza 5573

## Descripción
API REST para gestión de cartelera de películas desarrollada en Node.js con Express y SQL Server.

## Características
- ✅ Conexión a SQL Server con Azure
- ✅ Endpoint GET para obtener todas las películas
- ✅ Documentación automática con Swagger
- ✅ Manejo de errores robusto
- ✅ Configuración de CORS y seguridad
- ✅ Logging con Morgan

## Instalación y Configuración

### 1. Instalar dependencias
```bash
npm install
```

### 2. Configurar variables de entorno
Crear archivo `.env` con:
```
PORT=3000
DB_USER=usr_DesaWebDevUMG
DB_PASSWORD=!ngGuast@360
DB_SERVER=svr-sql-ctezo.southcentralus.cloudapp.azure.com
DB_DATABASE=db_DesaWebDevUMG
NODE_ENV=development
```

### 3. Iniciar servidor
```bash
# Modo producción
npm start

# Modo desarrollo (con nodemon)
npm run dev
```

## Endpoints Disponibles

### 🎬 Cartelera Principal
**GET** `/api/cartelera`
- **Descripción**: Devuelve la lista completa de películas disponibles
- **Respuesta**: Array de objetos JSON con las películas
- **Formato de respuesta**:
```json
[
  {
    "imdbID": "80000",
    "Title": "Titanes del Atlántico",
    "Year": "2013",
    "Type": "Ciencia Ficcion",
    "Poster": "https://demo/demoimages.png",
    "Estado": true,
    "description": "La humanidad se transforma en robots gigantes para defender la costa este de los monstruos que surgen del fondo del mar.",
    "Ubication": "POPCINEMA"
  }
]
```

### 🎯 Película Específica
**GET** `/api/cartelera/{imdbID}`
- **Descripción**: Obtiene una película específica por su imdbID
- **Parámetros**: `imdbID` (string) - ID único de la película
- **Respuesta**: Objeto JSON con los datos de la película

### 📊 Estadísticas
**GET** `/api/cartelera/stats/general`
- **Descripción**: Obtiene estadísticas generales de la cartelera
- **Respuesta**: Objeto con contadores y métricas

## URLs de Acceso

- **API Principal**: http://localhost:3000
- **Cartelera**: http://localhost:3000/api/cartelera
- **Documentación Swagger**: http://localhost:3000/api-docs

## Estructura del Proyecto

```
├── app.js                          # Servidor principal
├── src/
│   ├── config/
│   │   └── database.js            # Configuración de base de datos
│   ├── controllers/
│   │   └── carteleraController.js # Controladores de la API
│   └── routes/
│       └── cartelera.js           # Rutas y documentación Swagger
├── .env                           # Variables de entorno
├── package.json                   # Dependencias y scripts
└── README.md                      # Documentación
```

## Base de Datos

### Tabla: CARTELERA_5573
```sql
CREATE TABLE CARTELERA_5573 (
    ID INT IDENTITY(1,1) PRIMARY KEY,
    imdbID NVARCHAR(50) NOT NULL UNIQUE,
    Title NVARCHAR(255) NOT NULL,
    Year NVARCHAR(10) NOT NULL,
    Type NVARCHAR(100) NOT NULL,
    Poster NVARCHAR(500) NULL,
    Estado BIT NOT NULL DEFAULT 1,
    Description NVARCHAR(MAX) NULL,
    Ubication NVARCHAR(100) NOT NULL,
    FechaCreacion DATETIME2 DEFAULT GETDATE()
);
```

## Tecnologías Utilizadas

- **Node.js** - Runtime de JavaScript
- **Express.js** - Framework web
- **mssql** - Driver para SQL Server
- **Swagger** - Documentación de API
- **CORS** - Cross-Origin Resource Sharing
- **Helmet** - Seguridad HTTP
- **Morgan** - Logging HTTP
- **dotenv** - Variables de entorno

## Autor
**Oscar Carranza - 5573**

## Notas Importantes
- La API solo devuelve películas con `Estado = 1` (activas)
- Todas las respuestas están en formato JSON
- La conexión SSL está configurada para aceptar certificados auto-firmados
- El servidor incluye manejo graceful de cierre