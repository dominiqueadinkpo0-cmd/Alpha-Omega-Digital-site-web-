import { Layout } from "../components/layout/Layout";
import { useListBlogPosts } from "@workspace/api-client-react";
import { Link } from "wouter";
import { Clock, ChevronRight } from "lucide-react";

export default function BlogList() {
  const { data: posts, isLoading } = useListBlogPosts();

  return (
    <Layout>
      <div className="bg-slate-50 border-b border-slate-200/50 pt-20 pb-16">
        <div className="container mx-auto px-6">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4 tracking-tight">Insights & Ressources</h1>
          <p className="text-lg text-slate-500 max-w-2xl">
            Découvrez nos articles sur l'ingénierie logicielle, le design et les stratégies de croissance digitale.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-6 py-20">
        {isLoading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="h-80 bg-slate-100 animate-pulse rounded-3xl" />
            ))}
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts?.map((post) => (
              <Link key={post.id} href={`/blog/${post.slug}`} className="group block">
                <div className="bg-white rounded-3xl p-6 border border-slate-200 hover:border-primary/50 hover:shadow-lg transition-all duration-300 h-full flex flex-col">
                  <div className="flex justify-between items-center mb-6">
                    <span className="text-xs font-semibold text-primary bg-blue-50 px-3 py-1 rounded-full">{post.category}</span>
                    <span className="text-xs text-slate-400 flex items-center gap-1"><Clock size={12} /> {post.readTime}</span>
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-primary transition-colors">{post.title}</h3>
                  <p className="text-slate-500 text-sm mb-6 flex-1">{post.excerpt}</p>
                  <div className="text-sm font-semibold text-slate-900 inline-flex items-center gap-1 group-hover:gap-2 transition-all">
                    Lire l'article <ChevronRight size={16} />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
}
