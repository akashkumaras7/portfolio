import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Shield, Radar, Bug, Github, Linkedin, Mail } from "lucide-react";

function TypingText() {
  const words = ["Breaking", "Analyzing", "Securing"];
  const [text, setText] = useState("");
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const timeout = setTimeout(() => {
      if (!deleting && subIndex === words[index].length) {
        setTimeout(() => setDeleting(true), 800);
      } else if (deleting && subIndex === 0) {
        setDeleting(false);
        setIndex((prev) => (prev + 1) % words.length);
      }

      setSubIndex((prev) => prev + (deleting ? -1 : 1));
      setText(words[index].substring(0, subIndex));
    }, deleting ? 50 : 120);

    return () => clearTimeout(timeout);
  }, [subIndex, index, deleting, words]);

  return <span className="text-green-400">{text}|</span>;
}

export default function Portfolio() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-black text-gray-100 font-sans relative overflow-hidden">
      {/* Animated Grid Background */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-950/20 via-black to-cyan-950/20" />
        <div 
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `linear-gradient(rgba(16, 185, 129, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(16, 185, 129, 0.1) 1px, transparent 1px)`,
            backgroundSize: '50px 50px',
            transform: `translateY(${scrollY * 0.3}px)`
          }}
        />
        <div className="absolute top-0 left-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      </div>

      {/* Navigation */}
      <motion.nav 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-black/50 border-b border-emerald-500/20"
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <motion.div 
            className="text-xl font-bold text-emerald-400"
            whileHover={{ scale: 1.05 }}
          >
            &lt;AK /&gt;
          </motion.div>
          <div className="flex gap-8 text-sm">
            {['About', 'Skills', 'Projects', 'Experience'].map((item, i) => (
              <motion.a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-gray-400 hover:text-emerald-400 transition-colors"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -2 }}
              >
                {item}
              </motion.a>
            ))}
          </div>
        </div>
      </motion.nav>

      {/* HERO */}
      <section className="min-h-screen flex flex-col items-center justify-center text-center px-6 relative">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="mb-8"
        >
          <div className="inline-block p-4 bg-gradient-to-r from-emerald-500/10 to-cyan-500/10 rounded-2xl backdrop-blur-sm border border-emerald-500/20">
            <Shield className="w-16 h-16 text-emerald-400" />
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-6xl md:text-7xl font-bold mb-4"
        >
          <span className="bg-gradient-to-r from-emerald-400 via-cyan-400 to-emerald-400 bg-clip-text text-transparent">
            Akash Kumar A S
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-6 text-2xl md:text-3xl font-light text-gray-300 mb-4"
        >
          Cybersecurity Analyst & Forensics Specialist
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="text-lg text-gray-400 mb-8 font-mono"
        >
          <span className="text-emerald-400">&gt; </span>
          <TypingText />
          <span className="text-emerald-400"> the digital frontier</span>
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          className="flex flex-col sm:flex-row items-center gap-6 mt-10"
        >
          <motion.a
            href="https://drive.google.com/uc?export=download&id=1U8NzBistiR2VhF4QEcfOjz40lLcW7iXv"
            download
            className="px-8 py-4 bg-gradient-to-r from-emerald-500 to-cyan-500 text-black rounded-xl font-semibold shadow-lg shadow-emerald-500/50 hover:shadow-emerald-500/70 transition-all"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            Download CV
          </motion.a>

          <div className="flex gap-6">
            {[
              { icon: Github, href: "https://github.com/akashkumaras7" },
              { icon: Linkedin, href: "https://www.linkedin.com/in/akash-kumar-a-s-94bba0265" },
              { icon: Mail, href: "mailto:kumarasakash04@gmail.com" }
            ].map((social, i) => (
              <motion.a
                key={i}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                className="p-3 bg-gray-900/50 rounded-xl border border-emerald-500/20 hover:border-emerald-500/50 transition-colors"
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.9 }}
              >
                <social.icon className="w-6 h-6 text-emerald-400" />
              </motion.a>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="mt-20 animate-bounce"
        >
          <div className="w-6 h-10 border-2 border-emerald-500/50 rounded-full flex items-start justify-center p-2">
            <div className="w-1 h-3 bg-emerald-500 rounded-full" />
          </div>
        </motion.div>
      </section>

      {/* ABOUT */}
      <section id="about" className="max-w-6xl mx-auto px-6 py-32">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl font-bold mb-8 flex items-center gap-3">
            <span className="text-emerald-400">//</span>
            <span className="bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
              About Me
            </span>
          </h2>
          <div className="bg-gradient-to-br from-gray-900/50 to-gray-900/30 backdrop-blur-sm rounded-2xl p-8 border border-emerald-500/10">
            <p className="leading-relaxed text-lg text-gray-300 mb-6">
              I am a <span className="text-emerald-400 font-semibold">Cyber Forensics postgraduate</span> with a strong foundation in security analysis,
              digital investigations, and adversarial threat research. Through hands-on internships
              with law enforcement agencies and professional cybersecurity institutions, I have
              gained exposure to real-world cybercrime investigations, OSINT-driven intelligence
              collection, malware behavior analysis, and vulnerability assessments.
            </p>
            <p className="leading-relaxed text-lg text-gray-300">
              My approach to cybersecurity is <span className="text-cyan-400 font-semibold">evidence-driven and analytical</span> — understanding how
              attackers operate, tracing digital footprints, and translating those insights into
              actionable detection, response, and prevention strategies.
            </p>
          </div>
        </motion.div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="py-32 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-emerald-950/5 to-transparent" />
        <div className="max-w-7xl mx-auto px-6 relative">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-bold mb-16 flex items-center gap-3"
          >
            <span className="text-emerald-400">//</span>
            <span className="bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
              Core Skills
            </span>
          </motion.h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: "OSINT & Recon", icon: Radar, desc: "Intelligence gathering & reconnaissance" },
              { name: "Penetration Testing", icon: Bug, desc: "Vulnerability identification & exploitation" },
              { name: "Malware Analysis", icon: Shield, desc: "Threat detection & behavior analysis" },
              { name: "Incident Response", icon: Shield, desc: "Security event handling & mitigation" }
            ].map((skill, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="group bg-gradient-to-br from-gray-900/80 to-gray-900/40 backdrop-blur-sm rounded-2xl p-6 border border-emerald-500/10 hover:border-emerald-500/30 transition-all shadow-lg hover:shadow-emerald-500/20"
              >
                <div className="p-3 bg-emerald-500/10 rounded-xl inline-block mb-4 group-hover:bg-emerald-500/20 transition-colors">
                  <skill.icon className="w-8 h-8 text-emerald-400" />
                </div>
                <h3 className="text-xl font-semibold mb-2 text-white">{skill.name}</h3>
                <p className="text-gray-400 text-sm">{skill.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* TOOLS */}
      <section className="py-32 bg-gradient-to-b from-transparent via-black to-transparent">
        <div className="max-w-7xl mx-auto px-6">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-4xl font-bold mb-16 flex items-center gap-3"
          >
            <span className="text-emerald-400">//</span>
            <span className="bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
              Tools & Platforms
            </span>
          </motion.h2>
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-6">
            {[
              "kali-linux", "linux", "windows", "nmap", "wireshark", "burp-suite",
              "metasploit", "github", "bash", "python"
            ].map((tool, i) => (
              <motion.div
                key={tool}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ scale: 1.15, rotate: 5 }}
                className="bg-gradient-to-br from-gray-900/80 to-gray-900/40 backdrop-blur-sm rounded-xl p-4 border border-emerald-500/10 hover:border-emerald-500/30 transition-all shadow-lg hover:shadow-emerald-500/20 flex items-center justify-center"
              >
                <img
                  src={`https://skillicons.dev/icons?i=${tool}`}
                  className="w-12 h-12"
                  alt={tool}
                />
              </motion.div>
            ))}

            {[
              { name: "TryHackMe", src: "https://assets.tryhackme.com/img/favicon.png" },
              { name: "Autopsy", src: "https://www.autopsy.com/wp-content/uploads/2020/02/autopsy-logo.png" },
              { name: "FTK Imager", src: "https://upload.wikimedia.org/wikipedia/commons/3/3e/AccessData_logo.png" }
            ].map((tool, i) => (
              <motion.div
                key={tool.name}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: (10 + i) * 0.05 }}
                whileHover={{ scale: 1.15, rotate: 5 }}
                className="bg-gradient-to-br from-gray-900/80 to-gray-900/40 backdrop-blur-sm rounded-xl p-4 border border-emerald-500/10 hover:border-emerald-500/30 transition-all shadow-lg hover:shadow-emerald-500/20 flex items-center justify-center"
              >
                <img
                  src={tool.src}
                  className="w-12 h-12 object-contain"
                  alt={tool.name}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="max-w-7xl mx-auto px-6 py-32">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl font-bold mb-16 flex items-center gap-3"
        >
          <span className="text-emerald-400">//</span>
          <span className="bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
            Featured Projects
          </span>
        </motion.h2>
        <div className="grid md:grid-cols-2 gap-8">
          {[
            {
              icon: Bug,
              title: "Wiper Malware Behavioral Analysis",
              desc: "Static and dynamic analysis of destructive malware focusing on persistence, evasion, lateral movement, and mitigation strategies.",
              tags: ["Malware Analysis", "Threat Intelligence", "Forensics"]
            },
            {
              icon: Radar,
              title: "Phishing Attack Mitigation (ZPhisher)",
              desc: "Studied real-world phishing campaigns and implemented defensive controls including MFA, filtering, and awareness strategies.",
              tags: ["Social Engineering", "Defense", "Security Awareness"]
            }
          ].map((project, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              whileHover={{ y: -10 }}
              className="group bg-gradient-to-br from-gray-900/80 to-gray-900/40 backdrop-blur-sm rounded-2xl p-8 border border-emerald-500/10 hover:border-emerald-500/30 transition-all shadow-lg hover:shadow-emerald-500/20"
            >
              <div className="p-3 bg-emerald-500/10 rounded-xl inline-block mb-4 group-hover:bg-emerald-500/20 transition-colors">
                <project.icon className="w-8 h-8 text-emerald-400" />
              </div>
              <h3 className="text-2xl font-semibold mb-3 text-white group-hover:text-emerald-400 transition-colors">
                {project.title}
              </h3>
              <p className="text-gray-400 leading-relaxed mb-4">{project.desc}</p>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag, j) => (
                  <span
                    key={j}
                    className="px-3 py-1 bg-emerald-500/10 text-emerald-400 text-sm rounded-full border border-emerald-500/20"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* STATS */}
      <section className="py-32 bg-gradient-to-b from-transparent via-emerald-950/5 to-transparent">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-bold mb-16 flex items-center justify-center gap-3"
          >
            <span className="text-emerald-400">//</span>
            <span className="bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
              GitHub & TryHackMe Stats
            </span>
          </motion.h2>
          <div className="flex flex-col lg:flex-row items-center justify-center gap-8">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05 }}
              className="bg-gradient-to-br from-gray-900/80 to-gray-900/40 backdrop-blur-sm rounded-2xl p-4 border border-emerald-500/10 hover:border-emerald-500/30 transition-all shadow-lg hover:shadow-emerald-500/20"
            >
              <img
                src="https://github-readme-stats.vercel.app/api?username=akashkumaras7&show_icons=true&theme=radical&hide_border=true&bg_color=00000000"
                alt="GitHub Stats"
                className="max-w-full"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05 }}
              className="bg-gradient-to-br from-gray-900/80 to-gray-900/40 backdrop-blur-sm rounded-2xl p-4 border border-emerald-500/10 hover:border-emerald-500/30 transition-all shadow-lg hover:shadow-emerald-500/20"
            >
              <img
                src="https://tryhackme-badges.s3.amazonaws.com/cyberhack07.png"
                alt="TryHackMe Badge"
                className="max-w-full"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience" className="py-32">
        <div className="max-w-7xl mx-auto px-6">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-bold mb-16 flex items-center gap-3"
          >
            <span className="text-emerald-400">//</span>
            <span className="bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
              Professional Experience
            </span>
          </motion.h2>
          <div className="space-y-6 relative">
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-emerald-500 via-cyan-500 to-emerald-500 hidden md:block" />
            
            {[
              {
                title: "Cybersecurity Intern",
                org: "City Police Office",
                period: "Jan 2025 – Feb 2025",
                desc: "Digital forensics investigations and cybercrime case support."
              },
              {
                title: "Cybersecurity Intern",
                org: "IICSF",
                period: "Aug 2024 – Sep 2024",
                desc: "OSINT, reconnaissance, vulnerability assessments, and threat intelligence."
              }
            ].map((exp, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="relative"
              >
                <div className="md:ml-20">
                  <motion.div
                    whileHover={{ x: 8 }}
                    className="bg-gradient-to-br from-gray-900/80 to-gray-900/40 backdrop-blur-sm rounded-2xl p-8 border border-emerald-500/10 hover:border-emerald-500/30 transition-all shadow-lg hover:shadow-emerald-500/20"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-3">
                      <h3 className="text-2xl font-semibold text-white">{exp.title}</h3>
                      <span className="text-sm text-emerald-400 font-mono">{exp.period}</span>
                    </div>
                    <p className="text-lg text-cyan-400 mb-3">{exp.org}</p>
                    <p className="text-gray-400 leading-relaxed">{exp.desc}</p>
                  </motion.div>
                </div>
                <div className="absolute left-6 top-8 w-5 h-5 bg-emerald-500 rounded-full border-4 border-black hidden md:block" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-emerald-500/10 bg-black py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-gray-400"
            >
              © {new Date().getFullYear()} Akash Kumar A S • Built with security in mind
            </motion.p>
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="flex items-center gap-2 text-emerald-400"
            >
              <Shield className="w-4 h-4" />
              <span className="text-sm font-mono">Secured & Encrypted</span>
            </motion.div>
          </div>
        </div>
      </footer>
    </div>
  );
}