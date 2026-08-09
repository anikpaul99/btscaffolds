// LATEST VERSION:

import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  updateCustomer,
  submitQuote,
  resetForm,
} from "../features/scaffold/scaffoldSlice";
import { Input } from "../ui/Input";
import { Button } from "../ui/Button";
import { captureMapWithOverlays } from "../utils/mapSnapshot";

export const ContactForm = () => {
  const dispatch = useDispatch();
  const { name, email, phone, address } = useSelector(
    (state) => state.scaffold.customer
  );
  const linearMetres = useSelector(
    (state) => state.scaffold.drawing.linearMetres
  );
  const quote = useSelector((state) => state.scaffold.quote);
  const submitted = useSelector((state) => state.scaffold.submitted);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async () => {
    if (!name || !email || !phone || linearMetres === 0) {
      setError("Please complete all fields and draw your building perimeter");
      return;
    }

    setIsSubmitting(true);
    setError(null);

    try {
      console.log("🎬 Starting quote submission...");

      // Capture map snapshot with retry logic
      console.log("📸 Capturing map snapshot...");
      let mapSnapshot = null;
      
      // Try up to 3 times to capture the snapshot with overlays
      for (let attempt = 1; attempt <= 3; attempt++) {
        console.log(`📸 Snapshot attempt ${attempt}/3...`);
        mapSnapshot = await captureMapWithOverlays();
        
        if (mapSnapshot) {
          console.log("✅ Snapshot captured successfully");
          break;
        }
        
        // Wait 500ms before retry
        if (attempt < 3) {
          console.log("⏳ Retrying snapshot capture...");
          await new Promise(resolve => setTimeout(resolve, 500));
        }
      }

      if (!mapSnapshot) {
        console.warn("⚠️ Could not capture map snapshot - continuing without it");
        // Don't fail the entire submission if snapshot fails
      }

      // Prepare email data
      const emailData = {
        customer: {
          name,
          email,
          phone,
          address: address || "Not provided",
        },
        project: {
          linearMetres: parseFloat(linearMetres.toFixed(1)),
          height: parseFloat(quote.height),
          sqm: parseInt(quote.sqm),
          weeklyHire: parseInt(quote.weeklyHire),
        },
        quote: {
          minPrice: parseInt(quote.minPrice),
          maxPrice: parseInt(quote.maxPrice),
          ratePerSqm: parseFloat(quote.ratePerSqm),
          labour: parseInt(quote.labour),
          totalWeeklyHire: parseInt(quote.totalWeeklyHire),
          transport: parseInt(quote.transport),
          baseTotal: parseInt(quote.baseTotal),
          gstInclusive: parseInt(quote.gstInclusive),
        },
        mapSnapshot: mapSnapshot, // Will be null if capture failed
      };

      console.log("📤 Sending quote to backend...");
      console.log("📊 Email data size:", JSON.stringify(emailData).length, "bytes");

      // API URL (uses Vite proxy or environment base URL)
      const API_URL = import.meta.env.VITE_API_URL || "";
      const endpoint = API_URL
        ? `${API_URL}/api/send-quote`
        : "/api/send-quote";

      console.log("🌐 Endpoint:", endpoint);

      const response = await fetch(endpoint, {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
        },
        body: JSON.stringify(emailData),
      });

      console.log("📥 Response status:", response.status);

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        console.error("❌ Server error:", errorData);
        throw new Error(errorData.message || "Failed to send quote. Please try again.");
      }

      const result = await response.json();
      console.log("✅ Quote sent successfully:", result);

      dispatch(submitQuote());

    } catch (err) {
      console.error("❌ Error submitting quote:", err);
      setError(err.message || "Failed to send quote. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="text-center py-12">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg
            className="w-8 h-8 text-green-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>
        <h3 className="text-2xl font-bold text-gray-900 mb-2">
          Quote Submitted!
        </h3>
        <p className="text-gray-600 mb-6">
          Thank you {name}! We've received your quote request and will contact
          you shortly to schedule a site visit.
        </p>
        <Button onClick={() => dispatch(resetForm())} variant="secondary">
          Get Another Quote
        </Button>
      </div>
    );
  }

  return (
    <div className="border-t pt-6 mt-6">
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-4">
        <p className="text-sm text-blue-900">
          <strong>Next Steps:</strong> Once you submit, we'll contact you to
          schedule a site visit and provide a final exact quote.
        </p>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-3 mb-4">
          <p className="text-sm text-red-900">{error}</p>
        </div>
      )}

      <div className="space-y-4">
        <Input
          type="email"
          placeholder="your@gmail.com"
          value={email}
          onChange={(e) => dispatch(updateCustomer({ email: e.target.value }))}
          required
        />
        <Input
          type="text"
          placeholder="your name"
          value={name}
          onChange={(e) => dispatch(updateCustomer({ name: e.target.value }))}
          required
        />
        <Input
          type="tel"
          placeholder="your phone number"
          value={phone}
          onChange={(e) => dispatch(updateCustomer({ phone: e.target.value }))}
          required
        />
        <Input
          type="text"
          placeholder="site address"
          value={address || ""}
          onChange={(e) =>
            dispatch(updateCustomer({ address: e.target.value }))
          }
        />
      </div>

      <Button
        onClick={handleSubmit}
        disabled={linearMetres === 0 || isSubmitting}
        className="w-full mt-6"
      >
        {isSubmitting ? "Sending..." : "Proceed to Confirm Quote"}
      </Button>

      {/* <p className="text-center text-sm text-gray-500 mt-3">
        We'll Contact you by Lunch
      </p> */}
    </div>
  );
};