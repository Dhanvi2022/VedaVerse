import { motion } from "motion/react";
import { Heart, ShoppingCart, Sparkles } from "lucide-react";
import { Button } from "../components/ui/button";
import { useStore } from "../context/StoreContext";
import { Link } from "react-router";

export function WishlistPage() {
  const { getWishlistBooks, toggleWishlist, addToCart } = useStore();
  const wishlistBooks = getWishlistBooks();

  if (wishlistBooks.length === 0) {
    return (
      <div className="min-h-screen bg-background mandala-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="mb-8">
              <div className="w-32 h-32 mx-auto mb-6 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                <img
                  src="https://images.unsplash.com/photo-1737846143802-3a6cfecc7679?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsb3R1cyUyMGZsb3dlciUyMG1hbmRhbGElMjBwYXR0ZXJufGVufDF8fHx8MTc3NjQwMTUyNHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Lotus"
                  className="w-full h-full object-cover rounded-full opacity-60"
                />
              </div>
            </div>
            <h2 className="text-3xl md:text-4xl text-foreground mb-4">
              Your Wishlist is Empty
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-md mx-auto">
              Start adding books to your sacred wishlist and begin your spiritual journey
            </p>
            <Link to="/">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  size="lg"
                  className="bg-primary hover:bg-primary/90 text-primary-foreground px-8"
                >
                  <Sparkles className="w-5 h-5 mr-2" />
                  Explore Books
                </Button>
              </motion.div>
            </Link>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background mandala-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Page Title */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl md:text-5xl lg:text-6xl text-foreground mb-4">
            Your Sacred Wishlist
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Books you wish to explore on your spiritual journey
          </p>
        </motion.div>

        {/* Wishlist Items */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {wishlistBooks.map((book, index) => (
            <motion.div
              key={book.id}
              className="bg-card rounded-lg overflow-hidden shadow-md border border-border"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8, boxShadow: "0 20px 40px rgba(201, 166, 107, 0.2)" }}
            >
              <div className="relative overflow-hidden aspect-[3/4]">
                <img
                  src={book.image}
                  alt={book.title}
                  className="w-full h-full object-cover"
                />
                <motion.button
                  className="absolute top-3 right-3 p-2 rounded-full bg-red-500 text-white backdrop-blur-sm"
                  onClick={() => toggleWishlist(book.id)}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <Heart className="w-5 h-5" fill="currentColor" />
                </motion.button>
              </div>

              <div className="p-4">
                <h3 className="text-lg font-semibold text-card-foreground mb-1 line-clamp-2">
                  {book.title}
                </h3>
                <p className="text-sm text-muted-foreground mb-3">{book.author}</p>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xl text-primary font-semibold">₹{book.price}</span>
                </div>
                <div className="flex gap-2">
                  <motion.div
                    className="flex-1"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Button
                      className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
                      onClick={() => {
                        addToCart(book);
                        toggleWishlist(book.id);
                      }}
                    >
                      <ShoppingCart className="w-4 h-4 mr-2" />
                      Add to Cart
                    </Button>
                  </motion.div>
                  <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                    <Button
                      variant="outline"
                      className="border-destructive text-destructive hover:bg-destructive hover:text-white"
                      onClick={() => toggleWishlist(book.id)}
                    >
                      Remove
                    </Button>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
