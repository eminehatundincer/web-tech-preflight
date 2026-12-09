import { useNavigate, useParams } from "react-router-dom";
import { useEvents } from "../context/EventsContext";
import { useAuth } from "../context/AuthContext";
import { findEventById } from "../utils/filter-events";
import { toInputDate } from "../utils/format-date";
import EventForm from "../components/forms/EventForm";
import NotFoundPage from "./NotFoundPage";

function EditEventPage() {
  const { id } = useParams();
  const { events, loading, error, updateEvent } = useEvents();
  const { user } = useAuth();
  const navigate = useNavigate();

  if (loading) return <p className="sonuc">Yükleniyor…</p>;
  if (error) return <p className="hata-kutusu" role="alert">{error}</p>;

  const event = findEventById(events, id ?? "");
  if (!event) return <NotFoundPage />;

  // Adres elle yazılsa da: sahibi değilse form yerine mesaj
  if (event.owner !== user?._id)
    return <p className="hata-kutusu" role="alert">Bu etkinlik size ait değil.</p>;

  return (
    <>
      <EventForm
        initialData={{
          title: event.title,
          category: event.category,
          capacity: String(event.capacity), // etkinlikte sayı, formda metin
          date: toInputDate(event.date), // API → kutu (YYYY-AA-GG)
          time: event.time,
          location: event.location,
          description: event.description,
        }}
        submitText="Güncelle"
        onSubmit={async (data) => {
          await updateEvent(event._id, data);
          navigate("/admin");
        }}
      />
    </>
  );
}

export default EditEventPage;
