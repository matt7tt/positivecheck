import Image from 'next/image'
import Link from 'next/link'
import { PostFAQ, PostMeta } from './post-blocks'
import { LolaCallModal } from '@/components/lola-call-modal'
import { RequestDemoModal } from '@/components/request-demo-modal'
import { RPM_CHECK_IN_POST as post } from '@/lib/blog-posts'

export const RPM_CHECK_IN_IMAGE_ALT = 'Woman wearing glasses working on a laptop at her desk'

export const RPM_CHECK_IN_FAQ = [
  {
    question: "How do I find an AI tool that calls my patients every day for remote monitoring?",
    answer: "Look for a vendor that publishes RPM check-in workflows, not only appointment reminders. Confirm it can call or text on a daily schedule, ask about symptoms and readings, and alert your care team when a response meets your escalation rules. Positive Check's AI assistant, Lola, is built for this kind of recurring check-in.",
  },
  {
    question: "What are the best AI tools for RPM check-in calls?",
    answer: "It depends on your organization. Positive Check specializes in recurring RPM and CCM check-ins by voice and two-way SMS, with clinician-configured questions, prioritized alerts, and independent call review. Lightbeam Health Solutions offers automated engagement and deviceless RPM within a broader population health platform. Hello Patient and Hyro mainly market patient access, front office automation, and proactive outreach. Compare them on the clinical workflows, integrations, and escalation your program needs.",
  },
  {
    question: "What is the best AI voice and SMS outreach for RPM programs?",
    answer: "Look for a platform that combines voice calls and two-way texting in one patient record, supports recurring clinical check-ins, and escalates concerning responses to staff. Positive Check offers these through Lola. Also compare safety rules, integration options, supported languages, and how handoffs to staff work.",
  },
  {
    question: "What's the best AI check-in platform for a small primary care clinic?",
    answer: "A small clinic needs a platform that works with its existing care team, launches quickly, and doesn't require heavy IT work. Positive Check is designed for practices and care management teams that want to automate recurring RPM and CCM check-ins while keeping control of patient relationships and clinical decisions. The same assistant can also handle front office calls like reminders and confirmations.",
  },
  {
    question: "Can AI check-in calls work with an existing RPM platform?",
    answer: "Yes, depending on how data is shared. AI check-ins can complement your existing devices and RPM software by adding structured conversations, reminders, documentation, and care team alerts. Ask each vendor how it receives reading data from your RPM platform or EHR.",
  },
  {
    question: "Do patients need an app for AI RPM check-in calls?",
    answer: "Not with phone-based platforms. Positive Check reaches patients on their existing phone number by voice call or text, which works for patients with landlines or basic phones.",
  },
  {
    question: "What's the difference between RPM outsourcing companies and AI outreach platforms?",
    answer: "RPM outsourcing companies provide nurses or care coordinators who run part of your program for you. AI outreach platforms automate routine check-ins and alert your own staff, so your team keeps the patient relationship and makes the clinical decisions.",
  },
  {
    question: "Do AI check-in calls count toward RPM billing?",
    answer: "AI check-ins can support an RPM program by keeping patients engaged, prompting readings, and documenting responses. But automated AI conversations alone don't meet the qualified staff time and real-time interactive communication requirements of RPM treatment management codes such as 99457, 99458, and 99470. Time your qualified staff spend reviewing readings, transcripts, and alerts and acting on them can contribute to treatment management time when it's part of the covered service and properly documented. A live two-way conversation between staff and the patient is still required. Readings a patient reports to an AI also don't replace data transmitted from a qualifying device. Your practice is responsible for deciding which activities meet CMS, CPT, and payer requirements.",
  },
  {
    question: "Hello Patient vs Hyro: which is better for remote patient monitoring?",
    answer: "Based on their websites, both focus mainly on patient access and outreach, and neither lists RPM check-ins as a core product. If RPM is your priority, also compare vendors that publish RPM-specific check-in workflows, and confirm each vendor's clinical escalation process.",
  },
]

export function RpmCheckInPost() {
  return (
    <article className="space-y-4 text-gray-700 leading-relaxed [&_h2]:pt-6 [&_h2]:text-2xl [&_h2]:font-bold [&_h3]:pt-3 [&_h3]:text-xl [&_h3]:font-semibold [&_ol]:list-decimal [&_ol]:pl-6 [&_ul]:list-disc [&_ul]:pl-6 [&_a]:text-purple-700 [&_a]:underline [&_td]:border [&_td]:p-3 [&_th]:border [&_th]:bg-purple-50 [&_th]:p-3 [&_table]:w-full [&_table]:text-left">
      <h1 className="text-4xl font-bold text-pc-navy">{post.title}</h1>
      <PostMeta {...post} />
      <Image src={post.image} alt={RPM_CHECK_IN_IMAGE_ALT} width={1920} height={1080} priority className="w-full rounded-lg" />
      <p><strong>Quick answer:</strong> AI check-in calls for remote patient monitoring (RPM) use conversational AI to contact enrolled patients by phone or text, ask about symptoms and readings, encourage patients to keep taking readings, and escalate concerns to clinical staff. When comparing platforms, look for recurring clinical check-in workflows, clinician-defined alert rules, prioritized escalation, voice and two-way SMS, live transfer to staff, and clear documentation.</p>
      <p>Positive Check specializes in AI check-ins for RPM and chronic care management (CCM). Lightbeam Health Solutions combines automated patient engagement and deviceless RPM with population health management. Hello Patient and Hyro mainly market AI agents for patient access, front office automation, and broader patient outreach. The right choice depends on whether your priority is ongoing clinical engagement, population health, or front office efficiency.</p>
      <p>RPM programs depend on consistent contact. Patients need reminders to take readings, someone to ask how they feel, and a fast path to the care team when something looks wrong. But calling every enrolled patient every week takes more staff time than most practices have.</p>
      <p>That's why practices, accountable care organizations, and care management teams are adding AI check-in calls to their RPM programs. This guide explains what those calls do, how they fit alongside RPM devices, what to look for in a vendor, and how four AI outreach companies compare.</p>
      <h2>What an AI check-in call does in an RPM program</h2>
      <p>A typical AI check-in follows the same steps each time, on a schedule your clinical team sets.</p>
      <ol>
        <li>Reaches the patient by phone or text, at the frequency the care plan calls for, such as daily or weekly.</li>
        <li>Asks structured questions your clinicians approve: how the patient is feeling, symptoms, recent readings like blood pressure or glucose, and medication adherence.</li>
        <li>Encourages patients to keep taking readings. Depending on how reading data is shared from your RPM platform or EHR, the assistant can also follow up when readings are missing.</li>
        <li>Applies your escalation rules to the patient's responses, such as symptom triggers and reading thresholds your team defines.</li>
        <li>Escalates concerns with a prioritized alert to the care team, or transfers the call to staff when needed. Patients reporting red-flag symptoms are directed to call 911.</li>
        <li>Documents the conversation so staff can see what the patient said, what was flagged, and what needs follow-up.</li>
      </ol>
      <h3>Example: a hypertension RPM check-in</h3>
      <p><em>Illustrative workflow, not an actual patient interaction.</em></p>
      <p>Lola, Positive Check's AI assistant, calls a patient enrolled in a hypertension monitoring program. She asks whether the patient has taken today's blood pressure reading, how they're feeling, and whether they're having any trouble with their medication. The responses are checked against the care team's questions and escalation rules. If something is concerning, Lola tells the patient someone from the care team will follow up and sends a prioritized alert. The conversation is documented, and the care team decides what happens next.</p>
      <p>The same approach works for other common RPM programs, such as diabetes, heart failure, COPD, and weight monitoring, using questions configured for each condition.</p>
      <h2>How AI check-in calls complement RPM devices</h2>
      <p>Traditional RPM platforms collect physiological data from connected devices such as blood pressure cuffs, glucose meters, scales, and pulse oximeters. But collecting readings is only part of managing a patient's condition. Care teams also need to know how patients feel, whether they're following their care plan, why readings are missing, and when someone needs attention.</p>
      <p>AI check-in calls add a patient engagement layer to an existing RPM program. They help care teams:</p>
      <ul>
        <li>Encourage patients to take and transmit their readings</li>
        <li>Ask structured questions about symptoms and medication adherence</li>
        <li>Spot barriers to participation, including trouble with devices</li>
        <li>Keep regular contact between clinical visits</li>
        <li>Document patient responses and surface concerns for staff</li>
        <li>Prioritize patients who need human follow-up</li>
      </ul>
      <p>AI outreach complements connected devices and clinical care. It doesn't replace the medical device, the qualified clinical staff, or the treatment management work that Medicare RPM billing requires. Readings a patient reports during a conversation don't replace data transmitted from a qualifying device. Learn more about <Link href="/solutions/remote-patient-monitoring/vs-device-only-monitoring">AI check-ins versus device-only monitoring</Link>.</p>
      <h2>What to look for in an AI check-in vendor for RPM</h2>
      <p>Many AI calling vendors were built for the front office: scheduling, insurance questions, and call center volume. RPM needs something different. These are the capabilities that matter most.</p>
      <div className="overflow-x-auto" role="region" aria-label="What to look for in an AI check-in vendor for RPM" tabIndex={0}>
        <table>
          <thead><tr><th scope="col">Capability</th><th scope="col">Why it matters for RPM</th></tr></thead>
          <tbody>
            <tr><th scope="row">Built-in clinical check-in workflows</th><td>RPM calls ask about readings and symptoms, not just appointments</td></tr>
            <tr><th scope="row">Rule-based alert thresholds</th><td>Clinician-defined rules add a check that doesn't depend only on the AI's judgment</td></tr>
            <tr><th scope="row">Prioritized escalation</th><td>Staff need to see what's urgent first</td></tr>
            <tr><th scope="row">Voice and two-way SMS</th><td>Older patients often prefer calls, others prefer text, and many use landlines</td></tr>
            <tr><th scope="row">Live transfer to staff</th><td>Some concerns need a person during the call</td></tr>
            <tr><th scope="row">Flexible cadence</th><td>Daily, weekly, or triggered by a missed reading</td></tr>
            <tr><th scope="row">Clear documentation</th><td>Staff need a record of what was asked, said, and flagged</td></tr>
            <tr><th scope="row">HIPAA safeguards and a BAA</th><td>Check-ins collect protected health information</td></tr>
          </tbody>
        </table>
      </div>
      <p>For a full vendor checklist, see our guide on <Link href="/blog/how-to-choose-ai-patient-outreach-platform">how to choose an AI patient outreach platform</Link>.</p>
      <h2>Why clinical safety matters when choosing an RPM check-in platform</h2>
      <p>RPM conversations are different from appointment reminders. Patients may report worrying symptoms, abnormal readings, or medication problems. When you evaluate a vendor, ask how it reduces the risk of a missed concern.</p>
      <p>Look for clinician-defined safety rules, prioritized alerts, documented escalation steps, independent review of conversations, live handoff to staff, and an audit trail for follow-up.</p>
      <p>Positive Check combines conversational AI with <Link href="/about/clinical-standards">rule-based safety thresholds and an independent quality-assurance engine</Link> that re-analyzes every call outcome and flags mismatches for review. These layers help catch concerns that might otherwise be missed. They reduce risk but can't eliminate it, which is why your staff stay responsible for reviewing alerts, assessing patients, and making clinical decisions.</p>
      <h2>How four AI outreach vendors compare for RPM</h2>
      <p><strong>Methodology:</strong> This comparison covers publicly documented capabilities relevant to AI check-in calls for RPM, using public vendor materials reviewed through December 13, 2026. Hyro details come from our November 25 comparison. It is not independent product testing. "Not listed" or "Confirm with vendor" means we couldn't confirm the capability from public sources, not that it doesn't exist. Confirm current capabilities, pricing, and integrations directly with each vendor.</p>
      <div className="overflow-x-auto" role="region" aria-label="How four AI outreach vendors compare for RPM" tabIndex={0}>
        <table className="min-w-[760px] text-sm">
          <thead><tr><th scope="col">Capability</th><th scope="col">Hello Patient</th><th scope="col">Hyro</th><th scope="col">Lightbeam Health</th><th scope="col">Positive Check</th></tr></thead>
          <tbody>
            <tr><th scope="row">Primary focus</th><td>Practice operations and patient access</td><td>Enterprise patient communications and outreach</td><td>Population health and care orchestration</td><td>AI clinical check-ins for RPM and CCM</td></tr>
            <tr><th scope="row">RPM check-ins published</th><td>Not listed</td><td>Not listed</td><td>Yes (deviceless RPM by phone and text)</td><td>Yes</td></tr>
            <tr><th scope="row">Proactive outbound outreach</th><td>Yes</td><td>Yes (Proactive Px)</td><td>Yes</td><td>Yes</td></tr>
            <tr><th scope="row">Voice and SMS</th><td>Yes</td><td>Yes</td><td>Yes</td><td>Yes</td></tr>
            <tr><th scope="row">Clinical questionnaires</th><td>Confirm with vendor</td><td>Confirm with vendor</td><td>Condition-specific programs (30+)</td><td>Clinician-configured questions</td></tr>
            <tr><th scope="row">Escalation</th><td>Escalation to staff per practice protocols</td><td>Routing and handoff to staff</td><td>Risk detection and care team routing</td><td>Prioritized clinical alerts</td></tr>
            <tr><th scope="row">Rule-based safety checks</th><td>Confirm with vendor</td><td>Confirm with vendor</td><td>Confirm with vendor</td><td>Yes</td></tr>
            <tr><th scope="row">Independent call review</th><td>Not listed</td><td>Not listed</td><td>Not listed</td><td>Yes</td></tr>
            <tr><th scope="row">Live call transfer</th><td>Confirm with vendor</td><td>Confirm with vendor</td><td>Confirm with vendor</td><td>Yes</td></tr>
            <tr><th scope="row">Integrations</th><td>Named EHR integrations</td><td>Named EHR and contact center integrations</td><td>Claims, EHR, ADT, and social needs data</td><td>REST API and webhooks</td></tr>
            <tr><th scope="row">Typical customers</th><td>Medical practices</td><td>Health systems, FQHCs, payers</td><td>ACOs, MSOs, payers, health systems</td><td>Practices and care management teams</td></tr>
            <tr><th scope="row">Pricing</th><td>Usage-based, request a quote</td><td>Request a quote</td><td>Request a quote</td><td>Request a quote</td></tr>
          </tbody>
        </table>
      </div>
      <h3>The vendors in brief</h3>
      <p><a href="https://www.hellopatient.com/faq">Hello Patient</a> offers AI agents for scheduling, insurance verification, billing, recalls, and other practice operations, with named EHR integrations. If you're evaluating it for RPM, ask about recurring clinical questionnaires, reading thresholds, and escalation.</p>
      <p><Link href="/compare/positive-check-vs-hyro">Hyro</Link> offers AI agents for health system call centers, plus Proactive Px for outbound voice and SMS campaigns such as reminders, referrals, and care-gap outreach. RPM programs should confirm support for ongoing clinical check-ins and care team alerts.</p>
      <p><a href="https://lightbeamhealth.com/automated-patient-engagement-rpm/">Lightbeam Health Solutions</a> combines population health analytics, care management, and automated engagement, including deviceless RPM by phone and text across condition-specific programs. It fits organizations that want a broad value-based care platform.</p>
      <p><Link href="/solutions/remote-patient-monitoring">Positive Check</Link> specializes in recurring AI check-ins for RPM, CCM, and other ongoing care programs. Lola calls and texts patients, asks clinician-configured questions, applies safety rules, documents each conversation, and escalates concerns to staff. Positive Check also handles front office calls and texts on the same patient record.</p>
      <h2>Real-world engagement with AI check-ins</h2>
      <p>An AI check-in platform only works if patients respond. Across Positive Check's current care programs, more than 75% of enrolled patients completed a successful check-in by phone or text each month from September to November 2026, according to internal platform data.</p>
      <p>These figures describe patient engagement, not clinical outcomes or reimbursement. Results vary with patient population, outreach frequency, and program design.</p>
      <PostFAQ items={RPM_CHECK_IN_FAQ} />
      <p>For billing details, see our <Link href="/solutions/remote-patient-monitoring/cpt-99457-billing-guide">CPT 99457 billing guide</Link> and <Link href="/solutions/remote-patient-monitoring/interactive-communication-requirement">interactive communication requirement</Link> pages.</p>
      <h2>Experience an AI RPM check-in with Lola</h2>
      <p>The best way to evaluate AI check-in calls is to hear one from the patient's side. Hear how Lola asks about readings, symptoms, and medications, and how she responds to an unexpected answer.</p>
      <p>We'll show you how Positive Check fits alongside your existing RPM devices and workflows, automates recurring outreach, documents each conversation, and helps your staff focus on the patients who need them. Bring your RPM workflows and vendor questions.</p>
      <ul>
        <li><LolaCallModal source={post.slug}><button className="text-purple-700 underline">Get a call from Lola</button></LolaCallModal></li>
        <li><RequestDemoModal source={post.slug}><button className="text-purple-700 underline">Schedule an RPM demo</button></RequestDemoModal></li>
        <li><strong>Or call Positive Check at <a href="tel:+18585229524">(858) 522-9524</a></strong></li>
      </ul>
      <p>For more, see our <Link href="/solutions/remote-patient-monitoring/faq">RPM FAQ</Link>, <Link href="/resources/billing-guide">billing guide</Link>, and <Link href="/blog/how-to-choose-ai-patient-outreach-platform">how to choose an AI patient outreach platform</Link>.</p>
      <p>This guide was written by Positive Check, a provider of AI patient outreach software.</p>
      <p className="text-sm text-gray-500">Last reviewed <time dateTime={post.dateModified}>{post.displayDate}</time></p>
    </article>
  )
}
