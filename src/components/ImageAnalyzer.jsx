import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import {
  Upload,
  Sparkles,
  Image as ImageIcon,
  AlertTriangle,
} from "lucide-react";
import "./ImageAnalyzer.css";

// ===================================================================
// ÉTAPE CRUCIALE : Collez ici l'URL de PRODUCTION de votre webhook n8n
// ===================================================================
const N8N_WEBHOOK_URL =
  "https://riadh1991.app.n8n.cloud/webhook/a6880eed-c36b-4843-86a5-87740d7b0605";

export function ImageAnalyzer() {
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState("");
  const [result, setResult] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
      setResult("");
      setError("");
    }
  };

  const handleAnalyzeClick = async () => {
    if (!imageFile) {
      setError("Veuillez sélectionner une image avant de lancer l'analyse.");
      return;
    }
    if (N8N_WEBHOOK_URL === "VOTRE_URL_DE_WEBHOOK_N8N_ICI") {
      setError("L'URL du webhook n8n n'est pas configurée dans le code.");
      return;
    }
    setIsLoading(true);
    setResult("");
    setError("");

    // n8n attend les données binaires dans un format "multipart/form-data"
    const formData = new FormData();
    // Le nom du champ 'imageData' doit correspondre à ce que n8n attend ($binary.imageData)
    formData.append("imageData", imageFile);

    try {
      const response = await fetch(N8N_WEBHOOK_URL, {
        method: "POST",
        body: formData, // On envoie les données du formulaire
      });

      if (!response.ok) {
        throw new Error(
          `Erreur du serveur n8n: ${response.status} ${response.statusText}`
        );
      }

      const data = await response.json();

      // La réponse de Gemini via n8n est souvent dans data[0].json.text
      const description = data[0]?.json?.text || JSON.stringify(data);
      setResult(description);
    } catch (err) {
      console.error("Erreur lors de l'appel au webhook n8n:", err);
      setError(
        "Une erreur de communication avec le serveur d'analyse est survenue. Vérifiez la console."
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="w-full max-w-3xl mx-auto bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm border-violet-200 dark:border-gray-700 shadow-lg">
      <CardHeader className="text-center">
        <CardTitle className="text-2xl font-bold flex items-center justify-center gap-2">
          <Sparkles className="h-6 w-6 text-violet-500" />
          <span>Testez Gemini avec votre propre image</span>
        </CardTitle>
        <CardDescription>
          Téléversez une image et laissez l'IA la décrire pour vous.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex flex-col sm:flex-row items-center gap-4">
          <div className="relative w-full sm:w-1/2 h-48 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg flex items-center justify-center overflow-hidden">
            {imagePreview ? (
              <img
                src={imagePreview}
                alt="Aperçu"
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="text-center text-gray-500">
                <ImageIcon className="mx-auto h-10 w-10" />
                <p>Aperçu de l'image</p>
              </div>
            )}
          </div>
          <div className="w-full sm:w-1/2 flex flex-col items-center justify-center gap-4">
            <Button asChild className="w-full cursor-pointer">
              <label htmlFor="file-upload">
                <Upload className="mr-2 h-4 w-4" /> Choisir un fichier
              </label>
            </Button>
            <input
              id="file-upload"
              type="file"
              className="hidden"
              accept="image/*"
              onChange={handleFileChange}
            />
            <Button
              onClick={handleAnalyzeClick}
              disabled={isLoading || !imageFile}
              className="w-full bg-violet-600 hover:bg-violet-700 text-white"
            >
              {isLoading ? "Analyse en cours..." : "Analyser l'image"}
            </Button>
          </div>
        </div>
        {error && (
          <div className="p-3 bg-red-100 dark:bg-red-900/30 border border-red-400 dark:border-red-700 text-red-700 dark:text-red-300 rounded-lg flex items-center gap-2">
            {" "}
            <AlertTriangle className="h-5 w-5" />{" "}
            <p className="text-sm">{error}</p>{" "}
          </div>
        )}
        {result && (
          <div className="space-y-2">
            {" "}
            <h3 className="font-semibold">Résultat de l'analyse :</h3>{" "}
            <div className="p-4 bg-gray-100 dark:bg-gray-900/50 rounded-lg text-sm leading-relaxed">
              {" "}
              {result}{" "}
            </div>{" "}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
