// Phone link until online booking is available (per the content notes).
export const BOOKING_HREF = "tel:+94112889729";

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "/about" },
  { label: "How We Help", href: "#how-we-help" },
  { label: "Patient Stories", href: "#stories" },
];

export const hero = {
  label: "Physiotherapy & Holistic Medicine",
  title: "11 Years of helping people move better.",
  body: "From everyday aches to life-changing injuries, we’ve helped over 1,000 patients get back to doing what they love, with care that’s personal to every recovery.",
  primary: "Book an Appointment",
  secondary: "Discover How We Help",
  // Files in /public
  photos: [
    { src: "/hero.png", alt: "Hands-on physiotherapy session" },
    { src: "/hero2.png", alt: "Guided stretching exercise" },
    { src: "/hero3.png", alt: "Physiotherapy at Physio Tree" },
    { src: "/hero4.png", alt: "Hydrotherapy session" },
    { src: "/hero5.png", alt: "Rehabilitation and fitness area" },
  ],
};

export const treat = {
  title: "Whatever’s holding you back, let’s start there.",
  body: "Whether it’s a knee that’s keeping you from running or a back that’s making everyday life uncomfortable, we take the time to understand what’s hurting and why.",
  conditions: [
    { slug: "back-neck-pain", name: "Back & Neck Pain", text: "From long hours at your desk to persistent discomfort that interrupts your day." },
    { slug: "knee-hip-pain", name: "Knee & Hip Pain", text: "When walking, climbing stairs or getting back to sport becomes difficult." },
    { slug: "shoulder-arm-pain", name: "Shoulder & Arm Pain", text: "Discomfort that gets in the way of reaching, lifting and everyday movement." },
    { slug: "sports-injuries", name: "Sports Injuries", text: "From training setbacks to injuries that keep you away from the sport you love." },
    { slug: "joint-muscle-pain", name: "Joint & Muscle Pain", text: "Stiffness, soreness and restricted movement that affect your daily routine." },
    { slug: "post-surgical-recovery", name: "Post-Surgical Recovery", text: "Support as you rebuild strength, mobility and confidence after surgery." },
    { slug: "neurological-conditions", name: "Neurological Conditions", text: "Personalised rehabilitation for challenges with movement, coordination and balance." },
    { slug: "womens-health", name: "Women’s Health", text: "Physiotherapy tailored to your changing needs during pregnancy, after childbirth and beyond." },
  ],
};

// Your own photo per condition, e.g. { "back-neck-pain": "/back.jpg" }
export const conditionImages: Record<string, string> = {};

/* ───────── Section 3: Patient stories ───────── */
// Confirm each story and get the patient's permission before publishing.
type Story = {
  name: string;
  topic: string;
  text: string;
  cta: string;
  href: string;
  /** Patient photo in /public, e.g. "/nilan.jpg". Only add with the patient's permission. */
  photo?: string;
  /** Team members named in the story */
  team?: string[];
};

export const stories: {
  title: string;
  body: string;
  cta: { label: string; href: string };
  items: Story[];
} = {
  title: "Every recovery has a story.",
  body: "For some, it’s returning to the sport they love. For others, it’s simply moving through the day with greater comfort. Every milestone matters to us.",
  cta: { label: "Explore All Patient Stories", href: "/patient-stories" },
  items: [
    {
      name: "Nilan",
      topic: "Lower Back Rehabilitation",
      text: "When Nilan came to Physio Tree with a lower back injury, understanding what had happened was an important part of his recovery. With a detailed treatment plan and a physiotherapist who took the time to explain every step, Nilan found reassurance in knowing what to expect. He credits that personal attention with helping him recover quickly.",
      cta: "Read Nilan’s Story",
      href: "/patient-stories/nilan",
    },
    {
      name: "Althaf",
      topic: "Hydrotherapy",
      text: "For Althaf, a session in the water offered a different approach to recovery. After taking the time to understand his concerns, Keshani tailored the session around his needs, guiding him through each exercise and regularly checking his comfort. By the end of the session, Althaf noticed an improvement in both his mobility and comfort.",
      cta: "Read Althaf’s Story",
      href: "/patient-stories/althaf",
      team: ["Keshani"],
    },
    {
      name: "Roy",
      topic: "Lower Back Rehabilitation",
      text: "Over three months of treatment for his lower back, Roy worked closely with Arpita, Keshani and Sonali. Alongside his treatment, it was the team’s consistency, encouragement and genuine interest in his progress that made a lasting impression. Roy credits their support with helping him through his recovery.",
      cta: "Read Roy’s Story",
      href: "/patient-stories/roy",
      team: ["Arpita", "Keshani", "Sonali"],
    },
  ],
};

// Portrait per patient, by name, e.g. { Nilan: "/nilan.jpg" }. Only add photos with the patient's written permission.
export const patientPhotos: Record<string, string> = {};

/* ───────── Section 4: Our approach + numbers ───────── */
export const approach = {
  title: "Your recovery starts with a conversation.",
  body: "Before we begin treatment, we want to understand you. Your lifestyle, your concerns and the things you’re looking forward to doing again.",
  steps: [
    { title: "We listen.", text: "Tell us where it hurts, when it started and how it’s affecting your everyday life." },
    { title: "We assess.", text: "We examine your movement and the affected area to understand what may be causing your discomfort." },
    { title: "We explain.", text: "We walk you through our findings, the treatment we recommend and what you can expect along the way." },
    { title: "We work towards your recovery.", text: "Your treatment is guided by your individual needs, with your progress helping shape the next steps." },
  ],
  guide: { label: "Explore Your Patient Guide", href: "/patient-guide" },
  assessment: "Book an Assessment",
  numbersTitle: "Physio Tree in numbers",
  // Centre photo for the numbers grid (a file in /public)
  numbersImage: "/hero.png",
  // Confirm these figures with the clinic before publishing.
  numbers: [
    { value: "11+", label: "Years of Experience" },
    { value: "1,000+", label: "Patients Cared For" },
    { value: "25+", label: "Treatment Techniques" },
    { value: "5.0/5", label: "Review Guru Rating" },
  ],
};

/* ───────── Section 5: Advanced treatment technologies ───────── */
export const technologies = {
  title: "Modern technology. A personal touch.",
  body: "We bring together hands-on care, clinical expertise and advanced treatment technologies, selecting each approach around your individual needs.",
  items: [
    { slug: "shockwave", name: "Shockwave Therapy", text: "Targeted acoustic waves used in the treatment of selected tendon and musculoskeletal conditions." },
    { slug: "laser", name: "Laser Therapy", text: "Light-based technology used as part of selected physiotherapy treatment programmes." },
    { slug: "robotic", name: "Robotic Hand Therapy", text: "Technology-assisted exercises designed to support hand and finger rehabilitation." },
    { slug: "electro", name: "Electrotherapy", text: "Controlled electrical stimulation used in selected pain management and muscle rehabilitation programmes." },
    { slug: "ultrasound", name: "Ultrasound Therapy", text: "Therapeutic sound waves used as part of selected soft tissue treatment plans." },
    { slug: "tecar", name: "TECAR Therapy", text: "Radiofrequency-based technology used alongside other rehabilitation techniques." },
  ],
  note: "Every treatment begins with an assessment. Our team will explain which options are appropriate for you and why.",
  cta: { label: "Explore Our Treatments", href: "/treatments" },
};

/* ───────── Section 6: Inside Physio Tree ───────── */
export const facilities = {
  title: "A place where recovery feels a little more like home.",
  body: "Natural light, quiet treatment spaces and a little room to breathe. At Physio Tree, we’ve created an environment where you can feel comfortable, cared for and at ease from the moment you arrive.",
  cta: { label: "Explore Our Facilities", href: "/facilities" },
  items: [
    { slug: "welcome", name: "A Warm Welcome", text: "A comfortable space to settle in before your appointment." },
    { slug: "rooms", name: "Private Treatment Rooms", text: "Quiet, dedicated spaces for your comfort and privacy." },
    { slug: "pool", name: "Hydrotherapy Pool", text: "A dedicated pool for guided movement and water-based rehabilitation." },
    { slug: "rehab", name: "Rehabilitation & Fitness Area", text: "An equipped, open-air space for rebuilding strength, balance and confidence." },
    { slug: "wellness", name: "Wellness Spaces", text: "Room to slow down, stretch and reconnect with movement." },
    { slug: "courtyard", name: "Outdoor Courtyard", text: "A peaceful corner to pause before or after your session." },
  ],
};
// Your own photo per facility, e.g. { pool: "/pool.jpg" }
export const facilityImages: Record<string, string> = {
  welcome: "/fas2.png",   // reception area with the paintings
  rooms: "/fas4.png",     // therapist treating a patient
  pool: "/fas3.png",
  rehab: "/fas5.png",     // exercising with a resistance band
  wellness: "/fas1.png",  // open terrace
  courtyard: "/fas6.png", // umbrellas and pool
};

/* ───────── Section 7: Patient reviews ───────── */
// Short excerpts taken word for word from the full reviews.
// Verify the Review Guru score and wording before publishing.
export const reviews = {
  title: "The people we’ve cared for say it best.",
  body: "Hear from the people who have trusted us with their recovery and experienced our care first-hand.",
  score: "5.0/5 on Review Guru",
  cta: { label: "Read More Reviews", href: "/reviews" },
  items: [
    {
      name: "Suren Perera",
      headline: "On a worse day Arpita is always there to make it better",
      text: "Dr. Arpita have been treating me for over seven or eight years, I have always appreciated how she has serve as my trusted rehabilitation confidant whenever I face a physical setback.",
    },
    {
      name: "Lakmal Ranaweera",
      headline: "",
      text: "I recently visited Physio Tree for back and leg pain, and I must say I was truly impressed with the exceptional service provided. Dr. Arpita is highly professional and leads her team with a calm and compassionate approach.",
    },
    {
      name: "Althaf Mohamed Ali",
      headline: "",
      text: "Had an absolutely wonderful experience with Keshani during the hydrotherapy session at Physio Tree. From the very beginning, she was warm, professional, and incredibly attentive.",
    },
    {
      name: "Shakil Siddik Karim",
      headline: "",
      text: "From the moment I walked in, the team was warm, attentive, and highly professional. Overall, I’m very happy with the service. I felt well taken care of, and my pain has improved greatly.",
    },
  ],
};

/* ───────── Section 8: Final call to action ───────── */
export const finalCta = {
  title: "Let’s get you back to what you love.",
  body: "Your morning walks. Your next run. A day at work without discomfort. Whatever better movement means to you, we’re here to help you work towards it.",
  primary: "Book an Appointment",
  secondary: { label: "Talk to Our Team", href: "/contact" },
  question: "Have questions about your first visit, treatment options or fees?",
  guide: { label: "Explore Our Patient Guide", href: "/patient-guide" },
  // Left, centre, right. Files in /public; portrait photos work best.
  photos: [
    { src: "/hero.png", alt: "Hands-on physiotherapy session" },
    { src: "/hero3.png", alt: "Guided stretching exercise" },
    { src: "/hero4.png", alt: "Treatment room at Physio Tree" },
  ],
};

/* ───────── Footer ───────── */
export const footer = {
  name: "Physio Tree",
  tagline: "A Touch of Care.",
  description: "Advanced Multispecialty Physical & Holistic Medicine Centre. Feel better. Move better. Be better.",
  discover: [
    { label: "Home", href: "#home" },
    { label: "Our Story", href: "/our-story" },
    { label: "Meet Our Founder", href: "/founder" },
    { label: "Meet Our Team", href: "/team" },
    { label: "Our Facilities", href: "/facilities" },
    { label: "Patient Stories", href: "/patient-stories" },
  ],
  help: [
    { label: "What We Treat", href: "/what-we-treat" },
    { label: "Our Services", href: "/services" },
    { label: "Advanced Treatments", href: "/treatments" },
    { label: "Patient Guide", href: "/patient-guide" },
    { label: "Frequently Asked Questions", href: "/faq" },
  ],
  address: ["14/2 N J V Cooray Mawatha,", "Sri Jayawardenepura Kotte 10107,", "Sri Lanka."],
  phone: { label: "011 288 9729", href: "tel:+94112889729" },
  whatsapp: { label: "076 893 8672", href: "https://wa.me/94768938672" },
  directions: "https://www.google.com/maps/search/?api=1&query=14%2F2+N+J+V+Cooray+Mawatha+Sri+Jayawardenepura+Kotte+10107",
  // Replace "#" with the clinic's real profile links.
  social: [
    { label: "Instagram", href: "#" },
    { label: "Facebook", href: "#" },
    { label: "LinkedIn", href: "#" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms & Conditions", href: "/terms" },
  ],
};