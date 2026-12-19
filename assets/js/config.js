/* ==========================================================================
   RHINISA BEAUTY SPA — SITE CONFIG
   Edit this one file to update prices, address, hours and gallery photos.
   (Phone / address / hours also appear as defaults in the HTML; this file
   overrides them on load for anything marked data-bind.)
   ========================================================================== */
window.RBS = {
  name: "Rhinisa Beauty Spa",
  tagline: "Mind. Body. Soul.",

  contact: {
    phoneDisplay: "+260 971 001 977",
    phoneTel: "+260971001977",
    whatsappNumber: "260971001977",
    // PROVISIONAL — confirm with the client before publishing
    addressLine: "Plot 17A Paselli Road",
    addressCity: "Lusaka, Zambia",
    addressConfirmed: false,
    mapsQuery: "Plot 17A Paselli Road, Lusaka, Zambia"
  },

  links: {
    instagram: "https://www.instagram.com/rhinisabeautyspa1/",
    facebook: "https://www.facebook.com/people/Rhinisa-Beauty-Spa/100054336918599/",
    booking: "https://rhinisabeautyspa1.setmore.com/"
  },

  // Opening hours (from their Setmore page). open/close in 24h decimal hours.
  hours: [
    { label: "Monday", day: 1, open: 8.5, close: 18 },
    { label: "Tuesday", day: 2, open: 8.5, close: 18 },
    { label: "Wednesday", day: 3, open: 8.5, close: 18 },
    { label: "Thursday", day: 4, open: 8.5, close: 18 },
    { label: "Friday", day: 5, open: 8.5, close: 18 },
    { label: "Saturday", day: 6, open: 8.5, close: 18 },
    { label: "Sunday", day: 0, open: null, close: null }
  ],

  // ------------------------------------------------------------------------
  // SERVICES — DEMONSTRATION PRICES (confirm with the client before launch)
  // price: number in Kwacha, or null => "Price on enquiry"
  // ------------------------------------------------------------------------
  categories: [
    { id: "nails", px: 16041437, cardPhoto: "assets/img/spaces/nail-desk.jpg", cardAlt: "Nail desk with polishes beneath a painting", title: "Nail Care", num: "01",
      blurb: "Polished hands, finished beautifully — from classic gel to the timeless French.",
      photo: "assets/img/spaces/nail-desk.jpg", art: "assets/img/art/nails.svg",
      alt: "The Rhinisa nail studio with cream chairs and a floral painting",
      items: [
        { name: "Gel Manicure", px: 3997386, price: 250, desc: "A glossy, long-wearing gel finish for tidy, polished nails." },
        { name: "Gentlemen's Manicure", px: 7755667, price: 150, desc: "Clean, groomed nails and hands — simple and refined." },
        { name: "Children's Manicure (ages 4–11)", px: 8652715, price: 150, desc: "A gentle, fun little manicure for young guests." },
        { name: "Full French Manicure", px: 13038494, price: 350, desc: "The classic French finish, carefully applied." }
      ] },
    { id: "facials", px: 9336031, cardPhoto: "assets/img/spaces/treatment-room-c.jpg", cardAlt: "Two treatment beds with green curtains", title: "Facial Treatments", num: "02",
      blurb: "Time out for your skin, in a calm, light-filled treatment room.",
      photo: "assets/img/spaces/treatment-room-a.jpg", art: "assets/img/art/facial.svg",
      alt: "A bright Rhinisa treatment room with a white bed and soft pink mat",
      items: [
        { name: "Express Facial", px: 11898946, price: 350, desc: "A quick, refreshing facial when time is short." },
        { name: "High Frequency Facial", px: 7216286, price: 350, desc: "A focused treatment to help clarify and refresh the skin." },
        { name: "Deluxe Facial", px: 15866041, price: 450, desc: "A fuller, more indulgent facial experience." },
        { name: "Microdermabrasion Facial", px: 20683630, price: 600, desc: "A resurfacing treatment for smoother-looking skin." }
      ] },
    { id: "pedicure", px: 15949785, cardPhoto: "assets/img/spaces/pedicure-b.jpg", cardAlt: "Grey spa pedicure chairs with sheer curtains", title: "Pedicure", num: "03",
      blurb: "Sink into the pedicure lounge and let your feet be pampered.",
      photo: "assets/img/spaces/pedicure-b.jpg", art: "assets/img/art/pedicure.svg",
      alt: "Grey spa pedicure chairs with sheer curtains",
      items: [
        { name: "Deluxe Pedicure", px: 15949785, price: 450, desc: "Soak, smooth and polish for soft, tidy feet." },
        { name: "Ingrown Pedicure", px: 5619459, price: 500, desc: "Careful, specialist attention for ingrown nails." }
      ] },
    { id: "enhancements", px: 17010955, title: "Nail Enhancements", num: "04",
      blurb: "Length, shape and design — built to suit you.",
      photo: "assets/img/spaces/nail-station-a.jpg", art: "assets/img/art/enhancements.svg",
      alt: "A nail technician station beside a bright window",
      note: "Listings indicate prices generally between K500 and K650. Final pricing is confirmed when you book.",
      items: [
        { name: "Acrylic Extensions", px: 17010955, price: null, desc: "Sculpted extensions for added length and strength." },
        { name: "Acrylgel Extensions", px: 16363470, price: null, desc: "A lightweight blend of acrylic and gel." },
        { name: "Gel Builder Extensions", px: 10609757, price: null, desc: "Flexible, natural-feeling gel builder enhancement." },
        { name: "Acrylic Ombre", px: 17471373, price: null, desc: "A soft blended colour fade on acrylic nails." },
        { name: "French Extensions", px: 12653044, price: null, desc: "Extensions finished with a classic French tip." },
        { name: "Nail Overlays", px: 6724543, price: null, desc: "A protective overlay to strengthen natural nails." },
        { name: "Refills", px: 4467861, price: null, desc: "Keep your enhancements fresh and well maintained." }
      ] },
    { id: "waxing", px: 6763116, cardPhoto: "assets/img/spaces/treatment-room-b.jpg", cardAlt: "Treatment bed beside a white floral artwork", title: "Waxing", num: "05",
      blurb: "Smooth, tidy results in a clean and private setting.",
      photo: "assets/img/spaces/treatment-room-b.jpg", art: "assets/img/art/waxing.svg",
      alt: "A treatment bed beside a white floral artwork",
      items: [
        { name: "Eyebrow Waxing", px: 8558248, price: 130, desc: "Shaped, defined brows." },
        { name: "Underarm Waxing", px: 35884499, price: 200, desc: "Quick and neat underarm care." },
        { name: "Full Arm Waxing", px: 14438364, price: 300, desc: "Smooth results from shoulder to wrist." },
        { name: "Brazilian Waxing", px: 35884502, price: 400, desc: "Professional intimate waxing." },
        { name: "Full Legs Waxing", px: 6763116, price: 450, desc: "Long-lasting smoothness for the full leg." },
        { name: "Hollywood Waxing", px: 1926811, price: 500, desc: "A complete intimate waxing treatment." }
      ] }
  ],

  // Featured home cards (pick from the categories above)
  featured: ["nails", "facials", "pedicure", "waxing"],

  // Curated combinations — totals are calculated from the listed prices above.
  packages: [
    { name: "The Express Refresh", px: 7216286, tag: "A little time, a lot of glow", items: ["Express Facial", "Gel Manicure"] },
    { name: "The Signature Ritual", px: 35884499, tag: "Head-to-toe indulgence", highlight: true, items: ["Deluxe Facial", "Deluxe Pedicure", "Gel Manicure"] },
    { name: "The Polished Pair", px: 13038494, tag: "Hands and feet, perfected", items: ["Deluxe Pedicure", "Full French Manicure"] }
  ],

  // ------------------------------------------------------------------------
  // GALLERY — these are real stills from Rhinisa's own spa reel.
  // To add photos: drop the file in assets/img/spaces/ and add a line here.
  // ar: aspect crop  ->  "1" square, "45" 4:5, "34" 3:4, "916" tall, "23" 2:3
  // ------------------------------------------------------------------------
  galleryCategories: ["Nail Studio", "Treatment Rooms", "Pedicure Lounge", "Reception & Outdoors"],
  gallery: [
    { src: "assets/img/spaces/nail-station-b.jpg", cat: "Nail Studio", title: "Nail station", alt: "Nail station beside a bright window", ar: "34" },
    { src: "assets/img/spaces/reception-logo.jpg", cat: "Reception & Outdoors", title: "Welcome to Rhinisa", alt: "Reception wall with the Rhinisa gold logo", ar: "916" },
    { src: "assets/img/spaces/treatment-room-a.jpg", cat: "Treatment Rooms", title: "Treatment room", alt: "Bright treatment room with a white bed", ar: "45" },
    { src: "assets/img/spaces/pedicure-b.jpg", cat: "Pedicure Lounge", title: "Pedicure lounge", alt: "Grey pedicure chairs with soft cushions", ar: "23" },
    { src: "assets/img/spaces/nail-flowers.jpg", cat: "Nail Studio", title: "Nail desk", alt: "Nail desk beneath a floral painting", ar: "1" },
    { src: "assets/img/spaces/reception-corner.jpg", cat: "Reception & Outdoors", title: "Reception corner", alt: "Blue and gold artwork above a console with flowers", ar: "34" },
    { src: "assets/img/spaces/treatment-room-b.jpg", cat: "Treatment Rooms", title: "Quiet corner", alt: "Treatment bed beside white floral artwork", ar: "916" },
    { src: "assets/img/spaces/nail-desk-close.jpg", cat: "Nail Studio", title: "Manicure table", alt: "Manicure table with polishes and tools", ar: "45" },
    { src: "assets/img/spaces/pedicure-c.jpg", cat: "Pedicure Lounge", title: "Spa pedicure chairs", alt: "Row of spa pedicure chairs", ar: "34" },
    { src: "assets/img/spaces/exterior-sign.jpg", cat: "Reception & Outdoors", title: "Find us", alt: "The Rhinisa Beauty Spa signboard outside", ar: "23" },
    { src: "assets/img/spaces/nail-studio-wide.jpg", cat: "Nail Studio", title: "Nail studio", alt: "Nail studio with artwork and soft lighting", ar: "916" },
    { src: "assets/img/spaces/treatment-room-c.jpg", cat: "Treatment Rooms", title: "Treatment beds", alt: "Two treatment beds with green curtains", ar: "1" },
    { src: "assets/img/spaces/pedicure-a.jpg", cat: "Pedicure Lounge", title: "Pedicure seat", alt: "Pedicure seat with a fluffy rug", ar: "45" },
    { src: "assets/img/spaces/reception-wide.jpg", cat: "Reception & Outdoors", title: "Reception desk", alt: "Reception desk and nail area", ar: "34" },
    { src: "assets/img/spaces/nail-station-a.jpg", cat: "Nail Studio", title: "Station by the window", alt: "Nail technician station with natural light", ar: "916" }
  ]
};
