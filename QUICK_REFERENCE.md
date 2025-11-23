# ⚡ REFERENCIA RÁPIDA - Sistema de Triggers

## 🎯 En 60 Segundos

### Agregar un Trigger

```javascript
// 1. Edita: backend/flows/triggers/triggers.config.js
myTrigger: {
  id: "my_trigger",
  keywords: ["palabra1", "palabra2"],
  matchType: "partial",  // partial, exact, startsWith
  priority: 7,
  handler: "myFlow"
}

// 2. Crea: backend/flows/myFlow.js
async function myFlow(userId, companyId, message) {
  return {
    message: "Respuesta del bot",
    type: "buttons",
    options: [
      { text: "Botón 1", value: "opt1" }
    ]
  };
}
module.exports = { myFlow };

// 3. Registra en: backend/flows/flowEngine.js
const { myFlow } = require('./myFlow');
const flowHandlers = { myFlow };
```

---

## 📋 Archivos Principales

```
backend/
├── flows/triggers/triggers.config.js    ← CONFIGURAR TRIGGERS
├── flows/flowEngine.js                  ← MOTOR (YA MODIFICADO)
├── flows/{nombre}Flow.js                ← CREAR FLUJOS
├── services/triggerDetector.js          ← DETECTOR (YA HECHO)
└── TEST_TRIGGERS.js                     ← PROBAR
```

---

## 🚀 Comandos Útiles

```bash
# Ver si funciona
node backend/TEST_TRIGGERS.js

# Iniciar servidor
npm start

# Ver logs en tiempo real
npm start | grep -i trigger
```

---

## 💾 Estructura de Respuesta

```javascript
// Texto simple
{ message: "Hola", type: "text" }

// Con botones
{
  message: "¿Qué haces?",
  type: "buttons",
  options: [
    { text: "👍 Bien", value: "good" },
    { text: "😢 Mal", value: "bad" }
  ]
}
```

---

## 🔍 Tipos de Coincidencia

```javascript
matchType: "partial"    // "hola" coincide en "Hola qué tal"
matchType: "exact"      // "hola" coincide solo en "hola"
matchType: "startsWith" // "hola" coincide en "hola qué tal"
```

---

## 📝 Palabras Clave de Ejemplo

```javascript
// Bienvenida
keywords: ["hola", "hi", "buenos días", "hey"]

// Citas
keywords: ["cita", "agendar", "reservar", "appointment"]

// Precios
keywords: ["precio", "costo", "cuánto cuesta"]

// Soporte
keywords: ["ayuda", "problema", "error", "support"]
```

---

## 🎯 Prioridades Recomendadas

```javascript
goodbye:      priority: 1   // Despedida (primero)
welcome:      priority: 2   // Bienvenida
support:      priority: 3   // Problemas críticos
appointment:  priority: 4   // Citas
pricing:      priority: 5   // Información
info:         priority: 6   // Información general (último)
```

---

## 🆚 Triggers vs Flujos JSON

| Aspecto | Triggers | JSON |
|---------|----------|------|
| Velocidad | ⚡ Rápido | Lento |
| Flexibilidad | 🔧 Alta | Limitada |
| Complejidad | 📊 Media | Baja |
| Mantenimiento | 📝 Fácil | Difícil |

**El sistema intenta Triggers primero, luego JSON como fallback.**

---

## 🧪 Probar Trigger

```javascript
// En TEST_TRIGGERS.js o directamente:
const { detectTrigger } = require('./backend/services/triggerDetector');

const trigger = detectTrigger("Hola, ¿cómo estás?");
console.log(trigger.name); // "Flujo de Bienvenida"
```

---

## 📊 Respuestas Típicas

### Bienvenida
```javascript
{
  message: "¡Hola! 👋 ¿En qué puedo ayudarte?",
  type: "buttons",
  options: [
    { text: "📅 Cita", value: "cita" },
    { text: "💰 Precio", value: "precio" }
  ]
}
```

### Confirmación
```javascript
{
  message: "✅ Perfecto. ¿Algo más?",
  type: "buttons",
  options: [
    { text: "Sí", value: "yes" },
    { text: "No", value: "no" }
  ]
}
```

### Error/Fallback
```javascript
{
  message: "❌ No entendí. Por favor intenta de nuevo.",
  type: "text"
}
```

---

## 🔐 Validar Entrada

```javascript
async function myFlow(userId, companyId, message) {
  // Siempre validar
  if (!message || message.trim() === '') {
    return { message: "Mensaje vacío", type: "text" };
  }

  // Normalizar
  message = message.toLowerCase().trim();

  // Procesar...
}
```

---

## 🐛 Debug

```javascript
// Ver qué trigger se detecta
console.log("🔍 Detectando trigger...");
const trigger = detectTrigger(message);
console.log(`✅ Encontrado: ${trigger?.name || "NINGUNO"}`);

// Ver respuesta generada
console.log("📤 Respuesta:", JSON.stringify(response, null, 2));
```

---

## 📞 Checklist Nuevo Trigger

- [ ] Palabras clave definidas
- [ ] Prioridad asignada
- [ ] Flujo creado con try-catch
- [ ] Registrado en flowHandlers
- [ ] Pruebas ejecutadas
- [ ] Logs agregados

---

## 🚀 Escalabilidad

```javascript
// Para 100+ triggers
// 1. Usar categorías
triggers: {
  support: { /* ... */ },
  sales: { /* ... */ },
  technical: { /* ... */ }
}

// 2. Usar BD
// 3. Implementar caché
// 4. Usar NLP/AI para mejor detección
```

---

## 📚 Documentación

```
TRIGGERS_README.md          ← Guía completa
BEST_PRACTICES.md           ← 15 prácticas recomendadas
ARCHITECTURE_DIAGRAM.txt    ← Diagramas visuales
EXAMPLES_ADVANCED_FLOWS.js  ← 5 ejemplos complejos
IMPLEMENTATION_SUMMARY.md   ← Este sumario
```

---

## ⏱️ Tiempo de Implementación

```
Agregar trigger simple:     5 minutos
Agregar trigger con flujo:  15 minutos
Agregar trigger con BD:     30 minutos
Agregar trigger con IA:     60+ minutos
```

---

**¡Referencia rápida lista para consultar en cualquier momento! ⚡**
