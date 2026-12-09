import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import type { CampusEvent } from "../types/campus-event";
import { getUpcomingEvents } from "../api/event-service";
import { getErrorMessage } from "../api/client";
import EventList from "../components/events/EventList";

function HomePage() {
  const [upcoming, setUpcoming] = useState<CampusEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Yaklaşanlar /events/upcoming'ten gelir (tarihe göre sıralı)
  useEffect(() => {
    getUpcomingEvents()
      .then((list) => setUpcoming(list))
      .catch((err) => setError(getErrorMessage(err)))
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      <h2 className="bolum-baslik">Yaklaşan 2 Etkinlik</h2>
      {loading ? (
        <p className="sonuc">Yükleniyor…</p>
      ) : error ? (
        <p className="hata-kutusu" role="alert">{error}</p>
      ) : (
        <EventList events={upcoming.slice(0, 2)} emptyText="Henüz etkinlik yok." />
      )}
      <Link className="buton" to="/events">Tüm etkinlikleri gör →</Link>
    </>
  );
}

export default HomePage;
