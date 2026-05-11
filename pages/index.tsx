import { useRouter } from "next/router";
import { HomePage } from "@/components/HomePage/HomePage";
import CompareView from "@/components/clone/CompareView";
import TechSpecsView from "@/components/clone/TechSpecsView";
import ExhibitionView from "@/components/clone/ExhibitionView";
import HowToUseView from "@/components/clone/HowToUseView";

export default function IndexPage() {
  const router = useRouter();
  const view = router.query.view;

  if (view === "Compare") return <CompareView />;
  if (view === "Tech specs") return <TechSpecsView />;
  if (view === "Exhibition") return <ExhibitionView />;
  if (view === "How to use") return <HowToUseView />;

  return <HomePage />;
}
