// ============================================================
//  SHOWS DATA
//  Add a show by adding one entry below. Dates are YYYY-MM-DD (sortable);
//  order doesn't matter — the page sorts and splits upcoming/past for you.
//    url  — if set, the card links out and shows "Get Tickets" on hover.
//           External URLs open in a new tab; internal paths (e.g. "/oct25")
//           open in the same tab.
//    mine — true for a self-produced show: gets a "NISHIL PRESENTS" badge,
//           an accent border, and a "View Show" label. Point url at its own
//           landing page, e.g. url: "/oct25" (copy the show-template folder).
//    note — optional hover label for a non-ticketed card (e.g. door cover).
//    hidden — true keeps the show off the public list (still counts; visible
//           with ?preview). For staged shows and unadvertised guest spots.
//    memo — your own note (e.g. the show's name). Never rendered, but this file
//           is public, so anyone viewing source can read it — nothing sensitive.
//  Example self-produced show:
//    { date: "2026-10-25", venue: "Nishil Presents: The Show", city: "New York, NY", url: "/oct25", mine: true },
// ============================================================
window.SHOWS = [
  { date: "2026-01-10", venue: "Broadway Comedy Club", city: "New York, NY", url: "https://www.broadwaycomedyclub.com/" },
  { date: "2026-01-18", venue: "Whiskey Cellar", city: "New York, NY", url: "https://www.eventbrite.com/e/very-good-comedy-show-whiskey-cellar-tickets-1979647447807" },
  { date: "2026-03-01", venue: "Good Karma Comedy Festival", city: "Bethlehem, PA", url: "https://www.artsquest.org/event/good-karma-comedy-festival-clean-comedy-showcase/" },
  { date: "2026-04-01", venue: "Flop House", city: "Brooklyn, NY", url: "https://www.flophousecomedy.com/event/1984172217515" },
  { date: "2026-04-12", venue: "New York Comedy Club (UWS)", city: "New York, NY", url: "https://newyorkcomedyclub.com/events/next-gen-comics-2026-04-12160000" },
  { date: "2026-04-21", venue: "St. Marks Comedy Club", city: "New York, NY", url: "https://www.eventbrite.com/e/very-good-comedy-at-st-marks-april-21-tickets-1986904213990" },
  { date: "2026-05-19", venue: "St. Marks Comedy Club", city: "New York, NY", url: "https://www.eventbrite.com/e/very-good-comedy-at-st-marks-comedy-club-tickets-1988926548848?utm_experiment=test_share_listing&aff=ebdsshios" },
  { date: "2026-06-02", venue: "St. Marks Comedy Club (Gong Show)", city: "New York, NY" },
  { date: "2026-06-07", venue: "Local NY", city: "Queens, NY" },
  { date: "2026-06-16", venue: "St. Marks Comedy Club (Gong Show)", city: "New York, NY" },
  { date: "2026-06-19", venue: "One-and-One", city: "New York, NY", url: "https://www.eventbrite.com/e/very-good-comedy-at-one-and-one-tickets-1991562131948" },
  { date: "2026-06-20", venue: "Comedy Cellar", city: "New York, NY", note: "$5 cover in person" },
  { date: "2026-07-08", venue: "Whiskey Cellar", city: "New York, NY", url: "https://www.eventbrite.com/e/very-good-comedy-at-whiskey-cellar-july-8-tickets-1993348154991" },
  { date: "2026-07-21", venue: "St. Marks Comedy Club (Gong Show)", city: "New York, NY" },
  { date: "2026-07-28", venue: "St. Marks Comedy Club (Gong Show)", city: "New York, NY" },
  { date: "2026-08-01", venue: "Brooklyn Art Haus", city: "Brooklyn, NY", url: "https://www.eventbrite.com/e/very-good-comedy-at-brooklyn-art-haus-tickets-1996335185279" },
  { date: "2026-08-02", venue: "Local NY", city: "Queens, NY" },
  { date: "2026-08-15", venue: "Don't Tell Mama", city: "New York, NY", url: "https://www.eventbrite.com/e/comedy-night-at-dont-tell-mama-tickets-1996651844415?aff=oddtdtcreator" },
  { date: "2026-08-16", venue: "Whiskey Cellar", city: "New York, NY" },
  { date: "2026-08-18", venue: "St. Marks Comedy Club (Gong Show)", city: "New York, NY" },
  { date: "2026-08-23", venue: "Wild East Brewing Co.", city: "Brooklyn, NY", url: "https://www.eventbrite.com/e/very-good-comedy-at-wild-east-brewing-aug-23-tickets-1997185404307" },
  { date: "2026-09-01", venue: "St. Marks Comedy Club (Gong Show)", city: "New York, NY" },
  { date: "2026-09-08", venue: "St. Marks Comedy Club (Gong Show)", city: "New York, NY" },
  { date: "2026-08-30", venue: "Local NY", city: "Queens, NY" },
  { date: "2026-09-11", venue: "One-and-One", city: "New York, NY" },
  { date: "2026-09-12", venue: "Rodney's Comedy Club", city: "New York, NY", url: "https://www.eventbrite.com/e/9th-annual-comedy-mob-festival-tickets-1997980769265?aff=oddtdtcreator&keep_tld=true" },
  { date: "2026-09-13", venue: "Local NY", city: "Queens, NY" },
  { date: "2026-09-09", venue: "Whiskey Cellar", city: "New York, NY", note: "Free Show" },
  { date: "2026-09-15", venue: "St. Marks Comedy Club (Gong Show)", city: "New York, NY" },
  { date: "2026-09-17", venue: "Comic Strip Live", city: "New York, NY", url: "https://www.eventbrite.com/e/the-andy-engel-show-tickets-1998677825178?aff=oddtdtcreator&keep_tld=true" },
  { date: "2026-09-26", venue: "Flavor Cult", city: "Pond Eddy, NY", note: "$10 in person" },
  { date: "2026-10-06", venue: "St. Marks Comedy Club (Gong Show)", city: "New York, NY" },
  { date: "2026-10-09", venue: "The PIT", city: "New York, NY", url: "https://thepit-nyc.com/events/obi-comedy-hour/" },
  { date: "2026-10-13", venue: "St. Marks Comedy Club (Gong Show)", city: "New York, NY" },
  { date: "2026-10-15", venue: "Flop House Comedy Club", city: "New York, NY", url: "https://flophousecomedy.com/d2a2a158-e9fa-4b6e-af68-a8bd9b57a375/event/910e4ea3-0ca2-44f4-b2ef-1a2025b3fee2" },
  { date: "2026-10-25", venue: "Nishil Shah + Friends", city: "Brooklyn, NY", url: "/on-oct-25", mine: true, featured: true },
  { date: "2026-11-24", venue: "St. Marks Comedy Club (Gong Show)", city: "New York, NY" },
  { date: "2026-12-09", venue: "Kubo", city: "Brooklyn, NY", url: "https://www.eventbrite.com/e/stand-up-comedy-show-at-kubo-tickets-2005476327682?utm_campaign=social&utm_content=attendeeshare&utm_medium=discovery&utm_term=listing&aff=ebdsshcopyurl" },
  { date: "2026-12-11", venue: "Wild East Brewing Co.", city: "Brooklyn, NY", url: "https://www.eventbrite.com/e/very-good-comedy-at-wild-east-brewing-dec-11-tickets-2005575433109" },
  { date: "2026-12-13", venue: "Local NY", city: "Queens, NY" },
  { date: "2026-12-13", venue: "One-and-One", city: "New York, NY", url: "https://gofund.me/f7158cfa9" },
  // Unadvertised guest spot — hidden so it counts toward totals but isn't shown publicly.
  { date: "2026-12-16", venue: "Mai House Studio", city: "Brooklyn, NY", url: "https://www.zeffy.com/en-US/ticketing/a-very-desi-filipino-vietnamese-and-cantonese-christmas", hidden: true, memo: "A Very Desi Filipino Vietnamese & Cantonese Christmas" },
  { date: "2027-01-16", venue: "Bill's Supper Club", city: "New York, NY" },
  { date: "2027-01-20", venue: "Comic Strip Live", city: "New York, NY" },
  { date: "2027-01-23", venue: "Nook", city: "Brooklyn, NY", url: "https://www.eventbrite.com/e/the-night-shift-comedy-show-tickets-1623467999489" },
  { date: "2027-01-26", venue: "Ten Degrees Bar", city: "New York, NY", url: "https://www.eventbrite.com/e/big-wave-comedy-show-new-york-citys-best-intimate-stand-up-comedy-show-tickets-567396166207" },
  { date: "2027-01-31", venue: "Nishil Shah + Friends", city: "Brooklyn, NY", url: "/on-jan-31", mine: true, featured: true, hidden: true },
];
