import { useEffect, useState, useMemo } from "react";
import { firestore } from "../firebase";
import { collection, getDocs } from "firebase/firestore";
import NotFound from "../components/NotFound";
import ProductCard from "../components/ProductCard";
import ProduitCard from "../components/ProduitCard";

function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth < 640 : false
  );

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 640);
    };
    window.addEventListener("resize", handleResize, { passive: true });
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    let isMounted = true;

    const fetchData = async () => {
      try {
        const querySnapshot = await getDocs(collection(firestore, "produits"));
        const items = querySnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        if (isMounted) {
          setProducts(items);
        }
      } catch (error) {
        console.error("Error fetching data: ", error);
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchData();

    return () => {
      isMounted = false; 
    };
  }, []);

  useEffect(() => {
    document.title = "YOKAI | Produits";
    window.scrollTo(0, 0);
  }, []);

  const productCards = useMemo(() => {
    return products.map((product) =>
      isMobile ? (
        <ProduitCard key={product.id} product={product} />
      ) : (
        <ProductCard key={product.id} product={product} />
      )
    );
  }, [products, isMobile]);

  if (loading) {
    return (
      <div className="w-full h-96 flex flex-col justify-center items-center gap-4 py-32">
        <div className="w-10 h-10 border-4 border-red-500 border-t-transparent rounded-full animate-spin"></div>
        <h1 className="text-gray-700 font-bold text-xl sm:text-2xl">
          جاري التحميل
        </h1>
      </div>
    );
  }

  return (
    <div className="min-h-screen mt-12">
      <div className="relative z-10 max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-8">
        <h1 className="text-center text-4xl sm:text-5xl font-bold text-gray-800 mb-8">
          جميع منتاجتنا
        </h1>

        {products.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 justify-items-center">
            {productCards}
          </div>
        ) : (
          <div className="mt-20">
            <NotFound type="products" />
          </div>
        )}
      </div>
    </div>
  );
}

export default Products;