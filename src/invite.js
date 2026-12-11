// All client details for the card live here.
const invite = {
  couple: {
    // groom is shown first on this card (client asked "Aashirvadit & Amol")
    groom: `Aashirvadit`,
    groomFull: `Aashirvadit Garg`,
    groomFamily: `Garg`,
    groomParents: `Son of Mrs. Vindu & Mr. Harvinder Garg`,
    groomSiblings: `Loving brother of Angel Garg`,
    bride: `Amol`,
    brideFull: `Amol Garg`,
    brideFamily: `Garg`,
    brideParents: `Daughter of Mrs. Kiran & Mr. Parveen Garg`,
    brideSiblings: `Loving sister of Arpit & Anchal Garg`,
    monogram: `अA`,
  },
  shloka: `॥ ॐ श्री गणेशाय नमः ॥`,
  blessingsOf: `Shri Ganesh`,
  familiesLine: `The Garg Families`,
  occasion: {
    label: `Roka Ceremony`,
    labelHi: `रोका`,
    hashtag: `#amolINforAASHIR`,
  },
  event: {
    dateISO: `2026-12-14T18:00:00`,
    dateDisplay: {
      day: `Monday`,
      date: `14`,
      month: `December`,
      year: `2026`,
      time: `6:00 PM onwards`,
    },
  },
  venue: {
    name: `Hyatt Regency Chandigarh`,
    line1: `178, 1, adjoining Elante Mall, Industrial Area Phase I`,
    line2: `Chandigarh 160002`,
    mapsUrl: `https://maps.app.goo.gl/To539rbak2afKWpBA`,
    mapsQuery: `Hyatt Regency Chandigarh, Industrial Area Phase I, Chandigarh 160002`,
  },
  closing: {
    line1: `With love and dhol beats,`,
    line2: `The Garg Families`,
    note: `Your blessings mean the world to us.`,
  },
  rsvp: {
    enabled: true,
    // WhatsApp RSVP form goes to the first contact
    contacts: [
      { name: `Mr. Harvinder Garg`, relation: `Groom's Father`, phone: `+91 94170 05237` },
      { name: `Mrs. Vindu Garg`, relation: `Groom's Mother`, phone: `+91 93177 12453` },
    ],
  },
};
invite.rsvp.whatsapp = invite.rsvp.contacts[0].phone.replace(/\D/g, ``);
export default invite;
