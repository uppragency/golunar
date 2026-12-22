/**
 * Recenzii reale ale clienților (copiate de pe Google, cu acordul lor). Lista goală = nicio secțiune și niciun rating în schema.
 * Regula Google: ratingul din schema trebuie să corespundă recenziilor afișate pe pagină, deci le adaugi doar aici.
 */
export type Review = { author: string; company?: string; badge?: string; service?: string; rating: 1 | 2 | 3 | 4 | 5; text: string; date: string /* YYYY-MM-DD */ };

export const REVIEWS: Review[] = [
  {
    author: "Catalina Dumitrascu",
    badge: "Local Guide",
    service: "Google Ads",
    rating: 5,
    date: "2026-12-22",
    text: "Nu am nimic de reproșat, tot ce am discutat a fost implementat rapid și am avut rezultate foarte bune. Ce mi-a plăcut foarte tare a fost modul în care am comunicat și felul în care am fost consiliată. Recomand și cu siguranță vom mai colabora pe viitor.",
  },
];

/** Linkul public spre recenziile Google ale LUNAR (Google Business Profile). */
export const GOOGLE_REVIEWS_URL = "https://www.google.com/maps/place/?q=place_id:ChIJdcA5_4oBskARvd7kjmceFIc";
/** Link direct către formularul de recenzie Google. */
export const GOOGLE_WRITE_REVIEW_URL = "https://search.google.com/local/writereview?placeid=ChIJdcA5_4oBskARvd7kjmceFIc";

export const ratingSummary = () => {
  if (!REVIEWS.length) return null;
  const avg = REVIEWS.reduce((a, r) => a + r.rating, 0) / REVIEWS.length;
  return { value: Math.round(avg * 10) / 10, count: REVIEWS.length };
};
