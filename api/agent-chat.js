export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
  const { system, messages, max_tokens = 1000 } = req.body;
  if (!process.env.ANTHROPIC_API_KEY) return res.status(200).json({ error: "Agent chat isn't set up yet: add ANTHROPIC_API_KEY in Vercel." });
  try {
    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": process.env.ANTHROPIC_API_KEY,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({ model: "claude-sonnet-4-20250514", max_tokens, system, messages }),
    });
    const data = await response.json();
    return res.status(200).json(data);
  } catch (err) {
    console.error("Agent chat error:", err);
    return res.status(500).json({ error: "Agent request failed" });
  }
}
