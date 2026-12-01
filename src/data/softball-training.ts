/** Softball Training page content (/training/softball). Section order follows Figma "Softball Training". */
import { contact, training } from "@/data/home";
import { swift } from "@/data/swift";

/* Hero photo always matches this page's card in the Training dropdown. */
const navCard = training.find((t) => t.id === "softball")!;
const ask = (subject: string) => `${contact}?subject=${encodeURIComponent(subject)}`;
const l = swift.lessons;

export const hero = {
  eyebrow: "Softball and fastpitch training · Brighton, MI",
  title: "A softball training facility built for fastpitch, right here in Michigan.",
  text: "Softball lessons and softball hitting lessons at a true softball training facility: a full indoor turf infield, machines set for softball in every cage, and coaches who are in the fastpitch community year round. At our facility, baseball and softball share the spotlight, with dedicated resources and a commitment to helping every athlete grow.",
  image: navCard.image,
  primary: { label: "Book a lesson", href: "#rates" },
  secondary: { label: "Softball programs", href: "#programs" },
};

export const infield = {
  eyebrow: "The infield",
  heading: "A real infield for fastpitch, indoors.",
  text: "Travel teams run full defensive practices here all winter. Pitchers work off a real distance. Infielders take reps at real angles. When the snow melts, nothing changes but the roof.",
  image: "/images/figma/11101.webp",
  alt: "Softball players working on the indoor turf infield",
};

export const coach = {
  eyebrow: "What we coach",
  heading: "Built for fastpitch, position by position.",
  text: "Not baseball lessons with a softball swapped in. Each track is coached by someone who plays or coaches fastpitch right now.",
  items: [
    {
      title: "Hitting",
      text: "Mechanics, approach and the short game, with HitTrax set to softball mode so the numbers actually mean something for fastpitch.",
      points: ["HitTrax in softball mode", "Slapping and short game", "Lessons with Jordan or Megan"],
      image: "/images/training/softball-cage.webp",
      alt: "A softball hitter loading in an IPL cage while a coach pitches",
      position: "45% 50%",
      button: { label: "See lesson rates", href: "#rates" },
    },
    {
      title: "Catching",
      text: "Receiving, blocking and throwing. The position most programs skip gets its own coach and its own lessons here.",
      points: ["Framing and receiving", "Blocking and transfers", "Lessons with Taylor"],
      image: "/images/figma/cc2e2.webp",
      alt: "Softball players working on the indoor turf field",
      button: { label: "See lesson rates", href: "#rates" },
    },
    {
      title: "Pitching",
      text: "Mechanics, spin and command, recorded on video every session, with strength and arm care in The Den to back it up.",
      points: ["Video every session", "Spin and command work", "Strength in The Den"],
      image: "/images/figma/11101.webp",
      alt: "Softball players warming up on the indoor turf",
      button: { label: "Softball clinics", href: "#programs" },
    },
  ],
};

export const community = {
  eyebrow: "Community",
  heading: "Built by people in the softball community.",
  text: "IPL has a strong softball following because the people coaching here coach travel ball, run teams and show up at tournaments. Your athlete trains with coaches who know the local fastpitch world, not rental clerks.",
  button: { label: "See lesson rates", href: "#rates" },
  image: "/images/figma/dc8a9.webp",
  alt: "The indoor turf infield at IPL",
};

export const pricing = {
  eyebrow: "Rates",
  heading: "Lesson pricing.",
  text: "One-on-one. Book 30 or 60 minutes online. A deposit is paid at booking and the remainder is due at the lesson.",
  tiers: [
    { name: "Jordan Humitz", price: "$85", note: "per hour, $60 per 30 minutes", features: ["Softball hitting", "HitTrax in softball mode", "30 or 60 minute lessons"], image: "/images/coaches/jordan-humitz.webp", alt: "Jordan Humitz, softball hitting coach at IPL", imagePosition: "50% 0%", cta: { label: "Book a lesson", href: l.jordan60 } },
    { name: "Megan Bondy", price: "$110", note: "per hour, $65 per 30 minutes", features: ["Softball hitting", "HitTrax on every swing", "30 or 60 minute lessons"], image: "/images/coaches/megan-bondy.webp", alt: "Megan Bondy, softball hitting coach at IPL", imagePosition: "50% 0%", cta: { label: "Book a lesson", href: l.megan60 } },
    { name: "Taylor Wagner", price: "$130", note: "per hour, $65 per 30 minutes", features: ["Softball catching", "Receiving, blocking and throwing", "30 or 60 minute lessons"], image: "/images/figma/cc2e2.webp", alt: "Players on the indoor field", cta: { label: "Book a lesson", href: l.taylor60 } },
  ],
};

export const coaches = {
  heading: "Coaches, not rental clerks.",
  text: "Playing history and coaching credentials. Nothing padded.",
  ctaText: "If you teach the right information, we want to talk.",
};

export const programs = {
  heading: "Softball camps, clinics and leagues.",
  items: [
    { title: "Winter hitting clinic", text: "Coming soon. Four weeks, one focus, with HitTrax numbers before and after. Dates and pricing will be posted here.", image: "/images/training/softball-cage.webp", alt: "A softball hitter in an IPL cage", button: { label: "Get notified", href: ask("Softball winter hitting clinic") } },
    { title: "Fastpitch pitching clinic", text: "Coming soon. Mechanics and spin, with video. Dates and pricing will be posted here.", image: "/images/figma/9aeaf.webp", alt: "A softball team on the IPL infield", button: { label: "Get notified", href: ask("Fastpitch pitching clinic") } },
    { title: "6v6 winter league", text: "6v6 on the turf infield, with live reps in a fast-paced, competitive environment during the off-season.", image: "/images/figma/11101.webp", alt: "Softball players on the indoor field", button: { label: "Email us to join", href: ask("6v6 Softball league") } },
  ],
};
