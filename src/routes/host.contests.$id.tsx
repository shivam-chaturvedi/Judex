import { createFileRoute } from "@tanstack/react-router";
import { HostContestLayout } from "@/components/host/HostContestLayout";

export const Route = createFileRoute("/host/contests/$id")({
  component: ManageContestLayout,
});

function ManageContestLayout() {
  const { id } = Route.useParams();
  return <HostContestLayout contestId={id} />;
}
