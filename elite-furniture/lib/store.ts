export const STORE = {
  name: "Elite Furniture",

  // Contact
  phoneE164: "+15134295011",
  phoneDisplay: "(513) 429‑5011",
  smsE164: "+15134295011",

  // Location
  addressLine1: "1834 E Seymour Ave",
  city: "Cincinnati",
  state: "OH",
  zip: "45237",

  // A stable, no-login URL that opens Google Maps with the business query.
  // If you later find your exact Google Business Profile link, replace this.
  googleMapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Elite%20Furniture%201834%20E%20Seymour%20Ave%20Cincinnati%20OH%2045237",

  // Financing (Koalafi)
  financingApplicationUrl:
    "http://dealer.koalafi.com/ApplicationForm/IntroScreen?publicStoreId=8a162c3a-4b47-463d-ba0b-a583a5698c0f&cm=Copy",

  // Marketing flags / claims
  // IMPORTANT: Only enable claims that are accurate for your store.
  isAshleyAuthorizedDealer: true,
} as const;

export const STORE_ADDRESS_SINGLE_LINE = `${STORE.addressLine1}, ${STORE.city}, ${STORE.state} ${STORE.zip}`;
