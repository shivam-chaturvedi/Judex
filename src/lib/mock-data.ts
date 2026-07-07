import { useEffect, useState } from "react";

export interface MockContest {
  id: string;
  title: string;
  category: string;
  status: "draft" | "scheduled" | "live" | "closed";
  startsAt: string;
  judgesAssigned: number;
  judgesAccepted: number;
  contestants: number;
}

export const HOST_CONTESTS: MockContest[] = [
  { id: "nic-2026", title: "National Innovation Challenge 2026", category: "Research · Innovation", status: "live", startsAt: "28 Mar 2026 · 09:00", judgesAssigned: 8, judgesAccepted: 6, contestants: 184 },
  { id: "ucr-2026", title: "Urban Climate Resilience Prize", category: "Sustainability", status: "scheduled", startsAt: "12 Apr 2026 · 10:00", judgesAssigned: 5, judgesAccepted: 3, contestants: 64 },
  { id: "qpc-2026", title: "Quantum Physics Olympiad", category: "Physics", status: "scheduled", startsAt: "02 May 2026 · 14:00", judgesAssigned: 6, judgesAccepted: 6, contestants: 120 },
  { id: "fwd-2026", title: "Founders Weekend Demo Day", category: "Entrepreneurship", status: "draft", startsAt: "—", judgesAssigned: 0, judgesAccepted: 0, contestants: 0 },
];

export const JUDGE_CONTESTS: MockContest[] = [
  { id: "nic-2026", title: "National Innovation Challenge 2026", category: "Research · Innovation", status: "live", startsAt: "28 Mar 2026 · 09:00", judgesAssigned: 8, judgesAccepted: 6, contestants: 184 },
  { id: "qpc-2026", title: "Quantum Physics Olympiad", category: "Physics", status: "scheduled", startsAt: "02 May 2026 · 14:00", judgesAssigned: 6, judgesAccepted: 6, contestants: 120 },
  { id: "ucr-2026", title: "Urban Climate Resilience Prize", category: "Sustainability", status: "scheduled", startsAt: "12 Apr 2026 · 10:00", judgesAssigned: 5, judgesAccepted: 3, contestants: 64 },
];

export const ASSIGNED_JUDGES = [
  { name: "Dr. Helena Voss", email: "voss@axis.org", status: "accepted" as const, role: "Lead Judge" },
  { name: "Prof. Adrian Larsen", email: "larsen@kth.se", status: "accepted" as const, role: "Panel A" },
  { name: "Dr. Ife Adeyemi", email: "ife@uniabuja.edu", status: "accepted" as const, role: "Panel A" },
  { name: "Dr. Mira Castellanos", email: "mira@uchile.cl", status: "pending" as const, role: "Panel B" },
  { name: "Prof. Jun Park", email: "jpark@snu.kr", status: "pending" as const, role: "Panel B" },
  { name: "Dr. Yuki Tanabe", email: "tanabe@todai.jp", status: "declined" as const, role: "Panel C" },
];

export const PRIZE_POOL = [
  { title: "Champion", value: "$25,000 + medal" },
  { title: "First Runner-Up", value: "$10,000" },
  { title: "Best Research", value: "$5,000" },
  { title: "Best Innovation", value: "$5,000" },
  { title: "Best Speaker", value: "$2,500" },
  { title: "Most Improved", value: "$2,500" },
  { title: "Best Technical Execution", value: "$2,500" },
  { title: "Honourable Mention", value: "Certificate" },
];

export const REGISTERED_JUDGES = [
  { name: "Dr. Helena Voss",       email: "voss@axis.org",       affiliation: "AXIS Council" },
  { name: "Prof. Adrian Larsen",   email: "larsen@kth.se",       affiliation: "KTH Royal Institute" },
  { name: "Dr. Ife Adeyemi",       email: "ife@uniabuja.edu",    affiliation: "University of Abuja" },
  { name: "Dr. Mira Castellanos",  email: "mira@uchile.cl",      affiliation: "Universidad de Chile" },
  { name: "Prof. Jun Park",        email: "jpark@snu.kr",        affiliation: "Seoul National University" },
  { name: "Dr. Yuki Tanabe",       email: "tanabe@todai.jp",     affiliation: "University of Tokyo" },
  { name: "Dr. Amara Okonkwo",     email: "amara@imperial.ac.uk",affiliation: "Imperial College London" },
  { name: "Prof. Linus Bergstrom", email: "bergstrom@lu.se",     affiliation: "Lund University" },
  { name: "Dr. Sara El-Hadidi",    email: "elhadidi@aucegypt.edu", affiliation: "AUC" },
];

export const MOCK_CRITERIA_EXTRACTED = [
  { key: "research",      label: "Research Quality",    weight: 25, summary: "Rigour of methodology and depth of investigation." },
  { key: "originality",   label: "Originality",         weight: 20, summary: "Novelty of contribution beyond existing work." },
  { key: "communication", label: "Communication",       weight: 15, summary: "Clarity of writing, figures, and presentation." },
  { key: "technical",     label: "Technical Accuracy",  weight: 20, summary: "Correctness of claims, math, and implementation." },
  { key: "impact",        label: "Overall Impact",      weight: 20, summary: "Potential significance to the field or society." },
];

export const MOCK_AWARDS_SUGGESTED = [
  "Champion",
  "First Runner-Up",
  "Best Research",
  "Best Innovation",
  "Best Speaker",
  "Most Improved",
  "Best Technical Execution",
  "Honourable Mention",
];

export interface ScheduleMilestone {
  time: string;
  label: string;
  detail: string;
  notify: boolean;
}

export const CONTEST_SCHEDULE: ScheduleMilestone[] = [
  { time: "28 Mar · 09:00", label: "Contest opens",        detail: "Judges and contestants notified by email.", notify: true  },
  { time: "28 Mar · 12:00", label: "Round 01 closes",      detail: "Round 01 submissions locked.",              notify: true  },
  { time: "29 Mar · 09:00", label: "Round 02 opens",       detail: "Shortlisted contestants notified.",         notify: true  },
  { time: "29 Mar · 18:00", label: "Round 02 closes",      detail: "Submissions locked for deliberation.",      notify: true  },
  { time: "30 Mar · 10:00", label: "Final marking opens",  detail: "Judges receive marking-sheet link.",        notify: true  },
  { time: "30 Mar · 16:00", label: "Deliberation cut-off", detail: "All scores must be submitted.",             notify: true  },
  { time: "30 Mar · 18:00", label: "Results released",     detail: "Contestants and judges notified.",          notify: true  },
];

export interface JoinedContestant {
  id: string;
  name: string;
  email: string;
  institution: string;
  joinedAt: string;
  submissions: number;
  status: "Active" | "Withdrawn" | "Disqualified";
}

export const JOINED_CONTESTANTS: JoinedContestant[] = [
  { id: "con-0142", name: "Adaobi Nnamdi",     email: "anandi@unilag.edu.ng", institution: "University of Lagos",    joinedAt: "12 Mar · 14:02", submissions: 4, status: "Active" },
  { id: "con-0118", name: "Marcus Okafor",     email: "mokafor@ug.edu.gh",    institution: "University of Ghana",    joinedAt: "12 Mar · 16:30", submissions: 3, status: "Active" },
  { id: "con-0106", name: "Renya Tanaka",      email: "renya@kyoto-u.ac.jp",  institution: "Kyoto University",       joinedAt: "13 Mar · 09:11", submissions: 4, status: "Active" },
  { id: "con-0099", name: "Priya Subramanian", email: "priya@iitm.ac.in",     institution: "IIT Madras",             joinedAt: "13 Mar · 11:45", submissions: 3, status: "Active" },
  { id: "con-0087", name: "Lior Avraham",      email: "lior@tau.ac.il",       institution: "Tel Aviv University",    joinedAt: "14 Mar · 08:02", submissions: 4, status: "Active" },
  { id: "con-0072", name: "Hana Kovač",        email: "hana@uni-lj.si",       institution: "University of Ljubljana",joinedAt: "14 Mar · 12:18", submissions: 2, status: "Withdrawn" },
  { id: "con-0061", name: "Tomás Herrera",     email: "tomas@uniandes.edu.co",institution: "Universidad de los Andes",joinedAt: "15 Mar · 09:55", submissions: 3, status: "Active" },
  { id: "con-0044", name: "Aaliyah Bah",       email: "abah@ucad.edu.sn",     institution: "UCAD",                   joinedAt: "15 Mar · 17:22", submissions: 3, status: "Active" },
];

export interface HostFlag {
  id: string;
  contestant: string;
  submission: string;
  reason: string;
  source: string;
  sourceKind: "judge" | "ai";
  signal: string;
}

export const HOST_FLAGGED: HostFlag[] = [
  { id: "FL-0021", contestant: "Marcus Okafor",     submission: "SUB-2203", reason: "Possible duplicate of prior submission",   source: "AI Integrity",         sourceKind: "ai",    signal: "92%" },
  { id: "FL-0020", contestant: "Tomás Herrera",     submission: "SUB-2199", reason: "Generated-text likelihood elevated",       source: "AI Integrity",         sourceKind: "ai",    signal: "94%" },
  { id: "FL-0019", contestant: "Adaobi Nnamdi",     submission: "SUB-2204", reason: "Citation mismatch flagged by panel",       source: "Prof. Adrian Larsen",  sourceKind: "judge", signal: "Manual" },
  { id: "FL-0018", contestant: "Priya Subramanian", submission: "SUB-2200", reason: "Re-used figures from earlier round",       source: "Dr. Ife Adeyemi",      sourceKind: "judge", signal: "Manual" },
  { id: "FL-0017", contestant: "Lior Avraham",      submission: "SUB-2201", reason: "Synthetic-language patterns detected",     source: "AI Integrity",         sourceKind: "ai",    signal: "91%" },
];

export interface Contestant {
  id: string;
  name: string;
  code: string;
  category: string;
  team: string;
  location: string;
  submissions: number;
}

export const CONTESTANTS: Contestant[] = [
  { id: "con-0142", name: "Adaobi Nnamdi",     code: "NIC26-0142", category: "Urban Systems",      team: "Lab 04", location: "Lagos, NG",     submissions: 4 },
  { id: "con-0118", name: "Marcus Okafor",     code: "NIC26-0118", category: "Applied Physics",    team: "Solo",   location: "Accra, GH",     submissions: 3 },
  { id: "con-0106", name: "Renya Tanaka",      code: "NIC26-0106", category: "Materials",          team: "Lab 02", location: "Kyoto, JP",     submissions: 4 },
  { id: "con-0099", name: "Priya Subramanian", code: "NIC26-0099", category: "Climate",            team: "Lab 11", location: "Chennai, IN",   submissions: 3 },
  { id: "con-0087", name: "Lior Avraham",      code: "NIC26-0087", category: "Machine Learning",   team: "Lab 07", location: "Tel Aviv, IL",  submissions: 4 },
  { id: "con-0072", name: "Hana Kovač",        code: "NIC26-0072", category: "Robotics",           team: "Lab 09", location: "Ljubljana, SI", submissions: 2 },
  { id: "con-0061", name: "Tomás Herrera",     code: "NIC26-0061", category: "N/A",                team: "Solo",   location: "Bogotá, CO",    submissions: 3 },
  { id: "con-0044", name: "Aaliyah Bah",       code: "NIC26-0044", category: "Health Systems",     team: "Lab 12", location: "Dakar, SN",     submissions: 3 },
];

export interface Submission {
  id: string;
  contestantId: string;
  student: string;
  document: string;
  category: string;
  round: string;
  status: "Approved" | "Pending" | "Under Review";
  integrity: "Clean" | "Flagged";
}

export const SUBMISSIONS: Submission[] = [
  { id: "SUB-2204", contestantId: "con-0142", student: "Adaobi Nnamdi",     document: "adaptive_grid_models.pdf",    category: "Urban Systems",    round: "03", status: "Pending",      integrity: "Clean" },
  { id: "SUB-2203", contestantId: "con-0118", student: "Marcus Okafor",     document: "quantum_lattice_v3.pdf",      category: "Applied Physics",  round: "03", status: "Under Review", integrity: "Flagged" },
  { id: "SUB-2202", contestantId: "con-0106", student: "Renya Tanaka",      document: "bio_reactive_coatings.pdf",   category: "Materials",        round: "03", status: "Approved",     integrity: "Clean" },
  { id: "SUB-2201", contestantId: "con-0087", student: "Lior Avraham",      document: "sparse_attention_edge.pdf",   category: "Machine Learning", round: "03", status: "Pending",      integrity: "Clean" },
  { id: "SUB-2200", contestantId: "con-0099", student: "Priya Subramanian", document: "carbon_capture_v3.pdf",       category: "Climate",          round: "03", status: "Approved",     integrity: "Clean" },
  { id: "SUB-2199", contestantId: "con-0061", student: "Tomás Herrera",     document: "diffusion_audit_notes.docx",  category: "N/A",              round: "03", status: "Under Review", integrity: "Flagged" },
  { id: "SUB-2198", contestantId: "con-0072", student: "Hana Kovač",        document: "drone_swarm_control.zip",     category: "Robotics",         round: "02", status: "Pending",      integrity: "Clean" },
  { id: "SUB-2197", contestantId: "con-0044", student: "Aaliyah Bah",       document: "distributed_health.pdf",      category: "Health Systems",   round: "02", status: "Approved",     integrity: "Clean" },
];

export const CRITERIA = [
  { key: "research", label: "Research Quality" },
  { key: "originality", label: "Originality" },
  { key: "communication", label: "Communication" },
  { key: "technical", label: "Technical Accuracy" },
  { key: "impact", label: "Overall Impact" },
];

const CONTEST_ENDED_KEY = "axis-contest-ended";

export function useContestEnded() {
  const [ended, setEndedState] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    return window.localStorage.getItem(CONTEST_ENDED_KEY) === "1";
  });
  useEffect(() => {
    const onStorage = () => setEndedState(window.localStorage.getItem(CONTEST_ENDED_KEY) === "1");
    window.addEventListener("storage", onStorage);
    window.addEventListener("axis-contest-ended-change", onStorage);
    return () => {
      window.removeEventListener("storage", onStorage);
      window.removeEventListener("axis-contest-ended-change", onStorage);
    };
  }, []);
  const setEnded = (v: boolean) => {
    window.localStorage.setItem(CONTEST_ENDED_KEY, v ? "1" : "0");
    window.dispatchEvent(new Event("axis-contest-ended-change"));
    setEndedState(v);
  };
  return [ended, setEnded] as const;
}
