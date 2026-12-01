/** Mental Performance page content (/training/mental-performance). Champion Mindset Group (CMG). */
import { contact, training } from "@/data/home";

/** CMG handles its own booking. */
export const cmg = "https://champmindset.com";
const ask = `${contact}?subject=Mental%20performance`;
const navCard = training.find((t) => t.id === "mental-performance")!;

export const hero = {
  eyebrow: "Champion Mindset Group · Exclusive Partner",
  title: "Train with a sports mental performance coach.",
  text: "Big league clubs invest in the mental game. At Inge Performance Lab, we do too. Through our partnership with Champion Mindset Group, IPL athletes can work with professional mental performance coaches. Athletes will learn practical skills to build confidence, stay focused under pressure, and reset after a tough at-bat or inning.",
  image: navCard.image,
  primary: { label: "Book a session", href: cmg },
  secondary: { label: "Ask a question", href: ask },
};

export const skills = {
  eyebrow: "What gets worked on",
  heading: "Build skills that help on and off the diamond.",
  text: "Below are some examples of the tools athletes will learn working with a CMG mental performance coach.",
  items: [
    {
      title: "Pre-pitch routine",
      text: "A predictable and consistent routine to reset and get ready for the next pitch.",
      points: [
        "Reset between pitches. Take a breath, let the last play go, and bring your attention back to what's next.",
        "Practice it before you need it. Use the same routine in practice and in games so it feels familiar under pressure.",
        "Use it anywhere on the diamond. In the batter's box, on the mound, or in the field.",
      ],
      image: "/images/training/softball-cage.webp",
      alt: "A softball hitter getting set in an IPL cage",
      position: "45% 50%",
      button: { label: "Book a session", href: cmg },
    },
    {
      title: "Recovery from adversity",
      text: "The next at-bat after the strikeout. The next pitch after the walk. Athletes learn to let the last play go, so one mistake stops turning into a bad inning.",
      points: ["Letting go of the last pitch", "Self-talk that stays useful", "A plan for the very next rep"],
      image: "/images/batting-cages/hero.webp",
      alt: "A hitter swinging in an IPL cage",
      position: "50% 40%",
      button: { label: "Book a session", href: cmg },
    },
    {
      title: "Pressure",
      text: "Learn how to be consistent regardless of the stakes. Trust your skills in competition like you do in practice.",
      points: ["Stress and nerves are part of the process", "Learn to be comfortable being uncomfortable", "See pressure as a privilege"],
      image: "/images/figma/9aeaf.webp",
      alt: "A team sitting together on the IPL turf",
      button: { label: "Team sessions", href: "#who" },
    },
  ],
};

export const audience = {
  eyebrow: "Who it's for",
  heading: "Athletes, parents, teams.",
  text: "The athlete who dominates practice and disappears in games. The player who gets rattled after a mistake or bad call. The team that plays tight in tournaments.",
  points: [
    { title: "One on one", text: "Private sessions with a Champion Mindset coach, in person at their Birmingham office or virtually." },
    { title: "Teams and groups", text: "Custom workshops for teams, coaches or parents." },
  ],
  button: { label: "Book a session", href: cmg },
  image: "/images/about/values-expertise.webp",
  alt: "A coach talking with a team gathered on the IPL turf",
};

export const partner = {
  logo: { src: "/images/figma/73872.webp", alt: "Champion Mindset Group" },
  heading: "Sport psychology, coached like a skill.",
  text: "At Inge Performance Lab, we partner with the Champion Mindset Group coaching team to make mental performance part of athlete development. Drawing on evidence-based sport psychology principles, CMG coaches help athletes build confidence, prepare for pressure, and refocus after mistakes. That work complements the physical and skill development athletes receive through 2SP and High Performance Training.",
  /* Coach profiles hidden for now (Dr. Jason Novetsky, Kelsey Reiter, Sammi Woods; photos in /images/coaches/cmg-*.webp). */
  button: { label: "Visit Champion Mindset", href: cmg },
};

export const faqs = {
  heading: "Mental performance questions.",
  text: "What parents ask before the first session.",
  items: [
    { question: "What is mental performance coaching?", answer: "Training the skills that decide how an athlete plays under pressure: confidence, focus, routines and how they respond to mistakes. It gets coached and practiced like a swing or a delivery, not talked about once and forgotten." },
    { question: "Is this therapy?", answer: "No. This is performance coaching for sport: routines, focus, confidence and handling pressure. If you're looking for clinical mental health care, start with your athlete's doctor." },
    { question: "Where do sessions happen?", answer: "Private sessions are in person at Champion Mindset Group's office in Birmingham, Michigan, or virtual from home. Team workshops, camps and special events can run at IPL." },
    { question: "How much does it cost?", answer: "Champion Mindset Group sets its own rates and handles booking. IPL athletes get 10% off their first private session. Mention IPL when you book." },
    { question: "How do I book?", answer: "Book directly with Champion Mindset Group at champmindset.com. Have a question first? Contact IPL and we'll point you to the right coach." },
    { question: "Can my whole team do this?", answer: "Yes. Champion Mindset Group runs team development on communication, leadership and shared routines, and joins IPL camps and special events. Contact us to set one up." },
    { question: "What ages do you work with?", answer: "Youth, high school and college athletes, usually from about age 10 up. Champion Mindset Group can tell you whether a younger athlete is ready." },
  ],
};
