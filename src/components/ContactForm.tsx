"use client";

import * as z from "zod";

import { CheckCircle, Loader2 } from "lucide-react";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";

import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import toast from "react-hot-toast";
import { useForm } from "react-hook-form";
import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";

const inputStyles = cn(
  "bg-transparent border border-white/10 rounded-xl px-4 py-3 h-12 w-full",
  "text-white font-sans placeholder:text-gray-400",
  "focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/20 outline-none",
  "hover:border-white/20 transition-all duration-300",
  "disabled:cursor-not-allowed disabled:opacity-50"
);

const textareaStyles = cn(
  "bg-transparent border border-white/10 rounded-xl px-4 py-3 min-h-[120px] w-full resize-none",
  "text-white font-sans placeholder:text-gray-400",
  "focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/20 outline-none",
  "hover:border-white/20 transition-all duration-300",
  "disabled:cursor-not-allowed disabled:opacity-50"
);

const labelStyles = "text-sm font-medium text-gray-300 mb-2";

const ContactForm = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const formSchema = z.object({
    fullName: z.string().min(2, "Name must be at least 2 characters"),
    email: z.string().email("Invalid email address"),
    phone: z.string().min(10, "Please enter a valid phone number"),
    subject: z.string().min(5, "Subject must be at least 5 characters"),
    message: z.string().min(10, "Message must be at least 10 characters"),
    honeypot: z.string().optional(),
  });

  const form = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
      honeypot: "",
    },
  });

  const onSubmit = async (payload: any) => {
    try {
      setIsSubmitting(true);
      const response = await fetch("/api/sendEmail", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error);
      }

      await response.json();
      setSubmitted(true);
      toast.success("Thank You for Reaching Out!");
      // Reset form after 2 seconds
      setTimeout(() => {
        form.reset();
        setSubmitted(false);
      }, 2000);
    } catch (error) {
      toast.error("Internal Server Error. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="space-y-5 relative z-10"
      >
        {/* Honeypot field - hidden from users, visible to bots */}
        <div className="absolute -left-[9999px] opacity-0" aria-hidden="true">
          <FormField
            control={form.control}
            name="honeypot"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Website</FormLabel>
                <FormControl>
                  <Input
                    placeholder="Your website"
                    {...field}
                    tabIndex={-1}
                    autoComplete="off"
                  />
                </FormControl>
              </FormItem>
            )}
          />
        </div>

        {/* Two-column row for Name and Email */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <FormField
            control={form.control}
            name="fullName"
            render={({ field }) => (
              <FormItem>
                <FormLabel className={labelStyles}>
                  Full Name <span className="text-red-400 ml-0.5">*</span>
                </FormLabel>
                <FormControl>
                  <Input
                    placeholder="John Doe"
                    {...field}
                    className={inputStyles}
                    disabled={isSubmitting}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel className={labelStyles}>
                  Email Address <span className="text-red-400 ml-0.5">*</span>
                </FormLabel>
                <FormControl>
                  <Input
                    placeholder="john@example.com"
                    type="email"
                    {...field}
                    className={inputStyles}
                    disabled={isSubmitting}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        {/* Two-column row for Phone and Subject */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <FormField
            control={form.control}
            name="phone"
            render={({ field }) => (
              <FormItem>
                <FormLabel className={labelStyles}>
                  Phone Number <span className="text-red-400 ml-0.5">*</span>
                </FormLabel>
                <FormControl>
                  <Input
                    placeholder="+1 (555) 000-0000"
                    {...field}
                    className={inputStyles}
                    disabled={isSubmitting}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="subject"
            render={({ field }) => (
              <FormItem>
                <FormLabel className={labelStyles}>
                  Subject <span className="text-red-400 ml-0.5">*</span>
                </FormLabel>
                <FormControl>
                  <Input
                    placeholder="Project Discussion"
                    {...field}
                    className={inputStyles}
                    disabled={isSubmitting}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="message"
          render={({ field }) => (
            <FormItem>
              <FormLabel className={labelStyles}>
                Tell me more about your project{" "}
                <span className="text-red-400 ml-0.5">*</span>
              </FormLabel>
              <FormControl>
                <Textarea
                  placeholder="Type your message here."
                  {...field}
                  className={textareaStyles}
                  disabled={isSubmitting}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <button
          type="submit"
          disabled={isSubmitting}
          className={cn(
            "w-full h-14 rounded-xl font-semibold text-lg transition-all duration-300",
            "flex items-center justify-center gap-2",
            "shadow-lg cursor-pointer",
            isSubmitting || submitted
              ? "bg-gradient-to-r from-cyan-700 to-violet-600 shadow-cyan-500/20 text-white"
              : "bg-gradient-to-r from-cyan-700 to-violet-600 hover:shadow-violet-500/30 text-white shadow-cyan-500/20"
          )}
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin" />
              Sending...
            </>
          ) : submitted ? (
            <>
              <CheckCircle className="h-5 w-5" />
              Sent Successfully
            </>
          ) : (
            "Submit"
          )}
        </button>
      </form>
    </Form>
  );
};

export default ContactForm;
