import { Link } from "react-router-dom";
import { Card } from "./ui/Card.jsx";
import { Button } from "./ui/Button.jsx";

export default function UserCard({ user }) {
  return (
    <Card className="flex h-full flex-col items-center p-6 text-center shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md">
      {/* User Avatar */}
      <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary text-2xl font-bold text-primary-contrast">
        {user.name.charAt(0).toUpperCase()}
      </div>

      {/* User Information */}
      <h3 className="text-xl font-bold text-fg">{user.name}</h3>

      <p className="mt-2 break-all text-sm text-muted">{user.email}</p>

      {/* Details Button */}
      <Button as={Link} to={`/users/${user.id}`} className="mt-6 w-full">
        View Details
      </Button>
    </Card>
  );
}
