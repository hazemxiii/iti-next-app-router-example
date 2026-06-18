import dbConnect from "@/lib/mongodb";
import Product from "@/models/product";

export async function GET() {
  await dbConnect();
  const products = await Product.find({});
  return Response.json({ products });
}
