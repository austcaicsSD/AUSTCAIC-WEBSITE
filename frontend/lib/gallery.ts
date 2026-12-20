/** Read-side helpers for the public gallery. Pure: nothing here touches the database. */

export type GalleryPhotoInput = {
  id: string;
  title: string;
  description: string | null;
  momentDate: Date;
  imageUrl: string | null;
};

export type GalleryPhoto = {
  id: string;
  src: string;
  caption: string | null;
};

export type GalleryEvent = {
  key: string;
  title: string;
  date: string;
  photos: GalleryPhoto[];
};

const UNTITLED = "Club Moments";

// momentDate is a calendar day stored as UTC midnight, so it is read as UTC.
const monthFormat = new Intl.DateTimeFormat("en-US", {
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

/**
 * Gallery moments carry no event id, so photos belong to the same event when
 * they share a title (ignoring case and spacing) within the same month. The
 * month keeps a recurring title, such as a yearly carnival, in separate events.
 * Events and their photos keep the order of the input.
 */
export function groupByEvent(moments: GalleryPhotoInput[]): GalleryEvent[] {
  const events = new Map<string, GalleryEvent>();

  for (const moment of moments) {
    if (!moment.imageUrl) continue;

    const title = moment.title.trim().replace(/\s+/g, " ") || UNTITLED;
    const key = `${moment.momentDate.toISOString().slice(0, 7)}:${title.toLowerCase()}`;

    let event = events.get(key);
    if (!event) {
      event = { key, title, date: monthFormat.format(moment.momentDate), photos: [] };
      events.set(key, event);
    }
    event.photos.push({
      id: moment.id,
      src: moment.imageUrl,
      caption: moment.description?.trim() || null,
    });
  }

  return [...events.values()];
}
