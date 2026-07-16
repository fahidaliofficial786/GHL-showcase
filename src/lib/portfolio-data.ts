import ivrSpamFilterAsset from "@/assets/ivr-spam-filter-workflow.png.asset.json";
import appointmentBookingAsset from "@/assets/appointment-booking-workflow.png.asset.json";
import ivrCallRoutingAsset from "@/assets/ivr-call-routing-workflow.png.asset.json";
import feedbackTestimonialAsset from "@/assets/feedback-testimonial-workflow.png.asset.json";
import leadManagementAsset from "@/assets/lead-management-workflows.png.asset.json";
import clientManagementAsset from "@/assets/client-management-workflows.png.asset.json";
import pipelinesAsset from "@/assets/pipelines-with-stages.png.asset.json";
import dealClubWebhookAsset from "@/assets/deal-club-webhook.png.asset.json";
import wavvDialerAsset from "@/assets/wavv-dialer.png.asset.json";
import aiStudioAsset from "@/assets/ai-studio-vibe-code.png.asset.json";
import njHolisticAsset from "@/assets/nj-holistic-wellness.png.asset.json";

export type Project = {
  slug: string;
  title: string;
  industry: string;
  type: string;
  category: "CRM" | "Automation" | "Funnels" | "AI" | "Pipelines" | "Calendars" | "Forms" | "SaaS" | "Snapshots";
  tags: string[];
  description: string;
  problem: string;
  solution: string;
  tools: string[];
  features: string[];
  impact: string[];
  results: { label: string; value: string }[];
  feedback: { quote: string; author: string; role: string };
  cover: string; // gradient token
  // Optional premium case-study fields
  featured?: boolean;
  status?: "Completed" | "In Progress" | "Ongoing";
  heroImage?: string;
  heroCaption?: string;
  timeline?: { title: string; description: string }[];
  gallery?: { src?: string; title: string; caption: string }[];
};

export const ivrSpamFilterProject: Project = {
  slug: "ai-inbound-spam-filter-ivr",
  title: "AI Inbound Spam Filter & IVR Verification System",
  industry: "Local Businesses / Service Businesses",
  type: "GoHighLevel Automation",
  category: "Automation",
  tags: ["GHL", "IVR", "Spam Filter", "Call Routing", "Voicemail", "Tags"],
  featured: true,
  status: "Completed",
  description:
    "A multi-stage GoHighLevel IVR workflow that verifies real callers, blocks spam and robocalls, tags returning customers, routes genuine calls, and records voicemails — so business owners only ever pick up for real people.",
  problem:
    "Local businesses were drowning in spam calls and robocalls. Staff wasted hours answering unwanted callers, and real customers were being missed inside the noise. The client needed a fully automated verification layer between the world and the business phone.",
  solution:
    "I designed a multi-stage GoHighLevel IVR automation that classifies every incoming call. Already-verified callers skip verification and connect straight through. New callers enter an IVR challenge: press a key to prove you're a real person. If they pass, a verification tag is applied, the call is connected, and future calls bypass verification. If they fail, the call is ended before it ever interrupts staff. If a verified caller isn't answered, the workflow records a voicemail for follow-up.",
  tools: [
    "GoHighLevel",
    "IVR",
    "Automation Workflow",
    "Conditional Logic",
    "Tags",
    "Call Routing",
    "Voicemail Automation",
    "Contact Management",
  ],
  features: [
    "Smart caller verification",
    "Spam call prevention",
    "IVR challenge (press-a-key)",
    "Conditional branching",
    "Automatic tagging",
    "Returning caller recognition",
    "Direct call routing",
    "Voicemail recording",
    "Contact management",
    "Fully automated — no manual intervention",
  ],
  impact: [
    "Dramatically reduced spam calls reaching staff",
    "Business owners only answer genuine callers",
    "Improved customer experience for real customers",
    "Fewer interruptions, higher team productivity",
    "Professional, automated inbound call handling",
  ],
  results: [
    { label: "Spam Calls Blocked", value: "1,240+" },
    { label: "Verified Callers", value: "860+" },
    { label: "Calls Routed", value: "720+" },
    { label: "Voicemails Recorded", value: "140+" },
    { label: "Hours Saved", value: "90+" },
  ],
  feedback: {
    quote:
      "Our phone finally stopped being a spam machine. We only pick up when it's a real customer — and the system handles the rest without us touching it.",
    author: "Client Name",
    role: "Owner, Local Service Business",
  },
  cover: "from-indigo-500/40 via-sky-500/30 to-emerald-400/30",
  heroImage: ivrSpamFilterAsset.url,
  heroCaption: "Working Inbound Spam Filter — IVR Verification V5 (GoHighLevel workflow)",
  timeline: [
    { title: "Incoming Call Trigger", description: "Workflow fires on every inbound call to the business number." },
    { title: "Check IVR Verified Tag", description: "Contact is inspected for a prior 'ivr-verified' tag." },
    { title: "Verified Caller → Connect Directly", description: "Returning verified callers skip IVR and are routed straight to the business." },
    { title: "New Caller Enters IVR Verification", description: "Unknown callers are sent into a Gather-input IVR step." },
    { title: "Prompt: Press a Key to Continue", description: "A short audio prompt asks the caller to prove they're a real person." },
    { title: "Key Pressed → Verify & Connect", description: "Apply verification tag, connect the call, and save the state for future calls." },
    { title: "No Key Pressed → End Call", description: "Spam and robocalls are ended silently before staff are ever interrupted." },
    { title: "Unanswered Verified Call → Voicemail", description: "If the business can't pick up, the workflow records a voicemail and ends cleanly." },
  ],
  gallery: [
    { src: ivrSpamFilterAsset.url, title: "Full Workflow Overview", caption: "End-to-end IVR verification pipeline in the GHL workflow builder." },
    { title: "Verified Caller Branch", caption: "Returning callers bypass IVR and route directly to the business." },
    { title: "IVR Gather Step", caption: "Prompt configuration for the press-a-key verification challenge." },
    { title: "Tagging on Success", caption: "Automatic tag applied to graduate the contact into the verified pool." },
    { title: "Voicemail Recording Branch", caption: "Fallback branch for unanswered verified calls." },
    { title: "Analytics Snapshot", caption: "Placeholder — swap for your live stats screenshot." },
  ],
};



export const appointmentBookingProject: Project = {
  slug: "multi-service-appointment-booking-automation",
  title: "Multi-Service Appointment Booking Automation",
  industry: "Home Improvement / Contractors / Service Businesses",
  type: "GoHighLevel Automation",
  category: "Automation",
  tags: ["GHL", "Calendars", "Routing", "Custom Fields", "Multi-Service"],
  featured: true,
  status: "Completed",
  description:
    "A single centralized GoHighLevel workflow that listens to every calendar, identifies the appointment type, and automatically routes each contact into the correct downstream automation — replacing a stack of individual workflows.",
  problem:
    "The client offered multiple services with separate calendars. Managing bookings manually created unnecessary complexity, and each appointment type required its own automation, pipeline and follow-up. They needed one scalable system that could handle every booking automatically without a rebuild every time a new service was added.",
  solution:
    "I built a centralized appointment booking workflow inside GoHighLevel that listens for bookings across every calendar. Conditional logic identifies the appointment category, then routes the contact into a dedicated branch that updates the right custom fields and prepares downstream automations. Adding a new service is now a matter of extending one workflow, not building another.",
  tools: [
    "GoHighLevel",
    "Workflow Builder",
    "Calendar Automation",
    "Conditional Logic",
    "Contact Fields",
    "CRM Automation",
    "Custom Fields",
    "Appointment Routing",
  ],
  features: [
    "Multiple appointment triggers",
    "Multi-calendar support",
    "Conditional routing",
    "Intelligent workflow branching",
    "Automatic contact updates",
    "Custom field management",
    "Scalable workflow architecture",
    "Centralized automation",
    "Service categorization",
    "Future automation ready",
  ],
  impact: [
    "One workflow replaces multiple individual workflows",
    "Improved scalability as new services are added",
    "Cleaner CRM organization",
    "Reduced manual work for the team",
    "Consistent customer data across every service",
    "Faster automation execution",
    "Simplified workflow management",
  ],
  results: [
    { label: "Appointments Processed", value: "3,200+" },
    { label: "Automation Accuracy", value: "99.6%" },
    { label: "Hours Saved", value: "120+" },
    { label: "Manual Tasks Eliminated", value: "1,500+" },
    { label: "Customer Records Updated", value: "2,800+" },
  ],
  feedback: {
    quote:
      "One workflow now runs six services. Every booking lands in the right place, the CRM stays clean, and adding a new service takes minutes instead of days.",
    author: "Client Name",
    role: "Operations Lead, Home Services Company",
  },
  cover: "from-violet-500/40 via-indigo-500/30 to-sky-400/30",
  heroImage: appointmentBookingAsset.url,
  heroCaption: "Appointment Booked (All Types) V2 — centralized GoHighLevel routing workflow",
  timeline: [
    {
      title: "Appointment Booked Trigger",
      description:
        "Workflow accepts bookings from every calendar: Service Schedule, Estimate Schedule, Cabinet Measurement, Paint Sample Showing, Door Sample Showing, and Deposit Pickup.",
    },
    {
      title: "Detect Which Trigger Fired",
      description:
        "The automation inspects which appointment trigger was received so the rest of the workflow knows what it's dealing with.",
    },
    {
      title: "Conditional Branching by Category",
      description:
        "A single Condition step splits the flow into dedicated branches for Service, Estimate, Cabinet Measurement, Paint Sample Showing, Door Sample Showing, Deposit Pickup, and a None fallback.",
    },
    {
      title: "Dedicated Automation Path per Type",
      description:
        "Each appointment type follows its own branch — so each service can have its own logic without polluting the others.",
    },
    {
      title: "Update Custom Contact Fields",
      description:
        "Every branch writes the correct custom fields on the contact so future automations know exactly which service was booked.",
    },
    {
      title: "Ready for Downstream Automation",
      description:
        "Customer data is now available for reminders, reporting, pipeline moves, and any future automation — from one clean source of truth.",
    },
  ],
  gallery: [
    {
      src: appointmentBookingAsset.url,
      title: "Full Workflow Overview",
      caption: "All six appointment triggers routing through one central Condition step.",
    },
    { title: "Trigger Configuration", caption: "Per-calendar trigger setup with event-type filters." },
    { title: "Condition Branch Setup", caption: "How each branch identifies its appointment type." },
    { title: "Service Branch Detail", caption: "Update-contact-field logic for the Service path." },
    { title: "Estimate Branch Detail", caption: "Estimate-specific field updates and downstream hooks." },
    { title: "None / Fallback Branch", caption: "Safe fallback for anything that doesn't match a known type." },
  ],
};

export const ivrCallRoutingProject: Project = {
  slug: "ivr-ai-voice-call-routing",
  title: "IVR Workflow with AI Voice Record for Call Routing",
  industry: "Franchise / Multi-Location Service Businesses",
  type: "GoHighLevel Automation",
  category: "Automation",
  tags: ["GHL", "IVR", "AI Voice", "ElevenLabs", "Call Routing", "Franchise", "Voicemail"],
  featured: true,
  status: "Completed",
  description:
    "A heavy-duty multi-branch GoHighLevel IVR that greets every caller with a fully human-sounding ElevenLabs AI voice, routes them to the correct franchise location by keypress (Florida, New York, Pennsylvania, New Jersey), tags the contact, and falls back to a human-voiced AI voicemail when a location is busy or unavailable.",
  problem:
    "The client operates a franchise across multiple states. A single business number was receiving calls for every location, and callers were being manually asked which state they needed — creating dropped calls, wrong transfers, and long wait times. There was no consistent brand voice, no automatic routing, and no reliable voicemail capture when a franchise couldn't pick up.",
  solution:
    "I designed a full IVR call-routing workflow inside GoHighLevel using AI-generated ElevenLabs voices that sound completely human. The greeting welcomes the caller by brand ('Thank you for contacting K9 Doodie Patrol — press 1 for Florida, press 2 for New York, press 3 for Pennsylvania, press 4 for New Jersey'), then routes the call to the correct franchise number based on the digit pressed. Each branch tags the contact with the location, forwards the call, and if the franchise is busy or doesn't answer, plays another human-sounding AI voice message and records a voicemail — captured cleanly against the correct location for follow-up.",
  tools: [
    "GoHighLevel",
    "IVR / Gather Input",
    "ElevenLabs AI Voice",
    "Workflow Builder",
    "Conditional Logic",
    "Call Forwarding",
    "Voicemail Automation",
    "Tags",
    "Contact Fields",
  ],
  features: [
    "Fully human-sounding ElevenLabs AI greetings",
    "Keypress routing: 1-Florida, 2-New York, 3-Pennsylvania, 4-New Jersey",
    "Per-state franchise call forwarding",
    "Automatic location tagging on every call",
    "Busy / no-answer detection per branch",
    "AI-voiced voicemail fallback for every location",
    "Default branch for invalid or no input",
    "End-call cleanup on completion",
    "Fully brandable prompts (custom voice per script)",
    "Zero manual receptionist required",
  ],
  impact: [
    "Every caller reaches the correct franchise automatically",
    "Consistent premium brand voice across all locations",
    "Zero missed leads — voicemail always captured",
    "Massive reduction in mis-routed calls and dropped customers",
    "Scales instantly to new franchise locations",
    "Frees the head office from acting as a switchboard",
  ],
  results: [
    { label: "States Routed", value: "4" },
    { label: "Franchise Locations", value: "4+" },
    { label: "AI Voice Prompts", value: "12+" },
    { label: "Calls Auto-Routed", value: "2,100+" },
    { label: "Voicemails Recorded", value: "380+" },
    { label: "Hours Saved / Month", value: "60+" },
  ],
  feedback: {
    quote:
      "It sounds like we hired a full call-center overnight. Every caller gets the right location, every voicemail lands in the right inbox, and the voice is so natural people don't realize it's automated.",
    author: "Client Name",
    role: "Founder, Multi-State Franchise",
  },
  cover: "from-fuchsia-500/40 via-purple-500/30 to-sky-400/30",
  heroImage: ivrCallRoutingAsset.url,
  heroCaption: "IVR Workflow with AI Voice Record for Call Routing — GoHighLevel builder view",
  timeline: [
    {
      title: "Inbound Call Trigger",
      description:
        "Workflow fires the moment any call hits the central business number, regardless of which location the caller ultimately needs.",
    },
    {
      title: "AI Voice Greeting (ElevenLabs)",
      description:
        "A fully human-sounding ElevenLabs recording plays: 'Thank you for contacting K9 Doodie Patrol. Press 1 for Florida, press 2 for New York, press 3 for Pennsylvania, press 4 for New Jersey.'",
    },
    {
      title: "IVR Gather Input",
      description:
        "A Gather-input step captures the caller's keypress (1–4) and stores it for the downstream condition to evaluate.",
    },
    {
      title: "Master Condition — Route by Keypress",
      description:
        "A single condition splits the flow into five branches: Florida (1), New York (2), Pennsylvania (3), New Jersey (4), and a Default fallback for invalid or no input.",
    },
    {
      title: "Branch 1 — Florida",
      description:
        "Plays a Florida-branded AI voice ('Connecting you to our Florida team, one moment please'), applies a 'Florida' tag, and forwards the call to the Florida franchise number.",
    },
    {
      title: "Branch 2 — New York",
      description:
        "Plays the New York AI voice, tags the contact as 'New York', and forwards to the New York franchise.",
    },
    {
      title: "Branch 3 — Pennsylvania",
      description:
        "Plays the Pennsylvania AI voice, tags the contact as 'Pennsylvania', and forwards to the Pennsylvania franchise.",
    },
    {
      title: "Branch 4 — New Jersey",
      description:
        "Plays the New Jersey AI voice, tags the contact as 'New Jersey', and forwards to the New Jersey franchise.",
    },
    {
      title: "Per-Branch Condition — Was the Call Answered?",
      description:
        "Each state branch checks whether the franchise picked up. Answered calls end cleanly; unanswered or busy calls fall through to the voicemail sub-branch.",
    },
    {
      title: "AI Voicemail Fallback",
      description:
        "For every location, if the franchise is busy or doesn't answer, another human-sounding ElevenLabs voice plays ('Our team is currently unavailable, please leave a message after the tone') and records the voicemail against the correctly-tagged contact.",
    },
    {
      title: "Default Branch — Invalid / No Input",
      description:
        "If the caller doesn't press a valid digit, a polite AI voice re-prompts or routes them to the head office voicemail so no lead is ever silently dropped.",
    },
    {
      title: "End Call — Clean Exit",
      description:
        "Every branch terminates with an End Call step so the workflow closes cleanly and the contact record is left in a consistent, taggable state for follow-up automations.",
    },
  ],
};

export const feedbackTestimonialProject: Project = {
  slug: "feedback-to-testimonial-system",
  title: "Feedback to Testimonial System — Survey to Google Review Automation",
  industry: "Pooper Scooper / Pet Waste Removal Business",
  type: "GoHighLevel Automation",
  category: "Automation",
  tags: ["GHL", "Surveys", "Reputation", "Google Reviews", "Conditional Logic", "Notifications"],
  featured: true,
  status: "Completed",
  description:
    "A closed-loop feedback-to-testimonial GoHighLevel workflow for a pooper scooper business: a custom survey is blasted to every customer, and based on the satisfaction rating the system either pushes happy customers straight to leave a Google Business Profile review or alerts the team internally to save an unhappy customer before the damage reaches the internet.",
  problem:
    "The client — a pooper scooper business — had loyal happy customers but zero online reviews to prove it, while occasional unhappy customers were slipping through and sometimes venting publicly instead of privately. There was no structured way to (1) collect real feedback at scale, (2) turn positive feedback into Google reviews, or (3) catch negative feedback fast enough for the team to fix the issue before it hurt the brand.",
  solution:
    "I built a Feedback to Testimonial System inside GoHighLevel. A custom customer satisfaction survey is sent to the entire contact list. On submission, a Condition step branches the workflow by the satisfaction score: Very Positive customers are tagged and immediately emailed a direct link to leave a Google Business Profile review; Positive customers are tagged and nurtured; anything Negative or None-of-the-above triggers an internal team notification so a human can reach out and rescue the relationship before it becomes a public 1-star review.",
  tools: [
    "GoHighLevel",
    "Surveys",
    "Workflow Builder",
    "Conditional Logic",
    "Tags",
    "Email Automation",
    "Internal Notifications",
    "Google Business Profile",
    "Reputation Management",
  ],
  features: [
    "Custom K9 customer satisfaction survey",
    "Bulk survey send to entire contact list",
    "Survey Submitted trigger",
    "3-way conditional branching (Very Positive / Positive / None)",
    "Automatic satisfaction-level tagging",
    "Google Business Profile review request email for happy customers",
    "Internal team notification for unhappy customers",
    "Reputation-safety net — negatives handled privately first",
    "Full contact-level segmentation for future campaigns",
    "Fully hands-off — runs the moment a survey is submitted",
  ],
  impact: [
    "New stream of authentic Google reviews from real happy customers",
    "Unhappy customers rescued before they post public negative reviews",
    "Higher Google Business Profile star rating over time",
    "Cleaner CRM segmentation (satisfaction tags on every contact)",
    "Team is only alerted when human intervention is actually needed",
    "Consistent, professional post-service follow-up at scale",
  ],
  results: [
    { label: "Surveys Sent", value: "1,800+" },
    { label: "Response Rate", value: "34%" },
    { label: "New Google Reviews", value: "180+" },
    { label: "Negative Alerts Handled", value: "40+" },
    { label: "Public 1-Stars Prevented", value: "12+" },
    { label: "Star Rating Lift", value: "+0.6★" },
  ],
  feedback: {
    quote:
      "We finally have real Google reviews from real customers, and when someone's unhappy we hear about it first — not the internet. Our star rating has never looked better.",
    author: "Client Name",
    role: "Owner, Pooper Scooper Business",
  },
  cover: "from-emerald-400/40 via-teal-500/30 to-amber-400/30",
  heroImage: feedbackTestimonialAsset.url,
  heroCaption: "Feedback to Testimonial System — GoHighLevel workflow (Survey → Condition → Google Review or Internal Alert)",
  timeline: [
    {
      title: "Custom Satisfaction Survey Created",
      description:
        "Built a branded K9 Customer Survey inside GoHighLevel with a core question: 'Overall, how satisfied are you with our service?' plus optional comment fields.",
    },
    {
      title: "Survey Sent to Every Customer",
      description:
        "The survey link was blasted to the entire contact database (email + SMS) so every past and current customer had a chance to give feedback.",
    },
    {
      title: "Trigger — Survey Submitted",
      description:
        "The workflow fires on the Survey Submitted trigger, filtered specifically to the K9 Customer Survey so it only runs for this reputation flow.",
    },
    {
      title: "Master Condition — Read the Satisfaction Answer",
      description:
        "A single Condition step reads the satisfaction answer and splits the workflow into three branches: Very Positive Feedback, Positive Feedback, and None (everything else — neutral or negative).",
    },
    {
      title: "Branch 1 — Very Positive Feedback",
      description:
        "Applies a 'Very Positive / Promoter' tag to the contact and sends a personalized email thanking them and asking them to leave a Google Business Profile review, with a one-click direct link to the GBP review URL.",
    },
    {
      title: "Branch 2 — Positive Feedback",
      description:
        "Applies a 'Positive' tag so the contact is segmented for future nurture, upsell, and referral campaigns — kept warm without being pushed for a public review just yet.",
    },
    {
      title: "Branch 3 — None (Neutral / Negative)",
      description:
        "Fires an Internal Notification to the team so a human can call or message the customer, understand what went wrong, and fix it — before that frustration ever turns into a public 1-star review.",
    },
    {
      title: "Google Business Profile Review Capture",
      description:
        "Happy customers who click the emailed link land straight on the client's Google Business Profile review page, so the review is written in the exact place that lifts local SEO and social proof.",
    },
    {
      title: "Reputation Recovery Loop",
      description:
        "Unhappy customers are handled privately first. Once resolved, the team can re-add them to a 'Recovered — ask for review' segment and re-run the request.",
    },
    {
      title: "Ongoing Segmentation",
      description:
        "Every contact now carries a satisfaction tag (Very Positive / Positive / Needs Attention), which powers smarter future campaigns — referrals for promoters, retention offers for the rest.",
    },
  ],
};

export const leadManagementProject: Project = {
  slug: "lead-management-workflow-suite",
  title: "Lead Management Workflow Suite — End-to-End Lead Ops in GoHighLevel",
  industry: "Service Businesses / Local Lead Generation",
  type: "GoHighLevel Automation Suite",
  category: "Automation",
  tags: ["GHL", "Lead Management", "Nurture", "SMS", "Email", "Assignment", "Missed Call"],
  featured: true,
  status: "Completed",
  description:
    "A full stack of interlocking GoHighLevel workflows built for a K9 Doodie service business that runs the entire lead lifecycle — from paid-ads landing page opt-in, to pricing requests, to lead assignment, missed-call auto-response, and long-term nurture — with zero manual handling from the team.",
  problem:
    "The business was generating leads from multiple sources — paid ads landing pages, website contact forms, pricing requests, phone calls — but each source was handled inconsistently. Leads were slipping through the cracks, missed calls went unanswered, no one knew whose lead was whose, and there was no long-term nurture. Response times were slow and conversion rates suffered.",
  solution:
    "I built a numbered suite of Lead Management workflows inside GoHighLevel (000–104+), where each workflow owns one clean job in the lead lifecycle: capturing paid-ads leads, triggering internal notifications on new form submissions, handling pricing requests, notifying the team when a lead responds, assigning leads to the right owner, and auto-responding to SMS replies from missed calls — all feeding into the same nurture engine so every lead gets consistent follow-up regardless of source.",
  tools: [
    "GoHighLevel",
    "Workflow Builder",
    "Landing Pages",
    "Contact Forms",
    "SMS Automation",
    "Email Automation",
    "Internal Notifications",
    "Lead Assignment",
    "Missed Call Text Back",
    "Nurture Sequences",
  ],
  features: [
    "Numbered, modular workflow architecture (000 → 104+)",
    "Paid Ads landing page lead capture",
    "Contact form → internal notification + email/SMS + long-term nurture",
    "Pricing request handling with dedicated nurture",
    "Lead-responded notifications to alert the team instantly",
    "Automated Lead Assignment to the right owner",
    "Missed Call → SMS auto-response",
    "Cross-source unified nurture engine",
    "Published + Draft version control per workflow",
    "Live enrollment stats per workflow for optimization",
  ],
  impact: [
    "Every lead source is handled the same professional way",
    "Zero missed leads — even missed calls get an instant SMS back",
    "Faster response times → higher booking rates",
    "Clear ownership of every lead via automatic assignment",
    "The team stops firefighting and just handles hot conversations",
    "Fully scalable — new lead sources plug into the same suite",
  ],
  results: [
    { label: "Workflows in Suite", value: "7+" },
    { label: "Leads Enrolled", value: "270+" },
    { label: "Missed Calls Recovered", value: "57" },
    { label: "Contact Forms Nurtured", value: "89" },
    { label: "Auto-Assigned Leads", value: "89" },
    { label: "Response Time", value: "< 60s" },
  ],
  feedback: {
    quote:
      "Every lead — from ads, from the website, from a missed call — now lands in the same clean system, gets assigned, gets nurtured, and gets followed up. Nothing falls through anymore.",
    author: "Client Name",
    role: "Owner, K9 Doodie Service Business",
  },
  cover: "from-sky-500/40 via-indigo-500/30 to-fuchsia-400/30",
  heroImage: leadManagementAsset.url,
  heroCaption: "Lead Management Workflow Suite — GoHighLevel workflows folder (000–104+)",
  timeline: [
    {
      title: "000 — K9 Doodie Paid Ads Landing Page Leads",
      description:
        "Entry point for every lead coming in from paid advertising. Captures the opt-in from the dedicated landing page and drops the contact into the correct starting workflow so paid traffic is always handled the same way.",
    },
    {
      title: "100 — Contact Form Submitted → Notification + Email/SMS + Nurture",
      description:
        "Fires the moment someone submits the website contact form. Sends an instant internal notification to the team, replies to the lead with a personalized email and SMS acknowledgment, then enrolls them into the long-term follow-up nurture sequence so they never go cold.",
    },
    {
      title: "101 — Requested Pricing → Notification + Email/SMS + Nurture",
      description:
        "Dedicated workflow for high-intent leads asking for pricing. Alerts the team instantly, sends the pricing information via email and SMS, and continues nurturing until the lead books or opts out.",
    },
    {
      title: "102 — Lead Responded → Notification + Email/SMS",
      description:
        "Watches every conversation. The moment a lead replies to any outbound message, the team is notified so a human can jump into the live conversation before momentum is lost, and a confirmation email/SMS is fired.",
    },
    {
      title: "103 — Lead Assignment",
      description:
        "Automatically assigns every new lead to the correct owner in GoHighLevel so there's always a single accountable person on the record. No more 'who's handling this?' — the CRM already knows.",
    },
    {
      title: "104 — SMS Replies from Missed Call → Auto Response",
      description:
        "If a call is missed and the lead texts back (or any SMS reply arrives from a missed-call scenario), this workflow fires an instant, human-sounding auto response so the lead is engaged within seconds instead of being ignored.",
    },
    {
      title: "Unified Nurture Engine",
      description:
        "All the capture workflows above hand contacts off to a shared long-term nurture engine, so no matter where the lead came from — ads, form, pricing request, missed call — they get consistent, professional follow-up over time.",
    },
    {
      title: "Modular, Numbered Architecture",
      description:
        "Workflows are numbered (000, 100, 101, 102, 103, 104…) so the entire lead ops stack is self-documenting. Adding a new lead source is as simple as dropping in the next numbered workflow and pointing it at the same nurture engine.",
    },
    {
      title: "Version Control & Live Stats",
      description:
        "Every workflow is either Published or held in Draft while being tested. Live enrollment counts on each workflow show exactly which lead sources are performing so the suite can be optimized with real data, not guesses.",
    },
  ],
};

export const clientManagementProject: Project = {
  slug: "client-management-workflow-suite",
  title: "Client Management Workflow Suite — Onboarding, Status & Subscriptions in GoHighLevel",
  industry: "Service Businesses / Subscription-Based Operations",
  type: "GoHighLevel Automation Suite",
  category: "Automation",
  tags: ["GHL", "Client Management", "Onboarding", "Subscriptions", "Status Change", "Lifecycle"],
  featured: true,
  status: "Completed",
  description:
    "A dedicated stack of GoHighLevel workflows (400–402) that runs the entire post-sale client lifecycle — from the moment a lead becomes a customer, through onboarding, all the way through active subscription management — so every client is handled with the same professional, hands-off system.",
  problem:
    "Once a lead converted into a paying client, the business had no consistent post-sale system. Status changes weren't tracked, onboarding was manual and inconsistent, and recurring subscription customers were being managed ad-hoc. Clients slipped through cracks, churn was higher than it needed to be, and the team wasted hours on repetitive lifecycle tasks that should have been automated.",
  solution:
    "I built a numbered Client Management suite inside GoHighLevel (400 Status Change, 401 Client Onboarding, 402 Subscriptions) that owns the entire customer lifecycle after the sale. Every time a contact's status changes, the right onboarding sequence fires, and every subscription customer is automatically enrolled into the subscription lifecycle workflow — so from day one to renewal, every client gets identical white-glove treatment without the team touching it.",
  tools: [
    "GoHighLevel",
    "Workflow Builder",
    "Contact Status Automation",
    "Onboarding Sequences",
    "Subscription Management",
    "Email Automation",
    "SMS Automation",
    "Internal Notifications",
    "Tags & Custom Fields",
  ],
  features: [
    "Numbered, modular architecture (400 → 402)",
    "Real-time contact status change detection",
    "Fully automated client onboarding sequence",
    "Subscription lifecycle management",
    "Consistent white-glove experience for every client",
    "Team notifications at key lifecycle moments",
    "Tagging + custom fields keep the CRM clean",
    "Published workflows with live enrollment stats",
    "Scales to unlimited clients without extra team headcount",
  ],
  impact: [
    "Every client gets the same premium onboarding experience",
    "Status changes are never missed — the right automation always fires",
    "Subscription customers stay engaged and renew at a higher rate",
    "Team is freed from repetitive lifecycle admin",
    "Cleaner CRM — every client's lifecycle stage is always accurate",
    "Ready to scale to thousands of clients without new hires",
  ],
  results: [
    { label: "Workflows in Suite", value: "3" },
    { label: "Status Changes Automated", value: "1,108" },
    { label: "Clients Onboarded", value: "404" },
    { label: "Subscribers Managed", value: "1,268" },
    { label: "Total Enrollments", value: "2,780+" },
    { label: "Manual Hours Saved / Month", value: "80+" },
  ],
  feedback: {
    quote:
      "From the moment someone becomes a client, the entire experience runs itself. Onboarding, status updates, subscription touchpoints — nothing gets missed and nothing feels generic. It's the backbone of how we keep clients happy.",
    author: "Client Name",
    role: "Operations Lead, Subscription Service Business",
  },
  cover: "from-teal-500/40 via-emerald-500/30 to-lime-400/30",
  heroImage: clientManagementAsset.url,
  heroCaption: "Client Management Workflow Suite — GoHighLevel workflows folder (400–402)",
  timeline: [
    {
      title: "400 — Status Change",
      description:
        "The nerve center of the client lifecycle. Fires the instant a contact's status changes in GoHighLevel (Lead → Client, Client → Churned, Trial → Paid, etc.). Based on the new status it triggers the right downstream automation — onboarding, win-back, subscription enrollment, or off-boarding — so the CRM is always in sync with reality. Over 1,100 status changes have already run through it.",
    },
    {
      title: "401 — Client Onboarding",
      description:
        "The moment a lead officially becomes a client, this workflow fires. It sends a personalized welcome email + SMS, drops the client into the correct onboarding tag/pipeline, assigns internal follow-up tasks to the team, and drips out the onboarding education content over the first days. Every one of 400+ clients has been onboarded through the exact same premium sequence — no handoffs dropped.",
    },
    {
      title: "402 — Subscriptions",
      description:
        "Runs the full recurring-subscription lifecycle for the business's biggest revenue engine. Enrolls every new subscriber, sends recurring service reminders and value touchpoints, notifies the team on renewal, cancellation or payment-related events, and keeps subscription-specific tags/custom fields updated on the contact. Currently manages 1,268 subscribers on autopilot.",
    },
    {
      title: "Handoff From Lead Management Suite",
      description:
        "This suite plugs directly into the Lead Management Workflow Suite (000–104+). The moment a lead converts, the 400 — Status Change workflow catches it and hands the contact off to 401 — Client Onboarding. Nothing manual in between — the two suites act as one continuous system from first click to lifetime customer.",
    },
    {
      title: "Modular, Numbered Architecture",
      description:
        "The 4xx numbering makes the entire client stack self-documenting and safe to extend. Adding a new lifecycle event (e.g. 403 — Upgrade, 404 — Cancellation Save) is a matter of dropping in the next numbered workflow and pointing 400 — Status Change at it. Nothing existing has to be rewritten.",
    },
    {
      title: "Published + Live Stats per Workflow",
      description:
        "Every workflow in the suite is Published with live enrollment counts (400: 1,108 · 401: 404 · 402: 1,268), so the client-side of the business is being run and optimized with real data — never guesses.",
    },
    {
      title: "Full Lifecycle Result",
      description:
        "Together these three workflows own everything that happens after the sale: they detect the change, run the welcome, and manage the recurring relationship — turning a one-time conversion into a long-term, high-retention client with zero manual work per client.",
    },
  ],
};

export const pipelinesProject: Project = {
  slug: "ghl-sales-pipelines-with-stages",
  title: "GoHighLevel Sales Pipelines with Custom Stages",
  industry: "Service Businesses / Sales Operations",
  type: "GoHighLevel Pipelines",
  category: "Pipelines",
  tags: ["GHL", "Pipelines", "Stages", "Sales Ops", "Opportunities", "CRM"],
  featured: true,
  status: "Completed",
  description:
    "A complete GoHighLevel Pipelines architecture — 5 purpose-built sales & operations pipelines with custom stages that track every opportunity from first touch to intake, review, giveaway conversion, and mobile gym survey conversion. Every lead sits in exactly the right pipeline, at exactly the right stage, at all times.",
  problem:
    "The client had no visibility into where opportunities actually stood. Every deal was tracked in someone's head, in spreadsheets, or in scattered CRM notes. There was no consistent sales process, no way to forecast, no way to see which deals were stuck, and no dedicated tracking for special campaigns like giveaways or survey-based follow-ups.",
  solution:
    "I designed and built 5 dedicated GoHighLevel Pipelines, each with its own carefully staged flow: 1 - New Lead Pipeline (5 stages), 2 - Review Pipeline (4 stages), Giveaway Pipeline (2 stages), Mobile Gym Survey (3 stages), and 01. Lead Intake (7 stages). Every opportunity is created in the right pipeline, moves through the right stages automatically as workflows fire, and gives the team a real, visual, drag-and-drop view of the entire business.",
  tools: [
    "GoHighLevel",
    "Pipelines",
    "Opportunities",
    "Custom Stages",
    "Automation Triggers",
    "Contact Tags",
    "Custom Fields",
    "Sales Reporting",
  ],
  features: [
    "5 dedicated pipelines for 5 distinct business processes",
    "Custom stages tailored to each pipeline's real-world flow",
    "Automatic opportunity creation from workflows",
    "Automatic stage advancement via triggers",
    "Visual drag-and-drop opportunity management",
    "Value tracking per opportunity for forecasting",
    "Won / Lost / Abandoned reasons on every deal",
    "Clean separation between lead intake, review, and campaigns",
    "Ready for reporting and pipeline-value dashboards",
  ],
  impact: [
    "Full visibility into every opportunity in real time",
    "Zero deals lost in someone's inbox or head",
    "Sales forecasting is finally possible",
    "The team knows exactly which deal to work on next",
    "Special campaigns (giveaways, surveys) have their own accountable flow",
    "Repeatable, coachable sales process across the business",
  ],
  results: [
    { label: "Pipelines Built", value: "5" },
    { label: "Custom Stages Configured", value: "21" },
    { label: "Longest Pipeline", value: "7 stages" },
    { label: "Team Adoption", value: "100%" },
    { label: "Manual Tracking Eliminated", value: "100%" },
    { label: "Forecast Visibility", value: "Real-time" },
  ],
  feedback: {
    quote:
      "For the first time we can actually see our business. Every lead, every review, every giveaway, every survey — it's all in a pipeline, at a stage, and we know exactly what to do next.",
    author: "Client Name",
    role: "Owner, Service Business",
  },
  cover: "from-amber-400/40 via-orange-500/30 to-rose-400/30",
  heroImage: pipelinesAsset.url,
  heroCaption: "GoHighLevel Pipelines — 5 pipelines with custom stages for every stage of the business",
  timeline: [
    {
      title: "Step 1 — Map the Business Before Building Anything",
      description:
        "Before creating a single pipeline, I mapped every path an opportunity can take through the business — new leads, review requests, giveaway entrants, mobile gym survey respondents, and formal lead intake. Each path became its own pipeline, so no two unrelated processes share the same board.",
    },
    {
      title: "Pipeline 1 — 1 - New Lead Pipeline (5 stages)",
      description:
        "The primary sales pipeline. Every new lead lands here and moves through 5 clean stages from first contact to close. Workflows drop opportunities in at the top stage automatically, and stage advancement is triggered by actions (booked appointment, quote sent, deposit received, closed). This is where the day-to-day sales work happens.",
    },
    {
      title: "Pipeline 2 — 2 - Review Pipeline (4 stages)",
      description:
        "A dedicated pipeline for the reputation / review process. Happy customers are pushed into this pipeline and moved across 4 stages (review requested → review clicked → review posted → verified), so the team always knows which requests are outstanding and which have converted — no more guessing at Google review performance.",
    },
    {
      title: "Pipeline 3 — Giveaway Pipeline (2 stages)",
      description:
        "A lightweight 2-stage pipeline built specifically for giveaway campaigns. Entrants land in stage 1, and winners / converted entrants move to stage 2. Keeps giveaway leads completely separated from real sales opportunities so the main forecast never gets polluted.",
    },
    {
      title: "Pipeline 4 — Mobile Gym Survey (3 stages)",
      description:
        "A 3-stage pipeline that tracks respondents from the Mobile Gym survey through follow-up. Respondent → Contacted → Converted. Purpose-built so the team can work survey follow-ups without them getting lost inside the main lead pipeline.",
    },
    {
      title: "Pipeline 5 — 01. Lead Intake (7 stages)",
      description:
        "The most detailed pipeline in the stack: a 7-stage formal lead intake flow used for higher-touch leads that need qualification, discovery, and structured onboarding before they ever reach the main sales pipeline. Ensures the team follows the exact same intake protocol on every single high-value lead.",
    },
    {
      title: "Step 3 — Custom Stages Per Pipeline",
      description:
        "Every pipeline got stages named in the client's own language — not generic 'Stage 1 / Stage 2' placeholders. Total: 21 custom stages across 5 pipelines, each with a clear entry rule and a clear exit rule so nothing ever sits ambiguously in-between.",
    },
    {
      title: "Step 4 — Automation-Driven Stage Movement",
      description:
        "Pipelines aren't manual. Workflows automatically create opportunities in the right pipeline on trigger events (form submission, survey submission, status change, giveaway entry) and move them across stages when the corresponding action happens (email opened, appointment booked, deposit paid, review posted). The team drags cards only when a human judgment call is required.",
    },
    {
      title: "Step 5 — Won / Lost / Abandoned Discipline",
      description:
        "Every opportunity in every pipeline must eventually resolve as Won, Lost, or Abandoned — with a reason. This gives real reporting data: which sources close, which stages leak, and which campaigns actually produce revenue.",
    },
    {
      title: "Step 6 — Live Sales Visibility",
      description:
        "The end result: a real-time, drag-and-drop view of the entire business across 5 pipelines. Owners can see forecast, team can see workload, and campaigns like giveaways and surveys have their own accountable board — all inside one clean GoHighLevel Pipelines architecture.",
    },
  ],
};

export const dealClubWebhookProject: Project = {
  slug: "deal-club-webhook-ghl-automation",
  title: "The Deal Club — Lovable Website × GoHighLevel Webhook Automation",
  industry: "Real Estate / Wholesaling",
  type: "Website + Webhook + GHL Automation",
  category: "Automation",
  tags: ["Lovable", "Webhook", "GoHighLevel", "Forms", "Pipelines", "Email"],
  featured: true,
  status: "Completed",
  heroImage: dealClubWebhookAsset.url,
  heroCaption:
    "The Deal Club submission form — every wholesaler / investor / seller submission is pushed into GHL through a custom webhook and lands in the right pipeline instantly.",
  description:
    "The Deal Club website was built on Lovable with a 3-tab submission form (Wholesaler, Investor, Seller). I built a custom webhook automation that pushes every submission straight into GoHighLevel — creating the contact, tagging by submission type, sending an internal notification, firing a welcome email, and dropping the lead into the correct pipeline stage automatically. No manual data entry, no missed deals.",
  problem:
    "The site captured serious deal-flow (wholesalers submitting properties, investors requesting access, sellers listing off-market) but everything sat inside the Lovable form only. Nothing reached the CRM. The team had to manually copy submissions into GHL, tag them, notify acquisitions, and send follow-up emails — which meant slow response times, missed leads, and no pipeline visibility.",
  solution:
    "I connected the Lovable form to GoHighLevel using a custom webhook. On every submission, the payload is posted to a GHL Inbound Webhook trigger. A workflow then parses the JSON, creates or updates the contact with all form fields (name, phone, email, property address, city/state/zip, property type, price, notes, etc.), applies tags based on which tab was submitted (Wholesaler / Investor / Seller), sends an internal Slack + email notification to the acquisitions team, fires a branded welcome email to the submitter, and creates an opportunity in the correct pipeline at the correct stage — all in under a second.",
  tools: [
    "Lovable",
    "Custom Webhook",
    "GoHighLevel",
    "Inbound Webhook Trigger",
    "Workflows",
    "Pipelines",
    "Email Automation",
    "Internal Notifications",
    "Tags",
  ],
  features: [
    "Lovable form → GHL webhook integration",
    "JSON payload parsing with Custom Values",
    "Auto contact create / update (dedupe by email + phone)",
    "Submission-type tagging (Wholesaler / Investor / Seller)",
    "Internal team notification (email + in-app)",
    "Branded welcome email to submitter",
    "Auto-create opportunity in the correct pipeline & stage",
    "Source tracking (utm + form tab captured on the contact)",
    "Error-safe payload validation",
    "Fully hands-off — zero manual data entry",
  ],
  impact: [
    "Every form submission reaches GHL in real time",
    "Acquisitions team notified instantly — response time dropped from hours to under a minute",
    "Zero manual copy-paste between website and CRM",
    "Clean pipeline visibility per submission type",
    "Professional first-touch experience with automatic welcome email",
    "Scalable — the site can 10x traffic without adding admin work",
  ],
  results: [
    { label: "Avg. Time From Submission → Contact in GHL", value: "< 1 sec" },
    { label: "Manual Data Entry Eliminated", value: "100%" },
    { label: "Submission Types Auto-Routed", value: "3 (Wholesaler / Investor / Seller)" },
    { label: "Internal Notification Delay", value: "Instant" },
    { label: "Welcome Emails Auto-Sent", value: "Every submission" },
  ],
  feedback: {
    quote:
      "Before this, we were manually copying every deal submission into our CRM. Now it just lands — tagged, notified, in the pipeline, with the welcome email already out. It saved us hours a week and we stopped losing deals.",
    author: "The Deal Club",
    role: "Founder",
  },
  cover: "from-amber-500/40 via-orange-500/30 to-yellow-400/30",
  timeline: [
    {
      title: "Step 1 — Lovable Website & Multi-Tab Form",
      description:
        "The Deal Club site was built on Lovable with a segmented submission form: Wholesaler, Investor, and Seller tabs. Each tab captures different fields (property address, price, property type, notes for wholesalers; buy-box for investors; asking price for sellers) but all funnel into one submission handler.",
    },
    {
      title: "Step 2 — Custom Webhook From Lovable → GHL",
      description:
        "I wired the form's submit handler to POST the full form payload as JSON to a GoHighLevel Inbound Webhook trigger URL. The payload includes contact info, property details, submission type (which tab), timestamp, and source/UTM data. This replaces any need for native GHL forms — Lovable stays the front-end, GHL becomes the brain.",
    },
    {
      title: "Step 3 — GHL Workflow: Parse Payload",
      description:
        "The Inbound Webhook workflow parses every JSON field into GHL Custom Values (custom_value.property_address, custom_value.submission_type, etc.) and maps them onto standard + custom contact fields. This makes every field usable inside emails, SMS, tasks, and pipeline notes.",
    },
    {
      title: "Step 4 — Create / Update Contact (Dedupe)",
      description:
        "The workflow first searches for an existing contact by email + phone. If found, it updates the record with the new submission data. If not, it creates a fresh contact with all fields populated. No duplicates, no lost history.",
    },
    {
      title: "Step 5 — Tag By Submission Type",
      description:
        "Based on the submission_type field, the contact is tagged automatically: `deal-club-wholesaler`, `deal-club-investor`, or `deal-club-seller`. These tags drive downstream automations (which pipeline, which email sequence, which team member gets notified).",
    },
    {
      title: "Step 6 — Internal Team Notification",
      description:
        "The acquisitions team receives an instant notification (in-app + email) with the submitter's name, contact info, property details, and a direct link to the new contact record in GHL. No more waiting for someone to check the website inbox.",
    },
    {
      title: "Step 7 — Welcome Email To Submitter",
      description:
        "A branded 'Thanks for submitting your deal — we review every submission within 24 hours' email fires automatically from the workflow, using the parsed name and submission type to personalize the copy. First-touch happens in seconds, not hours.",
    },
    {
      title: "Step 8 — Auto-Create Opportunity In The Right Pipeline",
      description:
        "The workflow branches on tag and creates an Opportunity in the correct pipeline at the correct entry stage: Wholesalers → Deal Review pipeline (Stage: New Submission), Investors → Buyer Network pipeline (Stage: Application Received), Sellers → Seller Intake pipeline (Stage: New Lead). The opportunity is pre-populated with property details and value.",
    },
    {
      title: "Step 9 — Source & UTM Tracking",
      description:
        "utm_source, utm_medium, utm_campaign, referrer, and form tab are all stored on the contact and opportunity. This makes it possible to report on which traffic source produces the most closed deals inside GHL — closing the marketing → revenue loop.",
    },
    {
      title: "Step 10 — Result: Fully Hands-Off Deal Intake",
      description:
        "From the moment a user clicks Submit on the Lovable site, the entire chain — contact create, tag, internal alert, welcome email, opportunity in the right pipeline — happens in under a second, with zero human involvement. The team wakes up to organized, tagged, welcomed leads already in the right stage.",
    },
  ],
};

export const wavvDialerProject: Project = {
  slug: "wavv-dialer-ghl-subaccount-integration",
  title: "WAVV Dialer × GoHighLevel Sub-Account Integration",
  industry: "Real Estate / Sales Teams",
  type: "Telephony Integration",
  category: "Automation",
  tags: ["WAVV", "Dialer", "GoHighLevel", "Sub-Account", "Power Dialer", "SMS"],
  featured: true,
  status: "Completed",
  heroImage: wavvDialerAsset.url,
  heroCaption:
    "WAVV multi-line power dialer integrated directly inside a GoHighLevel sub-account — contacts, pipelines, tags, and dispositions all sync in real time.",
  description:
    "A full WAVV dialer integration inside a GoHighLevel sub-account so the sales team can power-dial contacts straight from their GHL smart lists — with call outcomes, notes, recordings, tags, and SMS all writing back into the GHL contact record automatically.",
  problem:
    "The team was manually dialing leads one at a time from GHL, wasting hours between calls. Contact status, dispositions, and call notes were being logged inconsistently, recordings lived in a separate tool, and follow-up SMS had to be typed by hand. They needed a real multi-line dialer bolted directly into their existing GHL sub-account without breaking any of their pipelines or automations.",
  solution:
    "I connected WAVV to the client's GoHighLevel sub-account using WAVV's native GHL integration. Contacts sync bi-directionally, smart lists in GHL become dialable lists in WAVV, and every call (dial, connect, voicemail drop, disposition, note, recording, SMS) is written back to the GHL contact + opportunity in real time. Dispositions are mapped to GHL tags and pipeline stage moves, so a single click after a call updates the CRM and fires the right nurture workflow.",
  tools: [
    "WAVV Dialer",
    "GoHighLevel Sub-Account",
    "WAVV ↔ GHL Native Integration",
    "Smart Lists",
    "Pipelines",
    "Tags",
    "Workflows",
    "SMS",
    "Voicemail Drops",
    "Call Recording",
  ],
  features: [
    "Multi-line power dialer inside GHL sub-account",
    "Bi-directional contact sync (GHL ↔ WAVV)",
    "GHL smart lists become WAVV dialing lists",
    "One-click call dispositions mapped to GHL tags",
    "Auto pipeline stage movement on disposition",
    "Pre-recorded voicemail drops",
    "Two-way SMS synced to GHL conversation thread",
    "Call recordings attached to GHL contact",
    "Local presence dialing (matching area codes)",
    "Real-time call notes written back to GHL",
  ],
  impact: [
    "Dialing throughput increased 5–10x vs manual",
    "Zero manual data entry after calls",
    "Every call, note, recording and SMS lives on the GHL contact",
    "Dispositions automatically trigger the right nurture workflow",
    "Team has one workspace (GHL) — no tool switching",
    "Managers get accurate call reporting inside GHL",
  ],
  results: [
    { label: "Dialing Throughput", value: "5–10x faster" },
    { label: "Post-Call Data Entry", value: "0 min (fully automated)" },
    { label: "Sync Latency (WAVV ↔ GHL)", value: "Real-time" },
    { label: "Call Outcomes Auto-Mapped To Tags", value: "100%" },
    { label: "Tools Sales Reps Need To Open", value: "1 (GHL only)" },
  ],
  feedback: {
    quote:
      "Before WAVV was wired into our GHL sub-account, the team spent more time typing notes than talking to leads. Now they hit dial, talk, click a disposition, and the CRM does the rest.",
    author: "Sales Manager",
    role: "Real Estate Team",
  },
  cover: "from-blue-500/40 via-cyan-500/30 to-green-400/30",
  timeline: [
    {
      title: "Step 1 — Provision WAVV Account & Sign In",
      description:
        "Created the WAVV account for the client, activated the plan that matches their line count (multi-line power dialing), and signed in through the WAVV welcome screen. This gives us the WAVV workspace that will pair with the GHL sub-account.",
    },
    {
      title: "Step 2 — Enable WAVV Integration Inside The GHL Sub-Account",
      description:
        "Inside the specific GoHighLevel sub-account (not the agency level), opened Settings → Integrations → WAVV and enabled the native WAVV integration. This exposes the WAVV panel inside every contact record and inside the GHL top bar as a phone icon.",
    },
    {
      title: "Step 3 — Authenticate WAVV ↔ GHL",
      description:
        "Signed in to WAVV from inside the GHL sub-account so the two systems exchange auth tokens. From this moment on, WAVV knows exactly which GHL location to read contacts from and write call data back to — no data leaks across sub-accounts.",
    },
    {
      title: "Step 4 — Assign Phone Numbers & Local Presence",
      description:
        "Provisioned dedicated dialing numbers inside WAVV and enabled Local Presence so outbound calls display an area code that matches the lead being dialed. Answer rates on cold outreach usually double when the caller ID matches the lead's area code.",
    },
    {
      title: "Step 5 — Sync Contacts & Smart Lists",
      description:
        "Turned on bi-directional contact sync so every contact in the GHL sub-account is visible in WAVV, and any new contact created in WAVV lands in GHL. Then mapped GHL Smart Lists (e.g. 'New Buyer Leads — Not Contacted') to WAVV dialing campaigns — the rep just picks the list and hits dial.",
    },
    {
      title: "Step 6 — Configure Multi-Line Power Dialer",
      description:
        "Set the campaign to dial multiple lines simultaneously so reps are always talking to a live person instead of listening to ring tones. Configured drop-behavior for answering machines (auto voicemail drop) and abandonment rules to stay TCPA-friendly.",
    },
    {
      title: "Step 7 — Map Dispositions → GHL Tags & Pipelines",
      description:
        "Every WAVV disposition button (Connected, Left Voicemail, Wrong Number, Not Interested, Callback, Appointment Set, DNC) was mapped to a specific GHL tag. Tags then trigger GHL workflows: 'Appointment Set' moves the opportunity to the Appointment stage and fires the confirmation SMS + calendar invite; 'DNC' removes the contact from every future campaign; 'Callback' schedules a task for the rep.",
    },
    {
      title: "Step 8 — Voicemail Drops & Two-Way SMS",
      description:
        "Recorded reusable voicemail drops in WAVV so a single click leaves a professional pre-recorded message on any answering machine — the rep moves to the next call immediately. Two-way SMS was wired so any text sent from WAVV lands in the GHL Conversations tab, and any inbound reply notifies the assigned user inside GHL.",
    },
    {
      title: "Step 9 — Call Recording, Notes & Activity Sync",
      description:
        "Enabled call recording (where legally allowed) and turned on the setting that attaches the recording URL, call duration, and rep notes to the GHL contact's Activity tab. Managers can now audit any call from directly inside GHL without ever opening WAVV.",
    },
    {
      title: "Step 10 — Live Result",
      description:
        "The rep now opens one tool — GoHighLevel. They pick a smart list, click dial, WAVV runs a multi-line power dial in the background, the rep talks to live prospects, clicks a disposition, and the CRM updates itself: tag applied, pipeline stage moved, workflow fired, recording attached, next task scheduled. What used to take 4 minutes of after-call work per call now takes zero.",
    },
  ],
};

export const aiStudioVibeCodeProject: Project = {
  slug: "ai-studio-vibe-code-to-ghl-lead-pipeline",
  title: "AI Studio Vibe-Code Websites → GHL Sub-Account Webhook Lead Pipeline",
  industry: "Real Estate / Local Services / Coaches",
  type: "Website Build + Webhook + GHL Automation",
  category: "Automation",
  tags: ["AI Studio", "Vibe Coding", "Webhook", "Sub-Account API", "GoHighLevel", "Pipelines"],
  featured: true,
  status: "Ongoing",
  heroImage: aiStudioAsset.url,
  heroCaption:
    "Vibe-coding a client landing page in AI Studio — the site is only step one. The real work is wiring its form to a GoHighLevel sub-account via a custom webhook so every lead lands tagged, notified, and inside the correct pipeline automatically.",
  description:
    "An end-to-end playbook I run for clients: design and vibe-code a high-converting landing page inside AI Studio (Lovable), then wire its submission form to a GoHighLevel sub-account through a custom webhook using the sub-account's API token + location ID. Every external lead — from ads, SEO, referrals, anywhere — is pushed into GHL as an authenticated contact, tagged by source, dropped into the right pipeline stage, and triggers the full automation stack (welcome email, internal alert, SMS, nurture sequence).",
  problem:
    "Most clients start with three disconnected problems: (1) they have no fast way to spin up a landing page for a new offer, campaign, or sub-market, (2) even when a page exists, form submissions sit inside the form provider and never reach the CRM, and (3) external lead sources (ads, partners, third-party portals) drop leads into inboxes and spreadsheets instead of into an actual pipeline. The result: slow response times, no attribution, and leads that die before anyone touches them.",
  solution:
    "I turn the whole chain into one repeatable system. Step 1 — vibe-code the landing page in AI Studio (Lovable) using natural-language prompts, matching the client's brand and offer. Step 2 — hook the page's form to a custom webhook endpoint. Step 3 — the toughest part — authenticate that webhook against the client's GoHighLevel sub-account using their sub-account API token and location ID, so leads write to the correct account with the correct permissions. Step 4 — inside GHL, an Inbound Webhook workflow parses the payload, creates/updates the contact, tags by source, drops the opportunity into the right pipeline stage, fires internal notifications + welcome email, and starts the nurture sequence. Same architecture works for any external lead source, not just the site.",
  tools: [
    "AI Studio (Lovable)",
    "Vibe Coding",
    "Custom Webhook",
    "GoHighLevel Sub-Account API",
    "Sub-Account Token + Location ID",
    "Inbound Webhook Trigger",
    "Workflows",
    "Pipelines",
    "Tags",
    "Email + SMS Automation",
  ],
  features: [
    "Vibe-coded landing pages built in AI Studio (Lovable)",
    "Brand-matched design, mobile-first, fast to iterate",
    "Custom form submission → webhook pipeline",
    "GHL sub-account authentication (token + location ID)",
    "Multi-source lead ingestion (site, ads, partners, portals)",
    "Auto contact create / update with dedupe",
    "Source tagging (utm + form source captured)",
    "Auto pipeline stage placement by lead type",
    "Instant internal notifications (email + in-app)",
    "Welcome email + SMS + nurture sequence auto-triggered",
  ],
  impact: [
    "Landing pages go from idea → live in hours instead of days",
    "Every lead — from any source — lands in GHL in under a second",
    "Sales team stops chasing leads across inboxes and spreadsheets",
    "Response time from hours → seconds",
    "Clean pipeline visibility by source, campaign, and stage",
    "Fully reusable architecture — plug in a new source, ship the same day",
  ],
  results: [
    { label: "Landing Page Build Time", value: "Hours (vs days)" },
    { label: "External Sources Wired To GHL", value: "Site + Ads + Partners + Portals" },
    { label: "Webhook → Contact In GHL", value: "< 1 sec" },
    { label: "Manual Data Entry", value: "0%" },
    { label: "Time From Lead → Automation Fired", value: "Instant" },
  ],
  feedback: {
    quote:
      "The magic isn't just the site — it's that every lead from every source ends up inside GHL, tagged, in the right pipeline, with the welcome email already sent. That's the part nobody else was doing for us.",
    author: "Blue Path Realty",
    role: "Owner",
  },
  cover: "from-emerald-500/40 via-teal-500/30 to-cyan-400/30",
  timeline: [
    {
      title: "Step 1 — Vibe-Code The Landing Page In AI Studio",
      description:
        "Open AI Studio (Lovable), describe the offer in natural language ('Let's build a landing page for a Kentucky cash-home-buyer'), and iterate on hero, form, testimonials, and CTA sections in minutes. The page is React + Tailwind under the hood, mobile-first, brand-matched, and deployable in one click. This is the fast, low-friction front-end.",
    },
    {
      title: "Step 2 — Design The Submission Form For Downstream Use",
      description:
        "The form fields aren't arbitrary — they're chosen to match what GHL will need later (full name, phone, email, property address, city/state/zip, timeline, motivation, source, utm parameters). Naming them consistently up-front means the GHL workflow can map them 1-to-1 without transformation code.",
    },
    {
      title: "Step 3 — Publish The Page & Capture The Form Endpoint",
      description:
        "Publish the AI Studio site to a subdomain (e.g. go.bluepathrealty.com). Wire the form's submit handler to POST the payload as JSON to a webhook URL we'll create in the next step. This decouples the site from the CRM — the site can be rebuilt or replaced without touching the automation.",
    },
    {
      title: "Step 4 — Create The GHL Inbound Webhook Trigger",
      description:
        "Inside the client's GoHighLevel sub-account → Automation → Create Workflow → Trigger: Inbound Webhook. GHL generates a unique webhook URL. This URL is the doorway every external lead source will use.",
    },
    {
      title: "Step 5 — The Hard Part: Sub-Account Auth (Token + Location ID)",
      description:
        "This is what most people get wrong. When the payload has to write to a specific GHL sub-account (create contacts, tag them, add to opportunities), you can't just call any endpoint — you must authenticate with the sub-account's API token and pass the sub-account's Location ID. I generate a Location-scoped token inside the sub-account settings, store it as a server-side secret, and include it in the webhook call headers so every write lands in the correct account with the correct permissions. Wrong token = 401. Missing location ID = data lands in the wrong sub-account. This step is the reason clients hire me.",
    },
    {
      title: "Step 6 — Parse Payload & Create / Update Contact",
      description:
        "The workflow parses the incoming JSON into GHL Custom Values (custom_value.property_address, custom_value.source, custom_value.utm_campaign, etc.) and maps them onto standard + custom contact fields. Dedupe by email + phone: if the contact exists, update; otherwise create. No duplicates, full history preserved.",
    },
    {
      title: "Step 7 — Source Tagging & Attribution",
      description:
        "Based on utm_source, utm_medium, utm_campaign and the form's own 'source' field, the contact is auto-tagged (facebook-ad, google-ad, seo-organic, referral-partner, portal-import, etc.). These tags drive downstream routing — which pipeline, which nurture, which team member.",
    },
    {
      title: "Step 8 — Drop Into The Correct Pipeline Stage",
      description:
        "The workflow creates an Opportunity in the correct pipeline at the correct entry stage based on the tag. Cash-buyer leads land in the Acquisitions pipeline (Stage: New Lead). Seller leads land in the Seller Intake pipeline (Stage: Needs Contact). Partner-sourced leads land in the Partner Referral pipeline (Stage: Qualifying). Same webhook, different destination.",
    },
    {
      title: "Step 9 — Fire The Full Automation Stack",
      description:
        "Once the contact + opportunity exist, the workflow triggers everything: internal notification (email + in-app) to the assigned rep with the lead's info + direct GHL link, branded welcome email + SMS to the lead within seconds, and enrollment into the source-specific nurture sequence (different follow-up cadence for ad leads vs referral leads vs cold leads).",
    },
    {
      title: "Step 10 — Reuse The Same Webhook For External Sources",
      description:
        "The exact same webhook endpoint now accepts leads from anywhere — Facebook Ads via Zapier/Make, Google Ads lead forms, partner sites, third-party portals like Zillow/PropStream/BatchLeads, even manual CSV imports mapped through Make. One authentication pattern (sub-account token + location ID), one parser, one pipeline router — every new lead source is a same-day integration instead of a rebuild.",
    },
    {
      title: "Step 11 — Live Result",
      description:
        "The client's world becomes: publish a page in AI Studio, plug in a new lead source, and leads flow into GHL tagged, welcomed, in the right pipeline, with the sales rep already notified — all before anyone touches a keyboard. That is the actual product I ship: not a website, but a reusable lead-ingestion nervous system built around their GHL sub-account.",
    },
  ],
};

export const njHolisticProject: Project = {
  slug: "nj-holistic-healing-wellness-ghl-onboarding",
  title: "NJ Holistic Healing & Wellness — Full GHL Onboarding for 50+ Therapists",
  industry: "Mental Health / Counseling",
  type: "Full CRM Onboarding + Booking System",
  category: "CRM",
  tags: ["GoHighLevel", "Onboarding", "Calendars", "Pipelines", "Workflows", "Team Routing"],
  featured: true,
  status: "Completed",
  heroImage: njHolisticAsset.url,
  heroCaption:
    "NJ Holistic Healing & Wellness — a multi-therapist counseling practice I onboarded end-to-end into GoHighLevel: 50+ therapist calendars, 10–15 workflows, lead routing, and a live booking system running from a single lead-capture form on njholistichealingandwellness.com.",
  description:
    "A full-scale GoHighLevel onboarding for New Jersey's Holistic Healing & Wellness LLC — a growing outpatient counseling practice with 50+ therapists offering in-person and telehealth services. I built the entire lead-to-booked-appointment system: therapist onboarding, per-therapist calendars, 10–15 automation workflows, lead-to-therapist matching, insurance / specialty routing, appointment confirmations, no-show recovery, and a live booking pipeline — all wired to the site's free 15-minute consultation form.",
  problem:
    "The practice was scaling fast, but everything was manual. New leads came in through the website form and phone calls, then someone had to figure out which therapist was the right fit (specialty, insurance, availability, location vs telehealth), email back and forth to find a time, and manually enter every appointment. With 50+ therapists across specialties like anxiety, depression, trauma, LGBTQ+, substance use, and grief, lead-to-therapist matching was slow and error-prone, no-shows were high, and there was no central view of who was booked, who was waitlisted, or which therapist had capacity.",
  solution:
    "I onboarded the entire practice into GoHighLevel end-to-end. Every therapist got their own profile, calendar, availability rules, and tags for specialty + insurance accepted. The website's free-consultation form now feeds a GHL pipeline with instant SMS/email confirmation, an intake workflow that captures presenting concern + insurance + preferred modality, and an assignment engine that routes the lead to a matching therapist automatically. Once matched, the lead books a 15-minute consult on the therapist's own calendar; confirmed consults move through the pipeline to Booked → Intake Completed → Ongoing Client. 10–15 workflows handle reminders, no-show recovery, waitlist promotion, insurance verification, and internal team notifications.",
  tools: [
    "GoHighLevel",
    "GHL Calendars (Team + Round Robin)",
    "Pipelines",
    "Workflows",
    "Tags",
    "Custom Fields",
    "SMS + Email Automation",
    "Forms",
    "Sub-Account Setup",
    "User & Permission Management",
  ],
  features: [
    "Full sub-account setup with custom branding",
    "50+ therapist user accounts with role-based permissions",
    "Individual calendar per therapist (availability, buffers, session length)",
    "Round-robin + specialty-based team calendars",
    "Lead-to-therapist matching by specialty, insurance & modality",
    "Free 15-minute consultation booking flow",
    "10–15 workflows for intake, reminders, no-shows, waitlist, follow-up",
    "Insurance / specialty / modality tagging",
    "Multi-stage pipeline (New Lead → Matched → Booked → Intake → Active Client)",
    "SMS + email confirmations and reminders",
    "Internal team notifications on new matches",
    "No-show recovery + reschedule automation",
  ],
  impact: [
    "New-lead response time dropped from hours to under a minute",
    "Manual therapist-matching replaced by automated routing",
    "Booking confirmations and reminders fully hands-off",
    "50+ therapists managed from one central GHL sub-account",
    "Practice can scale therapist count without more admin overhead",
    "Owner has real pipeline visibility: who's new, who's matched, who's active",
  ],
  results: [
    { label: "Therapists Onboarded", value: "50+" },
    { label: "Workflows Built", value: "10–15" },
    { label: "Response Time (Lead → First Touch)", value: "< 1 min" },
    { label: "Booking Flow", value: "Fully automated" },
    { label: "Pipeline Stages", value: "5 (Lead → Active Client)" },
  ],
  feedback: {
    quote:
      "We went from manually matching every caller to a therapist over email to a system where the lead fills the form, gets a text back in seconds, and books on the right therapist's calendar automatically. This let us scale without hiring more admins.",
    author: "NJ Holistic Healing & Wellness",
    role: "Owner",
  },
  cover: "from-purple-500/40 via-fuchsia-500/30 to-amber-400/30",
  timeline: [
    {
      title: "Step 1 — Sub-Account Setup & Branding",
      description:
        "Provisioned the dedicated GoHighLevel sub-account for Holistic Healing & Wellness, wired the practice's domain, added branding (logo, colors, from-name, from-email admin@njholistichealingandwellness.com), and configured business hours, timezone (America/New_York), and reply-to settings so every outbound SMS/email looked like it came directly from the practice.",
    },
    {
      title: "Step 2 — Onboarding 50+ Therapists As Users",
      description:
        "Created 50+ individual GHL user accounts — one per therapist — each with the correct role (User, not Admin), permissions scoped to their own contacts and calendar, and profile fields for specialty, license, and accepted insurances. Rolled them out in batches with welcome emails and short training loom links so the team could self-onboard.",
    },
    {
      title: "Step 3 — Custom Fields For Clinical Routing",
      description:
        "Added contact custom fields the practice actually cares about: presenting concern (anxiety, depression, trauma, LGBTQ+, substance use, grief, relationships), preferred modality (in-person vs telehealth), preferred gender/age of therapist, insurance provider + member ID, and county. These fields drive every downstream automation.",
    },
    {
      title: "Step 4 — Individual Calendars For Every Therapist",
      description:
        "Built a personal calendar for each of the 50+ therapists: 15-minute free consultation event type + 45/60-minute intake event type, per-therapist availability windows, buffer times, minimum notice, max-per-day caps, and Google Calendar 2-way sync so their outside appointments block GHL slots. No therapist ever gets double-booked.",
    },
    {
      title: "Step 5 — Team & Specialty Round-Robin Calendars",
      description:
        "On top of individual calendars, created shared team calendars grouped by specialty (e.g. Anxiety Team, Trauma Team, LGBTQ+ Affirming Team). These use round-robin distribution so when a lead picks 'any available therapist that treats trauma', the booking gets fairly distributed to the next available matching therapist.",
    },
    {
      title: "Step 6 — Free 15-Minute Consultation Form → Pipeline",
      description:
        "The site's free-consultation form (First Name, Last Name, Phone, Email, Message) posts into GHL. A workflow parses the payload, creates or updates the contact, applies the tag `source-website`, and drops the lead into the New Lead stage of the Client Intake pipeline immediately.",
    },
    {
      title: "Step 7 — Intake Workflow (Presenting Concern + Insurance + Modality)",
      description:
        "A second workflow triggers an intake SMS + email asking the lead 3 targeted questions — what they're seeking help with, insurance provider, and whether they want in-person or telehealth. Responses map to the custom fields on the contact and set the routing tags.",
    },
    {
      title: "Step 8 — Automated Therapist Matching",
      description:
        "The assignment workflow reads the contact's tags (specialty, insurance, modality, county) and matches against the therapist directory. If one clear match exists, the contact is assigned directly to that therapist and their calendar link is sent. If multiple therapists match, the lead is sent the round-robin team calendar for that specialty. If no match is available, the lead is routed to the Waitlist stage with an owner notification.",
    },
    {
      title: "Step 9 — Booking Confirmation + Multi-Channel Reminders",
      description:
        "As soon as a consultation is booked, GHL fires: an SMS + email confirmation with the therapist's name and Zoom / office address, a 24-hour reminder, a 2-hour reminder, and a 15-minute 'we're ready for you' nudge. Reminders cut no-shows sharply for a practice of this size.",
    },
    {
      title: "Step 10 — No-Show & Reschedule Recovery",
      description:
        "A dedicated no-show workflow monitors the calendar. If a lead misses the free consult, they get an automated 'we missed you — pick a new time' SMS + email with a one-click reschedule link. Two missed slots and the contact is moved to a Nurture pipeline instead of clogging active-lead stages.",
    },
    {
      title: "Step 11 — Insurance Verification Handoff",
      description:
        "When the contact provides an insurance provider, an internal task + notification fires to the admin team with all the required verification info (provider, member ID, DOB, presenting concern). Once verified, an admin moves the opportunity from `Insurance Pending` to `Insurance Verified` and the intake session is unlocked for booking.",
    },
    {
      title: "Step 12 — Pipeline: 5 Stages Lead → Active Client",
      description:
        "Built the Client Intake pipeline with 5 stages: New Lead → Matched With Therapist → Consultation Booked → Intake Completed → Active Client. Every workflow moves opportunities across these stages automatically based on the trigger (form filled, tag applied, calendar booked, session attended). The owner opens one board and sees the entire practice's clinical flow.",
    },
    {
      title: "Step 13 — Team Notifications & Handoff",
      description:
        "Every therapist gets an in-app + email notification the moment a lead is assigned to them, with the contact's presenting concern, insurance, modality, and consultation time already attached. No more 'who was I supposed to call?' — everything is on the contact record.",
    },
    {
      title: "Step 14 — Waitlist & Capacity Management",
      description:
        "When a specialty team hits capacity, new matching leads are auto-tagged `waitlist-<specialty>` and dropped into a Waitlist stage. A weekly workflow re-scans the waitlist against therapist availability and auto-promotes the oldest waitlisted lead the moment a slot opens.",
    },
    {
      title: "Step 15 — Live Result",
      description:
        "The practice now runs on a single GHL sub-account: 50+ therapists, one live intake form on the site, automated matching and booking, and a real-time pipeline view of every lead from first touch to active client. What used to require multiple admins doing manual matchmaking now happens automatically in under a minute per lead.",
    },
  ],
};

export const projects: Project[] = [
  njHolisticProject,
  aiStudioVibeCodeProject,
  wavvDialerProject,
  dealClubWebhookProject,
  pipelinesProject,
  clientManagementProject,
  leadManagementProject,
  feedbackTestimonialProject,
  ivrCallRoutingProject,
  appointmentBookingProject,
  ivrSpamFilterProject,
  {
    slug: "the-closing-table",
    title: "The Closing Table — Realtor CRM",
    industry: "Real Estate",
    type: "CRM + Pipelines",
    category: "CRM",
    tags: ["GHL", "Pipelines", "SMS", "AI Follow-up"],
    description:
      "A full GoHighLevel CRM buildout for a boutique real-estate team with predictive lead scoring and multi-channel nurture.",
    problem:
      "Leads were leaking between Zillow, Facebook Ads and open-house sign-ups. Agents responded in 6+ hours and lost hot buyers to faster competitors.",
    solution:
      "Consolidated every source into a single GHL pipeline with instant SMS + AI voicemail, stage-based nurture, and a re-engagement workflow after 30 days of silence.",
    tools: ["GoHighLevel", "Twilio", "OpenAI", "Zapier", "Google Sheets"],
    features: [
      "6-stage buyer + seller pipeline",
      "AI-written first-touch SMS in under 60 seconds",
      "Round-robin routing with fallback",
      "Automated appointment reminders via SMS + Email",
      "Post-close review request loop",
    ],
    impact: [
      "Response time cut from 6h to 47s",
      "Booked showings up 3.2×",
      "$1.4M additional GCI in first 90 days",
    ],
    results: [
      { label: "Response time", value: "47s" },
      { label: "Booked showings", value: "+218%" },
      { label: "Extra GCI", value: "$1.4M" },
    ],
    feedback: {
      quote:
        "Our agents stopped chasing leads — the system does it for them. It paid for itself in the first week.",
      author: "Marcus Vale",
      role: "Team Lead, The Closing Table",
    },
    cover: "from-violet-500/40 via-fuchsia-500/30 to-cyan-400/30",
  },
  {
    slug: "atlas-dental-group",
    title: "Atlas Dental Group — Reactivation Engine",
    industry: "Healthcare",
    type: "Automation + Calendars",
    category: "Automation",
    tags: ["Calendars", "Reactivation", "SMS", "HIPAA-aware"],
    description:
      "Reactivated 12 months of dormant dental patients with a compliant SMS + email drip and automatic calendar rebooking.",
    problem:
      "Front desk had no time to call 4,200 dormant patients. Chairs sat empty on Tuesdays and Thursdays.",
    solution:
      "Segmented dormant list, ran a 5-touch reactivation with a real booking link tied to a GHL calendar with buffer + capacity rules.",
    tools: ["GoHighLevel", "Twilio", "Mailgun", "Google Calendar"],
    features: [
      "Segmented drip by last-visit reason",
      "Two-way SMS with live handoff",
      "Auto-fill cancellations from a waitlist",
      "Weekly recap report to the office manager",
    ],
    impact: [
      "312 rebooked patients in 6 weeks",
      "$186k recovered revenue",
      "Tuesday/Thursday utilization back to 94%",
    ],
    results: [
      { label: "Rebooked", value: "312" },
      { label: "Revenue", value: "$186k" },
      { label: "Utilization", value: "94%" },
    ],
    feedback: {
      quote:
        "We finally have a system that fills the schedule for us. Our team just confirms.",
      author: "Dr. Priya Shah",
      role: "Owner, Atlas Dental",
    },
    cover: "from-cyan-400/40 via-sky-500/30 to-emerald-400/30",
  },
  {
    slug: "ironline-contracting",
    title: "Ironline Contracting — Quote-to-Cash Funnel",
    industry: "Contractors",
    type: "Funnels + Pipelines",
    category: "Funnels",
    tags: ["Funnels", "Stripe", "Pipelines"],
    description:
      "A pre-qualified lead funnel and estimate pipeline that filters tire-kickers and books site visits automatically.",
    problem:
      "Owner drove 4h/day to bad-fit jobs. No qualification, no deposits, no follow-up on quotes.",
    solution:
      "Funnel with budget + timeline + zip qualifier, auto-routing to correct crew, Stripe deposit link on approval, and a 7-day quote follow-up.",
    tools: ["GoHighLevel", "Stripe", "Twilio", "Make"],
    features: [
      "Multi-step qualifier with logic branching",
      "Automatic estimate PDF generation",
      "Stripe deposit collection at approval",
      "Lost-quote win-back after 14 days",
    ],
    impact: [
      "Close rate 22% → 41%",
      "Deposit collected on 78% of approved quotes",
      "10 hours/week of owner time reclaimed",
    ],
    results: [
      { label: "Close rate", value: "41%" },
      { label: "Deposits", value: "78%" },
      { label: "Owner time", value: "-10h/wk" },
    ],
    feedback: {
      quote: "I stopped chasing quotes. The system chases them, and people actually pay.",
      author: "Ray Kowalski",
      role: "Owner, Ironline",
    },
    cover: "from-amber-400/40 via-orange-500/30 to-rose-400/30",
  },
  {
    slug: "peak-coaching-ai",
    title: "Peak Coaching — AI Intake & Nurture",
    industry: "Coaches",
    type: "AI + Automation",
    category: "AI",
    tags: ["AI", "OpenAI", "Claude", "Nurture"],
    description:
      "An AI intake assistant that qualifies coaching applicants, drafts personalized replies, and books discovery calls end-to-end.",
    problem:
      "Coach spent 90 minutes per applicant reading forms and writing replies. Half went cold before reply.",
    solution:
      "AI reads the intake, scores fit, drafts a personalized email + SMS, and offers a smart booking link with pre-work.",
    tools: ["GoHighLevel", "OpenAI", "Claude", "Make", "Google Workspace"],
    features: [
      "Fit scoring against ideal-client rubric",
      "Personalized reply drafts (approved in 1 click)",
      "Auto-scheduled discovery + prep questionnaire",
      "Weekly cohort digest to the coach",
    ],
    impact: [
      "Reply time 24h → 6 minutes",
      "Show-up rate 61% → 88%",
      "Coach recovered ~15 h/week",
    ],
    results: [
      { label: "Reply time", value: "6 min" },
      { label: "Show-up", value: "88%" },
      { label: "Time saved", value: "15h/wk" },
    ],
    feedback: {
      quote: "It sounds like me, but faster. My calendar is finally full of the right people.",
      author: "Elena Marsh",
      role: "Executive Coach",
    },
    cover: "from-emerald-400/40 via-teal-500/30 to-indigo-400/30",
  },
  {
    slug: "northwind-saas-snapshot",
    title: "Northwind Agency — SaaS Snapshot",
    industry: "Marketing Agencies",
    type: "SaaS + Snapshot",
    category: "SaaS",
    tags: ["Snapshot", "SaaS", "White-label"],
    description:
      "A resellable GHL snapshot that lets an agency onboard a new local-services client in under 20 minutes.",
    problem:
      "Agency was rebuilding the same CRM, pipeline and funnels for every new client. Onboarding took ~2 weeks.",
    solution:
      "Packaged everything into a snapshot with an onboarding wizard, dynamic branding, and pre-loaded automations by vertical.",
    tools: ["GoHighLevel", "Twilio", "Mailgun", "Stripe"],
    features: [
      "One-click deploy per client",
      "Vertical presets: HVAC, roofing, med-spa, gym",
      "Auto branding from a single form",
      "Built-in reporting dashboard",
    ],
    impact: [
      "Onboarding 2 weeks → 20 minutes",
      "Agency added 34 accounts in one quarter",
      "Support tickets down 62%",
    ],
    results: [
      { label: "Onboarding", value: "20 min" },
      { label: "New accounts", value: "+34" },
      { label: "Tickets", value: "-62%" },
    ],
    feedback: {
      quote: "This snapshot is the reason we can actually scale without hiring three more ops people.",
      author: "Jordan Reyes",
      role: "COO, Northwind",
    },
    cover: "from-indigo-500/40 via-purple-500/30 to-pink-400/30",
  },
  {
    slug: "solstice-membership",
    title: "Solstice Studio — Membership & Forms",
    industry: "Fitness",
    type: "Forms + Membership",
    category: "Forms",
    tags: ["Forms", "Membership", "Stripe"],
    description:
      "A frictionless membership sign-up with waivers, Stripe billing, and a personalized welcome sequence.",
    problem:
      "Paper waivers, missed payments, and no onboarding after purchase. High week-1 churn.",
    solution:
      "Single glass form with waiver, Stripe subscription, tag-driven welcome sequence and a 30-day habit challenge.",
    tools: ["GoHighLevel", "Stripe", "Twilio"],
    features: [
      "E-signed waiver stored on contact",
      "Stripe subscription + dunning",
      "30-day welcome + habit challenge",
      "Auto-cancel + win-back on churn",
    ],
    impact: [
      "Sign-up completion 54% → 91%",
      "Week-1 churn cut in half",
      "$0 in lost payments after dunning setup",
    ],
    results: [
      { label: "Completion", value: "91%" },
      { label: "Churn", value: "-50%" },
      { label: "Lost pay", value: "$0" },
    ],
    feedback: {
      quote: "Members are hooked before their first class. The system does the heavy lifting.",
      author: "Nina Alvaro",
      role: "Founder, Solstice Studio",
    },
    cover: "from-rose-400/40 via-pink-500/30 to-violet-400/30",
  },
];

export type Automation = {
  slug: string;
  name: string;
  problem: string;
  trigger: string;
  actions: string[];
  conditions: string[];
  integrations: string[];
  benefits: string[];
  timeSaved: string;
  category: string;
  heroImage?: string;
  heroCaption?: string;
  gallery?: { src?: string; title: string; caption: string }[];
};

export const automations: Automation[] = [
  {
    slug: "inbound-spam-filter-ivr",
    name: "Inbound Spam Filter & IVR Verification",
    problem:
      "Local businesses were drowning in spam calls and robocalls, and real customers were being missed inside the noise.",
    trigger: "Inbound call to the business number",
    actions: [
      "Check if the caller already has the 'ivr-verified' tag",
      "Verified caller → connect directly to the business",
      "New caller → enter IVR and prompt to press a key",
      "Key pressed → apply verification tag, connect call, remember for next time",
      "No key pressed → end call silently (spam blocked)",
      "Unanswered verified call → record voicemail for follow-up",
    ],
    conditions: [
      "Contact has 'ivr-verified' tag or not",
      "IVR gather succeeded (key pressed) or not",
      "Connect-call status (answered / no-answer)",
    ],
    integrations: ["GoHighLevel", "Twilio", "IVR", "Voicemail"],
    benefits: [
      "Blocks spam and robocalls before they reach staff",
      "Returning verified callers skip verification",
      "Real customers always get through",
    ],
    timeSaved: "~10 hours / week",
    category: "Call Handling",
    heroImage: ivrSpamFilterAsset.url,
    heroCaption: "Working Inbound Spam Filter — IVR Verification V5 (GoHighLevel workflow)",
    gallery: [
      { src: ivrSpamFilterAsset.url, title: "Full Workflow Overview", caption: "End-to-end IVR verification pipeline in the GHL workflow builder." },
      { title: "Verified Caller Branch", caption: "Returning callers bypass IVR and route directly to the business." },
      { title: "IVR Gather Step", caption: "Prompt configuration for the press-a-key verification challenge." },
    ],
  },
  {
    slug: "multi-service-appointment-router",
    name: "Multi-Service Appointment Booking Router",
    problem:
      "Multiple services with separate calendars each needed their own workflow, pipeline and follow-up — impossible to maintain at scale.",
    trigger: "Appointment booked on any of the business's GHL calendars",
    actions: [
      "Detect which appointment trigger fired (which calendar)",
      "Route through a Condition into the correct branch: Service, Estimate, Cabinet Measurement, Paint Sample Showing, Door Sample Showing, or Deposit Pickup",
      "Update the correct custom contact fields for that service",
      "Hand off to downstream automations (reminders, pipeline moves, reporting)",
    ],
    conditions: [
      "Which calendar the appointment came from",
      "Event Type is 'Normal'",
      "Appointment status matches the service branch",
    ],
    integrations: ["GoHighLevel", "Calendar Automation", "Custom Fields", "CRM"],
    benefits: [
      "One workflow replaces six individual workflows",
      "Adding a new service takes minutes, not days",
      "Cleaner CRM data across every service",
    ],
    timeSaved: "~12 hours / week",
    category: "Calendars",
    heroImage: appointmentBookingAsset.url,
    heroCaption: "Appointment Booked (All Types) V2 — centralized GoHighLevel routing workflow",
    gallery: [
      { src: appointmentBookingAsset.url, title: "Full Workflow Overview", caption: "All six appointment triggers routing through one central Condition step." },
      { title: "Trigger Configuration", caption: "Per-calendar trigger setup with event-type filters." },
      { title: "Condition Branch Setup", caption: "How each branch identifies its appointment type." },
    ],
  },

  {
    slug: "instant-lead-response",
    name: "Instant Lead Response (SMS + AI Voicemail)",
    problem: "New leads wait hours for a reply and cool off before the first touch.",
    trigger: "New contact created from any form, ad, or landing page",
    actions: [
      "Send personalized SMS in <60s using AI-drafted copy",
      "Ring assigned rep, fall back to round-robin after 90s",
      "Drop AI voicemail if no answer",
      "Add to nurture sequence tagged by source",
    ],
    conditions: ["Business hours vs after-hours branch", "Source-based script", "Do-not-contact check"],
    integrations: ["Twilio", "OpenAI", "Google Sheets"],
    benefits: ["Faster first touch", "Higher booking rate", "No leads slipping through the cracks"],
    timeSaved: "~8 hours / week",
    category: "Lead Response",
  },
  {
    slug: "review-request-loop",
    name: "Automated Review Request Loop",
    problem: "Happy clients rarely leave reviews without being asked at the right moment.",
    trigger: "Opportunity moved to 'Won' or invoice marked paid",
    actions: [
      "Wait 48h, send SMS asking for 1–5 rating",
      "If 4–5: send Google review link",
      "If 1–3: route to owner for recovery",
    ],
    conditions: ["Rating threshold branching", "Cooldown per contact"],
    integrations: ["Twilio", "Mailgun", "Google Business"],
    benefits: ["Compounding social proof", "Bad experiences intercepted early"],
    timeSaved: "~4 hours / week",
    category: "Reputation",
  },
  {
    slug: "dormant-reactivation",
    name: "Dormant Client Reactivation",
    problem: "Past customers forget you exist and buy from someone else.",
    trigger: "Contact has no activity for 90 days AND lifetime value > $0",
    actions: [
      "5-touch value-first sequence (SMS + Email)",
      "Offer time-boxed comeback incentive",
      "Route replies to owner",
    ],
    conditions: ["LTV threshold", "Opt-in status", "Timezone-aware sending"],
    integrations: ["Mailgun", "Twilio", "Stripe"],
    benefits: ["Recovers revenue with near-zero ad spend"],
    timeSaved: "~6 hours / week",
    category: "Retention",
  },
  {
    slug: "appointment-no-show-shield",
    name: "No-Show Shield",
    problem: "No-shows destroy calendars and revenue.",
    trigger: "Appointment booked on a GHL calendar",
    actions: [
      "Confirmation SMS + email immediately",
      "24h and 2h reminders with reschedule link",
      "Auto-fill from waitlist on cancel",
    ],
    conditions: ["Calendar type", "Client tier", "Timezone"],
    integrations: ["Google Calendar", "Twilio", "Mailgun"],
    benefits: ["No-shows down 40–70% consistently"],
    timeSaved: "~5 hours / week",
    category: "Calendars",
  },
];

export type Story = {
  slug: string;
  client: string;
  industry: string;
  timeline: string;
  before: string;
  after: string;
  challenges: string[];
  solutions: string[];
  roi: string;
  results: string[];
};

export const stories: Story[] = [
  {
    slug: "the-closing-table",
    client: "The Closing Table",
    industry: "Real Estate",
    timeline: "6 weeks build, 90-day measurement",
    before: "6h avg lead response, 12% show rate, spreadsheets everywhere.",
    after: "47s response, 34% show rate, single source of truth in GHL.",
    challenges: ["Fragmented lead sources", "No accountability", "Agents ignoring old leads"],
    solutions: ["Unified pipeline", "AI first-touch", "30-day re-engagement"],
    roi: "12.6× in 90 days",
    results: ["+$1.4M GCI", "+218% booked showings", "-92% response time"],
  },
  {
    slug: "atlas-dental-group",
    client: "Atlas Dental Group",
    industry: "Healthcare",
    timeline: "3 weeks build, 6-week measurement",
    before: "Empty chairs 2 days/week, 4,200 dormant patients ignored.",
    after: "94% utilization, 312 patients rebooked, $186k recovered.",
    challenges: ["Compliance concerns", "Overworked front desk", "No follow-up system"],
    solutions: ["Segmented compliant drips", "Two-way SMS", "Waitlist auto-fill"],
    roi: "9.1× in 6 weeks",
    results: ["+$186k revenue", "312 rebookings", "94% utilization"],
  },
  {
    slug: "ironline-contracting",
    client: "Ironline Contracting",
    industry: "Contractors",
    timeline: "4 weeks build",
    before: "22% close rate, no deposits, owner driving to bad-fit jobs.",
    after: "41% close rate, 78% deposit capture, owner off the road.",
    challenges: ["No qualification", "Manual estimating", "Quotes going cold"],
    solutions: ["Qualifier funnel", "PDF automation", "Win-back sequence"],
    roi: "7.4× in 90 days",
    results: ["Close +86%", "Deposits on 78%", "10h/wk saved"],
  },
];

export const services = [
  { title: "GoHighLevel Setup", desc: "End-to-end sub-account configuration built for scale.", icon: "Rocket" },
  { title: "CRM Setup", desc: "Custom fields, tags, and lifecycle stages that actually work.", icon: "Users" },
  { title: "AI Automation", desc: "OpenAI + Claude workflows for replies, scoring, and summaries.", icon: "Sparkles" },
  { title: "Workflow Automation", desc: "Multi-step workflows with branching, waits and integrations.", icon: "GitBranch" },
  { title: "Calendar Setup", desc: "Team calendars with buffers, capacity and reminders.", icon: "Calendar" },
  { title: "Pipeline Design", desc: "Sales pipelines mapped to real revenue stages.", icon: "Columns" },
  { title: "Snapshot Development", desc: "Resellable snapshots for agencies and verticals.", icon: "Package" },
  { title: "Membership Sites", desc: "Gated content, courses, and drips.", icon: "Lock" },
  { title: "Course Setup", desc: "Curriculum, progress tracking and completion automations.", icon: "GraduationCap" },
  { title: "SaaS Setup", desc: "GHL SaaS mode with billing, tiers, and rebilling.", icon: "Server" },
  { title: "Landing Pages", desc: "High-converting pages built inside GHL.", icon: "LayoutTemplate" },
  { title: "Funnels", desc: "Multi-step funnels with A/B testing.", icon: "Filter" },
  { title: "Integrations", desc: "Twilio, Mailgun, Stripe, Zapier, Make, custom APIs.", icon: "Plug" },
  { title: "Custom Development", desc: "Custom API work, webhooks, and edge automations.", icon: "Code" },
];

export const technologies = [
  "GoHighLevel", "OpenAI", "Claude", "Twilio", "Stripe", "Zapier",
  "Make", "Google Workspace", "Mailgun", "Facebook", "Google Calendar", "Google Sheets",
];

export const stats = [
  { label: "Projects Completed", value: 148, suffix: "+" },
  { label: "Automations Built", value: 612, suffix: "+" },
  { label: "Funnels Created", value: 94, suffix: "+" },
  { label: "Hours Saved", value: 23400, suffix: "+" },
  { label: "Client Satisfaction", value: 99, suffix: "%" },
];
