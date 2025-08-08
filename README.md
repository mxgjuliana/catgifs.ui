# 🐱 CatGifs - Aplicación de Datos Curiosos de Gatos

Una aplicación React con TypeScript que muestra datos curiosos sobre gatos junto con GIFs relacionados, implementando una arquitectura simple y organizada.

## 🚀 Características

### Pestaña 1: Resultado Actual
- **GIF relacionado** a la izquierda
- **Texto completo** del dato de Cat Fact a la derecha
- Todo centrado verticalmente
- **Botón para refrescar** únicamente el GIF sin cambiar el texto original
- **Guardado automático** en historial al obtener GIFs

### Pestaña 2: Historial de Búsquedas
- Tabla con diseño moderno que muestra:
  - Fecha de búsqueda
  - Texto completo del dato
  - Tres palabras usadas como query (mostradas como chips)
  - URL del gif mostrado

## 🏗️ Arquitectura Simple

### Estructura de Carpetas
```
src/
├── componentes/          # Componentes de vista
│   ├── AplicacionGatos.tsx
│   ├── DatoActual.tsx
│   └── HistorialBusquedas.tsx
├── controladores/        # Lógica de negocio (hooks)
│   └── useGatoControlador.ts
├── servicios/           # Llamadas a API
│   └── gatoServicio.ts
├── interfaces/          # Interfaces de props
│   └── props.ts
├── tipos/              # Tipos TypeScript
│   └── index.ts
├── utilidades/         # Funciones comunes
│   ├── formateo.ts
│   └── colores.ts
├── configuracion/      # Configuración
│   └── tema.ts
└── App.tsx
```

### Principios Aplicados

1. **Separación de responsabilidades**: Cada archivo tiene una función específica
2. **Interfaces separadas**: Las props están en archivos independientes
3. **Utilidades reutilizables**: Funciones comunes en archivos de utilidades
4. **Nombres en español**: Todo nombrado de forma clara en español
5. **Código simple**: Lógica fácil de entender y mantener
6. **Patrón Controller Hook**: Lógica de negocio en hooks personalizados

## 🛠️ Tecnologías Utilizadas

- **React 19** con TypeScript
- **Material-UI** para componentes y estilos
- **Axios** para llamadas HTTP
- **Vite** como bundler

## 📡 APIs Consumidas

### 1. Obtener Fact
```bash
GET https://localhost:7147/api/Gato/fact
```

### 2. Obtener Solo GIF
```bash
GET https://localhost:7147/api/Gato/gif?query=palabras
```

### 3. Obtener Historial
```bash
GET https://localhost:7147/api/Gato/history
```

### 4. Guardar Historial
```bash
POST https://localhost:7147/api/Gato/guardarhistorial
Content-Type: application/json

{
  "DatoGato": "string",
  "UrlGif": "string", 
  "PalabrasClave": ["string"]
}
```

## 🚀 Instalación y Ejecución

1. **Instalar dependencias:**
```bash
npm install
```

2. **Ejecutar en modo desarrollo:**
```bash
npm run dev
```

3. **Construir para producción:**
```bash
npm run build
```

## 📁 Estructura de Archivos

### Componentes (`src/componentes/`)
- **AplicacionGatos.tsx**: Componente principal con pestañas
- **DatoActual.tsx**: Muestra el dato actual con GIF
- **HistorialBusquedas.tsx**: Tabla del historial

### Controladores (`src/controladores/`)
- **useGatoControlador.ts**: Hook que maneja toda la lógica de negocio y estado

### Servicios (`src/servicios/`)
- **gatoServicio.ts**: Llamadas a la API (Singleton pattern)

### Interfaces (`src/interfaces/`)
- **props.ts**: Interfaces para props de componentes

### Tipos (`src/tipos/`)
- **index.ts**: Tipos TypeScript de la aplicación

### Utilidades (`src/utilidades/`)
- **formateo.ts**: Funciones para formatear fechas y texto
- **colores.ts**: Paleta de colores centralizada

### Configuración (`src/configuracion/`)
- **tema.ts**: Configuración del tema de Material-UI

## 🎨 Características de la UI

- **Diseño responsivo** que se adapta a diferentes tamaños
- **Tema personalizado** con colores verde y azul
- **Indicadores de carga** para mejor UX
- **Manejo de errores** con alertas informativas
- **Tabla con scroll** para el historial
- **Chips** para mostrar palabras clave
- **Transiciones suaves** entre pestañas

## 📱 Funcionalidades

### Pestaña "Resultado Actual"
- Carga automática del dato inicial
- GIF y texto centrados verticalmente
- Botón para refrescar solo el GIF
- Toma las primeras 3 palabras del texto como query
- **Guardado automático en historial** al obtener GIFs

### Pestaña "Historial de Búsquedas"
- Tabla con diseño moderno y scroll
- Formateo de fechas en español
- Palabras clave mostradas como chips
- URLs truncadas para mejor legibilidad
- Carga automática al cambiar a la pestaña

## 🔧 Configuración

La aplicación está configurada para conectarse a:
- **API Base:** `https://localhost:7147/api/Gato`
- **Puerto de desarrollo:** 5173 (Vite por defecto)

## 📝 Convenciones de Nomenclatura

- **CamelCase** para variables y funciones
- **Nombres en español** para mejor legibilidad
- **Prefijos descriptivos** para componentes
- **Interfaces tipadas** para todos los datos
- **Archivos organizados** por responsabilidad
- **Patrón Singleton** para servicios

## 🔄 Flujo de Datos

1. **Carga Inicial:**
   - Obtiene dato del gato → Obtiene GIF → **Guarda en historial** → Muestra en UI

2. **Refrescar GIF:**
   - Mantiene dato del gato → Obtiene nuevo GIF → **Guarda en historial** → Muestra en UI

3. **Historial:**
   - Carga automáticamente al cambiar a la pestaña
   - Muestra todos los registros guardados

## 🧪 Próximas Mejoras

- [ ] Tests unitarios
- [ ] Modo oscuro
- [ ] Filtros en el historial
- [ ] Exportar historial
- [ ] Compartir datos
- [ ] Backend .NET con APIs públicas
- [ ] Dockerización completa
