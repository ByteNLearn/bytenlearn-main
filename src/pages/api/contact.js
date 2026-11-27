export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ success: false, message: "Method not allowed. Only POST supported." });
  }

  const { name, email, phone, project, budget, message } = req.body || {};

  if (!name || !email) {
    return res.status(400).json({ success: false, message: "Name and email are required fields." });
  }

  try {
    const payload = {
      Name: name,
      Email: email,
      "Phone / WhatsApp": phone || "Not provided",
      "Project Type": project || "General Inquiry",
      ...(budget ? { "Estimated Budget": budget } : {}),
      Message: message || "No message provided",
      _subject: `New Lead: ${name} (${project || "ByteNLearn Project Inquiry"})`,
      _template: "table",
      _captcha: "false",
    };

    const host = req.headers.host || "bytenlearn.in";
    const origin = req.headers.origin || `https://${host}`;

    const response = await fetch("https://formsubmit.co/ajax/1d68a5a46d226f81dddd923b0685404c", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        Origin: origin.startsWith("http") ? origin : "https://bytenlearn.in",
        Referer: `${origin}/contact`,
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
      },
      body: JSON.stringify(payload),
    });

    const data = await response.json();

    // Check if form needs activation
    if (data.message && data.message.includes("Activation")) {
      return res.status(200).json({
        success: true,
        needsActivation: true,
        message: "Activation email sent to info@bytenlearn.in. Please click 'Activate Form' in your inbox/spam folder.",
      });
    }

    if (response.ok || data.success === "true") {
      return res.status(200).json({
        success: true,
        message: "Your message has been sent successfully to info@bytenlearn.in!",
      });
    } else {
      return res.status(response.status || 500).json({
        success: false,
        message: data.message || "Failed to deliver submission.",
      });
    }
  } catch (error) {
    console.error("Form submission error:", error);
    return res.status(500).json({
      success: false,
      message: "Server encountered an error while forwarding your inquiry.",
    });
  }
}
