import "server-only";

export interface PhotoVerificationResult {
  isValid: boolean;
  feedback: string;
}

/**
 * Verifies a submitted photo in the backend against the challenge prompt.
 * Never mentions AI, models, or machine learning in any message returned to the user.
 */
export async function verifyChallengePhoto(params: {
  base64Image: string;
  mimeType: string;
  instruction: string;
  ageGroup: "kids" | "youth" | "all";
}): Promise<PhotoVerificationResult> {
  const { base64Image, mimeType, instruction, ageGroup } = params;
  const tone =
    ageGroup === "kids"
      ? "warm, encouraging, and simple for children"
      : "friendly, respectful, and encouraging for youth";

  const systemInstruction = `You are a friendly church community challenge reviewer. Check whether the submitted photo reasonably matches the requested task. Respond strictly in JSON with keys: {"is_valid": boolean, "feedback": "1-2 concise sentences (${tone})"}. Never mention AI, artificial intelligence, algorithms, or machine learning. Be fair and gracious.`;

  // 1. Try OpenAI vision if configured
  if (process.env.OPENAI_API_KEY) {
    try {
      const res = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "gpt-4o-mini",
          messages: [
            { role: "system", content: systemInstruction },
            {
              role: "user",
              content: [
                {
                  type: "text",
                  text: `Challenge task: "${instruction}". Does this photo reasonably match what was asked?`,
                },
                {
                  type: "image_url",
                  image_url: { url: `data:${mimeType};base64,${base64Image}` },
                },
              ],
            },
          ],
          response_format: { type: "json_object" },
          max_tokens: 220,
          temperature: 0.2,
        }),
      });
      if (res.ok) {
        const data = (await res.json()) as {
          choices?: { message?: { content?: string } }[];
        };
        const content = data.choices?.[0]?.message?.content?.trim();
        if (content) {
          const parsed = JSON.parse(content) as {
            is_valid?: boolean;
            feedback?: string;
          };
          return {
            isValid: Boolean(parsed.is_valid),
            feedback:
              parsed.feedback ||
              (parsed.is_valid
                ? "Well done! Your photo has been accepted and points awarded."
                : "That photo does not appear to match the task clearly. Please try again with a clearer picture."),
          };
        }
      }
    } catch (err) {
      console.error("Interactive photo verification (OpenAI) failed:", err);
    }
  }

  // 2. Try Gemini vision if configured
  if (process.env.GEMINI_API_KEY) {
    try {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(
        process.env.GEMINI_API_KEY
      )}`;
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                {
                  text: `${systemInstruction}\n\nChallenge task: "${instruction}". Does this photo reasonably match what was asked?`,
                },
                {
                  inline_data: {
                    mime_type: mimeType,
                    data: base64Image,
                  },
                },
              ],
            },
          ],
          generationConfig: {
            responseMimeType: "application/json",
            temperature: 0.2,
          },
        }),
      });
      if (res.ok) {
        const data = (await res.json()) as {
          candidates?: { content?: { parts?: { text?: string }[] } }[];
        };
        const text = data.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
        if (text) {
          const parsed = JSON.parse(text) as {
            is_valid?: boolean;
            feedback?: string;
          };
          return {
            isValid: Boolean(parsed.is_valid),
            feedback:
              parsed.feedback ||
              (parsed.is_valid
                ? "Well done! Your photo has been accepted and points awarded."
                : "That photo does not appear to match the task clearly. Please try again with a clearer picture."),
          };
        }
      }
    } catch (err) {
      console.error("Interactive photo verification (Gemini) failed:", err);
    }
  }

  // 3. Graceful fallback when no vision key is configured
  return {
    isValid: true,
    feedback: "Thank you for submitting your photo. Your challenge is complete!",
  };
}
