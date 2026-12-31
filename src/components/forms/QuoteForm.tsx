"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, useWatch } from "react-hook-form";
import { Button, Card, FormError, Input, Textarea } from "@/components/ui";
import {
  QUOTE_BUDGETS,
  QUOTE_SERVICES,
  quoteSchema,
  type QuoteFormValues,
} from "@/schemas/quote.schema";
import { useAppDispatch } from "@/store/hooks";
import { showToast } from "@/store/slices/uiSlice";
import { cn } from "@/lib/utils";

export function QuoteForm() {
  const dispatch = useAppDispatch();
  const {
    register,
    handleSubmit,
    setValue,
    control,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<QuoteFormValues>({
    resolver: zodResolver(quoteSchema),
    defaultValues: {
      services: ["Web Development"],
      budget: "$5K – $15K",
      fullName: "",
      email: "",
      company: "",
      timeline: "",
      overview: "",
    },
  });

  const selectedServices = useWatch({ control, name: "services" });
  const selectedBudget = useWatch({ control, name: "budget" });

  const toggleService = (service: string) => {
    const current = selectedServices ?? [];
    const next = current.includes(service)
      ? current.filter((item) => item !== service)
      : [...current, service];
    setValue("services", next, { shouldValidate: true });
  };

  const onSubmit = async () => {
    // Ready to connect to a real backend endpoint via src/services/api.ts
    dispatch(
      showToast({
        message: "Quote request validated! Connect an API to submit live.",
        type: "success",
      })
    );
    reset();
  };

  return (
    <Card padding="lg" className="sm:p-9">
      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-7">
        <div>
          <h2 className="text-[20px] sm:text-[22px] font-extrabold text-navy mb-3.5">
            1. Select Services Needed
          </h2>
          <div className="flex flex-wrap gap-2.5">
            {QUOTE_SERVICES.map((service) => {
              const active = (selectedServices ?? []).includes(service);
              return (
                <button
                  key={service}
                  type="button"
                  onClick={() => toggleService(service)}
                  className={cn(
                    "px-4 py-2 rounded-full text-[13px] font-semibold border transition-all cursor-pointer",
                    active
                      ? "bg-brand-gradient text-white border-transparent shadow-ats-btn"
                      : "bg-white text-muted border-border-soft hover:border-violet-deep/40 hover:text-primary"
                  )}
                >
                  {active ? `✓ ${service}` : service}
                </button>
              );
            })}
          </div>
          <FormError message={errors.services?.message} />
        </div>

        <div>
          <h2 className="text-[20px] sm:text-[22px] font-extrabold text-navy mb-3.5">
            2. Estimated Budget
          </h2>
          <div className="flex flex-wrap gap-2.5">
            {QUOTE_BUDGETS.map((budget) => {
              const active = selectedBudget === budget;
              return (
                <button
                  key={budget}
                  type="button"
                  onClick={() =>
                    setValue("budget", budget, { shouldValidate: true })
                  }
                  className={cn(
                    "px-4 py-2 rounded-full text-[13px] font-semibold border transition-all cursor-pointer",
                    active
                      ? "bg-brand-gradient text-white border-transparent shadow-ats-btn"
                      : "bg-white text-muted border-border-soft hover:border-violet-deep/40 hover:text-primary"
                  )}
                >
                  {budget}
                </button>
              );
            })}
          </div>
          <FormError message={errors.budget?.message} />
        </div>

        <div className="space-y-4">
          <h2 className="text-[20px] sm:text-[22px] font-extrabold text-navy">
            3. Your Details
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              id="quote-name"
              label="Full Name *"
              placeholder="Your name"
              error={errors.fullName?.message}
              {...register("fullName")}
            />
            <Input
              id="quote-email"
              type="email"
              label="Work Email *"
              placeholder="you@company.com"
              error={errors.email?.message}
              {...register("email")}
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              id="quote-company"
              label="Company"
              placeholder="Company name"
              error={errors.company?.message}
              {...register("company")}
            />
            <Input
              id="quote-timeline"
              label="Target Timeline"
              placeholder="1 – 3 months"
              error={errors.timeline?.message}
              {...register("timeline")}
            />
          </div>
          <Textarea
            id="quote-overview"
            label="Project Overview *"
            rows={4}
            placeholder="Briefly describe your goals, features, and references..."
            error={errors.overview?.message}
            {...register("overview")}
          />
        </div>

        <Button
          type="submit"
          disabled={isSubmitting}
          showArrow
          className="w-full"
        >
          {isSubmitting ? "Submitting..." : "Request Free Quote"}
        </Button>
      </form>
    </Card>
  );
}
