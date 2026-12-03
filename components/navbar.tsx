import Link from 'next/link'
import { auth } from '@/auth'
import LogoutButton from '@/components/logout-button'

export default async function Navbar() {
  
  const session = await auth()

  return (
    <header dir="rtl" className="border-b border-slate-200 bg-white">
      <nav
        aria-label="التنقل الرئيسي"
        className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8"
      >
        <Link href="/" className="inline-flex items-center gap-2 text-xl font-bold tracking-tight text-slate-900">
          <span className="flex size-9 items-center justify-center rounded-xl bg-emerald-900 text-sm text-amber-300">N</span>
          <span>Nile</span>
        </Link>
        <ul className="flex flex-wrap items-center gap-2 sm:gap-6">
          <li>
            <Link href="/" className="rounded-md px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100 hover:text-slate-950">
              الرئيسية
            </Link>
          </li>
          <li>
            <Link href="/about" className="rounded-md px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100 hover:text-slate-950">
              عن الموقع
            </Link>
          </li>
          <li className="relative">
            <details className="group">
              <summary className="flex cursor-pointer list-none items-center gap-1 rounded-md px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100 hover:text-slate-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-500 [&::-webkit-details-marker]:hidden">
                المقالات
                <svg
                  aria-hidden="true"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  className="size-4 transition-transform group-open:rotate-180"
                >
                  <path fillRule="evenodd" d="M5.22 7.47a.75.75 0 0 1 1.06 0L10 11.19l3.72-3.72a.75.75 0 1 1 1.06 1.06l-4.25 4.25a.75.75 0 0 1-1.06 0L5.22 8.53a.75.75 0 0 1 0-1.06Z" clipRule="evenodd" />
                </svg>
              </summary>
              <ul className="absolute right-0 z-20 mt-2 min-w-52 overflow-hidden rounded-xl border border-slate-200 bg-white p-2 text-right shadow-lg">
                <li>
                  <Link href="/#latest-articles" className="block rounded-lg px-4 py-2.5 text-sm text-slate-700 transition hover:bg-slate-100 hover:text-slate-950">
                    أحدث المقالات
                  </Link>
                </li>
                <li>
                  <Link href="/articles" className="block rounded-lg px-4 py-2.5 text-sm text-slate-700 transition hover:bg-slate-100 hover:text-slate-950">
                    جميع المقالات
                  </Link>
                </li>
               
                <li className="border-t border-slate-100 mt-1 pt-1">
                  <Link href="/blog/new" className="block rounded-lg px-4 py-2.5 text-sm font-semibold text-blue-600 transition hover:bg-blue-50 hover:text-blue-700">
                    + اكتب مقالًا جديدًا
                  </Link>
                </li>
              </ul>
            </details>
          </li>

      
          {!session ? (
            <>
              <li>
                <Link href="/login" className="rounded-md px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100 hover:text-slate-950">
                  تسجيل الدخول
                </Link>
              </li>
              <li>
                <Link href="/signup" className="rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-700">
                  انضم إلينا
                </Link>
              </li>
            </>
          ) : (
            <>
              <li className="text-sm text-slate-600 font-medium">
                أهلاً، {session.user?.name || "مستخدم"}
              </li>
              <li>
                <LogoutButton />
              </li>
            </>
          )}

          <li>
            <Link href="/dashboard" className="rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-700">
              لوحة التحكم
            </Link>
          </li>

          
          {session?.user?.role === "ADMIN" && (
            <li>
              <Link href="/admin" className="rounded-md bg-red-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-red-500">
                الإدارة
              </Link>
            </li>
          )}
        </ul>
      </nav>
    </header>
  )
}