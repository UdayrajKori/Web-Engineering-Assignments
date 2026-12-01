import { Link, useParams } from "react-router-dom";

import { useUser } from "../hooks/useUsers.js";
import { Card } from "../components/ui/Card.jsx";
import { Button } from "../components/ui/Button.jsx";

export default function UserDetail() {
  const { id } = useParams();

  const {
    data: user,
    isPending,
    isError,
    error,
    refetch,
    isFetching,
  } = useUser(id);

  // Loading state
  if (isPending) {
    return (
      <p role="status" className="text-center text-muted">
        Loading user details...
      </p>
    );
  }

  // Error state
  if (isError) {
    return (
      <section role="alert" className="mx-auto max-w-2xl space-y-4">
        <p className="text-fg">Failed to load user: {error.message}</p>

        <Button onClick={() => refetch()}>Retry</Button>

        <Button as={Link} to="/users" variant="ghost">
          Back to Users
        </Button>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-2xl space-y-6">
      {/* Page Heading */}
      <div>
        <p className="text-sm font-medium text-primary">FRONTEND LAB / USERS</p>

        <h1 className="mt-2 text-3xl font-bold text-fg">User Details</h1>

        <p className="mt-2 text-muted">
          View the information associated with this user.
        </p>

        {isFetching && (
          <p className="mt-2 text-sm text-muted">Refreshing user details...</p>
        )}
      </div>

      {/* Profile Card */}
      <Card className="p-6 sm:p-8">
        <div className="flex flex-col items-center gap-4 border-b border-line pb-6 text-center">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary text-3xl font-bold text-primary-contrast">
            {user.name.charAt(0).toUpperCase()}
          </div>

          <div>
            <h2 className="text-2xl font-bold text-fg">{user.name}</h2>

            <p className="mt-1 text-sm text-muted">User Profile</p>
          </div>
        </div>

        {/* User Information */}
        <div className="space-y-4 py-6">
          <div className="rounded-card bg-bg p-4">
            <p className="text-sm font-medium text-muted">User ID</p>

            <p className="mt-1 font-semibold text-fg">{user.id}</p>
          </div>

          <div className="rounded-card bg-bg p-4">
            <p className="text-sm font-medium text-muted">Email Address</p>

            <p className="mt-1 break-all font-semibold text-fg">{user.email}</p>
          </div>
        </div>

        {/* Back Button */}
        <Button as={Link} to="/users" variant="ghost" className="w-full py-3">
          ← Back to Users
        </Button>
      </Card>
    </section>
  );
}
