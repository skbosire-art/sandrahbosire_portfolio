import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import Navigation from "@/components/Navigation";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <>
    <Navigation />
    <main id="main-content" tabIndex={-1} className="flex min-h-[calc(100svh-var(--header-h))] items-center justify-center bg-ink px-5">
      <div className="text-center">
        <h1 className="mb-4 text-4xl font-bold">404</h1>
        <p className="mb-4 text-xl text-muted-foreground">Oops! Page not found</p>
        <a href="/" className="inline-flex min-h-11 items-center text-primary underline-offset-4 hover:underline">
          Return to Home
        </a>
      </div>
    </main>
    </>
  );
};

export default NotFound;
