const express = require('express');
const carteleraController = require('../controllers/carteleraController');

const router = express.Router();

/**
 * @swagger
 * components:
 *   schemas:
 *     Pelicula:
 *       type: object
 *       properties:
 *         imdbID:
 *           type: string
 *           description: ID único de la película en IMDB
 *           example: "80000"
 *         Title:
 *           type: string
 *           description: Título de la película
 *           example: "Titanes del Atlántico"
 *         Year:
 *           type: string
 *           description: Año de lanzamiento
 *           example: "2013"
 *         Type:
 *           type: string
 *           description: Tipo/género de la película
 *           example: "Ciencia Ficcion"
 *         Poster:
 *           type: string
 *           description: URL del póster de la película
 *           example: "https://demo/demoimages.png"
 *         Estado:
 *           type: boolean
 *           description: Estado activo/inactivo de la película
 *           example: true
 *         description:
 *           type: string
 *           description: Descripción de la película
 *           example: "La humanidad se transforma en robots gigantes para defender la costa este de los monstruos que surgen del fondo del mar."
 *         Ubication:
 *           type: string
 *           description: Ubicación donde se proyecta
 *           example: "POPCINEMA"
 *     Error:
 *       type: object
 *       properties:
 *         success:
 *           type: boolean
 *           example: false
 *         message:
 *           type: string
 *           example: "Error message"
 *         error:
 *           type: string
 *           example: "Detailed error information"
 */

/**
 * @swagger
 * /api/cartelera:
 *   get:
 *     summary: Obtiene todas las películas de la cartelera
 *     description: Devuelve un arreglo de objetos JSON con todas las películas activas almacenadas en la base de datos
 *     tags: [Cartelera]
 *     responses:
 *       200:
 *         description: Lista de películas obtenida exitosamente
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Pelicula'
 *             example:
 *               - imdbID: "80000"
 *                 Title: "Titanes del Atlántico"
 *                 Year: "2013"
 *                 Type: "Ciencia Ficcion"
 *                 Poster: "https://demo/demoimages.png"
 *                 Estado: true
 *                 description: "La humanidad se transforma en robots gigantes para defender la costa este de los monstruos que surgen del fondo del mar."
 *                 Ubication: "POPCINEMA"
 *       404:
 *         description: No se encontraron películas
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       500:
 *         description: Error interno del servidor
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.get('/cartelera', carteleraController.getAllPeliculas);

/**
 * @swagger
 * /api/cartelera/{imdbID}:
 *   get:
 *     summary: Obtiene una película específica por imdbID
 *     description: Devuelve los datos de una película específica basada en su imdbID
 *     tags: [Cartelera]
 *     parameters:
 *       - in: path
 *         name: imdbID
 *         required: true
 *         description: ID único de la película en IMDB
 *         schema:
 *           type: string
 *           example: "80000"
 *     responses:
 *       200:
 *         description: Película encontrada exitosamente
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Pelicula'
 *       404:
 *         description: Película no encontrada
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       500:
 *         description: Error interno del servidor
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.get('/cartelera/:imdbID', carteleraController.getPeliculaById);

/**
 * @swagger
 * /api/cartelera/stats/general:
 *   get:
 *     summary: Obtiene estadísticas generales de la cartelera
 *     description: Devuelve estadísticas como total de películas, activas, inactivas, etc.
 *     tags: [Estadísticas]
 *     responses:
 *       200:
 *         description: Estadísticas obtenidas exitosamente
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: "Estadísticas de cartelera obtenidas correctamente"
 *                 data:
 *                   type: object
 *                   properties:
 *                     totalPeliculas:
 *                       type: integer
 *                       example: 10
 *                     peliculasActivas:
 *                       type: integer
 *                       example: 8
 *                     peliculasInactivas:
 *                       type: integer
 *                       example: 2
 *                     tiposUnicos:
 *                       type: integer
 *                       example: 5
 *                     ubicacionesUnicas:
 *                       type: integer
 *                       example: 3
 *                     timestamp:
 *                       type: string
 *                       format: date-time
 *       500:
 *         description: Error interno del servidor
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.get('/cartelera/stats/general', carteleraController.getEstadisticas);

module.exports = router;