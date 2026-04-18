import { motion } from "motion/react";

export function About() {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1745647912842-231631509cc2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjB0ZW1wbGUlMjBhcmNoaXRlY3R1cmUlMjBwZWFjZWZ1bHxlbnwxfHx8fDE3NzY0MDE1MjR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Temple architecture"
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent" />
            </div>
            {/* Decorative element */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-primary/20 rounded-full blur-3xl" />
            <div className="absolute -top-6 -left-6 w-40 h-40 bg-accent/20 rounded-full blur-3xl" />
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl text-foreground mb-6">
              A Journey into Ancient Wisdom
            </h2>
            <div className="space-y-4 text-muted-foreground">
              <p className="text-lg leading-relaxed">
                VedaVerse is your digital sanctuary for exploring the timeless teachings
                of Vedic literature and spiritual philosophy. We curate authentic texts
                and commentaries that have guided seekers for millennia.
              </p>
              <p className="text-lg leading-relaxed">
                From the sacred Vedas to profound Upanishads, from the transformative
                Bhagavad Gita to practical yoga and meditation guides, our collection
                bridges ancient wisdom with modern understanding.
              </p>
              <p className="text-lg leading-relaxed">
                Each book is carefully selected to ensure authenticity and depth,
                helping you on your path to self-discovery, inner peace, and spiritual
                awakening.
              </p>
            </div>
            <div className="mt-8 grid grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-3xl font-semibold text-primary mb-2">500+</div>
                <div className="text-sm text-muted-foreground">Sacred Texts</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-semibold text-primary mb-2">50K+</div>
                <div className="text-sm text-muted-foreground">Happy Readers</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-semibold text-primary mb-2">100+</div>
                <div className="text-sm text-muted-foreground">Authors</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
