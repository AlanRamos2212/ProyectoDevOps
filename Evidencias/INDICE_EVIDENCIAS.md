# Índice de evidencias — Proyecto DevOps

## Entregables

- `Reporte_Final_ProyectoDevOps.pdf`: reporte ejecutivo y técnico actualizado con portada institucional UTEQ, evaluación de requerimientos y criterios de aceptación, resultados, plan de cierre y figuras numeradas.
- `../docs/openobserve-runbook.md`: pasos para validar trazas, métricas y logs de la aplicación, más una consulta base para la alerta de fallos de pipeline.
- `../docs/http-events.schema.json`: contrato JSON de los logs HTTP; exige `statusCode` entero entre 100 y 599 para solicitudes y excepciones.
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
- `Gate_negativo_Playwright_deploy_omitido_2026-12-03.png`: captura del run fallido; muestra Playwright en rojo, publicación y deploy omitidos y notificación a OpenObserve exitosa.

### `03_OpenObserve`

- `Dashboard_metricas_EC2.jpg` y `Dashboard_metricas_EC2_bottom.jpg`: métricas de CPU/carga, memoria, red y disco de EC2.
- `Dashboard_infraestructura_actualizado_2026-12-03.png`: dashboard actualizado; muestra CPU, RAM (22.06%) y disco (66.10%).
- `Trazas_aplicacion_2026-12-03.png`: 167 trazas recientes de `finance-backend`, incluidas llamadas a `/health`, login, transacciones y resumen del dashboard.
- `Metricas_http_server_OpenObserve_2026-12-03.png` y `Metricas_http_server_detalle_OpenObserve_2026-12-03.png`: series de métricas HTTP server para conteo y duración.
- `Metricas_http_server_rutas_OpenObserve_2026-12-03.png`: desglose de tasa por seis rutas HTTP; `/health` registra 0.385 solicitudes/s promedio y 0.378 solicitudes/s recientes en los últimos 15 minutos.
- `Validacion_etiquetas_HTTP_2026-12-03.md`: verificación de `service_name=finance-backend`, status `200` y seis rutas HTTP. En la ventana observada solo `/health` tuvo una tasa reciente distinta de cero; las demás rutas aparecen como series sin tráfico reciente.
- `Alerta_pipeline_failure_disparada_2026-12-03.png`: captura de `pipeline_failure_alert` en estado crítico/disparado tras el fallo intencional.
- `openobserver.jpg`: evento fallido histórico, marcado como evidencia de diagnóstico; el resultado exitoso posterior se documenta con la captura del workflow #43.
- Alerta programada `pipeline_failure_alert`: creada sobre `ci_pipeline`, evalúa cada minuto y filtra fallos dentro de los últimos 10 minutos; el disparo ya se comprobó. No tiene destino externo de notificación.

### `04_EC2`

- `Deploy_EC2_succeeded.jpg`: workflow #43 exitoso, con pruebas, despliegue EC2 y notificación a OpenObserve aprobados; despliegue reportado en 4 min 13 s.
- `Deploy_EC2_reportado.txt`: salida y resumen de despliegue.
- `Recovery_run_47212415561.txt`: ejecución final verde tras retirar la prueba temporal; Jest, Playwright, publicación, deploy y OpenObserve exitosos.

## Alcance y estado de la lista de cotejo

- Requerimientos funcionales: RF-01, RF-02, RF-03, RF-05 y RF-06 cumplen con evidencia; RF-04 queda parcial. OpenObserve muestra trazas HTTP y series `http_server`; se verificaron `service_name=finance-backend`, status `200` y seis rutas. Falta capturar logs de aplicación y spans SQLite. La alerta disparó correctamente, aunque no tiene destino externo de notificación.
- Criterios de aceptación: los criterios 1 y 2 cumplen, con evidencia de los runs #47209591550 (fallo intencional) y #47212415561 (restauración verde). El run fallido demuestra Playwright en failure, publicación/deploy omitidos y notificación a OpenObserve exitosa. El run de restauración demuestra el flujo válido. El criterio 3 es parcial: hay trazas HTTP, CPU, RAM, red y disco, pero no temperatura válida. También falta documentar spans de consultas SQLite y logs de aplicación para completar RF-04.
- El run #47212415561 (commit cd28b94) pasó todas las suites, publicó imágenes, desplegó EC2 y notificó exitosamente a OpenObserve después de retirar la prueba temporal.
- La prueba temporal del gate fue retirada; el despliegue y `main` quedaron restaurados en estado exitoso.
- Se omitieron del PDF las claves de ingestión de OpenObserve, contraseñas y llaves privadas. El reporte indica el nombre del secret donde se guarda la autorización, sin revelar su valor.
- La portada está fechada en diciembre de 2026. La captura más reciente del dashboard es del 3 de diciembre de 2026.\n
