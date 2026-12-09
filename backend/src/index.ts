
import { Elysia, t } from "elysia";
import { cors } from "@elysiajs/cors";

const port = Number(Bun.env.PORT || 3001);
const origin = Bun.env.FRONTEND_URL || "http://localhost:3000";

const app = new Elysia()
  .use(cors({
    origin,
    methods: ["GET", "POST"],
    allowedHeaders: ["Content-Type"],
  }))
  .get("/", () => ({
    service: "Aurelia Residences API",
    status: "online",
  }))
  .get("/health", () => ({ ok: true }))
  .post("/api/viewing", async ({ body, set }) => {
    console.log("VIEWING REQUEST RECEIVED");
    const { name, email, phone, date, message } = body;

    const required = [name, email, phone, date];

    if (required.some((v) => !String(v || "").trim())) {
      set.status = 400;
      return { error: "Please complete all required fields." };
    }

    const { RESEND_API_KEY, FROM_EMAIL, TO_EMAIL } = Bun.env;

    if (!RESEND_API_KEY || !FROM_EMAIL || !TO_EMAIL) {
      set.status = 503;
      return { error: "Email service is not configured." };
    }

    try {
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${RESEND_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: `Aurelia Residences <${FROM_EMAIL}>`,
          to: [TO_EMAIL],
          reply_to: email,
          subject: `Viewing Request - ${name}`,
          text: `New viewing request

Name: ${name}
Email: ${email}
Phone: ${phone}
Preferred date: ${date}
Message: ${message || "—"}`,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        console.error("Resend error:", result);
        set.status = 502;
        return { error: "Email could not be sent. Please try again." };
      }

      return {
        ok: true,
        message: "Viewing request sent successfully!",
      };
    } catch (error) {
      console.error("Email sending failed:", error);
      set.status = 502;
      return { error: "Email service temporarily unavailable." };
    }
  }, {
    body: t.Object({
      name: t.String({ minLength: 2, maxLength: 100 }),
      email: t.String({ format: "email", maxLength: 254 }),
      phone: t.String({ minLength: 8, maxLength: 20 }),
      date: t.String({ minLength: 8, maxLength: 20 }),
      message: t.Optional(t.String({ maxLength: 2000 })),
    }),
  })
  .listen(port);

console.log(`Aurelia API listening on http://localhost:${port}`);
