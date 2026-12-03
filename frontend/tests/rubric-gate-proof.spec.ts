import { test, expect } from '@playwright/test';

test('demostración temporal: Playwright fallido debe bloquear el deploy', async () => {
  expect(false, 'Fallo intencional para validar el gate de CI/CD').toBe(true);
});
