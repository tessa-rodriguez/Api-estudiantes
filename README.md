# API REST de Administración de Estudiantes

Este proyecto es una aplicación backend construida con **Node.js** y **Express.js** para gestionar una lista de estudiantes.

## 🚀 Instalación y Ejecución

1. Clona el repositorio o descarga el proyecto.
2. Abre una terminal en la carpeta del proyecto.
3. Ejecuta:

```bash
npm install
```

4. Inicia el servidor:

```bash
npm start
```

5. El servidor se ejecutará por defecto en:

```
http://localhost:3000
```

## 🧩 Endpoints

- `GET /estudiantes` - Obtener todos los estudiantes
- `GET /estudiantes/:id` - Obtener un estudiante por ID
- `POST /estudiantes` - Crear un nuevo estudiante
- `PUT /estudiantes/:id` - Actualizar un estudiante existente
- `DELETE /estudiantes/:id` - Eliminar un estudiante

## 📝 Ejemplo de petición

```bash
curl -X POST http://localhost:3000/estudiantes \
    -H "Content-Type: application/json" \
    -d '{"nombre":"Ana","edad":21,"curso":"Matemáticas"}'
```

## 📁 Estructura del proyecto

- `index.js` - Punto de entrada de la aplicación
- `routes/` - Rutas de la API
- `controllers/` - Lógica de controladores
- `models/` - Definición de datos o modelos
- `package.json` - Dependencias y scripts

## 🤝 Contribuir

Si quieres colaborar, abre un issue o envía un pull request con tus mejoras.

## 📄 Licencia

Este proyecto está bajo la licencia MIT.