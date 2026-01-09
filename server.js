const express = require('express')
const app = express()
const port = 3000
const path = require('path')

// Servir archivos estáticos (CSS, imágenes, fuentes, etc.)
app.use(express.static(__dirname))

// Ruta principal
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'))
})

// Ruta productos
app.get('/productos', (req, res) => {
    res.sendFile(path.join(__dirname, 'productos.html'))
})

// Ruta contactos
app.get('/contactos', (req, res) => {
    res.sendFile(path.join(__dirname, 'contactos.html'))
})

// Ruta 404 (SIEMPRE AL FINAL)
app.use((req, res) => {
    res.status(404).sendFile(path.join(__dirname, '404.html'))
})

app.listen(port, () => {
    console.log(`Servidor corriendo en http://localhost:${port}`)
})
