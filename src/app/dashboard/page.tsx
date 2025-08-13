// example: src/app/dashboard/page.tsx
import { getSessionCookie } from "@/lib/cookies";
import { verifySession } from "@/lib/jwt";

export default async function DashboardHome() {
  const token = getSessionCookie();
  let userId: string | null = null;
  if (token) {
    try {
      const payload = await verifySession(token);
      userId = (payload.sub as string) || null;
    } catch {}
  }
  if (!userId) {
    // redirect to login (server side)
    return <div className="container py-8">Please <a className="underline" href="/login">login</a>.</div>;
  }

  return (
    <section className="container py-8">
      <h1 className="text-2xl font-bold">Your Dashboard</h1>
      {/* Render real stats later */}
    </section>
  );
}
