import { PortfolioPage } from "@/components/portfolio-page";
import { getPortfolioData } from "@/lib/github";

export default async function Home() {
  const data = await getPortfolioData();

  return <PortfolioPage data={data} />;
}
