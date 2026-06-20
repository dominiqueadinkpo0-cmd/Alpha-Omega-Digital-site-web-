import { Layout } from "../components/layout/Layout";
import { FolderKanban, FileText, CreditCard, MessageSquare, Clock, CheckCircle2, CircleDashed } from "lucide-react";

export default function Dashboard() {
  return (
    <Layout>
      <div className="min-h-screen bg-slate-50 pt-10 pb-20">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="mb-10">
            <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Espace Client</h1>
            <p className="text-slate-500 mt-2">Bienvenue dans votre espace sécurisé ALPHA OMÉGA DIGITAL.</p>
          </div>

          <div className="grid lg:grid-cols-[250px_1fr] gap-8">
            {/* Sidebar */}
            <div className="bg-white rounded-3xl border border-slate-200 p-6 h-fit shadow-sm">
              <nav className="space-y-2">
                <a href="#" className="flex items-center gap-3 px-4 py-3 rounded-xl bg-slate-900 text-white font-medium shadow-sm transition">
                  <FolderKanban size={18} /> Mes Projets
                </a>
                <a href="#" className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-600 hover:bg-slate-50 font-medium transition">
                  <FileText size={18} /> Documents
                </a>
                <a href="#" className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-600 hover:bg-slate-50 font-medium transition">
                  <CreditCard size={18} /> Paiements
                </a>
                <a href="#" className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-600 hover:bg-slate-50 font-medium transition">
                  <MessageSquare size={18} /> Messages
                </a>
              </nav>
            </div>

            {/* Main Content */}
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-slate-900 mb-6">Projets actifs</h2>
              
              {/* Project Card */}
              <div className="bg-white rounded-3xl border border-slate-200 p-8 shadow-sm">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-xl font-bold text-slate-900">E-Commerce Premium</h3>
                      <span className="bg-blue-50 text-primary text-xs font-semibold px-2.5 py-1 rounded-full flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" /> En cours
                      </span>
                    </div>
                    <p className="text-sm text-slate-500">Création sur mesure Next.js + Stripe</p>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-medium text-slate-900 mb-1">Avancement: 65%</div>
                    <div className="w-48 h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full bg-primary rounded-full w-[65%]" />
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  {[
                    { title: "Cadrage & Design UX/UI", status: "done" },
                    { title: "Développement Front-end", status: "done" },
                    { title: "Intégration Back-end & Paiement", status: "progress" },
                    { title: "Tests & Optimisation", status: "pending" },
                    { title: "Déploiement", status: "pending" },
                  ].map((task, i) => (
                    <div key={i} className="flex items-center justify-between p-4 rounded-2xl border border-slate-100 bg-slate-50/50">
                      <div className="flex items-center gap-3">
                        {task.status === "done" && <CheckCircle2 className="text-emerald-500" size={20} />}
                        {task.status === "progress" && <Clock className="text-primary" size={20} />}
                        {task.status === "pending" && <CircleDashed className="text-slate-300" size={20} />}
                        <span className={`font-medium ${task.status === "pending" ? "text-slate-400" : "text-slate-700"}`}>
                          {task.title}
                        </span>
                      </div>
                      <span className="text-xs font-semibold uppercase tracking-wider">
                        {task.status === "done" && <span className="text-emerald-500">Terminé</span>}
                        {task.status === "progress" && <span className="text-primary">En cours</span>}
                        {task.status === "pending" && <span className="text-slate-400">À venir</span>}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Past Project Card */}
              <div className="bg-white rounded-3xl border border-slate-200 p-8 shadow-sm opacity-75">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-xl font-bold text-slate-900">Audit Architecture</h3>
                      <span className="bg-emerald-50 text-emerald-600 text-xs font-semibold px-2.5 py-1 rounded-full flex items-center gap-1.5">
                        <CheckCircle2 size={12} /> Livré
                      </span>
                    </div>
                    <p className="text-sm text-slate-500">Analyse de l'infrastructure existante</p>
                  </div>
                  <button className="text-sm font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200 px-4 py-2 rounded-xl transition">
                    Télécharger le rapport
                  </button>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
