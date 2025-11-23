# 🚀 COMIENZA AQUÍ - Guía de Inicio Rápido

¡Bienvenido! Este archivo te guiará en los primeros pasos.

---

## ⏱️ 5 Minutos para Empezar

### 1. Verificar instalación
```bash
cd /home/abeldev/code/proyecto_prueba/my-chatbot-project
npm install  # Si no lo has hecho
```

### 2. Iniciar servidor
```bash
npm start
```

**Deberías ver:**
```
Servidor escuchando en puerto 5000
```

### 3. Probar triggers
```bash
# En otra terminal
node backend/TEST_TRIGGERS.js
```

**Deberías ver:**
```
🧪 PRUEBAS DEL SISTEMA DE TRIGGERS
✅ Trigger detectado: Flujo de Bienvenida
...
```

✅ **¡Funciona!**

---

## 📚 Aprende en 15 Minutos

1. **Lee esto primero (3 min)**
   ```
   QUICK_REFERENCE.md
   ```

2. **Entiende la arquitectura (5 min)**
   ```
   ARCHITECTURE_DIAGRAM.txt
   ```

3. **Ve ejemplos reales (7 min)**
   ```
   backend/flows/welcomeFlow.js
   backend/flows/appointmentFlow.js
   ```

---

## 🎯 Tu Primer Trigger en 10 Minutos

### Paso 1: Agregar configuración (2 min)

Abre: `backend/flows/triggers/triggers.config.js`

Agrega al final de `triggersConfig`:

```javascript
newsletter: {
  id: "newsletter",
  name: "Flujo de Newsletter",
  keywords: ["newsletter", "boletín", "suscribirse", "subscripción"],
  matchType: "partial",
  priority: 8,
  handler: "newsletterFlow"
}
```

### Paso 2: Crear flujo (3 min)

Crea: `backend/flows/newsletterFlow.js`

```javascript
async function newsletterFlow(userId, companyId, message) {
  console.log(`🎯 Ejecutando: Flujo de Newsletter`);

  return {
    message: "📬 Suscríbete a nuestro newsletter para recibir ofertas especiales",
    type: "buttons",
    options: [
      { text: "✅ Sí, suscribir", value: "subscribe_yes" },
      { text: "❌ No, gracias", value: "subscribe_no" }
    ]
  };
}

module.exports = { newsletterFlow };
```

### Paso 3: Registrar flujo (2 min)

Abre: `backend/flows/flowEngine.js`

Busca esta línea:
```javascript
const { goodbyeFlow } = require('./goodbyeFlow');
```

Agrega debajo:
```javascript
const { newsletterFlow } = require('./newsletterFlow');
```

Luego busca:
```javascript
const flowHandlers = {
  welcomeFlow,
  appointmentFlow,
  pricingFlow,
  supportFlow,
  infoFlow,
  goodbyeFlow,
};
```

Agrega `newsletterFlow,` dentro:
```javascript
const flowHandlers = {
  welcomeFlow,
  appointmentFlow,
  pricingFlow,
  supportFlow,
  infoFlow,
  goodbyeFlow,
  newsletterFlow,  // ← AGREGAR AQUÍ
};
```

### Paso 4: Probar (3 min)

Reinicia el servidor:
```bash
npm start
```

Ejecuta pruebas:
```bash
node backend/TEST_TRIGGERS.js
```

Busca en la salida:
```
"newsletter" → Flujo de Newsletter
```

✅ **¡Tu primer trigger está listo!**

---

## 🧪 Probar en WhatsApp

### 1. Usar ngrok (si estás en localhost)
```bash
ngrok http 5000
```

### 2. Configurar en Meta
- Ve a tu app en Meta Developers
- Webhook URL: `https://tu-url.ngrok.io/webhook`
- Token de verificación: `mi_token_seguro_2024_xyz123abc` (del .env)

### 3. Enviar mensaje
- Envía a tu número de WhatsApp: "newsletter"
- Deberías recibir la respuesta del flujo

---

## 📖 Documentación Disponible

| Archivo | Propósito | Tiempo |
|---------|-----------|--------|
| **INDEX.md** | Índice de documentación | 5 min |
| **QUICK_REFERENCE.md** | Referencia rápida | 5 min |
| **TRIGGERS_README.md** | Guía completa | 20 min |
| **BEST_PRACTICES.md** | Mejores prácticas | 15 min |
| **ARCHITECTURE_DIAGRAM.txt** | Diagramas visuales | 10 min |
| **EXAMPLES_ADVANCED_FLOWS.js** | Ejemplos complejos | 20 min |

**Total recomendado: 1-2 horas** para dominar el sistema

---

## ✨ Triggers Disponibles Ahora

1. **welcome** - "hola", "buenos días"
2. **appointment** - "cita", "agendar"
3. **pricing** - "precio", "costo"
4. **support** - "ayuda", "problema"
5. **info** - "información", "acerca de"
6. **goodbye** - "gracias", "adiós"
7. **newsletter** - "newsletter" (TÚ AGREGASTE ESTE)

---

## 🐛 Troubleshooting

### Error: "Cannot find module"
```bash
npm install  # Instala dependencias
npm start
```

### Error: "VERIFY_TOKEN is undefined"
```bash
# Verifica .env
cat .env
# Debe tener VERIFY_TOKEN=mi_token_seguro_2024_xyz123abc
```

### Error: "Port 5000 in use"
```bash
# Cambia puerto en .env o mata proceso:
lsof -i :5000
kill -9 <PID>
npm start
```

### Trigger no se detecta
```bash
# Ejecuta pruebas
node backend/TEST_TRIGGERS.js
# Verifica palabra clave en triggers.config.js
```

---

## 🚀 Próximos Pasos

### Corto plazo (hoy)
- [ ] Ejecutar TEST_TRIGGERS.js
- [ ] Crear tu primer trigger personalizado
- [ ] Probar en WhatsApp

### Mediano plazo (esta semana)
- [ ] Agregar 5+ triggers personalizados
- [ ] Crear flujos con múltiples pasos
- [ ] Integrar con BD para persistencia

### Largo plazo (próximas semanas)
- [ ] Agregar análisis y métricas
- [ ] Integrar con APIs externas
- [ ] Implementar NLP/IA

---

## 💡 Tips Importantes

### 1. Siempre usar lowercase
```javascript
message = message.toLowerCase();  // ✅ CORRECTO
// "Hola" → "hola"
```

### 2. Palabras clave específicas
```javascript
keywords: ["cita", "appointment", "reserva"]  // ✅ Mejor
keywords: ["c"]  // ❌ Falsos positivos
```

### 3. Logs claros
```javascript
console.log(`🎯 Ejecutando: Mi Flujo`);  // ✅ Con emoji
console.log("Starting flow");  // ❌ Poco claro
```

### 4. Validar siempre
```javascript
if (!message || message.trim() === '') {  // ✅ SEGURO
  return { message: "Error", type: "text" };
}
```

---

## 📞 Soporte Rápido

**¿Cómo agrego un trigger?**
→ Lee QUICK_REFERENCE.md (5 min) + ejemplo arriba (10 min)

**¿Dónde está la documentación?**
→ Lee INDEX.md para ver todas las opciones

**¿Cómo creo un flujo complejo?**
→ Ve EXAMPLES_ADVANCED_FLOWS.js en backend/flows/

**¿Cómo debuggeo un problema?**
→ Lee BEST_PRACTICES.md → Sección "Debugging"

---

## ✅ Checklist Inicial

- [ ] npm install ejecutado
- [ ] npm start funciona
- [ ] TEST_TRIGGERS.js muestra salida
- [ ] .env tiene las variables correctas
- [ ] Leído QUICK_REFERENCE.md
- [ ] Creado primer trigger personalizado
- [ ] Pruebas pasadas exitosamente

---

## 🎉 ¡Estás Listo!

Ahora tienes:
- ✅ Sistema de triggers funcionando
- ✅ 6+ flujos de respuesta listos
- ✅ Documentación completa
- ✅ Ejemplos para copiar y adaptar

**¡Tu chatbot tipo ManyChat está listo para usar! 🚀**

### Próximo paso sugerido:
Crea tu segundo trigger personalizado en los próximos 5 minutos.

---

**¿Preguntas? Lee INDEX.md para encontrar el archivo que necesitas.** 📖
