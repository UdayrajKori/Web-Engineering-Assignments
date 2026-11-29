import UserCard from "../components/UserCard.jsx";
import { useLocalStorage } from "../hooks/useLocalStorage.js";
import { users } from "../data/users.js";

export default function Users() {
  const [search, setSearch] = useLocalStorage("user-search", "");

  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <section className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold text-fg">Users List</h1>

        <p className="text-muted">
          Browse and search for users in Frontend Lab.
        </p>
      </div>

      <input
        type="text"
        placeholder="Search users..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full rounded-card border border-line bg-surface px-4 py-3 text-fg placeholder:text-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary md:max-w-md"
      />

      {filteredUsers.length > 0 ? (
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredUsers.map((user) => (
            <li key={user.id}>
              <UserCard user={user} />
            </li>
          ))}
        </ul>
      ) : (
        <p className="rounded-card border border-line bg-surface p-6 text-center text-muted">
          No users found.
        </p>
      )}
    </section>
  );
}
