"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Mail } from "lucide-react";

export default function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    console.log("Newsletter subscription:", email);
    setIsSubmitting(false);
    setSubmitted(true);
    setEmail("");
    
    // Reset success message after 3 seconds
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="w-full"
    >
      <div className="text-center mb-8">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Stay Inspired
        </h2>
        <p className="text-muted-foreground text-lg max-w-xl mx-auto">
          Subscribe to our newsletter and get weekly insights on personal growth, wealth, and productivity delivered straight to your inbox.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="max-w-md mx-auto">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={isSubmitting || submitted}
              required
              className="pl-10 h-12 rounded-lg"
            />
          </div>
          <Button
            type="submit"
            size="lg"
            disabled={isSubmitting || submitted}
            className="h-12 px-8 bg-primary hover:bg-primary/90 text-white"
          >
            {isSubmitting ? "Subscribing..." : submitted ? "Subscribed!" : "Subscribe"}
          </Button>
        </div>
        {submitted && (
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-3 text-sm text-green-600 text-center"
          >
            Thank you for subscribing! 🎉
          </motion.p>
        )}
      </form>
    </motion.div>
  );
}
