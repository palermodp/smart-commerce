import {
  getProducts,
  createProduct,
} from "@/features/products/services/product.service";

export default async function ProductsPage() {

  const products = await getProducts();

  return (
    <main>
      <h1>Products</h1>

      <pre>
        {JSON.stringify(products, null, 2)}
      </pre>
    </main>
  );
}