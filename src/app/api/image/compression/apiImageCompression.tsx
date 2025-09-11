import localhost from "../../../localhost/localhost";

export const compressionImages = async (files: File[], quality = 85): Promise<string[]> => {
  const formData = new FormData();
  files.forEach(file => formData.append("files", file));
  formData.append("quality", quality.toString());

  const response = await localhost.post<{ file_paths: string[] }>(
    "/images/compress",
    formData,
    { headers: { "Content-Type": "multipart/form-data" } }
  );

  return response.data.file_paths; // toujours un tableau
};
