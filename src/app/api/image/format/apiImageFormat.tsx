import localhost from "../../../localhost/localhost";

export const Convertformat = async (
    files: File[],
    targetFormat: string
): Promise<string[]> => {
    const formData = new FormData();

    // Ajouter les fichiers
    files.forEach((file) => formData.append("files", file));

    // Ajouter le format cible
    formData.append("target_format", targetFormat);

    // Appel API
    const response = await localhost.post<{ file_path?: string; file_paths?: string[] }>(
        "/images/format",
        formData,
        { headers: { "Content-Type": "multipart/form-data" }, responseType: "json" }
    );

    // Le backend renvoie :
    // - soit { file_path: "/static/images/format/img.png" }
    // - soit { file_paths: ["..."] } si plusieurs fichiers

    if (response.data.file_paths) {
        return response.data.file_paths;
    } else if (response.data.file_path) {
        return [response.data.file_path];
    } else {
        throw new Error("Aucun fichier renvoyé par le serveur.");
    }
};