"use client";

import { Navigation } from "@/components/Navigation";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Github,
  Linkedin,
  Phone,
  Instagram,
  ExternalLink,
  Users,
  GraduationCap,
  Calendar,
  Cpu,
  BrainCircuit,
  Binary,
  Check,
  Copy,
  Send,
  Globe
} from "lucide-react";
import { GlassCard } from "@/components/GlassCard";
import { ScrollingText } from "@/components/ScrollingText";
import Link from "next/link";
import Image from "next/image";

export default function ProfessionalPage() {
  return (
    <main className="min-h-screen bg-background text-foreground pb-20 overflow-x-hidden">
      {/* Background Grid Effect */}
      <div className="fixed inset-0 z-[-1] opacity-20 pointer-events-none"
        style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, #333 1px, transparent 0)', backgroundSize: '40px 40px' }} />

      {/* Ambient Colored Glow */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-[-1]">
        <div className="absolute top-[10%] left-[20%] w-96 h-96 bg-[#00ff9d]/10 rounded-full blur-[128px]" />
        <div className="absolute bottom-[20%] right-[10%] w-[30rem] h-[30rem] bg-[#00ff9d]/5 rounded-full blur-[128px]" />
      </div>

      {/* Navbar */}
      <Navigation />

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-10 pt-20 pb-10 flex flex-col lg:flex-row items-center justify-between gap-12">
        <div className="flex-1 space-y-6">
          <motion.p
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-white/60 font-mono tracking-widest text-sm uppercase"
          >
            Data Scientist
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-2"
          >
            <h2 className="text-6xl md:text-8xl font-bold leading-tight">
              Hello I&apos;m<br />
              <span className="text-[#00ff9d] block">Noor E Eman</span>
              <ScrollingText words={["Data Scientist", "GenAI Expert", "AI Architect"]} className="text-[#00ff9d]" />
            </h2>
          </motion.div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-white/40 max-w-xl text-lg font-mono leading-relaxed"
          >
            Generative AI | Machine Learning | Data Analysis | R | Python| Deputy President @ AWS Cloud Club CUI | PUAN Alumni
          </motion.p>
          <div className="flex items-center gap-6 pt-4">
            <Link
              href="/assets/NOOR.pdf"
              target="_blank"
              className="border border-[#00ff9d]/30 text-[#00ff9d] hover:bg-[#00ff9d]/10 transition-all px-8 py-3 rounded-full flex items-center gap-3 group"
            >
              VIEW CV <span className="group-hover:translate-x-1 transition-transform">→</span>
            </Link>
            <div className="flex gap-4">
              <SocialIcon href="https://instagram.com/noorayyy_as/" icon={<Instagram size={18} />} />
              <SocialIcon href="tel:03355180227" icon={<Phone size={18} />} />
              <SocialIcon href="https://linkedin.com/in/nooreeman-tech" icon={<Linkedin size={18} />} />
              <SocialIcon href="https://github.com/Nooreeman2004" icon={<Github size={18} />} />
            </div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: "spring", stiffness: 100 }}
          className="relative w-80 h-80 md:w-96 md:h-96"
        >
          <div className="absolute inset-0 rounded-full border-2 border-dashed border-[#00ff9d]/30 animate-spin-slow" />
          <div className="absolute inset-4 rounded-full border-t-2 border-[#00ff9d] animate-spin-fast" />
          <div className="absolute inset-8 rounded-full overflow-hidden bg-white/5 backdrop-blur-sm border border-white/10 ring-4 ring-[#00ff9d]/20">
            <Image
              src="/assets/pfp.jpg"
              alt="Noor E Eman"
              layout="fill"
              objectFit="cover"
              className="hover:scale-110 transition-transform duration-500"
            />
          </div>
        </motion.div>
      </section>

      {/* Stats Row */}
      <section className="max-w-7xl mx-auto px-10 py-10 grid grid-cols-2 md:grid-cols-4 gap-6">
        <StatCard value="21" label="Age" />
        <StatCard value="2" label="Years of experience" />
        <StatCard value="20+" label="Projects worked on" />
        <StatCard value="4" label="Projects Deployed" />
      </section>

      {/* Education Section */}
      <section className="max-w-7xl mx-auto px-10 py-20">
        <div className="flex items-center gap-4 mb-10">
          <GraduationCap className="text-[#00ff9d]" size={32} />
          <h3 className="text-4xl font-bold font-mono">Education</h3>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          <GlassCard className="border-[#00ff9d]/10">
            <div className="flex justify-between items-start">
              <div>
                <h4 className="text-xl font-bold font-mono mb-1">Bachelors of Data Science</h4>
                <p className="text-white/40 text-xs flex items-center gap-2 mb-4">
                  <Calendar size={12} /> 2022 - 2026
                </p>
              </div>
              <div className="bg-[#00ff9d]/10 text-[#00ff9d] px-3 py-1 rounded-full text-xs font-bold font-mono">
                GPA: 3.60
              </div>
            </div>
            <p className="text-white/60 text-sm">Comsats University ISB</p>
          </GlassCard>

          <GlassCard className="border-[#00ff9d]/10">
            <div className="flex justify-between items-start">
              <div>
                <h4 className="text-xl font-bold font-mono mb-1">Punjab Group Of Colleges</h4>
                <p className="text-white/40 text-xs flex items-center gap-2 mb-4">
                  <Calendar size={12} /> 2020 - 2022
                </p>
              </div>
              <div className="bg-[#00ff9d]/10 text-[#00ff9d] px-3 py-1 rounded-full text-xs font-bold font-mono">
                Grade: A+
              </div>
            </div>
            <p className="text-white/60 text-sm">ICS Physics, Computer Science</p>
          </GlassCard>

          <GlassCard className="border-[#00ff9d]/10">
            <div className="flex justify-between items-start">
              <div>
                <h4 className="text-xl font-bold font-mono mb-1">Sir Syed Public School</h4>
                <p className="text-white/40 text-xs flex items-center gap-2 mb-4">
                  <Calendar size={12} /> Mar 2018 - Mar 2020
                </p>
              </div>
              <div className="bg-[#00ff9d]/10 text-[#00ff9d] px-3 py-1 rounded-full text-xs font-bold font-mono">
                Grade: A+
              </div>
            </div>
            <p className="text-white/60 text-sm">Matriculation, Computer Science</p>
          </GlassCard>
        </div>
      </section>

      {/* Tech Stack & Profile Grid */}
      <section className="max-w-7xl mx-auto px-10 py-20">
        <h3 className="text-4xl font-bold font-mono mb-12 text-center text-white/80">Expertise Profile</h3>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Main Description */}
          <GlassCard className="md:col-span-8 p-0 border-[#00ff9d]/5 overflow-hidden">
            <div className="h-64 w-full bg-gradient-to-br from-blue-900/40 via-emerald-900/40 to-black relative">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-11/12 h-4/5 border border-white/10 rounded-xl overflow-hidden shadow-2xl relative">
                  <Image src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop" alt="Data Visual" layout="fill" objectFit="cover" className="opacity-60" />
                </div>
              </div>
            </div>
            <div className="p-8">
              <p className="text-3xl font-bold font-mono leading-tight">
                Building Intelligent Systems through Advanced RAG Pipelines and Scalable LLM Architectures
              </p>
            </div>
          </GlassCard>

          <div className="md:col-span-4 flex flex-col gap-6">
            <GlassCard className="flex-1">
              <p className="text-xl font-mono leading-relaxed">
                Specializing in <span className="text-[#00ff9d] underline decoration-[#00ff9d]/30">LLMs</span>,
                <span className="text-[#00ff9d] underline decoration-[#00ff9d]/30 ml-2">MLOps</span> and
                <span className="text-[#00ff9d] underline decoration-[#00ff9d]/30 ml-2">RAG Architecture</span>
              </p>
            </GlassCard>

            <GlassCard className="flex-1">
              <p className="text-[10px] text-white/40 font-mono mb-4 uppercase tracking-widest text-[#00ff9d]/60">Tech Stack</p>
              <div className="space-y-4">
                <div>
                  <p className="text-[9px] text-white/30 uppercase mb-2 font-bold tracking-widest">Languages</p>
                  <div className="flex flex-wrap gap-1.5">
                    {["Python", "SQL", "R", "C++", "Java"].map(s => <TechBadge key={s} name={s} />)}
                  </div>
                </div>
                <div>
                  <p className="text-[9px] text-white/30 uppercase mb-2 font-bold tracking-widest">Frameworks</p>
                  <div className="flex flex-wrap gap-1.5">
                    {["LangChain", "FastAPI", "Streamlit", "HuggingFace"].map(s => <TechBadge key={s} name={s} />)}
                  </div>
                </div>
                <div>
                  <p className="text-[9px] text-white/30 uppercase mb-2 font-bold tracking-widest">Libraries</p>
                  <div className="flex flex-wrap gap-1.5">
                    {["Pandas", "NumPy", "Scikit", "Matplotlib", "Plotly"].map(s => <TechBadge key={s} name={s} />)}
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-[9px] text-white/30 uppercase mb-2 font-bold tracking-widest">Tools</p>
                    <div className="flex flex-wrap gap-1">
                      {["Docker", "Git", "MLflow"].map(s => <TechBadge key={s} name={s} />)}
                    </div>
                  </div>
                  <div>
                    <p className="text-[9px] text-white/30 uppercase mb-2 font-bold tracking-widest">Cloud</p>
                    <div className="flex flex-wrap gap-1">
                      {["AWS"].map(s => <TechBadge key={s} name={s} />)}
                    </div>
                  </div>
                </div>
              </div>
            </GlassCard>
          </div>

          <ContactCard />

          <GlassCard className="md:col-span-8 bg-white/5 border-white/10 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <Binary size={120} />
            </div>
            <p className="text-sm text-white/40 font-mono mb-4">Technical Leadership</p>
            <div className="space-y-4">
              <p className="text-2xl font-bold font-mono leading-tight">Deputy President @ AWS Cloud Club CUI</p>
              <p className="text-2xl font-bold font-mono leading-tight">Operations Manager @ GDGoc CUI</p>
            </div>
            <div className="mt-8 font-mono text-xs text-[#00ff9d] opacity-60">
              <p>{`# Training a simple model`}</p>
              <p className="text-purple-400">model = <span className="text-blue-400">RandomForest</span>(<span className="text-green-400">n_estimators=100</span>)</p>
            </div>
          </GlassCard>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="max-w-7xl mx-auto px-10 py-20">
        <h3 className="text-5xl font-bold font-mono mb-20 text-center">
          Featured <span className="text-[#00ff9d]">AI Projects</span>
        </h3>
        <div className="grid md:grid-cols-2 gap-10">
          <ProjectCard
            title="RAAMP — Autonomous Marketing Platform"
            tags={["Causal AI", "Python", "React"]}
            image="/assets/RAAMP.PNG"
            desc={
              <ul className="list-disc list-inside space-y-1">
                <li>Architected a multi-engine platform combining causal AI and trend forecasting.</li>
                <li>Built engines for Geo-Intent Prediction, Creative Intelligence, and Churn Detection.</li>
                <li>Developed APIs and ROAS dashboards enabling automated campaign insights.</li>
              </ul>
            }
          />
          <ProjectCard
            title="Caprino Pizza Chatbot"
            tags={["OpenAI", "Pinecone", "RAG"]}
            image="/assets/caprino_pizza.jpg"
            desc={
              <ul className="list-disc list-inside space-y-1">
                <li>Production chatbot handling menu, deals, and operations via RAG.</li>
                <li>Automated 24h data refresh pipeline ensuring real-time accuracy.</li>
                <li>Tuned embeddings for fast, high-precision menu retrieval.</li>
              </ul>
            }
          />
          <ProjectCard
            title="Insurance Fraud Detection"
            tags={["PySpark", "MLflow", "AWS"]}
            image="/assets/insurance_fraud.jpg"
            desc={
              <ul className="list-disc list-inside space-y-1">
                <li>PySpark ETL pipelines for fraud pattern extraction.</li>
                <li>F1: 0.79, ROC-AUC: 0.88 using optimized LightGBM modeling.</li>
                <li>Deployed MLOps system via FastAPI and AWS EC2.</li>
              </ul>
            }
          />
          <ProjectCard
            title="AcePro Interview System"
            tags={["Python", "Groq", "FAISS"]}
            image="/assets/acepro_interview.jpg"
            desc={
              <ul className="list-disc list-inside space-y-1">
                <li>Multimodal RAG pipeline for text + image reasoning.</li>
                <li>FAISS-based retrieval with optimized chunking for low-latency.</li>
                <li>Ultra-fast inference using Groq LLM integration.</li>
              </ul>
            }
          />
          <ProjectCard
            title="Study Assistant Web App"
            tags={["FastAPI", "LangChain", "Groq"]}
            image="/assets/study_assistant.jpg"
            desc={
              <ul className="list-disc list-inside space-y-1">
                <li>Tool with structured Q&A, quiz generator, and analytics.</li>
                <li>Vector search + chain-of-thought for contextual responses.</li>
                <li>Dashboards for tracking pace and difficulty trends.</li>
              </ul>
            }
          />
          <ProjectCard
            title="Women Health Expert"
            tags={["Groq", "FastAPI", "React"]}
            image="/assets/women_health.jpg"
            desc={
              <div className="space-y-2">
                <p className="font-bold text-[#00ff9d]">AI-Powered Health Assistant</p>
                <ul className="list-disc list-inside space-y-1">
                  <li>Built a specialized AI chatbot providing reliable medical info.</li>
                  <li>Implemented Groq/OpenAI for conversational intelligence.</li>
                  <li>Designed RAG architecture using FastAPI and Pinecone.</li>
                  <li>Features: Persistent chat (Firebase), Real-time TTS, Interactive UI.</li>
                </ul>
              </div>
            }
          />
        </div>
      </section>

      {/* Experience Section */}
      <section className="max-w-7xl mx-auto px-10 py-20">
        <h2 className="text-5xl font-bold font-mono mb-16 text-center">Professional <span className="text-[#00ff9d]">Path</span></h2>
        <div className="grid md:grid-cols-2 gap-8">
          <ExperienceCard
            icon={<BrainCircuit className="text-[#00ff9d]" />}
            title="AI Engineer — Cofttech"
            period="Sep 2025 – Present"
            desc={
              <ul className="list-disc list-inside space-y-1">
                <li>Engineered RAG-based conversational systems using ranker tuning and LLM-driven logic to improve accuracy.</li>
                <li>Developed containerized microservices for AI products using Docker, improving CI/CD integration.</li>
                <li>Conducted performance optimization using quantization and prompt engineering.</li>
              </ul>
            }
          />
          <ExperienceCard
            icon={<Users className="text-[#00ff9d]" />}
            title="AI/ML Intern — Centaic, NASTP"
            period="Aug 2025 – Sep 2025"
            desc={
              <ul className="list-disc list-inside space-y-1">
                <li>Built a real-time pilot-training analytics system using aircraft telemetry for competency metrics.</li>
                <li>Integrated dashboards into the PAF trainee application, automating evaluation workflows.</li>
                <li>Containerized ML pipelines via Docker + AWS for high-frequency usage.</li>
              </ul>
            }
          />
          <ExperienceCard
            icon={<Globe className="text-[#00ff9d]" />}
            title="Teacher (Part-Time) — VSC"
            period="Sep 2023 – Mar 2025"
            desc={
              <div className="space-y-2">
                <Link
                  href="/assets/VSC_experienceletter.pdf"
                  target="_blank"
                  className="inline-flex items-center gap-2 text-[#00ff9d] hover:underline text-xs tracking-wider uppercase font-mono mb-2"
                >
                  <ExternalLink size={12} /> View Experience Letter
                </Link>
                <ul className="list-disc list-inside space-y-1">
                  <li>Developed engaging lesson plans for algebra, calculus, and statistics.</li>
                  <li>Used interactive digital tools to enhance student understanding and collaborative learning.</li>
                  <li>Monitored student progress through regular assessments and personalized feedback.</li>
                  <li>Strengthened students’ long-term academic performance by building strong conceptual foundations.</li>
                </ul>
              </div>
            }
          />
          <ExperienceCard
            icon={<Cpu className="text-[#00ff9d]" />}
            title="AI Intern — Techlign"
            period="Jul 2024 – Aug 2024"
            desc={
              <div className="space-y-2">
                <Link
                  href="/assets/Techlign_experience_letter.pdf"
                  target="_blank"
                  className="inline-flex items-center gap-2 text-[#00ff9d] hover:underline text-xs tracking-wider uppercase font-mono mb-2"
                >
                  <ExternalLink size={12} /> View Experience Letter
                </Link>
                <ul className="list-disc list-inside space-y-1">
                  <li>Improved ML pipeline performance by 2× via hyperparameter tuning and optimization.</li>
                  <li>Built 10+ ML pipelines across NLP, CV, and analytics using HuggingFace.</li>
                  <li>Fine-tuned transformer models (BERT, ViT) to improve domain robustness.</li>
                </ul>
              </div>
            }
          />
        </div>
      </section>

      {/* Co-Curricular & Leadership Section */}
      <section className="max-w-7xl mx-auto px-10 py-20">
        <h2 className="text-5xl font-bold font-mono mb-16 text-center">Co-Curricular & <span className="text-[#00ff9d]">Leadership</span></h2>
        <div className="grid md:grid-cols-2 gap-8">
          <ExperienceCard
            icon={<Users className="text-[#00ff9d]" />}
            title="Operations Manager — GDG CUI"
            period="Sep 2025 – Present"
            desc={
              <ul className="list-disc list-inside space-y-1">
                <li>Leading operational planning and execution of technical events, workshops, and community initiatives.</li>
                <li>Coordinating with teams, speakers, and stakeholders to ensure smooth event delivery.</li>
                <li>Supporting student engagement in Google technologies and developer culture.</li>
              </ul>
            }
          />
          <ExperienceCard
            icon={<Globe className="text-[#00ff9d]" />}
            title="Member — PUAN"
            period="Mar 2020 – Present"
            desc={
              <ul className="list-disc list-inside space-y-1">
                <li>Member of the Pakistan U.S. Embassy Alumni Network (PUAN).</li>
                <li>Active member participating in leadership, networking, and community development initiatives.</li>
                <li>Engaged in programs focused on education, policy dialogue, and youth empowerment.</li>
              </ul>
            }
          />
        </div>
      </section>

      {/* Journey Timeline */}
      <section className="max-w-7xl mx-auto px-10 py-20">
        <div className="mb-16">
          <h3 className="text-5xl font-bold font-mono mb-6">My Journey <span className="text-[#00ff9d]">Report</span></h3>
          <p className="text-white/60 leading-relaxed max-w-3xl font-mono text-sm">
            I’ve had the opportunity to develop software across a wide range of environments, from small side projects to internships and work with larger organizations. Along the way, I’ve balanced academics, leadership roles, and hands-on industry experience. Below is a timeline highlighting key milestones from my journey.
          </p>
        </div>

        <div className="relative pl-8 border-l border-white/10 space-y-20">
          <TimelineItem
            year="2025"
            title="Advanced GenAI"
            desc="It’s been an exciting year finishing my FYP while building multiple systems and organizing and hosting amazing events and general meetings for AWS Cloud Club CUI and GDGOC CUI. I secured 3rd position in my semester, received a laptop on merit through the Prime Minister Laptop Scheme, and participated in a speed coding event. I also completed a one-month internship at Cofttech, which led to a job, followed by another internship at NASTP where I worked on impactful projects, while collaborating with friends on various business ideas and learning to balance it all along the way."
            images={[
              "/assets/post8.PNG",
              "/assets/post7.PNG",
              "/assets/fyp1.jpg",
              "/assets/NASTP_intership.jpg",
              "/assets/president_laptop.jpg",
              "/assets/gdg1.jpg"
            ]}
          />
          <TimelineItem
            year="2024"
            title="Cloud & AI Integration"
            desc="Ranked in the top 3 for both semesters, started learning GenAI and experimenting with projects, completed an internship at Techlign, and attended multiple hands-on workshops with AWS."
            images={[
              "/assets/2024_1.jpg",
              "/assets/2024_2.jpg",
              "/assets/2024_3.jpg",
              "/assets/2024_4.jpg"
            ]}
          />
        </div>
      </section>

      {/* Let's Talk Section */}
      <section className="max-w-4xl mx-auto px-10 py-32 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="space-y-8"
        >
          <h2 className="text-5xl md:text-7xl font-bold font-mono">
            Let&apos;s <span className="text-[#00ff9d]">Talk</span>
          </h2>
          <p className="text-white/60 font-mono text-sm max-w-2xl mx-auto leading-relaxed">
            What led you here? What are you looking for? I would love to hear from you over a virtual coffee chat!
          </p>

          <div className="flex flex-col md:flex-row items-center justify-center gap-6 pt-8">
            <Link
              href="/contact"
              className="group relative px-8 py-4 bg-white/5 border border-white/10 rounded-full overflow-hidden transition-all hover:bg-white/10"
            >
              <div className="relative z-10 flex items-center gap-2 font-mono font-bold text-white">
                Let&apos;s get in touch <Send size={16} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </div>
            </Link>

            <Link
              href="/personal"
              className="px-8 py-4 rounded-full border border-[#00ff9d] text-[#00ff9d] font-mono font-bold text-sm hover:bg-[#00ff9d]/10 transition-colors shadow-[0_0_20px_rgba(0,255,157,0.1)] hover:shadow-[0_0_30px_rgba(0,255,157,0.2)]"
            >
              Peer through my Personal Life
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="max-w-7xl mx-auto px-10 pt-20 border-t border-white/5 flex flex-col items-center">
        <p className="text-white/20 font-mono text-sm">© 2026 Noor E Eman. Built with Excellence.</p>
      </footer>
    </main >
  );
}

function ContactCard() {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText("malik.noor.eman@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <GlassCard className="md:col-span-4 bg-gradient-to-br from-emerald-600 to-teal-800 !border-0 text-center py-12">
      <h4 className="text-3xl font-bold font-mono mb-8 text-white">Do you want to ask a question?</h4>
      <div className="space-y-4 px-6">
        <button
          onClick={handleCopy}
          className="bg-black/40 hover:bg-black/60 transition-all px-6 py-6 rounded-xl border border-white/10 flex items-center justify-center gap-3 mx-auto font-mono text-sm w-full group relative overflow-hidden"
        >
          <motion.div
            initial={false}
            animate={{ y: copied ? -80 : 0 }}
            className="flex items-center gap-2 text-white/60"
          >
            <Copy size={20} /> Copy Email
          </motion.div>
          <motion.div
            initial={{ y: 80 }}
            animate={{ y: copied ? 0 : 80 }}
            className="absolute flex items-center justify-center gap-2 text-[#00ff9d] font-bold"
          >
            <Check size={20} /> Email is Copied!
          </motion.div>
        </button>
        <Link
          href="tel:+923355180227"
          className="bg-black/40 hover:bg-black/60 transition-colors px-6 py-3 rounded-xl border border-white/10 flex items-center justify-center gap-3 mx-auto font-mono text-xs w-full block"
        >
          <span className="text-white/60 opacity-50 uppercase tracking-widest text-[10px]">Or Call me</span>
          <p className="text-white font-bold">0335 5180227</p>
        </Link>
      </div>
    </GlassCard>
  );
}

function SocialIcon({ icon, href }: { icon: React.ReactNode, href: string }) {
  return (
    <Link
      href={href}
      target="_blank"
      className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:border-[#00ff9d] hover:text-[#00ff9d] transition-all cursor-pointer"
    >
      {icon}
    </Link>
  );
}

function StatCard({ value, label }: { value: string, label: string }) {
  return (
    <div className="flex items-baseline gap-4">
      <span className="text-5xl md:text-7xl font-bold font-mono underline decoration-[#00ff9d]/30 decoration-8 underline-offset-8 decoration-skip-ink">{value}</span>
      <span className="text-xs md:text-sm text-white/40 uppercase font-mono tracking-wider max-w-[80px] leading-tight">{label}</span>
    </div>
  );
}

function TechBadge({ name }: { name: string }) {
  return (
    <span className="px-3 py-1 bg-white/5 border border-white/10 rounded text-sm font-mono text-white/60">
      {name}
    </span>
  );
}

function ProjectCard({ title, tags, image, desc }: { title: string, tags: string[], image: string, desc: React.ReactNode }) {
  return (
    <GlassCard className="!p-0 group overflow-hidden border-[#00ff9d]/20 h-full flex flex-col">
      <div className="relative h-64 w-full shrink-0">
        <Image src={image} alt={title} layout="fill" objectFit="cover" className="group-hover:scale-110 transition-transform duration-500 opacity-60" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
      </div>
      <div className="p-8 space-y-4 relative -mt-10 flex-grow">
        <div className="flex flex-wrap gap-2">
          {tags.map(tag => (
            <span key={tag} className="text-[10px] uppercase tracking-widest font-mono bg-[#00ff9d]/20 text-[#00ff9d] px-2 py-0.5 rounded">
              {tag}
            </span>
          ))}
        </div>
        <h4 className="text-3xl font-bold font-mono">{title}</h4>
        <div className="text-white/60 font-mono text-sm space-y-2 leading-relaxed">
          {desc}
        </div>
      </div>
    </GlassCard>
  );
}

function ExperienceCard({ icon, title, period, desc }: { icon: React.ReactNode, title: string, period: string, desc: React.ReactNode }) {
  return (
    <GlassCard className="flex-row items-start gap-6 border-[#00ff9d]/5 h-full">
      <div className="w-12 h-12 rounded-lg bg-[#00ff9d]/5 border border-[#00ff9d]/20 flex items-center justify-center shrink-0">
        {icon}
      </div>
      <div className="space-y-2">
        <h4 className="text-xl font-bold font-mono">{title}</h4>
        <p className="text-[#00ff9d]/60 text-xs font-mono">{period}</p>
        <div className="text-white/60 leading-relaxed text-sm">{desc}</div>
      </div>
    </GlassCard>
  );
}

function TimelineItem({ year, title, desc, images }: { year: string, title: string, desc: string, images?: string[] }) {
  return (
    <div className="relative">
      <div className="absolute -left-[41px] top-0 w-4 h-4 rounded-full bg-[#00ff9d] neon-border" />
      <div className="space-y-4">
        <span className="text-[#00ff9d] font-mono text-2xl font-bold">{year}</span>
        <div className="space-y-2">
          <h4 className="text-3xl font-bold font-mono">{title}</h4>
          <p className="text-white/60 font-mono text-sm leading-relaxed max-w-4xl text-justify">{desc}</p>
        </div>
        {images && images.length > 0 && (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 pt-6">
            {images.map((img, idx) => (
              <div key={idx} className="aspect-video bg-white/5 rounded-xl border border-white/10 overflow-hidden relative group">
                <Image
                  src={img}
                  alt={`${title} highlight ${idx + 1}`}
                  layout="fill"
                  objectFit="cover"
                  className="group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-transparent group-hover:bg-black/20 transition-colors" />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

