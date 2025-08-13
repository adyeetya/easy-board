"use client";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { motion } from "framer-motion";
import { Contact, FileText, Signature, Upload, Users, Bell, CheckCircle, BookUser, ListChecks, FileSymlink, DollarSign, ScanEye, Stethoscope, Camera, PencilRuler, UserPlus } from "lucide-react";
import WaitlistForm from "./components/WaitlistForm";
import { useState } from "react";
// Stats & other arrays as before...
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
      <nav className="flex items-center justify-between px-24 py-2 border-b border-gray-800 bg-[rgba(18,20,48,0.95)] z-10 sticky top-0">
        {/* "EasyBoard" scrolls to top */}
        <a href="#" className="text-2xl font-extrabold tracking-tight text-sky-400 select-none">ezonboard</a>
        <ul className="hidden md:flex gap-8 text-sm font-medium">
          <li>
            <a href="#features" className="hover:text-sky-300 transition">Features</a>
          </li>
          <li>
            <a href="#pricing" className="hover:text-sky-300 transition">Pricing</a>
          </li>
          <li>
            <a href="#who" className="hover:text-sky-300 transition">Who it’s for</a>
          </li>
          <li>
            <a href="#how" className="hover:text-sky-300 transition">How we work</a>
          </li>
          {/* Contact Us link */}
          <li>
            <a
              href="mailto:hellotriptribe@gmail.com"
              className="hover:text-sky-300 transition"
            >
              Contact Us
            </a>
          </li>
        </ul>
      </nav>

      {/* HERO */}
      <section
        className="relative min-h-screen overflow-x-clip pb-2 flex items-stretch"
        id="top"
      >
        {/* Animated background shape */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.1 }}
          transition={{ duration: 0.9, delay: 0.25 }}
          className="absolute -top-24 left-1/2 -translate-x-1/2 w-[700px] h-[420px] bg-gradient-to-r from-sky-500 to-sky-300 rounded-full blur-3xl"
          aria-hidden
        />
        <div className="relative z-10 flex flex-col md:flex-row justify-between w-full max-w-6xl mx-auto px-4 py-8 gap-4">
          {/* LEFT SIDE: headline, tagline, features, form */}
          <motion.div
            initial={{ x: -25, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.7 }}
            className="flex-1 flex md:w-1/2 flex-col justify-center min-h-[430px] md:min-h-[460px] "
          >
            <h1 className="text-3xl  md:text-5xl font-extrabold leading-tight tracking-tight text-sky-300 mb-2 drop-shadow">
              Modern Client Onboarding.<br className="hidden md:block" />
              <span className="text-gray-100">Built for Small Business.</span>
            </h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.18 }}
              className="text-gray-200 text-sm mb-4 md:mb-5 max-w-md"
            >
              Automate forms, e-signatures, and document collection in one elegant dashboard—so you look professional and onboard clients at lightning speed.
            </motion.p>

            {/* Bullet points */}
            <ul className="mb-4 grid gap-2 text-sm text-gray-200 md:grid-cols-2">
              <li className="flex gap-2 items-start">
                <span className="pt-0.5">
                  {/* Check icon SVG */}
                  <Users className="w-4 h-4 text-sky-400" />
                </span>
                <span><b>All Clients in One Place</b></span>
              </li>
              <li className="flex gap-2 items-start">
                <span className="pt-0.5">
                  {/* Reminder icon */}
                  <Bell className="w-4 h-4 text-sky-400" />
                </span>
                <span><b>Automated Reminders</b></span>
              </li>
              <li className="flex gap-2 items-start">
                <span className="pt-0.5">
                  {/* Document icon */}
                  <FileText className="w-4 h-4 text-sky-400" />
                </span>
                <span><b>Easy Document Access</b></span>
              </li>
              <li className="flex gap-2 items-start">
                <span className="pt-0.5">

                  {/* Dashboard/track icon */}
                  <CheckCircle className="w-4 h-4 text-sky-400" />
                </span>
                <span><b>Track Progress Instantly</b></span>
              </li>
            </ul>
            {/* Waitlist/Early Access Form */}
            <WaitlistForm />
            <p className="text-xs mt-2 text-gray-500">
              No spam. We’ll let you know when it’s live.
            </p>
          </motion.div>
          {/* RIGHT SIDE: Dashboard image/animation */}
          <motion.div
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="md:w-1/2 w-full flex items-center justify-center"
          >
            <div className="w-[340px] h-[220px] bg-gray-800 rounded-xl flex items-center justify-center border border-gray-700 text-gray-400 text-sm">
              <img src="/demo.png" alt="demo" />
            </div>
          </motion.div>
        </div>
      </section>


      <main className="max-w-4xl mx-auto px-4 flex flex-col gap-16 py-6">
        {/* FEATURES / PROBLEM & SOLUTION */}
        <section id="features" className="mb-2 text-center pt-12">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-xl md:text-2xl font-semibold text-sky-400 mb-2 tracking-tight"
          >
            Why Most Small Teams Struggle with Client Onboarding
          </motion.h2>
          <p className="text-gray-300 max-w-2xl mx-auto mb-2">
            Small businesses spend hours collecting forms, signatures, and client documents, causing lost time, client confusion, and untracked tasks.
            <span className="block font-semibold text-sky-400 mt-2">
              We let you automate the whole journey. Send beautiful forms, get e-signatures, safely collect files, and remind clients automatically—zero email chasing.
            </span>
          </p>
          {/* General Stats */}
          <motion.h3
            initial={{ y: 25, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-sky-400 font-semibold text-lg text-center mb-8 mt-14"
          >
            Small Teams, Big Results
          </motion.h3>
          <div className="flex flex-col md:flex-row justify-center gap-7 text-center">
            {stats.map(({ label, value }, idx) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, scale: 0.85 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 * idx, duration: 0.6, type: "spring" }}
                className="bg-gray-800 rounded-2xl p-6 shadow-sm flex-1"
              >
                <span className="text-4xl font-extrabold text-sky-300">{value}</span>
                <p className="mt-2 text-gray-300 font-medium text-base">{label}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* CHART */}
        <section>
          <h3 className="text-sky-300 font-semibold mb-4 text-center">Onboardings Over Time</h3>
          <div className="bg-gray-800 rounded-lg p-6 shadow-sm max-w-lg mx-auto">
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="2 2" stroke="#262f42" />
                <XAxis dataKey="name" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip contentStyle={{ backgroundColor: "#1e293b", border: "none", color: "#fff" }} />
                <Bar dataKey="onboarded" fill="#38bdf8" radius={[5, 5, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
            <p className="mt-3 text-gray-400 text-xs text-center">
              Track how your team’s onboarding volume improves, month by month.
            </p>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section id="how" className="pt-12">
          <h3 className="text-sky-400 font-semibold mb-6 text-center text-2xl tracking-tight">
            How Onboarding Works for Your Industry
          </h3>
          {/* Industry selector */}
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            {Object.keys(industrySteps).map(ind => (
              <button
                key={ind}
                className={`px-4 py-2 rounded text-sm font-bold ${activeIndustry === ind
                  ? "bg-sky-500 text-white"
                  : "bg-gray-900 text-sky-300 border border-sky-800"
                  } transition`}
                onClick={() => setActiveIndustry(ind)}
              >
                {ind}
              </button>
            ))}
          </div>
          <div className="flex flex-col md:flex-row gap-8 justify-between max-w-4xl mx-auto">
            {industrySteps[activeIndustry].map((step, idx) => {
              // Always create Icon variable and render <Icon />
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 * idx, duration: 0.5 }}
                  className="flex-1 flex flex-col items-center md:px-4"
                >
                  <div className="mb-2">
                    <Icon className="w-8 h-8 text-sky-400" />
                  </div>
                  <div className="font-semibold text-sky-300 mb-1 text-center">{step.title}</div>
                  <div className="text-gray-300 text-sm text-center">{step.desc}</div>
                </motion.div>
              );
            })}
          </div>
        </section>



        {/* BUSINESS TYPES */}
        <section id="who" className="pt-12">
          <h3 className="text-sky-400 font-semibold mb-5 text-center text-lg">Who Can Benefit?</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {businessTypes.map(({ title, desc }) => (
              <div key={title} className="bg-gray-800 rounded-xl p-5 shadow-sm">
                <p className="font-semibold text-sky-300 mb-1">{title}</p>
                <p className="text-gray-300 text-sm">{desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* PRICING */}
        <section id="pricing" className="pt-12">
          <h3 className="text-sky-400 font-semibold mb-4 text-center text-lg">Simple, Affordable Pricing</h3>
          <div className="flex flex-col md:flex-row gap-6 justify-center items-start">
            {/* Free */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="flex-1 bg-gray-800 rounded-xl p-6 shadow"
            >
              <p className="font-bold text-xl text-sky-300 mb-1">Free</p>
              <p className="text-4xl font-bold text-sky-400 mb-2">$0</p>
              <ul className="text-left text-sm mb-4 list-disc list-inside text-gray-400">
                <li>Up to 5 active onboardings/month</li>
                <li>Email reminders, dashboard</li>
                <li>Basic form builder</li>
              </ul>
            </motion.div>
            {/* Paid */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="flex-1 bg-gray-800 rounded-xl p-6 shadow border-2 border-sky-500"
            >
              <p className="font-bold text-xl text-sky-400 mb-1">Pro</p>
              <p className="text-4xl font-bold text-sky-300 mb-2">$11<span className="text-base text-gray-400">/mo</span></p>
              <ul className="text-left text-sm mb-4 list-disc list-inside text-gray-400">
                <li>Unlimited onboardings</li>
                <li>File uploads & e-signatures</li>
                <li>Custom branding & advanced forms</li>
                <li>Integrations (Whatsapp, Zapier, QuickBooks, etc.)</li>
                <li>Priority support</li>
              </ul>
            </motion.div>
          </div>
        </section>

        {/* WATCHLIST / EARLY ACCESS bottom */}
        <section className="text-center max-w-md mx-auto bg-gray-800 rounded-xl p-6 mt-10 shadow">
          <h3 className="text-sky-300 font-medium mb-2 text-lg">Get Early Access</h3>
          <WaitlistForm />
          <p className="text-xs mt-2 text-gray-500">
            No spam. We’ll let you know when it’s live.
          </p>
        </section>
      </main>

      <footer className="bg-gray-900 border-t border-gray-800 text-gray-400 py-5 text-center text-sm mt-14">
        &copy; {new Date().getFullYear()} ezonboard.com. Built for small business. Easy, fast, paperless!
      </footer>
    </div>
  );
}
