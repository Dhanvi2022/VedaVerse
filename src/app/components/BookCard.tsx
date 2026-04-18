import { motion } from "motion/react";
import { Heart, ShoppingCart } from "lucide-react";
import { Button } from "./ui/button";
import { useState } from "react";

interface BookCardProps {
  id: number;
  title: string;
  author: string;
  price: number;
  image: string;
  onAddToCart: (id: number) => void;
  onToggleWishlist: (id: number) => void;
  isInWishlist: boolean;
}

export function BookCard({
  id,
  title,
  author,
  price,
  image,
  onAddToCart,
  onToggleWishlist,
  isInWishlist,
}: BookCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      className="bg-card rounded-lg overflow-hidden shadow-md border border-border"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      whileHover={{ y: -8, boxShadow: "0 20px 40px rgba(201, 166, 107, 0.2)" }}
    >
      <div className="relative overflow-hidden aspect-[3/4]">
        <motion.img
          src={image}
          alt={title}
          className="w-full h-full object-cover"
          animate={{ scale: isHovered ? 1.1 : 1 }}
          transition={{ duration: 0.4 }}
        />
        <motion.button
          className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-sm transition-colors ${
            isInWishlist
              ? "bg-red-500 text-white"
              : "bg-white/80 text-foreground hover:bg-red-500 hover:text-white"
          }`}
          onClick={() => onToggleWishlist(id)}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <Heart className="w-5 h-5" fill={isInWishlist ? "currentColor" : "none"} />
        </motion.button>
      </div>

      <div className="p-4">
        <h3 className="text-lg font-semibold text-card-foreground mb-1 line-clamp-2">
          {title}
        </h3>
        <p className="text-sm text-muted-foreground mb-3">{author}</p>
        <div className="flex items-center justify-between">
          <span className="text-xl text-primary font-semibold">₹{price}</span>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button
              size="sm"
              className="bg-primary hover:bg-primary/90 text-primary-foreground"
              onClick={() => onAddToCart(id)}
            >
              <ShoppingCart className="w-4 h-4 mr-2" />
              Add to Cart
            </Button>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}
