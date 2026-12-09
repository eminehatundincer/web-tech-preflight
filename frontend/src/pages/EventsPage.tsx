import { useEffect, useState } from "react";
import type { CampusEvent, Category } from "../types/campus-event";
import { useEvents } from "../context/EventsContext";
import { getEvents } from "../api/event-service";
import { getErrorMessage } from "../api/client";
import EventFilter from "../components/events/EventFilter";
import EventList from "../components/events/EventList";

function EventsPage() {
  const { events } = useEvents();
  // Arama ve kategori state'leri bu sayfanın içinde
  const [searchText, setSearchText] = useState("");
  const [category, setCategory] = useState<Category | "">("");
  const [list, setList] = useState<CampusEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Arama ya da kategori değişince getEvents yeniden çağrılır; süzmeyi backend yapar
  useEffect(() => {
    let ignore = false; // eski isteğin yanıtı yenisinin üstüne yazılmasın
    setLoading(true);
    setError("");
    getEvents({ search: searchText.trim(), category })
      .then((data) => { if (!ignore) setList(data); })
      .catch((err) => { if (!ignore) setError(getErrorMessage(err)); })
      .finally(() => { if (!ignore) setLoading(false); });
    return () => { ignore = true; };
  }, [searchText, category]);

  // Kategori seçenekleri tam listeden üretilir (her kategori bir kez)
  const categories = [...new Set(events.map((e) => e.category))];
  const filtering = searchText.trim() !== "" || category !== "";

  return (
    <>
      <EventFilter
        searchText={searchText}
        category={category}
        categories={categories}
        onSearchChange={setSearchText}
        onCategoryChange={setCategory}
      />
      {loading ? (
        <p className="sonuc">Yükleniyor…</p>
      ) : error ? (
        <p className="hata-kutusu" role="alert">{error}</p>
      ) : (
        <>
          {list.length > 0 && <p>{list.length} etkinlik listeleniyor.</p>}
          <EventList
            events={list}
            emptyText={filtering ? "Aramanıza uygun etkinlik bulunamadı." : "Henüz etkinlik yok."}
          />
        </>
      )}
    </>
  );
}

export default EventsPage;
