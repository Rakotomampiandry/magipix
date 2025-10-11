import localhost from "../../../localhost/localhost";

export const compressionVideos = async (files: File[], quality = 85): Promise<string[]> => {
  try {
    // Vérification : aucun fichier sélectionné
    if (!files || files.length === 0) {
      throw new Error("Aucun fichier vidéo sélectionné.");
    }

    const formData = new FormData();
    files.forEach((file) => formData.append("files", file));
    formData.append("quality", quality.toString());

    //Envoi vers ton backend /videos/compress
    const response = await localhost.post<{ file_paths: string[] }>(
      "/videos/compress",
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );

    // Vérification que la réponse contient bien les fichiers
    if (!response.data || !response.data.file_paths) {
      throw new Error("Réponse invalide du serveur.");
    }

    const filePaths = response.data.file_paths;

    //Si plusieurs vidéos ont été compressées et mises en ZIP,
    // on renvoie quand même le tableau (souvent un seul lien ZIP)
    return Array.isArray(filePaths) ? filePaths : [filePaths];
  } catch (error: any) {
    console.error("Erreur dans compressionVideos:", error);
    throw new Error(
      error.response?.data?.message ||
        "Erreur lors de la compression des vidéos. Vérifie ta connexion ou réessaie plus tard."
    );
  }
};