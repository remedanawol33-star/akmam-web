/* Edit this file to change programs and news. Each program becomes its own page automatically. */
var PROGRAMS = [
  {id:"food", title:"Food and sadaqa distributions", summary:"Regular food packages for families who cannot cover the month.",
   about:["Families are identified by our team and receive food packages on a regular schedule.","Replace this text with how families are selected, how often distributions happen, and what a package contains."]},
  {id:"juma", title:"Juma distributions", summary:"Weekly giving after Friday prayers.",
   about:["Every Friday, members and donors give and the team distributes to those in need.","Replace this text with where and how Juma giving is collected and shared."]},
  {id:"orphans", title:"Orphan and widow support", summary:"Essentials and school costs for children and the women who raise them.",
   about:["We support orphans and widows with essentials, school costs and follow-up visits.","Replace this text with the kinds of support given. Do not publish names or photos without consent."]},
  {id:"women", title:"Women empowerment", summary:"Skills and small-start support so women can earn their own income.",
   about:["We help women learn a skill or start a small business.","Replace this text with training offered and how women can apply."]},
  {id:"elderly", title:"Elderly care", summary:"Visits, food and medicine for older neighbors living alone.",
   about:["Volunteers visit older neighbors and bring food and medicine.","Replace this text with how to nominate someone or volunteer."]},
  {id:"students", title:"Student and education support", summary:"Materials, fees and uniforms for students who might otherwise leave school.",
   about:["We cover school materials, fees and uniforms for students in need.","Replace this text with the schools, grades and how students are chosen."]},
  {id:"health", title:"Blood donation and health", summary:"Donor drives and health support for patients in need.",
   about:["We organize blood donation drives and help patients with health costs.","Replace this text with upcoming drives and how to take part."]}
];
/* Sample posts: replace with real updates. Newest first. Dates are YYYY-MM-DD. */
var NEWS = [
  {id:"sample-2", published:false, date:"2026-11-20", tag:"Distribution", title:"Sample post: monthly distribution completed",
   body:["This is a sample post. Replace it with a real update: what was distributed, to how many families, and a thank-you to donors.","Add photos only with the consent of the people shown."]},
  {id:"sample-1", published:false, date:"2026-11-05", tag:"Announcement", title:"Sample post: our new website is live",
   body:["This is a sample post. Welcome to the new Akmam Charity Organization website, where you can follow our work and give."]}
];

/* Contact details. Fill in what you have; empty values are hidden. Phone/WhatsApp: digits with country code, e.g. 2519XXXXXXXX */
var SITE = {
  address: "Agaro, Oromia, Ethiopia",
  mapQuery: "Agaro, Ethiopia",
  phone: "",
  whatsapp: "",
  email: "",
  telegram: "",          /* chat username without @, e.g. akmamcharity */
  telegramChannel: "",   /* channel username without @ (optional; used first for "Join our Telegram channel") */
  facebook: ""           /* full page link, e.g. https://facebook.com/yourpage */
};

/* About page. Replace every "Replace" text with real content. */
var ABOUT = {
  story: ["Replace with the founding story: who started Akmam Charity Organization, when, and why.", "Add how the work has grown and what the community has achieved together."],
  mission: "Replace with your mission statement.",
  vision: "Replace with your vision statement.",
  values: ["Compassion", "Honesty and transparency", "Dignity for everyone we serve", "Teamwork"],
  team: [
    {name:"Name Surname", role:"Chairperson", bio:"Replace with a short bio.", photo:""},
    {name:"Name Surname", role:"Secretary", bio:"Replace with a short bio.", photo:""},
    {name:"Name Surname", role:"Finance lead", bio:"Replace with a short bio.", photo:""}
  ],
  registration: "Registered with: to be added. Registration number: to be added."
};

/* Events. date is YYYY-MM-DD. Past events move to "Past events" automatically. */
var EVENTS = [
  {id:"e1", published:false, date:"2027-03-01", title:"Sample event: Ramadan food drive", place:"Agaro", text:"Replace with the real event details and how people can take part."},
  {id:"e2", published:false, date:"2026-10-10", title:"Sample event: blood donation day", place:"Agaro", text:"Replace with what happened and how many people took part."}
];
