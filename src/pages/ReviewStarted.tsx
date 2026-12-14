import React from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { Link } from 'react-router-dom';

import { PageLayout } from '@/components/layout/PageLayout';
import { PublicNavbar } from '@/components/layout/PublicNavbar';
import { BrandFooter } from '@/components/layout/BrandFooter';
import { usePageMeta } from '@/hooks/usePageMeta';
import { PUBLIC_ROUTE_META } from '@/config/seo';

const containerClass = 'mx-auto w-full max-w-[1280px] px-5 sm:px-6 md:px-8 lg:px-10 2xl:px-12';

const nextSteps = [
  'Margin confirms the agreed scope and delivery date by email.',
  'You provide the relevant records through the secure handoff.',
  'Margin begins a records-first, read-only examination.',
  'We return the evidence-backed position, unresolved items, ownership and justified next action.',
  'The remaining 50% is due when the completed position is delivered.',
];

export default function ReviewStarted() {
  usePageMeta(PUBLIC_ROUTE_META['/review-started']);

  return (
    <PageLayout title="Review Started" noPadding hideNavbar hideSidebar hideLogo plainBackground>
      <div className="min-h-screen overflow-x-hidden bg-[#F7F8F7] font-sans text-[#30343B] selection:bg-[#F05A3C]/16 selection:text-[#30343B]">
        <PublicNavbar variant="light" />

        <main className="relative pt-32 sm:pt-40">
          <section className="relative px-5 pb-16 sm:px-8 sm:pb-24" aria-labelledby="review-started-title">
            <div className={containerClass}>
              <div className="grid gap-12 border-b border-[#E1E5E5] pb-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24 lg:pb-24">
                <div>
                  <div className="flex items-center gap-2 text-[11px] font-semibold tracking-tight text-[#F05A3C]">Financial Position Review</div>
                  <h1 id="review-started-title" className="mt-6 max-w-[640px] font-lora text-4xl font-normal leading-[1.02] tracking-tight text-[#30343B] sm:text-[64px]">Payment received. Your review can now begin.</h1>
                  <p className="mt-7 max-w-[600px] text-[15px] leading-7 text-[#48616D] sm:text-[18px] sm:leading-8">Margin has received the initial payment for the defined Financial Position Review. We will now confirm the boundary and begin the records-first intake.</p>
                  <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                    <Link to="/seller-audit" className="inline-flex h-12 items-center justify-center gap-2 rounded-[7px] bg-[#F05A3C] px-5 text-[13px] font-semibold text-white shadow-[0_12px_28px_rgba(240,90,60,0.22)] transition-colors hover:bg-[#D9472D]">Send records to Margin <ArrowRight className="h-4 w-4" /></Link>
                    <Link to="/access-scope" className="inline-flex h-12 items-center justify-center rounded-[7px] px-4 text-[13px] font-semibold text-[#245BFF] transition-colors hover:text-[#1747D1]">Review access scope</Link>
                  </div>
                </div>

                <div className="border-y border-[#DDE5E7] bg-white p-6 sm:p-9">
                  <div className="flex items-center justify-between gap-4 border-b border-[#E1E5E5] pb-5">
                    <span className="text-[13px] font-semibold tracking-tight text-[#30343B]">The agreed starting boundary</span>
                    <span className="text-[12px] font-medium text-[#2E7D5B]">Read-only to begin</span>
                  </div>
                  <div className="mt-6 grid gap-3 sm:grid-cols-2">
                    {['One Amazon account', 'One marketplace', 'One legal entity', 'One review period', 'One material financial question'].map((item) => (
                      <div key={item} className="flex items-start gap-3 border-b border-[#E8ECEC] pb-3 text-[14px] leading-6 text-[#3F4A50] last:sm:col-span-2">
                        <Check className="mt-1 h-4 w-4 shrink-0 text-[#2E7D5B]" strokeWidth={2} aria-hidden="true" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                  <p className="mt-6 border-l-2 border-[#F05A3C] pl-4 text-[13px] leading-6 text-[#66737F]">Margin does not need passwords, MFA codes, bank credentials or unrestricted administrator access.</p>
                </div>
              </div>
            </div>
          </section>

          <section className="relative border-y border-[#E1E5E5] bg-white px-5 py-16 sm:px-8 sm:py-24" aria-labelledby="next-steps-title">
            <div className={containerClass}>
              <div className="grid gap-12 lg:grid-cols-[0.72fr_1.28fr] lg:gap-20">
                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-tight text-[#F05A3C]">What happens next</div>
                  <h2 id="next-steps-title" className="mt-5 max-w-[480px] font-lora text-3xl font-medium leading-tight tracking-tight text-[#30343B] sm:text-[42px]">A defined handoff, then a defensible position.</h2>
                  <p className="mt-5 max-w-[430px] text-[14px] leading-7 text-[#667177] sm:text-[16px] sm:leading-8">You do not need to prepare a perfect package. Margin will explain what is missing and why it matters to the agreed question.</p>
                </div>
                <div className="border-y border-[#E1E5E5] bg-[#F7F8F7] p-6 sm:p-9">
                  <div className="space-y-4">
                    {nextSteps.map((step, index) => (
                      <div key={step} className="flex gap-4 border-b border-[#DDE2E1] pb-4 last:border-0 last:pb-0">
                        <span className="font-mono text-[12px] font-semibold text-[#F05A3C]">0{index + 1}</span>
                        <span className="text-[15px] leading-6 text-[#3F5661]">{step}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="relative px-5 py-16 sm:px-8 sm:py-24" aria-labelledby="records-boundary-title">
            <div className={containerClass}>
              <div className="max-w-[800px] border-l-2 border-[#245BFF] pl-6 sm:pl-8">
                <div className="text-[11px] font-semibold uppercase tracking-tight text-[#245BFF]">The boundary remains clear</div>
                <h2 id="records-boundary-title" className="mt-4 font-lora text-3xl font-medium leading-tight tracking-tight text-[#30343B] sm:text-[40px]">Files first. Narrow access only when the records cannot answer the question.</h2>
                <p className="mt-5 text-[14px] leading-7 text-[#667177] sm:text-[16px] sm:leading-8">Margin will not submit a claim, alter the Amazon account, initiate a payout or take another consequential action without separate approval.</p>
                <Link to="/access-scope" className="mt-7 inline-flex items-center gap-2 text-[13px] font-semibold text-[#245BFF] underline decoration-[#B8C8FF] underline-offset-4 transition-colors hover:text-[#1747D1]">Review exactly what Margin may request <ArrowRight className="h-4 w-4" /></Link>
              </div>
            </div>
          </section>
        </main>

        <BrandFooter />
      </div>
    </PageLayout>
  );
}
