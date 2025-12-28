import { useAuth } from "../contexts/AuthContext";

export default function Header() {
  const { user } = useAuth();

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <header className="bg-white border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          {user?.avatar ? (
            <img
              src={user.avatar}
              alt={user.name}
              className="w-10 h-10 rounded-full object-cover border-2 border-gray-200"
            />
          ) : (
            <div className="w-10 h-10 rounded-full bg-indigo-500 flex items-center justify-center text-white font-semibold text-sm">
              {user?.name ? getInitials(user.name) : "U"}
            </div>
          )}
          <div>
            <h1 className="text-xl font-semibold flex items-center gap-2">
              Xin chào, {user?.name || "User"} 👋
            </h1>
            <p className="text-sm text-gray-500">{user?.email}</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="text-right">
            <p className="text-sm font-medium text-gray-900 capitalize">{user?.role || "User"}</p>
            <p className="text-xs text-gray-500">Role</p>
          </div>
        </div>
      </div>
    </header>
  );
}

