import { removeBg } from "../../api/image/suppression/apiImageSuppression";
import { BASE_URL } from "../../localhost/localhost";
import heic2any from "heic2any";

//recuperation du image d'input et affichage sur img
interface Detail {
  setFile: (file: File) => void;
  setResult: (value: string | null) => void;
  setPreview: (value: string | null) => void;
}

export function input({ setFile, setResult, setPreview }: Detail) {
  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files?.[0];
    if (!selectedFile) return;

    try {
      const previewUrl = URL.createObjectURL(selectedFile);
      setFile(selectedFile);
      setPreview(previewUrl);
      setResult(null);
    } catch (err) {
      console.error("Erreur lors de la préparation de la prévisualisation :", err);
      alert("Impossible de prévisualiser l'image.");
    }
  };

  return { handleFileChange };
}

// Traitement Backend 
interface DetailBackend {
  file: File | null;
  setResult: (value: string | null) => void;
  setLoading: (value: boolean) => void;
  setProgress: (value: number) => void;
  setShowImage: (value: boolean) => void; 
}

export function backend({ file, setResult, setLoading, setProgress, setShowImage }: DetailBackend) {
  const handleRemoveBg = async () => {
    if (!file) return;
    setLoading(true);
    setProgress(0);
    setShowImage(false)

    try {
      // Simulation douce pendant l’upload/traitement
      for (let i = 0; i <= 99; i += 1) {
        await new Promise((res) => setTimeout(res, 5));
        setProgress(i);
      }

      const response = await removeBg(file);

      setResult(`${BASE_URL}${response.file_path}`);
      console.log("file_path:", response.file_path);

      // Finir la progression proprement
      setProgress(100);
      setTimeout(() => setShowImage(true), 100);
      
    } catch (err) {
      console.error("Erreur suppression fond:", err);
      setProgress(0);
    } finally {
      setLoading(false);
    }
  };

  return { handleRemoveBg };
}


// telechargement
interface DetailTelechargement {
  result: string | null
}

export function telechargement({ result }: DetailTelechargement) {
  const handleDownload = () => {
    if (!result) return;

    fetch(result)
      .then(res => res.blob())
      .then(blob => {
        const link = document.createElement("a");
        link.href = window.URL.createObjectURL(blob);
        link.download = "image_sans_fond.png";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        window.URL.revokeObjectURL(link.href);
      })
      .catch(err => console.error("Erreur téléchargement:", err));
  }
  return { handleDownload }
}