# Validación de métricas HTTP en OpenObserve

**Fecha:** 3 de diciembre de 2026  
**Ventana consultada:** últimos 15 minutos  
**Métrica:** `http_server_request_duration_count` (`sum(rate)`, solicitudes por segundo)

## Etiquetas confirmadas

| Atributo | Valor observado |
|---|---|
| `service_name` | `finance-backend` |
| `http_response_status_code` | `200` |
| `http_route` | `/health`, `/`, `/api/v1/auth/login`, `/api/v1/dashboard/summary`, `/api/v1/transactions`, `/api/v1/transactions/` |

En la consulta de rutas, `/health` mostró aproximadamente **0.385 solicitudes/s promedio** y **0.378 solicitudes/s en el punto más reciente** (actualización de OpenObserve a las 16:37, hora de Ciudad de México). Las otras cinco rutas aparecieron como series, con **0.000 solicitudes/s recientes** en esa ventana. Esto confirma que las etiquetas de ruta están presentes, pero no que esas cinco rutas tuvieran tráfico en ese instante.

La consulta de `http_response_status_code` mostró el valor `200`; la consulta de `service_name` mostró `finance-backend`. La métrica confirma conteo de solicitudes completadas. La familia `http_server_request_duration` está presente en Metrics para analizar duración e histograma.

## Estado de cierre

Esta verificación cierra la comprobación de etiquetas de las métricas HTTP. RF-04 continúa **parcial** hasta adjuntar una captura de logs de aplicación (`http_request` / `http_exception`) y abrir una traza de una consulta de datos para mostrar el span `sqlite.query`. El criterio de temperatura física también permanece no disponible en EC2.
