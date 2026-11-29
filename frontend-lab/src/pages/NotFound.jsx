import { Link, useRouteError, isRouteErrorResponse } from "react-router-dom";

import { Card } from "../components/ui/Card.jsx";
import { Button } from "../components/ui/Button.jsx";

export default function NotFound() {
  const error = useRouteError();

  const message = isRouteErrorResponse(error)
    ? error.status === 404
      ? "Sorry, the user or page you are looking for does not exist."
      : error.statusText || "An unexpected error occurred."
    : "Something went wrong. Please try again later.";

  const status = isRouteErrorResponse(error) ? error.status : 500;

  return (
    <section className="flex min-h-[70vh] items-center justify-center px-4 py-12">
      <Card className="w-full max-w-lg space-y-6 p-6 text-center sm:p-8">
        {/* Error Illustration */}
        <div className="space-y-2">
          <p className="text-8xl font-extrabold tracking-tight text-primary sm:text-9xl">
            {status}
          </p>

          <div className="mx-auto h-1 w-20 rounded-full bg-primary" />
        </div>

        {/* Error Message */}
        <div className="space-y-3">
          <h1 className="text-2xl font-bold text-fg sm:text-3xl">
            {status === 404 ? "Page Not Found" : "Oops! Something Went Wrong"}
          </h1>

          <p className="leading-relaxed text-muted">{message}</p>
        </div>

        {/* Navigation */}
        <div className="flex flex-col justify-center gap-3 sm:flex-row">
          <Button as={Link} to="/" className="px-6 py-3">
            ← Back to Home
          </Button>

          <Button as={Link} to="/users" variant="ghost" className="px-6 py-3">
            Browse Users
          </Button>
        </div>

        <p className="text-xs text-muted">Frontend Lab · Navigation Error</p>
      </Card>
    </section>
  );
}
