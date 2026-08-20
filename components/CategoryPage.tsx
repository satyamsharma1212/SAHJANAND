import Image from "next/image";
import Link from "next/link";
import Footer from "@/components/Footer";

type Item={slug:string;title:string;tag:string;image:string;description?:string};
export default function CategoryPage({title,subtitle,items,crumb="Home"}:{title:string;subtitle:string;items:Item[];crumb?:string}){
 return <><main><section className="page-hero"><div className="container"><div className="crumbs">{crumb} / {title}</div><h1>{title}</h1><p>{subtitle}</p></div></section><section className="container product-section"><div className="product-grid">{items.map(item=><Link href={`/product/${item.slug}`} className="product-card" key={item.slug}><div className="product-image"><Image src={item.image} alt={item.title} fill sizes="(max-width:600px) 90vw, (max-width:900px) 45vw, 30vw"/></div><div className="product-info"><small>{item.tag}</small><h3>{item.title}</h3><p>{item.description||"Made to order with your choice of fabric, colour and finish."}</p></div></Link>)}</div></section></main><Footer/></>;
}
