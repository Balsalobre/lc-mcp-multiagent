# 🏨 LangChain MCP Multi-Agent System

<div align="center">

![LangChain](https://img.shields.io/badge/LangChain-1C3C3C?style=for-the-badge&logo=langchain&logoColor=white)
![LangGraph](https://img.shields.io/badge/LangGraph-FF6B6B?style=for-the-badge&logo=graphql&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Bun](https://img.shields.io/badge/Bun-000000?style=for-the-badge&logo=bun&logoColor=white)

**Sistema de agentes múltiples para búsqueda y reserva de propiedades en Airbnb**

[Arquitectura](#-arquitectura) •
[Instalación](#-instalación) •
[Uso](#-uso) •
[Configuración](#️-configuración)

</div>

---

## ✨ Características

- 🤖 **Multi-agente**: Orquestador + agentes especializados
- 🔌 **MCP Protocol**: Integración con servidores MCP externos
- 🧠 **Memoria persistente**: Checkpointer para mantener contexto
- 🎨 **LangGraph Studio**: UI visual para debugging y testing
- ⚡ **Bun runtime**: Ejecución rápida con TypeScript nativo

---

## 🏗️ Arquitectura

```
┌─────────────────────────────────────────────────────────────┐
│                    🎯 Orchestrator Agent                     │
│              (Coordinador de reservas de viajes)            │
│                                                              │
│   • Coordina el flujo de trabajo                            │
│   • Verifica disponibilidad en calendario                   │
│   • Delega búsquedas al sub-agente                          │
│   • Memoria persistente con MemorySaver                     │
└──────────────────────────┬──────────────────────────────────┘
                           │
                           ▼
┌─────────────────────────────────────────────────────────────┐
│                  🏠 Airbnb Search Agent                      │
│                (Especialista en búsqueda)                   │
│                                                              │
│   • Busca propiedades por ubicación                         │
│   • Filtra por fechas y número de huéspedes                 │
│   • Devuelve detalles completos de las propiedades          │
└──────────────────────────┬──────────────────────────────────┘
                           │
                           ▼
┌─────────────────────────────────────────────────────────────┐
│                     🔧 MCP Server                            │
│              (@openbnb/mcp-server-airbnb)                   │
│                                                              │
│   Tools disponibles:                                        │
│   • airbnb_search - Buscar propiedades                      │
│   • airbnb_listing_details - Detalles de listado            │
└─────────────────────────────────────────────────────────────┘
```

---

## 📁 Estructura del Proyecto

```
lc-mcp-multiagent/
├── 📄 langgraph.json        # Configuración de LangGraph
├── 📄 package.json          # Dependencias y scripts
├── 📄 .env                  # Variables de entorno
└── 📁 src/
    ├── 📄 orchestrator.ts   # Agente orquestador principal
    └── 📁 utils/
        ├── 📄 agent.ts      # Sub-agente de búsqueda Airbnb
        └── 📄 mcp.ts        # Cliente MCP y configuración
```

---

## 🛠️ Stack Tecnológico

|                                    Tecnología                                    | Descripción                       |
| :------------------------------------------------------------------------------: | --------------------------------- |
|  ![LangChain](https://img.shields.io/badge/-LangChain-1C3C3C?style=flat-square)  | Framework de agentes y tools      |
|  ![LangGraph](https://img.shields.io/badge/-LangGraph-FF6B6B?style=flat-square)  | Orquestación de flujos de agentes |
|   ![MCP](https://img.shields.io/badge/-MCP_Adapters-4A90A4?style=flat-square)    | Integración con servidores MCP    |
| ![OpenRouter](https://img.shields.io/badge/-OpenRouter-6366F1?style=flat-square) | API de modelos LLM                |
|        ![Zod](https://img.shields.io/badge/-Zod-3E67B1?style=flat-square)        | Validación de esquemas            |
|        ![Bun](https://img.shields.io/badge/-Bun-000000?style=flat-square)        | Runtime JavaScript ultrarrápido   |

---

## 📦 Instalación

### Prerrequisitos

- [Bun](https://bun.sh/) v1.0+
- Cuenta en [OpenRouter](https://openrouter.ai/) para API key

### Pasos

```bash
# 1. Clonar el repositorio
git clone https://github.com/tu-usuario/lc-mcp-multiagent.git
cd lc-mcp-multiagent

# 2. Instalar dependencias
bun install

# 3. Configurar variables de entorno
cp .env.example .env
# Edita .env y añade tu OPENROUTER_API_KEY
```

---

## ⚙️ Configuración

### Variables de Entorno

Crea un archivo `.env` en la raíz del proyecto:

```env
# API Key de OpenRouter (requerida)
OPENROUTER_API_KEY=sk-or-v1-xxxxxxxxxxxxxxxx
```

### Configuración de LangGraph

El archivo `langgraph.json` define los grafos disponibles:

```json
{
  "dependencies": ["."],
  "graphs": {
    "mucp": "./src/orchestrator.ts:default"
  },
  "env": "./.env"
}
```

---

## 🚀 Uso

### Iniciar con LangGraph Studio (Recomendado)

```bash
bun run start:cli
```

Esto iniciará:

- 🌐 **API Server**: `http://localhost:2024`
- 🎨 **Studio UI**: `https://smith.langchain.com/studio?baseUrl=http://localhost:2024`

> **💡 Tip**: LangGraph Studio te permite visualizar el flujo de agentes, debugging en tiempo real y probar conversaciones.

### Scripts Disponibles

| Script        | Comando             | Descripción                                        |
| ------------- | ------------------- | -------------------------------------------------- |
| **start:cli** | `bun run start:cli` | Inicia el servidor de desarrollo con LangGraph CLI |

---

## 🤖 Modelos LLM

El proyecto usa **OpenRouter** como proveedor de LLMs:

| Parámetro       | Valor                                 |
| --------------- | ------------------------------------- |
| **Modelo**      | `arcee-ai/trinity-large-preview:free` |
| **Temperature** | `0.2` (comportamiento determinista)   |
| **Provider**    | OpenRouter                            |

> **📝 Nota**: Puedes cambiar el modelo en `src/orchestrator.ts` y `src/utils/agent.ts`

---

## 📋 Parámetros de Búsqueda

El agente de búsqueda de Airbnb acepta los siguientes parámetros:

| Parámetro  |   Tipo   | Requerido | Descripción                    |
| :--------: | :------: | :-------: | ------------------------------ |
| `location` | `string` |    ✅     | Ciudad o ubicación de búsqueda |
| `checkin`  | `string` |    ✅     | Fecha de entrada (DD-MM-YYYY)  |
| `checkout` | `string` |    ✅     | Fecha de salida (DD-MM-YYYY)   |
|  `adults`  | `number` |    ❌     | Número de adultos (default: 1) |

### Ejemplo de uso

```typescript
// El orquestador llamará automáticamente al sub-agente con:
{
  location: "Barcelona, España",
  checkin: "15-03-2024",
  checkout: "20-03-2024",
  adults: 2
}
```

---

## 🧪 Desarrollo

### Estructura de Agentes

```typescript
// Orchestrator - Coordina el flujo
const orchestratorAgent = createAgent({
  model,
  systemPrompt: ORCHESTRATOR_PROMPT,
  tools: [callSubAgent],
  checkpointer: new MemorySaver(), // Memoria persistente
})

// Sub-agente - Búsqueda especializada
const subAgent = createAgent({
  model,
  systemPrompt: AIRBNB_AGENT_PROMPT,
  tools: airbnbTools, // Tools de MCP
})
```

---

## 🚧 Roadmap

- [x] ~~Implementar orquestador principal~~
- [x] ~~Integrar MCP server de Airbnb~~
- [x] ~~Configurar LangGraph CLI~~
- [x] ~~Añadir memoria persistente (checkpointer)~~
- [ ] Añadir agente de disponibilidad de calendario
- [ ] Implementar flujo completo de reserva
- [ ] Añadir más filtros de búsqueda (precio, amenities)
- [ ] Tests de integración
- [ ] Deployment en producción

---

## 📚 Recursos

- [📖 LangChain Documentation](https://js.langchain.com/)
- [📖 LangGraph Documentation](https://langchain-ai.github.io/langgraphjs/)
- [📖 MCP Protocol](https://modelcontextprotocol.io/)
- [📖 OpenRouter API](https://openrouter.ai/docs)

---

## 📄 Licencia

MIT © 2024

---

<div align="center">

**Hecho con ❤️ usando LangChain + LangGraph + MCP**

</div>
