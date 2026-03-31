---
name: nuevo-test
description: Genera tests unitarios (y opcionalmente e2e) para un componente o servicio del POS
---

El usuario quiere generar tests para un archivo del monorepo POS. El argumento es la ruta relativa o nombre del archivo (ej: "signin", "auth.service", "productos/lista").

**Antes de generar:**
1. Lee el archivo objetivo para entender su lógica.
2. Lee `feedback_testing_angular_nestjs.md` en memoria para aplicar los patrones correctos.

**Patrones obligatorios (Angular frontend):**
- `setupZoneTestEnv()` ya está configurado en `setup-jest.ts` — no lo modifiques.
- Componentes standalone: `TestBed.configureTestingModule({ imports: [MiComponente], providers: [provideRouter([], withDisabledInitialNavigation()), ...] })`
- Servicios HTTP: usar `provideHttpClient()` + `provideHttpClientTesting()` + `HttpTestingController`
- NO usar `fakeAsync/tick` con `of()` o `throwError()` — son síncronos.
- Estado reactivo: acceder con `component.miSignal()` (llamada de función, no propiedad).

**Patrones obligatorios (NestJS backend):**
- Unitarios: `@nestjs/testing` con `Test.createTestingModule`, mocks con `jest.fn()`.
- E2E: `supertest` + repositorio en memoria (sin BD real).

**Genera:**
- El archivo `*.spec.ts` en la misma carpeta que el archivo original.
- Tests que cubran: happy path, validaciones, manejo de errores, y casos límite relevantes.
- Ejecuta `npx nx test <proyecto>` al final y muestra el resultado.