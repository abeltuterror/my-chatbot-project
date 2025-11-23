# 🤖 Sistema de Triggers y Flujos Automatizados

Un sistema modular y escalable de automatización tipo **ManyChat** 100% en Node.js. Detecta palabras clave en mensajes y ejecuta flujos automatizados.

## 📋 Estructura de Carpetas

```
backend/
├── flows/
│   ├── triggers/
│   │   └── triggers.config.js       ← Configuración de triggers
│   ├── flowEngine.js                ← Motor de ejecución
│   ├── welcomeFlow.js               ← Flujo de bienvenida
│   ├── appointmentFlow.js           ← Flujo de citas
│   ├── pricingFlow.js               ← Flujo de precios
│   ├── supportFlow.js               ← Flujo de soporte
│   ├── infoFlow.js                  ← Flujo de información
│   └── goodbyeFlow.js               ← Flujo de despedida
├── services/
│   └── triggerDetector.js           ← Servicio de detección
├── controllers/
│   └── messageController.js         ← (Ya existente, ahora usa triggers)
└── TEST_TRIGGERS.js                 ← Archivo de pruebas

```

## 🚀 Cómo Funciona

```
Usuario envía mensaje
        ↓
Detectar trigger con palabras clave
        ↓
¿Trigger encontrado?
    ├─ SÍ → Ejecutar flujo automático
    └─ NO → Respuesta fallback
        ↓
Enviar respuesta a usuario
```

## 📝 Ejemplo de Uso

### Usuario escribe: "Hola"
```
1. Detector encuentra trigger: "welcome"
2. Ejecuta: welcomeFlow()
3. Respuesta:
   "¡Hola! 👋 Bienvenido a nuestro servicio. ¿En qué puedo ayudarte?"
   Con opciones de botones
```

### Usuario escribe: "Quiero agendar una cita"
```
1. Detector encuentra trigger: "appointment"
2. Ejecuta: appointmentFlow()
3. Respuesta:
   "📅 Perfecto, voy a ayudarte a agendar una cita. ¿Cuál fecha prefieres?"
   Con opciones de fechas disponibles
```

## 🔧 Configuración de Triggers

Archivo: `backend/flows/triggers/triggers.config.js`

```javascript
const triggersConfig = {
  welcome: {
    id: "welcome",
    name: "Flujo de Bienvenida",
    keywords: ["hola", "hi", "buenos días", "buenas noches"],
    matchType: "partial",    // "partial", "exact", "startsWith"
    priority: 1,             // Orden de ejecución
    handler: "welcomeFlow",   // Función a ejecutar
  },
  // Más triggers...
};
```

### Tipos de Coincidencia

| Tipo | Ejemplo | Resultado |
|------|---------|-----------|
| `partial` | Palabra: "cita" Mensaje: "Quiero agendar una cita" | ✅ Coincide |
| `exact` | Palabra: "cita" Mensaje: "cita" | ✅ Coincide |
| `startsWith` | Palabra: "cita" Mensaje: "cita para mañana" | ✅ Coincide |

## 📚 Crear un Nuevo Trigger

### Paso 1: Agregar configuración

Edita `backend/flows/triggers/triggers.config.js`:

```javascript
const triggersConfig = {
  // ... otros triggers ...

  myNewtrigger: {
    id: "my_new_trigger",
    name: "Mi Nuevo Flujo",
    keywords: ["palabra1", "palabra2"],
    matchType: "partial",
    priority: 7,
    handler: "myNewFlow",
  }
};
```

### Paso 2: Crear el flujo

Crea `backend/flows/myNewFlow.js`:

```javascript
async function myNewFlow(userId, companyId, message) {
  console.log(`🎯 Ejecutando: Mi Nuevo Flujo`);

  return {
    message: "Tu mensaje de respuesta aquí",
    type: "buttons",  // "text" o "buttons"
    options: [
      { text: "Opción 1", value: "opt1" },
      { text: "Opción 2", value: "opt2" },
    ]
  };
}

module.exports = { myNewFlow };
```

### Paso 3: Registrar el flujo

Edita `backend/flows/flowEngine.js`:

```javascript
const { myNewFlow } = require('./myNewFlow');

const flowHandlers = {
  welcomeFlow,
  appointmentFlow,
  // ... otros flujos ...
  myNewFlow,  // ← Agregar aquí
};
```

¡Listo! Tu nuevo trigger está activo.

## 📤 Estructura de Respuestas

### Respuesta de Texto

```javascript
return {
  message: "Hola, ¿cómo estás?",
  type: "text"
};
```

### Respuesta con Botones

```javascript
return {
  message: "¿Qué deseas hacer?",
  type: "buttons",
  options: [
    { text: "Agendar cita", value: "cita" },
    { text: "Ver precios", value: "precio" },
  ]
};
```

## 🧪 Pruebas

Ejecuta el archivo de pruebas:

```bash
node backend/TEST_TRIGGERS.js
```

Output esperado:

```
🧪 PRUEBAS DEL SISTEMA DE TRIGGERS
============================================================

📝 Probando detección de triggers:

"hola" → Flujo de Bienvenida
"Hola, ¿cómo estás?" → Flujo de Bienvenida
"quiero agendar una cita" → Flujo de Citas
"cuál es el precio" → Flujo de Precios
...
```

## 🔄 Integración con Webhook

El sistema ya está integrado en `messageController.js`. Cuando un usuario envía un mensaje a través de WhatsApp:

```
WhatsApp → Webhook → messageController → flowEngine → Trigger → Flujo → Respuesta → WhatsApp
```

## 🛡️ Manejo de Errores

### Fallback (Sin trigger detectado)

Si el usuario escribe algo que no coincide con ningún trigger:

```javascript
return {
  message: "No entendí muy bien. ¿Podrías decirme en qué puedo ayudarte?",
  type: "text",
  options: [
    { text: "📅 Agendar cita", value: "cita" },
    { text: "💰 Ver precios", value: "precio" },
    // ... más opciones
  ]
};
```

## 💡 Características Avanzadas

### 1. Prioridades de Triggers

Los triggers se evalúan por prioridad (menor número = más prioritario):

```javascript
priority: 1,  // Se evalúa primero
priority: 2,  // Se evalúa segundo
```

### 2. Coincidencias Complejas

Combina múltiples palabras clave:

```javascript
keywords: [
  "agendar cita",
  "reservar",
  "cita",
  "appointment",
  "quiero una cita"
]
```

### 3. Condiciones en Flujos

```javascript
async function appointmentFlow(userId, companyId, message) {
  const hour = new Date().getHours();

  if (hour < 9 || hour > 18) {
    return {
      message: "❌ Estamos cerrados. Abierto de 9am a 6pm",
      type: "text"
    };
  }

  return {
    message: "✅ ¿Qué fecha prefieres?",
    type: "buttons",
    // ...
  };
}
```

## 📊 Logs y Debug

El sistema incluye logs detallados:

```
🔍 Datos recibidos:
  Mode: subscribe
  Token recibido: mi_token_seguro_2024_xyz123abc
  Token esperado: mi_token_seguro_2024_xyz123abc
  Challenge: 1668220918
✅ Webhook verificado correctamente

============================================================
📨 Procesando mensaje de user_12345
📝 Mensaje: "Hola"
============================================================

✅ Trigger detectado: Flujo de Bienvenida
🚀 Ejecutando flujo de trigger: welcomeFlow
✅ Flujo completado exitosamente
```

## 🎯 Próximos Pasos

1. ✅ Crear más triggers según necesites
2. ✅ Agregar persistencia (base de datos) para guardar estado de usuarios
3. ✅ Crear flujos con múltiples pasos (estado del usuario)
4. ✅ Agregar análisis y métricas
5. ✅ Integrar con APIs externas (Google Calendar, Stripe, etc.)

## 📞 Soporte

Para agregar un nuevo trigger o flujo, sigue los pasos de la sección "Crear un Nuevo Trigger".

---

**Creado con ❤️ | Sistema de Chatbot Automatizado**
