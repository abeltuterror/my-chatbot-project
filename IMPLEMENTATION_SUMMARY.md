# 📋 SUMARIO DE IMPLEMENTACIÓN - Sistema de Triggers

## ✅ Lo que se ha creado

### 1. **Carpetas Nuevas**
```
✅ backend/flows/triggers/          ← Sistema de triggers
✅ backend/services/                ← Servicios reutilizables
```

### 2. **Archivos de Sistema (Core)**

| Archivo | Descripción |
|---------|-------------|
| `backend/services/triggerDetector.js` | 🔍 Detecta palabras clave en mensajes |
| `backend/flows/triggers/triggers.config.js` | 📝 Configuración de todos los triggers |
| `backend/flows/flowEngine.js` | ⚙️ Motor que ejecuta flujos (MODIFICADO) |

### 3. **Flujos de Respuesta**

| Archivo | Trigger | Palabras Clave |
|---------|---------|----------------|
| `backend/flows/welcomeFlow.js` | welcome | hola, hi, buenos días |
| `backend/flows/appointmentFlow.js` | appointment | cita, agendar, reservar |
| `backend/flows/pricingFlow.js` | pricing | precio, costo, cuánto cuesta |
| `backend/flows/supportFlow.js` | support | ayuda, problema, error |
| `backend/flows/infoFlow.js` | info | información, acerca de |
| `backend/flows/goodbyeFlow.js` | goodbye | gracias, adiós, bye |

### 4. **Archivos de Documentación y Pruebas**

| Archivo | Propósito |
|---------|-----------|
| `backend/TEST_TRIGGERS.js` | 🧪 Pruebas unitarias del sistema |
| `TRIGGERS_README.md` | 📚 Guía completa de uso |
| `ARCHITECTURE_DIAGRAM.txt` | 🏗️ Diagrama de arquitectura |
| `BEST_PRACTICES.md` | 📖 Mejores prácticas |

### 5. **Ejemplos Avanzados**

| Archivo | Contenido |
|---------|-----------|
| `backend/flows/EXAMPLES_ADVANCED_FLOWS.js` | 🎓 5 ejemplos de flujos complejos |

---

## 🎯 Cómo Usar

### Inicio Rápido

```bash
# 1. Instala dependencias (si no las tienes)
npm install

# 2. Asegúrate de tener .env correcto
cat .env

# 3. Inicia el servidor
npm start

# 4. El webhook ya está listo en /webhook
```

### Probar Triggers

```bash
# Ejecuta las pruebas
node backend/TEST_TRIGGERS.js

# Verás cada trigger siendo detectado:
# "hola" → Flujo de Bienvenida ✅
# "cita" → Flujo de Citas ✅
# etc.
```

### Agregar Nuevo Trigger

**Paso 1:** Edita `backend/flows/triggers/triggers.config.js`
```javascript
myNewTrigger: {
  id: "my_new_trigger",
  keywords: ["palabra1", "palabra2"],
  matchType: "partial",
  priority: 7,
  handler: "myNewFlow"
}
```

**Paso 2:** Crea `backend/flows/myNewFlow.js`
```javascript
async function myNewFlow(userId, companyId, message) {
  return {
    message: "Tu respuesta",
    type: "text"
  };
}
module.exports = { myNewFlow };
```

**Paso 3:** Registra en `backend/flows/flowEngine.js`
```javascript
const { myNewFlow } = require('./myNewFlow');

const flowHandlers = {
  // ... otros flujos
  myNewFlow
};
```

¡Listo! 🚀

---

## 📊 Estructura de Respuesta

```javascript
{
  message: "Texto a mostrar",           // REQUERIDO
  type: "text" || "buttons",            // REQUERIDO
  options: [                             // OPCIONAL (si type="buttons")
    { text: "Botón 1", value: "val1" },
    { text: "Botón 2", value: "val2" }
  ]
}
```

---

## 🔄 Flujo Completo

```
Usuario escribe "Hola"
    ↓
Webhook recibe en /webhook (POST)
    ↓
messageController.handleMessage()
    ↓
flowEngine.processFlow()
    ↓
triggerDetector.detectTrigger()
    ↓
Encuentra trigger "welcome"
    ↓
Ejecuta welcomeFlow()
    ↓
Retorna respuesta formateada
    ↓
Envía a WhatsApp API
    ↓
Usuario recibe mensaje
```

---

## 📝 Triggers Disponibles

### 1. **Welcome** (Bienvenida)
```
Keywords: hola, hi, buenos días, buenas noches, hey
Respuesta: Bienvenida + menú principal
```

### 2. **Appointment** (Agendar Cita)
```
Keywords: cita, agendar, reservar, quiero una cita
Respuesta: Seleccionar fecha
```

### 3. **Pricing** (Precios)
```
Keywords: precio, costo, cuánto cuesta, valor
Respuesta: Planes y precios disponibles
```

### 4. **Support** (Soporte)
```
Keywords: ayuda, problema, error, soporte
Respuesta: Categorías de soporte
```

### 5. **Info** (Información)
```
Keywords: información, acerca de, quién eres
Respuesta: Descripción del servicio
```

### 6. **Goodbye** (Despedida)
```
Keywords: gracias, adiós, bye, chao
Respuesta: Mensaje de despedida
```

---

## 🛠️ Customización

### Cambiar Palabras Clave

```javascript
// En triggers.config.js
welcome: {
  keywords: [
    "hola",
    "hallo",          // Agregar
    "buenos días",
    "saludos"         // Agregar
  ]
}
```

### Cambiar Prioridad

```javascript
// En triggers.config.js
support: {
  priority: 1  // Se evalúa primero (emergencias)
}
```

### Cambiar Tipo de Coincidencia

```javascript
// En triggers.config.js
appointment: {
  matchType: "exact"  // Cambiar a "exact"
}
```

---

## 🐛 Debugging

### Ver logs detallados

```javascript
// Los logs automáticos muestran:
🔍 Datos recibidos:
  Mode: subscribe
  Token recibido: ...
  Token esperado: ...
✅ Webhook verificado

============================================================
📨 Procesando mensaje de user_12345
📝 Mensaje: "Hola"
============================================================

✅ Trigger detectado: Flujo de Bienvenida
🚀 Ejecutando flujo de trigger: welcomeFlow
✅ Flujo completado exitosamente
```

### Agregar logs personalizados

```javascript
async function myNewFlow(userId, companyId, message) {
  console.log(`🎯 Ejecutando: Mi Flujo`);
  console.log(`📝 Usuario: ${userId}, Mensaje: "${message}"`);

  // Tu código...

  console.log(`✅ Completado`);
}
```

---

## 📚 Documentación Disponible

1. **TRIGGERS_README.md** - Guía completa y detallada
2. **ARCHITECTURE_DIAGRAM.txt** - Diagramas visuales
3. **BEST_PRACTICES.md** - 15 prácticas recomendadas
4. **EXAMPLES_ADVANCED_FLOWS.js** - 5 ejemplos complejos
5. **TEST_TRIGGERS.js** - Pruebas ejecutables

---

## ✨ Características

✅ Sistema modular y escalable
✅ Fácil de agregar nuevos triggers
✅ Palabras clave configurables
✅ Prioridades inteligentes
✅ Detección con 3 tipos de coincidencia
✅ Flujos con múltiples pasos
✅ Manejo de errores y fallback
✅ Logs automáticos detallados
✅ Compatible con WhatsApp API
✅ Documentación completa

---

## 🚀 Próximos Pasos

- [ ] Ejecutar pruebas: `node backend/TEST_TRIGGERS.js`
- [ ] Revisar documentación: `TRIGGERS_README.md`
- [ ] Agregar tu primer trigger personalizado
- [ ] Conectar a base de datos para persistencia
- [ ] Agregar análisis y métricas
- [ ] Implementar flujos con IA/NLP

---

## 📞 Soporte

Cualquier duda, consulta:
1. **TRIGGERS_README.md** - Respuestas a preguntas comunes
2. **BEST_PRACTICES.md** - Guía de mejores prácticas
3. **ARCHITECTURE_DIAGRAM.txt** - Entender la estructura

---

**¡Tu chatbot automatizado está listo! 🎉**

Puedes usar este sistema como mini-ManyChat completamente funcional.

**Créditos:** Sistema creado con Node.js, Express y WhatsApp Cloud API
