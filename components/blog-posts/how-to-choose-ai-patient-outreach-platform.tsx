import Image from 'next/image'
import Link from 'next/link'
import { PostMeta, PostFAQ } from './post-blocks'
import { LolaCallModal } from '@/components/lola-call-modal'
import { RequestDemoModal } from '@/components/request-demo-modal'
import { OUTREACH_GUIDE_POST as post } from '@/lib/blog-posts'

export const OUTREACH_GUIDE_IMAGE_ALT = 'Woman wearing glasses working at a computer'
export const OUTREACH_GUIDE_FAQ = [
  {
    "question": "What is an AI patient outreach platform?",
    "answer": "Software that uses an AI assistant to call and text patients on a practice's behalf. It handles routine contact such as appointment reminders, new patient follow-up, and care management check-ins, and alerts staff when a patient needs a person."
  },
  {
    "question": "What should I look for in an AI patient calling vendor?",
    "answer": "A signed BAA, a clear process for escalating patient concerns, live transfer to staff, voice and two-way text on one patient record, customizable scripts, proper consent and opt-out handling, clearly defined metrics, an honest list of system connections, a realistic launch plan, and complete pricing."
  },
  {
    "question": "Is AI patient outreach HIPAA compliant?",
    "answer": "It can be. At a minimum, the vendor should sign a Business Associate Agreement and handle patient conversations as protected health information. Ask about their own technology partners' BAAs too."
  },
  {
    "question": "Can an AI assistant replace front desk or care management staff?",
    "answer": "No. It takes routine calls and texts off their plate. Staff still handle clinical decisions, complex questions, and patients who need a person."
  },
  {
    "question": "How do I compare AI patient outreach vendors?",
    "answer": "Ask every vendor the same ten questions, score their answers side by side, and request a test call. Hearing the assistant talk to a patient tells you more than any slide deck."
  },
  {
    "question": "What's the difference between an AI medical receptionist and an AI patient outreach platform?",
    "answer": "An AI medical receptionist mainly answers incoming calls, schedules appointments, and handles front office questions. An AI patient outreach platform also contacts patients proactively for reminders, follow-ups, wellness check-ins, and care management. Some platforms, including Positive Check, do both."
  },
  {
    "question": "How much does an AI patient outreach platform cost?",
    "answer": "Pricing depends on the vendor, patient volume, how often patients are contacted, features, and integration needs. Common models include per-patient subscriptions, per-minute fees, per-message charges, and flat monthly fees. Ask every vendor for a total cost that includes setup, usage, and support."
  },
  {
    "question": "Can AI patient outreach software integrate with an EHR?",
    "answer": "It depends on the platform. Options include direct EHR connections, APIs, webhooks, secure file transfers, and data exports. Confirm which systems are supported today, how often data syncs, and whether information can be written back to the EHR."
  },
  {
    "question": "What happens if an AI assistant misses a patient concern?",
    "answer": "That depends on the vendor's safeguards. Look for rule-based checks that run independently of the AI, a separate quality review of call outcomes, and clear alert monitoring. Positive Check uses both rule-based thresholds and an independent quality-assurance engine for this reason."
  }
]

export function OutreachGuidePost() {
  return (
    <article className="space-y-4 text-gray-700 leading-relaxed [&_h2]:pt-6 [&_h2]:text-2xl [&_h2]:font-bold [&_h3]:pt-3 [&_h3]:text-xl [&_h3]:font-semibold [&_ul]:list-disc [&_ul]:pl-6 [&_a]:text-purple-700 [&_a]:underline [&_td]:border [&_td]:p-3 [&_th]:border [&_th]:bg-purple-50 [&_th]:p-3 [&_table]:w-full [&_table]:text-left">
      <h1 className="text-4xl font-bold text-pc-navy">{post.title}</h1>
      <PostMeta {...post} />
      <Image src={post.image} alt={OUTREACH_GUIDE_IMAGE_ALT} width={1920} height={1536} priority className="w-full rounded-lg" />
      <p><strong>Quick answer:</strong> The right AI patient outreach platform for a healthcare organization protects patient data, escalates concerns reliably, hands patients to a live person when needed, and combines voice and two-way SMS in one patient record. Before choosing a vendor, check its HIPAA safeguards, clinical safety layers, consent handling, integration options, launch plan, real-world metrics, and total cost. A natural-sounding AI voice alone is not enough.</p>
      <p>AI patient outreach platforms use conversational AI to call and text patients on a healthcare organization's behalf. Common uses include appointment reminders, new patient inquiries, medication check-ins, Remote Patient Monitoring (RPM), and Chronic Care Management (CCM).</p>
      <p>Not every platform is built for the same job. Some focus on front office tasks like scheduling. Others specialize in ongoing care management. Some do both. And while most sound impressive in a demo, the real differences show up when a patient asks an unexpected question, reports a worrying symptom, or asks for a person.</p>
      <p>Whether you're evaluating AI patient calling software for a small practice or a patient engagement platform for a larger organization, these ten questions will help you compare vendors on what matters once the system is live.</p>
      <p><em>This guide was written by Positive Check, a provider of AI patient outreach software. The criteria are meant to help healthcare organizations compare any vendor, including us, on the same purchasing and patient safety standards.</em></p>
      <h2>10 questions to ask an AI patient outreach vendor</h2>
      <h3>1. How do you protect patient data, and will you sign a BAA?</h3>
      <p><strong>Why it matters:</strong> AI outreach platforms handle protected health information (PHI): patient names, conditions, medications, call recordings, and transcripts. Under HIPAA, a vendor that handles PHI for you is a <Link href="https://www.hhs.gov/hipaa/for-professionals/privacy/guidance/business-associates/">business associate</Link> and needs a written agreement with you.</p>
      <p><strong>A good answer:</strong> The vendor signs a <Link href="/resources/glossary/business-associate-agreement">Business Associate Agreement (BAA)</Link> before receiving any patient data, has BAAs with its own subcontractors, and can explain its security safeguards in plain terms. A BAA is the starting point, not proof of good security.</p>
      <p><strong>What to verify:</strong></p>
      <ul>
      <li><strong>Is data encrypted in transit and at rest?</strong></li>
      <li><strong>Who can access patient information, and is access role-based and logged?</strong></li>
      <li><strong>Is multi-factor authentication required for staff logins?</strong></li>
      <li><strong>How long are recordings and transcripts kept?</strong></li>
      <li><strong>Is patient data used to train AI models?</strong></li>
      <li><strong>Can you export or delete your data when the contract ends?</strong></li>
      </ul>
      <h3>2. How does the AI identify and escalate patient concerns?</h3>
      <p><strong>Why it matters:</strong> An AI assistant can sound natural and still miss something important. You need to know what happens when a patient reports worsening symptoms, a fall, a medication problem, or an abnormal reading, and what happens if the AI misunderstands.</p>
      <p><strong>A good answer:</strong> The vendor shows how concerns are detected, prioritized, documented, and routed to the right staff member. It also explains the safety layers that sit outside the conversational AI.</p>
      <p><strong>What to verify:</strong></p>
      <ul>
      <li><strong>Are alerts ranked by urgency?</strong></li>
      <li><strong>Can escalation rules match your clinical protocols?</strong></li>
      <li><strong>Are there rule-based checks that can raise an alert even if the AI misses it?</strong></li>
      <li><strong>Is there a separate quality review of call outcomes?</strong></li>
      <li><strong>What happens to alerts outside business hours?</strong></li>
      <li><strong>What does the assistant tell a patient who describes an emergency?</strong></li>
      </ul>
      <p>An outreach assistant should support clinical staff. It should not diagnose, change treatment, or replace emergency services.</p>
      <h3>3. Can patients reach a live person?</h3>
      <p><strong>Why it matters:</strong> Some patients want a human, and some situations need one. An AI that can only take a message frustrates patients and can delay care.</p>
      <p><strong>A good answer:</strong> The assistant can transfer a call to your staff, based on rules and hours you set. Ask what happens when no one is available to take the transfer, and how after-hours calls are handled.</p>
      <h3>4. Does it handle both voice and two-way text on one patient record?</h3>
      <p><strong>Why it matters:</strong> Some patients answer calls, others only reply to texts. If each channel lives in a separate system, your staff loses the full picture.</p>
      <p><strong>A good answer:</strong> Calls, texts, and any email sit in one patient record, so staff can see every interaction in one place. Ideally, front office and care management conversations share that record too.</p>
      <h3>5. How customizable and accessible is the patient experience?</h3>
      <p><strong>Why it matters:</strong> Your practice has its own protocols, tone, and patient population. Older adults, patients with hearing difficulty, and patients who prefer another language all need an experience that works for them.</p>
      <p><strong>A good answer:</strong> You can rename the assistant, set the questions and timing, adjust escalation rules, and run different workflows for different patient groups. Ask which languages are supported today, how the assistant handles patients who speak slowly or are hard to understand, and how patients set their preferred channel.</p>
      <h3>6. How do you handle consent, opt-outs, and AI disclosure?</h3>
      <p><strong>Why it matters:</strong> Automated calls and texts are regulated. The FCC has <Link href="https://www.fcc.gov/document/fcc-makes-ai-generated-voices-robocalls-illegal">confirmed that AI-generated voices count as "artificial" voices</Link> under the Telephone Consumer Protection Act (TCPA), so consent rules apply to AI calls. Texting from standard business phone numbers also typically requires carrier registration (A2P 10DLC), depending on the number type.</p>
      <p><strong>A good answer:</strong> The vendor explains how patient consent is captured and documented, how patients opt out (for example, by replying STOP), whether the assistant identifies itself as an AI, and who manages carrier registration.</p>
      <h3>7. What do you measure, and how do you define it?</h3>
      <p><strong>Why it matters:</strong> "High engagement" means nothing without a definition. One vendor's "reached" is another vendor's "dialed."</p>
      <p><strong>A good answer:</strong> Specific numbers, such as calls made, patients reached, two-way conversations, and alerts sent, with a plain definition of each. Ask to see a sample report.</p>
      <h3>8. How does it work with our EHR and other systems?</h3>
      <p><strong>Why it matters:</strong> Integration claims are easy to make and hard to verify.</p>
      <p><strong>A good answer:</strong> A clear list of what's connected today, plus the technical options: an API, webhooks, file imports, and data exports. Ask whether data can be written back to your EHR, what integration costs extra, and for a reference customer on your system. Be cautious of "we integrate with everything."</p>
      <h3>9. How long does implementation take, and what support is included?</h3>
      <p><strong>Why it matters:</strong> A long implementation delays results and ties up staff. Weak support turns small problems into big ones.</p>
      <p><strong>A good answer:</strong> A realistic timeline with named steps: setup, script review, test calls, a small pilot, then full launch. Ask what your team needs to provide, what training is included, and who you call when something goes wrong.</p>
      <h3>10. What will it really cost?</h3>
      <p><strong>Why it matters:</strong> Pricing models vary widely: per patient, per call, per minute, per message, or a flat fee.</p>
      <p><strong>A good answer:</strong> A clear quote that covers setup, monthly fees, usage, and any per-text or per-minute charges. Ask what happens if your volume grows.</p>
      <h2>Red flags when evaluating AI patient outreach vendors</h2>
      <ul>
      <li><strong>No BAA, or hesitation about signing one.</strong><strong> This should be a non-starter.</strong></li>
      <li><strong>Vague escalation.</strong><strong> If the vendor can't explain what happens when a patient reports a symptom, keep looking.</strong></li>
      <li><strong>Metrics without definitions.</strong><strong> Big percentages with no explanation of what was counted.</strong></li>
      <li><strong>"We integrate with every EHR."</strong><strong> Ask for the specific list and a reference customer on your system.</strong></li>
      <li><strong>Claims that the AI makes clinical decisions.</strong><strong> An outreach assistant should gather information and alert staff, not diagnose or change treatment.</strong></li>
      <li><strong>No way to reach a human.</strong><strong> Patients should always be able to get to your staff.</strong></li>
      </ul>
      <h2>5 scenarios to test before you buy</h2>
      <p>Don't judge a platform on a scripted demo alone. Ask each vendor to run these situations with test patient data, and to show you both what the patient hears and what your staff sees afterward: the conversation record, alerts, follow-up tasks, and reports.</p>
      <div className="overflow-x-auto"><table><thead><tr><th scope="col">Test scenario</th><th scope="col">What to look for</th></tr></thead><tbody>
<tr><td>A patient reports worsening symptoms</td><td>The assistant follows your safety protocol, gives emergency direction when needed, and alerts staff with the right priority</td></tr>
<tr><td>A patient asks to speak with a nurse</td><td>The call transfers, or a clear fallback kicks in if no one is available</td></tr>
<tr><td>A patient misses the call but replies by text</td><td>Both channels show up in one conversation history</td></tr>
<tr><td>A patient answers in another language</td><td>The assistant responds in a supported language or routes the patient appropriately</td></tr>
<tr><td>A patient asks to stop receiving messages</td><td>The opt-out is honored right away and recorded</td></tr>
</tbody></table></div>
      <p><em>Want to try these scenarios on Lola? </em><LolaCallModal source="how-to-choose-ai-patient-outreach-platform"><button className="text-purple-700 underline">Get a call from Lola</button></LolaCallModal><em> and test her yourself.</em></p>
      <h2>AI patient outreach vendor scorecard</h2>
      <p>Score each vendor from 0 (not shown) to 5 (excellent) on each area, multiply by the weight, and add up the results for a score out of 100. These weights are a suggested starting point. Adjust them to your priorities. Treat a BAA and a working escalation process as pass/fail: a vendor that fails either is out, whatever its total.</p>
      <div className="overflow-x-auto"><table><thead><tr><th scope="col">Evaluation area</th><th scope="col">Weight</th><th scope="col">Vendor A</th><th scope="col">Vendor B</th><th scope="col">Vendor C</th></tr></thead><tbody>
<tr><td>HIPAA, privacy, and security</td><td>20%</td><td></td><td></td><td></td></tr>
<tr><td>Clinical escalation and safety</td><td>20%</td><td></td><td></td><td></td></tr>
<tr><td>Live human handoff</td><td>10%</td><td></td><td></td><td></td></tr>
<tr><td>Voice and two-way SMS on one record</td><td>10%</td><td></td><td></td><td></td></tr>
<tr><td>Consent and compliance</td><td>10%</td><td></td><td></td><td></td></tr>
<tr><td>EHR and system integration</td><td>10%</td><td></td><td></td><td></td></tr>
<tr><td>Customization and accessibility</td><td>5%</td><td></td><td></td><td></td></tr>
<tr><td>Metrics and reporting</td><td>5%</td><td></td><td></td><td></td></tr>
<tr><td>Implementation and support</td><td>5%</td><td></td><td></td><td></td></tr>
<tr><td>Pricing and total cost</td><td>5%</td><td></td><td></td><td></td></tr>
</tbody></table></div>
      <p><em>Example: a score of 4 out of 5 on a 20% area adds 16 points (4 ÷ 5 × 20).</em></p>
      <h2>How Positive Check answers these questions</h2>
      <p>Positive Check is an <Link href="/platform">AI patient engagement platform</Link> built around Lola, a conversational AI assistant for medical practices and care management teams. Here are our answers, so you can compare us on specifics.</p>
      <div className="overflow-x-auto"><table><thead><tr><th scope="col">Question</th><th scope="col">Positive Check's answer</th></tr></thead><tbody>
<tr><td>Data protection</td><td>We sign a BAA before any patient data is exchanged and have BAAs with our technology partners. Data is encrypted in transit (TLS) and at rest, with unique user IDs, role-based permissions, automatic logoff, multi-factor authentication, and audit logs. See our <Link href="/about/clinical-standards">clinical standards and security page</Link>. Call data is kept for one year by default, and retention can be customized. We don't use patient data to train AI models, and our AI model provider operates under a BAA with us and doesn't train on our data. We improve Lola by refining her prompts.</td></tr>
<tr><td>Clinical escalation</td><td>Lola flags concerns as prioritized alerts. Separate rule-based thresholds check every call independently of the AI and can add alerts the AI missed, never remove them. An independent quality-assurance engine re-analyzes every call outcome and sends mismatches to a review queue. Red-flag symptom reports include direction to call 911.</td></tr>
<tr><td>Live transfer</td><td>Mid-call transfer to your care team for routine, urgent, or emergency needs, based on your routing setup and staff availability.</td></tr>
<tr><td>Voice, SMS, one record</td><td>Voice calls, two-way SMS, and email. Common text uses include appointment confirmations and reminders, billing reminders, shipping notifications, check-ins, and reminders like flu shots. Front office and care management conversations share one patient record.</td></tr>
<tr><td>Customization</td><td>Rename Lola, set your own questions, schedules, and escalation rules, and run outreach campaigns of almost any type or frequency.</td></tr>
<tr><td>Languages</td><td>Lola can talk with patients in many languages. Tell us which languages your patients speak, and we'll set up and test each one before launch.</td></tr>
<tr><td>Consent and opt-out</td><td>Patients can opt out of calls, texts, or both, using words like "stop" or "opt out." Patients can also choose to receive only calls or only texts. How Lola discloses that she's an AI is customizable to meet applicable regulations. We handle carrier registration for texting (A2P 10DLC) as part of setup. You just provide your business details.</td></tr>
<tr><td>Integrations</td><td>Developer REST API with API keys, rate limits, and OpenAPI documentation, plus webhooks for patients, calls, transcripts, alerts, and analytics. See our <Link href="/resources/implementation-guide">integration and implementation guide</Link>.</td></tr>
<tr><td>Metrics</td><td>First-party program figures, September to November 2026: more than 75% of enrolled patients reached each month, meaning they completed a successful check-in by phone or text, 6,000+ outreach calls a month, 1,400+ two-way conversations a month, and 250+ alerts routed to care teams monthly.</td></tr>
<tr><td>Launch and support</td><td>Every launch includes signing the BAA, discovery calls to understand your requirements, building and tuning prompts, testing, and deployment. Timelines depend on the project, and can be as short as one week for practices ready to move fast.</td></tr>
<tr><td>Pricing</td><td>Contact us for a quote based on patient volume, outreach needs, and integration requirements. Use our <Link href="/roi-calculator">ROI calculator</Link> to estimate the impact.</td></tr>
<tr><td>Clinical boundaries</td><td>Lola gathers information and escalates concerns. Your clinicians make every clinical decision.</td></tr>
</tbody></table></div>
      <p>Practices can use Lola for <Link href="/solutions">front office</Link> work like new patient leads, scheduling, and reminders, for care management programs like <Link href="/solutions/remote-patient-monitoring">Remote Patient Monitoring</Link> and <Link href="/solutions/chronic-care-management">Chronic Care Management</Link>, or both.</p>
      <p>Use the scorecard to <Link href="/compare">compare patient outreach vendors</Link> or explore <Link href="/blog/ai-check-in-calls-remote-patient-monitoring">how four platforms handle RPM check-ins</Link>.</p>
      <PostFAQ items={OUTREACH_GUIDE_FAQ} />
      <h2>Don't just compare AI patient outreach platforms. Experience one.</h2>
      <p>The best way to evaluate an AI assistant is from the patient's side. Hear how Lola sounds, ask her an unexpected question, and see how she handles it.</p>
      <p>Whether you're looking at appointment reminders, new patient follow-up, RPM, CCM, or ongoing check-ins, we'll show you how Positive Check fits your workflows and where your staff stays in control. Bring your scorecard. We'll answer every question.</p>
      <ul>
      <li><LolaCallModal source="how-to-choose-ai-patient-outreach-platform"><button className="text-purple-700 underline">Get a call from Lola</button></LolaCallModal></li>
      <li><RequestDemoModal source="how-to-choose-ai-patient-outreach-platform"><button className="text-purple-700 underline">Schedule a personalized demo</button></RequestDemoModal></li>
      <li><strong>Or call Positive Check at <a href="tel:+18585229524">(858) 522-9524</a></strong></li>
      </ul>
    </article>
  )
}
