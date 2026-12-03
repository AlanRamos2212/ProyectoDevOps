# Validación segura del gate de despliegue

Esta prueba temporal verifica directamente el gate configurado para `main`: si Playwright falla, no se publican imágenes ni se despliega, y el job final reporta `pipeline_status=failure` a OpenObserve. Hacerla solo después de confirmar que `main` está verde; durante un commit fallido `main` quedará temporalmente rojo hasta retirar el test.

## 1. Verificar el estado inicial

```powershell
git switch main
git pull origin main
```

Confirma en Actions que el último run de `main` terminó exitosamente.

## 2. Agregar una prueba temporal que falle siempre

Crear `frontend/tests/rubric-gate-proof.spec.ts` con este contenido:

```typescript
import { test, expect } from '@playwright/test';

test('demostración temporal: Playwright fallido debe bloquear el deploy', async () => {
  expect(false, 'Fallo intencional para validar el gate de CI/CD').toBe(true);
});
```

Guardar y publicar la prueba temporal en `main`:

```powershell
git add frontend/tests/rubric-gate-proof.spec.ts
git commit -m "test: demonstrate deployment gate on Playwright failure"
git push origin main
```

## 3. Abrir el pull request y recoger evidencia

En Actions revisar el nuevo run de `main` y verificar:

- `Frontend - Playwright`: falla por la aserción intencional.
- `Build and publish Docker images` y `Deploy to EC2`: quedan omitidos.
- `Send CI/CD event to OpenObserve`: se ejecuta debido a `always()`.
- En `ci_pipeline`, localizar el evento del commit con `pipeline_status=failure`, `playwright_result=failure` y `deployment_result=skipped`.

Guardar capturas del resumen del workflow y del evento en OpenObserve. Como el test falla antes de publicar las imágenes, el job `deploy` no se ejecuta y la instancia mantiene la versión válida previamente desplegada.

## 4. Retirar la prueba temporal

Después de capturar la evidencia, quitar el test y restaurar un estado verde de `main`:

```powershell
Remove-Item frontend/tests/rubric-gate-proof.spec.ts
git add -A -- frontend/tests/rubric-gate-proof.spec.ts
git commit -m "test: remove temporary deployment gate proof"
git push origin main
```

Verificar que el pipeline vuelva a pasar y que EC2 se actualice desde el commit válido. No dejes la prueba temporal en `main`.
