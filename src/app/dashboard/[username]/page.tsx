import ProfileCard from "@/components/Profile/ProfileCard";
import SolvedStats from "@/components/Stats/SolvedStats";

export default function PublicProfile({ params }: { params: { username: string } }) {
  // Later you’ll fetch this user’s public stats from Mongo with params.username
  return (
    <section className="space-y-6">
      <ProfileCard username={params.username} />
      <SolvedStats solved={0} attempts={0} />

      <div className="card">
        <div className="mb-2 text-sm font-medium">Recent Activity</div>
        <ul className="list-disc pl-5 text-sm text-gray-600">
          <li>No activity yet (stub)</li>
        </ul>
      </div>
    </section>
  );
}
