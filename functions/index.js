// Dans functions/index.js

const functions = require("firebase-functions");
const { GoogleGenerativeAI } = require("@google/generative-ai");
const cors = require("cors")({ origin: true });

// On initialise le client Gemini avec notre clé d'API sécurisée
const genAI = new GoogleGenerativeAI(functions.config().gemini.key);

// On définit notre fonction Cloud "generateImage"
exports.generateImage = functions.https.onRequest((req, res) => {
  // On utilise 'cors' pour permettre à notre site web d'appeler cette fonction
  cors(req, res, async () => {
    // On s'assure que la requête est bien de type POST
    if (req.method !== "POST") {
      return res.status(405).send("Method Not Allowed");
    }

    try {
      const { prompt, imageBase64, mimeType } = req.body;

      // On vérifie que les données nécessaires sont bien présentes
      if (!prompt || !imageBase64 || !mimeType) {
        return res.status(400).send("Missing prompt, imageBase64, or mimeType");
      }

      // On sélectionne le bon modèle Gemini (celui qui comprend les images)
      const model = genAI.getGenerativeModel({ model: "gemini-pro-vision" });

      // On prépare les "parts" de notre requête pour Gemini
      const imageParts = [
        {
          inlineData: {
            data: imageBase64,
            mimeType: mimeType,
          },
        },
      ];

      // On envoie le prompt et l'image à Gemini et on attend la réponse
      const result = await model.generateContent([prompt, ...imageParts]);
      const response = await result.response;
      const text = response.text();

      // On renvoie la réponse de Gemini (le prompt de l'image générée) à notre application React
      res.status(200).json({ generatedText: text });
    } catch (error) {
      console.error("Erreur lors de la génération Gemini:", error);
      res.status(500).send("An error occurred while generating the image.");
    }
  });
});
