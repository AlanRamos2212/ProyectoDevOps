# Proyecto DevOps - Finanza

Aplicación demo de finanzas personales para el proyecto de CI/CD y observabilidad.

## Requisitos

- Node.js 22+
- Docker Engine y Docker Compose para ejecutar la aplicación en contenedores

## Desarrollo local

Desde la raíz del repositorio:

```powershell
npm.cmd ci --include=optional
npm.cmd run dev
```

Frontend: <http://localhost:5173> · API: <http://localhost:3000/health>

El usuario inicial es `demo@finanzas.local` / `Demo123!`. Cambia estas credenciales antes de exponer el servidor fuera del entorno de clase.

## Estructura del proyecto

El repositorio usa npm workspaces: `frontend` y `backend` se construyen y prueban por separado, y la raíz mantiene los comandos comunes y Docker Compose.

```text
backend/src/
  config/          Configuración compartida
  controllers/     Lógica de los endpoints
  database/        Conexión y preparación de SQLite
  middleware/      Autenticación y validación de rutas
  routes/          Rutas agrupadas por funcionalidad
  validators/      Esquemas de entrada
frontend/src/
  app/             Composición principal de la aplicación
  features/        Pantallas y componentes por funcionalidad
  shared/          Cliente API y utilidades compartidas
  types/           Tipos comunes del frontend
```

Los archivos de entrada (`backend/src/index.ts`, `backend/src/app.ts` y `frontend/src/main.tsx`) permanecen en sus ubicaciones para conservar scripts, pruebas y configuración Docker.

## Docker

```powershell
docker compose up --build
```

UI: <http://localhost:8080> · API de salud: <http://localhost:3000/health>

Nginx reenvía las rutas `/api/` al backend. SQLite persiste en el volumen `finance_data`.

### OpenTelemetry y OpenObserve

El contenedor del backend precarga la auto-instrumentación de OpenTelemetry. En producción, el workflow habilita los exporters OTLP/HTTP de trazas y métricas y los envía al endpoint de OpenObserve de la organización. Se instrumentan las peticiones HTTP/Express, las consultas SQLite y métricas de conteo y duración por método, ruta y código HTTP. Los logs JSON de peticiones y excepciones salen por `journald` para que el Collector instalado en EC2 los recoja.

En despliegues, el workflow toma `OPENOBSERVE_URL` y `OPENOBSERVE_ORG` de las variables del repositorio, y `OPENOBSERVE_AUTHORIZATION` de un secreto. El endpoint base se construye como `/api/<org>` y el exporter agrega la ruta OTLP correspondiente. En local los exporters permanecen desactivados para que las pruebas no dependan de credenciales externas. Consulta [docs/openobserve-runbook.md](docs/openobserve-runbook.md) para validar y explorar las señales.

## Pruebas

```powershell
npm.cmd run test:backend
npx playwright install chromium
npm.cmd run test:e2e --workspace frontend
```

La suite objetivo tiene 570 casos Jest y 670 casos Playwright. Las pruebas E2E levantan los servicios con Docker Compose, corren con 3 workers y generan el reporte HTML en `frontend/playwright-report/`. GitHub Actions publica el reporte como artifact descargable por 30 días.

## GitHub Actions y EC2

El workflow `.github/workflows/ci.yml` ejecuta Jest y Playwright en runners hospedados. La publicación de imágenes Docker y el despliegue solo corren en pushes a `main` y dependen del éxito de ambas suites. El job `deploy` usa el runner self-hosted instalado en EC2, descarga las imágenes probadas desde Docker Hub y comprueba los endpoints `/health` y `/` después de reiniciar los contenedores. El job final informa el resultado a OpenObserve.

Configura en GitHub Actions los secrets `DOCKERHUB_USERNAME`, `DOCKERHUB_TOKEN` y `OPENOBSERVE_AUTHORIZATION`, además de las variables `OPENOBSERVE_URL` y `OPENOBSERVE_ORG`. En EC2 deben existir Docker Compose, el runner como servicio systemd, `/opt/proyectodevops-app/.env` con `JWT_SECRET` y el checkout del repositorio. La aplicación queda publicada en el puerto 8080. Mantén SSH limitado a tu IP; el despliegue se ejecuta dentro de EC2 mediante su runner.
