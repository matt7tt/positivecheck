import type { Metadata } from 'next'
import Link from 'next/link'
import { PublicHeader } from '@/components/shared/public-header'
import { PublicFooter } from '@/components/shared/public-footer'
import { ContentConversionCta } from '@/components/content-conversion-cta'
import { StructuredData, buildBreadcrumbSchema, buildServiceSchema, buildFAQSchema } from '@/components/structured-data'
import { Card, CardContent } from '@/components/ui/card'
import { CheckCircle, Phone, BarChart3, Clock, ShieldCheck } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Remote Patient Monitoring (RPM) Solution | Positive Check',
  description: 'Evaluate AI-supported outreach for your RPM program: patient check-ins, call summaries, alerts and staff follow-up. Discuss workflow fit in a 15-minute demo.',
  alternates: { canonical: '/solutions/remote-patient-monitoring' },
  openGraph: {
    title: 'Remote Patient Monitoring (RPM) Solution',
    description: 'Evaluate AI-supported RPM outreach, patient summaries and staff follow-up. Confirm workflow scope and retained clinical responsibilities.',
    url: '/solutions/remote-patient-monitoring',
    siteName: 'Positive Check',
    locale: 'en_US',
    type: 'website',
    images: [{ url: '/images/admin-console-dashboard-new.png', width: 1200, height: 630, alt: 'Positive Check RPM dashboard' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Remote Patient Monitoring Solution | Positive Check',
    description: 'Evaluate AI-supported RPM outreach, patient summaries and staff follow-up. Confirm workflow scope and retained clinical responsibilities.',
    images: ['/images/admin-console-dashboard-new.png'],
  },
}

const rpmPillarFaqs = [
  {
    question: 'What is Remote Patient Monitoring (RPM)?',
    answer:
      "RPM uses automatically transmitted physiologic data to support management of an acute or chronic condition. Its codes distinguish device setup and collection periods from treatment-management work. In 2026, shorter collection and management pathways are also available. Check each code independently; qualifying management includes required communication rather than only call duration.",
  },
  {
    question: 'What does the CMS interactive communication requirement mean?',
    answer:
      "RPM management requires a real-time, two-way conversation with the patient or caregiver under applicable personnel and service requirements. Video or other data may enhance the conversation. Do not assume every responsive text chat or automated call qualifies. The communication component and total qualifying management time are separate checks.",
  },
  {
    question: 'Do AI-powered wellness calls independently satisfy the interactive communication requirement?',
    answer:
      'CMS has not established that a fully automated AI interaction independently satisfies the requirement. Positive Check can support practice-owned RPM workflows by collecting structured responses, documenting outreach, and escalating concerns, but the billing practice must determine which clinical-staff activities and patient interactions meet current CPT, CMS, MAC, and payer requirements.',
  },
  {
    question: "What\u2019s the typical monthly revenue from an RPM patient?",
    answer:
      "There is no guaranteed monthly revenue per enrolled patient. Payment depends on the actual qualifying services, service year, payer, locality, and setting. Verify current fee-schedule information and include retained staffing, device, software and quality-review costs. Neither call volume nor a vendor projection determines whether an individual claim qualifies.",
  },
  {
    question: 'Which patients are eligible for RPM?',
    answer:
      "RPM can be medically necessary for an acute or chronic condition when transmitted physiologic measurements inform management. CMS also requires an established relationship and consent, alongside the applicable device, personnel, supervision and service requirements. A diagnosis or connected device alone does not establish that a particular claim qualifies.",
  },
  {
    question: 'Does HIPAA permit AI-powered RPM wellness calls?',
    answer:
      'Yes, when the vendor operates under a signed Business Associate Agreement (BAA) and the platform implements HIPAA technical safeguards: encryption in transit and at rest, role-based access, audit logging, and minimum-necessary data handling. Positive Check operates under a BAA for all provider engagements.',
  },
];

export default function RemotePatientMonitoringPage() {
  return (
    <>
      <StructuredData
        id="rpm-pillar-breadcrumb"
        data={buildBreadcrumbSchema([
          { name: 'Home', url: 'https://www.positivecheck.com' },
          { name: 'Solutions', url: 'https://www.positivecheck.com/solutions' },
          { name: 'Remote Patient Monitoring', url: 'https://www.positivecheck.com/solutions/remote-patient-monitoring' },
        ])}
      />
      <StructuredData
        id="rpm-pillar-service"
        data={buildServiceSchema({
          name: 'Remote Patient Monitoring (RPM) with AI Wellness Calls',
          serviceType: 'Remote Patient Monitoring',
          description:
            'AI-powered patient outreach, structured documentation, and care-team escalation that support practice-owned RPM workflows for CPT 99457, 99458, and 99454.',
          category: 'Remote Patient Monitoring',
        })}
      />
      <StructuredData
        id="rpm-pillar-faq"
        data={buildFAQSchema(rpmPillarFaqs)}
      />
      <StructuredData
        id="rpm-pillar-howto"
        data={{
          '@context': 'https://schema.org',
          '@type': 'HowTo',
          name: 'How Positive Check Supports Remote Patient Monitoring',
          description:
            'Support practice-owned RPM patient engagement in four steps: daily wellness calls, structured summaries, consistent cadence, and HIPAA-compliant data handling.',
          step: [
            {
              '@type': 'HowToStep',
              position: 1,
              name: 'Daily Wellness Calls',
              text:
                'Automated voice calls collect vitals, symptoms, and wellness data for clinical-staff review and follow-up.',
            },
            {
              '@type': 'HowToStep',
              position: 2,
              name: 'Structured Summaries',
              text:
                'Call summaries help staff review reported concerns and plan follow-up. Staff must separately document qualifying work and time.',
            },
            {
              '@type': 'HowToStep',
              position: 3,
              name: 'Consistent Cadence',
              text:
                'Scheduled attempts support a consistent outreach cadence. Review unsuccessful contacts and staff follow-up; call frequency does not establish billing eligibility.',
            },
            {
              '@type': 'HowToStep',
              position: 4,
              name: 'HIPAA-Compliant Data Handling',
              text:
                'All calls, transcripts, and data transmissions meet HIPAA standards. Business Associate Agreements are available for all provider partners.',
            },
          ],
        }}
      />
      <div className="min-h-screen bg-white">
        <PublicHeader currentPage="platform" />

        <main>
          {/* Hero */}
          <section className="px-6 py-16 md:py-24 bg-pc-navy text-white">
            <div className="max-w-7xl mx-auto text-center">
              <p className="text-purple-100 uppercase tracking-widest text-sm mb-4 font-medium">RPM Solution</p>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6 max-w-4xl mx-auto leading-tight">
                Remote Patient Monitoring Made Simple
              </h1>
              <p className="text-lg sm:text-xl text-purple-100 mb-12 max-w-3xl mx-auto leading-relaxed">
                Automated voice and SMS outreach for consistent RPM engagement, documentation, and care-team follow-up.
              </p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
                {[
                  { value: 'Outreach', label: 'Routine patient check-ins' },
                  { value: 'Review', label: 'Call summaries for staff' },
                  { value: 'Alerts', label: 'Concerns for your care team' },
                  { value: 'Follow-up', label: 'Practice-owned next steps' },
                ].map((m) => (
                  <Card key={m.label} className="bg-white/15 border-white/20 backdrop-blur-sm">
                    <CardContent className="p-5 text-center">
                      <p className="text-lg sm:text-2xl md:text-3xl font-bold text-white">{m.value}</p>
                      <p className="text-purple-100 text-sm mt-1">{m.label}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </section>

          {/* 2026 CMS Final Rule update */}
          <div className="mx-auto max-w-4xl px-6">
            <ContentConversionCta
              source="rpm_solution_evaluation"
              title="See where outreach fits your RPM workflow"
              description="Bring your device workflow, outreach bottleneck and staff coverage questions to a 15-minute demo. Discuss patient responses, review and follow-up alongside your existing monitoring process. Please do not share patient information."
              buttonText="Evaluate your RPM workflow"
              secondaryText="See the call-to-follow-up example"
              secondaryHref="/resources/billing-guide#workflow-example"
              secondaryCtaName="view_workflow_example"
            />
          </div>
          <section className="px-6 py-10 bg-purple-50 border-y border-purple-200">
            <div className="max-w-4xl mx-auto">
              <p className="text-xs uppercase tracking-widest text-purple-700 font-semibold mb-2">
                2026 CMS Final Rule update
              </p>
              <h2 className="text-2xl font-bold text-gray-900 mb-3">
                Two new RPM codes effective January 1, 2026
              </h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                The CY 2026 Medicare Physician Fee Schedule Final Rule (published November 5,
                2025) introduced two new CPT codes that lower the thresholds for billable RPM
                services. Providers can now capture revenue from patients who don{'’'}t
                meet the full 16-of-30-day or 20-minute thresholds under the legacy codes.
              </p>
              <ul className="space-y-2 text-gray-700 leading-relaxed">
                <li>
                  <Link
                    href="/resources/glossary/cpt-99445"
                    className="text-purple-700 underline hover:text-purple-900 font-semibold"
                  >
                    CPT 99445
                  </Link>:
                  device supply when data is transmitted on 2{'–'}15
                  days within a 30-day period (alternative to CPT 99454, which still covers
                  16{'–'}30 days).
                </li>
                <li>
                  <Link
                    href="/resources/glossary/cpt-99470"
                    className="text-purple-700 underline hover:text-purple-900 font-semibold"
                  >
                    CPT 99470
                  </Link>:
                  first 10 minutes of treatment management per calendar
                  month (alternative to CPT 99457, which still covers the first 20 minutes).
                </li>
              </ul>
              <p className="text-sm text-gray-600 leading-relaxed mt-4">
                The new codes are mutually exclusive with their legacy counterparts in the same
                billing period. Providers select one based on actual transmission days
                or cumulative time.
              </p>
            </div>
          </section>

          {/* What is RPM */}
          <section className="px-6 py-16 bg-white">
            <div className="max-w-7xl mx-auto">
              <div className="max-w-4xl mx-auto">
                <h2 className="text-3xl font-bold text-gray-900 mb-6">What Is Remote Patient Monitoring?</h2>
                <p className="text-lg text-gray-600 leading-relaxed mb-6">
                  <Link href="/resources/glossary/remote-patient-monitoring" className="text-purple-700 underline hover:text-purple-900">Remote Patient Monitoring (RPM)</Link> allows healthcare providers to track patient health data
                  between office visits using connected devices and structured communication. Medicare
                  reimburses providers for RPM services under CPT codes <Link href="/resources/glossary/cpt-99457" className="text-purple-700 underline hover:text-purple-900">CPT 99457</Link>, 99458, and 99454 when clinical
                  staff spend time reviewing data and interacting with patients.
                </p>
                <p className="text-lg text-gray-600 leading-relaxed">
                  The challenge: CMS requires documented <Link href="/resources/glossary/interactive-communication-requirement" className="text-purple-700 underline hover:text-purple-900">interactive communication</Link> with each patient (phone
                  calls, secure messages, or video) at least once per billing period. For practices managing
                  hundreds or thousands of RPM patients, this is operationally demanding.
                </p>
              </div>
            </div>
          </section>

          {/* How PC Supports RPM */}
          <section className="px-6 py-16 bg-gray-50">
            <div className="max-w-7xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">How Positive Check Supports RPM</h2>
                <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                  Our AI-powered daily calls handle the patient engagement your RPM program requires.
                </p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
                {[
                  { icon: Phone, title: 'Daily Wellness Calls', desc: 'Automated voice calls collect vitals, symptoms, and wellness data for clinical-staff review and follow-up.' },
                  { icon: BarChart3, title: 'Structured Summaries', desc: 'Call summaries help staff review reported concerns and plan follow-up. Staff must separately document qualifying work and time.' },
                  { icon: Clock, title: 'Consistent Cadence', desc: 'Scheduled attempts support a consistent outreach cadence. Review unsuccessful contacts and staff follow-up; call frequency does not establish billing eligibility.' },
                  { icon: ShieldCheck, title: 'HIPAA-Compliant', desc: 'All calls, transcripts, and data transmissions meet HIPAA standards. Business Associate Agreements available for all provider partners.' },
                ].map((feature) => {
                  const Icon = feature.icon
                  return (
                    <Card key={feature.title} className="border-gray-200 bg-white">
                      <CardContent className="p-6">
                        <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-purple-100 text-purple-600 mb-4">
                          <Icon className="w-6 h-6" />
                        </div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h3>
                        <p className="text-gray-600 leading-relaxed text-sm">{feature.desc}</p>
                      </CardContent>
                    </Card>
                  )
                })}
              </div>
            </div>
          </section>

          {/* CPT Code Breakdown */}
          <section className="px-6 py-16 bg-white">
            <div className="max-w-7xl mx-auto">
              <div className="text-center mb-10">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">RPM Billing Codes</h2>
                <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                  Examples of RPM code pathways. Each service has independent requirements; calls and summaries do not replace qualifying device data or clinical work.
                </p>
              </div>
              <div className="max-w-4xl mx-auto">
                <Card className="border-gray-200 overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b bg-gray-50">
                          <th className="text-left py-3 px-4 font-semibold text-gray-700">CPT Code</th>
                          <th className="text-left py-3 px-4 font-semibold text-gray-700">Description</th>
                        </tr>
                      </thead>
                      <tbody>
                        {[
                          { code: '99457', desc: 'RPM: first 20 min clinical staff time per month' },
                          { code: '99458', desc: 'RPM: each additional 20 min clinical staff time per month' },
                          { code: '99454', desc: 'RPM: device(s) supply with daily recordings or alert transmission, each 30 days' },
                        ].map((row) => (
                          <tr key={row.code} className="border-b last:border-b-0">
                            <td className="py-3 px-4 font-medium text-purple-700">{row.code}</td>
                            <td className="py-3 px-4 text-gray-700">{row.desc}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </Card>
                <p className="mt-5 leading-relaxed text-gray-700">Verify payment for the service year, payer, locality and setting. Review the <Link href="/solutions/remote-patient-monitoring/cpt-99457-billing-guide" className="text-purple-700 underline">RPM billing guide</Link> for qualifying time and communication requirements. No fixed revenue per enrolled patient is promised.</p>
              </div>
            </div>
          </section>

          {/* Benefits */}
          <section className="px-6 py-16 bg-gray-50">
            <div className="max-w-7xl mx-auto">
              <div className="text-center mb-10">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Providers Choose Positive Check for RPM</h2>
              </div>
              <div className="max-w-3xl mx-auto">
                <div className="grid sm:grid-cols-2 gap-4">
                  {[
                    'Support repeated outreach across your enrolled patient cohort',
                    'Automated daily calls support practice-owned interactive communication workflows',
                    'Structured summaries for care-team review and follow-up',
                    'Real-time alerts flag patients who need immediate attention',
                    'HIPAA-compliant platform with BAA support',
                    'Confirm data exchange and EHR workflow scope during implementation',
                    'Request a scoped quote including software, setup and retained staffing',
                    'Agree rollout timing after data, security and workflow review',
                  ].map((item) => (
                    <div key={item} className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-purple-500 mt-0.5 shrink-0" />
                      <p className="text-gray-700">{item}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* FAQ */}
          <section className="px-6 py-16 bg-white">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
                Frequently Asked Questions
              </h2>
              <div className="space-y-8">
                {rpmPillarFaqs.map((f) => (
                  <div key={f.question}>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">{f.question}</h3>
                    <p className="text-gray-600 leading-relaxed">{f.answer}</p>
                  </div>
                ))}
              </div>
              <div className="text-center mt-10">
                <Link
                  href="/solutions/remote-patient-monitoring/faq"
                  className="text-purple-700 underline hover:text-purple-900"
                >
                  See all Remote Patient Monitoring questions
                </Link>
              </div>
            </div>
          </section>

          {/* Further Reading */}
          <section className="px-6 py-16 bg-gray-50">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
                Further Reading
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                <Link
                  href="/solutions/remote-patient-monitoring/cpt-99457-billing-guide"
                  className="block bg-white p-6 rounded-lg border border-gray-200 hover:border-purple-400 transition-colors"
                >
                  <p className="text-sm text-purple-700 uppercase tracking-wider mb-2">Billing guide</p>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    CPT 99457 Billing Guide
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    Interactive communication requirement, 20-minute threshold, documentation, and common errors.
                  </p>
                </Link>
                <Link
                  href="/solutions/remote-patient-monitoring/interactive-communication-requirement"
                  className="block bg-white p-6 rounded-lg border border-gray-200 hover:border-purple-400 transition-colors"
                >
                  <p className="text-sm text-purple-700 uppercase tracking-wider mb-2">CMS rule</p>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    CMS Interactive Communication Requirement
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    What &ldquo;interactive communication&rdquo; means for CPT 99457/99458 and how AI outreach can support the workflow.
                  </p>
                </Link>
                <Link
                  href="/solutions/remote-patient-monitoring/patient-selection"
                  className="block bg-white p-6 rounded-lg border border-gray-200 hover:border-purple-400 transition-colors"
                >
                  <p className="text-sm text-purple-700 uppercase tracking-wider mb-2">Program design</p>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    RPM Patient Selection
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    Which chronic conditions, demographics, and clinical scenarios drive the best RPM outcomes.
                  </p>
                </Link>
                <Link
                  href="/blog/ai-check-in-calls-remote-patient-monitoring"
                  className="block bg-white p-6 rounded-lg border border-gray-200 hover:border-purple-400 transition-colors"
                >
                  <p className="text-sm text-purple-700 uppercase tracking-wider mb-2">Vendor guide</p>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Compare AI Check-In Vendors for RPM</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    Compare how four platforms handle recurring calls, patient readings, and alerts for your care team.
                  </p>
                </Link>
                <Link
                  href="/solutions/remote-patient-monitoring/vs-device-only-monitoring"
                  className="block bg-white p-6 rounded-lg border border-gray-200 hover:border-purple-400 transition-colors"
                >
                  <p className="text-sm text-purple-700 uppercase tracking-wider mb-2">Comparison</p>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    AI Engagement vs. Device-Only Monitoring
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    Why devices alone leave Medicare revenue on the table, and what the interactive layer adds.
                  </p>
                </Link>
              </div>
            </div>
          </section>

          {/* CTA */}
          <section className="px-6 py-16 bg-white">
            <div className="max-w-4xl mx-auto">
              <ContentConversionCta
                source="rpm_solution_bottom"
                title="Define what an RPM outreach pilot would need to prove"
                description="Discuss contact success, staff review workload and escalation ownership before expanding. Software outreach does not replace your device workflow, clinical judgment or billing review."
                buttonText="Discuss an RPM workflow pilot"
                secondaryText="Review implementation steps"
                secondaryHref="/resources/implementation-guide"
                secondaryCtaName="review_implementation"
              />
            </div>
          </section>
          <section className="px-6 py-6 bg-white border-t border-gray-100">
            <div className="max-w-4xl mx-auto text-center">
              <p className="text-sm text-gray-500">
                Reviewed against current CMS billing guidance.{' '}
                <a
                  href="https://www.cms.gov/medicare/payment/fee-schedules/physician"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:text-gray-700"
                >
                  Medicare Physician Fee Schedule
                </a>
                . Billing reference last updated 2026-09-20. Workflow content updated 2026-10-06.
              </p>
            </div>
          </section>
        </main>

        <PublicFooter />
      </div>
    </>
  )
}
