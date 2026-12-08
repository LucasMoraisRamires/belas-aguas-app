import Hero from "@/components/Hero";
import Catalogue from "@/components/Catalogue";
import Landscaping from "@/components/Landscaping";
import Course from "@/components/Course";
import { CATEGORIES, PRODUCTS } from "@/lib/products";

export default function Home() {
  return (
    <>
      <Hero />
      <Catalogue products={PRODUCTS} categories={CATEGORIES} />
      <Landscaping />
      <Course />
    </>
  );
}