import { getProducts } from "../services/ProductService";

export async function loader() {
  try {
    const products = await getProducts();
    return products;
  } catch (error) {
    console.error(error);

    throw new Response(
      JSON.stringify({ message: "Error cargando productos" }),
      {
        status: 500,
        headers: { "Content-Type": "application/json" },
      }
    );
  }
}
