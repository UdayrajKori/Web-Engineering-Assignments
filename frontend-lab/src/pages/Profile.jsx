import { useAuth } from "../context/AuthContext.jsx";
import { Link } from "react-router-dom";
import { Card } from "../components/ui/Card.jsx";
import { Button } from "../components/ui/Button.jsx";

export default function Profile() {
  const { user } = useAuth();

  return (
    <section className="mx-auto max-w-2xl space-y-6">
      {/* Page Heading */}
      <div>
        <p className="text-sm font-medium text-primary">
          FRONTEND LAB / ACCOUNT
        </p>

        <h1 className="mt-2 text-3xl font-bold text-fg">My Profile</h1>

        <p className="mt-2 text-muted">
          Manage and view your account information.
        </p>
      </div>

      {/* Profile Card */}
      <Card className="p-6 sm:p-8">
        <div className="flex flex-col items-center gap-4 border-b border-line pb-6 text-center">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary text-3xl font-bold text-primary-contrast">
            {user.name.charAt(0).toUpperCase()}
          </div>

          <div>
            <h2 className="text-2xl font-bold text-fg">{user.name}</h2>

            <span className="mt-2 inline-flex rounded-full bg-bg px-3 py-1 text-xs font-medium text-primary">
              Logged In
            </span>
          </div>
        </div>

        {/* Account Information */}
        <div className="space-y-4 py-6">
          <div className="rounded-card bg-bg p-4">
            <p className="text-sm font-medium text-muted">User ID</p>
            <p className="mt-1 font-semibold text-fg">{user.id}</p>
          </div>

          <div className="rounded-card bg-bg p-4">
            <p className="text-sm font-medium text-muted">Full Name</p>
            <p className="mt-1 font-semibold text-fg">{user.name}</p>
          </div>

          <div className="rounded-card bg-bg p-4">
            <p className="text-sm font-medium text-muted">Email Address</p>
            <p className="mt-1 break-all font-semibold text-fg">{user.email}</p>
          </div>
        </div>

        {/* Navigation Link */}
        <Button as={Link} to="/users" variant="ghost" className="w-full">
          Browse Users →
        </Button>
      </Card>
    </section>
  );
}
