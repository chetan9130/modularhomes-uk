"use client";

import { useState } from "react";
import { CheckCircle2, UploadCloud, Loader2 } from "lucide-react";

export default function QuoteAndStepsSection() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [state, setState] = useState("Select UK Region");
  const [homeType, setHomeType] = useState("Select Home Type");
  const [budget, setBudget] = useState("Select Budget");
  const [details, setDetails] = useState("");
  const [fileName, setFileName] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFileName(e.target.files[0].name);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await fetch("/api/quotations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName: fullName,
          customerEmail: email,
          customerPhone: phone,
          modelName: homeType !== "Select Home Type" ? homeType : "Custom Architecture",
          requirements: `State: ${state} | Home Type: ${homeType} | Budget: ${budget} | Details: ${details}${fileName ? ` | Attached File: ${fileName}` : ""}`,
          source: "HOMEPAGE_QUOTE",
        }),
      });
    } catch (err) {
      console.error("Quote submit error:", err);
    } finally {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFullName("");
      setEmail("");
      setPhone("");
      setDetails("");
      setFileName("");
    }
  };

  const steps = [
    { num: 1, title: "Browse", desc: "Explore homes" },
    { num: 2, title: "Quote", desc: "Get pricing" },
    { num: 3, title: "Customize", desc: "Make it yours" },
    { num: 4, title: "Build", desc: "Factory build" },
    { num: 5, title: "Deliver", desc: "Set up onsite" },
  ];

  return (
    <section className="py-10 sm:py-16 bg-[#F7F4EE]" id="quote">
      <div className="wrap">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-6 items-stretch">
          {/* Left Card: Custom Quote Form */}
          <div className="card p-5 sm:p-7 bg-white">
            <h2 className="font-display text-2xl sm:text-3xl font-black tracking-[-0.02em] text-[#1B2420] mb-1">
              Get Your Custom Quote
            </h2>
            <p className="text-xs sm:text-sm text-[#5A655E] mb-4 sm:mb-5">
              Tell us about your plot and project and we&apos;ll get back to you with tailored UK pricing.
            </p>

            {isSubmitted ? (
              <div className="p-6 bg-[#F7F4EE] border border-[#1C3D2E]/25 rounded-xl text-center space-y-3 animate-in fade-in">
                <CheckCircle2 className="w-10 h-10 text-[#1C3D2E] mx-auto" />
                <h3 className="font-display text-lg font-black text-[#1B2420]">
                  Quote Request Received!
                </h3>
                <p className="text-xs sm:text-sm text-[#3E4943] leading-relaxed max-w-sm mx-auto">
                  Thank you! One of our UK modular home specialists will review your specifications and follow up within 24 hours.
                </p>
                <button
                  type="button"
                  onClick={() => setIsSubmitted(false)}
                  className="btn-forest py-2.5 px-5 text-xs font-bold rounded-lg mt-2"
                >
                  Submit Another Project
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3 text-xs sm:text-sm">
                <input
                  type="text"
                  placeholder="Full Name *"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full p-3 sm:p-3.5 border border-[#D5CEC0] rounded-lg bg-white text-[#1B2420] focus:outline-none focus:border-[#1C3D2E] focus:ring-2 focus:ring-[#1C3D2E]/15 transition-all"
                />

                <input
                  type="email"
                  placeholder="Email Address *"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full p-3 sm:p-3.5 border border-[#D5CEC0] rounded-lg bg-white text-[#1B2420] focus:outline-none focus:border-[#1C3D2E] focus:ring-2 focus:ring-[#1C3D2E]/15 transition-all"
                />

                <input
                  type="tel"
                  placeholder="Phone Number *"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full p-3 sm:p-3.5 border border-[#D5CEC0] rounded-lg bg-white text-[#1B2420] focus:outline-none focus:border-[#1C3D2E] focus:ring-2 focus:ring-[#1C3D2E]/15 transition-all"
                />

                <select
                  value={state}
                  onChange={(e) => setState(e.target.value)}
                  className="w-full p-3 sm:p-3.5 border border-[#D5CEC0] rounded-lg bg-white text-[#1B2420] focus:outline-none focus:border-[#1C3D2E] focus:ring-2 focus:ring-[#1C3D2E]/15 transition-all cursor-pointer"
                >
                  <option value="Select UK Region">Select UK Region</option>
                  <option value="South West England">South West England</option>
                  <option value="South East England">South East England</option>
                  <option value="Cotswolds & Midlands">Cotswolds &amp; Midlands</option>
                  <option value="East of England">East of England</option>
                  <option value="Yorkshire & North East">Yorkshire &amp; North East</option>
                  <option value="North West England">North West England</option>
                  <option value="Wales">Wales</option>
                  <option value="Scotland">Scotland</option>
                  <option value="Northern Ireland">Northern Ireland</option>
                </select>

                <select
                  value={homeType}
                  onChange={(e) => setHomeType(e.target.value)}
                  className="w-full p-3 sm:p-3.5 border border-[#D5CEC0] rounded-lg bg-white text-[#1B2420] focus:outline-none focus:border-[#1C3D2E] focus:ring-2 focus:ring-[#1C3D2E]/15 transition-all cursor-pointer"
                >
                  <option value="Select Home Type">Select Home Type</option>
                  <option value="Modular Home">Modular Home</option>
                  <option value="Prefab Home">Prefab Home</option>
                  <option value="Barn Home">Barn Home</option>
                  <option value="House Kit">House Kit</option>
                  <option value="Cabin & Lodge">Cabin &amp; Lodge</option>
                  <option value="Granny Annexe">Granny Annexe</option>
                </select>

                <select
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  className="w-full p-3 sm:p-3.5 border border-[#D5CEC0] rounded-lg bg-white text-[#1B2420] focus:outline-none focus:border-[#1C3D2E] focus:ring-2 focus:ring-[#1C3D2E]/15 transition-all cursor-pointer"
                >
                  <option value="Select Budget">Select Budget (£)</option>
                  <option value="Under £75K">Under £75,000</option>
                  <option value="£75K–£150K">£75,000 – £150,000</option>
                  <option value="£150K–£250K">£150,000 – £250,000</option>
                  <option value="£250K+">£250,000+</option>
                </select>

                <textarea
                  placeholder="Plot postcode, preferred size, planning status, timeline..."
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  className="sm:col-span-2 w-full p-3 sm:p-3.5 border border-[#D5CEC0] rounded-lg bg-white text-[#1B2420] min-h-[90px] focus:outline-none focus:border-[#1C3D2E] focus:ring-2 focus:ring-[#1C3D2E]/15 transition-all resize-y"
                />

                <div className="sm:col-span-2">
                  <label className="flex items-center gap-2 w-full p-2.5 sm:p-3 border border-dashed border-[#D5CEC0] hover:border-[#1C3D2E] rounded-lg cursor-pointer text-xs text-[#5A655E] transition-colors bg-[#F7F4EE]">
                    <UploadCloud className="w-4 h-4 text-[#D4662A] shrink-0" />
                    <span className="truncate">
                      {fileName ? `Attached: ${fileName}` : "Attach Architectural Drawings or Plot Sketch (PDF, JPG, PNG)"}
                    </span>
                    <input
                      type="file"
                      accept=".pdf,.jpg,.jpeg,.png"
                      onChange={handleFileChange}
                      className="hidden"
                    />
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="sm:col-span-2 bg-[#D4662A] hover:bg-[#B9541F] text-white w-full py-3 sm:py-3.5 text-sm font-bold rounded-lg shadow-sm flex items-center justify-center gap-2 transition-all cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Submitting...</span>
                    </>
                  ) : (
                    <span>Request Free Quote →</span>
                  )}
                </button>
              </form>
            )}
          </div>

          {/* Right Card: How It Works */}
          <div className="card p-5 sm:p-7 bg-white flex flex-col justify-between mt-2 sm:mt-0">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-black tracking-[-0.02em] text-[#1B2420] mb-1">
                How It Works
              </h2>
              <p className="text-xs sm:text-sm text-[#5A655E] mb-4 sm:mb-6">
                A simple, transparent process from planning permission to move-in day.
              </p>

              {/* 5 Steps Numbered Process Grid */}
              <div className="grid grid-cols-2 xs:grid-cols-3 sm:grid-cols-5 gap-2.5 mt-2 sm:mt-4">
                {steps.map((st) => (
                  <div key={st.num} className="text-center p-3 sm:p-2.5 bg-[#F7F4EE] rounded-xl border border-[#E5DFD3] hover:border-[#1C3D2E]/40 transition-colors">
                    <div className="w-[36px] sm:w-[38px] h-[36px] sm:h-[38px] rounded-full bg-[#1C3D2E] text-white flex items-center justify-center font-black text-xs sm:text-sm mx-auto mb-2 shadow-xs">
                      {st.num}
                    </div>
                    <h3 className="font-sans block text-xs sm:text-sm font-black text-[#1B2420] m-0">
                      {st.title}
                    </h3>
                    <p className="text-[10px] sm:text-[11px] text-[#5A655E] mt-0.5 mb-0 font-medium">
                      {st.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Supporting Trust Note */}
            <div className="p-4 bg-[#1C3D2E] text-white rounded-xl mt-5 sm:mt-6 space-y-1">
              <div className="text-[11px] sm:text-xs font-extrabold text-[#F7F4EE] uppercase tracking-wider">
                Turnkey UK Project Delivery
              </div>
              <p className="text-[11px] sm:text-xs text-white/80 leading-relaxed m-0">
                From initial plot appraisal and UK Building Regulations sign-off to precision factory fabrication and crane assembly on your foundations.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
