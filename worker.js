const PRODUCT_VALUES = new Set([
  "majdool", "sukkari", "ajwa", "date-syrup", "date-sugar",
  "chopped-dates", "date-paste", "date-extract", "date-powder",
]);
const UNIT_VALUES = new Set(["kg", "ton", "container"]);
const FIELD_LIMITS = {
  company: 160, name: 120, email: 254, phone: 40, country: 100,
  port: 120, product: 40, unit: 20, notes: 2000,
};

function json(data, status = 200, extraHeaders = {}) {
  return Response.json(data, {
    status,
    headers: { "Cache-Control": "no-store", ...extraHeaders },
  });
}
function cleanText(value, maxLength) {
  if (typeof value !== "string") return null;
  const cleaned = value.trim();
  return cleaned.length > maxLength ? null : cleaned;
}
function validatePayload(payload) {
  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    return { error: "Invalid request body." };
  }
  const data = {};
  for (const [field, limit] of Object.entries(FIELD_LIMITS)) {
    const value = cleanText(payload[field] ?? "", limit);
    if (value === null) return { error: "Invalid " + field + "." };
    data[field] = value;
  }
  const required = ["company", "name", "email", "country", "product", "unit"];
  if (required.some((field) => !data[field])) {
    return { error: "Please complete all required fields." };
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    return { error: "Please provide a valid email address." };
  }
  if (!PRODUCT_VALUES.has(data.product)) {
    return { error: "Unsupported product selection." };
  }
  if (!UNIT_VALUES.has(data.unit)) {
    return { error: "Unsupported quantity unit." };
  }
  const quantity = Number(payload.quantity);
  if (!Number.isFinite(quantity) || quantity <= 0 || quantity > 1000000000) {
    return { error: "Quantity must be a positive, valid number." };
  }
  data.quantity = quantity;
  return { data };
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/api/rfq") {
      if (request.method !== "POST") {
        return json({ ok: false, error: "Method not allowed." }, 405, { Allow: "POST" });
      }
      const contentType = request.headers.get("content-type") || "";
      if (!contentType.toLowerCase().includes("application/json")) {
        return json({ ok: false, error: "Content-Type must be application/json." }, 415);
      }
      let payload;
      try {
        payload = await request.json();
      } catch {
        return json({ ok: false, error: "Request body must be valid JSON." }, 400);
      }
      const validation = validatePayload(payload);
      if (validation.error) {
        return json({ ok: false, error: validation.error }, 400);
      }
      const d = validation.data;
      try {
        await env.DB.prepare(
          "INSERT INTO rfq_requests " +
          "(company, name, email, phone, country, port, product, quantity, unit, notes) " +
          "VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)"
        ).bind(
          d.company, d.name, d.email, d.phone || null, d.country,
          d.port || null, d.product, d.quantity, d.unit, d.notes || null
        ).run();
        return json({ ok: true }, 201);
      } catch {
        return json({ ok: false, error: "Unable to save the request right now." }, 500);
      }
    }
    if (url.pathname.startsWith("/api/")) {
      return json({ ok: false, error: "API route not found." }, 404);
    }
    return env.ASSETS.fetch(request);
  },
};
