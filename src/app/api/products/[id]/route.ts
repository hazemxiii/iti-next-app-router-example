import dbConnect from "@/lib/mongodb";
import Product from "@/models/product";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    await dbConnect();
    const id = (await params).id;
    const product = await Product.find({ _id: id });
    return Response.json({ product });
  } catch (e) {}
}
