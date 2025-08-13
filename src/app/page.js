"use client";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { motion } from "framer-motion";
import {
  Contact, FileText, Signature, Upload, Users, Bell, CheckCircle,
  BookUser, ListChecks, FileSymlink, DollarSign, ScanEye, Stethoscope,
  Camera, PencilRuler, UserPlus
} from "lucide-react";
import WaitlistForm from "./components/WaitlistForm";
import { useState } from "react";
import Navbar from "./components/Navbar";

const stats = [
  { label: "Hours saved/month", value: 120 },
  { label: "Clients onboarded", value: 460 },
  { label: "Faster onboarding", value: "70%" },
];

const chartData = [
  { name: "Jan", onboarded: 10 },
  { name: "Feb", onboarded: 23 },
  { name: "Mar", onboarded: 40 },
  { name: "Apr", onboarded: 52 },
  { name: "May", onboarded: 76 },
];

const businessTypes = [
  { title: "Law Firms & Legal Professionals", desc: "Collect retainer agreements, IDs, and case details easily." },
  { title: "Accountants & Tax Advisors", desc: "Gather documents, engagement letters, and signatures for compliance." },
  { title: "Gyms & Fitness Studios", desc: "Onboard new members, get waivers signed, and store health questionnaires." },
  { title: "Creative Agencies", desc: "Collect briefs, assets, and contracts without endless emails." },
  { title: "Consultants & Coaches", desc: "Gather intake forms, NDAs, and e-sign approvals smoothly." },
  { title: "Real Estate", desc: "Speed up onboarding, disclosure signing, and KYC collection." },
  { title: "Clinics & Wellness", desc: "Manage patient intake, consent forms, and health info securely." },
];

const industrySteps = {
  "Law Firms & Legal Professionals": [
    { icon: Contact, title: "Client Intake", desc: "Send secure client intake and KYC form." },
    { icon: FileText, title: "Collect Documents", desc: "Gather IDs, legal case docs, and retainer agreements." },
    { icon: Signature, title: "Get E-Signatures", desc: "E-sign client engagement or fee letters." },
    { icon: CheckCircle, title: "Track & Start", desc: "Client is fully compliant—case can begin!" },
  ],
  "Accountants & Tax Advisors": [
    { icon: FileText, title: "Request Info", desc: "Send checklist for financials, tax IDs, previous returns." },
    { icon: Upload, title: "Clients Upload Files", desc: "Documents delivered to your portal securely." },
    { icon: Signature, title: "Digitally Sign Agreements", desc: "Collect engagement/power of attorney signatures fast." },
    { icon: ListChecks, title: "Dashboard Complete", desc: "See at-a-glance which clients are ready!" },
  ],
  "Gyms & Fitness Studios": [
    { icon: UserPlus, title: "Member Joins", desc: "Send onboarding form with contact & health info." },
    { icon: FileSymlink, title: "Health Questionnaire", desc: "Member completes digital PAR-Q and consents." },
    { icon: Signature, title: "E-Sign Waiver", desc: "Waiver and gym T&C signed in seconds." },
    { icon: CheckCircle, title: "Welcome & Go!", desc: "Readiness confirmed; send schedule or access code." },
  ],
  "Creative Agencies": [
    { icon: BookUser, title: "Brand/Project Intake", desc: "Send project or brand questionnaire to your client." },
    { icon: Upload, title: "Upload Assets", desc: "Client submits logos, images, and copy." },
    { icon: Signature, title: "Contract E-Signature", desc: "Secure digital contract—no emails needed." },
    { icon: ListChecks, title: "Kickoff & Track", desc: "Project is auto-tracked from the dashboard." },
  ],
  "Consultants & Coaches": [
    { icon: BookUser, title: "Discovery Form", desc: "Collect client goals and expectations online." },
    { icon: PencilRuler, title: "Scope Approval", desc: "Set deliverables—client reviews in-app." },
    { icon: Signature, title: "Agreement Signature", desc: "Digital signature on engagement letter or NDA." },
    { icon: CheckCircle, title: "Automated Kickoff", desc: "Kickoff notification and links sent automatically." },
  ],
  "Real Estate": [
    { icon: Contact, title: "Buyer/Seller Form", desc: "Secure ID & property info collection." },
    { icon: ScanEye, title: "Verification Upload", desc: "Upload KYC, title, and property documents easily." },
    { icon: Signature, title: "Sign Disclosures", desc: "Digitally sign disclosure or listing forms." },
    { icon: ListChecks, title: "Track & Close", desc: "Instant dashboard—status and reminders built-in." },
  ],
  "Clinics & Wellness": [
    { icon: Stethoscope, title: "Patient Intake", desc: "Secure digital health/history form." },
    { icon: FileText, title: "Insurance & ID Upload", desc: "Collect insurance, ID, and consent forms." },
    { icon: Signature, title: "Consent E-Sign", desc: "eSign HIPAA or GDPR/consent online." },
    { icon: CheckCircle, title: "Ready for First Visit", desc: "No paper, nothing missing—visit can proceed." },
  ],
  "Event Planners & Photographers": [
    { icon: Camera, title: "Booking Form", desc: "Collect event date, preferences, and details." },
    { icon: Upload, title: "Info/Assets Upload", desc: "Client uploads inspiration, references, or shotlist." },
    { icon: Signature, title: "Sign Contract", desc: "Booking and payment agreement e-signed." },
    { icon: DollarSign, title: "Payment & Plan", desc: "Deposit/payment auto-tracked—client ready for event." },
  ],
  "Small B2B Service Providers": [
    { icon: Contact, title: "Client Details", desc: "Send easy onboarding link for business info." },
    { icon: FileText, title: "Document Upload", desc: "Collect contracts, licenses, or agreements online." },
    { icon: Signature, title: "Get Digital Signature", desc: "Agreements and SLAs signed in-app." },
    { icon: ListChecks, title: "Track & Handoff", desc: "Dashboard tracks everything—handover is seamless." },
  ],
};

export default function Home() {
  const [activeIndustry, setActiveIndustry] = useState("Law Firms & Legal Professionals");

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100 font-sans scroll-smooth">
      {/* NAVBAR */}
      <Navbar />

      {/* HERO SECTION */}
      <section className="relative flex flex-col md:flex-row items-center justify-between w-full max-w-6xl mx-auto px-4 py-10">
        <motion.div
          initial={{ x: -20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.7 }}
          className="flex-1 text-center md:text-left"
        >
          <h1 className="text-2xl sm:text-3xl md:text-5xl font-extrabold leading-tight text-sky-300">
            Modern Client Onboarding.<br className="hidden md:block" />
            <span className="text-gray-100">Built for Small Business.</span>
          </h1>
          <p className="text-gray-200 text-sm sm:text-base mt-3 max-w-lg mx-auto md:mx-0">
            Automate forms, e-signatures, and document collection in one elegant dashboard—so you look professional and onboard clients quickly.
          </p>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2 text-sm text-gray-200 max-w-xs mx-auto md:mx-0">
            <li className="flex items-center gap-2"><Users className="w-4 h-4 text-sky-400" /> <b>All Clients in One Place</b></li>
            <li className="flex items-center gap-2"><Bell className="w-4 h-4 text-sky-400" /> <b>Automated Reminders</b></li>
            <li className="flex items-center gap-2"><FileText className="w-4 h-4 text-sky-400" /> <b>Easy Document Access</b></li>
            <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-sky-400" /> <b>Track Progress</b></li>
          </ul>
          <div className="mt-4">
            <WaitlistForm />
            <p className="text-xs mt-2 text-gray-500">No spam. We&apos;ll let you know when it’s live.</p>
          </div>
        </motion.div>

        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-8 md:mt-0 md:w-1/2 flex justify-center"
        >
          <div className="w-full max-w-xs bg-gray-800 rounded-xl border border-gray-700 flex items-center justify-center">
            <img src="/demo.png" alt="demo" className="w-full h-auto rounded-xl" />
          </div>
        </motion.div>
      </section>

      <main className="px-4 flex flex-col gap-14">
        {/* FEATURES */}
        <section id="features" className="text-center">
          <motion.h2 className="text-lg sm:text-xl md:text-2xl font-semibold text-sky-400 mb-4">
            Why Most Small Teams Struggle with Client Onboarding
          </motion.h2>
          <p className="text-gray-300 text-sm sm:text-base max-w-2xl mx-auto">
            Small businesses spend hours collecting forms, signatures, and documents...
          </p>

          {/* Stats */}
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {stats.map(({ label, value }, idx) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, scale: 0.85 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="bg-gray-800 rounded-xl p-6 text-center"
              >
                <span className="text-3xl sm:text-4xl font-bold text-sky-300">{value}</span>
                <p className="mt-2 text-gray-300 text-sm">{label}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* CHART */}
        <section>
          <h3 className="text-center text-sky-300 font-semibold mb-4">Onboardings Over Time</h3>
          <div className="bg-gray-800 rounded-lg p-4 w-full max-w-md mx-auto">
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="2 2" stroke="#262f42" />
                <XAxis dataKey="name" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip contentStyle={{ backgroundColor: "#1e293b", color: "#fff" }} />
                <Bar dataKey="onboarded" fill="#38bdf8" radius={[5, 5, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section id="how">
          <h3 className="text-sky-400 text-center text-lg sm:text-xl font-semibold mb-6">
            How Onboarding Works for Your Industry
          </h3>
          <div className="flex flex-wrap justify-center gap-2">
            {Object.keys(industrySteps).map((ind) => (
              <button
                key={ind}
                onClick={() => setActiveIndustry(ind)}
                className={`px-3 py-1.5 text-xs sm:text-sm rounded font-bold ${activeIndustry === ind ? "bg-sky-500 text-white" : "bg-gray-900 text-sky-300 border border-sky-800"
                  }`}
              >
                {ind}
              </button>
            ))}
          </div>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {industrySteps[activeIndustry].map((step, idx) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.title}
                  className="bg-gray-800 rounded-lg p-4 flex flex-col items-center text-center"
                >
                  <Icon className="w-8 h-8 text-sky-400 mb-2" />
                  <div className="font-semibold text-sky-300">{step.title}</div>
                  <div className="text-gray-300 text-sm">{step.desc}</div>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* BUSINESS TYPES */}
        <section id="who">
          <h3 className="text-sky-400 text-center font-semibold mb-5">Who Can Benefit?</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {businessTypes.map(({ title, desc }) => (
              <div key={title} className="bg-gray-800 rounded-xl p-4">
                <p className="font-semibold text-sky-300">{title}</p>
                <p className="text-gray-300 text-sm">{desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* PRICING */}
        <section id="pricing" className="text-center">
          <h3 className="text-sky-400 font-semibold mb-4">Simple, Affordable Pricing</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="bg-gray-800 rounded-xl p-6">
              <p className="font-bold text-xl text-sky-300">Free</p>
              <p className="text-3xl font-bold text-sky-400">$0</p>
              <ul className="text-left text-sm list-disc list-inside text-gray-400">
                <li>Up to 5 active onboardings/month</li>
                <li>Email reminders, dashboard</li>
                <li>Basic form builder</li>
              </ul>
            </div>
            <div className="bg-gray-800 rounded-xl p-6 border-2 border-sky-500">
              <p className="font-bold text-xl text-sky-400">Pro</p>
              <p className="text-3xl font-bold text-sky-300">$11<span className="text-base text-gray-400">/mo</span></p>
              <ul className="text-left text-sm list-disc list-inside text-gray-400">
                <li>Unlimited onboardings</li>
                <li>File uploads & e-signatures</li>
                <li>Custom branding</li>
                <li>Integrations</li>
                <li>Priority support</li>
              </ul>
            </div>
          </div>
        </section>

        {/* EARLY ACCESS */}
        <section className="text-center bg-gray-800 rounded-xl p-6">
          <h3 className="text-sky-300 font-medium mb-2">Get Early Access</h3>
          <WaitlistForm />
          <p className="text-xs mt-2 text-gray-500">No spam. We’ll let you know when it’s live.</p>
        </section>
      </main>

      <footer className="bg-gray-900 border-t border-gray-800 text-gray-400 py-5 text-center text-xs mt-14">
        &copy; {new Date().getFullYear()} ezonboard.com. Easy, fast, paperless!
      </footer>
    </div>
  );
}
