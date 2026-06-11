# Guía de Instalación y Configuración

Sigue estos sencillos pasos para instalar y ejecutar el proyecto en tu entorno local.

## Requisitos Previos

Asegúrate de tener instalados los siguientes componentes en tu sistema:
- **Node.js** (versión 22 o superior recomendada)
- **Docker** y **Docker Compose**

---

## Pasos de Instalación

### 1. Clonar e Instalar Dependencias
Instala los paquetes en la raíz y en cada uno de los subproyectos:

```bash
# Instalar dependencias en el directorio raíz (herramientas de automatización)
npm install

# Instalar dependencias del Backend (NestJS + Prisma)
cd backend
npm install

# Instalar dependencias del Frontend (React + Vite)
cd ../frontend
npm install
```

### 2. Configurar Variables de Entorno
Copia los archivos de ejemplo en sus respectivos directorios:

```bash
# En el directorio backend/
cp .env.example .env

# En el directorio frontend/
cp .env.example .env
```

---

## Ejecución del Entorno de Desarrollo

Para iniciar la base de datos (PostgreSQL), pgAdmin, el backend y el frontend de manera simultánea y automática, ejecuta el siguiente comando desde la raíz del proyecto:

```bash
# Desde la raíz del proyecto
npm run dev:start
```

*Nota para usuarios de Windows:* También puedes iniciar todo el entorno simplemente haciendo doble clic sobre el archivo ejecutable `start-dev.bat` ubicado en la raíz del proyecto.
