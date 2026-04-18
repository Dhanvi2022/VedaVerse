import { motion } from "motion/react";
import { BookCard } from "./BookCard";

interface Book {
  id: number;
  title: string;
  author: string;
  price: number;
  image: string;
}

interface FeaturedBooksProps {
  onAddToCart: (id: number) => void;
  onToggleWishlist: (id: number) => void;
  wishlist: number[];
}

const featuredBooks: Book[] = [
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

export function FeaturedBooks({
  onAddToCart,
  onToggleWishlist,
  wishlist,
}: FeaturedBooksProps) {
  return (
    <section id="books" className="py-20 px-4 sm:px-6 lg:px-8 bg-background mandala-bg">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl text-foreground mb-4">
            Featured Collection
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover our carefully curated selection of sacred texts and spiritual wisdom
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredBooks.map((book) => (
            <BookCard
              key={book.id}
              {...book}
              onAddToCart={onAddToCart}
              onToggleWishlist={onToggleWishlist}
              isInWishlist={wishlist.includes(book.id)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
