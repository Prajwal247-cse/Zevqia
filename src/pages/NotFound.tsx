import { useSeo } from "../lib/seo";import { Btn,PageHero } from "../components/ui/ui";
export default function NotFound(){useSeo("Page not found | ZEVQIA Technologies");return(<PageHero eyebrow="404" title="Page not found." text="The page you’re looking for doesn’t exist."><div className="mt-6"><Btn to="/">Back to Home</Btn></div></PageHero>);}
