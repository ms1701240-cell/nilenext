import { signOut } from "@/auth";

export default function LogoutButton() {
  async function logout() {
    "use server";
    await signOut({ redirectTo: "/" });
  }

  return (
    <form action={logout}>
      <button
        type="submit"
        className="rounded-md border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100 hover:text-slate-950"
      >
        تسجيل الخروج
      </button>
    </form>
  );
}
