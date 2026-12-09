import { Link } from "react-router-dom";
import type { CampusEvent } from "../../types/campus-event";
import { formatDate, toInputDate } from "../../utils/format-date";

interface EventDetailProps {
  event: CampusEvent;
  canEdit: boolean; // giriş yapan kullanıcı sahibi mi?
}

// Sadece çizer: useParams yok, useEvents yok
function EventDetail({ event, canEdit }: EventDetailProps) {
  return (
    <article className="detay">
      <div className="detay-ust">
        {event.image && (
          <figure>
            <img src={event.image} alt={`${event.title} afişi`} />
            <figcaption>{event.title} afişi</figcaption>
          </figure>
        )}
        <section className="kunye">
          <h2>Etkinlik Künyesi</h2>
          <dl>
            <dt>Tarih</dt>
            <dd><time dateTime={`${toInputDate(event.date)}T${event.time}`}>{formatDate(event.date)}, {event.time}</time></dd>
            <dt>Yer</dt>
            <dd>{event.location}</dd>
            <dt>Kategori</dt>
            <dd>{event.category}</dd>
            <dt>Kontenjan</dt>
            <dd>{event.capacity} kişi</dd>
          </dl>
        </section>
      </div>

      <h2>Açıklama</h2>
      <p>{event.description}</p>

      <p>
        <Link className="buton" to="/events">← Listeye dön</Link>
        {canEdit && <Link className="buton" to={`/admin/${event._id}/edit`}>Bu etkinliği güncelle</Link>}
      </p>
    </article>
  );
}

export default EventDetail;
