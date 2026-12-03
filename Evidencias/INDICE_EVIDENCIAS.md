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

- Requerimientos funcionales: RF-01, RF-02, RF-03 y RF-05 cumplen con evidencia; RF-04 y RF-06 quedan parciales. Se añadió configuración local para exportar trazas/métricas OTLP en el deploy y logs estructurados de excepciones, pendiente de commit, ejecución y validación visual en OpenObserve. La regla de alerta ya existe, pero aún no tiene un destino de notificación ni evidencia de una evaluación disparada.
- Criterios de aceptación: el criterio 2 cumple en los workflows #43 y #44. Ya hay evidencia de trazas HTTP en OpenObserve. Para cerrar los criterios 1 y 3 falta la ejecución de prueba fallida con deploy omitido y evento `failure`, más una lectura térmica válida. También queda documentar spans de consultas SQLite, métricas HTTP y logs de aplicación para completar RF-04.
- El deploy del run #44 activó la configuración OTLP y terminó exitosamente. La captura de trazas es posterior a ese deploy; aún debe completarse la validación de las otras señales de aplicación.
- El workflow #44 publicó y desplegó la configuración OTLP y el evento final se reportó exitosamente a OpenObserve.
- Se omitieron del PDF las claves de ingestión de OpenObserve, contraseñas y llaves privadas. El reporte indica el nombre del secret donde se guarda la autorización, sin revelar su valor.
- La portada está fechada en diciembre de 2026. La captura más reciente del dashboard es del 3 de diciembre de 2026.
