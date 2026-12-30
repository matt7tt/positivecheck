import Image from 'next/image'
import Link from 'next/link'
import { PostMeta } from './post-blocks'
import { LolaCallModal } from '@/components/lola-call-modal'
import { VIRTUAL_ASSISTANT_POST as post } from '@/lib/blog-posts'

export const VIRTUAL_ASSISTANT_IMAGE_ALT = 'Woman smiling during a phone call at her desk beside an open laptop'


export const VIRTUAL_ASSISTANT_FAQ = [
  {
    question: 'What’s the difference between an AI receptionist and AI patient outreach?',
    answer: 'An AI receptionist mainly answers incoming calls, books appointments, and sends reminders. AI patient outreach holds two-way check-in conversations with patients between visits and alerts staff when a patient needs attention. Some platforms, including Positive Check, do both.',
  },
  {
    question: 'What’s the difference between appointment reminders and patient check-ins?',
    answer: 'Appointment reminders help patients show up for scheduled visits. Check-ins are conversations about how patients are doing between visits, with their answers documented and concerns sent to staff.',
  },
  {
    question: 'Can I use Positive Check alongside my existing AI receptionist?',
    answer: 'Yes. Positive Check can focus on between-visit check-ins while your current receptionist or answering service keeps handling front desk calls.',
  },
  {
    question: 'Can AI check-ins help with patient retention?',
    answer: 'They can help by keeping regular contact, surfacing concerns early, and giving staff more chances to address them. Results depend on your program, your patients, and how your team follows up.',
  },
  {
    question: 'Will patients actually answer check-in calls?',
    answer: 'Many do, especially when the practice introduces the assistant by name at enrollment. See how to introduce an AI care assistant to patients.',
    linkedAnswer: <>Many do, especially when the practice introduces the assistant by name at enrollment. See <Link href="/blog/introducing-ai-care-assistant-to-patients">how to introduce an AI care assistant to patients</Link>.</>,
  },
]

export function VirtualAssistantPost() {
  return (
    <article className="space-y-4 text-gray-700 leading-relaxed [&_h2]:pt-6 [&_h2]:text-2xl [&_h2]:font-bold [&_h3]:pt-3 [&_h3]:text-xl [&_h3]:font-semibold [&_ul]:list-disc [&_ul]:pl-6 [&_a]:text-purple-700 [&_a]:underline [&_td]:border [&_td]:p-3 [&_th]:border [&_th]:bg-purple-50 [&_th]:p-3 [&_table]:w-full [&_table]:text-left">
      <h1 className="text-4xl font-bold text-pc-navy">{post.title}</h1>
      <PostMeta {...post} />
      <Image src={post.image} alt={VIRTUAL_ASSISTANT_IMAGE_ALT} width={1920} height={1080} priority className="w-full rounded-lg" />
      <p><strong>Quick answer:</strong> An AI receptionist mainly helps a practice manage patient access: incoming calls, scheduling, confirmations, and routine questions. AI patient outreach does a different job: it contacts patients between visits, asks how they’re doing, and alerts staff when someone needs follow-up. For recurring-care practices like GLP-1 and weight loss, testosterone replacement therapy (TRT), hormone therapy, and membership clinics, regular check-ins support engagement and retention. Positive Check can work alongside your existing AI receptionist, or handle both jobs.</p>
      <p>“We already have a virtual assistant” is one of the most common things practice managers say when they hear about AI patient outreach. It’s a fair point. If you’ve already invested in a tool that answers calls and books visits, why add another?</p>
      <p>The answer is that “virtual assistant” covers very different tools. Most are built around appointments. But for many recurring-care practices, the bigger risk is the patients who quietly stop calling.</p>
      <h2>What scheduling assistants do well</h2>
      <p>AI receptionists and scheduling bots solve a real problem. Front desks miss calls during busy hours, and every missed call can be a lost appointment. A good scheduling assistant:</p>
      <ul>
        <li>Answers calls and texts when staff are busy or the office is closed</li>
        <li>Books, confirms, and reschedules appointments</li>
        <li>Sends reminders and recall messages</li>
        <li>Answers common questions and routes calls to the right person</li>
      </ul>
      <p>If that’s what you bought, it’s probably doing its job.</p>
      <h2>The gap they leave: what happens between appointments</h2>
      <p>Scheduling assistants are built around appointments and administrative tasks. Even when they make outbound calls or send reminders, the conversation is usually about getting the patient onto the calendar.</p>
      <p>But in recurring-care programs, some of the most important conversations happen between appointments. Patients may have side effects, feel discouraged by slow progress, run into problems with their medication, or simply lose motivation. Without regular contact, the practice may not know there’s a problem until the patient misses a refill or cancels.</p>
      <p>Catching those patients takes a different kind of conversation: a regular check-in that asks how they’re doing, notices when something is off, and gets the right person involved early.</p>
      <h2>AI receptionist vs. patient check-ins</h2>
      <div className="overflow-x-auto" role="region" aria-label="AI receptionist vs. patient check-ins" tabIndex={0}>
        <table className="min-w-[560px] text-sm sm:text-base">
          <thead><tr><th scope="col">Feature</th><th scope="col">AI receptionist or scheduling assistant</th><th scope="col">Patient check-in assistant</th></tr></thead>
          <tbody>
            <tr><th scope="row">Main purpose</th><td>Patient access and front desk efficiency</td><td>Ongoing engagement between visits</td></tr>
            <tr><th scope="row">Communication</th><td>Mostly inbound, plus reminders and recalls</td><td>Scheduled outreach and follow-up</td></tr>
            <tr><th scope="row">Conversation content</th><td>Appointments and practice information</td><td>How the patient feels, progress, side effects, concerns</td></tr>
            <tr><th scope="row">Frequency</th><td>As needed, around appointments</td><td>Recurring, based on your program</td></tr>
            <tr><th scope="row">What happens next</th><td>An appointment on the calendar</td><td>Staff are alerted when a patient needs attention</td></tr>
            <tr><th scope="row">What it measures</th><td>Calls answered, appointments booked</td><td>Successful check-ins, concerns flagged</td></tr>
            <tr><th scope="row">Business goal</th><td>Fill the schedule, reduce front desk workload</td><td>Keep patients engaged and enrolled</td></tr>
          </tbody>
        </table>
      </div>
      <p>Some platforms do both. Positive Check is one of them. The point is that these are two different jobs, whichever tools you use for them.</p>
      <p>For practices that depend on recurring monthly revenue, getting a patient through the door is only the beginning. Scheduling assistants help you book patients. Check-ins help you keep them. Both matter for a healthy practice.</p>
      <h2>Example: a patient in a monthly weight loss program</h2>
      <p><em>Illustrative scenario.</em></p>
      <p><strong>With a scheduling assistant only:</strong> the patient’s first visit is booked, and they get a reminder before it. Between visits, they get discouraged by slow progress. The practice may not hear about it until a missed appointment or cancellation.</p>
      <p><strong>With check-ins added:</strong> the first visit is booked the same way. Then Lola calls for a weekly check-in. The patient mentions they’re frustrated with their progress. The care team gets an alert and decides how to follow up.</p>
      <p><strong>The difference:</strong> the practice gets a chance to address the concern before the patient decides to quit.</p>
      <h2>Signs your practice needs check-ins, not just scheduling</h2>
      <ul>
        <li>Patients cancel without first raising their concerns</li>
        <li>Patients miss refills, lab visits, or follow-ups</li>
        <li>Staff spend hours on routine outbound calls</li>
        <li>Side effects or concerns come up only after a patient is frustrated</li>
        <li>There’s no consistent process for contacting patients between visits</li>
        <li>Scheduling works well, but retention is still a worry</li>
      </ul>
      <p>If these sound familiar, a better scheduling tool alone may not fix them. The opportunity is in how your practice engages patients between visits.</p>
      <h2>You don’t have to replace your virtual assistant</h2>
      <p>Positive Check can work alongside the scheduling assistant, answering service, or chatbot you already use. Lola, Positive Check’s AI assistant, contacts patients by phone or two-way text on the schedule you choose. She asks the questions you set about progress, wellness, and concerns, documents their answers, and alerts your staff when follow-up is needed. Prioritized alerts, independent review of conversations, and live transfers to staff help your team focus on the patients who need them.</p>
      <p>You have two options:</p>
      <ul>
        <li><strong>Add it:</strong> keep your current scheduling tool and use Positive Check for between-visit check-ins.</li>
        <li><strong>Consolidate:</strong> use Positive Check for both. Lola can also answer calls, send reminders and confirmations, and book visits into your calendar availability, with front office and check-in conversations in one patient record.</li>
      </ul>
      <p>Patients do respond. Across Positive Check’s current programs, more than 75% of enrolled patients completed a successful check-in by phone or text each month from September to November 2026. And because these conversations include health information, we sign a Business Associate Agreement (BAA) with every customer. Your staff stay in charge of every clinical decision.</p>
      <h2>Frequently asked questions</h2>
      {VIRTUAL_ASSISTANT_FAQ.map(({ question, answer, linkedAnswer }) => (
        <div key={question} className="space-y-2">
          <h3>{question}</h3>
          <p>{linkedAnswer ?? answer}</p>
        </div>
      ))}
      <h2>Your scheduling assistant books appointments. Lola keeps patients engaged between them.</h2>
      <p>You may not need another front office tool. You may need a better way to stay connected with the patients already in your program. Hear how a check-in sounds from the patient’s side, and see how Positive Check would fit alongside the tools you use today.</p>
      <div className="flex flex-wrap items-center gap-4 py-3">
        <LolaCallModal source={post.slug}>
          <button className="rounded-lg bg-purple-700 px-5 py-3 font-semibold text-white hover:bg-purple-800">Get a check-in call from Lola</button>
        </LolaCallModal>
        <a href="/book" className="font-semibold">Book a 15-minute call</a>
      </div>
      <p>Related: <Link href="/blog/ai-patient-outreach-glp-1-clinics">AI patient outreach for GLP-1 clinics</Link> and <Link href="/blog/how-to-choose-ai-patient-outreach-platform">how to choose an AI patient outreach platform</Link>.</p>
    </article>
  )
}
