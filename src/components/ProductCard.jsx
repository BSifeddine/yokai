import React, { useMemo } from "react";
import { Link } from "react-router-dom";

const ProductCard = React.memo(function ProductCard({ product, isFeatured }) {
  const coverImage = useMemo(() => {
    if (Array.isArray(product?.images) && product.images.length > 0) {
      return product.images[0];
    }
    if (typeof product?.image === "string" && product.image.length > 0) {
      return product.image;
    }
    return "";
  }, [product?.images, product?.image]);

  const rating = Math.min(5, Math.max(0, Number(product?.rating) || 0));

  return (
    <Link
      to={`/produit/${product.id}`}
      className={`flex flex-col bg-white relative overflow-hidden rounded-lg 
        ${!isFeatured ? "shadow-md" : ""} transition hover:scale-[1.02] duration-200`}
      style={{ width: "290px", height: "320px" }}
    >
      {/* Promo / Note Badge */}
      {product.note && (
        <div
          className={`absolute z-40 
            ${product.note === "عرض خاص" ? "bg-red-500" : "bg-red-500"} 
            text-sm md:text-base w-2/5 h-8 md:h-10 rounded-br-2xl 
            font-bold text-white flex justify-center items-center`}
        >
          <p>{product.note}</p>
        </div>
      )}

      {/* Product Image (Square) */}
      <div className="relative flex w-full aspect-square overflow-hidden bg-gray-100">
        {coverImage && (
          <img
            className="object-cover w-full h-full"
            src={coverImage}
            alt={product.name}
            loading="lazy"
            decoding="async"
          />
        )}
      </div>

      {/* Product Info */}
      <div className="flex-1 flex flex-col justify-between px-3 py-3">
        <h5 className="text-base font-semibold text-gray-800 truncate">
          {product.name}
        </h5>

        {/* Price */}
        <div className="mt-1 flex items-center justify-end gap-3">
          {product?.promotion > 0 && (
            <div className="flex gap-1 items-center">
              <p className="text-sm line-through text-gray-500">دج</p>
              <p className="text-sm line-through text-gray-500">
                {product?.prix_promo}
              </p>
            </div>
          )}
          <div className="flex items-center gap-1">
            <p className="text-lg font-bold text-red-500">دج</p>
            <p className="text-lg font-bold text-red-500">{product.price}</p>
          </div>
        </div>

        {/* Rating */}
        <p className="text-yellow-500 text-base flex justify-end">
          {"★".repeat(rating)}
          <span className="text-gray-300">
            {"★".repeat(5 - rating)}
          </span>
        </p>
      </div>
    </Link>
  );
});

export default ProductCard;