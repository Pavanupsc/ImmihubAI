"use client";

import { useMemo, useState } from "react";
import { AnimatedSection } from "@/components/ui";
import { colors, layout } from "@/lib/design-tokens";

type FaqItem = { id: string; q: string; a: string };
type FaqSection = { id: string; title: string; items: FaqItem[] };

function FaqAccordionCard({
  item,
  isOpen,
  onToggle,
}: {
  item: FaqItem;
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <div
      style={{
        background: colors.white,
        border: `1px solid ${isOpen ? "rgba(79, 158, 214, 0.55)" : colors.border}`,
        borderRadius: 14,
        boxShadow: isOpen ? "0 10px 28px rgba(26, 35, 50, 0.08)" : "none",
        overflow: "hidden",
        transition: "box-shadow 0.18s ease, border-color 0.18s ease",
      }}
    >
      <button
        type="button"
        onClick={onToggle}
        style={{
          width: "100%",
          display: "flex",
          alignItems: "center",
          gap: 12,
          padding: "14px 16px",
          background: "transparent",
          border: "none",
          cursor: "pointer",
          textAlign: "left",
          minWidth: 0,
        }}
        aria-expanded={isOpen}
      >
        <div style={{ flex: "1 1 auto", minWidth: 0 }}>
          <div
            style={{
              fontFamily: "'Source Sans 3', sans-serif",
              fontSize: 15,
              fontWeight: 800,
              color: colors.textDark,
              lineHeight: 1.35,
              overflowWrap: "break-word",
              wordBreak: "normal",
            }}
          >
            {item.q}
          </div>
        </div>

        <span
          aria-hidden
          style={{
            width: 28,
            height: 28,
            borderRadius: 10,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: colors.textMuted,
            flexShrink: 0,
            transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
            transition: "transform 0.18s ease",
          }}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path
              d="M6 9l6 6 6-6"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </button>

      <div
        style={{
          maxHeight: isOpen ? "520px" : 0,
          overflow: "hidden",
          transition: "max-height 0.26s ease",
        }}
      >
        <div
          style={{
            borderTop: `1px solid ${colors.border}`,
            padding: "12px 16px 16px",
          }}
        >
          <p
            style={{
              margin: 0,
              fontFamily: "'Source Sans 3', sans-serif",
              color: colors.gray600,
              fontSize: 15,
              lineHeight: 1.75,
            }}
          >
            {item.a}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function FaqsPage() {
  const sections: FaqSection[] = useMemo(
    () => [
      {
        id: "about",
        title: "About ImmiHub",
        items: [
          {
            id: "about-q1",
            q: "What is ImmiHub?",
            a: "ImmiHub is a mobile app where H-1B visa holders can store their immigration documents, pull expiry dates from them automatically, and get reminders before anything expires. Think of it as one place for your Passport, I-797, I-94, Visa Stamp, and EAD instead of digging through old emails and phone photos.",
          },
          {
            id: "about-q2",
            q: "Who is ImmiHub for?",
            a: "Right now, ImmiHub is for H-1B visa holders living in the US. We're working on adding more visa types, but H-1B is the focus for this first version.",
          },
          {
            id: "about-q3",
            q: "What documents does ImmiHub support?",
            a: "You can upload 7 document types. Five of them get full expiry tracking and reminders: Passport, I-94, I-797 Approval Notice, Visa Stamp, and Spouse EAD. The other two, Employment Letters and Other Documents, are stored securely but don't have expiry dates to track.",
          },
          {
            id: "about-q4",
            q: "Is ImmiHub free?",
            a: "Yes, completely free for individual users. No hidden fees, no premium tiers. We don't think anyone should have to pay to keep track of their own immigration deadlines.",
          },
          {
            id: "about-q5",
            q: "Is ImmiHub affiliated with USCIS or any government agency?",
            a: "No. ImmiHub is an independent app built by immigrants, for immigrants. We have no connection to USCIS, DHS, or any government agency. We don't report anything to anyone.",
          },
        ],
      },
      {
        id: "security",
        title: "Security & Privacy",
        items: [
          {
            id: "security-q6",
            q: "How is my data stored?",
            a: "Your documents are stored on AWS cloud servers in the United States. Everything is encrypted, both when it's sitting in storage and when it's being transferred. Only you can access your files through your authenticated account.",
          },
          {
            id: "security-q7",
            q: "Can ImmiHub employees see my documents?",
            a: "No. Your documents are encrypted and tied to your account. Nobody on our team can open, view, or read what you upload.",
          },
          {
            id: "security-q8",
            q: "Does ImmiHub collect biometric or financial data?",
            a: "No. We don't collect fingerprints, face scans, bank details, or location data. The only info we store is your name, email, phone number, visa type, and whatever documents you choose to upload.",
          },
          {
            id: "security-q9",
            q: "Can I delete my account and all data?",
            a: "Yes. If you want out, email support@immihub.ai and we'll delete your account and everything connected to it. Nothing gets kept after deletion.",
          },
          {
            id: "security-q10",
            q: "Does ImmiHub sell my data?",
            a: "No. We don't sell your data and never will. The only third parties that touch your data are AWS (where your files are hosted) and Firebase (for push notifications), and that's purely to make the app work.",
          },
        ],
      },
      {
        id: "features",
        title: "Features & Usage",
        items: [
          {
            id: "features-q11",
            q: "How does OCR date extraction work?",
            a: "You take a photo of your document or pick one from your gallery. Our system reads the text and pulls out the expiry dates automatically. Before anything gets saved, you see the dates on screen and confirm they're correct. If the scan gets something wrong, you can fix it right there.",
          },
          {
            id: "features-q12",
            q: "What reminders will I receive?",
            a: "You get two reminders per document: one at 6 months before expiry and another at 3 months. Both come as a push notification and an email, so you won't miss them even if you skip one.",
          },
          {
            id: "features-q13",
            q: "Can I use ImmiHub for my spouse's documents?",
            a: "If your spouse has an H-4 EAD, yes. During setup, select \"Have Dependents\" as one of your goals and the Spouse EAD document type will appear throughout the app. Separate family profiles with their own logins are something we're planning for a future version.",
          },
          {
            id: "features-q14",
            q: "What if my document is already expired?",
            a: "You can still upload it. The app will flag it as expired and keep it stored in your vault, but it won't create reminders since the date has already passed. Useful if you just want everything in one place for your records.",
          },
          {
            id: "features-q15",
            q: "What happens if OCR reads the wrong date?",
            a: "Nothing bad happens. You always see the extracted dates before they're saved, and you can edit them right there if something looks off. No reminders get created until you hit confirm.",
          },
        ],
      },
    ],
    []
  );

  const [openId, setOpenId] = useState<string | null>(sections[0]?.items[0]?.id ?? null);

  return (
    <div style={{ paddingTop: "80px" }}>
      {/* ── Hero ──────────────────────────────────────────────────── */}
      <section style={{ padding: `100px ${layout.pagePaddingX} 56px`, background: colors.bluePale }}>
        <div style={{ maxWidth: "760px", margin: "0 auto", textAlign: "center" }}>
          <AnimatedSection>
            <p
              style={{
                fontFamily: "'Source Sans 3', sans-serif",
                fontSize: 12,
                fontWeight: 800,
                color: colors.brandPrimary,
                textTransform: "uppercase",
                letterSpacing: "3px",
                marginBottom: 12,
              }}
            >
              FAQs
            </p>
            <h1
              style={{
                fontFamily: "'Satoshi', sans-serif",
                fontSize: "clamp(32px, 5vw, 46px)",
                fontWeight: 900,
                color: colors.textDark,
                lineHeight: 1.1,
                margin: "0 0 14px 0",
              }}
            >
              Frequently Asked <span style={{ color: colors.brandPrimary }}>Questions</span>
            </h1>
            <p
              style={{
                fontFamily: "'Source Sans 3', sans-serif",
                fontSize: 16,
                color: colors.gray600,
                lineHeight: 1.7,
                margin: 0,
              }}
            >
              Everything you need to know about ImmiHub.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* ── FAQ Content ───────────────────────────────────────────── */}
      <section style={{ padding: `56px ${layout.pagePaddingX} 90px`, background: colors.warmWhite }}>
        <div style={{ maxWidth: "900px", margin: "0 auto" }}>
          {sections.map((section, sIdx) => (
            <div key={section.id} style={{ marginBottom: sIdx === sections.length - 1 ? 0 : 48 }}>
              <AnimatedSection>
                <h2
                  style={{
                    fontFamily: "'Satoshi', sans-serif",
                    fontSize: "clamp(20px, 2.2vw, 26px)",
                    fontWeight: 900,
                    color: colors.textDark,
                    margin: "0 0 16px 0",
                  }}
                >
                  {section.title}
                </h2>
              </AnimatedSection>

              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {section.items.map((item, idx) => {
                  const isOpen = openId === item.id;
                  return (
                    <AnimatedSection key={item.id} delay={idx * 0.03}>
                      <FaqAccordionCard
                        item={item}
                        isOpen={isOpen}
                        onToggle={() => setOpenId((cur) => (cur === item.id ? null : item.id))}
                      />
                    </AnimatedSection>
                  );
                })}
              </div>
            </div>
          ))}

          <AnimatedSection>
            <div
              style={{
                marginTop: 56,
                borderRadius: 18,
                border: `1px solid ${colors.border}`,
                background: "rgba(79, 158, 214, 0.06)",
                padding: "26px 24px",
                textAlign: "center",
              }}
            >
              <h3
                style={{
                  fontFamily: "'Satoshi', sans-serif",
                  fontSize: 20,
                  fontWeight: 900,
                  color: colors.textDark,
                  margin: "0 0 8px 0",
                }}
              >
                Still have questions?
              </h3>
              <p
                style={{
                  fontFamily: "'Source Sans 3', sans-serif",
                  fontSize: 15,
                  color: colors.gray600,
                  margin: "0 0 14px 0",
                  lineHeight: 1.6,
                }}
              >
                Email us at support@immihub.ai and we'll get back to you within 24 hours.
              </p>
              <a
                href="mailto:support@immihub.ai"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "12px 18px",
                  borderRadius: 12,
                  background: colors.brandPrimary,
                  color: colors.white,
                  fontFamily: "'Source Sans 3', sans-serif",
                  fontSize: 14,
                  fontWeight: 800,
                  textDecoration: "none",
                }}
              >
                support@immihub.ai
              </a>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}