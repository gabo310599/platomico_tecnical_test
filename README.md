# 🧾 Pink’s KDS – Krazy Display Service

Implementación de un **KDS (Kitchen Display System)** para gestionar pedidos en tienda de forma simple y visual, priorizando un **MVP funcional** y claridad operativa.

El sistema muestra pedidos en un Kanban y permite avanzar su estado con un click (**PENDING → IN_PROGRESS → READY**). La recogida se representa visualmente mediante una columna de riders, considerando **“Listo” como el estado final del KDS**.

El proyecto está dividido en:
- `/backend` → NestJS (API REST)
- `/frontend` → Next.js 14 (UI)

El backend no utiliza base de datos; los pedidos se almacenan **en memoria** y se reinician al parar el servidor.

### Backend
cd backend  
npm install  
npm run start:dev  

Servidor: http://localhost:3001  

Crear pedidos de prueba:
curl -X POST http://localhost:3001/orders  

### Frontend
cd frontend  
npm install  
npm run dev  

App: http://localhost:3000  

Flujo recomendado:
levantar backend → crear pedidos → levantar frontend → gestionar pedidos → simular recogida con riders.

Proyecto enfocado en **criterio técnico y de negocio**, evitando complejidad innecesaria.
