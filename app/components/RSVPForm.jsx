
"use client";

import { useEffect, useState } from "react";

export default function RSVPForm() {
  const [formData, setFormData] = useState({
    name: "",
    countryCode: "+91",
    phone: "",
    cannotAttend: false,
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const [emailError, setEmailError] = useState("");
  const [aadhaarFile, setAadhaarFile] = useState(null);

  useEffect(() => {
    if (!showPopup) return;

    const timeoutId = window.setTimeout(() => setShowPopup(false), 5000);
    return () => window.clearTimeout(timeoutId);
  }, [showPopup]);

  // Aadhaar File Validation
  const handleAadhaarChange = (event) => {
    const file = event.target.files?.[0] ?? null;

    setEmailError("");
    setAadhaarFile(null);

    if (!file) return;

    const allowedTypes = [
      "application/pdf",
      "image/jpeg",
      "image/png",
    ];

    if (!allowedTypes.includes(file.type)) {
      setEmailError("Only PDF, JPG or PNG files are allowed.");
      event.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setEmailError("Aadhaar card must be smaller than 5 MB.");
      event.target.value = "";
      return;
    }

    setAadhaarFile(file);
  };

  // Form Submit
  const handleSubmit = async (event) => {
    event.preventDefault();

    if (isSubmitting || showPopup) return;

    if (!aadhaarFile) {
      setEmailError("Please upload your Aadhaar card.");
      return;
    }

    setIsSubmitting(true);
    setEmailError("");

    try {
      const submission = new FormData();

      submission.append("name", formData.name.trim());
      submission.append("countryCode", formData.countryCode);
      submission.append("phone", formData.phone.trim());
      submission.append("cannotAttend", String(formData.cannotAttend));
      submission.append("aadhaar", aadhaarFile);

      const response = await fetch("/api/rsvp", {
        method: "POST",
        body: submission,
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.message || "We couldn't send your RSVP. Please try again."
        );
      }

      setShowPopup(true);
    } catch (error) {
      console.error("RSVP submission error:", error);

      setEmailError(
        error.message || "We couldn't send your RSVP. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const labelClass =
    "block text-[10px] uppercase tracking-[3px] text-[#92917e]";

  return (
    <section className="relative rounded-xl bg-[#fff] px-0 pb-1 font-serif text-[#38372d]">
      <div className="mx-auto w-full max-w-[600px]">

        {/* Heading */}
        <p className="mb-1 text-[10px] uppercase tracking-[3px] text-[#92917e]">
          Kindly reply
        </p>

        <h2
          id="rsvp-title"
          className="mb-4 text-[36px] font-normal leading-tight text-[#38372d]"
        >
          RSVP
        </h2>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">

          {/* Guest Name */}
          <div>
            <label htmlFor="name" className={`${labelClass} mb-2`}>
              Guest name
            </label>

            <input
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              placeholder="Your full name"
              value={formData.name}
              onChange={(event) =>
                setFormData((previous) => ({
                  ...previous,
                  name: event.target.value,
                }))
              }
              className="w-full border-0 border-b border-[#d8d2c4] bg-transparent px-0 py-2 text-[14px] text-[#38372d] outline-none placeholder:text-[#928f84] focus:border-[#15528A]"
              required
              maxLength={100}
              disabled={isSubmitting || showPopup}
            />
          </div>

          {/* Contact Number */}
          <div>
            <label htmlFor="phone" className={`${labelClass} mb-2`}>
              Contact number
            </label>

            <div className="flex items-center border-b border-[#d8d2c4] focus-within:border-[#15528A]">

              <select
                name="countryCode"
                aria-label="Country code"
                value={formData.countryCode}
                onChange={(event) =>
                  setFormData((previous) => ({
                    ...previous,
                    countryCode: event.target.value,
                  }))
                }
                className="w-[65px] appearance-none bg-transparent py-2 pr-1 text-[15px] text-[#928f84] outline-none"
                disabled={isSubmitting || showPopup}
              >
                <option value="+91">+91</option>
                <option value="+1">+1</option>
                <option value="+44">+44</option>
                <option value="+971">+971</option>
                <option value="+61">+61</option>
              </select>

              <input
                id="phone"
                name="phone"
                type="tel"
                inputMode="numeric"
                autoComplete="tel-national"
                placeholder="Enter contact number"
                value={formData.phone}
                onChange={(event) =>
                  setFormData((previous) => ({
                    ...previous,
                    phone: event.target.value.replace(/\D/g, ""),
                  }))
                }
                className="min-w-0 flex-1 bg-transparent py-2 text-[15px] text-[#38372d] outline-none placeholder:text-[#928f84]"
                required
                maxLength={20}
                disabled={isSubmitting || showPopup}
              />
            </div>
          </div>

          {/* Aadhaar Upload */}
          <div>
            <label htmlFor="aadhaar" className={`${labelClass} mb-2`}>
              Upload your Aadhaar card
            </label>

            <input
              id="aadhaar"
              name="aadhaar"
              type="file"
              accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png"
              onChange={handleAadhaarChange}
              className="block w-full cursor-pointer border-b border-[#d8d2c4] bg-transparent py-2 text-[14px] text-[#928f84] file:mr-3 file:cursor-pointer file:rounded-full file:border-0 file:bg-[#15528A] file:px-4 file:py-2 file:text-[10px] file:font-semibold file:uppercase file:tracking-[2px] file:text-white"
              required
              disabled={isSubmitting || showPopup}
            />

            <p className="mt-2 text-[11px] leading-relaxed text-[#928f84]">
              PDF, JPG or PNG, up to 5 MB
            </p>

            {aadhaarFile && (
              <p className="mt-2 break-all text-xs text-[#15528A]">
                Selected: {aadhaarFile.name}
              </p>
            )}
          </div>

          

          {/* Error Message */}
          {emailError && (
            <p
              role="alert"
              className="text-center text-sm leading-relaxed text-red-700"
            >
              {emailError}
            </p>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting || showPopup}
            className="flex w-full cursor-pointer items-center justify-center rounded-full bg-[#15528A] px-5 py-3.5 text-[11px] font-semibold uppercase tracking-[3px] text-[#f8f4eb] transition hover:bg-[#04315a] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting ? "Sending..." : "Send RSVP"}
          </button>

        </form>
      </div>

      {/* Success Popup */}
      {showPopup && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="rsvp-success-title"
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#261411]/55 p-5"
        >
          <div className="w-full max-w-[340px] animate-[popupIn_0.3s_ease] rounded-[14px] border border-[#d8d2c4] bg-[#FFB6BF] px-6 py-8 text-center shadow-2xl">

            <div className="mb-2 text-[32px] text-[#15528A]">
              ♥
            </div>

            <h3
              id="rsvp-success-title"
              className="mb-2 text-3xl font-normal text-[#38372d]"
            >
              Thank You!
            </h3>

            <p className="text-sm leading-[1.8] text-[#777668]">
              Your response means so much to us. We look forward to celebrating
              with you!
            </p>

          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes popupIn {
          from {
            opacity: 0;
            transform: translateY(12px) scale(0.97);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
      `}</style>
    </section>
  );
}
