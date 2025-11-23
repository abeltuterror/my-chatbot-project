# 📚 Mejores Prácticas - Sistema de Triggers

## 1. 🔑 Palabras Clave Efectivas

### ✅ BUENAS PRÁCTICAS

```javascript
keywords: [
  "hola",           // Simple
  "buenos días",    // Común
  "saludo",         // Variante
  "hi",             // Inglés
  "hey there"       // Casual
]
```

### ❌ EVITAR

```javascript
keywords: [
  "h",              // Muy corto, genera falsos positivos
  "h o l a",        // No se usa así normalmente
  "HOLA",           // Ya se normaliza a minúsculas
]
```

---

## 2. 🎯 Prioridades Inteligentes

```javascript
// ✅ Buen orden
triggersConfig = {
  goodbye: { priority: 1 },   // Despedida primero
  welcome: { priority: 2 },   // Bienvenida
  support: { priority: 3 },   // Problemas críticos
  appointment: { priority: 4 }, // Citas
  pricing: { priority: 5 },   // Información general
  info: { priority: 6 }       // Info general
}

// ❌ Mal orden
// appointment antes de support → pierde urgencia
```

---

## 3. 📝 Estructura de Respuestas

### Texto Simple
```javascript
return {
  message: "Tu respuesta",
  type: "text"
};
```

### Con Botones
```javascript
return {
  message: "Elige una opción:",
  type: "buttons",
  options: [
    { text: "Opción 1", value: "opt1" },
    { text: "Opción 2", value: "opt2" }
  ]
};
```

### Con Emojis (Recomendado)
```javascript
return {
  message: "📅 ¿Cuándo quieres tu cita?",
  type: "buttons",
  options: [
    { text: "🌅 Mañana", value: "tomorrow" },
    { text: "📆 Próxima semana", value: "next_week" }
  ]
};
```

---

## 4. 🛡️ Validación de Entrada

```javascript
// ✅ BUENO
async function myFlow(userId, companyId, message) {
  // Validar entrada
  if (!message || typeof message !== 'string') {
    return getFallbackResponse();
  }

  message = message.trim().toLowerCase();

  // Procesar...
}

// ❌ EVITAR
async function myFlow(userId, companyId, message) {
  // Usar sin validar → Puede causar errores
  const parts = message.split(' ');
}
```

---

## 5. 🔍 Manejo de Errores

```javascript
// ✅ BUENO
async function myFlow(userId, companyId, message) {
  try {
    // Tu código aquí
    return { message: "Respuesta", type: "text" };
  } catch (error) {
    console.error("Error en myFlow:", error);
    return {
      message: "❌ Ocurrió un error. Por favor intenta más tarde.",
      type: "text"
    };
  }
}

// ❌ EVITAR
async function myFlow(userId, companyId, message) {
  // Sin try-catch → Puede romper el bot
  const result = someFunction(); // Puede fallar
}
```

---

## 6. 📊 Logging Efectivo

```javascript
// ✅ BUENO
async function myFlow(userId, companyId, message) {
  console.log(`🎯 Ejecutando: Mi Flujo para ${userId}`);
  console.log(`📝 Mensaje: "${message}"`);

  const response = { message: "Respuesta", type: "text" };

  console.log(`✅ Flujo completado`);
  return response;
}

// ❌ EVITAR
async function myFlow(userId, companyId, message) {
  // Sin logs → Difícil de debuggear
  return { message: "Respuesta", type: "text" };
}
```

---

## 7. 🚀 Performance

### Evitar operaciones pesadas en triggers

```javascript
// ❌ LENTO
async function pricingFlow(userId, companyId, message) {
  // Conectar a BD cada vez
  const db = await connect();
  const plans = await db.query("SELECT * FROM plans");
  // ...
}

// ✅ RÁPIDO
// Cachear los datos
const PLANS_CACHE = {};

async function pricingFlow(userId, companyId, message) {
  // Usar cache
  const plans = PLANS_CACHE.plans || await fetchPlans();
  // ...
}
```

---

## 8. 🔄 Mantener Contexto de Usuario

```javascript
// Para flujos multi-paso
const userContexts = {};

async function multiStepFlow(userId, companyId, message) {
  if (!userContexts[userId]) {
    userContexts[userId] = {
      step: 1,
      data: {}
    };
  }

  const context = userContexts[userId];

  // Lógica según paso
  if (context.step === 1) {
    context.step = 2;
    return { message: "Paso 1 completado" };
  }
  // ...
}
```

---

## 9. 📱 Compatibilidad WhatsApp

```javascript
// ✅ WhatsApp soporta
return {
  message: "Hola 👋 ¿Cómo estás? 😊",
  type: "buttons",
  options: [
    { text: "👍 Bien", value: "good" },
    { text: "😢 Mal", value: "bad" }
  ]
};

// ❌ Evitar (puede no funcionar bien)
return {
  message: "Hola <b>usuario</b>", // WhatsApp no soporta HTML
  type: "buttons"
};
```

---

## 10. 🎓 Caso de Uso Real: E-commerce

```javascript
/**
 * Flujo completo: Usuario busca producto
 */

// 1. Trigger
ecommerce: {
  id: "ecommerce",
  keywords: ["producto", "catálogo", "tienda", "comprar"],
  matchType: "partial",
  priority: 5,
  handler: "ecommerceFlow"
}

// 2. Flujo
async function ecommerceFlow(userId, companyId, message) {
  // Contexto
  if (!userContexts[userId]) {
    userContexts[userId] = { step: 'category' };
  }

  const context = userContexts[userId];

  // Paso 1: Seleccionar categoría
  if (context.step === 'category') {
    context.step = 'product';
    return {
      message: "📦 ¿Qué tipo de producto buscas?",
      type: "buttons",
      options: [
        { text: "👕 Ropa", value: "cat_clothes" },
        { text: "👟 Zapatos", value: "cat_shoes" },
        { text: "⌚ Accesorios", value: "cat_accessories" }
      ]
    };
  }

  // Paso 2: Seleccionar producto
  if (context.step === 'product') {
    const category = message;
    context.step = 'buy';
    context.category = category;

    return {
      message: "🛍️ Elige un producto:",
      type: "buttons",
      options: [
        { text: "Producto A - $50", value: "prod_a" },
        { text: "Producto B - $75", value: "prod_b" },
        { text: "Producto C - $30", value: "prod_c" }
      ]
    };
  }

  // Paso 3: Confirmar compra
  if (context.step === 'buy') {
    return {
      message: `✅ Producto añadido al carrito.\n\n💳 ¿Proceder a pagar?`,
      type: "buttons",
      options: [
        { text: "✅ Pagar", value: "checkout" },
        { text: "❌ Cancelar", value: "cancel" }
      ]
    };
  }
}
```

---

## 11. 🔐 Seguridad

```javascript
// ✅ Validar y sanitizar entrada
async function myFlow(userId, companyId, message) {
  // Validar
  if (!message || message.length > 1000) {
    return { message: "Mensaje inválido", type: "text" };
  }

  // Sanitizar (remover caracteres peligrosos)
  message = message.replace(/[<>]/g, "");

  // Usar parametrizados si consultas BD
  // const result = await db.query("SELECT * FROM users WHERE id = ?", [userId]);
}
```

---

## 12. 📈 Análisis y Métricas

```javascript
// Guardar estadísticas
const triggerStats = {};

async function trackTrigger(triggerId, userId) {
  if (!triggerStats[triggerId]) {
    triggerStats[triggerId] = { count: 0, users: new Set() };
  }

  triggerStats[triggerId].count++;
  triggerStats[triggerId].users.add(userId);
}

// Uso en flowEngine.js
if (trigger) {
  await trackTrigger(trigger.id, userId);
}
```

---

## 13. ✅ Checklist para Nuevo Trigger

- [ ] Palabras clave definidas
- [ ] Tipo de coincidencia elegido (partial/exact/startsWith)
- [ ] Prioridad asignada
- [ ] Flujo implementado con try-catch
- [ ] Logs añadidos
- [ ] Validación de entrada
- [ ] Respuesta con emojis
- [ ] Registrado en flowHandlers
- [ ] Pruebas unitarias
- [ ] Documentación

---

## 14. 🐛 Debugging

### En flowEngine.js
```javascript
console.log(`\n${"=".repeat(60)}`);
console.log(`📨 Procesando mensaje de ${userId}`);
console.log(`📝 Mensaje: "${message}"`);
console.log(`${"=".repeat(60)}\n`);
```

### En triggerDetector.js
```javascript
console.log(`🔍 Buscando coincidencia para: "${normalizedMessage}"`);
console.log(`✅ Trigger detectado: ${trigger.name}`);
console.log(`❌ No se detectó ningún trigger`);
```

### Ejecución de pruebas
```bash
node backend/TEST_TRIGGERS.js
```

---

## 15. 🚀 Próximos Pasos

1. **Persistencia**: Guardar conversaciones en BD
2. **ML**: Usar NLP para detección avanzada
3. **Integración**: Conectar con APIs (Google Calendar, Stripe, etc.)
4. **Análisis**: Dashboard de estadísticas
5. **A/B Testing**: Probar diferentes respuestas
6. **Multilingual**: Soporte en varios idiomas

---

**¡Sigue estas prácticas para mantener tu chatbot robusto y escalable! 🚀**
