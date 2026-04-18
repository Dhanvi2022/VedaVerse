import { Hero } from "../components/Hero";
import { FeaturedBooks } from "../components/FeaturedBooks";
import { Categories } from "../components/Categories";
import { Bestseller } from "../components/Bestseller";
import { About } from "../components/About";
import { Newsletter } from "../components/Newsletter";
import { useStore } from "../context/StoreContext";

export function HomePage() {
  const { addToCart, toggleWishlist, wishlist } = useStore();

  const handleAddToCart = (id: number) => {
    // Find book from mock data
    const book = {
      id,
      title: "Book Title",
      author: "Author Name",
      price: 450,
      image: "https://images.unsplash.com/photo-1738990949706-df503fdc0781?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiaGFnYXZhZCUyMGdpdGElMjBzcGlyaXR1YWwlMjBib29rfGVufDF8fHx8MTc3NjQwMTUyMnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    };
    addToCart(book);
  };

  return (
    <>
      <Hero />
      <FeaturedBooks
        onAddToCart={handleAddToCart}
        onToggleWishlist={toggleWishlist}
        wishlist={wishlist}
      />
      <Categories />
      <Bestseller />
      <About />
      <Newsletter />
    </>
  );
}
