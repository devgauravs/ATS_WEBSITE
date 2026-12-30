"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Button, Card, Input, Textarea } from "@/components/ui";
import {
  contactSchema,
  type ContactFormValues,
} from "@/schemas/contact.schema";
import { useAppDispatch } from "@/store/hooks";
import { showToast } from "@/store/slices/uiSlice";

export function ContactForm() {
  const dispatch = useAppDispatch();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    },
  });

  const onSubmit = async () => {
    // Ready to connect to a real backend endpoint via src/services/api.ts
    dispatch(
      showToast({
        message: "Thank you! Your message has been validated and prepared.",
        type: "success",
      })
    );
    reset();
  };

  return (
    <Card padding="lg" className="sm:p-9">
      <h2 className="text-[24px] sm:text-[26px] font-extrabold text-navy mb-1.5">
        Send Us a Message
      </h2>
      <p className="text-[14.5px] text-muted mb-6">
        Fill out the form below and we’ll get right back to you.
      </p>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            id="contact-name"
            label="Full Name *"
            placeholder="Enter your full name"
            error={errors.fullName?.message}
            {...register("fullName")}
          />
          <Input
            id="contact-email"
            type="email"
            label="Email Address *"
            placeholder="you@company.com"
            error={errors.email?.message}
            {...register("email")}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            id="contact-phone"
            type="tel"
            label="Phone Number"
            placeholder="+91 XXXXX XXXXX"
            error={errors.phone?.message}
            {...register("phone")}
          />
          <Input
            id="contact-subject"
            label="Subject *"
            placeholder="Project inquiry"
            error={errors.subject?.message}
            {...register("subject")}
          />
        </div>

        <Textarea
          id="contact-message"
          label="Message *"
          rows={5}
          placeholder="Tell us about your project, timeline, and goals..."
          error={errors.message?.message}
          {...register("message")}
        />

        <Button
          type="submit"
          disabled={isSubmitting}
          showArrow
          className="w-full"
        >
          {isSubmitting ? "Sending..." : "Send Message"}
        </Button>
      </form>
    </Card>
  );
}
