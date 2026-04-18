import { ShoppingCart, Heart, User, Menu, X } from "lucide-react";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Link, useLocation, useNavigate } from "react-router";
import { useStore } from "../context/StoreContext";
import { supabase } from "../../lib/supabase";
import { toast } from "sonner";

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [user, setUser] = useState<any>(null);
  const [open, setOpen] = useState(false);

  const { cart, wishlist } = useStore();
  const location = useLocation();
  const navigate = useNavigate();

  const isActive = (path: string) => location.pathname === path;

  // 🔥 REAL-TIME AUTH LISTENER
  useEffect(() => {
    const { data: listener } = supabase.auth.onAuthStateChange(
      (event, session) => {
        setUser(session?.user || null);
      }
    );

    return () => {
      listener.subscription.unsubscribe();
    };
  }, []);

  // 🚪 Logout
  const handleLogout = async () => {
    await supabase.auth.signOut();
    toast.success("Logged out successfully");
    setUser(null);
    navigate("/login");
  };

  // 🔒 Protect routes
  const handleProtectedRoute = (path: string) => {
    if (!user) {
      toast.error("Please login first");
      navigate("/login");
    } else {
      navigate(path);
    }
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-border shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          
          {/* Logo */}
          <Link to="/">
            <h1 className="text-2xl font-semibold text-primary">VedaVerse</h1>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className={isActive("/") ? "text-primary" : ""}>Home</Link>
         <Link
              to="/books"
              className={`transition-colors ${
                isActive("/books") ? "text-primary" : "text-foreground hover:text-primary"
              }`}
            >
              Browse Books
            </Link>
            <a href="/#categories">Categories</a>
            <a href="/#about">About</a>
          </div>

          {/* Right Side */}
          <div className="flex items-center space-x-4">
            
            {/* Wishlist */}
            <button
              onClick={() => handleProtectedRoute("/wishlist")}
              className="relative p-2 rounded-full hover:bg-muted"
            >
              <Heart className="w-5 h-5" />
              {wishlist.length > 0 && (
                <span className="absolute -top-1 -right-1 text-xs w-5 h-5 rounded-full flex items-center justify-center bg-accent text-white">
                  {wishlist.length}
                </span>
              )}
            </button>

            {/* Cart */}
            <button
              onClick={() => handleProtectedRoute("/cart")}
              className="relative p-2 rounded-full hover:bg-muted"
            >
              <ShoppingCart className="w-5 h-5" />
              {cart.length > 0 && (
                <span className="absolute -top-1 -right-1 text-xs w-5 h-5 rounded-full flex items-center justify-center bg-accent text-white">
                  {cart.length}
                </span>
              )}
            </button>

            {/* 🔥 USER DROPDOWN */}
            <div className="relative">
              {user ? (
                <>
                  <button
                    onClick={() => setOpen(!open)}
                    className="p-2 hover:bg-muted rounded-full"
                  >
                    <User className="w-5 h-5" />
                  </button>

                  {open && (
                    <div className="absolute right-0 mt-2 w-40 bg-white shadow-lg rounded-lg border z-50">
                      

                      <button
                        onClick={handleLogout}
                        className="block w-full text-left px-4 py-2 hover:bg-muted text-red-500"
                      >
                        Logout
                      </button>
                    </div>
                  )}
                </>
              ) : (
                <Link to="/login">
                  <button className="p-2 hover:bg-muted rounded-full">
                    <User className="w-5 h-5" />
                  </button>
                </Link>
              )}
            </div>

            {/* Mobile Menu */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 hover:bg-muted rounded-full"
            >
              {mobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t"
          >
            <div className="px-4 py-4 space-y-3">
              <Link to="/">Home</Link>
              <a href="/#books">Books</a>
              <a href="/#categories">Categories</a>
              <a href="/#about">About</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}