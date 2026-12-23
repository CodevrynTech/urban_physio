import type { ServiceId } from "../services";

/**
 * NEW service copy — DRAFT for the clinic to approve.
 * Rules followed: no cure promises, no outcome guarantees, no claims the clinic has not made,
 * plain English, local terms used naturally. Services come only from the old booking form.
 */
export interface ServiceCopy {
  id: ServiceId;
  /** URL path on the new site. Two pillar services keep their old paths. */
  path: string;
  name: string;
  /** Short label for tight spaces (body map, mobile menus). */
  short: string;
  /** One line for the services index. */
  line: string;
  metaTitle: string;
  metaDescription: string;
  lead: string;
  /** "What it is" paragraphs. */
  about: string[];
  /** Who it can help (people / situations, not diagnoses). */
  helps: string[];
  /** What a session may include. */
  includes: string[];
  /** Condition ids (content/services.ts) to cross-link. */
  conditions: string[];
  /** Photo shot number from docs/phase-1-audit.md shot list. */
  shot: number;
  status: "draft";
}

export const serviceCopy: ServiceCopy[] = [
  {
    id: "physiotherapy-pain-management",
    path: "/physiotherapy-best-physical-therapist-in-lahore/",
    name: "Physiotherapy & Pain Management",
    short: "Physiotherapy",
    line: "Assessment, hands-on treatment and exercise for pain and stiffness in muscles and joints.",
    metaTitle: "Physiotherapy in Lahore",
    metaDescription:
      "Physiotherapy in Lahore for neck, back, shoulder, knee and joint pain. Assessment, hands-on treatment and exercise plans at Urban Physiotherapy Clinic, Nishter Colony.",
    lead: "Physiotherapy helps you move with less pain. We find where the problem starts, treat it with hands-on care and exercise, and show you how to keep it from coming back.",
    about: [], // Full page: content/copy/physiotherapy.ts
    helps: [],
    includes: [],
    conditions: ["neck-pain", "back-pain", "shoulder-pain", "knee-pain", "hip-pain", "ankle-pain", "sciatica"],
    shot: 3,
    status: "draft",
  },
  {
    id: "chiropractic",
    path: "/chiropractic-treatment-in-lahore/",
    name: "Chiropractic Treatments",
    short: "Chiropractic",
    line: "Hands-on spinal and joint techniques, combined with exercise and posture advice.",
    metaTitle: "Chiropractic Treatment in Lahore",
    metaDescription:
      "Chiropractic treatment in Lahore for back pain, neck pain, sciatica, stiffness and headache. Hands-on spinal care with exercise and posture advice at Urban Physiotherapy Clinic.",
    lead: "Chiropractic care uses precise, hands-on techniques on the spine and joints to ease pain and stiffness, then exercise and posture advice to help the change last.",
    about: [], // Full page: content/copy/chiropractic.ts
    helps: [],
    includes: [],
    conditions: ["back-pain", "neck-pain", "sciatica", "stiffness", "headache"],
    shot: 4,
    status: "draft",
  },
  {
    id: "acupuncture",
    path: "/services/acupuncture/",
    name: "Acupuncture",
    short: "Acupuncture",
    line: "Fine, single-use needles used alongside physiotherapy to help ease muscle pain.",
    metaTitle: "Acupuncture in Lahore",
    metaDescription:
      "Acupuncture alongside physiotherapy at Urban Physiotherapy Clinic, Lahore. Fine, single-use needles as part of a wider plan for muscle and joint pain.",
    lead: "Acupuncture places very fine needles at chosen points to help ease pain and muscle tension. We use it as one part of a wider physiotherapy plan, not on its own.",
    about: [
      "Your therapist will assess you first and explain whether acupuncture suits your problem. If it does, it is usually combined with exercise and hands-on treatment in the same plan.",
      "Needles are single-use and sterile. Most people feel a brief prick or a dull ache; tell your therapist at any time if you want to stop.",
    ],
    helps: ["Muscle tension and tight spots", "Neck, shoulder and back pain as part of a wider plan", "People who want to add it to their physiotherapy"],
    includes: ["Assessment and explanation before any needling", "A short session of needling", "Exercise and advice to continue at home"],
    conditions: ["neck-pain", "shoulder-pain", "back-pain"],
    shot: 4,
    status: "draft",
  },
  {
    id: "pediatric-rehabilitation",
    path: "/services/pediatric-rehabilitation/",
    name: "Pediatric Rehabilitation",
    short: "Pediatric",
    line: "Play-based physiotherapy that helps children build movement, strength and balance.",
    metaTitle: "Pediatric Physiotherapy in Lahore",
    metaDescription:
      "Pediatric physiotherapy and rehabilitation in Lahore. Play-based sessions to help children with movement, strength and balance, with parents involved at every step.",
    lead: "Children learn to move through play. Our pediatric sessions turn exercises into activities, and we work closely with parents so progress continues at home.",
    about: [
      "We start by watching how your child moves, sits, stands and plays, and by listening to what you have noticed. From there we agree small, clear goals together.",
      "Parents or carers stay with the child during sessions and learn simple activities to practise between visits.",
    ],
    helps: ["Children with delayed sitting, crawling or walking", "Children with neurological conditions affecting movement", "Children recovering from injury or surgery"],
    includes: ["Assessment of movement and posture", "Play-based exercises for strength, balance and coordination", "A home activity plan for parents"],
    conditions: ["neurological-problems"],
    shot: 6,
    status: "draft",
  },
  {
    id: "geriatric-rehabilitation",
    path: "/services/geriatric-rehabilitation/",
    name: "Geriatric Rehabilitation",
    short: "Geriatric",
    line: "Gentle, steady exercise to help older adults keep their strength, balance and independence.",
    metaTitle: "Physiotherapy for Older Adults in Lahore",
    metaDescription:
      "Geriatric rehabilitation in Lahore: gentle physiotherapy for older adults to improve strength, balance and confidence in walking, at Urban Physiotherapy Clinic.",
    lead: "Staying strong and steady makes everyday life easier. We help older adults build strength, balance and confidence at a pace that feels safe.",
    about: [
      "Sessions are gentle and progress slowly. We look at what matters day to day, such as getting up from a chair, climbing stairs or walking outside, and build exercises around those goals.",
      "Family members are welcome, and we explain each exercise so it can be continued safely at home.",
    ],
    helps: ["Older adults with joint pain or stiffness", "People who feel unsteady or worried about falling", "Recovery after illness, a hospital stay or surgery"],
    includes: ["Assessment of strength, balance and walking", "Guided exercise and hands-on treatment", "Advice for safer movement at home"],
    conditions: ["knee-pain", "hip-pain", "back-pain"],
    shot: 7,
    status: "draft",
  },
  {
    id: "electrotherapy",
    path: "/services/electrotherapy/",
    name: "Electrotherapy",
    short: "Electrotherapy",
    line: "Clinic equipment such as short-wave diathermy, used alongside exercise to ease pain.",
    metaTitle: "Electrotherapy in Lahore",
    metaDescription:
      "Electrotherapy at Urban Physiotherapy Clinic, Lahore, including short-wave diathermy, used alongside exercise and hands-on treatment to help manage pain.",
    lead: "Electrotherapy uses clinic equipment to help manage pain and prepare tissues for exercise. We use it as a support to active treatment, not a replacement for it.",
    about: [
      "Our clinic uses short-wave diathermy (SWD), which applies gentle deep heat to the treated area. Your therapist will explain what to expect and check it is suitable for you first.",
      "Electrotherapy is not suitable for everyone, for example some people with metal implants or pacemakers, so please tell us about your medical history.",
    ],
    helps: ["Muscle and joint pain", "Stiffness before exercise", "Part of a plan after injury"],
    includes: ["Safety check and explanation", "A timed electrotherapy treatment", "Exercise or hands-on treatment in the same visit"],
    conditions: ["knee-pain", "back-pain", "shoulder-pain"],
    shot: 5,
    status: "draft",
  },
  {
    id: "posture-correction",
    path: "/services/posture-correction/",
    name: "Posture Correction Training",
    short: "Posture",
    line: "Find the habits behind neck and back strain, then train the muscles that support you.",
    metaTitle: "Posture Correction in Lahore",
    metaDescription:
      "Posture correction training in Lahore. Assessment of how you sit, stand and move, with exercises and practical changes for neck and back strain.",
    lead: "Long hours at a desk, on a phone or behind the wheel can load the neck and back. We assess how you sit, stand and move, then train the muscles that support better positions.",
    about: [
      "There is no single perfect posture. The aim is to move more often, vary positions and build the strength to hold them comfortably.",
      "You will leave with a short set of exercises and practical changes for your work or study setup.",
    ],
    helps: ["Office workers and students", "People with neck or upper back stiffness", "Anyone who notices aches after sitting for long"],
    includes: ["Posture and movement assessment", "Strength and mobility exercises", "Advice for desk, phone and driving positions"],
    conditions: ["neck-pain", "back-pain", "headache", "stiffness"],
    shot: 3,
    status: "draft",
  },
  {
    id: "neurological-rehabilitation",
    path: "/services/neurological-rehabilitation/",
    name: "Neurological Rehabilitation",
    short: "Neuro rehab",
    line: "Physiotherapy after stroke and for neurological conditions that affect movement.",
    metaTitle: "Stroke & Neurological Rehabilitation in Lahore",
    metaDescription:
      "Neurological rehabilitation in Lahore, including physiotherapy after stroke. Work on movement, balance and everyday tasks at Urban Physiotherapy Clinic.",
    lead: "After a stroke or with a neurological condition, regular, focused practice can help people regain movement and confidence. We work on the everyday tasks that matter most to you.",
    about: [
      "We assess movement, balance, strength and walking, and agree practical goals with you and your family, such as standing up safely, walking further or using an arm again.",
      "Progress after neurological problems varies from person to person. We will be honest about what to expect and review your plan regularly.",
    ],
    helps: ["People recovering after a stroke", "People with neurological conditions affecting movement or balance", "Families who want to support practice at home"],
    includes: ["Assessment of movement, balance and walking", "Task-focused exercise and guided practice", "Training for family members and carers"],
    conditions: ["stroke", "neurological-problems"],
    shot: 7,
    status: "draft",
  },
  {
    id: "joint-replacement-rehabilitation",
    path: "/services/joint-replacement-rehabilitation/",
    name: "Joint Replacement Rehabilitation",
    short: "Joint replacement",
    line: "Rehabilitation after knee or hip replacement, step by step back to daily life.",
    metaTitle: "Knee & Hip Replacement Rehab in Lahore",
    metaDescription:
      "Rehabilitation after knee or hip replacement in Lahore. Step-by-step physiotherapy for movement, strength and walking, following your surgeon's guidance.",
    lead: "Rehabilitation after a knee or hip replacement helps you regain movement, strength and walking. We follow your surgeon's guidance and progress one step at a time.",
    about: [
      "Please bring your discharge notes and any instructions from your surgeon to the first visit. We build the plan around them.",
      "Early sessions focus on safe movement and walking; later sessions build strength and confidence for stairs, prayer positions and daily tasks.",
    ],
    helps: ["People after knee replacement", "People after hip replacement", "Anyone preparing for joint surgery"],
    includes: ["Review of your surgical notes", "Exercises for range of motion and strength", "Walking and stair practice"],
    conditions: ["knee-pain", "hip-pain"],
    shot: 7,
    status: "draft",
  },
  {
    id: "sports-injury-rehabilitation",
    path: "/services/sports-injury-rehabilitation/",
    name: "Sports Injury Rehabilitation",
    short: "Sports injury",
    line: "Rehab for sprains, strains and ligament injuries, with a staged return to sport.",
    metaTitle: "Sports Injury Physiotherapy in Lahore",
    metaDescription:
      "Sports injury rehabilitation in Lahore for sprains, strains and ligament injuries. Staged exercise and return-to-sport planning at Urban Physiotherapy Clinic.",
    lead: "Sports injuries heal best with the right load at the right time. We guide you from the first days after injury back to training, in clear stages.",
    about: [
      "We assess the injury, explain what is happening and set milestones you can test, so you know when you are ready for the next step.",
      "Whether you play cricket, football or train in the gym, the plan is built around your sport.",
    ],
    helps: ["Ankle and knee sprains", "Muscle strains", "Recovery after ligament injury or surgery"],
    includes: ["Injury assessment", "Progressive strength and movement exercise", "Return-to-sport testing and advice"],
    conditions: ["knee-pain", "ankle-pain", "shoulder-pain", "elbow-pain"],
    shot: 3,
    status: "draft",
  },
  {
    id: "home-care-physiotherapy",
    path: "/services/home-care-physiotherapy/",
    name: "Home Care Physiotherapy Services",
    short: "Home care",
    line: "Physiotherapy at home for patients who cannot easily travel to the clinic.",
    metaTitle: "Home Physiotherapy in Lahore",
    metaDescription:
      "Home physiotherapy in Lahore for patients who cannot easily travel. Call Urban Physiotherapy Clinic to check availability in your area.",
    lead: "When travelling to the clinic is difficult, a therapist can come to you. Home visits suit people recovering from surgery or stroke, and older adults.",
    about: [
      "Treatment at home follows the same approach as in the clinic: assessment, a clear plan and exercises you can continue between visits.",
      "Please call to check whether home visits are available in your area and for the timings.",
    ],
    helps: ["People recovering after surgery or a hospital stay", "Stroke and neurological patients", "Older adults who find travel difficult"],
    includes: ["Assessment in your home", "Exercise and hands-on treatment", "Advice on safer movement around the house"],
    conditions: ["stroke", "knee-pain", "hip-pain"],
    shot: 7,
    status: "draft",
  },
];

export const serviceById = (id: ServiceId) => serviceCopy.find((s) => s.id === id)!;
export const subServices = serviceCopy.filter((s) => s.path.startsWith("/services/"));
export const slugOf = (s: ServiceCopy) => s.path.split("/").filter(Boolean).pop()!;

/**
 * How the services are presented: the two main disciplines first, then three groups.
 * Grouping is editorial (DRAFT); every service id appears exactly once.
 */
export const serviceLayout = {
  featured: ["physiotherapy-pain-management", "chiropractic"] as ServiceId[],
  featuredLink: "Read more",
  groups: [
    {
      id: "relief",
      title: "Pain relief",
      body: "Treatments used alongside exercise to ease pain and stiffness.",
      services: ["acupuncture", "electrotherapy", "posture-correction"] as ServiceId[],
      photo: "acupuncture",
    },
    {
      id: "rehab",
      title: "Rehabilitation",
      body: "Step-by-step recovery after injury, surgery or a stroke.",
      services: ["sports-injury-rehabilitation", "joint-replacement-rehabilitation", "neurological-rehabilitation"] as ServiceId[],
      photo: "jointRehab",
    },
    {
      id: "ages",
      title: "Care for every age",
      body: "Physiotherapy for children, older adults and patients who cannot travel.",
      services: ["pediatric-rehabilitation", "geriatric-rehabilitation", "home-care-physiotherapy"] as ServiceId[],
      photo: "exercise",
    },
  ],
} as const;
