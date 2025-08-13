export default function ProfileCard({ username }: { username: string }) {
    return (
      <div className="card flex items-center gap-4">
        <div className="h-12 w-12 rounded-full bg-gray-200" />
        <div>
          <div className="text-lg font-semibold">@{username}</div>
          <div className="text-sm text-gray-500">Public profile</div>
        </div>
      </div>
    );
  }
  