import Replicate from "replicate";

export default async function handler(req, res) {
  const replicate = new Replicate({
    auth: process.env.REPLICATE_API_KEY,
  });

  try {
    const output = await replicate.run(
      "zorax/tryondiffusion:latest",
      {
        input: {
          person_image: req.body.bodyImage,
          garment: req.body.garmentImage,
        },
      }
    );

    res.status(200).json({ image: output[0] });
  } catch (error) {
    console.error("Try-on failed:", error);
    res.status(500).json({ error: "Try-on failed" });
  }
}
