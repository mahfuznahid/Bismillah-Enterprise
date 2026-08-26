import { shopPhone } from "../data/products";

function ProductCard({ product }) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-lg">
      <div className="overflow-hidden bg-slate-100">
        <img
          src={product.image}
          alt={product.name}
          className="h-52 w-full object-cover transition duration-300 group-hover:scale-105"
        />
      </div>

      <div className="space-y-4 p-5">
        <div>
          <h3 className="text-lg font-bold text-slate-900">{product.name}</h3>
          <p className="mt-2 text-sm text-slate-500">Brand: {product.brand}</p>
        </div>

        <div className="flex items-center justify-between gap-4">
          <p className="text-2xl font-extrabold text-slate-900">
            ৳ {product.price.toLocaleString("en-BD")}
          </p>
        </div>

        <a
          href={`tel:${shopPhone}`}
          className="inline-flex w-full items-center justify-center rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-slate-500 focus:ring-offset-2"
        >
          Call to Buy
        </a>
      </div>
    </article>
  );
}

export default ProductCard;
