import { getposts } from '@/lib/posts';
import { getuserstate } from '@/lib/dashboard';
import Searchpost from '@/components/searchpost';
export default async function Dashboard({searchParams}: {searchParams:Promise< {search?: string,page?: string} >}) {
  const search = (await searchParams).search || '';
  const page = Number(((await searchParams).page) || 1);
  const [rawPosts, stats] = await Promise.all([getposts(search,page), getuserstate()]);
  
  // تأكيد أمان نوع البيانات وأن posts مصفوفة دائماً
  const posts = Array.isArray(rawPosts) ? rawPosts : [];

  return (
    <div>
      <div className="mx-auto max-w-6xl p-6 lg:p-8">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 mb-6">Creator Dashboard</h1>
        <div>
          <Searchpost/>
        </div>
        {/* قسم الإحصائيات */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <p className="text-sm font-medium text-slate-500">Total Posts</p>
            <p className="text-2xl font-bold text-slate-900">{stats?.totalPosts || 12}</p>
          </div>
        </div>
        
        {/* قسم المقالات السريعة */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <h2 className="text-xl font-semibold text-slate-800 mb-4">Recent Posts Feed</h2>
          <ul className="space-y-3">
            {posts.length > 0 ? (
              posts.map((post) => (
                <li key={post.id} className="rounded-lg bg-slate-50 p-3 text-slate-700">
                  <details>
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium [&::-webkit-details-marker]:hidden">
                      <span>{post.title}</span>
                      <span className="shrink-0 text-sm text-slate-500">عرض المقال كاملًا</span>
                    </summary>
                    <div dir="auto" className="mt-3 whitespace-pre-wrap border-t border-slate-200 pt-3 leading-relaxed">
                      {post.content}
                    </div>
                  </details>
                </li>
              ))
            ) : (
              <p className="text-sm text-slate-400">No posts found.</p>
            )}
          </ul>
        </div>
      </div>
    </div>
  );
}