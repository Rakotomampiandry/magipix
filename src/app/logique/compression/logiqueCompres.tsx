import { compressionImages } from "../../api/image/compression/apiImageCompression";
import { BASE_URL } from "../../localhost/localhost";
import JSZip from "jszip";

// recuperation du photo depuis input multiple
interface detailInput {
    setFiles: (files: File[]) => void;
    setResults: (values: (string | null)[]) => void;
    setPreviews: (values: string[]) => void;
    setInfos: (infos: {type: string; taille: string}[]) => void;
}

export function inpute({ setFiles, setResults, setPreviews, setInfos }: detailInput) {
    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const selectedFiles = event.target.files ? Array.from(event.target.files) : [];

        if (selectedFiles.length > 0) {
            setFiles(selectedFiles);

            const previews: string[] = [];
            const results: (string | null)[] = [];
            const infos: {type: string; taille: string}[] = [];

            selectedFiles.forEach((file) => {
                const reader = new FileReader();
                reader.onloadend = () => {
                    previews.push(reader.result as string);
                    results.push(null);

                    //recuperattion du type et taille d'image
                    const tailleko = (file.size/1024/1024).toFixed(2) + " Mo"
                    infos.push({type: file.type, taille: tailleko})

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
interface DetailBackend {
  files: File[] | null;
  setResults: (values: string[]) => void;
}

export function backendCompress({ files, setResults }: DetailBackend) {
  const handleCompress = async () => {
    if (!files) return;
    try {
      const filePaths = await compressionImages(files);

      // Si le backend renvoie un ZIP
      if (filePaths.length === 1 && filePaths[0].endsWith(".zip")) {
        const zipUrl = `${BASE_URL}${filePaths[0]}`;
        const response = await fetch(zipUrl);
        const blob = await response.blob();

        const zip = await JSZip.loadAsync(blob);

        const imageUrls: string[] = [];
        for (const filename of Object.keys(zip.files)) {
          const file = zip.files[filename];
          if (!file) continue;

          // Extraire chaque fichier image
          const content = await file.async("blob");
          const url = URL.createObjectURL(content);
          imageUrls.push(url);
        }

        setResults(imageUrls);
      } else {
        // Sinon ce sont juste des images
        setResults(filePaths.map(path => `${BASE_URL}${path}`));
      }

    } catch (err) {
      console.error("Erreur compression:", err);
    }
  };
  return { handleCompress };
}


//telechargement du resultat
interface DetailTelechargement{
    results: (string | null)[]
}

export function telechargement({ results }: DetailTelechargement) {
  const handleDownload = async () => {
    if (!results || results.length === 0) return;

    // Cas 1 : un seul fichier → téléchargement direct
    if (results.length === 1 && results[0]) {
      const fileName = results[0].split("/").pop() || "image.png";
      try {
        const res = await fetch(results[0]);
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
      for (let i = 0; i < results.length; i++) {
        const fileUrl = results[i];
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