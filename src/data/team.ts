/**
 * About page team, grouped by area. Each person gets a profile page at /team/<slug>.
 * Empty `photo` shows the placeholder until a headshot is added.
 */
const p = (f: string) => `/images/coaches/${f}`;

export type TeamArea = "leadership" | "baseball" | "softball" | "pitching" | "strength" | "mental";

export interface TeamMember {
  slug: string;
  name: string;
  role: string;
  area: TeamArea;
  photo?: string;
  /** Crop focus for the photo. */
  position?: string;
  /** Short line for the card. */
  bio: string;
  /** Profile page paragraphs. Falls back to `bio`. */
  about?: string[];
  /** Training page for this person's area. */
  link?: { label: string; href: string };
}

export const teamAreas: { id: TeamArea; label: string; text: string }[] = [
  { id: "leadership", label: "Leadership and Staff", text: "The people who run the building." },
  { id: "baseball", label: "Baseball", text: "Hitting, fielding and catching instruction." },
  { id: "softball", label: "Softball", text: "Fastpitch hitting, pitching and catching." },
  { id: "pitching", label: "Pitching", text: "High Performance Training throwing programs and lessons." },
  { id: "strength", label: "Sports Performance (2SP)", text: "Strength, speed and conditioning in The Den." },
  { id: "mental", label: "Mental Performance (Champion Mindset Group)", text: "Confidence, focus and pressure, coached as a skill." },
];

const baseball = { label: "Baseball training", href: "/training/baseball" };
const softball = { label: "Softball training", href: "/training/softball" };
const pitching = { label: "Pitching", href: "/training/pitching" };
const den = { label: "The Den", href: "/the-den" };
const mental = { label: "Mental performance", href: "/training/mental-performance" };

export const team: TeamMember[] = [
  { slug: "brandon-inge", name: "Brandon Inge", role: "Founder", area: "leadership", photo: p("brandon-inge.webp"),
    bio: "13 MLB seasons, Detroit Tigers third baseman.",
    about: ["Brandon Inge spent 13 seasons in the major leagues, 12 of them with the Detroit Tigers, and was a 2009 All-Star. He built Inge Performance Lab to give athletes the training environment and coaching he had at the highest level.", "Brandon coaches hitting and fielding at IPL and runs Pro Practice sessions for teams."], link: baseball },
  { slug: "shani-inge", name: "Shani Inge", role: "Co-Founder, Operations", area: "leadership",
    bio: "Runs the building, the programs and the partnerships." },
  { slug: "tiffanie-winnie", name: "Tiffanie Winnie", role: "Front Office", area: "leadership",
    bio: "Scheduling, memberships and the first face you see at IPL." },
  { slug: "rob-heumann", name: "Rob Heumann", role: "Lead Hitting Instructor", area: "baseball",
    bio: "Assistant varsity baseball and hitting coach at Detroit Country Day School.", link: baseball },
  { slug: "doug-miller", name: "Doug Miller", role: "Hitting Instructor", area: "baseball", photo: p("doug-miller.webp"),
    bio: "Former collegiate centerfielder focused on sound, confident hitters.",
    about: ["Doug Miller is a former collegiate baseball player who earned All-Region honors as a freshman centerfielder. He has spent his life on the ball field and has a passion for hitting and player development.", "His approach builds fundamentally sound, efficient swings, tailored to each athlete. Beyond mechanics, he puts a strong emphasis on the mental side: staying composed, trusting your preparation and approaching every at-bat with purpose."], link: baseball },
  { slug: "owen-hopkins", name: "Owen Hopkins", role: "Catching and Hitting Instructor", area: "baseball",
    bio: "Catching and hitting lessons for baseball players.", link: baseball },
  { slug: "jordan-humitz", name: "Jordan Humitz", role: "Softball Lead", area: "softball", photo: p("jordan-humitz.webp"),
    bio: "Hitting and pitching instruction for fastpitch athletes.", link: softball },
  { slug: "megan-bondy", name: "Megan Bondy", role: "Softball Hitting Instructor", area: "softball", photo: p("megan-bondy.webp"),
    bio: "Softball hitting lessons from first swings through travel ball.", link: softball },
  { slug: "taylor-wagner", name: "Taylor Wagner", role: "Softball Catching Instructor", area: "softball",
    bio: "Receiving, blocking, framing and throwing out runners.", link: softball },
  { slug: "kyle-fedorka", name: "Kyle Fedorka", role: "High Performance Training", area: "pitching",
    bio: "Pitching mechanics, velocity and arm care.", link: pitching },
  { slug: "jarret-olson", name: "Jarret Olson", role: "High Performance Training", area: "pitching", photo: p("jarret-olson.webp"), position: "20% 50%",
    bio: "Throwing programs and pitching development.", link: pitching },
  { slug: "aaron-abraham", name: "Aaron Abraham", role: "Director, 2SP", area: "strength", photo: p("aaron-abraham.webp"),
    bio: "Leads strength, speed and conditioning in The Den.", link: den },
  { slug: "jason-novetsky", name: "Dr. Jason Novetsky", role: "Mental Performance Coach", area: "mental", photo: p("cmg-jason.webp"),
    bio: "Confidence and pressure, coached as a skill.", link: mental },
  { slug: "kelsey-reiter", name: "Kelsey Reiter", role: "Mental Performance Coach", area: "mental", photo: p("cmg-kelsey.webp"),
    bio: "Routines, focus and recovery from adversity.", link: mental },
  { slug: "sammi-woods", name: "Sammi Woods", role: "Mental Performance Coach", area: "mental", photo: p("cmg-sammi.webp"),
    bio: "Mental skills for athletes, teams and parents.", link: mental },
];
