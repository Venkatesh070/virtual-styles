import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { bodyImage, apparelName, apparelDescription } = await req.json();

    console.log("Processing try-on request…");
    console.log("Apparel: ", apparelName);

    const apiKey = Deno.env.get("GEMINI_API_KEY");
    if (!apiKey) throw new Error("Missing GEMINI_API_KEY");

    // Convert incoming base64 to clean inline data
    const cleanBody = bodyImage.replace(/^data:image\/\w+;base64,/, "");

    const prompt = `
Transform this person's outfit by adding ${apparelDescription}.
Make it look realistic as if they are actually wearing ${apparelName}.
Maintain posture, shadows, lighting, folds and background.
Output only the modified image without text.
`;

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash-exp:generateContent?key=${apiKey}`, 
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [
            {
              role: "user",
              parts: [
                { text: prompt },
                {
                  inlineData: {
                    data: cleanBody,
                    mimeType: bodyImage.includes("png") ? "image/png" : "image/jpeg",
                  },
                }
              ]
            }
          ],
          generationConfig: {
            responseMimeType: "application/json", // direct image is NOT supported
          }
        })
      }
    );

    const data = await response.json();

    // Try to extract image from inlineData
    const imagePart = data.candidates?.[0]?.content?.parts?.find(
      (p: any) => p.inlineData?.data
    );

    if (!imagePart) {
      console.log("FULL RESPONSE:", JSON.stringify(data, null, 2));
      throw new Error("No image returned from Gemini. Model returned text instead.");
    }

    return new Response(
      JSON.stringify({
        success: true,
        image: `data:image/png;base64,${imagePart.inlineData.data}`,
      }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );

  } catch (error) {
    console.error("Error in virtual-tryon:", error);

    return new Response(
      JSON.stringify({ success: false, error: error.message }),
      {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  }
});
