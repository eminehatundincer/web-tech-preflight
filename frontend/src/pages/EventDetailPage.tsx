import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import type { CampusEvent } from "../types/campus-event";
import { getEventById } from "../api/event-service";
import { getErrorMessage } from "../api/client";
import { useAuth } from "../context/AuthContext";
import EventDetail from "../components/events/EventDetail";

// Detay listeden bulunmaz: sayfa kendi verisini id ile API'den ister
function EventDetailPage() {
  const { id } = useParams();
  const { user } = useAuth();
  const [event, setEvent] = useState<CampusEvent | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);
    setError("");
    getEventById(id ?? "")
      .then((data) => setEvent(data))
      .catch((err) => setError(getErrorMessage(err))) // 404 → "Kayıt bulunamadı."
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <p className="sonuc">Yükleniyor…</p>;
  if (error || !event) return <p className="hata-kutusu" role="alert">{error}</p>;

  return (
    <>
      <EventDetail event={event} canEdit={user !== null && event.owner === user._id} />
    </>
  );
}

export default EventDetailPage;
