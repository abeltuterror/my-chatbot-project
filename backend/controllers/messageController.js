const { processFlow } = require("../flows/flowEngine");

const handleMessage = async (req, res) => {
  const entry = req.body.entry?.[0];
  const changes = entry?.changes?.[0];
  const value = changes?.value;

  if (!value?.messages) {
    return res.sendStatus(200);
  }

  const msg = value.messages[0];
  const userId = msg.from;
  const companyId = value.metadata.phone_number_id;

  // ------------------------------
  // 1️⃣ DETECTAR EL TIPO DE MENSAJE
  // ------------------------------
  let detectedType = null;
  let parsedMessage = null;

  // Botón clásico
  if (msg.button?.payload) {
    detectedType = "button_payload";
    parsedMessage = msg.button.payload;
  }

  // Botón moderno (API oficial)
  else if (msg.interactive?.button_reply) {
    detectedType = "button_reply";
    parsedMessage = msg.interactive.button_reply.id;
  }

  // Respuesta a lista
  else if (msg.interactive?.list_reply) {
    detectedType = "list_reply";
    parsedMessage = msg.interactive.list_reply.id;
  }

  // Texto plano
  else if (msg.text?.body) {
    detectedType = "text";
    parsedMessage = msg.text.body.trim();
  }

  // Imagen
  else if (msg.image) {
    detectedType = "image";
    parsedMessage = msg.image.id;
  }

  // Audio
  else if (msg.audio) {
    detectedType = "audio";
    parsedMessage = msg.audio.id;
  }

  // Video
  else if (msg.video) {
    detectedType = "video";
    parsedMessage = msg.video.id;
  }

  // Documento
  else if (msg.document) {
    detectedType = "document";
    parsedMessage = msg.document.id;
  }

  // Ubicación
  else if (msg.location) {
    detectedType = "location";
    parsedMessage = {
      lat: msg.location.latitude,
      lng: msg.location.longitude,
    };
  }

  // Sticker
  else if (msg.sticker) {
    detectedType = "sticker";
    parsedMessage = msg.sticker.id;
  }

  else {
    detectedType = "unknown";
  }

  console.log("📥 MENSAJE RECIBIDO:", {
    userId,
    companyId,
    receivedType: detectedType,
    parsedMessage,
  });

  // ---------------------------------------------------
  // 2️⃣ LLAMAR AL ENGINE SOLO SI ES TEXTO O INTERACTIVO
  // ---------------------------------------------------
  let reply = null;

  if (
    ["text", "button_reply", "button_payload", "list_reply"].includes(
      detectedType
    )
  ) {
    reply = await processFlow(companyId, userId, parsedMessage);
  } else {
    // Si el usuario envía un archivo o cualquier otra cosa, no rompe el flujo
    reply = { message: "📩 Gracias, recibí tu mensaje." };
  }

  console.log("🤖 Respuesta generada por processFlow:", reply);

  // ------------------------------------
  // 3️⃣ ENVÍO DE RESPUESTA A LA API META
  // ------------------------------------
  try {
    let body = {};

    // Botones
    if (reply.type === "buttons" && Array.isArray(reply.options)) {
      const buttons = reply.options.map((opt) => ({
        type: "reply",
        reply: {
          id: String(opt.value),
          title: String(opt.text),
        },
      }));

      body = {
        messaging_product: "whatsapp",
        to: userId,
        type: "interactive",
        interactive: {
          type: "button",
          body: { text: reply.message },
          action: { buttons },
        },
      };
    }

    // Texto
    else {
      body = {
        messaging_product: "whatsapp",
        to: userId,
        text: { body: reply.message },
      };
    }

    const metaResp = await fetch(
      `https://graph.facebook.com/v20.0/${companyId}/messages`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${process.env.WHATSAPP_API_TOKEN}`,
        },
        body: JSON.stringify(body),
      }
    );

    const data = await metaResp.json();
    console.log("📤 Respuesta de META:", data);
  } catch (err) {
    console.error("❌ ERROR al enviar mensaje:", err);
  }

  return res.sendStatus(200);
};

module.exports = { handleMessage };
