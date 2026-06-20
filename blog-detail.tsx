import { Layout } from "../components/layout/Layout";
import { useGetBlogPost } from "@workspace/api-client-react";
import { useRoute } from "wouter";
import { Clock, ArrowLeft, Calendar } from "lucide-react";
import { Link } from "wouter";

export default function BlogDetail() {
  const [, params] = useRoute("/blog/:slug");
  const { data: post, isLoading } = useGetBlogPost(params?.slug || "");

  if (isLoading) {
    return (
      <Layout>
        <div className="container mx-auto px-6 py-32 max-w-3xl">
          <div className="h-8 w-24 bg-slate-100 animate-pulse rounded mb-8" />
          <div className="h-12 w-3/4 bg-slate-100 animate-pulse rounded mb-6" />
          <div className="h-6 w-full bg-slate-100 animate-pulse rounded mb-4" />
          <div className="h-6 w-full bg-slate-100 animate-pulse rounded mb-4" />
          <div className="h-6 w-2/3 bg-slate-100 animate-pulse rounded" />
        </div>
      </Layout>
    );
  }

  if (!post) {
    return (
      <Layout>
        <div className="container mx-auto px-6 py-32 text-center">
          <h1 className="text-3xl font-bold mb-4">Article introuvable</h1>
          <Link href="/blog" className="text-primary hover:underline">Retour au blog</Link>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <article className="py-20">
        <div className="container mx-auto px-6 max-w-3xl">
          <Link href="/blog" className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors mb-12">
            <ArrowLeft size={16} /> Retour aux articles
          </Link>
          
          <header className="mb-16">
            <div className="flex items-center gap-4 text-sm font-medium text-slate-500 mb-6">
              <span className="text-primary bg-blue-50 px-3 py-1 rounded-full">{post.category}</span>
              <span className="flex items-center gap-1.5"><Calendar size={14} /> {new Date(post.publishedAt).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
              <span className="flex items-center gap-1.5"><Clock size={14} /> {post.readTime}</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight mb-6">
              {post.title}
            </h1>
            <p className="text-xl text-slate-500 leading-relaxed">
              {post.excerpt}
            </p>
          </header>

          <div className="prose prose-lg prose-slate max-w-none prose-headings:font-bold prose-a:text-primary hover:prose-a:text-blue-700">
            {post.content ? (
              <div dangerouslySetInnerHTML={{ __html: post.content }} />
            ) : (
              <p>Le contenu complet de l'article sera bientôt disponible.</p>
            )}
          </div>
        </div>
      </article>
    </Layout>
  );
}
