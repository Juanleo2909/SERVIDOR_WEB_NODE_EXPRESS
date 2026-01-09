# 🛒 TIENDA - Proyecto con Express.js

Este es un proyecto de una tienda web básica desarrollada con **HTML, CSS y Node.js (Express)**.  
El servidor se encarga de servir páginas estáticas y manejar rutas personalizadas, incluyendo una página 404.

---

## 📁 Estructura del proyecto

TIENDA/
│
├── fonts/
├── imagenes/
├── node_modules/
│
├── 404.html
├── contactos.html
├── contactos.css
├── estilos.css
├── fuentes.css
├── index.html
├── productos.html
├── productos.css
│
├── package.json
├── package-lock.json
└── server.js

## 🚀 Tecnologías utilizadas

- HTML5
- CSS3
- Node.js
- Express.js

---

## ⚙️ Instalación y uso

### 1️⃣ Clonar o descargar el proyecto

```bash
git clone <url-del-repositorio>
2️⃣ Instalar dependencias

npm install

3️⃣ Ejecutar el servidor

node server.js
El servidor se iniciará en:

http://localhost:3000

🌐 Rutas disponibles
Ruta	Descripción
/	Página principal
/productos	Página de productos
/contactos	Página de contacto
Cualquier otra	Página 404 personalizada

📄 Servidor (Express)
El archivo server.js:

Sirve archivos estáticos (CSS, imágenes, fuentes)

Maneja rutas personalizadas

Incluye una página 404

❌ Página 404
Si el usuario accede a una ruta inexistente, se muestra el archivo:

404.html
✨ Autor
Proyecto desarrollado con fines educativos 🚀
```
