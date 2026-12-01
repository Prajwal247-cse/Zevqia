import { useSeo } from "../lib/seo";import { PageHero,Section } from "../components/ui/ui";import ProductGrid from "../components/products/ProductGrid";
export default function Products(){useSeo("Products | ZEVQIA Technologies","Independent products under the ZEVQIA Technologies umbrella.");
return(<><PageHero eyebrow="Products" title="Independent Products. Shared Vision." text="Each ZEVQIA product is developed to address a specific challenge while contributing to our broader vision of technological innovation."/><Section><ProductGrid/></Section></>);}
