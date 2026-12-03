import Link from "next/link";
import { getallposts } from "@/lib/posts";

export default async function ArticlesPage() {
  const posts = await getallposts();

  return (
    <main dir="rtl" className="mx-auto min-h-screen max-w-6xl px-5 py-12 sm:px-8 lg:px-10">
      <header className="mb-8">
        <p className="mb-2 text-sm font-semibold text-emerald-800">من المجتمع</p>
        <h1 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">جميع المقالات</h1>
        <p className="mt-3 text-slate-600">تصفّح المقالات التي شاركها كتّاب مجتمع Nile.</p>
      </header>

      {posts.length > 0 ? (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <article key={post.id} className="flex min-h-56 flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <time
                dateTime={post.createdAt.toISOString()}
                className="text-xs text-slate-500"
              >
                {post.createdAt.toLocaleDateString("ar-EG", { year: "numeric", month: "long", day: "numeric" })}
              </time>
              <h2 className="mt-3 text-xl font-bold leading-8 text-slate-900">
                <Link href={`/blog/${post.id}`} className="transition hover:text-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-800">
                  {post.title}
                </Link>
              </h2>
              <p className="mt-2 line-clamp-3 text-sm leading-7 text-slate-600">{post.content}</p>
              <p className="mt-auto border-t border-slate-100 pt-4 text-sm text-slate-600">
                بقلم: <span className="font-semibold text-slate-800">{post.author.name || "كاتب من مجتمع Nile"}</span>
              </p>
            </article>
          ))}
        </div>
      ) : (
        <div className="rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center">
          <h2 className="text-xl font-bold">لا توجد مقالات بعد</h2>
          <p className="mt-2 text-sm leading-6 text-slate-600">كن أول من يشارك مقالًا مع المجتمع.</p>
          <Link href="/blog/new" className="mt-5 inline-flex rounded-full bg-emerald-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-800">
            اكتب أول مقال
          </Link>
        </div>
      )}
    </main>
  );
}
