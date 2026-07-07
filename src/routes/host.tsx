import { createFileRoute, Navigate, Outlet } from "@tanstack/react-router";
import { useAuth } from "@/lib/auth";

export const Route = createFileRoute("/host")({
  component: HostShell,
});

function HostShell() {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" />;
  if (user.role !== "host") return <Navigate to="/contests" />;
  return <Outlet />;
}
