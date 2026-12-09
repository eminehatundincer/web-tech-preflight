import { client } from "./client";
import type { CampusEvent, Category, EventBody } from "../types/campus-event";

export interface EventQuery {
  search?: string;
  category?: Category | "";
}

// GET /events?search=…&category=… (boş değerler gönderilmez)
export async function getEvents(query: EventQuery = {}) {
  const params: Record<string, string> = {};
  if (query.search) params.search = query.search;
  if (query.category) params.category = query.category;
  const res = await client.get<CampusEvent[]>("/events", { params });
  return res.data;
}

export async function getUpcomingEvents() {
  const res = await client.get<CampusEvent[]>("/events/upcoming");
  return res.data;
}

export async function getEventById(id: string) {
  const res = await client.get<CampusEvent>(`/events/${id}`);
  return res.data;
}

export async function createEvent(body: EventBody) {
  const res = await client.post<CampusEvent>("/events", body);
  return res.data;
}

export async function updateEvent(id: string, body: EventBody) {
  const res = await client.patch<CampusEvent>(`/events/${id}`, body);
  return res.data;
}

export async function deleteEvent(id: string) {
  await client.delete(`/events/${id}`);
}
