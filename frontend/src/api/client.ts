import axios from "axios";

// Tek ortak istemci: adres yalnızca .env'den gelir
export const client = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
});

// Her istekten hemen önce: token varsa Authorization başlığına yaz
client.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Yakalanan hatayı kullanıcıya gösterilecek tek cümleye çevirir
export function getErrorMessage(error: unknown): string {
  if (!axios.isAxiosError(error)) return "Beklenmeyen bir hata oluştu.";
  if (!error.response) return "Sunucuya ulaşılamadı.";
  const status = error.response.status;
  if (status === 401) return "Giriş yapmalısınız.";
  if (status === 403) return "Bu etkinlik size ait değil.";
  if (status === 404) return "Kayıt bulunamadı.";
  return error.response.data?.error?.message ?? "Beklenmeyen bir hata oluştu.";
}

// catch içinde durum koduna ulaşmak için
export function getStatus(error: unknown): number | undefined {
  return axios.isAxiosError(error) ? error.response?.status : undefined;
}
