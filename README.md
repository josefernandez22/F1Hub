# F1 HUB • Backend + Front

Este proyecto ahora incluye un backend mínimo (Express) para centralizar el dominio (drivers, puntos, eventos) y exponer endpoints de simulación que el frontend puede consumir.

## Requisitos
- Node.js 18+

## Instalación
```powershell
npm install
```

## Ejecutar backend
```powershell
npm run start:backend
```
El backend inicia en http://localhost:3001

## Endpoints
- GET `/api/health` → `{ ok: true }`
- GET `/api/drivers` → listado de pilotos
- GET `/api/points` → tablas de puntos GP y Sprint
- GET `/api/events` → lista de eventos (Sprint Qatar, GP Qatar, GP Abu Dhabi)
- GET `/api/init` → puntajes iniciales de L, M, O
- GET `/api/sim/random?n=10000` → array de escenarios con ganador calculado

## Integración Frontend
- `src/api.js` detecta el backend (http://localhost:3001) y expone `F1Api` (health, getRandomSims).
- `analytics.html` intenta usar el backend; si no está disponible, hace fallback a la simulación en el cliente con `F1App`.

## Configuración opcional
- Cambiar base de API en runtime: `localStorage.setItem('apiBase','http://tu-host:puerto')`.

## Estructura
- `backend/domain.js`: clases y lógica del dominio F1 (ESM)
- `backend/server.js`: servidor Express (ESM)
- `src/api.js`: cliente JS para el backend

## Notas
- El estilo UI ahora es “glass” (glassmorphism) con navbar rojo oscuro estilo F1.
- Páginas piloto y Grand Prix se añadieron como placeholders para futura data del backend.

