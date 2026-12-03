# OpenObserve: validación y cierre de observabilidad

## Qué envía la aplicación

- **Trazas OTLP:** peticiones HTTP/Express y spans `sqlite.query` de las consultas SQLite.
- **Métricas OTLP:** `http.server.request.count` y `http.server.request.duration`, con método, ruta y código HTTP como atributos.
- **Logs JSON:** cada petición emite `event=http_request`; las excepciones emiten `event=http_exception`, método, ruta, código, tipo y mensaje. Docker escribe en `journald` para que el Collector del host los recoja.
- **Infraestructura:** el Collector del host reporta CPU, RAM, red y filesystem/disco al stream de métricas.

En `main`, `.github/workflows/ci.yml` habilita trazas y métricas al recrear el backend. Requiere las variables de repositorio `OPENOBSERVE_URL`, `OPENOBSERVE_ORG` y el secret `OPENOBSERVE_AUTHORIZATION`. El secret debe ser el valor de autorización de ingestión de OpenObserve (formato `Basic <base64>` o el base64 sin prefijo). No se escribe al `.env` ni se imprime en la salida del workflow. En los contenedores locales y en Playwright, los exporters siguen desactivados.

## Validación después del próximo deploy

1. Confirma que `Deploy to EC2` y `Send CI/CD event to OpenObserve` terminen en verde.
2. Genera tráfico en la aplicación, por ejemplo abre la pantalla de inicio de sesión, inicia sesión y visita el dashboard financiero.
3. En **Traces**, elige el stream de trazas y el rango de los últimos 15 minutos; filtra por `service.name = finance-backend`. La evidencia del 3 de diciembre muestra 167 trazas y las rutas `/health`, `/api/v1/auth/login`, `/api/v1/transactions` y `/api/v1/dashboard/summary`. Abre una traza de una ruta de datos y confirma el span `sqlite.query`.
4. En **Metrics**, busca los streams `http.server.request.count` y `http.server.request.duration` (la interfaz puede normalizar los puntos del nombre). Confirma que aumenten al generar peticiones y que incluyan ruta y status code. Esta parte aún requiere captura como evidencia.
5. En **Logs**, busca `event=http_request` y `event=http_exception` en los registros del backend. Provoca una petición a una ruta inexistente para verificar el log HTTP 404; no uses errores con datos sensibles. Esta parte aún requiere captura como evidencia.
6. Revisa el dashboard de infraestructura y confirma CPU, memoria, red y filesystem con datos recientes. La evidencia actual confirma RAM y disco, pero la medición de temperatura no está disponible en la evidencia del host.

## Alerta operativa para fallos de pipeline

Ya está creada en OpenObserve la alerta programada `pipeline_failure_alert`, sobre el stream `ci_pipeline`. Evalúa cada minuto una ventana de 10 minutos y se activa con al menos un evento que tenga `pipeline_status = 'failure'`. Actualmente no tiene destino de notificación: OpenObserve registra las evaluaciones e incidentes, pero no enviará correo ni mensaje hasta asociar un destino.

La consulta equivalente es:

```sql
SELECT COUNT(*) AS failures
FROM "ci_pipeline"
WHERE pipeline_status = 'failure'
```

Para cerrar RF-06, guarda evidencia de la alerta habilitada y su historial. Si se requiere notificación externa, configura un destino autorizado desde OpenObserve y vincúlalo a la regla. La regla todavía debe probarse con un evento fallido.

## Temperatura de la instancia

El hostmetrics Collector configurado recoge métricas estándar de CPU, memoria, red, procesos y filesystem, pero no una temperatura física. Una instancia EC2 virtual normalmente no expone un sensor térmico al sistema huésped. No se debe presentar `-273.1 °C` como una medición válida. Para cerrar literalmente ese punto, documenta **No disponible en EC2** en el panel/reporte o usa una plataforma/hardware que exponga un sensor real.

## Consulta de fallos de pipeline para el panel

```sql
SELECT histogram(_timestamp, '5 minutes') AS tiempo,
       COUNT(*) AS total_fallos
FROM "ci_pipeline"
WHERE pipeline_status = 'failure'
GROUP BY tiempo
ORDER BY tiempo
```

La ejecución negativa quedó demostrada en el run `47209591550`: Playwright falló intencionalmente, la publicación de imágenes y el deploy quedaron omitidos, y el job de notificación a OpenObserve terminó exitosamente. El resumen verificable está en `Evidencias/02_CI-CD/Gate_negativo_run_47209591550.txt`. La prueba temporal ya se retiró; confirma que el commit de restauración vuelva a verde.
