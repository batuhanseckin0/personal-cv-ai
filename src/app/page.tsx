import { CvPageClient } from "@/components/CvPageClient";
import { cvData } from "@/data/cv";

export default function HomePage() {
  return <CvPageClient profile={cvData} />;
}
