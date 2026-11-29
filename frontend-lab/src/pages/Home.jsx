import { useEffect, useState } from "react";
import { Card } from "../components/ui/Card.jsx";

export default function Home() {
  const [width, setWidth] = useState(() => window.innerWidth);

  useEffect(() => {
    const handleResize = () => {
      setWidth(window.innerWidth);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <section className="space-y-12">
      {/* Hero Section */}
      <div className="flex flex-col items-center gap-8 rounded-card bg-surface p-6 md:flex-row md:p-10">
        <div className="flex-1 space-y-4">
          <p className="font-medium text-primary">Welcome to Frontend Lab</p>

          <h1 className="text-3xl font-bold text-fg md:text-5xl">
            Build Modern Web Applications
          </h1>

          <p className="text-muted">
            This is a React Single Page Application built using Vite, React
            Router, and Tailwind CSS.
          </p>

          <p className="text-sm text-muted">Viewport width: {width}px</p>
        </div>

        <div className="flex flex-1 items-center justify-center rounded-card bg-bg p-10">
          <span className="text-6xl">💻</span>
        </div>
      </div>

      {/* Features Section */}
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-fg">Our Features</h2>

        <div className="grid grid-cols-[repeat(auto-fit,minmax(16rem,1fr))] gap-6">
          <Card className="p-6">
            <h3 className="mb-2 text-lg font-semibold text-fg">
              Responsive Design
            </h3>
            <p className="text-muted">
              Layouts adjust automatically to different screen sizes.
            </p>
          </Card>

          <Card className="p-6">
            <h3 className="mb-2 text-lg font-semibold text-fg">
              Modern Technology
            </h3>
            <p className="text-muted">
              Built with React, Vite, React Router, and Tailwind CSS.
            </p>
          </Card>

          <Card className="p-6">
            <h3 className="mb-2 text-lg font-semibold text-fg">
              Theme Support
            </h3>
            <p className="text-muted">
              Supports both light and dark themes using design tokens.
            </p>
          </Card>
        </div>
      </div>
    </section>
  );
}
