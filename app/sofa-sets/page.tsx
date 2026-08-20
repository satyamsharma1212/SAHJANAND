import CategoryPage from "@/components/CategoryPage";import {products} from "@/components/data";
export default function SofaSets(){return <CategoryPage title="Sofa Sets" subtitle="Complete seating combinations designed to make your living room feel balanced and finished." items={products.slice(0,6)} crumb="Home"/>}
