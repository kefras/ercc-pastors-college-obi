/** Central content registry. Replace clearly marked sample details after official approval. */
export const college = {
  name: "ERCC Pastors' College, Obi",
  shortName: "ERCC Pastors' College",
  motto: "A Truthful Witness Saves Life",
  verse: "Proverbs 14:25",
  place: "Obi, Nasarawa State, Nigeria",
  denomination: "Evangelical Reformed Church of Christ (ERCC)",
};

export const menu = [
  { label: "Home", links: [["Home", "/"]] },
  { label: "About", links: [["Our College", "/about"], ["Vision & Mission", "/vision-mission"], ["Leadership", "/leadership"], ["Faculty", "/faculty"]] },
  { label: "Admissions", links: [["Admissions Overview", "/admissions"], ["How to Apply", "/admissions/apply"], ["Frequently Asked Questions", "/admissions/faq"]] },
  { label: "Academics", links: [["Programmes", "/programmes"], ["Academic Life", "/academics"], ["Library", "/library"]] },
  { label: "Campus Life", links: [["Student Life", "/campus-life"], ["Gallery", "/gallery"], ["Campus Visit", "/visit"]] },
  { label: "News", links: [["News & Events", "/news"], ["Announcements", "/announcements"]] },
  { label: "Request Information", links: [["Request More Information", "/request-information"]] },
] as const;

/** Proposed programme descriptions only; titles must be approved by the College. */
export const programmes = [
  { slug: "certificate-in-theology", icon: "📖", name: "Certificate in Theology", text: "An introduction to biblical foundations, Christian doctrine and faithful service." },
  { slug: "advanced-certificate-in-theology", icon: "✝", name: "Advanced Certificate in Theology", text: "Further study in Scripture, theology and the life of the Church." },
  { slug: "diploma-in-theology", icon: "🎓", name: "Diploma in Theology", text: "Structured theological formation for Christian ministry and leadership." },
  { slug: "advanced-diploma-in-theology", icon: "📚", name: "Advanced Diploma in Theology", text: "Advanced biblical and theological study with ministry application." },
  { slug: "certificate-in-pastoral-ministry", icon: "⛪", name: "Certificate in Pastoral Ministry", text: "Foundational preparation for pastoral care, preaching and church service." },
  { slug: "diploma-in-pastoral-ministry", icon: "🤝", name: "Diploma in Pastoral Ministry", text: "Deeper preparation for pastoral leadership, discipleship and community ministry." },
];

export const leadership = [
  ["Very Rev. Yohana Angolo", "Provost"], ["Rev. Dr. Kasim", "Registrar"],
  ["Pst. Nathan John", "Academic Dean"], ["Mrs. Sarah Sabo", "Accountant"],
  ["Pst. Luke John", "Deputy Provost"], ["Rev. Daniel Ame", "Chaplain"],
] as const;

export const pages: Record<string, { title: string; intro: string; body?: string[] }> = {
  about: { title: "About the College", intro: "A place of biblical learning, spiritual formation and preparation for Christian ministry.", body: ["ERCC Pastors' College, Obi serves the Church through theological education and ministry formation. This website is a presentation preview; the College's approved history and institutional profile will be added when supplied.", "The College is located in Obi, Nasarawa State, Nigeria, and is associated with the Evangelical Reformed Church of Christ (ERCC)."] },
  "vision-mission": { title: "Vision & Mission", intro: "Rooted in Scripture. Formed for faithful service.", body: ["Our official vision, mission and statement of faith will be published here following confirmation by the College leadership.", "The College's guiding motto is: A Truthful Witness Saves Life (Proverbs 14:25)."] },
  leadership: { title: "College Leadership", intro: "Meet the leaders serving the academic and spiritual life of the College.", body: ["Names and roles below reflect the leadership information supplied for this website project. Official portraits and biographies will be added when provided."] },
  faculty: { title: "Faculty & Staff", intro: "The people who support theological learning and ministry formation.", body: ["Faculty profiles, areas of teaching and staff information will be added after official confirmation."] },
  admissions: { title: "Admissions", intro: "Take the next step in your theological education.", body: ["Programme entry requirements, application dates, tuition and supporting documents are awaiting official confirmation.", "Prospective students can submit an expression of interest through the separate application page. General questions belong on the separate Request More Information page."] },
  "admissions/apply": { title: "Apply to the College", intro: "Start your journey towards deeper biblical understanding and Christian service.", body: ["Applicants can register their interest using the dedicated application page. The form is a preview and does not constitute a formal application or guarantee admission."] },
  "admissions/faq": { title: "Frequently Asked Questions", intro: "Helpful information for prospective students.", body: ["When does admission open? Official admission dates have not yet been supplied.", "What are the entry requirements? Requirements will be published after approval.", "How much are the school fees? Contact the College for verified fee information; no fee schedule is published on this preview site."] },
  programmes: { title: "Programmes of Study", intro: "Explore proposed pathways in theology and pastoral ministry.", body: ["The six programme titles and descriptions displayed here are provisional placeholders for website layout. They must be reviewed and approved by the College before publication as official offerings."] },
  academics: { title: "Academic Life", intro: "Learning, formation and service are at the heart of theological education.", body: ["Academic calendar, course structure, assessment policies and student handbook will be added when official documents are available."] },
  library: { title: "Library & Learning Resources", intro: "A space for study, reflection and biblical research.", body: ["Library opening hours, catalogue and digital resources are awaiting official details."] },
  "campus-life": { title: "Life on Campus", intro: "Formation extends beyond the classroom.", body: ["Chapel, fellowship, practical ministry, outreach and community life are sample content categories. Photos and activity details will be replaced with approved College materials."] },
  gallery: { title: "Campus Gallery", intro: "A glimpse into learning, worship and community.", body: ["Sample photographs are used for this preview and are not represented as photographs of the College campus."] },
  visit: { title: "Visit the College", intro: "We look forward to welcoming prospective students, families and Church partners.", body: ["Visit arrangements, directions and office hours will be published after the College confirms its official contact information."] },
  news: { title: "News & Events", intro: "Updates and stories from the College community.", body: ["There are no official news articles published yet. This section is ready for College announcements and event reports."] },
  announcements: { title: "Announcements", intro: "Important notices from the College.", body: ["Official announcements will appear here when provided by the College administration."] },
  contact: { title: "Contact the College", intro: "Get in touch with ERCC Pastors' College, Obi.", body: ["Official telephone numbers, email address and postal details are awaiting confirmation. Please do not rely on placeholder contact information."] },

  "privacy-policy": { title: "Privacy Policy", intro: "How information submitted through this website is handled.", body: ["This preview site does not yet send form submissions to a server. A complete privacy policy will be published before production data collection begins."] },
};
