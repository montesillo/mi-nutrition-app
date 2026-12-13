# Contexto del Proyecto: App de Seguimiento de Cambio Físico y Nutrición

## 1. Objetivo
Aplicación para llevar el seguimiento del cambio físico de usuarios, combinando métricas corporales, nutrición y entrenamiento, con conexión directa entre paciente y nutrióloga.

## 2. Roadmap por Etapas
- **Etapa 1 (MVP - Actual):** App web para registrar y graficar a lo largo del tiempo: talla, peso, porcentaje de grasa y masa muscular.
- **Etapa 2:** Migración a móvil con React Native (Expo) + perfiles de nutrióloga y paciente para compartir datos y seguimiento.
- **Etapa 3:** Módulo de dieta, equivalencias de alimentos (macros) y platillos simples.
- **Etapa 4:** Generación de entrenamientos de gimnasio por niveles.

## 3. Stack Tecnológico
- **Frontend (MVP):** Vite + React (JavaScript) + CSS.
- **Backend:** API REST desacoplada en Node.js (para reutilizarla en React Native en la Etapa 2).

## 4. Arquitectura y Convenciones de Código
- **Estructura de carpetas (`src/`):**
  - `components/`: Componentes primarios/genéricos (UI pura, sin lógica de negocio).
  - `features/`: Composición agrupada por dominio (ej. `metrics`, `auth`).
  - `pages/`: Vistas conectadas a rutas.
  - `hooks/`: Custom Hooks que actúan como controladores/BL.
  - `services/`: Peticiones HTTP al backend en Node.js.
  - `utils/`: Funciones auxiliares.
- **Nomenclatura:** `PascalCase` para archivos `.jsx` y componentes; `camelCase` para `props` y hooks.
- **Estilo de componentes:** Declaración clásica (`function NombreComponente(props)`) con desestructuración de `props` en la primera línea del cuerpo (`const { peso, grasa } = props;`).

## 5. Estado Actual
- Proyecto inicializado con Vite + React (`mi-nutrition-app`).
- En proceso de construir los primeros componentes base y el dashboard con datos dummy.