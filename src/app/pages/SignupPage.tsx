import { motion } from "motion/react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { toast } from "sonner";
import { supabase } from "../../lib/supabase";

export function SignupPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const navigate = useNavigate();

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();

    // 1. Basic Validation
    if (!name || !email || !password || !confirmPassword) {
      toast.error("Please fill all fields");
      return;
    }

    if (password !== confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    // 2. 🔥 Supabase Signup with Promise Toast
    // Hum ek promise create kar rahe hain taaki loading state dikhe
    const signupPromise = supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          name: name,
        },
      },
    });

    toast.promise(signupPromise, {
      loading: 'Creating your account...',
      success: (result) => {
        // Agar Supabase ne error return kiya hai toh use throw karo taaki error block chale
        if (result.error) throw result.error;

        // Success message ke 2 second baad redirect
        setTimeout(() => {
          navigate("/login");
        }, 2000);

        return "Account created successfully 🎉 Redirecting...";
      },
      error: (err) => {
        return `Signup failed: ${err.message}`;
      },
    });
  };

  return (
    <div className="min-h-screen flex">
      
      {/* LEFT SIDE */}
      <motion.div
        className="hidden lg:flex lg:w-1/2 relative overflow-hidden"
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
      >
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1745647912842-231631509cc2')`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-primary/60 via-primary/40 to-accent/60" />

        <div className="relative z-10 flex flex-col justify-center items-center w-full px-12 text-white">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-center"
          >
            <h1 className="text-5xl mb-4 drop-shadow-lg">
              Join VedaVerse
            </h1>
            <p className="text-xl opacity-90 drop-shadow-md">
              Start your spiritual journey today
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
            <p className="text-muted-foreground">Start Your Journey</p>
          </div>

          {/* SIGNUP CARD */}
          <div className="bg-card rounded-2xl shadow-2xl border border-border p-8">
            <h2 className="text-3xl text-center text-card-foreground mb-2">
              Create Account
            </h2>
            <p className="text-center text-muted-foreground mb-8">
              Join and explore spiritual wisdom
            </p>

            <form onSubmit={handleSignup} className="space-y-5">

              {/* Name */}
              <div className="space-y-2">
                <Label>Name</Label>
                <Input
                  type="text"
                  placeholder="Your Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="h-12"
                />
              </div>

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

              {/* Password */}
              <div className="space-y-2">
                <Label>Password</Label>
                <Input
                  type="password"
                  placeholder="Create password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="h-12"
                />
              </div>

              {/* Confirm Password */}
              <div className="space-y-2">
                <Label>Confirm Password</Label>
                <Input
                  type="password"
                  placeholder="Confirm password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="h-12"
                />
              </div>

              {/* Button */}
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Button type="submit" className="w-full h-12 text-lg">
                  Sign Up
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
                  Already have an account?
                </span>
              </div>
            </div>

            {/* Login Redirect */}
            <div className="text-center">
              <Link
                to="/login"
                className="text-primary hover:underline font-medium"
              >
                Login Instead
              </Link>
            </div>
          </div>

          {/* Footer */}
          <p className="text-center text-sm text-muted-foreground mt-6">
            By continuing, you agree to our{" "}
            <a href="#" className="text-primary hover:underline">
              Terms
            </a>{" "}
            and{" "}
            <a href="#" className="text-primary hover:underline">
              Privacy Policy
            </a>
          </p>
        </motion.div>
      </div>
    </div>
  );
}