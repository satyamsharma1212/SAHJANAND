import CategoryPage from "@/components/CategoryPage";import {products} from "@/components/data";
export default function Sectionals(){return <CategoryPage title="Sectional Sofas" subtitle="L-shaped, modular and spacious sectional seating for modern family rooms and large living spaces." items={products.filter(p=>['L-SHAPED','MODULAR','SECTIONAL','PREMIUM'].includes(p.tag))} crumb="Home"/>}
