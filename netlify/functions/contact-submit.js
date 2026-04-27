exports.handler = async (event) => {
  if (event.httpMethod !== "POST") {
    return jsonResponse(405, { error: "Method not allowed." });
  }

  let data;

  try {
    data = JSON.parse(event.body || "{}");
  } catch {
    return jsonResponse(400, { error: "Invalid request body." });
  }

  const name = String(data.name || "").trim();
  const email = String(data.email || "").trim();
  const inquiryType = String(data.inquiryType || "").trim();
  const tapeWidth = String(data.tapeWidth || "").trim();
  const deviceType = String(data.deviceType || "").trim();
  const message = String(data.message || "").trim();
  const botField = String(data.botField || "").trim();
  const turnstileToken = String(data.turnstileToken || "").trim();

  if (botField) {
    return jsonResponse(400, { error: "Spam detected." });
  }

  if (name.length < 2) {
    return jsonResponse(400, { error: "Please enter your name." });
  }

  if (!isValidEmail(email)) {
    return jsonResponse(400, { error: "Please enter a valid email address." });
  }

  if (!inquiryType) {
    return jsonResponse(400, { error: "Please select an inquiry type." });
  }

  if (message.length < 20) {
    return jsonResponse(400, { error: "Message must be at least 20 characters." });
  }

  if (!turnstileToken) {
    return jsonResponse(400, { error: "Verification check is required." });
  }

  const turnstileSecret = process.env.TURNSTILE_SECRET_KEY;

  if (!turnstileSecret) {
    return jsonResponse(500, { error: "Missing Turnstile secret key." });
  }

  try {
    const headers = event.headers || {};
    const forwardedFor = headers["x-forwarded-for"] || "";

    const ip =
      headers["x-nf-client-connection-ip"] ||
      headers["client-ip"] ||
      forwardedFor.split(",")[0].trim() ||
      "";

    const turnstileBody = new URLSearchParams({
      secret: turnstileSecret,
      response: turnstileToken,
      remoteip: ip
    });

    const turnstileRes = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded"
        },
        body: turnstileBody.toString()
      }
    );

    const turnstileResult = await turnstileRes.json();

    if (!turnstileResult.success) {
      console.error("Turnstile verification failed:", turnstileResult);
      return jsonResponse(400, { error: "Verification failed. Please try again." });
    }

    const siteUrl =
      process.env.URL ||
      process.env.DEPLOY_PRIME_URL ||
      process.env.DEPLOY_URL;

    if (!siteUrl) {
      return jsonResponse(500, { error: "Missing site URL configuration." });
    }

    const formBody = new URLSearchParams({
      "form-name": "contact",
      name,
      email,
      "inquiry-type": inquiryType,
      "tape-width": tapeWidth,
      "device-type": deviceType,
      message,
      "bot-field": botField
    });

    const netlifyFormRes = await fetch(siteUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded"
      },
      body: formBody.toString()
    });

    if (!netlifyFormRes.ok) {
      console.error("Netlify form submission failed:", netlifyFormRes.status);
      return jsonResponse(500, { error: "Could not save submission." });
    }

    return jsonResponse(200, { success: true });
  } catch (error) {
    console.error("Contact submit error:", error);
    return jsonResponse(500, { error: "Server error while sending message." });
  }
};

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function jsonResponse(statusCode, body) {
  return {
    statusCode,
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(body)
  };
}