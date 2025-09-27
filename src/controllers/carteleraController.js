const database = require('../config/database');

class CarteleraController {
    /**
     * Obtiene todas las películas de la cartelera
     * @param {Object} req - Request object
     * @param {Object} res - Response object
     */
    async getAllPeliculas(req, res) {
        try {
            console.log('📡 Obteniendo todas las películas de la cartelera...');
            
            const query = `
                SELECT 
                    imdbID,
                    Title,
                    Year,
                    Type,
                    Poster,
                    Estado,
                    Description,
                    Ubication
                FROM CARTELERA_5573 
                WHERE Estado = 1
                ORDER BY FechaCreacion DESC
            `;

            const result = await database.executeQuery(query);
            
            if (!result.recordset || result.recordset.length === 0) {
                return res.status(404).json({
                    success: false,
                    message: 'No se encontraron películas en la cartelera',
                    data: []
                });
            }

            // Formatear los datos según el formato especificado
            const peliculasFormateadas = result.recordset.map(pelicula => ({
                imdbID: pelicula.imdbID,
                Title: pelicula.Title,
                Year: pelicula.Year,
                Type: pelicula.Type,
                Poster: pelicula.Poster,
                Estado: pelicula.Estado,
                description: pelicula.Description,
                Ubication: pelicula.Ubication
            }));

            console.log(`✅ Se encontraron ${peliculasFormateadas.length} películas`);

            res.status(200).json(peliculasFormateadas);

        } catch (error) {
            console.error('❌ Error al obtener películas:', error);
            
            res.status(500).json({
                success: false,
                message: 'Error interno del servidor al obtener las películas',
                error: process.env.NODE_ENV === 'development' ? error.message : 'Error interno'
            });
        }
    }

    /**
     * Obtiene una película específica por imdbID
     * @param {Object} req - Request object
     * @param {Object} res - Response object
     */
    async getPeliculaById(req, res) {
        try {
            const { imdbID } = req.params;
            
            console.log(`📡 Obteniendo película con imdbID: ${imdbID}`);
            
            const query = `
                SELECT 
                    imdbID,
                    Title,
                    Year,
                    Type,
                    Poster,
                    Estado,
                    Description,
                    Ubication,
                    FechaCreacion
                FROM CARTELERA_5573 
                WHERE imdbID = @imdbID AND Estado = 1
            `;

            const result = await database.executeQuery(query, { imdbID });
            
            if (!result.recordset || result.recordset.length === 0) {
                return res.status(404).json({
                    success: false,
                    message: `No se encontró una película con imdbID: ${imdbID}`,
                    data: null
                });
            }

            const pelicula = result.recordset[0];
            const peliculaFormateada = {
                imdbID: pelicula.imdbID,
                Title: pelicula.Title,
                Year: pelicula.Year,
                Type: pelicula.Type,
                Poster: pelicula.Poster,
                Estado: pelicula.Estado,
                description: pelicula.Description,
                Ubication: pelicula.Ubication
            };

            console.log(`✅ Película encontrada: ${pelicula.Title}`);

            res.status(200).json(peliculaFormateada);

        } catch (error) {
            console.error('❌ Error al obtener película por ID:', error);
            
            res.status(500).json({
                success: false,
                message: 'Error interno del servidor al obtener la película',
                error: process.env.NODE_ENV === 'development' ? error.message : 'Error interno'
            });
        }
    }

    /**
     * Obtiene estadísticas de la cartelera
     * @param {Object} req - Request object
     * @param {Object} res - Response object
     */
    async getEstadisticas(req, res) {
        try {
            console.log('📊 Obteniendo estadísticas de la cartelera...');
            
            const query = `
                SELECT 
                    COUNT(*) as TotalPeliculas,
                    COUNT(CASE WHEN Estado = 1 THEN 1 END) as PeliculasActivas,
                    COUNT(CASE WHEN Estado = 0 THEN 1 END) as PeliculasInactivas,
                    COUNT(DISTINCT Type) as TiposUnicos,
                    COUNT(DISTINCT Ubication) as UbicacionesUnicas
                FROM CARTELERA_5573
            `;

            const result = await database.executeQuery(query);
            const estadisticas = result.recordset[0];

            console.log('✅ Estadísticas obtenidas correctamente');

            res.status(200).json({
                success: true,
                message: 'Estadísticas de cartelera obtenidas correctamente',
                data: {
                    totalPeliculas: estadisticas.TotalPeliculas,
                    peliculasActivas: estadisticas.PeliculasActivas,
                    peliculasInactivas: estadisticas.PeliculasInactivas,
                    tiposUnicos: estadisticas.TiposUnicos,
                    ubicacionesUnicas: estadisticas.UbicacionesUnicas,
                    timestamp: new Date().toISOString()
                }
            });

        } catch (error) {
            console.error('❌ Error al obtener estadísticas:', error);
            
            res.status(500).json({
                success: false,
                message: 'Error interno del servidor al obtener estadísticas',
                error: process.env.NODE_ENV === 'development' ? error.message : 'Error interno'
            });
        }
    }
}

module.exports = new CarteleraController();