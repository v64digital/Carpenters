export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category?: string;
}


export const generalFaqs: FaqItem[] = [
  {
    id: 'estimate-info',
    question: 'What information should I provide for an estimate?',
    answer:
      'Photos of the space, approximate dimensions, a short description of the work you have in mind, and your preferred timing all help. The more detail you share, the more useful the discussion becomes. [Owner: confirm preferred intake checklist.]',
  },
  {
    id: 'multiple-services',
    question: 'Can I discuss more than one service?',
    answer:
      'Yes. Many projects combine several related services. Describe the full picture so the scope can be considered together.',
  },
  {
    id: 'prepare-discussion',
    question: 'How should I prepare for a project discussion?',
    answer:
      'Gather any existing plans or measurements, note constraints (access, living arrangements, preferred materials), and list your priorities. This keeps the conversation focused and practical.',
  },
  {
    id: 'share-photos',
    question: 'Can I share photos of the project?',
    answer:
      'Photos are very helpful. You can include them when you contact us by phone or WhatsApp, or describe the space in the estimate request form so we know what to look for during a follow-up.',
  },
  {
    id: 'schedules',
    question: 'How are project schedules discussed?',
    answer:
      'Schedules depend on scope, material lead times, and current workload. After the scope is clear, a realistic timeline can be discussed. [Owner: confirm how scheduling is communicated.]',
  },
  {
    id: 'service-area',
    question: 'Which areas do you serve?',
    answer:
      'Service area details are being confirmed by the owner. Please contact us by phone or WhatsApp and we can confirm whether your location is covered.',
  },
  {
    id: 'contact-methods',
    question: 'How can I get in touch?',
    answer:
      'You can call or message on WhatsApp using the number shown throughout the site, or use the Request an Estimate form. A business email address will be added once confirmed by the owner.',
  },
];
