import { createFileRoute } from "@tanstack/react-router";
import LandingPage from "@/components/landing/LandingPage";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "VR Retinoscopy Training Simulator — The Future of Ophthalmology Education" },
      {
        name: "description",
        content:
          "An immersive VR platform that lets ophthalmology residents practice retinoscopy with unlimited, realistic cases — building confidence and reducing preventable blindness.",
      },
      { property: "og:title", content: "VR Retinoscopy Training Simulator" },
      {
        property: "og:description",
        content: "Train smarter. Diagnose confidently. Transform eye care.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: Index,
});

function Index() {
  return <LandingPage />;
}
