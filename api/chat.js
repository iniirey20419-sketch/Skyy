
export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({
      error: "Method not allowed"
    });
  }

  try {
    const { topic, platform, tone } = req.body || {};

    if (!topic || !platform || !tone) {
      return res.status(400).json({
        error: "Topik, platform, dan gaya bahasa wajib diisi."
      });
    }

    const response = await fetch(
      "https://api.openai.com/v1/responses",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`
        },
        body: JSON.stringify({
          model: "gpt-4.1-mini",
          input: `Buat konten media sosial dalam bahasa Indonesia.
Topik: ${topic}
Platform: ${platform}
Gaya bahasa: ${tone}

Berikan:
1. Caption menarik.
2. Hashtag relevan.
3. Ajakan bertindak (CTA).`
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      return res.status(response.status).json({
        error: data.error?.message || "OpenAI API gagal."
      });
    }

    return res.status(200).json({
      result: data.output_text
    });

  } catch (error) {
    return res.status(500).json({
      error: "Terjadi kesalahan server."
    });
  }
}
