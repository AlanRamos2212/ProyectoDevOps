# Índice de evidencias — Proyecto DevOps

## Entregables

- `Reporte_Final_ProyectoDevOps.pdf`: reporte ejecutivo y técnico actualizado con portada institucional UTEQ, evaluación de requerimientos y criterios de aceptación, resultados, plan de cierre y figuras numeradas.
- `../docs/openobserve-runbook.md`: pasos para validar trazas, métricas y logs de la aplicación, más una consulta base para la alerta de fallos de pipeline.
- `00_Portada/Logo_UTEQ.png`: logo utilizado en portada.

## Aplicación desplegada

- Frontend EC2: [http://3.143.147.147:8080/](http://3.143.147.147:8080/)
- Repositorio: [github.com/AlanRamos2212/ProyectoDevOps](https://github.com/AlanRamos2212/ProyectoDevOps)

## Evidencias por sección

### `01_Aplicacion`

- `login.jpg`: inicio de sesión.
- `formulario.jpg`: formulario de movimientos.
- `Dashboard .jpg` y `Dashboard 2.jpg`: resumen financiero y movimientos recientes.

### `02_CI-CD`

- `Repo.jpg`: repositorio del proyecto.
- `Secrets.jpg`: nombres de secrets de GitHub Actions; no muestra valores.
- `Playwright .jpg`: 670 pruebas aprobadas y 0 fallidas.
- `dockerhub.jpg`: listado de tokens de Docker Hub sin valores de token.
- `Gate_negativo_run_47209591550.txt`: run intencionalmente fallido en `main`; Playwright falla, publicación/despliegue quedan omitidos y el job de OpenObserve termina exitosamente.

### `03_OpenObserve`

- `Dashboard_metricas_EC2.jpg` y `Dashboard_metricas_EC2_bottom.jpg`: métricas de CPU/carga, memoria, red y disco de EC2.
- `Dashboard_infraestructura_actualizado_2026-12-03.png`: dashboard actualizado; muestra CPU, RAM (22.06%) y disco (66.10%).
- `Trazas_aplicacion_2026-12-03.png`: 167 trazas recientes de `finance-backend`, incluidas llamadas a `/health`, login, transacciones y resumen del dashboard.
- `openobserver.jpg`: evento fallido histórico, marcado como evidencia de diagnóstico; el resultado exitoso posterior se documenta con la captura del workflow #43.
- Alerta programada `pipeline_failure_alert`: creada sobre `ci_pipeline`, evalúa cada minuto y filtra fallos dentro de los últimos 10 minutos. Pendiente agregar captura y, si se requiere aviso externo, asociar un destino de notificación.

### `04_EC2`

- `Deploy_EC2_succeeded.jpg`: workflow #43 exitoso, con pruebas, despliegue EC2 y notificación a OpenObserve aprobados; despliegue reportado en 4 min 13 s.
- `Deploy_EC2_reportado.txt`: salida y resumen de despliegue.

## Alcance y estado de la lista de cotejo

- Requerimientos funcionales: RF-01, RF-02, RF-03 y RF-05 cumplen con evidencia; RF-04 y RF-06 quedan parciales. La configuración OTLP ya se desplegó y OpenObserve muestra trazas HTTP; aún falta evidencia visible de métricas HTTP, logs de aplicación y spans SQLite. La alerta existe, pero todavía falta evidencia de su historial y disparo; no tiene destino externo de notificación.
- Criterios de aceptación: los criterios 1 y 2 cumplen, con evidencia de los runs #47209591550, #43 y #44. El run fallido demuestra Playwright en failure, publicación/deploy omitidos y el reporte a OpenObserve exitoso. El run #44 demuestra el flujo válido. El criterio 3 es parcial: ya hay trazas HTTP, CPU, RAM, red y disco, pero no temperatura válida. También queda documentar spans de consultas SQLite, métricas HTTP y logs de aplicación para completar RF-04.
- El run #47206203324 (commit cbd4f01) publicó imágenes, desplegó la configuración OTLP en EC2 y envió exitosamente el evento de pipeline a OpenObserve. La captura de trazas es posterior a ese deploy.
- La prueba temporal del gate ya se retiró en el commit de restauración; la ejecución de recuperación está en curso.
- Se omitieron del PDF las claves de ingestión de OpenObserve, contraseñas y llaves privadas. El reporte indica el nombre del secret donde se guarda la autorización, sin revelar su valor.
- La portada está fechada en diciembre de 2026. La captura más reciente del dashboard es del 3 de diciembre de 2026.\n