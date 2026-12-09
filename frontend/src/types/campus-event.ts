export type Category = "Seminer" | "Atölye" | "Söyleşi" | "Yarışma";

// API'den gelen etkinlik: _id ve owner backend'den, tarih GG-AA-YYYY
export interface CampusEvent {
  _id: string;
  owner: string;
  title: string;
  category: Category;
  capacity: number;
  date: string;
  time: string;
  location: string;
  description: string;
  image?: string;
}

// API'ye gönderilen gövde: _id ve owner yok (sahibi backend belirler)
export type EventBody = Omit<CampusEvent, "_id" | "owner" | "image">;

// Form verisi: input hep metin verir, tarih YYYY-AA-GG
export interface EventFormData {
  title: string;
  category: Category | "";
  capacity: string;
  date: string;
  time: string;
  location: string;
  description: string;
  image?: string;
}

// Her alana en fazla bir hata mesajı
export type EventFormErrors = Partial<Record<keyof EventFormData, string>>;
