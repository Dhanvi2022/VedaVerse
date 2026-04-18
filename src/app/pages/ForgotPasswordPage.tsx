import { motion } from "motion/react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { useState } from "react";
import { Link } from "react-router";
import { toast } from "sonner";
import { supabase } from "../../lib/supabase";

export function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSendLink = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email) {
      toast.error("Please enter your email");
      return;
    }

    setLoading(true);

    // 🔥 Correct Supabase Reset Password API
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: "http://localhost:5173/reset-password",
    });

    setLoading(false);

    if (error) {
      toast.error(error.message);
    } else {
      toast.success("Password reset link sent 📩 Check your email");
    }
  };

  return (
    <div className="min-h-screen flex">

      {/* LEFT SIDE (Same as Login) */}
      <motion.div
        className="hidden lg:flex lg:w-1/2 relative overflow-hidden"
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
      >
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://as2.ftcdn.net/v2/jpg/07/77/85/11/1000_F_777851129_ERsPRzmwLESpmSjXpFTthcWZxWyTK4Hv.jpg')`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-primary/60 via-primary/40 to-accent/60" />

        <div className="relative z-10 flex flex-col justify-center items-center w-full px-12 text-white text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <h1 className="text-5xl mb-4 drop-shadow-lg">
              Reset Your Password
            </h1>
            <p className="text-xl opacity-90 drop-shadow-md">
              We’ll send you a secure reset link
            </p>
          </motion.div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black/40 to-transparent" />
      </motion.div>

      {/* RIGHT SIDE */}
      <div className="w-full lg:w-1/2 flex items-center justify-center bg-background mandala-bg px-4 sm:px-6 lg:px-8">
        <motion.div
          className="w-full max-w-md"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >

          {/* Mobile Logo */}
          <div className="text-center mb-8 lg:hidden">
            <h1 className="text-3xl font-semibold text-primary mb-2">VedaVerse</h1>
            <p className="text-muted-foreground">Reset Password</p>
          </div>

          {/* CARD */}
          <div className="bg-card rounded-2xl shadow-2xl border border-border p-8">
            <h2 className="text-3xl text-center text-card-foreground mb-2">
              Forgot Password
            </h2>
            <p className="text-center text-muted-foreground mb-8">
              Enter your email to receive reset link
            </p>

            <form onSubmit={handleSendLink} className="space-y-6">

              {/* Email */}
              <div className="space-y-2">
                <Label>Email</Label>
                <Input
                  type="email"
                  placeholder="your@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-12"
                />
              </div>

              {/* Button */}
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Button className="w-full h-12 text-lg" disabled={loading}>
                  {loading ? "Sending..." : "Send Reset Link"}
                </Button>
              </motion.div>
            </form>

            {/* Divider */}
            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-border" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-4 bg-card text-muted-foreground">
                  Remember your password?
                </span>
              </div>
            </div>

            {/* Back to Login */}
            <div className="text-center">
              <Link
                to="/login"
                className="text-primary hover:underline font-medium"
              >
                Back to Login
              </Link>
            </div>
          </div>

        </motion.div>
      </div>
    </div>
  );
}