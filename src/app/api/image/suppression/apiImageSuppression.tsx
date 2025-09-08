import localhost from "../../../localhost/localhost";

interface RemoveBgResponse {
  file_path: string;
}

//Supression d'arriere plan
export const removeBg = async (file: File): Promise<RemoveBgResponse> => {
  const formData = new FormData();
  formData.append('file', file); // nom du paramètre = celui attendu par FastAPI

  const response = await localhost.post<RemoveBgResponse>('/images/remove-bg', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });

  return response.data;
};