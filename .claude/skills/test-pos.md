---
name: test-pos
description: Corre los tests del monorepo POS (frontend y/o backend)
---

El usuario quiere ejecutar los tests del monorepo POS ubicado en `/home/hugo/Claude/Projects/pos-monorepo/`.

Interpreta el argumento (si lo hay):
- Sin argumento o "all" → corre `npx nx run-many --target=test --projects=api,pos-farmacia --skip-nx-cache`
- "api" o "backend" → corre `npx nx test api --skip-nx-cache`
- "frontend", "angular" o "farmacia" → corre `npx nx test pos-farmacia --skip-nx-cache`
- Nombre de archivo `.spec.ts` o `.e2e-spec.ts` → corre solo ese archivo con `npx jest --config apps/api/jest.config.ts <archivo>` o `npx jest --config apps/pos-farmacia/jest.config.ts <archivo>` según corresponda

Muestra el resultado e indica cuántos tests pasaron/fallaron.
Si hay fallos, muestra el mensaje de error y sugiere la causa probable.
