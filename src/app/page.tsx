import { HomeView } from "@/views/home";

/** Re-read the Drive folder at most every 5 minutes. Next.js needs a literal here. */
export const revalidate = 300;

export default function Home() {
  return <HomeView />;
}
