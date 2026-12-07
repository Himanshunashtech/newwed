/**
 * ==============================================================================
 * WEDDING INVITATION DATA (EDITABLE PER SECTION)
 * ==============================================================================
 * Edit any section below to update text, dates, venues, photos, events, or wishes
 * across the entire React application.
 * ==============================================================================
 */

export const WEDDING_DATA = {
  // 0. Site URL for WhatsApp Link Previews (e.g. "https://your-wedding-site.com", leave "" for relative)
  siteUrl: "",

  // 1. 3D Pink Opening Envelope
  envelope: {
    initials: "", // Leave empty to auto-generate (e.g., "A&S"), or set custom initials
    coupleTitle: "", // Leave empty to auto-use "Bride & Groom", or set custom text
    hintText: "Tap the seal to open",
    openDurationMs: 2950,
    fadeMs: 900
  },

  // 2. Background Music
  music: {
    src: "/assets/media/radha-krishna.mp3"
  },

  // 3. Couple & Family Details
  bride: {
    name: "Anushka",
    parents: "D/O Mr. Rajesh & Mrs. Sunita Mehra"
  },
  groom: {
    name: "Shivam",
    parents: "S/O Mr. Arvind & Mrs. Kavita Malhotra"
  },

  // 4. Hero & Main Ceremony Details
  hero: {
    kicker: "Together with our families",
    ctaText: "Save the Date",
    backgroundImage: "/assets/images/hero-palace.jpg",
    bloomImage: "/assets/images/bougainvillea.webp"
  },

  wedding: {
    dateFormatted: "Sunday, 14 February 2027",
    cardDateDay: "14",
    cardDateSup: "th",
    cardDateRest: " February 2027",
    time: "6:30 PM",
    venueName: "Amrit Mahal Palace",
    venueAddress: "Amrit Mahal Palace, Jal Marg, Old City, Jaipur",
    googleMapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Amrit+Mahal+Palace%2C+Jal+Marg%2C+Jaipur",
    countdownTarget: "2027-02-14T18:30:00+05:30"
  },

  // 5. Invitation Card Text
  invite: {
    shlokaLine1: "वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ ।",
    shlokaLine2: "निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा ॥",
    overline: "With the blessings of the divine",
    kickerLine1: "we request the honour of your presence",
    kickerLine2: "at the wedding celebration of"
  },

  // 6. Events Schedule (5 Ceremonies)
  eventsSection: {
    title: "Our Events",
    subtitle: "A celebration journey, in five ceremonies"
  },
  events: [
    {
      id: "mehendi",
      side: "left",
      name: "Mehendi",
      day: "12",
      ord: "th",
      monthYear: " Feb 2027",
      time: "4:00 PM",
      venue: "Lotus Courtyard",
      note: "Greens & florals encouraged",
      image: "/assets/images/event-mehendi.webp",
      googleMapsUrl:
        "https://www.google.com/maps/search/?api=1&query=Amrit+Mahal+Palace%2C+Jal+Marg%2C+Jaipur"
    },
    {
      id: "haldi",
      side: "right",
      name: "Haldi",
      day: "13",
      ord: "th",
      monthYear: " Feb 2027",
      time: "10:00 AM",
      venue: "Poolside Courtyard",
      note: "Yellow & ivory tones",
      image: "/assets/images/event-haldi.webp",
      googleMapsUrl:
        "https://www.google.com/maps/search/?api=1&query=Amrit+Mahal+Palace%2C+Jal+Marg%2C+Jaipur"
    },
    {
      id: "sangeet",
      side: "left",
      name: "Sangeet",
      day: "13",
      ord: "th",
      monthYear: " Feb 2027",
      time: "7:30 PM",
      venue: "Royal Ballroom",
      note: "An evening of music and performances",
      image: "/assets/images/event-sangeet.webp",
      googleMapsUrl:
        "https://www.google.com/maps/search/?api=1&query=Amrit+Mahal+Palace%2C+Jal+Marg%2C+Jaipur"
    },
    {
      id: "shaadi",
      side: "right",
      name: "Shaadi",
      day: "14",
      ord: "th",
      monthYear: " Feb 2027",
      time: "6:30 PM",
      venue: "Garden Mandap",
      note: "Festive Indian — pastels, ivory & gold",
      image: "/assets/images/event-shaadi.webp",
      googleMapsUrl:
        "https://www.google.com/maps/search/?api=1&query=Amrit+Mahal+Palace%2C+Jal+Marg%2C+Jaipur"
    },
    {
      id: "reception",
      side: "left",
      name: "Reception",
      day: "15",
      ord: "th",
      monthYear: " Feb 2027",
      time: "7:30 PM",
      venue: "Palace Lawns",
      note: "Candlelit dinner and celebration",
      image: "/assets/images/event-reception.webp",
      googleMapsUrl:
        "https://www.google.com/maps/search/?api=1&query=Amrit+Mahal+Palace%2C+Jal+Marg%2C+Jaipur"
    }
  ],

  // 7. Photo Gallery
  gallerySection: {
    title: "Painted moments",
    subtitle: "A few pages from the album"
  },
  gallery: [
    {
      src: "/assets/images/scene-walking.jpg",
      caption: "Hand in hand"
    },
    {
      src: "/assets/images/scene-dancing.jpg",
      caption: "The first dance"
    },
    {
      src: "/assets/images/scene-hands.jpg",
      caption: "Henna and promises"
    },
    {
      src: "/assets/images/scene-balcony.jpg",
      caption: "Golden hour"
    }
  ],

  // 8. Countdown & Farewell
  countdown: {
    lead: "Counting Down to",
    forever: "Forever"
  },
  wishes: [
    "May your evenings always be unhurried.",
    "May the tea be hot and the arguments short.",
    "May you keep choosing each other.",
    "May your house be loud with the right people.",
    "May the monsoon always find you together."
  ],
  farewell: {
    line1: "Come early. Stay late.",
    line2: "Dance badly with us.",
    wishButtonText: "Release a wish lantern",
    signoffLead: "With all our love",
    familiesLabel: "& Our Families",
    madeWithText: "for our people",
    creditText: "Crafted with love for our wedding celebration."
  },

  // 10. Motion & Parallax Settings
  motion: {
    parallax: {
      background: 170,
      blooms: 70,
      content: -60,
      fadeOverPx: 520
    },
    wishMs: 7000
  }
};
