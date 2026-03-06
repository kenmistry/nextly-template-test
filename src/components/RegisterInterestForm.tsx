import React from "react";
import { Container } from "@/components/Container";
import { MultiSelectButtons } from "@/components/FormMultiSelectButtons";

export const RegisterInterestForm = () => {
  const primaryPurposeList = [
    { value: "trading", label: "Trading", icon: "trending_up" },
    { value: "holding", label: "Holding", icon: "account_balance_wallet" },
  ];

  return (
    <Container>
      <div className="md:w-1/2 lg:w-1/2 mx-auto">
        {/* Registration Form Card */}
        <form className="space-y-6">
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
                    defaultValue="Select country"
                  >
                    <option>Select country</option>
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
                    defaultValue="Select nationality"
                  >
                    <option>Select nationality</option>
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
                    defaultValue="Select bracket"
                  >
                    <option>Select bracket</option>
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
              type="submit"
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
    </Container>
  );
};
