import { createContext, useContext, useEffect, useState } from "react";
import type { ReactNode } from "react";
import type { CampusEvent, Category, EventBody, EventFormData } from "../types/campus-event";
import * as eventService from "../api/event-service";
import { getErrorMessage } from "../api/client";
import { toApiDate } from "../utils/format-date";

interface EventsContextValue {
  events: CampusEvent[];
  loading: boolean;
  error: string;
  addEvent: (data: EventFormData) => Promise<void>;
  updateEvent: (id: string, data: EventFormData) => Promise<void>;
  deleteEvent: (id: string) => Promise<void>;
}

const EventsContext = createContext<EventsContextValue | null>(null);

// toBody: form verisini API'nin beklediği gövdeye çevirir (owner yok)
function toBody(data: EventFormData): EventBody {
  return {
    title: data.title.trim(),
    category: data.category as Category,
    capacity: Number(data.capacity),
    date: toApiDate(data.date),
    time: data.time,
    location: data.location.trim(),
    description: data.description.trim(),
  };
}

export function EventsProvider({ children }: { children: ReactNode }) {
  const [events, setEvents] = useState<CampusEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // İlk açılışta bir kez listeyi API'den iste
  useEffect(() => {
    eventService.getEvents()
      .then((list) => setEvents(list))
      .catch((err) => setError(getErrorMessage(err)))
      .finally(() => setLoading(false));
  }, []);

  // Ekle: önce API, sonra backend'in yanıtı listeye
  async function addEvent(data: EventFormData) {
    const created = await eventService.createEvent(toBody(data));
    setEvents((prev) => [...prev, created]);
  }

  // Güncelle: önce API, sonra eskisi yenisiyle değişir
  async function updateEvent(id: string, data: EventFormData) {
    const updated = await eventService.updateEvent(id, toBody(data));
    setEvents((prev) => prev.map((e) => (e._id === id ? updated : e)));
  }

  // Sil: önce API, başarılıysa listeden çıkar
  async function deleteEvent(id: string) {
    await eventService.deleteEvent(id);
    setEvents((prev) => prev.filter((e) => e._id !== id));
  }

  return (
    <EventsContext.Provider value={{ events, loading, error, addEvent, updateEvent, deleteEvent }}>
      {children}
    </EventsContext.Provider>
  );
}

export function useEvents() {
  const value = useContext(EventsContext);
  if (value === null) throw new Error("Provider yok");
  return value;
}
