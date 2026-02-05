# EcoChallenge – Plataforma Gamificada de Retos Ecológicos

EcoChallenge es una aplicación web educativa diseñada para fomentar la conciencia ambiental en estudiantes mediante el uso de **gamificación**. La plataforma permite a los usuarios participar en retos ecológicos, ganar puntos, subir de nivel y competir en rankings, promoviendo hábitos sostenibles de forma interactiva y motivadora.

El sistema cuenta con supervisión administrativa para garantizar la validez de los retos y evidencias, asegurando un aprendizaje significativo y transparente.

---

## Tecnologías Aplicadas

El proyecto fue desarrollado con una arquitectura moderna cliente–servidor:

### Frontend
- React
- Vite
- TypeScript
- Tailwind CSS
- Axios
- Context API

### Backend
- Node.js
- Express
- MongoDB
- Mongoose
- JSON Web Tokens (JWT)
- Multer (subida de archivos)

---

## Estructura del Proyecto

- `index.html`: Punto de entrada de la aplicación.
- `src/main.tsx`: Renderizado principal de React.
- `src/App.tsx`: Estructura general de la aplicación.
- `src/context/`: Manejo de estado global (autenticación y usuario).
- `src/backend/server.js`: Servidor Express y API REST.
- `src/models/`: Modelos de base de datos.
- `src/routes/`: Rutas del backend.
- `src/styles/`: Estilos con Tailwind CSS.

---

## Funcionalidades Principales

- Registro e inicio de sesión de usuarios.
- Participación en retos ecológicos.
- Sistema de puntos y niveles automáticos.
- Ranking global de usuarios.
- Logros e insignias desbloqueables.
- Misiones compuestas por múltiples retos.
- Subida de evidencias por parte de los usuarios.
- Panel de supervisor para aprobar retos y evidencias.
- Perfil de usuario con estadísticas y progreso.

---

## Roles del Sistema

- **Usuario no registrado:** Visualiza información general.
- **Estudiante / Docente:**  
  - Participa en retos  
  - Propone nuevos retos (pendientes de aprobación)
- **Supervisor:**  
  - Rol administrativo  
  - Aprueba o rechaza retos y evidencias  
  - Gestiona misiones y control del sistema

---

## Instalación y Ejecución

Sigue estos pasos para ejecutar el proyecto en un entorno local:

1. **Instalar dependencias**
   ```bash
   npm install

## INICIALIZAR EL SERVIDOR BACKEND
cd src/backend
node server.js

## INICIALIZAR FRONTEND
npm run dev

## Objetivo del Proyecto
Promover la educación ambiental mediante el uso de tecnologías web modernas y gamificación, incentivando la participación activa de los estudiantes y el desarrollo de hábitos sostenibles.

# Primeros pasos con Create React App

Este proyecto fue creado utilizando [Create React App](https://github.com/facebook/create-react-app).

## Scripts disponibles

En el directorio del proyecto, puedes ejecutar:

### `npm start`

Ejecuta la aplicación en modo desarrollo.  
Abre [http://localhost:3000](http://localhost:3000) para verla en tu navegador.

La página se recargará automáticamente cuando realices cambios.  
También podrás ver errores de lint en la consola.

---

### `npm test`

Inicia el ejecutor de pruebas en modo interactivo (watch mode).  
Consulta la sección sobre [ejecución de pruebas](https://facebook.github.io/create-react-app/docs/running-tests) para más información.

---

### `npm run build`

Construye la aplicación para producción en la carpeta `build`.  
React se empaqueta en modo producción y el build se optimiza para obtener el mejor rendimiento.

El build es minificado y los nombres de los archivos incluyen hashes.  
¡Tu aplicación estará lista para ser desplegada!

Consulta la sección sobre [despliegue](https://facebook.github.io/create-react-app/docs/deployment) para más información.

---

### `npm run eject`

⚠️ **Nota: esta es una operación irreversible. Una vez que ejecutes `eject`, no podrás volver atrás.**

Si no estás satisfecho con las configuraciones del build, puedes ejecutar `eject` en cualquier momento.  
Este comando copiará todas las configuraciones y dependencias (webpack, Babel, ESLint, etc.) dentro del proyecto, dándote control total.

No es obligatorio usar `eject`.  
El conjunto de funcionalidades predeterminadas es adecuado para proyectos pequeños y medianos.


### División de código (Code Splitting)

Esta sección se ha movido aquí:  
https://facebook.github.io/create-react-app/docs/code-splitting

### Análisis del tamaño del bundle

Esta sección se ha movido aquí:  
https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size

### Crear una Progressive Web App (PWA)

Esta sección se ha movido aquí:  
https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app

### Configuración avanzada

Esta sección se ha movido aquí:  
https://facebook.github.io/create-react-app/docs/advanced-configuration

### Despliegue

Esta sección se ha movido aquí:  
https://facebook.github.io/create-react-app/docs/deployment

### `npm run build` falla al minificar

Esta sección se ha movido aquí:  
https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify
