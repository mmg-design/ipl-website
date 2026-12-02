/** About page team grid. Empty `photo` shows the placeholder until a headshot is added. */
import type { Coach } from "@/data/coaches";
const p = (f: string) => `/images/coaches/${f}`;
export const team: Coach[] = [
  { name: "Brandon Inge", role: "Founder · Hitting and Fielding", bio: "13 MLB seasons, Detroit Tigers third baseman.", photo: p("brandon-inge.webp") },
  { name: "Shani Inge", role: "Co-Founder · Operations", bio: "Runs the building, the programs and the partnerships." },
  { name: "Tiffanie Winnie", role: "Front Office · Operations", bio: "Scheduling, memberships and the first face you see at IPL." },
  { name: "Rob Heumann", role: "Lead Hitting and Fielding Instructor", bio: "Assistant varsity baseball and hitting coach at Detroit Country Day School." },
  { name: "Doug Miller", role: "Hitting Instructor", bio: "Former collegiate centerfielder focused on sound, confident hitters." },
  { name: "Owen Hopkins", role: "Baseball Catching and Hitting Instructor", bio: "Catching and hitting lessons for baseball players." },
  { name: "Jordan Humitz", role: "Softball Lead", bio: "Hitting and pitching instruction for fastpitch athletes.", photo: p("jordan-humitz.webp") },
  { name: "Megan Bondy", role: "Softball Hitting Instructor", bio: "Softball hitting lessons from first swings through travel ball.", photo: p("megan-bondy.webp") },
  { name: "Taylor Wagner", role: "Softball Catching Instructor", bio: "Receiving, blocking, framing and throwing out runners." },
  { name: "Kyle Fedorka", role: "Pitching · High Performance Training", bio: "Pitching mechanics, velocity and arm care." },
  { name: "Jarret Olson", role: "Pitching · High Performance Training", bio: "Throwing programs and pitching development." },
  { name: "Aaron Abraham", role: "Director, 2SP Sports Performance", bio: "Leads strength, speed and conditioning in The Den." },
  { name: "Dr. Jason Novetsky", role: "Mental Performance Coach · Champion Mindset Group", bio: "Confidence and pressure, coached as a skill.", photo: p("cmg-jason.webp") },
  { name: "Kelsey Reiter", role: "Mental Performance Coach · Champion Mindset Group", bio: "Routines, focus and recovery from adversity.", photo: p("cmg-kelsey.webp") },
  { name: "Sammi Woods", role: "Mental Performance Coach · Champion Mindset Group", bio: "Mental skills for athletes, teams and parents.", photo: p("cmg-sammi.webp") },
].map((c) => ({ ...c, photoAlt: c.name }));
