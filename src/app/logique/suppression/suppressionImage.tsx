import { removeBg } from "../../api/image/suppression/apiImageSuppression";
import { BASE_URL } from "../../localhost/localhost";

//recuperation du image d'input et affichage sur img
interface Detail {
  setFile: (file: File) => void;
  setResult: (value: string | null) => void;
  setPreview: (value: string | null) => void;
}

export function input({ setFile, setResult, setPreview }: Detail) {
  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
        setResult(null); // réinitialiser l'image traitée
      };
      reader.readAsDataURL(selectedFile);
    }
  };

  return { handleFileChange };
}

// Traitement Backend 
interface DetailBackend {
  file: File | null;
  setResult: (value: string | null) => void;
}

export function backned({ file, setResult }: DetailBackend) {
  const handleRemoveBg = async () => {
    if (!file) return;
    try {
      const response = await removeBg(file);
      setResult(`${BASE_URL}${response.file_path}`)
      console.log("file_path:", response.file_path);
    } catch (err) {
      console.error("Erreur suppression fond:", err);
    }
  };
  return { handleRemoveBg }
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