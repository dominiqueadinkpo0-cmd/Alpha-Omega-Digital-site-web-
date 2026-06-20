import { Layout } from "../components/layout/Layout";
import { motion } from "framer-motion";
import { ArrowRight, Code2, Cloud, ShieldCheck, Zap, Layers, BarChart, CheckCircle2, ChevronRight, Quote, Clock, ArrowUpRight } from "lucide-react";
import { Link } from "wouter";
import { useSubmitContact, useListBlogPosts } from "@workspace/api-client-react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { SiNextdotjs, SiReact, SiTypescript, SiNodedotjs, SiPostgresql, SiTailwindcss, SiFramer, SiFirebase } from "react-icons/si";
import ecommerceImg from "../assets/portfolio/ecommerce.png";
import saasImg from "../assets/portfolio/saas.png";
import fintechImg from "../assets/portfolio/fintech.png";

const contactSchema = z.object({
  name: z.string().min(2, "Nom requis"),
  email: z.string().email("Email invalide"),
  phone: z.string().optional(),
  service: z.string().optional(),
  message: z.string().min(10, "Message trop court"),
});

export default function Home() {
  const { data: posts } = useListBlogPosts();
  const contactMutation = useSubmitContact();
  
  const form = useForm<z.infer<typeof contactSchema>>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", phone: "", service: "", message: "" }
  });

  const onSubmit = (data: z.infer<typeof contactSchema>) => {
    contactMutation.mutate({ data }, {
      onSuccess: () => {
        form.reset();
        alert("Message envoyé avec succès !");
      }
    });
  };

  return (
    <Layout>
      {/* 2. HERO SECTION */}
      <section className="relative pt-20 pb-32 overflow-hidden bg-white">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-50/50 via-white to-white pointer-events-none" />
        <div className="container mx-auto px-6 relative">
          <div className="grid lg:grid-cols-2 gap-16 items-center min-h-[70vh]">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="max-w-2xl"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-100 border border-slate-200 text-xs font-medium text-slate-600 mb-8">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                ADINKPO — Architecte Digital & Ingénieur Web
              </div>
              <h1 className="text-[clamp(3rem,7vw,6rem)] font-extrabold tracking-[-3px] leading-[1.1] text-slate-900 mb-6">
                DE LA VISION À L'ÉCRAN — CHAQUE PIXEL PENSÉ AVEC INTENTION.
              </h1>
              <p className="text-lg text-slate-500 mb-10 leading-[1.8] max-w-xl">
                Développement web haut de gamme, plateformes SaaS, automatisation métier et expériences digitales conçues pour les entreprises ambitieuses.
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <Link href="/devis" className="bg-primary text-white px-8 py-4 rounded-full font-semibold hover:bg-blue-700 transition shadow-lg hover:shadow-xl hover:-translate-y-0.5 flex items-center gap-2">
                  Démarrer un projet <ArrowRight size={18} />
                </Link>
                <a href="#portfolio" className="px-8 py-4 rounded-full font-semibold text-slate-700 bg-white border border-slate-200 hover:border-slate-300 hover:bg-slate-50 transition">
                  Voir nos réalisations
                </a>
              </div>
            </motion.div>

            <div className="relative hidden lg:block h-[600px]">
              {/* Glow blobs */}
              <div className="absolute top-10 right-10 w-72 h-72 bg-blue-400/10 rounded-full blur-3xl pointer-events-none" />
              <div className="absolute bottom-20 left-0 w-56 h-56 bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />

              {/* Founder portrait — centred */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1, ease: "easeOut" }}
                className="absolute inset-0 flex items-center justify-center"
              >
                <div className="relative w-[300px] h-[380px]">
                  {/* Subtle gold ring */}
                  <div className="absolute -inset-1.5 rounded-3xl bg-gradient-to-br from-amber-400/30 via-transparent to-transparent" />
                  <img
                    src="/founder.png"
                    alt="ADINKPO Amour Dominique Koffi — Architecte Digital"
                    className="w-full h-full object-cover object-top rounded-3xl shadow-[0_32px_64px_rgba(0,0,0,0.18)] border border-white/10"
                  />
                  {/* Name badge at the bottom of the portrait */}
                  <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap bg-white/90 backdrop-blur-md border border-slate-100 shadow-lg rounded-2xl px-5 py-3 flex items-center gap-3">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0" />
                    <div>
                      <p className="text-xs font-bold text-slate-900 leading-tight">Adinkpo Amour Dominique Koffi</p>
                      <p className="text-[10px] text-slate-500 leading-tight mt-0.5">Architecte Digital & Ingénieur Web</p>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Floating card — top right */}
              <motion.div
                animate={{ y: [0, -14, 0] }}
                transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-8 right-0 w-64 bg-white/90 backdrop-blur-xl border border-slate-100 p-5 rounded-2xl shadow-[0_16px_40px_rgba(0,0,0,0.07)] z-10"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="w-9 h-9 rounded-xl bg-blue-50 text-primary flex items-center justify-center">
                    <BarChart size={18} />
                  </div>
                  <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    99/100
                  </span>
                </div>
                <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                  <motion.div initial={{ width: 0 }} animate={{ width: "99%" }} transition={{ duration: 1.5, delay: 0.5 }} className="h-full bg-primary rounded-full" />
                </div>
                <p className="text-[11px] text-slate-400 mt-2">Lighthouse Score</p>
              </motion.div>

              {/* Floating card — bottom left */}
              <motion.div
                animate={{ y: [0, 16, 0] }}
                transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
                className="absolute bottom-12 left-0 w-60 bg-slate-900 text-white p-5 rounded-2xl shadow-2xl z-20 border border-slate-800"
              >
                <p className="text-xs text-slate-400 mb-1">Projet en cours</p>
                <h3 className="font-semibold text-sm mb-3">E-Commerce Premium</h3>
                <div className="flex items-center gap-3">
                  <div className="flex-1 h-1 bg-slate-800 rounded-full overflow-hidden">
                    <div className="w-[85%] h-full bg-blue-500 rounded-full" />
                  </div>
                  <span className="text-xs font-medium">85%</span>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. STATS BAR */}
      <section className="border-y border-slate-100 bg-slate-50/50 py-12">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-slate-200/50">
            {[
              { label: "+20", desc: "Projets livrés" },
              { label: "99%", desc: "Satisfaction client" },
              { label: "99+", desc: "Score Lighthouse" },
              { label: "100%", desc: "Solutions scalables" },
            ].map((stat, i) => (
              <div key={i} className="text-center px-4">
                <div className="text-3xl lg:text-4xl font-bold text-slate-900 mb-2">{stat.label}</div>
                <div className="text-sm text-slate-500 font-medium">{stat.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. SERVICES SECTION */}
      <section id="services" className="py-32 bg-white">
        <div className="container mx-auto px-6">
          <div className="mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4 tracking-tight">Nos Services</h2>
            <p className="text-lg text-slate-500 max-w-2xl">Expertise technique pointue pour des solutions digitales robustes et élégantes.</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: Code2, title: "Développement Web", desc: "Sites et applications web sur mesure, performants et SEO-friendly." },
              { icon: Cloud, title: "Plateformes SaaS", desc: "Architecture scalable, multi-tenant et bases de données robustes." },
              { icon: ShieldCheck, title: "Applications Sécurisées", desc: "Sécurité avancée, protection des données et conformité aux standards." },
              { icon: Zap, title: "Automatisation Digitale", desc: "Workflows intelligents, intégration d'APIs et gain de productivité." },
              { icon: Layers, title: "Interfaces Premium UX/UI", desc: "Design systems complets et expériences utilisateur mémorables." },
              { icon: BarChart, title: "Stratégie Digitale", desc: "Conseil technique, audit et accompagnement vers la croissance." }
            ].map((service, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group relative bg-white p-8 rounded-3xl border border-slate-200 hover:border-transparent hover:shadow-[0_20px_40px_rgba(0,0,0,0.06)] transition-all duration-300 overflow-hidden"
              >
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-blue-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center text-slate-900 group-hover:bg-primary group-hover:text-white transition-colors mb-6">
                  <service.icon size={24} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{service.title}</h3>
                <p className="text-slate-500 leading-relaxed">{service.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. PROCESS SECTION */}
      <section id="process" className="py-32 bg-slate-900 text-white overflow-hidden relative">
        <div className="container mx-auto px-6">
          <div className="mb-20 md:text-center">
            <h2 className="text-4xl font-bold mb-4 tracking-tight">Notre Processus</h2>
            <p className="text-lg text-slate-400 max-w-2xl mx-auto">Une méthodologie rigoureuse pour garantir l'excellence à chaque étape du projet.</p>
          </div>

          <div className="relative">
            <div className="absolute top-1/2 left-0 w-full h-[1px] bg-slate-800 -translate-y-1/2 hidden md:block" />
            <div className="flex flex-col md:flex-row justify-between gap-8 md:gap-4 relative z-10">
              {[
                { step: "01", title: "Analyse", desc: "Cadrage stratégique" },
                { step: "02", title: "Architecture", desc: "Structure évolutive" },
                { step: "03", title: "UX/UI", desc: "Design premium" },
                { step: "04", title: "Code", desc: "Développement pur" },
                { step: "05", title: "Optimisation", desc: "Perf & Sécurité" },
                { step: "06", title: "Déploiement", desc: "Mise en ligne" },
                { step: "07", title: "Suivi", desc: "Évolution continue" }
              ].map((item, i) => (
                <div key={i} className="flex md:flex-col items-center gap-6 md:gap-4 text-left md:text-center">
                  <div className="w-12 h-12 shrink-0 rounded-full bg-slate-900 border-2 border-slate-700 flex items-center justify-center font-bold text-sm text-slate-400 group-hover:border-primary transition-colors relative">
                    {item.step}
                  </div>
                  <div>
                    <div className="font-bold mb-1">{item.title}</div>
                    <div className="text-xs text-slate-500">{item.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. PORTFOLIO SECTION */}
      <section id="portfolio" className="py-32 bg-slate-50">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <h2 className="text-4xl font-bold text-slate-900 mb-4 tracking-tight">Nos Réalisations</h2>
              <p className="text-lg text-slate-500 max-w-2xl">Découvrez comment nous transformons des idées complexes en produits digitaux performants.</p>
            </div>
            <Link href="/portfolio" className="inline-flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all">
              Voir tous les projets <ArrowRight size={18} />
            </Link>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {[
              { img: "/cover-web.jpg", title: "E-Commerce Premium Textile", tags: ["Next.js", "Stripe", "PostgreSQL"], desc: "Boutique en ligne haut de gamme avec expérience d'achat fluide." },
              { img: saasImg, title: "Plateforme SaaS RH", tags: ["React", "Node.js", "AWS"], desc: "Gestion des ressources humaines, dashboards et analytics." },
              { img: fintechImg, title: "Application Fintech", tags: ["React Native", "Node.js"], desc: "Solution de paiement sécurisé pour le marché ouest-africain." }
            ].map((project, i) => (
              <div key={i} className="group cursor-pointer">
                <div className="relative rounded-3xl overflow-hidden mb-6 bg-white border border-slate-200 aspect-[4/3]">
                  <img src={project.img} alt={project.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-slate-900/0 group-hover:bg-slate-900/20 transition-colors duration-500 flex items-center justify-center opacity-0 group-hover:opacity-100">
                    <span className="bg-white text-slate-900 px-6 py-3 rounded-full font-semibold text-sm shadow-xl flex items-center gap-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                      Voir le projet <ArrowUpRight size={16} />
                    </span>
                  </div>
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">{project.title}</h3>
                <p className="text-slate-500 text-sm mb-4">{project.desc}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map(tag => (
                    <span key={tag} className="text-xs font-medium text-slate-600 bg-slate-100 px-3 py-1 rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. WHY US & 8. TECH STACK */}
      <section className="py-32 bg-white border-b border-slate-100">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-20">
            <div>
              <h2 className="text-4xl font-bold text-slate-900 mb-8 tracking-tight">Pourquoi nous choisir ?</h2>
              <div className="space-y-6">
                {[
                  "Architecture scalable conçue pour grandir",
                  "UX moderne, intuitive et mémorable",
                  "Sécurité avancée et protection des données",
                  "Haute performance (Scores Lighthouse 99+)",
                  "Accompagnement stratégique continu",
                  "Code premium propre et maintenable"
                ].map((point, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <div className="mt-1 w-6 h-6 rounded-full bg-blue-50 text-primary flex items-center justify-center shrink-0">
                      <CheckCircle2 size={16} />
                    </div>
                    <span className="text-slate-700 font-medium">{point}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-slate-50 rounded-3xl p-10 border border-slate-200">
              <h3 className="text-2xl font-bold text-slate-900 mb-8">Technologies Maîtrisées</h3>
              <div className="grid grid-cols-4 gap-6">
                {[
                  { icon: SiNextdotjs, name: "Next.js" },
                  { icon: SiReact, name: "React" },
                  { icon: SiTypescript, name: "TypeScript" },
                  { icon: SiNodedotjs, name: "Node.js" },
                  { icon: SiPostgresql, name: "PostgreSQL" },
                  { icon: SiTailwindcss, name: "Tailwind" },
                  { icon: SiFramer, name: "Framer" },
                  { icon: SiFirebase, name: "Firebase" }
                ].map((tech, i) => (
                  <div key={i} className="flex flex-col items-center gap-3 group">
                    <div className="w-16 h-16 rounded-2xl bg-white border border-slate-200 flex items-center justify-center text-slate-400 group-hover:text-primary group-hover:border-primary group-hover:shadow-lg transition-all duration-300">
                      <tech.icon size={28} />
                    </div>
                    <span className="text-xs font-medium text-slate-500">{tech.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. VISION SECTION */}
      <section id="vision" className="py-32 text-white relative overflow-hidden">
        {/* Peacock background image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/bg-vision.jpg')" }}
        />
        {/* Dark overlay to keep text legible */}
        <div className="absolute inset-0 bg-slate-900/80" />
        <div className="container mx-auto px-6 relative z-10 text-center max-w-4xl">
          <Quote size={48} className="mx-auto text-primary mb-8 opacity-50" />
          <h2 className="text-3xl md:text-5xl font-bold leading-tight mb-8">
            "Construire des expériences digitales modernes capables d'élever les entreprises africaines au niveau international."
          </h2>
          <div className="text-slate-400 font-medium">
            — ADINKPO, Fondateur
          </div>
        </div>
      </section>

      {/* 10. TESTIMONIALS */}
      <section className="py-32 bg-slate-50">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-bold text-slate-900 mb-16 tracking-tight text-center">Ce que disent nos clients</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: "Kofi A.", role: "CEO TechBenin", text: "ALPHA OMÉGA DIGITAL a transformé notre présence digitale. Un niveau d'expertise rare en Afrique de l'Ouest." },
              { name: "Marie D.", role: "Directrice Marketing, Lomé", text: "Leur rigueur technique et leur sens du design font la différence. Projet livré en avance sur le planning." },
              { name: "Ibrahim S.", role: "Fondateur StartupHub", text: "Une collaboration exceptionnelle. Notre plateforme SaaS tourne à pleine puissance depuis le lancement." }
            ].map((t, i) => (
              <div key={i} className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm relative">
                <Quote size={24} className="text-slate-200 absolute top-8 right-8" />
                <p className="text-slate-600 mb-8 leading-relaxed relative z-10">"{t.text}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center font-bold text-slate-700 text-sm">
                    {t.name.split(' ')[0][0]}{t.name.split(' ')[1]?.[0]}
                  </div>
                  <div>
                    <div className="font-bold text-slate-900 text-sm">{t.name}</div>
                    <div className="text-xs text-slate-500">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 11. BLOG PREVIEW */}
      <section className="py-32 bg-white">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <h2 className="text-4xl font-bold text-slate-900 mb-4 tracking-tight">Insights & Ressources</h2>
              <p className="text-lg text-slate-500 max-w-2xl">Dernières réflexions sur l'ingénierie web, le design et l'innovation.</p>
            </div>
            <Link href="/blog" className="inline-flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all">
              Voir tous les articles <ArrowRight size={18} />
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {posts?.slice(0, 3).map((post) => (
              <Link key={post.id} href={`/blog/${post.slug}`} className="group block">
                <div className="bg-slate-50 rounded-3xl p-6 border border-slate-200 hover:border-primary/50 transition-colors h-full flex flex-col">
                  <div className="flex justify-between items-center mb-6">
                    <span className="text-xs font-semibold text-primary bg-blue-50 px-3 py-1 rounded-full">{post.category}</span>
                    <span className="text-xs text-slate-400 flex items-center gap-1"><Clock size={12}/> {post.readTime}</span>
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-primary transition-colors">{post.title}</h3>
                  <p className="text-slate-500 text-sm mb-6 flex-1">{post.excerpt}</p>
                  <div className="text-sm font-semibold text-slate-900 inline-flex items-center gap-1 group-hover:gap-2 transition-all">
                    Lire l'article <ChevronRight size={16} />
                  </div>
                </div>
              </Link>
            ))}
            {!posts && [1,2,3].map(i => (
              <div key={i} className="bg-slate-50 rounded-3xl p-6 border border-slate-200 animate-pulse h-64" />
            ))}
          </div>
        </div>
      </section>

      {/* 12. CONTACT */}
      <section id="contact" className="py-32 bg-slate-900 text-white relative overflow-hidden">
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-4xl lg:text-5xl font-bold mb-6 tracking-tight">Démarrons un projet ensemble.</h2>
              <p className="text-lg text-slate-400 mb-12">Prêt à transformer votre vision en réalité digitale ? Laissez-nous un message.</p>
              
              <div className="space-y-8">
                <div>
                  <div className="text-sm font-semibold text-slate-500 mb-2">Téléphone / WhatsApp</div>
                  <div className="text-2xl font-bold">+229 01 67 72 80 61</div>
                </div>
                <div>
                  <div className="text-sm font-semibold text-slate-500 mb-2">Email</div>
                  <div className="text-2xl font-bold text-primary">Alphaomegadigital35@gmail.com</div>
                </div>
                <div>
                  <div className="text-sm font-semibold text-slate-500 mb-2">Localisation</div>
                  <div className="text-xl font-medium">Bénin, Afrique de l'Ouest</div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-3xl p-8 lg:p-10 text-slate-900">
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-slate-700">Nom complet</label>
                    <input {...form.register("name")} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary focus:bg-white transition" placeholder="John Doe" />
                    {form.formState.errors.name && <span className="text-red-500 text-xs">{form.formState.errors.name.message}</span>}
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-slate-700">Email</label>
                    <input type="email" {...form.register("email")} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary focus:bg-white transition" placeholder="john@company.com" />
                    {form.formState.errors.email && <span className="text-red-500 text-xs">{form.formState.errors.email.message}</span>}
                  </div>
                </div>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-slate-700">Téléphone (Optionnel)</label>
                    <input {...form.register("phone")} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary focus:bg-white transition" placeholder="+229 ..." />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-slate-700">Service souhaité</label>
                    <select {...form.register("service")} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary focus:bg-white transition">
                      <option value="">Sélectionnez un service</option>
                      <option value="web">Développement Web</option>
                      <option value="saas">Plateforme SaaS</option>
                      <option value="automation">Automatisation</option>
                      <option value="other">Autre</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">Message</label>
                  <textarea {...form.register("message")} rows={4} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary focus:bg-white transition resize-none" placeholder="Parlez-nous de votre projet..." />
                  {form.formState.errors.message && <span className="text-red-500 text-xs">{form.formState.errors.message.message}</span>}
                </div>

                <button type="submit" disabled={contactMutation.isPending} className="w-full bg-primary text-white py-4 rounded-xl font-bold hover:bg-blue-700 transition disabled:opacity-70 disabled:cursor-not-allowed flex justify-center items-center gap-2">
                  {contactMutation.isPending ? "Envoi en cours..." : "Envoyer le message"}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

    </Layout>
  );
}
