import { motion } from "motion/react";

import { useState } from "react";

import { useNavigate } from "react-router";

import { CreditCard, Smartphone, Check, Loader2, ShieldCheck, Sparkles } from "lucide-react";

import { Button } from "../components/ui/button";

import { useStore } from "../context/StoreContext";

import { toast } from "sonner";



export function PaymentPage() {

  const { cart, clearCart } = useStore();

  const navigate = useNavigate();

  const [selectedMethod, setSelectedMethod] = useState<"upi" | "card">("upi");

  const [upiId, setUpiId] = useState("");

  const [isProcessing, setIsProcessing] = useState(false);



  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const shipping = subtotal > 500 ? 0 : 50;

  const total = subtotal + shipping;



  // Get checkout data from sessionStorage

  const checkoutData = sessionStorage.getItem("checkoutData");



  if (!checkoutData || cart.length === 0) {

    navigate("/cart");

    return null;

  }



  const shippingDetails = JSON.parse(checkoutData);



  const handlePayment = (e: React.FormEvent) => {

    e.preventDefault();



    if (selectedMethod === "upi" && !upiId) {

      toast.error("Please enter UPI ID", {

        description: "UPI ID is required for payment.",

      });

      return;

    }



    setIsProcessing(true);



    // Simulate payment processing

    setTimeout(() => {

      setIsProcessing(false);



      toast.success("Payment Successful!", {

        description: "Your order has been placed successfully.",

      });



      // Clear cart and checkout data

      clearCart();

      sessionStorage.removeItem("checkoutData");



      // Navigate to home after success

      setTimeout(() => {

        navigate("/");

      }, 2000);

    }, 3000);

  };



  const popularUpiApps = [

    { name: "Google Pay", icon: "💳", color: "from-blue-500/20 to-blue-600/20" },

    { name: "PhonePe", icon: "📱", color: "from-purple-500/20 to-purple-600/20" },

    { name: "Paytm", icon: "💸", color: "from-cyan-500/20 to-cyan-600/20" },

    { name: "BHIM", icon: "🏦", color: "from-orange-500/20 to-orange-600/20" },

  ];



  return (

    <div className="min-h-screen bg-background mandala-bg">

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

        <motion.div

          className="mb-12"

          initial={{ opacity: 0, y: 20 }}

          animate={{ opacity: 1, y: 0 }}

          transition={{ duration: 0.6 }}

        >

          <h1 className="text-4xl md:text-5xl lg:text-6xl text-foreground mb-4">

            Payment

          </h1>

          <p className="text-lg text-muted-foreground">

            Complete your payment securely

          </p>

        </motion.div>



        <div className="grid lg:grid-cols-3 gap-8">

          {/* Payment Methods */}

          <div className="lg:col-span-2 space-y-6">

            {/* Payment Method Selection */}

            <motion.div

              className="bg-card rounded-lg shadow-lg border border-border p-6"

              initial={{ opacity: 0, x: -20 }}

              animate={{ opacity: 1, x: 0 }}

              transition={{ duration: 0.6 }}

            >

              <h2 className="text-2xl font-semibold text-card-foreground mb-6 flex items-center gap-2">

                <CreditCard className="w-6 h-6 text-primary" />

                Select Payment Method

              </h2>



              <div className="grid md:grid-cols-2 gap-4 mb-6">

                <motion.button

                  whileHover={{ scale: 1.02 }}

                  whileTap={{ scale: 0.98 }}

                  onClick={() => setSelectedMethod("upi")}

                  className={`p-6 rounded-lg border-2 transition-all ${

                    selectedMethod === "upi"

                      ? "border-primary bg-primary/10"

                      : "border-border hover:border-primary/50"

                  }`}

                >

                  <div className="flex items-center justify-between mb-2">

                    <div className="flex items-center gap-3">

                      <Smartphone className="w-6 h-6 text-primary" />

                      <span className="font-semibold text-card-foreground">UPI Payment</span>

                    </div>

                    {selectedMethod === "upi" && (

                      <Check className="w-5 h-5 text-primary" />

                    )}

                  </div>

                  <p className="text-sm text-muted-foreground text-left">

                    Pay using your UPI ID

                  </p>

                </motion.button>



                <motion.button

                  whileHover={{ scale: 1.02 }}

                  whileTap={{ scale: 0.98 }}

                  onClick={() => setSelectedMethod("card")}

                  className={`p-6 rounded-lg border-2 transition-all ${

                    selectedMethod === "card"

                      ? "border-primary bg-primary/10"

                      : "border-border hover:border-primary/50"

                  }`}

                >

                  <div className="flex items-center justify-between mb-2">

                    <div className="flex items-center gap-3">

                      <CreditCard className="w-6 h-6 text-primary" />

                      <span className="font-semibold text-card-foreground">Card Payment</span>

                    </div>

                    {selectedMethod === "card" && (

                      <Check className="w-5 h-5 text-primary" />

                    )}

                  </div>

                  <p className="text-sm text-muted-foreground text-left">

                    Credit/Debit card

                  </p>

                </motion.button>

              </div>



              {/* UPI Payment Form */}

              {selectedMethod === "upi" && (

                <motion.form

                  onSubmit={handlePayment}

                  className="space-y-6"

                  initial={{ opacity: 0 }}

                  animate={{ opacity: 1 }}

                  transition={{ duration: 0.4 }}

                >

                  <div>

                    <label className="block text-sm font-medium text-card-foreground mb-3">

                      Popular UPI Apps

                    </label>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">

                      {popularUpiApps.map((app) => (

                        <motion.div

                          key={app.name}

                          whileHover={{ scale: 1.05 }}

                          className={`p-4 rounded-lg border border-border bg-gradient-to-br ${app.color} text-center cursor-pointer transition-all hover:border-primary`}

                        >

                          <div className="text-3xl mb-2">{app.icon}</div>

                          <p className="text-xs font-medium text-card-foreground">

                            {app.name}

                          </p>

                        </motion.div>

                      ))}

                    </div>

                  </div>



                  <div>

                    <label className="block text-sm font-medium text-card-foreground mb-2">

                      Enter UPI ID

                    </label>

                    <input

                      type="text"

                      value={upiId}

                      onChange={(e) => setUpiId(e.target.value)}

                      placeholder="yourname@upi"

                      className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"

                    />

                    <p className="text-xs text-muted-foreground mt-2">

                      Example: 9876543210@paytm, username@oksbi

                    </p>

                  </div>



                  <motion.div

                    whileHover={{ scale: 1.02 }}

                    whileTap={{ scale: 0.98 }}

                  >

                    <Button

                      type="submit"

                      disabled={isProcessing}

                      className="w-full bg-primary hover:bg-primary/90 text-primary-foreground py-6 text-lg disabled:opacity-50 disabled:cursor-not-allowed"

                    >

                      {isProcessing ? (

                        <>

                          <Loader2 className="w-5 h-5 mr-2 animate-spin" />

                          Processing Payment...

                        </>

                      ) : (

                        <>

                          <Sparkles className="w-5 h-5 mr-2" />

                          Pay ₹{total}

                        </>

                      )}

                    </Button>

                  </motion.div>

                </motion.form>

              )}



              {/* Card Payment Form */}

              {selectedMethod === "card" && (

                <motion.div

                  className="text-center py-8"

                  initial={{ opacity: 0 }}

                  animate={{ opacity: 1 }}

                  transition={{ duration: 0.4 }}

                >

                  <p className="text-muted-foreground mb-4">

                    Card payment integration coming soon

                  </p>

                  <p className="text-sm text-muted-foreground">

                    Please use UPI payment for now

                  </p>

                </motion.div>

              )}



              {/* Security Badge */}

              <div className="flex items-center justify-center gap-2 mt-6 text-sm text-muted-foreground">

                <ShieldCheck className="w-5 h-5 text-green-600" />

                <span>Secure payment • Your data is encrypted</span>

              </div>

            </motion.div>

          </div>



          {/* Order Details */}

          <div className="lg:col-span-1">

            <motion.div

              className="bg-card rounded-lg shadow-lg border border-border p-6 sticky top-24"

              initial={{ opacity: 0, y: 20 }}

              animate={{ opacity: 1, y: 0 }}

              transition={{ duration: 0.6, delay: 0.2 }}

            >

              <h2 className="text-2xl font-semibold text-card-foreground mb-6">

                Order Details

              </h2>



              {/* Shipping Address */}

              <div className="mb-6 p-4 bg-accent/30 rounded-lg">

                <h3 className="font-semibold text-card-foreground mb-2">Shipping to:</h3>

                <p className="text-sm text-muted-foreground">

                  {shippingDetails.name}

                </p>

                <p className="text-sm text-muted-foreground">

                  {shippingDetails.address}

                </p>

                <p className="text-sm text-muted-foreground">

                  {shippingDetails.city}, {shippingDetails.state} - {shippingDetails.pincode}

                </p>

                <p className="text-sm text-muted-foreground">

                  Phone: {shippingDetails.phone}

                </p>

              </div>



              {/* Cart Items */}

              <div className="space-y-3 mb-6 max-h-48 overflow-y-auto">

                {cart.map((item) => (

                  <div key={item.id} className="flex gap-3">

                    <img

                      src={item.image}

                      alt={item.title}

                      className="w-14 h-18 object-cover rounded"

                    />

                    <div className="flex-1">

                      <p className="text-sm font-medium text-card-foreground line-clamp-1">

                        {item.title}

                      </p>

                      <p className="text-xs text-muted-foreground">

                        Qty: {item.quantity}

                      </p>

                      <p className="text-sm font-semibold text-primary">

                        ₹{item.price * item.quantity}

                      </p>

                    </div>

                  </div>

                ))}

              </div>



              {/* Price Summary */}

              <div className="space-y-3 border-t border-border pt-4">

                <div className="flex justify-between text-muted-foreground">

                  <span>Subtotal</span>

                  <span>₹{subtotal}</span>

                </div>

                <div className="flex justify-between text-muted-foreground">

                  <span>Shipping</span>

                  <span className={shipping === 0 ? "text-green-600" : ""}>

                    {shipping === 0 ? "FREE" : `₹${shipping}`}

                  </span>

                </div>

                <div className="border-t border-border pt-3">

                  <div className="flex justify-between text-xl font-semibold text-card-foreground">

                    <span>Total</span>

                    <span className="text-primary">₹{total}</span>

                  </div>

                </div>

              </div>

            </motion.div>

          </div>

        </div>

      </div>

    </div>

  );

}