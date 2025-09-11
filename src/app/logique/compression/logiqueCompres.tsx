import { compressionImages } from "../../api/image/compression/apiImageCompression";
import { BASE_URL } from "../../localhost/localhost";

// recuperation du photo depuis input multiple
interface detailInput {
    setFiles: (files: File[]) => void;
    setResults: (values: (string | null)[]) => void;
    setPreviews: (values: string[]) => void;
}

export function inpute({ setFiles, setResults, setPreviews }: detailInput) {
    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const selectedFiles = event.target.files ? Array.from(event.target.files) : [];

        if (selectedFiles.length > 0) {
            setFiles(selectedFiles);

            const previews: string[] = [];
            const results: (string | null)[] = [];

            selectedFiles.forEach((file) => {
                const reader = new FileReader();
                reader.onloadend = () => {
                    previews.push(reader.result as string);
                    results.push(null);

                    // quand toutes les lectures sont finies, on met à jour le state
                    if (previews.length === selectedFiles.length) {
                        setPreviews(previews);
                        setResults(results);
                    }
                };
                reader.readAsDataURL(file);
            });
        }
    };

    return { handleFileChange };
}

// Traitement Backend 
interface DetailBackend {
  files: File[] | null;
  setResults: (values: (string | null)[]) => void;
}

export function backendCompress({ files, setResults }: DetailBackend) {
  const handleCompress = async () => {
    if (!files) return;
    try {
      const filePaths = await compressionImages(files); 
      setResults(filePaths.map(path => `${BASE_URL}${path}`)); // tableau de résultats
      console.log("file_paths:", filePaths);
    } catch (err) {
      console.error("Erreur compression:", err);
    }
  };
  return { handleCompress };
}