import Link from "next/link";
import { ChevronRight, ArrowUpRight, Trophy, MapPin, Target, Eye, Flame } from "lucide-react";

const team = [
  { name: "Rahul Sharma", role: "Founder & CEO", bg: "bg-neon" },
  { name: "Priya Patel", role: "Chief AI Officer", bg: "bg-primary" },
  { name: "Amit Kumar", role: "Head of Engineering", bg: "bg-white" },
  { name: "Sneha Reddy", role: "VP of Product", bg: "bg-white" },
  { name: "Vikram Singh", role: "Head of Sales", bg: "bg-primary" },
  { name: "Ananya Iyer", role: "Lead Design", bg: "bg-neon" },
];

const timeline = [
  { year: "2019", title: "The Beginning", desc: "Started as a 2-person agency in a Bangalore garage helping local D2C brands list on Amazon." },
  { year: "2021", title: "AI Integration", desc: "Built our first proprietary machine learning model for dynamic bid optimization." },
  { year: "2023", title: "Series A & Scale", desc: "Raised $15M to expand our infrastructure and launch the Generative AI Photoshoot suite." },
  { year: "2024", title: "Global Reach", desc: "Surpassed $1B in GMV processed through our platform with over 500 active enterprise clients." },
];

export default function AboutPage() {
  return (
    <main className="w-full bg-white dark:bg-void min-h-screen text-void dark:text-white pt-[72px] pb-32">

      {/* HERO SECTION */}
      <section className="w-full bg-void text-white border-b-4 border-void dark:border-white py-20 px-6 lg:px-10">
        <div className="max-w-7xl mx-auto flex flex-col gap-6">
          <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest opacity-60">
            <Link href="/" className="hover:text-neon transition-colors">Home</Link>
            <ChevronRight size={16} />
            <span>About Us</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tight max-w-4xl leading-[1.1]">
            We Architect the Future of Commerce.
          </h1>
          <p className="text-xl font-medium max-w-2xl text-white/80 mt-4 border-l-4 border-neon pl-6">
            We are a collective of engineers, designers, and growth hackers obsessed with using artificial intelligence to solve the hardest problems in digital retail.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 lg:px-10 mt-24 flex flex-col gap-32">

        {/* OUR VALUES (3 COLUMNS) */}
        <section className="flex flex-col gap-12">
          <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tight">Our Core Values</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Target, title: "Radical Transparency", desc: "No black boxes. No hidden fees. We build in the open and show you exactly how our algorithms work." },
              { icon: Flame, title: "Relentless Speed", desc: "In commerce, speed is revenue. We ship code daily and optimize for sub-millisecond latencies." },
              { icon: Eye, title: "Design Matters", desc: "Ugly software makes for ugly workflows. We believe enterprise tools should be a joy to look at and use." },
            ].map(val => (
              <div key={val.title} className="bg-white dark:bg-void border-4 border-void dark:border-white p-8 flex flex-col gap-4 custom-shadow hover:-translate-y-2 transition-transform">
                <div className="w-16 h-16 bg-primary border-4 border-void dark:border-white flex items-center justify-center custom-shadow">
                  <val.icon className="text-void w-8 h-8" />
                </div>
                <h3 className="text-2xl font-black uppercase mt-4">{val.title}</h3>
                <p className="font-bold opacity-80 bg-gray-100 dark:bg-void-light p-4 border-2 border-void dark:border-white">{val.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* TEAM GRID */}
        <section className="flex flex-col gap-12 border-4 border-void dark:border-white p-8 lg:p-12 bg-gray-50 dark:bg-void-light custom-shadow">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b-4 border-void dark:border-white pb-8">
            <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tight max-w-xl">Meet the Minds Behind the Machine</h2>
            <Link href="/contact" className="px-6 py-3 bg-neon text-void font-black border-4 border-void hover:bg-white transition-colors custom-shadow uppercase">
              Join the Team
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {team.map((member, i) => (
              <div key={member.name} className="flex flex-col border-4 border-void dark:border-white bg-white dark:bg-void group cursor-crosshair custom-shadow hover:-translate-y-2 transition-transform">
                <div className={`aspect-square w-full border-b-4 border-void dark:border-white relative overflow-hidden ${member.bg}`}>
                  {/* Fake Image Silhouette */}
                  <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3/4 h-3/4 bg-void dark:bg-white rounded-t-full opacity-10" />
                  <div className="absolute inset-0 bg-white/0 group-hover:bg-white/20 transition-colors" />
                  <span className="absolute top-4 right-4 bg-white text-void px-2 font-black text-xs uppercase border-2 border-void">0{i + 1}</span>
                </div>
                <div className="p-6 flex flex-col gap-1">
                  <h3 className="text-xl font-black uppercase">{member.name}</h3>
                  <p className="font-bold text-primary">{member.role}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* TIMELINE */}
        <section className="flex flex-col gap-16 items-center">
          <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tight text-center">The Journey</h2>

          <div className="flex flex-col gap-0 w-full max-w-4xl relative">
            <div className="absolute top-0 bottom-0 left-[39px] md:left-1/2 w-1 bg-void dark:bg-white opacity-20 transform md:-translate-x-1/2" />

            {timeline.map((item, i) => (
              <div key={item.year} className={`flex flex-col md:flex-row w-full relative pt-12 ${i % 2 === 0 ? 'md:justify-end' : 'md:justify-start'}`}>

                {/* Timeline Node */}
                <div className="absolute top-12 left-5 md:left-1/2 w-10 h-10 bg-primary border-4 border-void dark:border-white rounded-full transform -translate-x-1/2 z-10 custom-shadow flex items-center justify-center">
                  <div className="w-2 h-2 bg-void dark:bg-white rounded-full" />
                </div>

                {/* Content Card */}
                <div className={`w-full pl-20 pr-0 md:w-5/12 md:px-0 flex flex-col gap-4 ${i % 2 === 0 ? 'md:pl-16' : 'md:pr-16 text-left md:text-right'}`}>
                  <span className="text-4xl md:text-5xl font-black text-void/20 dark:text-white/20 leading-none">{item.year}</span>
                  <h3 className="text-2xl font-black uppercase">{item.title}</h3>
                  <p className="font-bold opacity-80">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* MAP & AWARDS STRIP */}
        <section className="w-full bg-void text-white border-4 border-void p-8 md:p-16 custom-shadow relative lg:-mx-10 lg:w-[calc(100%+80px)] xl:-mx-20 xl:w-[calc(100%+160px)] z-20">
          <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 justify-between">

            {/* Awards */}
            <div className="w-full lg:w-1/2 flex flex-col gap-8 border-r-0 lg:border-r-4 border-white/20 lg:pr-16">
              <h2 className="text-3xl font-black uppercase">Recognition</h2>
              <div className="flex flex-col gap-4">
                {[
                  { t: "Best Enterprise AI Tool", auth: "SaaS Awards 2024" },
                  { t: "Fastest Growing Tech Innovator", auth: "ET Retail 2023" },
                  { t: "Top 100 Startups to Watch", auth: "Forbes Asia" },
                ].map(award => (
                  <div key={award.t} className="flex gap-4 items-center bg-white/5 border-2 border-white/10 p-4 hover:border-neon transition-colors">
                    <Trophy className="text-neon flex-shrink-0" />
                    <div className="flex flex-col">
                      <h4 className="font-black text-lg">{award.t}</h4>
                      <p className="opacity-60 text-sm font-bold uppercase tracking-widest">{award.auth}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Locations */}
            <div className="w-full lg:w-1/2 flex flex-col gap-8">
              <h2 className="text-3xl font-black uppercase">Our Hubs</h2>
              <div className="flex flex-col gap-6">
                {[
                  { city: "Bangalore", type: "HQ & Engineering", addr: "HSR Layout, Sector 2" },
                  { city: "Mumbai", type: "Sales & Marketing", addr: "BKC, Bandra East" },
                  { city: "Delhi NCR", type: "Enterprise Operations", addr: "Cyber City, Gurugram" },
                ].map(hub => (
                  <div key={hub.city} className="flex gap-4 items-start">
                    <MapPin className="text-primary flex-shrink-0 mt-1" />
                    <div className="flex flex-col">
                      <h4 className="font-black text-2xl uppercase">{hub.city}</h4>
                      <p className="text-primary font-bold">{hub.type}</p>
                      <p className="opacity-60 text-sm font-bold mt-1">{hub.addr}</p>
                    </div>
                  </div>
                ))}
              </div>
              <Link href="/contact" className="mt-auto px-6 py-4 bg-transparent border-4 border-white text-white font-black uppercase hover:bg-white hover:text-void transition-all w-max custom-shadow-white flex gap-2">
                Visit Us <ArrowUpRight />
              </Link>
            </div>

          </div>
        </section>

      </div>
    </main>
  );
}
