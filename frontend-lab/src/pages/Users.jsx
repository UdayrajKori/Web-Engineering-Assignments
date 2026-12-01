import { useState } from "react";

import UserCard from "../components/UserCard.jsx";
import { Button } from "../components/ui/Button.jsx";

import { useUserStore } from "../store/useUserStore.js";
import { useUsers, useAddUser } from "../hooks/useUsers.js";

export default function Users() {
  const search = useUserStore((state) => state.search);
  const setSearch = useUserStore((state) => state.setSearch);
  const viewMode = useUserStore((state) => state.viewMode);
  const setViewMode = useUserStore((state) => state.setViewMode);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const addUser = useAddUser();

  // Fetch users using TanStack Query
  const {
    data: users,
    isPending,
    isError,
    error,
    refetch,
    isFetching,
  } = useUsers();

  // Loading state
  if (isPending) {
    return (
      <p role="status" className="p-6 text-center text-muted">
        Loading users...
      </p>
    );
  }

  // Error state
  if (isError) {
    return (
      <div
        role="alert"
        className="space-y-3 rounded-card border border-line bg-surface p-6"
      >
        <p className="text-fg">Failed to load users: {error.message}</p>

        <button
          onClick={() => refetch()}
          className="rounded-card bg-primary px-4 py-2 text-white"
        >
          Retry
        </button>
      </div>
    );
  }

  // Search functionality
  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(search.toLowerCase()),
  );

  // Add user functionality
  const handleAddUser = (e) => {
    e.preventDefault();

    addUser.mutate(
      { name, email },
      {
        onSuccess: () => {
          setName("");
          setEmail("");
          setIsAddModalOpen(false);
        },
      },
    );
  };

  // Close modal
  const closeModal = () => {
    if (addUser.isPending) return;

    setIsAddModalOpen(false);
    setName("");
    setEmail("");
    addUser.reset();
  };

  return (
    <section className="space-y-6">
      {/* Page Heading */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-2">
          <h1 className="text-3xl font-bold text-fg">Users List</h1>

          <p className="text-muted">
            Browse and search for users in Frontend Lab.
          </p>
        </div>

        <Button onClick={() => setIsAddModalOpen(true)}>+ Add User</Button>
      </div>

      {isFetching && <p className="text-sm text-muted">Refreshing users...</p>}

      {/* Add User Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="add-user-title"
            className="w-full max-w-md space-y-5 rounded-card border border-line bg-surface p-6 shadow-xl"
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between">
              <div>
                <h2 id="add-user-title" className="text-xl font-bold text-fg">
                  Add New User
                </h2>

                <p className="mt-1 text-sm text-muted">
                  Enter the user's information below.
                </p>
              </div>

              <button
                type="button"
                onClick={closeModal}
                disabled={addUser.isPending}
                className="rounded-lg px-3 py-1 text-xl text-muted hover:bg-bg disabled:opacity-50"
                aria-label="Close dialog"
              >
                ×
              </button>
            </div>

            {/* Add User Form */}
            <form onSubmit={handleAddUser} className="space-y-4">
              <div className="space-y-2">
                <label
                  htmlFor="user-name"
                  className="text-sm font-medium text-fg"
                >
                  Full Name
                </label>

                <input
                  id="user-name"
                  type="text"
                  placeholder="Enter full name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="w-full rounded-card border border-line bg-surface px-4 py-3 text-fg placeholder:text-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                />
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="user-email"
                  className="text-sm font-medium text-fg"
                >
                  Email Address
                </label>

                <input
                  id="user-email"
                  type="email"
                  placeholder="Enter email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full rounded-card border border-line bg-surface px-4 py-3 text-fg placeholder:text-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                />
              </div>

              {/* Error Message */}
              {addUser.isError && (
                <p role="alert" className="text-sm text-red-600">
                  Failed to add user: {addUser.error.message}
                </p>
              )}

              {/* Success Message */}
              {addUser.isSuccess && (
                <p className="text-sm text-green-600">
                  User added successfully!
                </p>
              )}

              {/* Modal Actions */}
              <div className="flex justify-end gap-3 pt-2 ">
                <Button
                  type="button"
                  variant="ghost"
                  disabled={addUser.isPending}
                  onClick={closeModal}
                >
                  Cancel
                </Button>

                <Button type="submit" disabled={addUser.isPending}>
                  {addUser.isPending ? "Adding User..." : "Add User"}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Search Users */}
      <input
        type="text"
        placeholder="Search users..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full rounded-card border border-line bg-surface px-4 py-3 text-fg placeholder:text-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary md:max-w-md"
      />

      <div className="flex justify-end gap-2">
        <Button
          variant={viewMode === "grid" ? "primary" : "ghost"}
          onClick={() => setViewMode("grid")}
        >
          <span className="flex items-center gap-2">
            <icon name="layout-grid" />
            Grid
          </span>
        </Button>

        <Button
          variant={viewMode === "list" ? "primary" : "ghost"}
          onClick={() => setViewMode("list")}
        >
          <span className="flex items-center gap-2">
            <icon name="list" />
            List
          </span>
        </Button>
      </div>

      {/* Users List */}
      {filteredUsers.length > 0 ? (
        <ul
          className={
            viewMode === "grid"
              ? "grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
              : "flex flex-col gap-4"
          }
        >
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
