import JSZip from "jszip";
import { BASE_URL } from "../../localhost/localhost";
import { compressionVideos } from "../../api/video/compression/apiVideoCompression";

// récupération des vidéos depuis un input multiple
interface DetailInput {
  setFilesV: (files: File[]) => void;
  setResultsV: (values: (string | null)[]) => void;
  setPreviewsV: (values: string[]) => void;
  setInfosV: (infos: { type: string; taille: string; duree?: string }[]) => void;
}

export function inputVideo({ setFilesV, setResultsV, setPreviewsV, setInfosV }: DetailInput) {
  const handleFileChangeVideos = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = event.target.files ? Array.from(event.target.files) : [];

    if (selectedFiles.length > 0) {
      setFilesV(selectedFiles);

      const previews: string[] = [];
      const results: (string | null)[] = [];
      const infos: { type: string; taille: string; duree?: string }[] = [];

      selectedFiles.forEach((file) => {
        // Vérification du type vidéo
        if (!file.type.startsWith("video/")) {
          console.warn(`⚠️ Le fichier ${file.name} n'est pas une vidéo.`);
          return;
        }

        const reader = new FileReader();
        reader.onloadend = () => {
          const videoUrl = reader.result as string;

          // Création d'un élément vidéo temporaire pour récupérer la durée
          const videoElement = document.createElement("video");
          videoElement.src = videoUrl;

          videoElement.onloadedmetadata = () => {
            const dureeSec = videoElement.duration;
            const minutes = Math.floor(dureeSec / 60);
            const secondes = Math.floor(dureeSec % 60);
            const dureeFormatee = `${minutes}min ${secondes}s`;

            const tailleMo = (file.size / 1024 / 1024).toFixed(2) + " Mo";

            previews.push(videoUrl);
            results.push(null);
            infos.push({
              type: file.type,
              taille: tailleMo,
              duree: dureeFormatee,
            });

            // Quand toutes les vidéos sont traitées
            if (previews.length === selectedFiles.length) {
              setPreviewsV(previews);
              setResultsV(results);
              setInfosV(infos);
            }
          };
        };

        reader.readAsDataURL(file);
      });
    }
  };

  return { handleFileChangeVideos };
}

// traitement du backend
interface VideoInfo {
  url: string;
  type: string;
  taille: string;
  duree?: string;
}

interface DetailBackendVideo {
  filesV: File[] | null;
  setResultaV: (values: VideoInfo[]) => void;
  setLoading: (value: boolean) => void;
  setProgress: (value: number) => void;
  setShowImage: (value: boolean) => void; 
}

export function backendCompressVideo({
  filesV,
  setResultaV,
  setLoading,
  setProgress,
  setShowImage,
}: DetailBackendVideo) {
  const handleCompressV = async () => {
    if (!filesV || filesV.length === 0) return;

    setLoading(true);
    setProgress(0);
    setShowImage(false);

    try {
      // 🔹 Simulation de progression fluide (upload/travail)
      for (let i = 0; i <= 99; i += 1) {
        await new Promise((res) => setTimeout(res, 100));
        setProgress(i);
      }

      const filePaths = await compressionVideos(filesV);
      const videoInfos: VideoInfo[] = [];

      for (const path of filePaths) {
        const fullUrl = `${BASE_URL}${path}`;
        const response = await fetch(fullUrl);
        const blob = await response.blob();
        const url = URL.createObjectURL(blob);

        const taille = (blob.size / 1024 / 1024).toFixed(2) + " Mo";

        // 🔹 Calculer la durée de la vidéo
        const duree = await new Promise<string>((resolve) => {
          const videoEl = document.createElement("video");
          videoEl.src = url;
          videoEl.onloadedmetadata = () => {
            const minutes = Math.floor(videoEl.duration / 60);
            const secondes = Math.floor(videoEl.duration % 60);
            resolve(`${minutes}min ${secondes}s`);
          };
        });

        videoInfos.push({
          url,
          type: blob.type.split("/")[1] || blob.type,
          taille,
          duree,
        });
      }

      setResultaV(videoInfos);

      // 🔹 Télécharger automatiquement la première vidéo compressée
      if (videoInfos.length > 0) {
        const firstVideo = videoInfos[0];
        downloadSingleVideo(firstVideo.url, `video_compressée.${firstVideo.type}`);
      }

      // 🔹 Finir la progression et afficher
      setProgress(100);
      setTimeout(() => setShowImage(true), 150);
    } catch (err) {
      console.error("Erreur compression vidéo :", err);
      setProgress(0);
    } finally {
      setLoading(false);
    }
  };

  return { handleCompressV };
}

// Fonction de téléchargement
export async function downloadSingleVideo(url: string, filename: string) {
  try {
    const response = await fetch(url);
    const blob = await response.blob();
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  } catch (err) {
    console.error("Erreur lors du téléchargement :", err);
  }
}