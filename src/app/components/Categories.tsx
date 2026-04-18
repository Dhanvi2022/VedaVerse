import { motion } from "motion/react";
import { Link } from "react-router";
import { BookOpen, Sparkles, Flame, Heart, Leaf, Star } from "lucide-react";

const categories = [
  {
    id: 1,
    name: "Vedas",
    icon: BookOpen,
    color: "from-amber-400 to-orange-500",
  },
  {
    id: 2,
    name: "Upanishads",
    icon: Sparkles,
    color: "from-purple-400 to-pink-500",
  },
  {
    id: 3,
    name: "Bhagavad Gita",
    icon: Flame,
    color: "from-red-400 to-rose-500",
  },
  {
    id: 4,
    name: "Meditation",
    icon: Heart,
    color: "from-blue-400 to-cyan-500",
  },
  {
    id: 5,
    name: "Yoga",
    icon: Leaf,
    color: "from-green-400 to-emerald-500",
  },
  {
    id: 6,
    name: "Spirituality",
    icon: Star,
    color: "from-yellow-400 to-amber-500",
  },
];

export function Categories() {
  return (
    <section id="categories" className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl text-foreground mb-4">
            Explore by Category
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Navigate through our diverse collection of spiritual knowledge
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {categories.map((category, index) => {
            const Icon = category.icon;
            return (
              <Link
                key={category.id}
                to={`/books?category=${encodeURIComponent(category.name)}`}
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="cursor-pointer"
                >
                  <div className="bg-card rounded-xl p-6 border border-border shadow-md hover:shadow-xl transition-shadow">
                    <div
                      className={`w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br ${category.color} flex items-center justify-center`}
                    >
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-center text-base font-medium text-card-foreground">
                      {category.name}
                    </h3>
                  </div>
                </motion.div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
