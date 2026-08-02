import { motion } from "framer-motion";
import {
  Building2,
  FilePenLine,
  Landmark,
  Scale,
  SearchCheck,
  ShieldCheck,
} from "lucide-react";

const whatsappLink = "https://wa.me/919879585818";

const serviceCategories = [
  {
    title: "Property & Real Estate Documentation",
    icon: Scale,
    services: [
      "Sale Deed: Drafting and registration of complete legal property sale instruments.",
      "Agreement to Sell: Legal drafting of preliminary sale agreements/Banakhat.",
      "Gift Deed: Official drafting and registration of unconditional property gift deeds.",
      "Partition Deed: Legal partition and distribution of joint family or co-owned properties.",
      "Rectification / Correction Deed: Legal rectification of errors in previously registered documents.",
    ],
  },
  {
    title: "Title Verification & Due Diligence",
    icon: SearchCheck,
    services: [
      "Property Title Verification: Complete legal examination to certify clear and marketable titles.",
      "Legal Scrutiny Report (LSR): Comprehensive property document scrutiny and report preparation.",
      "Search Report & Index Copy: 30-year revenue and registry search reports with Index copies.",
    ],
  },
  {
    title: "Banking & Mortgage Legal Services",
    icon: Landmark,
    services: [
      "Mortgage Deed (MODTD): Legal execution of mortgage deeds for bank and financial institutions.",
      "Release Deed / Reconveyance Deed: Execution of release deeds to discharge bank charges upon loan repayment.",
      "Bank Loan Documentation: End-to-end legal clearance and paper processing for loan approval.",
      "Legal Opinion: Professional legal opinion and title clearance certificates for banks.",
    ],
  },
  {
    title: "General Legal Drafting & Affidavits",
    icon: FilePenLine,
    services: [
      "Will Drafting & Registration: Drafting and official registration of Last Will and Testaments.",
      "Power of Attorney (POA): Special and General Power of Attorney drafting for property/business operations.",
      "Affidavits & Declarations: Custom drafting for various legal and statutory affidavits.",
      "Indemnity Bond: Drafting of legal indemnity bonds for loss compensation guarantees.",
      "Notice Drafting: Drafting and serving formal Legal Notices for disputes.",
    ],
  },
  {
    title: "Revenue & Registration Assistance",
    icon: Building2,
    services: [
      "Property Registration Assistance: Complete guidance and representation at the Sub-Registrar Office (SRO).",
      "Jantri Valuation & Stamp Duty Calculation: Accurate government Jantri valuation and Stamp Duty assessment.",
      "Revenue & Mutation Documentation: Documentation for legal name entries in revenue records (7/12, 8-A, Mutation entries).",
    ],
  },
] as const;

const contactInfo = [
  {
    label: "Office Address",
    value:
      "FF/15, Pratham Square Complex, Sahkari Jin Road, Himatnagar - 383001, Gujarat, India.",
  },
  { label: "Mobile No.", value: "+91 98795 85818" },
  { label: "Email ID", value: "shroff.vijay@yahoo.in" },
];

export default function App() {
  return (
    <div className="bg-slate-950 text-amber-50">
      <section className="relative isolate flex min-h-screen items-center overflow-hidden">
        <motion.img
          src="/images/legal-hero.jpg"
          alt="Law office with legal books and scales of justice"
          className="absolute inset-0 h-full w-full object-cover"
          initial={{ scale: 1.08 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.3, ease: "easeOut" }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/75 to-slate-900/65" />

        <motion.header
          className="absolute top-0 z-20 w-full"
          initial={{ y: -24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-5 md:px-10">
            <p className="text-sm tracking-[0.22em] text-amber-200/95">ADV. VIJAY SHROFF</p>
            <a
              href={whatsappLink}
              target="_blank"
              rel="noreferrer"
              className="rounded-sm border border-amber-300/85 px-4 py-2 text-sm font-medium text-amber-100 transition hover:bg-amber-300/10"
            >
              Book Consultation
            </a>
          </div>
        </motion.header>

        <motion.div
          className="relative z-10 mx-auto w-full max-w-6xl px-6 pt-28 pb-16 md:px-10"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2 }}
        >
          <ShieldCheck className="mb-8 h-11 w-11 text-amber-300" />
          <p className="mb-4 text-sm tracking-[0.18em] text-amber-200/95">ADVOCATE & LEGAL CONSULTANT</p>
          <h1 className="max-w-3xl text-4xl font-semibold tracking-wide text-amber-100 md:text-6xl">
            ADV. VIJAY SHROFF
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-slate-200 md:text-xl">
            Your Legal Partner in Every Step | Justice • Integrity • Trust
          </p>
          <motion.a
            href={whatsappLink}
            target="_blank"
            rel="noreferrer"
            className="mt-10 inline-flex items-center border border-amber-300 bg-amber-300/10 px-7 py-3 text-base font-medium text-amber-100 transition hover:bg-amber-300/20"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
          >
            Book Consultation
          </motion.a>
        </motion.div>
      </section>

      <section className="border-y border-amber-400/30 bg-slate-900 px-6 py-14 md:px-10">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-2xl font-semibold tracking-wide text-amber-200">Contact & Office Information</h2>
          <p className="mt-2 max-w-2xl text-slate-300">Direct support for documentation, legal scrutiny, and registration assistance.</p>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {contactInfo.map((item) => (
              <div key={item.label} className="border border-amber-300/30 p-5">
                <p className="text-sm tracking-[0.12em] text-amber-200/90">{item.label}</p>
                <p className="mt-2 text-slate-100">{item.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-16 md:px-10">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-2xl font-semibold tracking-wide text-amber-200">Practice Areas & Services Catalog</h2>
          <p className="mt-2 max-w-3xl text-slate-300">
            Complete legal drafting, title verification, banking documentation, and property registration support.
          </p>

          <div className="mt-10 grid gap-7 md:grid-cols-2 xl:grid-cols-3">
            {serviceCategories.map((category, index) => {
              const Icon = category.icon;

              return (
                <motion.article
                  key={category.title}
                  className="flex h-full flex-col border border-amber-300/35 bg-slate-900/55 p-6"
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55, delay: index * 0.08 }}
                >
                  <div className="mb-5 flex items-center gap-3 text-amber-200">
                    <Icon className="h-6 w-6" />
                    <h3 className="text-lg font-semibold">{category.title}</h3>
                  </div>

                  <ul className="space-y-3 text-sm leading-relaxed text-slate-100">
                    {category.services.map((service) => (
                      <li key={service} className="border-l-2 border-amber-200/35 pl-3">
                        {service}
                      </li>
                    ))}
                  </ul>

                  <motion.a
                    href={whatsappLink}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-6 inline-flex w-fit border border-amber-300 px-4 py-2 text-sm font-medium text-amber-100 transition hover:bg-amber-300/15"
                    whileHover={{ x: 2 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Enquire Now
                  </motion.a>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      <footer className="border-t border-amber-300/30 bg-slate-900 px-6 py-10 md:px-10">
        <div className="mx-auto max-w-6xl">
          <p className="text-base text-slate-100">
            This website provides professional legal documentation and consultancy services with complete accuracy,
            confidentiality, and integrity.
          </p>
          <p className="mt-4 text-sm tracking-[0.14em] text-amber-200/90">
            INTEGRITY • CONFIDENTIALITY • PROFESSIONALISM • COMMITMENT
          </p>
        </div>
      </footer>
    </div>
  );
}
