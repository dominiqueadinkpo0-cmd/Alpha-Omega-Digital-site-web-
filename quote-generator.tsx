import { Layout } from "../components/layout/Layout";
import { useState } from "react";
import { useSubmitQuote } from "@workspace/api-client-react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, CheckCircle2, ChevronLeft } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const quoteSchema = z.object({
  projectType: z.string().min(1, "Veuillez sélectionner un type de projet"),
  budget: z.string().min(1, "Veuillez indiquer un budget"),
  name: z.string().min(2, "Nom requis"),
  email: z.string().email("Email invalide"),
  phone: z.string().optional(),
  description: z.string().optional(),
});

type QuoteFormData = z.infer<typeof quoteSchema>;

export default function QuoteGenerator() {
  const [step, setStep] = useState(1);
  const [result, setResult] = useState<any>(null);
  
  const quoteMutation = useSubmitQuote();
  
  const form = useForm<QuoteFormData>({
    resolver: zodResolver(quoteSchema),
    defaultValues: { projectType: "", budget: "", name: "", email: "", phone: "", description: "" }
  });

  const onSubmit = (data: QuoteFormData) => {
    quoteMutation.mutate({ data }, {
      onSuccess: (res) => {
        setResult(res);
        setStep(4); // Success step
      }
    });
  };

  const nextStep = async () => {
    let isValid = false;
    if (step === 1) isValid = await form.trigger("projectType");
    if (step === 2) isValid = await form.trigger("budget");
    if (isValid) setStep((s) => s + 1);
  };

  return (
    <Layout>
      <div className="bg-slate-50 pt-20 pb-32 min-h-screen flex items-center justify-center">
        <div className="container mx-auto px-6 max-w-2xl">
          
          <div className="mb-12 text-center">
            <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4 tracking-tight">Estimez votre projet</h1>
            <p className="text-slate-500">Obtenez une évaluation rapide et gratuite en quelques étapes.</p>
          </div>

          <div className="bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden relative">
            {/* Progress bar */}
            <div className="absolute top-0 left-0 w-full h-1.5 bg-slate-100">
              <motion.div 
                className="h-full bg-primary" 
                initial={{ width: "25%" }}
                animate={{ width: `${(step / 4) * 100}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>

            <div className="p-8 md:p-12">
              <AnimatePresence mode="wait">
                
                {step === 1 && (
                  <motion.div key="step1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                    <h2 className="text-2xl font-bold mb-8 text-slate-900">1. Que souhaitez-vous réaliser ?</h2>
                    <div className="space-y-3">
                      {[
                        { id: "web", label: "Site Web Premium" },
                        { id: "saas", label: "Plateforme SaaS" },
                        { id: "mobile", label: "Application Mobile" },
                        { id: "automation", label: "Automatisation métier" },
                        { id: "ux", label: "Refonte UX/UI" },
                      ].map((type) => (
                        <label key={type.id} className={`flex items-center p-4 border rounded-2xl cursor-pointer transition-all ${form.watch("projectType") === type.id ? "border-primary bg-blue-50/50 shadow-sm" : "border-slate-200 hover:border-slate-300"}`}>
                          <input type="radio" value={type.id} {...form.register("projectType")} className="hidden" />
                          <div className={`w-5 h-5 rounded-full border flex items-center justify-center mr-4 ${form.watch("projectType") === type.id ? "border-primary" : "border-slate-300"}`}>
                            {form.watch("projectType") === type.id && <div className="w-2.5 h-2.5 bg-primary rounded-full" />}
                          </div>
                          <span className="font-medium text-slate-700">{type.label}</span>
                        </label>
                      ))}
                    </div>
                    {form.formState.errors.projectType && <p className="text-red-500 text-sm mt-3">{form.formState.errors.projectType.message}</p>}
                    
                    <div className="mt-10 flex justify-end">
                      <button onClick={nextStep} className="bg-slate-900 text-white px-8 py-3 rounded-xl font-semibold hover:bg-slate-800 transition flex items-center gap-2">
                        Continuer <ArrowRight size={18} />
                      </button>
                    </div>
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                    <button onClick={() => setStep(1)} className="text-slate-400 hover:text-slate-900 mb-6 flex items-center gap-1 text-sm font-medium transition"><ChevronLeft size={16}/> Retour</button>
                    <h2 className="text-2xl font-bold mb-8 text-slate-900">2. Quel est votre budget estimé ?</h2>
                    <div className="space-y-3">
                      {[
                        { id: "<5k", label: "Moins de 5 000 €" },
                        { id: "5k-15k", label: "Entre 5 000 € et 15 000 €" },
                        { id: "15k-50k", label: "Entre 15 000 € et 50 000 €" },
                        { id: ">50k", label: "Plus de 50 000 €" },
                      ].map((budget) => (
                        <label key={budget.id} className={`flex items-center p-4 border rounded-2xl cursor-pointer transition-all ${form.watch("budget") === budget.id ? "border-primary bg-blue-50/50 shadow-sm" : "border-slate-200 hover:border-slate-300"}`}>
                          <input type="radio" value={budget.id} {...form.register("budget")} className="hidden" />
                          <div className={`w-5 h-5 rounded-full border flex items-center justify-center mr-4 ${form.watch("budget") === budget.id ? "border-primary" : "border-slate-300"}`}>
                            {form.watch("budget") === budget.id && <div className="w-2.5 h-2.5 bg-primary rounded-full" />}
                          </div>
                          <span className="font-medium text-slate-700">{budget.label}</span>
                        </label>
                      ))}
                    </div>
                    {form.formState.errors.budget && <p className="text-red-500 text-sm mt-3">{form.formState.errors.budget.message}</p>}
                    
                    <div className="mt-10 flex justify-end">
                      <button onClick={nextStep} className="bg-slate-900 text-white px-8 py-3 rounded-xl font-semibold hover:bg-slate-800 transition flex items-center gap-2">
                        Continuer <ArrowRight size={18} />
                      </button>
                    </div>
                  </motion.div>
                )}

                {step === 3 && (
                  <motion.div key="step3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                    <button onClick={() => setStep(2)} className="text-slate-400 hover:text-slate-900 mb-6 flex items-center gap-1 text-sm font-medium transition"><ChevronLeft size={16}/> Retour</button>
                    <h2 className="text-2xl font-bold mb-8 text-slate-900">3. Vos coordonnées</h2>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                      <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label className="text-sm font-semibold text-slate-700">Nom complet</label>
                          <input {...form.register("name")} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary focus:bg-white transition" />
                          {form.formState.errors.name && <p className="text-red-500 text-xs">{form.formState.errors.name.message}</p>}
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm font-semibold text-slate-700">Email professionnel</label>
                          <input type="email" {...form.register("email")} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary focus:bg-white transition" />
                          {form.formState.errors.email && <p className="text-red-500 text-xs">{form.formState.errors.email.message}</p>}
                        </div>
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-semibold text-slate-700">Détails du projet (Optionnel)</label>
                        <textarea {...form.register("description")} rows={4} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary focus:bg-white transition resize-none" />
                      </div>
                      
                      <div className="mt-10 flex justify-end">
                        <button type="submit" disabled={quoteMutation.isPending} className="bg-primary text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-700 transition disabled:opacity-70 disabled:cursor-not-allowed flex items-center gap-2">
                          {quoteMutation.isPending ? "Analyse en cours..." : "Obtenir mon devis"}
                        </button>
                      </div>
                    </form>
                  </motion.div>
                )}

                {step === 4 && result && (
                  <motion.div key="step4" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-8">
                    <div className="w-20 h-20 rounded-full bg-emerald-50 text-emerald-500 flex items-center justify-center mx-auto mb-8">
                      <CheckCircle2 size={40} />
                    </div>
                    <h2 className="text-3xl font-bold mb-4 text-slate-900">Demande reçue !</h2>
                    <p className="text-slate-500 mb-8 max-w-md mx-auto">
                      Nous avons bien reçu votre demande. Un expert ALPHA OMÉGA DIGITAL vous contactera sous 24h avec une proposition détaillée.
                    </p>
                    
                    <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 max-w-sm mx-auto mb-8">
                      <div className="text-sm font-semibold text-slate-500 mb-2">Estimation budgétaire :</div>
                      <div className="text-2xl font-bold text-slate-900">
                        {result.estimatedMin.toLocaleString()} - {result.estimatedMax.toLocaleString()} {result.currency}
                      </div>
                    </div>

                    <button onClick={() => window.location.href = "/"} className="text-primary font-semibold hover:underline">
                      Retour à l'accueil
                    </button>
                  </motion.div>
                )}

              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
