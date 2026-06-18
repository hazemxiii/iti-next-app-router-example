"use client";
import { Product } from "@/models/product";
import ProductCard from "./ProductCard";
import { useState, useEffect } from "react";

export default function ProductsSection() {
  const [loading, setLoading] = useState<boolean>(true);

  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    const fetch = async () => {
      setProducts(await getProducts());
      setLoading(false);
    };
    fetch();
  }, []);

  if (loading) {
    return <div>Loading...</div>;
  }
  return (
    <section className="mt-6 mb-12">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold">Products</h2>
        <span className="text-sm text-gray-500">{products.length} Items</span>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 ">
        {products.map((product) => (
          <ProductCard key={(product as any)._id} product={product} />
        ))}
      </div>
    </section>
  );
}

async function getProducts(): Promise<Product[]> {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/products`);
    const data = await res.json();
    return data.products;
  } catch (e) {
    return [];
  }
}
