import { compressionImages } from "../../api/image/compression/apiImageCompression";
import { BASE_URL } from "../../localhost/localhost";
import JSZip from "jszip";

// recuperation du photo depuis input multiple
interface detailInput {
  setFiles: (files: File[]) => void;
  setResults: (values: (string | null)[]) => void;
  setPreviews: (values: string[]) => void;
  setInfos: (infos: { type: string; taille: string }[]) => void;
}

export function inpute({ setFiles, setResults, setPreviews, setInfos }: detailInput) {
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
          }

        };
        reader.readAsDataURL(file);
      });
    }
  };

  return { handleFileChange };
}


// Traitement Backend et affichage du resiultat 
interface ImageInfo {
  url: string;
  type: string;
  taille: string;
}

interface DetailBackend {
  files: File[] | null;
  setResultas: (values: ImageInfo[]) => void; // tableau d'infos complètes
}

export function backendCompress({ files, setResultas }: DetailBackend) {
  const handleCompress = async () => {
    if (!files) return;
    try {
      const filePaths = await compressionImages(files);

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

          // Extraire chaque fichier image en blob
          const content = await file.async("blob");
          const url = URL.createObjectURL(content);

          const taille = (content.size / 1024 / 1024).toFixed(2) + " Mo";

          imageInfos.push({
            url,
            type: content.type.split("/")[1] || content.type,
            taille,
          });
        }
      } else {
        // Sinon ce sont juste des images directes
        for (const path of filePaths) {
          const fullUrl = `${BASE_URL}${path}`;

          const response = await fetch(fullUrl);
          const blob = await response.blob();

          const taille = (blob.size / 1024/1024).toFixed(2) + " Mo";

          imageInfos.push({
            url: fullUrl,
            type: blob.type.split("/")[1] || blob.type,
            taille,
          });
        }
      }

      setResultas(imageInfos);
    } catch (err) {
      console.error("Erreur compression:", err);
    }
  };
  return { handleCompress };
}


//telechargement du resultat
interface TelechargeImageInfo {
  url: string | null;
  type: string;
  taille: string;
}

interface DetailTelechargement {
  resultas: TelechargeImageInfo[];
}

export function telechargement({ resultas }: DetailTelechargement) {
  const handleDownload = async () => {
    if (!resultas || resultas.length === 0) return;

    // Cas 1 : un seul fichier → téléchargement direct
    if (resultas.length === 1 && resultas[0].url) {
      const fileUrl = resultas[0].url;
      const fileName = fileUrl.split("/").pop() || "image.png";

      try {
        const res = await fetch(fileUrl);
        const blob = await res.blob();

        const link = document.createElement("a");
        link.href = window.URL.createObjectURL(blob);
        link.download = fileName;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        window.URL.revokeObjectURL(link.href);
      } catch (err) {
        console.error("Erreur téléchargement:", err);
      }
      return;
    }

    // Cas 2 : plusieurs fichiers → créer un ZIP
    const zip = new JSZip();

    try {
      for (let i = 0; i < resultas.length; i++) {
        const fileUrl = resultas[i].url;
        if (!fileUrl) continue;

        const res = await fetch(fileUrl);
        const blob = await res.blob();

        const fileName = fileUrl.split("/").pop() || `file_${i + 1}.png`;
        zip.file(fileName, blob);
      }

      const zipBlob = await zip.generateAsync({ type: "blob" });

      const link = document.createElement("a");
      link.href = window.URL.createObjectURL(zipBlob);
      link.download = "compressed_images.zip";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(link.href);
    } catch (err) {
      console.error("Erreur création ZIP:", err);
    }
  };

  return { handleDownload };
}