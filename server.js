const express = require("express");
const path = require("path");

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// Cambia este número si quieres otro WhatsApp:
const WHATSAPP_NUMBER = "17864445206"; // 1 + area + number (USA)

function cleanPhone(p = "") {
  return String(p).replace(/\D/g, "");
}

function makeWhatsAppLink({ fullName, phone }) {
  const msg = `Hola! Soy ${fullName}. Tengo Obamacare y califico para Taxes Gratis. Mi teléfono es ${phone}.`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
}

app.post("/api/lead", (req, res) => {
  const { fullName, phone, hasObamacare } = req.body || {};

  if (!fullName) return res.status(400).json({ error: "fullName requerido" });
  if (!phone) return res.status(400).json({ error: "phone requerido" });

  const cleaned = cleanPhone(phone);

  if (Boolean(hasObamacare)) {
    return res.json({
      qualifiesFreeTaxes: true,
      message: " Calificas para Taxes Gratis porque tienes Obamacare.",
      whatsappLink: makeWhatsAppLink({ fullName: String(fullName).trim(), phone: cleaned })
    });
  }

  return res.json({
    qualifiesFreeTaxes: false,
    message: " No calificas para Taxes Gratis (solo con Obamacare)."
  });
});

app.listen(3001, () => {
  console.log("App corriendo en http://localhost:3001");
});
