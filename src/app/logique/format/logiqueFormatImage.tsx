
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
export function Backend(){

}

// Télechargement du resultat
export function Download(){

}