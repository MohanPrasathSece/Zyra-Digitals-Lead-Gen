import crypto from "crypto";

function hashSha256(val) {
  if (!val || typeof val !== "string") return undefined;
  return crypto.createHash("sha256").update(val.trim().toLowerCase()).digest("hex");
}

function hashPhone(val) {
  if (!val || typeof val !== "string") return undefined;
  const cleaned = val.replace(/\D/g, "");
  if (!cleaned) return undefined;
  return crypto.createHash("sha256").update(cleaned).digest("hex");
}

const ALLOWED_ORIGINS = [
  "https://www.zyradigitals.com",
  "https://zyradigitals.com"
];

const ALLOWED_EVENTS = ["PageView", "Contact", "Lead"];

export default async function handler(req, res) {
  const origin = req.headers.origin;
  const isAllowedOrigin = ALLOWED_ORIGINS.includes(origin);

  res.setHeader(
    "Access-Control-Allow-Origin",
    isAllowedOrigin ? origin : "https://www.zyradigitals.com"
  );
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    return res.status(204).end();
  }

  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  if (origin && !isAllowedOrigin && !origin.includes("localhost")) {
    return res.status(403).json({ error: "Invalid origin" });
  }

  const pixelId = process.env.META_PIXEL_ID;
  const accessToken = process.env.META_ACCESS_TOKEN;

  if (!pixelId || !accessToken) {
    return res.status(500).json({ error: "Meta configuration missing" });
  }

  try {
    let body = req.body;
    if (typeof body === "string") {
      try {
        body = JSON.parse(body);
      } catch {
        body = {};
      }
    }

    const {
      event_name,
      event_id,
      event_source_url,
      fbp,
      fbc,
      email,
      phone,
      name,
    } = body || {};

    if (!ALLOWED_EVENTS.includes(event_name)) {
      return res.status(400).json({ error: "Invalid event name" });
    }

    if (
      typeof event_id !== "string" ||
      !/^[a-zA-Z0-9_-]{1,100}$/.test(event_id)
    ) {
      return res.status(400).json({ error: "Invalid event ID" });
    }

    const sourceUrl = new URL(event_source_url);

    if (
      (!ALLOWED_ORIGINS.includes(sourceUrl.origin) && !sourceUrl.hostname.includes("localhost")) ||
      (sourceUrl.protocol !== "https:" && !sourceUrl.hostname.includes("localhost"))
    ) {
      return res.status(400).json({ error: "Invalid event URL" });
    }

    const forwardedFor = req.headers["x-forwarded-for"];
    const clientIp = forwardedFor
      ? forwardedFor.split(",")[0].trim()
      : undefined;

    const userData = {
      client_user_agent: req.headers["user-agent"]
    };

    if (clientIp) userData.client_ip_address = clientIp;
    if (email) userData.em = [hashSha256(email)];
    if (phone) userData.ph = [hashPhone(phone)];
    if (name) {
      const parts = name.trim().split(/\s+/);
      userData.fn = [hashSha256(parts[0])];
      if (parts.length > 1) {
        userData.ln = [hashSha256(parts.slice(1).join(" "))];
      }
    }
    if (typeof fbp === "string" && fbp.length <= 200) userData.fbp = fbp;
    if (typeof fbc === "string" && fbc.length <= 500) userData.fbc = fbc;

    const payload = {
      data: [
        {
          event_name,
          event_time: Math.floor(Date.now() / 1000),
          event_id,
          action_source: "website",
          event_source_url: sourceUrl.href,
          user_data: userData
        }
      ]
    };

    if (process.env.META_TEST_EVENT_CODE) {
      payload.test_event_code = process.env.META_TEST_EVENT_CODE;
    }

    const metaResponse = await fetch(
      `https://graph.facebook.com/v21.0/${pixelId}/events?access_token=${encodeURIComponent(accessToken)}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      }
    );

    const result = await metaResponse.json();

    if (!metaResponse.ok) {
      return res.status(502).json({
        error: "Meta API rejected the event",
        details: result
      });
    }

    return res.status(200).json({
      success: true,
      events_received: result.events_received
    });

  } catch (error) {
    return res.status(400).json({ error: "Invalid request" });
  }
}
