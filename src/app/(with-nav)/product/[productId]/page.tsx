// app/products/[productId]/page.tsx

import { notFound } from "next/navigation";
import { Product } from "@/models/product";

type PageProps = {
  params: Promise<{
    productId: string;
  }>;
};

export async function generateStaticParams() {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/products`);

  const data = await res.json();

  return data.products.map((product: any) => ({
    productId: product._id.toString(),
  }));
}

async function getProduct(productId: string) {
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/products/${productId}`,
      {
        cache: "no-store", // similar to SSR behavior
      },
    );

    if (!res.ok) {
      notFound();
    }

    const data = (await res.json()).product[0];

    return {
      _id: data._id,
      thumbnail: data.thumbnail,
      title: data.title,
      description: data.description,
      price: data.price,
      rating: data.rating,
    };
  } catch {
    notFound();
  }
}

export default async function ProductPage({ params }: PageProps) {
  const { productId } = await params;
  const product = await getProduct(productId);

  return (
    <main className="pb-32 bg-background text-on-background">
      <div className="mt-20">
        <section className="flex justify-center relative w-full h-[400px] overflow-hidden">
          <img
            src={product.thumbnail}
            alt={product.title}
            className="h-full object-cover hover:scale-105 transition"
          />
        </section>

        <section className="px-5 py-6 space-y-5">
          <div className="flex justify-between">
            <div>
              <h2 className="text-2xl font-bold">{product.title}</h2>
            </div>

            <p className="text-2xl font-bold text-indigo-600">
              ${product.price}
            </p>
          </div>

          <div className="flex items-center gap-2 text-yellow-500">
            {product.rating}
          </div>

          <div>
            <h3 className="font-semibold border-b pb-2 mb-2">Description</h3>

            <p className="text-gray-600 leading-relaxed">
              {product.description}
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
