"use client";

import React, { useId, useRef, useState } from "react";
import Link from "next/link";
import axios from "axios";
import { toast } from "sonner";
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Loader2,
  Send,
} from "lucide-react";
import { BASEURL } from "@/utils/constant";
import { ICategory, IProduct } from "@/types/product.interface";

interface DistributorApplicationFormProps {
  categories: ICategory[];
  products: IProduct[];
}

type FormValues = {
  company: string;
  contactName: string;
  workEmail: string;
  phone: string;
  country: string;
  channel: string;
  selectedCategories: string[];
  selectedProductIds: string[];
  estimatedQuantity: string;
  deliveryNeed: string;
  consent: boolean;
  website: string; // honeypot
};

type FormErrors = Partial<
  Record<
    | "company"
    | "contactName"
    | "workEmail"
    | "country"
    | "channel"
    | "selectedCategories"
    | "estimatedQuantity"
    | "deliveryNeed"
    | "consent",
    string
  >
>;

const SALES_CHANNELS = [
  { value: "Retail Store", label: "Retail & Electronics Store" },
  { value: "Online / E-Commerce", label: "Online / E-Commerce Retailer" },
  {
    value: "Regional Importer / Wholesaler",
    label: "Regional Importer / Wholesaler",
  },
  {
    value: "Chain / Department Store",
    label: "Chain / Department Store",
  },
  { value: "Corporate / Gift Channel", label: "Corporate / Gift Channel" },
];

const QUANTITY_BUCKETS = [
  "Sample / Trial Inquiry",
  "Small Batch (Pending SKU MOQ)",
  "100 - 500 units",
  "500 - 2,000 units",
  "2,000+ units",
];

const FALLBACK_CATEGORIES = [
  "Optical Zoom Camera",
  "Digital Zoom Camera",
  "V-Log Camera",
  "Video Camera",
  "Waterproof Camera",
  "Instant Print Camera",
  "Kids Camera",
];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function DistributorApplicationForm({
  categories,
  products,
}: DistributorApplicationFormProps) {
  const headingId = useId();
  const formRef = useRef<HTMLFormElement>(null);

  const categoryOptions =
    categories.length > 0
      ? categories.map((cat) => cat.name.trim()).filter(Boolean)
      : FALLBACK_CATEGORIES;

  const [values, setValues] = useState<FormValues>({
    company: "",
    contactName: "",
    workEmail: "",
    phone: "",
    country: "",
    channel: "",
    selectedCategories: [],
    selectedProductIds: [],
    estimatedQuantity: "",
    deliveryNeed: "",
    consent: false,
    website: "",
  });

  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [errors, setErrors] = useState<FormErrors>({});
  const [liveAnnouncement, setLiveAnnouncement] = useState("");
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedSummary, setSubmittedSummary] = useState<{
    company: string;
    workEmail: string;
    country: string;
  } | null>(null);

  const validateField = (
    field: keyof FormErrors,
    nextValues: FormValues
  ): string | undefined => {
    switch (field) {
      case "company":
        return nextValues.company.trim().length < 2
          ? "Please enter your company or business name."
          : undefined;
      case "contactName":
        return nextValues.contactName.trim().length < 2
          ? "Please enter the primary contact person's full name."
          : undefined;
      case "workEmail":
        if (!nextValues.workEmail.trim()) {
          return "Please enter a work email address.";
        }
        return EMAIL_PATTERN.test(nextValues.workEmail.trim())
          ? undefined
          : "Enter an email address in the format name@company.com.";
      case "country":
        return nextValues.country.trim().length < 2
          ? "Please enter your target country or market."
          : undefined;
      case "channel":
        return !nextValues.channel
          ? "Please select your primary sales channel."
          : undefined;
      case "selectedCategories":
        return nextValues.selectedCategories.length === 0 &&
          nextValues.selectedProductIds.length === 0
          ? "Please select at least one camera category or model of interest."
          : undefined;
      case "estimatedQuantity":
        return !nextValues.estimatedQuantity
          ? "Please select an estimated initial order quantity."
          : undefined;
      case "deliveryNeed":
        return nextValues.deliveryNeed.trim().length < 10
          ? "Please share your target delivery timeline, destination, or market notes (at least 10 characters)."
          : undefined;
      case "consent":
        return !nextValues.consent
          ? "Please confirm consent so our commercial team can respond to your application."
          : undefined;
      default:
        return undefined;
    }
  };

  const validateAll = (nextValues: FormValues): FormErrors => {
    const fields: (keyof FormErrors)[] = [
      "company",
      "contactName",
      "workEmail",
      "country",
      "channel",
      "selectedCategories",
      "estimatedQuantity",
      "deliveryNeed",
      "consent",
    ];
    const nextErrors: FormErrors = {};
    for (const field of fields) {
      const msg = validateField(field, nextValues);
      if (msg) nextErrors[field] = msg;
    }
    return nextErrors;
  };

  const handleTextChange = (
    field:
      | "company"
      | "contactName"
      | "workEmail"
      | "phone"
      | "country"
      | "estimatedQuantity"
      | "deliveryNeed",
    value: string
  ) => {
    const nextValues = { ...values, [field]: value };
    setValues(nextValues);
    setSubmitError(null);

    if (field !== "phone" && errors[field]) {
      const msg = validateField(field, nextValues);
      setErrors((prev) => {
        const updated = { ...prev };
        if (msg) updated[field] = msg;
        else delete updated[field];
        return updated;
      });
      if (!msg) setLiveAnnouncement("");
    }
  };

  const handleBlur = (field: keyof FormErrors) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const msg = validateField(field, values);
    setErrors((prev) => {
      const updated = { ...prev };
      if (msg) updated[field] = msg;
      else delete updated[field];
      return updated;
    });
    if (msg) {
      setLiveAnnouncement(msg);
    }
  };

  const handleChannelChange = (channelValue: string) => {
    const nextValues = { ...values, channel: channelValue };
    setValues(nextValues);
    setTouched((prev) => ({ ...prev, channel: true }));
    setSubmitError(null);
    setErrors((prev) => {
      const updated = { ...prev };
      delete updated.channel;
      return updated;
    });
  };

  const handleCategoryToggle = (categoryName: string) => {
    const exists = values.selectedCategories.includes(categoryName);
    const nextCategories = exists
      ? values.selectedCategories.filter((item) => item !== categoryName)
      : [...values.selectedCategories, categoryName];
    const nextValues = { ...values, selectedCategories: nextCategories };
    setValues(nextValues);
    setTouched((prev) => ({ ...prev, selectedCategories: true }));
    setSubmitError(null);

    const msg = validateField("selectedCategories", nextValues);
    setErrors((prev) => {
      const updated = { ...prev };
      if (msg) updated.selectedCategories = msg;
      else delete updated.selectedCategories;
      return updated;
    });
  };

  const handleProductToggle = (productId: string) => {
    const exists = values.selectedProductIds.includes(productId);
    const nextProductIds = exists
      ? values.selectedProductIds.filter((id) => id !== productId)
      : [...values.selectedProductIds, productId];
    const nextValues = { ...values, selectedProductIds: nextProductIds };
    setValues(nextValues);
    setTouched((prev) => ({ ...prev, selectedCategories: true }));
    setSubmitError(null);

    const msg = validateField("selectedCategories", nextValues);
    setErrors((prev) => {
      const updated = { ...prev };
      if (msg) updated.selectedCategories = msg;
      else delete updated.selectedCategories;
      return updated;
    });
  };

  const handleConsentChange = (checked: boolean) => {
    const nextValues = { ...values, consent: checked };
    setValues(nextValues);
    setTouched((prev) => ({ ...prev, consent: true }));
    setSubmitError(null);

    const msg = validateField("consent", nextValues);
    setErrors((prev) => {
      const updated = { ...prev };
      if (msg) updated.consent = msg;
      else delete updated.consent;
      return updated;
    });
  };

  const focusFirstInvalid = (nextErrors: FormErrors) => {
    const order: (keyof FormErrors)[] = [
      "company",
      "contactName",
      "workEmail",
      "country",
      "channel",
      "selectedCategories",
      "estimatedQuantity",
      "deliveryNeed",
      "consent",
    ];
    const idMap: Record<keyof FormErrors, string> = {
      company: "dist-company",
      contactName: "dist-contact-name",
      workEmail: "dist-work-email",
      country: "dist-country",
      channel: "dist-channel-0",
      selectedCategories: "dist-cat-0",
      estimatedQuantity: "dist-quantity",
      deliveryNeed: "dist-delivery-need",
      consent: "dist-consent",
    };

    for (const key of order) {
      if (nextErrors[key]) {
        const el = document.getElementById(idMap[key]);
        el?.focus();
        break;
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;

    // Honeypot check: silently ignore automated bot submissions
    if (values.website.trim() !== "") {
      setSubmittedSummary({
        company: values.company.trim() || "Partner",
        workEmail: values.workEmail.trim(),
        country: values.country.trim(),
      });
      return;
    }

    const nextErrors = validateAll(values);
    setTouched({
      company: true,
      contactName: true,
      workEmail: true,
      country: true,
      channel: true,
      selectedCategories: true,
      estimatedQuantity: true,
      deliveryNeed: true,
      consent: true,
    });
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      const count = Object.keys(nextErrors).length;
      setLiveAnnouncement(
        `Please fix ${count} required ${count === 1 ? "field" : "fields"} before submitting your distributor application.`
      );
      focusFirstInvalid(nextErrors);
      return;
    }

    try {
      setIsSubmitting(true);
      setSubmitError(null);

      const selectedModelNames = products
        .filter((p) => values.selectedProductIds.includes(p._id))
        .map((p) => p.name);

      const formattedMessage = [
        "[DISTRIBUTOR APPLICATION]",
        `Company: ${values.company.trim()}`,
        `Contact: ${values.contactName.trim()}`,
        `Work Email: ${values.workEmail.trim()}`,
        `Phone / WhatsApp: ${values.phone.trim() || "Not provided"}`,
        `Country / Target Market: ${values.country.trim()}`,
        `Primary Sales Channel: ${values.channel}`,
        `Product Categories: ${
          values.selectedCategories.length > 0
            ? values.selectedCategories.join(", ")
            : "None selected"
        }`,
        `Specific Models: ${
          selectedModelNames.length > 0
            ? selectedModelNames.join(", ")
            : "None selected"
        }`,
        `Estimated Initial Quantity: ${values.estimatedQuantity}`,
        `Delivery Need & Notes: ${values.deliveryNeed.trim()}`,
        `Consent Confirmed: Yes`,
      ].join("\n");

      const payload = {
        name: `${values.contactName.trim()} (${values.company.trim()})`,
        email: values.workEmail.trim(),
        phone: values.phone.trim() || "Not provided",
        message: formattedMessage,
        inquiryType:
          values.selectedProductIds.length > 0 ? "PRODUCT" : "GENERAL",
        products: values.selectedProductIds,
      };

      const response = await axios.post(
        `${BASEURL || "https://api.amkov.com/api/v1"}/contact/create`,
        payload
      );

      if (response.data) {
        toast.success("Distributor application submitted", {
          description:
            "Thank you. Our commercial team will review your market inquiry and follow up directly.",
        });
        setSubmittedSummary({
          company: values.company.trim(),
          workEmail: values.workEmail.trim(),
          country: values.country.trim(),
        });
        setLiveAnnouncement(
          "Your distributor application has been received. Our sales team will follow up via email."
        );
      }
    } catch (error) {
      console.error("Distributor application submission error:", error);
      const errMsg =
        "We could not submit your application right now. Please try again or email services@amkov.com directly.";
      setSubmitError(errMsg);
      setLiveAnnouncement(errMsg);
      toast.error("Application submission failed", {
        description: "Please retry or contact services@amkov.com.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResetAfterSuccess = () => {
    setSubmittedSummary(null);
    setValues({
      company: "",
      contactName: "",
      workEmail: "",
      phone: "",
      country: "",
      channel: "",
      selectedCategories: [],
      selectedProductIds: [],
      estimatedQuantity: "",
      deliveryNeed: "",
      consent: false,
      website: "",
    });
    setTouched({});
    setErrors({});
    setSubmitError(null);
    setLiveAnnouncement("");
  };

  if (submittedSummary) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="bg-white rounded-3xl border border-emerald-200 shadow-[0_8px_30px_rgba(2,48,71,0.06)] p-8 md:p-12 space-y-6"
      >
        <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
          <CheckCircle2 size={30} />
        </div>
        <div className="space-y-2">
          <span className="inline-block text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full">
            Application Received
          </span>
          <h3 className="text-2xl md:text-3xl font-extrabold text-[#023047]">
            Thank you for applying to distribute AMKOV.
          </h3>
          <p className="text-gray-600 text-base leading-relaxed max-w-2xl">
            We have recorded the commercial inquiry for{" "}
            <strong className="text-[#023047]">
              {submittedSummary.company}
            </strong>{" "}
            ({submittedSummary.country}). Our B2B sales team will review your
            channel profile and product interests and contact{" "}
            <strong className="text-[#023047]">
              {submittedSummary.workEmail}
            </strong>{" "}
            with verified SKU availability, MOQ, sample options, and quotation
            details.
          </p>
        </div>

        <div className="bg-[#F8FAFC] border border-gray-200 rounded-2xl p-5 text-sm text-gray-600 space-y-1.5">
          <p className="font-bold text-[#023047]">What happens next?</p>
          <p>
            1. Qualification review of your target market and sales channel.
          </p>
          <p>
            2. Direct follow-up with confirmed SKU specifications, pricing, and
            sample/trial-order terms.
          </p>
          <p>
            Need to share extra documents? Email{" "}
            <a
              href="mailto:services@amkov.com"
              className="text-[#3A9AFF] font-semibold hover:underline"
            >
              services@amkov.com
            </a>{" "}
            or call{" "}
            <a
              href="tel:+8618926413822"
              className="text-[#3A9AFF] font-semibold hover:underline"
            >
              +86 18926413822
            </a>
            .
          </p>
        </div>

        <div className="flex flex-wrap gap-4 pt-2">
          <Link
            href="/products"
            className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-xl bg-[#023047] hover:bg-[#3A9AFF] text-white font-bold text-sm transition-colors"
          >
            Browse Full Camera Range <ArrowRight size={16} />
          </Link>
          <button
            type="button"
            onClick={handleResetAfterSuccess}
            className="inline-flex items-center justify-center min-h-[48px] px-6 py-3 rounded-xl border border-gray-300 bg-white hover:bg-gray-50 text-[#023047] font-bold text-sm transition-colors cursor-pointer"
          >
            Submit Another Application
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      noValidate
      onSubmit={handleSubmit}
      aria-labelledby={headingId}
      className="bg-white rounded-3xl border border-gray-200/80 shadow-[0_8px_30px_rgba(2,48,71,0.05)] p-6 sm:p-8 md:p-12 space-y-8"
    >
      <div className="space-y-2 border-b border-gray-100 pb-6">
        <span className="inline-block text-xs font-bold uppercase tracking-wider text-[#3A9AFF]">
          Distributor Application
        </span>
        <h2
          id={headingId}
          className="text-2xl md:text-3xl font-extrabold text-[#023047]"
        >
          Apply to distribute AMKOV in your market
        </h2>
        <p className="text-gray-600 text-sm md:text-base">
          Fields marked with <span className="text-red-600 font-bold">*</span>{" "}
          are required so our commercial team can prepare accurate SKU and
          wholesale terms.
        </p>
      </div>

      {/* Single polite live region for dynamic screen reader announcements */}
      <div aria-live="polite" className="sr-only">
        {liveAnnouncement}
      </div>

      {/* Honeypot field for spam filtering */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="dist-website">Leave this field empty</label>
        <input
          id="dist-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={(e) =>
            setValues((prev) => ({ ...prev, website: e.target.value }))
          }
        />
      </div>

      {submitError && (
        <div
          role="alert"
          className="flex items-start gap-3 p-4 rounded-2xl bg-red-50 border border-red-200 text-red-800 text-sm"
        >
          <AlertCircle className="shrink-0 mt-0.5 text-red-600" size={18} />
          <p>{submitError}</p>
        </div>
      )}

      {/* Company & Contact Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="dist-company"
            className="text-sm font-bold text-[#023047]"
          >
            Company Name <span aria-hidden="true" className="text-red-600">*</span>
          </label>
          <input
            id="dist-company"
            name="company"
            type="text"
            required
            autoComplete="organization"
            placeholder="e.g. Horizon Imaging Imports Ltd."
            value={values.company}
            onChange={(e) => handleTextChange("company", e.target.value)}
            onBlur={() => handleBlur("company")}
            aria-invalid={
              touched.company && Boolean(errors.company) ? "true" : "false"
            }
            aria-describedby={
              touched.company && errors.company
                ? "dist-company-error"
                : undefined
            }
            className={`w-full min-h-[48px] px-4 py-3 text-base rounded-xl border bg-[#F8FAFC] focus:bg-white focus-visible:outline-2 focus-visible:outline-[#3A9AFF] focus-visible:outline-offset-2 transition-colors ${
              touched.company && errors.company
                ? "border-red-600 bg-red-50/40"
                : "border-gray-300 focus:border-[#3A9AFF]"
            }`}
          />
          {touched.company && errors.company && (
            <p
              id="dist-company-error"
              className="flex items-center gap-1.5 text-xs font-medium text-red-700 mt-0.5"
            >
              <AlertCircle size={14} aria-hidden="true" />
              <span>{errors.company}</span>
            </p>
          )}
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="dist-contact-name"
            className="text-sm font-bold text-[#023047]"
          >
            Contact Name <span aria-hidden="true" className="text-red-600">*</span>
          </label>
          <input
            id="dist-contact-name"
            name="contactName"
            type="text"
            required
            autoComplete="name"
            placeholder="e.g. Alex Chen"
            value={values.contactName}
            onChange={(e) => handleTextChange("contactName", e.target.value)}
            onBlur={() => handleBlur("contactName")}
            aria-invalid={
              touched.contactName && Boolean(errors.contactName)
                ? "true"
                : "false"
            }
            aria-describedby={
              touched.contactName && errors.contactName
                ? "dist-contact-name-error"
                : undefined
            }
            className={`w-full min-h-[48px] px-4 py-3 text-base rounded-xl border bg-[#F8FAFC] focus:bg-white focus-visible:outline-2 focus-visible:outline-[#3A9AFF] focus-visible:outline-offset-2 transition-colors ${
              touched.contactName && errors.contactName
                ? "border-red-600 bg-red-50/40"
                : "border-gray-300 focus:border-[#3A9AFF]"
            }`}
          />
          {touched.contactName && errors.contactName && (
            <p
              id="dist-contact-name-error"
              className="flex items-center gap-1.5 text-xs font-medium text-red-700 mt-0.5"
            >
              <AlertCircle size={14} aria-hidden="true" />
              <span>{errors.contactName}</span>
            </p>
          )}
        </div>
      </div>

      {/* Work Email, Phone & Country */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="dist-work-email"
            className="text-sm font-bold text-[#023047]"
          >
            Work Email <span aria-hidden="true" className="text-red-600">*</span>
          </label>
          <span id="dist-email-hint" className="text-xs text-gray-500">
            Format: name@company.com
          </span>
          <input
            id="dist-work-email"
            name="workEmail"
            type="email"
            required
            autoComplete="email"
            autoCorrect="off"
            autoCapitalize="none"
            spellCheck={false}
            placeholder="purchasing@company.com"
            value={values.workEmail}
            onChange={(e) => handleTextChange("workEmail", e.target.value)}
            onBlur={() => handleBlur("workEmail")}
            aria-invalid={
              touched.workEmail && Boolean(errors.workEmail) ? "true" : "false"
            }
            aria-describedby={
              touched.workEmail && errors.workEmail
                ? "dist-email-hint dist-work-email-error"
                : "dist-email-hint"
            }
            className={`w-full min-h-[48px] px-4 py-3 text-base rounded-xl border bg-[#F8FAFC] focus:bg-white focus-visible:outline-2 focus-visible:outline-[#3A9AFF] focus-visible:outline-offset-2 transition-colors ${
              touched.workEmail && errors.workEmail
                ? "border-red-600 bg-red-50/40"
                : "border-gray-300 focus:border-[#3A9AFF]"
            }`}
          />
          {touched.workEmail && errors.workEmail && (
            <p
              id="dist-work-email-error"
              className="flex items-center gap-1.5 text-xs font-medium text-red-700 mt-0.5"
            >
              <AlertCircle size={14} aria-hidden="true" />
              <span>{errors.workEmail}</span>
            </p>
          )}
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="dist-phone"
            className="text-sm font-bold text-[#023047]"
          >
            Phone / WhatsApp
          </label>
          <span id="dist-phone-hint" className="text-xs text-gray-500">
            Optional direct business contact
          </span>
          <input
            id="dist-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="+1 555 000 0000"
            value={values.phone}
            onChange={(e) => handleTextChange("phone", e.target.value)}
            aria-describedby="dist-phone-hint"
            className="w-full min-h-[48px] px-4 py-3 text-base rounded-xl border border-gray-300 bg-[#F8FAFC] focus:bg-white focus:border-[#3A9AFF] focus-visible:outline-2 focus-visible:outline-[#3A9AFF] focus-visible:outline-offset-2 transition-colors"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="dist-country"
            className="text-sm font-bold text-[#023047]"
          >
            Country / Target Market{" "}
            <span aria-hidden="true" className="text-red-600">*</span>
          </label>
          <span id="dist-country-hint" className="text-xs text-gray-500">
            Primary region where you sell
          </span>
          <input
            id="dist-country"
            name="country"
            type="text"
            required
            autoComplete="country-name"
            placeholder="e.g. Germany, United States, Japan"
            value={values.country}
            onChange={(e) => handleTextChange("country", e.target.value)}
            onBlur={() => handleBlur("country")}
            aria-invalid={
              touched.country && Boolean(errors.country) ? "true" : "false"
            }
            aria-describedby={
              touched.country && errors.country
                ? "dist-country-hint dist-country-error"
                : "dist-country-hint"
            }
            className={`w-full min-h-[48px] px-4 py-3 text-base rounded-xl border bg-[#F8FAFC] focus:bg-white focus-visible:outline-2 focus-visible:outline-[#3A9AFF] focus-visible:outline-offset-2 transition-colors ${
              touched.country && errors.country
                ? "border-red-600 bg-red-50/40"
                : "border-gray-300 focus:border-[#3A9AFF]"
            }`}
          />
          {touched.country && errors.country && (
            <p
              id="dist-country-error"
              className="flex items-center gap-1.5 text-xs font-medium text-red-700 mt-0.5"
            >
              <AlertCircle size={14} aria-hidden="true" />
              <span>{errors.country}</span>
            </p>
          )}
        </div>
      </div>

      {/* Primary Sales Channel (2-5 visible radio options per Modern Web Guidance) */}
      <fieldset
        className="space-y-3"
        aria-invalid={
          touched.channel && Boolean(errors.channel) ? "true" : "false"
        }
        aria-describedby={
          touched.channel && errors.channel ? "dist-channel-error" : undefined
        }
      >
        <legend className="text-sm font-bold text-[#023047]">
          Primary Sales Channel{" "}
          <span aria-hidden="true" className="text-red-600">*</span>
        </legend>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {SALES_CHANNELS.map((option, idx) => {
            const inputId = `dist-channel-${idx}`;
            const selected = values.channel === option.value;
            return (
              <div key={option.value} className="relative">
                <input
                  id={inputId}
                  name="channel"
                  type="radio"
                  required
                  value={option.value}
                  checked={selected}
                  onChange={(e) => handleChannelChange(e.target.value)}
                  className="peer sr-only"
                />
                <label
                  htmlFor={inputId}
                  className={`flex items-center gap-3 min-h-[48px] px-4 py-3 rounded-xl border text-sm font-semibold cursor-pointer transition-colors peer-focus-visible:outline-2 peer-focus-visible:outline-[#3A9AFF] peer-focus-visible:outline-offset-2 ${
                    selected
                      ? "border-[#3A9AFF] bg-[#3A9AFF]/8 text-[#023047]"
                      : "border-gray-300 bg-[#F8FAFC] text-gray-700 hover:border-gray-400"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 ${
                      selected ? "border-[#3A9AFF]" : "border-gray-400"
                    }`}
                  >
                    {selected && (
                      <span className="w-2 h-2 rounded-full bg-[#3A9AFF]" />
                    )}
                  </span>
                  <span>{option.label}</span>
                </label>
              </div>
            );
          })}
        </div>
        {touched.channel && errors.channel && (
          <p
            id="dist-channel-error"
            className="flex items-center gap-1.5 text-xs font-medium text-red-700"
          >
            <AlertCircle size={14} aria-hidden="true" />
            <span>{errors.channel}</span>
          </p>
        )}
      </fieldset>

      {/* Product Category Selection */}
      <fieldset
        className="space-y-3"
        aria-invalid={
          touched.selectedCategories && Boolean(errors.selectedCategories)
            ? "true"
            : "false"
        }
        aria-describedby={
          touched.selectedCategories && errors.selectedCategories
            ? "dist-products-error"
            : undefined
        }
      >
        <legend className="text-sm font-bold text-[#023047]">
          Interested Camera Categories{" "}
          <span aria-hidden="true" className="text-red-600">*</span>
        </legend>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {categoryOptions.map((catName, idx) => {
            const inputId = `dist-cat-${idx}`;
            const checked = values.selectedCategories.includes(catName);
            return (
              <div key={catName}>
                <input
                  id={inputId}
                  name="selectedCategories"
                  type="checkbox"
                  value={catName}
                  checked={checked}
                  onChange={() => handleCategoryToggle(catName)}
                  className="peer sr-only"
                />
                <label
                  htmlFor={inputId}
                  className={`flex items-center gap-3 min-h-[48px] px-4 py-3 rounded-xl border text-sm font-semibold cursor-pointer transition-colors peer-focus-visible:outline-2 peer-focus-visible:outline-[#3A9AFF] peer-focus-visible:outline-offset-2 ${
                    checked
                      ? "border-[#3A9AFF] bg-[#3A9AFF]/8 text-[#023047]"
                      : "border-gray-300 bg-[#F8FAFC] text-gray-700 hover:border-gray-400"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 text-xs ${
                      checked
                        ? "bg-[#3A9AFF] border-[#3A9AFF] text-white"
                        : "bg-white border-gray-400"
                    }`}
                  >
                    {checked ? "✓" : ""}
                  </span>
                  <span>{catName}</span>
                </label>
              </div>
            );
          })}
        </div>

        {/* Optional Specific Models (if loaded from API) */}
        {products.length > 0 && (
          <details className="pt-2 group">
            <summary className="text-xs font-bold text-[#3A9AFF] hover:text-[#023047] cursor-pointer select-none inline-flex items-center gap-1.5 py-2">
              Optional: Select specific camera models ({values.selectedProductIds.length} selected)
            </summary>
            <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-60 overflow-y-auto p-3 rounded-2xl border border-gray-200 bg-[#F8FAFC]">
              {products.map((product) => {
                const checked = values.selectedProductIds.includes(product._id);
                const modelId = `dist-model-${product._id}`;
                return (
                  <label
                    key={product._id}
                    htmlFor={modelId}
                    className="flex items-start gap-2.5 p-2.5 rounded-lg bg-white border border-gray-200 hover:border-[#3A9AFF] cursor-pointer text-xs text-gray-700"
                  >
                    <input
                      id={modelId}
                      type="checkbox"
                      checked={checked}
                      onChange={() => handleProductToggle(product._id)}
                      className="mt-0.5 accent-[#3A9AFF] w-4 h-4 shrink-0"
                    />
                    <span className="font-medium leading-snug line-clamp-2">
                      {product.name}
                    </span>
                  </label>
                );
              })}
            </div>
          </details>
        )}

        {touched.selectedCategories && errors.selectedCategories && (
          <p
            id="dist-products-error"
            className="flex items-center gap-1.5 text-xs font-medium text-red-700"
          >
            <AlertCircle size={14} aria-hidden="true" />
            <span>{errors.selectedCategories}</span>
          </p>
        )}
      </fieldset>

      {/* Estimated Initial Quantity & Delivery Need */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="dist-quantity"
            className="text-sm font-bold text-[#023047]"
          >
            Estimated Initial Quantity{" "}
            <span aria-hidden="true" className="text-red-600">*</span>
          </label>
          <span id="dist-qty-hint" className="text-xs text-gray-500">
            SKU-specific MOQs are confirmed during sales review
          </span>
          <select
            id="dist-quantity"
            name="estimatedQuantity"
            required
            value={values.estimatedQuantity}
            onChange={(e) =>
              handleTextChange("estimatedQuantity", e.target.value)
            }
            onBlur={() => handleBlur("estimatedQuantity")}
            aria-invalid={
              touched.estimatedQuantity && Boolean(errors.estimatedQuantity)
                ? "true"
                : "false"
            }
            aria-describedby={
              touched.estimatedQuantity && errors.estimatedQuantity
                ? "dist-qty-hint dist-quantity-error"
                : "dist-qty-hint"
            }
            className={`w-full min-h-[48px] px-4 py-3 text-base rounded-xl border bg-[#F8FAFC] focus:bg-white focus-visible:outline-2 focus-visible:outline-[#3A9AFF] focus-visible:outline-offset-2 transition-colors ${
              touched.estimatedQuantity && errors.estimatedQuantity
                ? "border-red-600 bg-red-50/40"
                : "border-gray-300 focus:border-[#3A9AFF]"
            }`}
          >
            <option value="">Select estimated order volume</option>
            {QUANTITY_BUCKETS.map((bucket) => (
              <option key={bucket} value={bucket}>
                {bucket}
              </option>
            ))}
          </select>
          {touched.estimatedQuantity && errors.estimatedQuantity && (
            <p
              id="dist-quantity-error"
              className="flex items-center gap-1.5 text-xs font-medium text-red-700 mt-0.5"
            >
              <AlertCircle size={14} aria-hidden="true" />
              <span>{errors.estimatedQuantity}</span>
            </p>
          )}
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="dist-delivery-need"
            className="text-sm font-bold text-[#023047]"
          >
            Delivery Need & Market Notes{" "}
            <span aria-hidden="true" className="text-red-600">*</span>
          </label>
          <span id="dist-delivery-hint" className="text-xs text-gray-500">
            Destination port/city, target timeframe, or compliance/packaging needs
          </span>
          <textarea
            id="dist-delivery-need"
            name="deliveryNeed"
            required
            rows={4}
            placeholder="Share your target delivery window, destination country/city, existing retail channels, or sample evaluation request..."
            value={values.deliveryNeed}
            onChange={(e) => handleTextChange("deliveryNeed", e.target.value)}
            onBlur={() => handleBlur("deliveryNeed")}
            aria-invalid={
              touched.deliveryNeed && Boolean(errors.deliveryNeed)
                ? "true"
                : "false"
            }
            aria-describedby={
              touched.deliveryNeed && errors.deliveryNeed
                ? "dist-delivery-hint dist-delivery-error"
                : "dist-delivery-hint"
            }
            className={`w-full px-4 py-3 text-base rounded-xl border bg-[#F8FAFC] focus:bg-white focus-visible:outline-2 focus-visible:outline-[#3A9AFF] focus-visible:outline-offset-2 transition-colors ${
              touched.deliveryNeed && errors.deliveryNeed
                ? "border-red-600 bg-red-50/40"
                : "border-gray-300 focus:border-[#3A9AFF]"
            }`}
          />
          {touched.deliveryNeed && errors.deliveryNeed && (
            <p
              id="dist-delivery-error"
              className="flex items-center gap-1.5 text-xs font-medium text-red-700 mt-0.5"
            >
              <AlertCircle size={14} aria-hidden="true" />
              <span>{errors.deliveryNeed}</span>
            </p>
          )}
        </div>
      </div>

      {/* Consent Checkbox */}
      <div className="space-y-1.5 pt-2">
        <div className="flex items-start gap-3">
          <input
            id="dist-consent"
            name="consent"
            type="checkbox"
            required
            checked={values.consent}
            onChange={(e) => handleConsentChange(e.target.checked)}
            aria-invalid={
              touched.consent && Boolean(errors.consent) ? "true" : "false"
            }
            aria-describedby={
              touched.consent && errors.consent
                ? "dist-consent-error"
                : undefined
            }
            className="mt-1 w-5 h-5 accent-[#3A9AFF] rounded border-gray-400 shrink-0 cursor-pointer"
          />
          <label
            htmlFor="dist-consent"
            className="text-sm text-gray-700 leading-relaxed cursor-pointer"
          >
            I agree for AMKOV (Shenzhen Amkovery Technology Co., Ltd) to review
            this distribution inquiry and contact me regarding wholesale product
            availability and commercial terms in accordance with the{" "}
            <Link
              href="/privacy-policy"
              className="text-[#3A9AFF] font-semibold hover:underline"
            >
              Privacy Policy
            </Link>
            . <span aria-hidden="true" className="text-red-600 font-bold">*</span>
          </label>
        </div>
        {touched.consent && errors.consent && (
          <p
            id="dist-consent-error"
            className="flex items-center gap-1.5 text-xs font-medium text-red-700 pl-8"
          >
            <AlertCircle size={14} aria-hidden="true" />
            <span>{errors.consent}</span>
          </p>
        )}
      </div>

      {/* Submit Row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2 border-t border-gray-100">
        <p className="text-xs text-gray-500">
          Looking for custom branding, tooling, or firmware instead?{" "}
          <Link
            href="/oem-camera-manufacturer"
            className="text-[#3A9AFF] font-semibold hover:underline"
          >
            Explore OEM / ODM manufacturing
          </Link>
          .
        </p>
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex items-center justify-center gap-2 min-h-[52px] px-8 py-3.5 rounded-xl bg-[#023047] hover:bg-[#3A9AFF] disabled:opacity-60 disabled:cursor-not-allowed text-white font-bold text-base transition-colors shadow-md hover:shadow-lg cursor-pointer shrink-0"
        >
          {isSubmitting ? (
            <>
              <Loader2 size={18} className="animate-spin" />
              <span>Submitting Application...</span>
            </>
          ) : (
            <>
              <Send size={18} />
              <span>Submit Distributor Application</span>
            </>
          )}
        </button>
      </div>
    </form>
  );
}
