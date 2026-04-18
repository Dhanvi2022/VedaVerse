import { motion } from "motion/react";
import Slider from "react-slick";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface Book {
  id: number;
  title: string;
  author: string;
  image: string;
  rating: number;
}

const bestsellerBooks: Book[] = [
  {
    id: 1,
    title: "Bhagavad Gita",
    author: "Vyasa",
    image: "https://images.unsplash.com/photo-1738990949706-df503fdc0781?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiaGFnYXZhZCUyMGdpdGElMjBzcGlyaXR1YWwlMjBib29rfGVufDF8fHx8MTc3NjQwMTUyMnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    rating: 4.9,
  },
  {
    id: 2,
    title: "The Upanishads",
    author: "Ancient Sages",
    image: "https://images.unsplash.com/photo-1599950754802-70ce9fde2c4d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpdGF0aW9uJTIwc3Bpcml0dWFsJTIwYm9va3xlbnwxfHx8fDE3NzY0MDE1MjN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    rating: 4.8,
  },
  {
    id: 3,
    title: "Yoga Sutras",
    author: "Patanjali",
    image: "https://images.unsplash.com/photo-1646693346396-3a9bb5167fbb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b2dhJTIwcGhpbG9zb3BoeSUyMGJvb2t8ZW58MXx8fHwxNzc2NDAxNTIzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    rating: 4.7,
  },
  {
    id: 4,
    title: "The Vedas",
    author: "Ancient Rishis",
    image: "https://images.unsplash.com/photo-1619879311347-77627bbf0f83?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYW5za3JpdCUyMHZlZGFzJTIwYW5jaWVudHxlbnwxfHx8fDE3NzY0MDE1MjR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    rating: 4.9,
  },
  {
    id: 5,
    title: "Meditation Guide",
    author: "Sri Aurobindo",
    image: "https://images.unsplash.com/photo-1599950754802-70ce9fde2c4d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpdGF0aW9uJTIwc3Bpcml0dWFsJTIwYm9va3xlbnwxfHx8fDE3NzY0MDE1MjN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    rating: 4.6,
  },
];

function NextArrow(props: any) {
  const { onClick } = props;
  return (
    <button
      onClick={onClick}
      className="absolute right-4 top-1/2 -translate-y-1/2 z-10 bg-white/80 hover:bg-white p-3 rounded-full shadow-lg transition-colors"
    >
      <ChevronRight className="w-6 h-6 text-primary" />
    </button>
  );
}

function PrevArrow(props: any) {
  const { onClick } = props;
  return (
    <button
      onClick={onClick}
      className="absolute left-4 top-1/2 -translate-y-1/2 z-10 bg-white/80 hover:bg-white p-3 rounded-full shadow-lg transition-colors"
    >
      <ChevronLeft className="w-6 h-6 text-primary" />
    </button>
  );
}

export function Bestseller() {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-background mandala-bg">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl text-foreground mb-4">
            Bestsellers & Trending
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Most loved books by our spiritual community
          </p>
        </motion.div>

        <div className="relative px-12">
          <Slider {...settings}>
            {bestsellerBooks.map((book) => (
              <div key={book.id} className="px-3">
                <motion.div
                  className="bg-card rounded-lg overflow-hidden shadow-md border border-border cursor-pointer"
                  whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(212, 175, 55, 0.3)" }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="relative aspect-[3/4] overflow-hidden">
                    <img
                      src={book.image}
                      alt={book.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                      <h3 className="font-semibold mb-1">{book.title}</h3>
                      <p className="text-sm opacity-90">{book.author}</p>
                      <div className="flex items-center mt-2">
                        <span className="text-yellow-400">★</span>
                        <span className="ml-1 text-sm">{book.rating}</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
            ))}
          </Slider>
        </div>
      </div>
    </section>
  );
}
