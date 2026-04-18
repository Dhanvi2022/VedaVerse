import { motion } from "motion/react";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { useState, useEffect } from "react";
import { useSearchParams } from "react-router";
import { Search, Filter, X, BookOpen, Sparkles, Flame, Heart, Leaf, Star } from "lucide-react";
import { BookCard } from "../components/BookCard";
import { useStore } from "../context/StoreContext";

// 📚 Fallback Database (Use this when API is 503/Down)
const FALLBACK_BOOKS = [
  { id: "fb1", title: "The Bhagavad Gita", author: "Vyasa", price: 499, category: "Bhagavad Gita", image: "https://t4.ftcdn.net/jpg/16/43/41/77/240_F_1643417718_7I9KISUqnC1GrdcLacgk2tyHK44meRUS.jpg" },
  { id: "fb2", title: "Autobiography of a Yogi", author: "Paramahansa Yogananda", price: 550, category: "Spirituality", image: "https://t4.ftcdn.net/jpg/09/14/59/97/240_F_914599764_YGdCZarIQa5TPzoJDYLZAfWGb2ptDGHX.jpg" },
  { id: "fb3", title: "The Rig Veda", author: "Ancient Sages", price: 899, category: "Vedas", image: "https://images.unsplash.com/photo-1619879311347-77627bbf0f83" },
  { id: "fb4", title: "Light on Yoga", author: "B.K.S. Iyengar", price: 750, category: "Yoga", image: "https://images.unsplash.com/photo-1646693346396-3a9bb5167fbb" },
  { id: "fb5", title: "The Power of Now", author: "Eckhart Tolle", price: 450, category: "Meditation", image: "https://images.unsplash.com/photo-1599950754802-70ce9fde2c4d" }
];

const categories = [
  { name: "All", icon: BookOpen },
  { name: "Vedas", icon: BookOpen },
  { name: "Upanishads", icon: Sparkles },
  { name: "Bhagavad Gita", icon: Flame },
  { name: "Meditation", icon: Heart },
  { name: "Yoga", icon: Leaf },
  { name: "Spirituality", icon: Star },
];

export function BooksPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryParam = searchParams.get("category") || "All";

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(categoryParam);
  const [books, setBooks] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isUsingFallback, setIsUsingFallback] = useState(false);

  const { addToCart, toggleWishlist, wishlist } = useStore();

  const fetchRealBooks = async (query: string, category: string) => {
    setIsLoading(true);
    setIsUsingFallback(false);
    
    try {
      const searchTerm = query || (category === "All" ? "Indian Philosophy Spirituality" : `Indian ${category}`);
      
      const response = await fetch(
        `https://www.googleapis.com/books/v1/volumes?q=${encodeURIComponent(searchTerm)}&maxResults=20&printType=books`
      );

      if (!response.ok) throw new Error("API Limit or 503 Service Unavailable");

      const data = await response.json();

      if (!data.items) {
        setBooks([]);
        return;
      }

      const formattedBooks = data.items.map((item: any) => ({
        id: item.id,
        title: item.volumeInfo.title,
        author: item.volumeInfo.authors?.[0] || "Ancient Sage",
        price: Math.floor(Math.random() * (799 - 299 + 1)) + 299, 
        category: category !== "All" ? category : "Spirituality",
        image: item.volumeInfo.imageLinks?.thumbnail?.replace("http://", "https://") || "https://images.unsplash.com/photo-1544911845-1f34a3eb46b1",
      }));

      setBooks(formattedBooks);
    } catch (error) {
      console.error("Using Fallback due to API Error:", error);
     
      const filteredFallback = FALLBACK_BOOKS.filter(b => 
        category === "All" || b.category === category
      );
      setBooks(filteredFallback);
      setIsUsingFallback(true);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      fetchRealBooks(searchQuery, selectedCategory);
    }, 500);

    return () => clearTimeout(delayDebounceFn);
  }, [searchQuery, selectedCategory]);

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
    setSearchParams(category === "All" ? {} : { category });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div className="mb-12 text-center" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-4xl md:text-6xl font-serif text-foreground mb-4">Explore Sacred Wisdom</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Real-time spiritual library. Discover texts from across the world.
          </p>
          {isUsingFallback && (
            <p className="mt-2 text-xs text-amber-600 bg-amber-50 inline-block px-3 py-1 rounded-full border border-amber-200">
              Note: Serving local curated collection (API is temporarily busy)
            </p>
          )}
        </motion.div>

        {/* Search Bar */}
        <div className="relative max-w-2xl mx-auto mb-10">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search for Vedas, Gita, or Zen..."
            className="w-full pl-12 pr-12 py-4 rounded-xl border-2 border-border bg-card text-foreground focus:ring-2 focus:ring-primary/20 transition-all shadow-sm"
          />
          {searchQuery && (
            <X 
              className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 cursor-pointer text-muted-foreground hover:text-primary" 
              onClick={() => setSearchQuery("")}
            />
          )}
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => {
            const Icon = category.icon;
            const isSelected = selectedCategory === category.name;
            return (
              <button
                key={category.name}
                onClick={() => handleCategoryChange(category.name)}
                className={`px-5 py-2 rounded-full border flex items-center gap-2 transition-all ${
                  isSelected ? "bg-primary text-white border-primary shadow-md" : "bg-card border-border hover:border-primary/50"
                }`}
              >
                <Icon className="w-4 h-4" />
                {category.name}
              </button>
            );
          })}
        </div>

        {/* Results Area */}
        {isLoading ? (
          <div className="flex flex-col justify-center items-center py-20 gap-4">
            <div className="animate-spin rounded-full h-12 w-12 border-4 border-primary border-t-transparent"></div>
            <p className="text-primary font-medium">Loading wisdom...</p>
          </div>
        ) : books.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {books.map((book, index) => (
              <motion.div key={book.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: index * 0.05 }}>
                <BookCard
                  id={book.id}
                  title={book.title}
                  author={book.author}
                  price={book.price}
                  image={book.image}
                  onAddToCart={() => addToCart(book)}
                  onToggleWishlist={() => toggleWishlist(book.id)}
                  isWishlisted={wishlist.includes(book.id)}
                />
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <h3 className="text-xl text-muted-foreground">No books found. Try a different search!</h3>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}