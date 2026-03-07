"use client";

import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Container } from "@/components/Container";
import { MultiSelectButtons } from "@/components/FormMultiSelectButtons";

export const RegisterInterestForm = () => {
  const formRef = useRef<HTMLFormElement>(null);
  const [isMounted, setIsMounted] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isAccordionOpen, setIsAccordionOpen] = useState(false);
  const [formErrors, setFormErrors] = useState<{
    fullName?: string;
    email?: string;
    countryOfResidence?: string;
    nationality?: string;
    annualIncomeLevel?: string;
    sourceOfWealth?: string;
    primaryPurpose?: string;
    investmentGoals?: string;
    termsAccepted?: string;
  }>({});
  const [submittedData, setSubmittedData] = useState<{
    fullName: string;
    email: string;
    countryOfResidence: string;
    nationality: string;
    annualIncomeLevel: string;
    sourceOfWealth: string;
    primaryPurpose: string[];
    investmentGoals: string;
    termsAccepted: boolean;
  } | null>(null);

  const primaryPurposeList = [
    { value: "trading", label: "Trading", icon: "trending_up" },
    { value: "holding", label: "Holding", icon: "account_balance_wallet" },
  ];

  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validateForm = (formElement: HTMLFormElement): boolean => {
    const formData = new FormData(formElement);
    const errors: typeof formErrors = {};

    const fullName = (formData.get("fullName") as string) ?? "";
    if (!fullName.trim()) {
      errors.fullName = "Full name is required";
    }

    const email = (formData.get("email") as string) ?? "";
    if (!email) {
      errors.email = "Email address is required";
    } else if (!validateEmail(email)) {
      errors.email = "Please enter a valid email address";
    }

    const countryOfResidence =
      (formData.get("countryOfResidence") as string) ?? "";
    if (!countryOfResidence) {
      errors.countryOfResidence = "Country of residence is required";
    }

    const nationality = (formData.get("nationality") as string) ?? "";
    if (!nationality) {
      errors.nationality = "Nationality is required";
    }

    const annualIncomeLevel =
      (formData.get("annualIncomeLevel") as string) ?? "";
    if (!annualIncomeLevel) {
      errors.annualIncomeLevel = "Annual income level is required";
    }

    const sourceOfWealth = (formData.get("sourceOfWealth") as string) ?? "";
    if (!sourceOfWealth.trim()) {
      errors.sourceOfWealth = "Source of wealth is required";
    }

    const primaryPurposeRaw = formData.get("primaryPurpose");
    let parsedPrimaryPurpose: string[] = [];
    if (typeof primaryPurposeRaw === "string" && primaryPurposeRaw.length > 0) {
      try {
        parsedPrimaryPurpose = JSON.parse(primaryPurposeRaw);
      } catch {
        parsedPrimaryPurpose = [];
      }
    }
    if (parsedPrimaryPurpose.length === 0) {
      errors.primaryPurpose = "Please select at least one primary purpose";
    }

    const investmentGoals = (formData.get("investmentGoals") as string) ?? "";
    if (!investmentGoals.trim()) {
      errors.investmentGoals = "Investment goals are required";
    }

    const termsAccepted = formData.get("terms") === "on";
    if (!termsAccepted) {
      errors.termsAccepted = "You must accept the terms and conditions";
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const openPreviewFromForm = (formElement: HTMLFormElement) => {
    // Validate all form fields
    if (!validateForm(formElement)) {
      return;
    }

    const formData = new FormData(formElement);
    const primaryPurposeRaw = formData.get("primaryPurpose");

    let parsedPrimaryPurpose: string[] = [];
    if (typeof primaryPurposeRaw === "string" && primaryPurposeRaw.length > 0) {
      try {
        parsedPrimaryPurpose = JSON.parse(primaryPurposeRaw);
      } catch {
        parsedPrimaryPurpose = [];
      }
    }

    setSubmittedData({
      fullName: (formData.get("fullName") as string) ?? "",
      email: (formData.get("email") as string) ?? "",
      countryOfResidence: (formData.get("countryOfResidence") as string) ?? "",
      nationality: (formData.get("nationality") as string) ?? "",
      annualIncomeLevel: (formData.get("annualIncomeLevel") as string) ?? "",
      sourceOfWealth: (formData.get("sourceOfWealth") as string) ?? "",
      primaryPurpose: parsedPrimaryPurpose,
      investmentGoals: (formData.get("investmentGoals") as string) ?? "",
      termsAccepted: formData.get("terms") === "on",
    });

    setIsModalOpen(true);
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    openPreviewFromForm(event.currentTarget);
  };

  const handlePreviewClick = () => {
    if (!formRef.current) {
      return;
    }

    openPreviewFromForm(formRef.current);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setIsAccordionOpen(false);
  };

  return (
    <Container>
      <div className="md:w-1/2 lg:w-1/2 mx-auto">
        {/* Registration Form Card */}
        <form className="space-y-6" onSubmit={handleSubmit} ref={formRef}>
          {/* Personal Info Group */}
          <div className="pt-4 border-t border-slate-200 dark:border-navy-border">
            <h3 className="text-xs font-bold uppercase tracking-widest text-primary mb-6">
              Personal Profile
            </h3>
            <div className="space-y-4">
              <label className="block">
                <span className="text-sm font-semibold mb-2 block ml-1">
                  Full Name
                </span>
                <input
                  className={`w-full h-14 bg-white dark:bg-navy-muted border rounded-lg px-4 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all placeholder:text-slate-400 dark:placeholder:text-slate-500 ${
                    formErrors.fullName
                      ? "border-red-500 dark:border-red-500 focus:ring-red-500"
                      : "border-slate-200 dark:border-navy-border"
                  }`}
                  name="fullName"
                  placeholder="John Doe"
                  type="text"
                  required
                />
                {formErrors.fullName && (
                  <span className="mt-1 block text-xs font-medium text-red-500">
                    {formErrors.fullName}
                  </span>
                )}
              </label>
              <label className="block">
                <span className="text-sm font-semibold mb-2 block ml-1">
                  Email Address
                </span>
                <input
                  className={`w-full h-14 bg-white dark:bg-navy-muted border rounded-lg px-4 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all placeholder:text-slate-400 dark:placeholder:text-slate-500 ${
                    formErrors.email
                      ? "border-red-500 dark:border-red-500 focus:ring-red-500"
                      : "border-slate-200 dark:border-navy-border"
                  }`}
                  name="email"
                  placeholder="john@example.com"
                  type="email"
                  required
                />
                {formErrors.email && (
                  <span className="mt-1 block text-xs font-medium text-red-500">
                    {formErrors.email}
                  </span>
                )}
              </label>
              {/* Residency & Nationality */}
              <label className="block">
                <span className="text-sm font-semibold mb-2 block ml-1">
                  Country of Residence
                </span>
                <div className="relative">
                  <select
                    className={`w-full h-14 bg-white dark:bg-navy-muted border rounded-lg px-4 appearance-none focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all placeholder:text-slate-400 dark:placeholder:text-slate-500 ${
                      formErrors.countryOfResidence
                        ? "border-red-500 dark:border-red-500 focus:ring-red-500"
                        : "border-slate-200 dark:border-navy-border"
                    }`}
                    defaultValue=""
                    name="countryOfResidence"
                    required
                  >
                    <option value="">Select country</option>
                    <option>United States</option>
                    <option>United Kingdom</option>
                    <option>Singapore</option>
                    <option>Switzerland</option>
                    <option>United Arab Emirates</option>
                  </select>
                  <span className="material-symbols-outlined absolute right-4 top-4 pointer-events-none text-slate-400">
                    expand_more
                  </span>
                </div>
                {formErrors.countryOfResidence && (
                  <span className="mt-1 block text-xs font-medium text-red-500">
                    {formErrors.countryOfResidence}
                  </span>
                )}
              </label>
              <label className="block">
                <span className="text-sm font-semibold mb-2 block ml-1">
                  Nationality
                </span>
                <div className="relative">
                  <select
                    className={`w-full h-14 bg-white dark:bg-navy-muted border rounded-lg px-4 appearance-none focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all ${
                      formErrors.nationality
                        ? "border-red-500 dark:border-red-500 focus:ring-red-500"
                        : "border-slate-200 dark:border-navy-border"
                    }`}
                    defaultValue=""
                    name="nationality"
                    required
                  >
                    <option value="">Select nationality</option>
                    <option>American</option>
                    <option>British</option>
                    <option>Singaporean</option>
                    <option>Swiss</option>
                    <option>Emirati</option>
                  </select>
                  <span className="material-symbols-outlined absolute right-4 top-4 pointer-events-none text-slate-400">
                    expand_more
                  </span>
                </div>
                {formErrors.nationality && (
                  <span className="mt-1 block text-xs font-medium text-red-500">
                    {formErrors.nationality}
                  </span>
                )}
              </label>
            </div>
          </div>
          {/* Financial Profile Group */}
          <div className="pt-4 border-t border-slate-200 dark:border-navy-border">
            <h3 className="text-xs font-bold uppercase tracking-widest text-primary mb-6">
              Financial Profile
            </h3>
            <div className="space-y-4">
              <label className="block">
                <span className="text-sm font-semibold mb-2 block ml-1">
                  Annual Income Level
                </span>
                <div className="relative">
                  <select
                    className={`w-full h-14 bg-white dark:bg-navy-muted border rounded-lg px-4 appearance-none focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all ${
                      formErrors.annualIncomeLevel
                        ? "border-red-500 dark:border-red-500 focus:ring-red-500"
                        : "border-slate-200 dark:border-navy-border"
                    }`}
                    defaultValue=""
                    name="annualIncomeLevel"
                    required
                  >
                    <option value="">Select bracket</option>
                    <option>&lt; $50k</option>
                    <option>$50k - $100k</option>
                    <option>$100k - $500k</option>
                    <option>&gt; $500k</option>
                  </select>
                  <span className="material-symbols-outlined absolute right-4 top-4 pointer-events-none text-slate-400">
                    payments
                  </span>
                </div>
                {formErrors.annualIncomeLevel && (
                  <span className="mt-1 block text-xs font-medium text-red-500">
                    {formErrors.annualIncomeLevel}
                  </span>
                )}
              </label>
              <label className="block">
                <span className="text-sm font-semibold mb-2 block ml-1">
                  Source of Wealth
                </span>
                <input
                  className={`w-full h-14 bg-white dark:bg-navy-muted border rounded-lg px-4 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all ${
                    formErrors.sourceOfWealth
                      ? "border-red-500 dark:border-red-500 focus:ring-red-500"
                      : "border-slate-200 dark:border-navy-border"
                  }`}
                  name="sourceOfWealth"
                  placeholder="e.g. Salary, Business, Investments"
                  type="text"
                  required
                />
                {formErrors.sourceOfWealth && (
                  <span className="mt-1 block text-xs font-medium text-red-500">
                    {formErrors.sourceOfWealth}
                  </span>
                )}
              </label>
              {/* Intentions */}
              <label className="block">
                <span className="text-sm font-semibold mb-2 block ml-1">
                  Primary Purpose(s)
                </span>
                <MultiSelectButtons
                  options={primaryPurposeList}
                  name="primaryPurpose"
                />
                {formErrors.primaryPurpose && (
                  <span className="mt-1 mb-2 block text-xs font-medium text-red-500">
                    {formErrors.primaryPurpose}
                  </span>
                )}
                <textarea
                  className={`w-full bg-white dark:bg-navy-muted border rounded-lg mt-1 p-4 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all resize-none ${
                    formErrors.investmentGoals
                      ? "border-red-500 dark:border-red-500 focus:ring-red-500"
                      : "border-slate-200 dark:border-navy-border"
                  }`}
                  name="investmentGoals"
                  placeholder="Tell us more about your investment goals..."
                  rows={3}
                  required
                ></textarea>
                {formErrors.investmentGoals && (
                  <span className="mt-1 block text-xs font-medium text-red-500">
                    {formErrors.investmentGoals}
                  </span>
                )}
              </label>
            </div>
          </div>
          {/* Privacy & Consent */}
          <div className="flex gap-3 py-2 sm:w-3/5 md:w-5/7 lg:w-7/9 mx-auto flex-col">
            <div className="flex gap-3">
              <input
                className={`mt-1 mr-2 sm:mr-3 rounded text-primary focus:ring-primary bg-white dark:bg-navy-muted ${
                  formErrors.termsAccepted
                    ? "border-red-500 dark:border-red-500 focus:ring-red-500"
                    : "border-slate-300 dark:border-navy-border"
                }`}
                id="terms"
                name="terms"
                type="checkbox"
                required
              />
              <label
                className="text-xs text-slate-500 dark:text-slate-400 leading-tight"
                htmlFor="terms"
              >
                I agree to AAAAA processing my personal data according to the
                Privacy Policy and confirm I am over 18 years of age.
              </label>
            </div>
            {formErrors.termsAccepted && (
              <span className="text-xs font-medium text-red-500 ml-6">
                {formErrors.termsAccepted}
              </span>
            )}
          </div>
          {/* Submit Button */}
          <div className="py-2 sm:w-3/5 md:w-5/7 lg:w-7/9 mx-auto">
            <button
              className="w-full h-16 bg-primary hover:bg-primary/90 text-white font-bold text-lg rounded-lg shadow-lg shadow-primary/20 transition-all flex items-center justify-center gap-2 active:scale-[0.98]"
              onClick={handlePreviewClick}
              type="button"
            >
              Submit Application
              <span className="material-symbols-outlined">arrow_forward</span>
            </button>
          </div>
          <div>
            <p className="text-center text-xs text-slate-400 pb-10">
              Application security powered by AAAAA Vault™
            </p>
          </div>
        </form>
      </div>

      {isMounted &&
        isModalOpen &&
        submittedData &&
        createPortal(
          <div className="fixed inset-0 z-[9999] flex items-center justify-center">
            <div
              className="absolute inset-0 bg-slate-900/60"
              onClick={handleCloseModal}
            />
            <div
              aria-modal="true"
              className="relative w-full h-full bg-white dark:bg-navy-muted shadow-2xl overflow-y-auto"
              role="dialog"
            >
              <button
                className="fixed top-6 right-6 z-10 w-10 h-10 flex items-center justify-center rounded-full bg-slate-100 dark:bg-navy-border text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                onClick={handleCloseModal}
                type="button"
                aria-label="Close modal"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
              <div className="w-full bg-white dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 rounded-lg p-8 md:p-12 flex flex-col items-center text-center shadow-2xl md:w-2/5 lg:w-5/8 mx-auto my-4">
                <div className="relative mb-8">
                  <div className="absolute inset-0 bg-mint/20 blur-3xl rounded-full"></div>
                  <div className="relative w-20 h-20 bg-mint/10 rounded-full flex items-center justify-center border border-mint/30 glow-mint">
                    <span
                      className="material-symbols-outlined text-mint text-5xl"
                      style={{ fontVariationSettings: "'wght' 600" }}
                    >
                      check
                    </span>
                  </div>
                </div>
                <h1 className="text-3xl md:text-4xl font-bold mb-4 tracking-tight text-slate-900 dark:text-slate-100">
                  Application Received
                </h1>
                <p className="text-slate-600 dark:text-slate-400 text-lg leading-relaxed max-w-sm mb-10">
                  Our team will review your application and reach out to you via
                  email shortly. Thank you for your interest in{" "}
                  <span className="text-primary font-semibold">AAAAA</span>.
                </p>
                <div className="w-full grid grid-cols-1 gap-4 mb-10">
                  <div className="bg-slate-50 dark:bg-slate-800/50 p-4 rounded-lg flex items-center gap-4 text-left border border-slate-100 dark:border-slate-800">
                    <div className="bg-primary/10 p-2 rounded text-primary flex items-center justify-center">
                      <span className="material-symbols-outlined w-6 h-6">
                        mail
                      </span>
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-500">
                        Waitlist Status
                      </p>
                      <p className="text-sm font-medium text-slate-900 dark:text-slate-200">
                        Confirmation email sent
                      </p>
                    </div>
                  </div>
                  <div className="bg-slate-50 dark:bg-slate-800/50 p-4 rounded-lg flex items-center gap-4 text-left border border-slate-100 dark:border-slate-800">
                    <div className="bg-primary/10 p-2 rounded text-primary flex items-center justify-center">
                      <span className="material-symbols-outlined w-6 h-6">
                        schedule
                      </span>
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-500">
                        Estimated Review
                      </p>
                      <p className="text-sm font-medium text-slate-900 dark:text-slate-200">
                        2-3 Business days
                      </p>
                    </div>
                  </div>
                </div>

                <div className="px-8 max-w-3xl mx-auto">
                  <button
                    className="w-full flex items-center justify-between py-4 text-left border-b border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors rounded-t-lg"
                    onClick={() => setIsAccordionOpen(!isAccordionOpen)}
                    type="button"
                  >
                    <div className="grid grid-cols-6 gap-3">
                      <div className="col-span-4 col-start-1 col-end-5">
                        <p className="text-base font-semibold text-slate-900 dark:text-slate-100">
                          View Submitted Details
                        </p>
                      </div>
                      <div className="col-span-2 col-end-7 flex items-center">
                        <span className="text-sm text-slate-500 dark:text-slate-400">
                          {isAccordionOpen ? "Hide" : "Show"}
                        </span>
                        <span className="material-symbols-outlined text-slate-600 dark:text-slate-400">
                          {isAccordionOpen ? "expand_less" : "expand_more"}
                        </span>
                      </div>
                    </div>
                  </button>
                  {isAccordionOpen && (
                    <div className="py-6 space-y-4 text-base text-slate-700 dark:text-slate-200 bg-slate-50/50 dark:bg-slate-800/30 rounded-b-lg px-6 text-align-left">
                      <p>
                        Full Name:
                        <span
                          className={`pl-2 ${submittedData.fullName ? undefined : "font-bold italic"}`}
                        >
                          {submittedData.fullName || "Invalid input"}
                        </span>
                      </p>
                      <p>
                        Email Address:
                        <span
                          className={`pl-2 ${submittedData.email ? undefined : "font-bold italic"}`}
                        >
                          {submittedData.email || "Invalid input"}
                        </span>
                      </p>
                      <p>
                        Country of Residence:
                        <span
                          className={`pl-2 ${submittedData.countryOfResidence ? undefined : "font-bold italic"}`}
                        >
                          {submittedData.countryOfResidence || "Invalid input"}
                        </span>
                      </p>
                      <p>
                        Nationality:
                        <span
                          className={`pl-2 ${submittedData.nationality ? undefined : "font-bold italic"}`}
                        >
                          {submittedData.nationality || "Invalid input"}
                        </span>
                      </p>
                      <p>
                        Annual Income Level:
                        <span
                          className={`pl-2 ${submittedData.annualIncomeLevel ? undefined : "font-bold italic"}`}
                        >
                          {submittedData.annualIncomeLevel || "Invalid input"}
                        </span>
                      </p>
                      <p>
                        Source of Wealth:
                        <span
                          className={`pl-2 ${submittedData.sourceOfWealth ? undefined : "font-bold italic"}`}
                        >
                          {submittedData.sourceOfWealth || "Invalid input"}
                        </span>
                      </p>
                      <p>
                        Primary Purpose(s):
                        <span
                          className={`pl-2 ${submittedData.primaryPurpose.length > 0 ? undefined : "font-bold italic"}`}
                        >
                          {submittedData.primaryPurpose.length > 0
                            ? submittedData.primaryPurpose.join(", ")
                            : "Invalid input"}
                        </span>
                      </p>
                      <p>
                        Investment Goals:
                        <span
                          className={`pl-2 ${submittedData.investmentGoals ? undefined : "font-bold italic"}`}
                        >
                          {submittedData.investmentGoals || "Invalid input"}
                        </span>
                      </p>
                      <p>
                        Terms Accepted:
                        <span
                          className={`pl-2 ${submittedData.termsAccepted ? undefined : "font-bold italic"}`}
                        >
                          {submittedData.termsAccepted ? "Yes" : "No"}
                        </span>
                      </p>
                    </div>
                  )}
                </div>
                <div className="px-8 pt-6 border-t border-slate-200 dark:border-navy-border max-w-3xl mx-auto flex justify-end">
                  <button
                    className="h-12 px-6 bg-primary hover:bg-primary/90 text-white font-semibold rounded-lg transition-colors"
                    onClick={handleCloseModal}
                    type="button"
                  >
                    Done
                  </button>
                </div>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </Container>
  );
};
