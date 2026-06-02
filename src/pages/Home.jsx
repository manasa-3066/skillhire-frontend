import { Link } from "react-router-dom";
import { useEffect } from "react";
import { motion } from "framer-motion";
import Navbar from "../components/Navbar";
import { useAuth } from "../context/AuthContext";
import CounterCard from "../components/CounterCard";

export default function Home() {
  const { isAuthenticated, logout } = useAuth();
const impactStats = [
  {
    label: "Active Freelancers",
    value: 500,
    bgClass: "from-sky-50 to-cyan-100/60",
    accentClass: "from-sky-200 to-cyan-100",
  },
  {
    label: "Clients Onboarded",
    value: 120,
    bgClass: "from-emerald-50 to-lime-100/60",
    accentClass: "from-emerald-200 to-lime-100",
  },
  {
    label: "Projects Posted",
    value: 350,
    bgClass: "from-orange-50 to-amber-100/60",
    accentClass: "from-orange-200 to-amber-100",
  },
];

const featureCards = [
  {
    title: "Role-Based Dashboards",
    body: "Freelancers and clients get personalized dashboards with tools relevant to their workflow.",
    accent: "from-orange-200 to-amber-100",
    bg: "from-orange-50 to-amber-50",
  },
  {
    title: "Smart Gig Discovery",
    body: "Discover freelance projects tailored to your skills, interests, and experience level.",
    accent: "from-sky-200 to-cyan-100",
    bg: "from-sky-50 to-cyan-50",
  },
  {
    title: "Proposal Tracking",
    body: "Track proposals from submission to acceptance without losing progress.",
    accent: "from-emerald-200 to-lime-100",
    bg: "from-emerald-50 to-lime-50",
  },
  {
    title: "Real-Time Messaging",
    body: "Collaborate instantly with clients and Freelancers through integrated conversations.",
    accent: "from-rose-200 to-pink-100",
    bg: "from-rose-50 to-pink-50",
  },
];

const howItWorksCards = [
  {
    step: "1",
    title: "Create Your Profile",
    body: "Sign up as a Freelancer or client, showcase your skills or project requirements, and build your professional presence.",
    accent: "from-orange-200 to-amber-100",
    bg: "from-orange-50 to-amber-50",
  },
  {
    step: "2",
    title: "Find The Right Match",
    body: "Browse gigs or discover talent using smart filters and skill-based matching.",
    accent: "from-sky-200 to-cyan-100",
    bg: "from-sky-50 to-cyan-50",
  },
  {
    step: "3",
    title: "Collaborate And Deliver",
    body: "Apply for projects, chat in real time, and work together from start to completion.",
    accent: "from-rose-200 to-pink-100",
    bg: "from-rose-50 to-pink-50",
  },
  {
    step: "4",
    title: "Grow Your Career",
    body: "Receive ratings, improve credibility, and build real-world experience through meaningful projects.",
    accent: "from-emerald-200 to-lime-100",
    bg: "from-emerald-50 to-lime-50",
  },
];


  const sectionAnim = {
    hidden: { opacity: 0, y: 16 },
    show: { opacity: 1, y: 0 },
  };


  // If a token exists when landing on home, clear it so user starts logged out
  useEffect(() => {
    if (isAuthenticated) logout();
  }, [isAuthenticated, logout]);

  // Add reveal animation as sections enter the viewport.
  
useEffect(() => {
  const revealElements = document.querySelectorAll("[data-reveal]");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("opacity-100", "translate-y-0");
        }
      });
    },
    { threshold: 0.2 }
  );

  revealElements.forEach((el) => observer.observe(el));

  return () => {
    revealElements.forEach((el) => observer.unobserve(el));
  };
}, []);


return (

   // <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white">
   <div className="min-h-screen bg-slate-50 text-slate-900">
    <Navbar />

    <motion.section
      className="relative overflow-hidden"
      initial="hidden"
      animate="show"
      variants={sectionAnim}
      transition={{ duration: 0.45 }}
    >
      <div className="absolute -left-12 top-14 h-40 w-40 rounded-full bg-orange-300/30 blur-3xl" />
      <div className="absolute right-0 top-6 h-56 w-56 rounded-full bg-amber-200/40 blur-3xl" />
      <div className="absolute bottom-0 left-1/2 h-40 w-40 -translate-x-1/2 rounded-full bg-rose-200/40 blur-3xl" />

      <div className="mx-auto grid max-w-6xl gap-12 px-6 pb-16 pt-14 md:grid-cols-2 md:items-center md:pb-24 md:pt-20">
        <div className="relative z-10 space-y-6">
          <span className="inline-flex items-center rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-2 text-sm font-semibold text-cyan-300 backdrop-blur">
  🚀 Freelancing Made Simple
</span>

          <h1 className="text-5xl font-extrabold leading-tight md:text-7xl">
  Find Work.
  <br />
  <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-violet-400 bg-clip-text text-transparent">
    Build Experience.
  </span>
  <br />
  Get Hired.
</h1>

          <p className="max-w-xl text-lg leading-relaxed text-slate-600">
            SkillHire connects students and beginner Freelancers with startups,
            businesses, and project creators. Discover gigs, collaborate with
            clients, and build real-world experience while growing your portfolio.
          </p>

          <div className="flex flex-wrap gap-4">
            <Link
              to="/register"
              className="rounded-xl bg-slate-900 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-slate-900/20 transition hover:-translate-y-0.5 hover:bg-slate-800"
            >
              Join As Freelancer
            </Link>

            <Link
              to="/login"
              className="rounded-xl border border-slate-600 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition hover:-translate-y-0.5 hover:border-orange-400 hover:text-orange-700"
            >
              Hire Talent
            </Link>
          </div>
        </div>

        <div className="relative z-10 min-h-[520px] overflow-hidden rounded-[32px] border border-slate-700 bg-slate-900/60 shadow-2xl backdrop-blur-xl">
          <div className="h-2 w-full bg-gradient-to-r from-orange-200 via-sky-200 to-emerald-200" />
          <div className="p-8 md:p-10">
            <p className="mb-6 text-sm font-medium uppercase tracking-wide text-slate-500">
             SkillHire Network
            </p>

            <div className="space-y-6">
              {impactStats.map((item) => (
                <CounterCard
                  key={item.label}
                  label={item.label}
                  endValue={item.value}
                  duration={2000}
                  bgClass={item.bgClass}
                  accentClass={item.accentClass}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.section>

    <motion.section
      id="how"
      className="relative overflow-hidden bg-gradient-to-b from-slate-50 via-white to-orange-50/40 py-16 md:py-24"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.25 }}
      variants={sectionAnim}
      transition={{ duration: 0.45 }}
    >
      <div className="relative z-10 mx-auto max-w-6xl px-6">
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-bold text-slate-900 md:text-4xl">How it Works
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-slate-600">
            A smooth workflow for Freelancers and clients to discover each
            other, collaborate efficiently, and deliver meaningful results.
          </p>
        </div>

        <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-2">
          {howItWorksCards.map((item, index) => (
            <article
              key={item.step}
              className={`w-full overflow-hidden rounded-2xl border border-slate-200 bg-gradient-to-br ${item.bg} shadow-sm transition-all duration-700 hover:-translate-y-1 hover:shadow-xl`}
            >
              <div className={`h-1.5 w-full bg-gradient-to-r ${item.accent}`} />

              <div className="p-6">
                <p className="mb-3 text-4xl font-bold text-cyan-600">{item.step}</p>
                <h3 className="mb-2 text-xl font-bold text-slate-900">
                  {item.title}
                </h3>
                <p className="text-slate-700">{item.body}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </motion.section>

    <motion.section
      id="features"
      className="relative overflow-hidden bg-gradient-to-b from-white via-sky-50/30 to-rose-50/30 py-16 md:py-24"
    >
      <div className="relative z-10 mx-auto max-w-6xl px-6">
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-bold md:text-4xl">
             Everything You Need To Succeed
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-slate-600">
            Built to help students and beginner Freelancers discover meaningful
            projects and collaborate seamlessly.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {featureCards.map((feature) => (
            <article
              key={feature.title}
              className={`group overflow-hidden rounded-3xl border border-slate-200 bg-gradient-to-br ${feature.bg} shadow-sm transition-all duration-700 hover:-translate-y-1 hover:shadow-xl`}
            >
              <div className={`h-2 w-full bg-gradient-to-r ${feature.accent}`} />
              <div className="p-6">
                <h3 className="mb-2 text-xl font-semibold text-slate-900">
                  {feature.title}
                </h3>
                <p className="text-slate-600">{feature.body}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </motion.section>

    <section className="bg-gradient-to-r from-blue-50 via-sky-50 to-indigo-50 py-16">
      <div className="mx-auto max-w-6xl px-6">
        <div className="rounded-3xl border border-blue-200 p-10">
          <h2 className="text-3xl font-bold text-slate-900 md:text-4xl">
              Built For The Next Generation Of Talent
          </h2>

          <p className="mt-4 max-w-3xl text-slate-700">
            Many students and beginner Freelancers struggle to find meaningful
            opportunities due to lack of experience, while startups and
            businesses struggle to find affordable talent. SkillHire bridges
            this gap through skill-based matching and seamless collaboration.
          </p>

          <div className="mt-6 flex gap-4">
            <Link
              to="/register"
              className="rounded-xl bg-slate-900 px-6 py-3 text-sm font-semibold text-white"
            >
              Start Your Journey
            </Link>
          </div>
        </div>
      </div>
    </section>
  </div>
);

}