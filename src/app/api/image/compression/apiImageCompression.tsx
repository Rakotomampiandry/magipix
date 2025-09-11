import localhost from "../../../localhost/localhost";

// Backend peut renvoyer un seul fichier (image) OU un zip
interface CompressionResponse {
  file_paths: string[];
}

export const compressionImages = async (
  files: File[],
  quality = 85
): Promise<string[]> => {
  const formData = new FormData();
  files.forEach(file => formData.append("files", file));
  formData.append("quality", quality.toString());

  const response = await localhost.post<CompressionResponse>(
    "/images/compress",
    formData,
    { headers: { "Content-Type": "multipart/form-data" } }
  );

  return response.data.file_paths; // toujours un tableau
};