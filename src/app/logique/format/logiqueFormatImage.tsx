import JSZip from "jszip";
import { Convertformat } from "../../api/image/format/apiImageFormat";
import { BASE_URL } from "../../localhost/localhost";
import { saveAs } from "file-saver";

// recuperation du photo depuis input multiple
interface detailInput {
  setFiles: (files: File[]) => void;
  setResults: (values: (string | null)[]) => void;
  setPreviews: (values: string[]) => void;
  setInfos: (infos: { type: string; taille: string }[]) => void;
  setMivoha: (value: boolean) => void;
}

export function inpute({ setFiles, setResults, setPreviews, setInfos, setMivoha }: detailInput) {
  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = event.target.files ? Array.from(event.target.files) : [];

    if (selectedFiles.length > 0) {
      setFiles(selectedFiles);

      const previews: string[] = [];
      const results: (string | null)[] = [];
      const infos: { type: string; taille: string }[] = [];

      selectedFiles.forEach((file) => {
        const reader = new FileReader();
        reader.onloadend = () => {
          previews.push(reader.result as string);
          results.push(null);

          //recuperattion du type et taille d'image
          const tailleko = (file.size / 1024 / 1024).toFixed(2) + " Mo"
          infos.push({ type: file.type, taille: tailleko })

          // quand toutes les lectures sont finies, on met à jour le state
          if (previews.length === selectedFiles.length) {
            setPreviews(previews);
            setResults(results);
            setInfos(infos)
            setMivoha(true)
          }

        };
        reader.readAsDataURL(file);
      });
    }
  };

  return { handleFileChange };
}


// Traitement backend
interface ImageInfo {
  url: string;
  type: string;
  taille: string;
}

interface DetailBackend {
  files: File[] | null;
  targetFormat: string;
  setResultas: (values: ImageInfo[]) => void;
  setLoading: (value: boolean) => void;
  setProgress: (value: number) => void;
  setShowImage: (value: boolean) => void;
  setOuvertM: (value: boolean) => void;
}

export function backendFormat({files, targetFormat, setResultas, setProgress, setShowImage, setLoading, setOuvertM}: DetailBackend) {
  const handleFormat = async () => {
    
    if (!files) return;
    setLoading(true);
    setProgress(0);
    setShowImage(false);

    try {
      // Simulation fluide de la progression (0 → 99%)
      for (let i = 0; i <= 99; i += 1) {
        await new Promise((res) => setTimeout(res, 5));
        setProgress(i);
      }

      // Appel du backend pour le changement de format
      const filePaths = await Convertformat(files, targetFormat);
      const imageInfos: ImageInfo[] = [];

      // Si le backend renvoie un ZIP
      if (filePaths.length === 1 && filePaths[0].endsWith(".zip")) {
        const zipUrl = `${BASE_URL}${filePaths[0]}`;
        const response = await fetch(zipUrl);
        const blob = await response.blob();

        const zip = await JSZip.loadAsync(blob);

        for (const filename of Object.keys(zip.files)) {
          const file = zip.files[filename];
          if (!file) continue;

          const content = await file.async("blob");
          const url = URL.createObjectURL(content);

          const taille = (content.size / 1024 / 1024).toFixed(2) + " Mo";

          imageInfos.push({
            url,
            type: targetFormat,
            taille,
          });
        }
      } else {
        // Sinon ce sont des images directes
        for (const path of filePaths) {
          const fullUrl = `${BASE_URL}${path}`;
          const response = await fetch(fullUrl);
          const blob = await response.blob();

          const taille = (blob.size / 1024 / 1024).toFixed(2) + " Mo";

          imageInfos.push({
            url: fullUrl,
            type: targetFormat,
            taille,
          });
        }
      }

      // Mettre les résultats dans le state
      setResultas(imageInfos);

      setProgress(100);
      setTimeout(() => setShowImage(true), 100);

      // Vérifie si c’est un fichier HEIF
      const contientHEIF = imageInfos.some((img) => img.type.toLowerCase() === "heif");
      if (contientHEIF) {
        setTimeout(() => setOuvertM(true), 300);
      } else {
        setTimeout(() => setShowImage(true), 100);
      }

    } catch (err) {
      console.error("Erreur conversion :", err);
      setProgress(0);
    } finally {
      setLoading(false);
    }
  };

  return { handleFormat };
}

// Télechargement du resultat
interface ImageInfo {
  url: string;
  type: string;
  taille: string;
}

export function DownloadFormat(resultas: ImageInfo[]) {
  const handleDownload = async () => {
    if (!resultas || resultas.length === 0) {
      alert("Aucun fichier à télécharger !");
      return;
    }

    // Un seul fichier
    if (resultas.length === 1) {
      const image = resultas[0];
      const response = await fetch(image.url);
      const blob = await response.blob();

      // 💡 sans file-saver
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = `image_convertie.${image.type}`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(a.href);
    }

    // Plusieurs fichiers → ZIP
    else {
      const JSZip = (await import("jszip")).default;
      const zip = new JSZip();

      for (let i = 0; i < resultas.length; i++) {
        const img = resultas[i];
        const response = await fetch(img.url);
        const blob = await response.blob();
        zip.file(`image_${i + 1}.${img.type}`, blob);
      }

      const content = await zip.generateAsync({ type: "blob" });

      // 💡 sans file-saver
      const url = URL.createObjectURL(content);
      const a = document.createElement("a");
      a.href = url;
      a.download = "images_converties.zip";
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    }
  };

  // ✅ retourne la fonction pour l’utiliser ailleurs
  return { handleDownload };
}