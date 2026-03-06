"use client";

import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Container } from "@/components/Container";
import { MultiSelectButtons } from "@/components/FormMultiSelectButtons";

export const RegisterInterestForm = () => {
  const formRef = useRef<HTMLFormElement>(null);
  const [isMounted, setIsMounted] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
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

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const openPreviewFromForm = (formElement: HTMLFormElement) => {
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
                  className="w-full h-14 bg-white dark:bg-navy-muted border border-slate-200 dark:border-navy-border rounded-lg px-4 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all placeholder:text-slate-400 dark:placeholder:text-slate-500"
                  name="fullName"
                  placeholder="John Doe"
                  type="text"
                />
              </label>
              <label className="block">
                <span className="text-sm font-semibold mb-2 block ml-1">
                  Email Address
                </span>
                <input
                  className="w-full h-14 bg-white dark:bg-navy-muted border border-slate-200 dark:border-navy-border rounded-lg px-4 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all placeholder:text-slate-400 dark:placeholder:text-slate-500"
                  name="email"
                  placeholder="john@example.com"
                  type="email"
                />
              </label>
              {/* Residency & Nationality */}
              <label className="block">
                <span className="text-sm font-semibold mb-2 block ml-1">
                  Country of Residence
                </span>
                <div className="relative">
                  <select
                    className="w-full h-14 bg-white dark:bg-navy-muted border border-slate-200 dark:border-navy-border rounded-lg px-4 appearance-none focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all placeholder:text-slate-400 dark:placeholder:text-slate-500"
                    defaultValue=""
                    name="countryOfResidence"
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
              </label>
              <label className="block">
                <span className="text-sm font-semibold mb-2 block ml-1">
                  Nationality
                </span>
                <div className="relative">
                  <select
                    className="w-full h-14 bg-white dark:bg-navy-muted border border-slate-200 dark:border-navy-border rounded-lg px-4 appearance-none focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                    defaultValue=""
                    name="nationality"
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
                    className="w-full h-14 bg-white dark:bg-navy-muted border border-slate-200 dark:border-navy-border rounded-lg px-4 appearance-none focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                    defaultValue=""
                    name="annualIncomeLevel"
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
              </label>
              <label className="block">
                <span className="text-sm font-semibold mb-2 block ml-1">
                  Source of Wealth
                </span>
                <input
                  className="w-full h-14 bg-white dark:bg-navy-muted border border-slate-200 dark:border-navy-border rounded-lg px-4 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                  name="sourceOfWealth"
                  placeholder="e.g. Salary, Business, Investments"
                  type="text"
                />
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
                <textarea
                  className="w-full bg-white dark:bg-navy-muted border border-slate-200 dark:border-navy-border rounded-lg p-4 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all resize-none"
                  name="investmentGoals"
                  placeholder="Tell us more about your investment goals..."
                  rows={3}
                ></textarea>
              </label>
            </div>
          </div>
          {/* Privacy & Consent */}
          <div className="flex gap-3 py-2 sm:w-3/5 md:w-5/7 lg:w-7/9 mx-auto">
            <input
              className="mt-1 mr-5 rounded border-slate-300 dark:border-navy-border text-primary focus:ring-primary bg-white dark:bg-navy-muted"
              id="terms"
              name="terms"
              type="checkbox"
            />
            <label
              className="text-xs text-slate-500 dark:text-slate-400 leading-tight"
              htmlFor="terms"
            >
              I agree to AAAAA processing my personal data according to the
              Privacy Policy and confirm I am over 18 years of age.
            </label>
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
          <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4">
            <div
              className="absolute inset-0 bg-slate-900/60"
              onClick={() => setIsModalOpen(false)}
            />
            <div
              aria-modal="true"
              className="relative w-full max-w-xl rounded-xl bg-white dark:bg-navy-muted border border-slate-200 dark:border-navy-border shadow-2xl"
              role="dialog"
            >
              <div className="px-6 py-4 border-b border-slate-200 dark:border-navy-border flex items-center justify-between">
                <h4 className="text-base font-bold">Submission Preview</h4>
                <button
                  className="text-slate-500 hover:text-slate-700 dark:text-slate-300 dark:hover:text-white"
                  onClick={() => setIsModalOpen(false)}
                  type="button"
                >
                  Close
                </button>
              </div>
              <div className="px-6 py-5 space-y-3 text-sm text-slate-700 dark:text-slate-200">
                <p>
                  <strong>Full Name:</strong> {submittedData.fullName || "-"}
                </p>
                <p>
                  <strong>Email Address:</strong> {submittedData.email || "-"}
                </p>
                <p>
                  <strong>Country of Residence:</strong>{" "}
                  {submittedData.countryOfResidence || "-"}
                </p>
                <p>
                  <strong>Nationality:</strong>{" "}
                  {submittedData.nationality || "-"}
                </p>
                <p>
                  <strong>Annual Income Level:</strong>{" "}
                  {submittedData.annualIncomeLevel || "-"}
                </p>
                <p>
                  <strong>Source of Wealth:</strong>{" "}
                  {submittedData.sourceOfWealth || "-"}
                </p>
                <p>
                  <strong>Primary Purpose(s):</strong>{" "}
                  {submittedData.primaryPurpose.length > 0
                    ? submittedData.primaryPurpose.join(", ")
                    : "-"}
                </p>
                <p>
                  <strong>Investment Goals:</strong>{" "}
                  {submittedData.investmentGoals || "-"}
                </p>
                <p>
                  <strong>Terms Accepted:</strong>{" "}
                  {submittedData.termsAccepted ? "Yes" : "No"}
                </p>
              </div>
              <div className="px-6 py-4 border-t border-slate-200 dark:border-navy-border flex justify-end">
                <button
                  className="h-11 px-5 bg-primary hover:bg-primary/90 text-white font-semibold rounded-lg"
                  onClick={() => setIsModalOpen(false)}
                  type="button"
                >
                  Confirm
                </button>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </Container>
  );
};
