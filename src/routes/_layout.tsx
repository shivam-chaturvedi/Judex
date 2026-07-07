import { createFileRoute, Navigate } from "@tanstack/react-router";
import { JudgeLayout } from "@/components/judge/JudgeLayout";
import { useAuth } from "@/lib/auth";

export const Route = createFileRoute("/_layout")({
  component: Guarded,
});

function Guarded() {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" />;
  if (user.role === "host") return <Navigate to="/host" />;
  return <JudgeLayout />;
}
