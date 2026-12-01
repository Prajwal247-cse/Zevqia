import { useSeo } from "../lib/seo";import { innovation } from "../data/site";import { Card,Grid,H2,PageHero,Reveal,Section } from "../components/ui/ui";
export default function Innovation(){useSeo("Innovation | ZEVQIA Technologies","The technologies ZEVQIA Technologies is exploring.");
return(<><PageHero eyebrow="Innovation" title="Exploring the Technologies Shaping Tomorrow."/><Section><Grid>{innovation.map(([a,b])=><Reveal key={a}><Card><h3 className="mb-2 text-lg font-bold">{a}</h3><p className="text-slate">{b}</p></Card></Reveal>)}</Grid>
<p className="mt-6 text-xs text-slate">These describe areas of interest, not production-ready capabilities or research achievements.</p></Section>
<Section alt><H2>Think. Experiment. Build. Evolve.</H2><p className="max-w-2xl text-slate">Ideas become products through curiosity, rapid learning and careful engineering.</p></Section></>);}
