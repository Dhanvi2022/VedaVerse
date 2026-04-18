import { createContext, useContext, useState, ReactNode } from "react";
import { toast } from "sonner";

export interface Book {
  id: number;
  title: string;
  author: string;
  price: number;
  image: string;
}

export interface CartItem extends Book {
  quantity: number;
}

interface StoreContextType {
  cart: CartItem[];
  wishlist: number[];
  addToCart: (book: Book) => void;
  removeFromCart: (bookId: number) => void;
  updateQuantity: (bookId: number, quantity: number) => void;
  toggleWishlist: (bookId: number, book?: Book) => void;
  getWishlistBooks: () => Book[];
  clearCart: () => void;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

// Mock book data for wishlist display
const allBooks: Book[] = [
  {
    id: 1,
    title: "Bhagavad Gita: As It Is",
    author: "A.C. Bhaktivedanta Swami Prabhupada",
    price: 450,
    image: "https://images.unsplash.com/photo-1738990949706-df503fdc0781?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiaGFnYXZhZCUyMGdpdGElMjBzcGlyaXR1YWwlMjBib29rfGVufDF8fHx8MTc3NjQwMTUyMnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    id: 2,
    title: "The Upanishads: Essence of Vedic Knowledge",
    author: "Eknath Easwaran",
    price: 550,
    image: "https://images.unsplash.com/photo-1599950754802-70ce9fde2c4d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpdGF0aW9uJTIwc3Bpcml0dWFsJTIwYm9va3xlbnwxfHx8fDE3NzY0MDE1MjN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    id: 3,
    title: "Yoga Sutras of Patanjali",
    author: "Sri Swami Satchidananda",
    price: 400,
    image: "https://images.unsplash.com/photo-1646693346396-3a9bb5167fbb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b2dhJTIwcGhpbG9zb3BoeSUyMGJvb2t8ZW58MXx8fHwxNzc2NDAxNTIzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    id: 4,
    title: "The Vedas: Source of Indian Wisdom",
    author: "Ravi Shankar",
    price: 600,
    image: "https://images.unsplash.com/photo-1619879311347-77627bbf0f83?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYW5za3JpdCUyMHZlZGFzJTIwYW5jaWVudHxlbnwxfHx8fDE3NzY0MDE1MjR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    id: 5,
    title: "Meditation: The Art of Inner Peace",
    author: "Swami Rama",
    price: 350,
    image: "https://images.unsplash.com/photo-1599950754802-70ce9fde2c4d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpdGF0aW9uJTIwc3Bpcml0dWFsJTIwYm9va3xlbnwxfHx8fDE3NzY0MDE1MjN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    id: 6,
    title: "The Complete Works of Vivekananda",
    author: "Swami Vivekananda",
    price: 800,
    image: "https://images.unsplash.com/photo-1619879311347-77627bbf0f83?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYW5za3JpdCUyMHZlZGFzJTIwYW5jaWVudHxlbnwxfHx8fDE3NzY0MDE1MjR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
];

export function StoreProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<number[]>([]);

  const addToCart = (book: Book) => {
    const existingItem = cart.find((item) => item.id === book.id);
    
    if (existingItem) {
      setCart(
        cart.map((item) =>
          item.id === book.id ? { ...item, quantity: item.quantity + 1 } : item
        )
      );
      toast.info("Quantity updated", {
        description: "Book quantity increased in cart.",
      });
    } else {
      setCart([...cart, { ...book, quantity: 1 }]);
      toast.success("Added to cart!", {
        description: "Book has been added to your cart.",
      });
    }
  };

  const removeFromCart = (bookId: number) => {
    setCart(cart.filter((item) => item.id !== bookId));
    toast.info("Removed from cart", {
      description: "Book has been removed from your cart.",
    });
  };

  const updateQuantity = (bookId: number, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(bookId);
      return;
    }
    
    setCart(
      cart.map((item) =>
        item.id === bookId ? { ...item, quantity } : item
      )
    );
  };

  const toggleWishlist = (bookId: number, book?: Book) => {
    if (wishlist.includes(bookId)) {
      setWishlist(wishlist.filter((id) => id !== bookId));
      toast.info("Removed from wishlist", {
        description: "Book has been removed from your wishlist.",
      });
    } else {
      setWishlist([...wishlist, bookId]);
      toast.success("Added to wishlist!", {
        description: "Book has been added to your wishlist.",
      });
    }
  };

  const getWishlistBooks = (): Book[] => {
    return allBooks.filter((book) => wishlist.includes(book.id));
  };

  const clearCart = () => {
    setCart([]);
  };

  return (
    <StoreContext.Provider
      value={{
        cart,
        wishlist,
        addToCart,
        removeFromCart,
        updateQuantity,
        toggleWishlist,
        getWishlistBooks,
        clearCart,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const context = useContext(StoreContext);
  if (context === undefined) {
    throw new Error("useStore must be used within a StoreProvider");
  }
  return context;
}
