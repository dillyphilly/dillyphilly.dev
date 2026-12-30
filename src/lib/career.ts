import { getCollection } from "astro:content";

// Collections come back sorted by id, so each one needs its real order restored.

const started = (monthYear: string) => new Date(`1 ${monthYear}`).getTime();

export async function getJobs() {
  return (await getCollection("experience")).sort(
    (a, b) => started(b.data.roles[0]!.start) - started(a.data.roles[0]!.start),
  );
}

export async function getEarlier() {
  return (await getCollection("earlier")).sort((a, b) => a.data.order - b.data.order);
}

export async function getCommunity() {
  return (await getCollection("community")).sort((a, b) => a.data.order - b.data.order);
}
