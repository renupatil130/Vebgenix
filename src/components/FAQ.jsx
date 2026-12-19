import { useState } from 'react';
import { ChevronDown, ArrowUpRight } from 'lucide-react';
import TextDecode from './TextDecode';
import { supportChat } from '../whatsapp';
import './FAQ.css';

const topics = [
  {
    title: 'Getting started',
    questions: [
      [
        'What do you need to start a project?',
        <>Start with a service and a goal in our <a href="#build">project planner</a>. You can edit the draft to include your audience, launch date and links to any existing work.</>,
      ],
      [
        'Can I combine several services?',
        'Yes. For a product launch, we can design the packaging, build a landing page, produce a demo video and prepare a press kit. Choose your main service and mention the rest in your enquiry.',
      ],
      [
        'How long will my project take?',
        'The timeline depends on the work involved, the material you already have and how many reviews you need. Share any print or event deadlines so we can plan backwards from them.',
      ],
      [
        'Can we work together remotely?',
        'Yes. We’re based in Davangere and work with clients across Karnataka and beyond. Tell us your time zone and preferred way to meet so we can agree on a review schedule.',
      ],
    ],
  },
  {
    title: 'Services',
    questions: [
      [
        'Can you improve SEO on my existing website?',
        'Yes. We review how search engines find your pages, research relevant keywords and check page speed, titles, content and links. We can also work on local search for the areas you serve.',
      ],
      [
        'Can my website or app connect to existing tools?',
        'We can connect websites and apps to payment systems, inventory, CRM and ERP software. Share the tools you use so we can check their integration options.',
      ],
      [
        'Can you use my existing logo, footage or 3D files?',
        'Yes. Share the original files you have permission to use, along with any brand guidelines. We’ll check the formats and resolution before planning edits or new artwork.',
      ],
      [
        'Can you handle event branding and media outreach?',
        'Yes. We can coordinate print-ready signage, booth graphics and invitations with press releases, journalist outreach and interview preparation.',
      ],
    ],
  },
  {
    title: 'Support',
    questions: [
      [
        'How do I reach your 24/7 support team?',
        <>We’re available around the clock. <a href={supportChat} target="_blank" rel="noopener noreferrer">Message us on WhatsApp</a> or call <a href="tel:+918217315239">+91 821 731 5239</a> with your project name and a short description of the issue.</>,
      ],
      [
        'What should I include in a bug report?',
        'Send the page link, device or browser, what happened and what you expected. A screenshot helps. Leave out passwords and private customer data.',
      ],
      [
        'Can you make changes after launch?',
        'Yes. Send us the page, feature or design you want to change and any deadline. We’ll confirm the scope and timing before starting.',
      ],
      [
        'How do we track SEO and campaign results?',
        'We agree on the actions that matter to your business, such as calls, bookings or purchases. With tracking in place, we can compare results across search and paid campaigns.',
      ],
    ],
  },
];

function Question({ question, answer, id, first }) {
  const [open, setOpen] = useState(first);
  return (
    <article className="faq-row">
      <h3>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen(!open)}
        >
          {question}
          <ChevronDown className="disclosure-icon" aria-hidden="true" />
        </button>
      </h3>
      <div id={id} className="expand" inert={!open}>
        <div><p>{answer}</p></div>
      </div>
    </article>
  );
}

export default function FAQ() {
  const [topic, setTopic] = useState(0);
  return (
    <section id="faq" aria-label="Frequently asked questions" className="section-container faq-section">
      <div className="faq-intro">
        <span className="label-text">FAQ</span>
        <TextDecode text={'Common\nquestions.'} />
        <a className="text-link" href="#contact">
          Ask our team <ArrowUpRight size={17} aria-hidden="true" />
        </a>
      </div>
      <div className="faq-content">
        <div className="faq-topics" role="group" aria-label="Choose a topic">
          {topics.map(({ title }, i) => (
            <button
              key={title}
              type="button"
              aria-pressed={topic === i}
              aria-controls={'faq-topic-' + i}
              onClick={() => setTopic(i)}
            >
              {title}
            </button>
          ))}
        </div>
        {topics.map(({ title, questions }, i) => (
          <div
            className="faq-questions"
            key={title}
            id={'faq-topic-' + i}
            hidden={topic !== i}
            role="group"
            aria-label={title}
          >
            {questions.map(([question, answer], j) => (
              <Question
                key={question}
                question={question}
                answer={answer}
                id={'faq-answer-' + i + '-' + j}
                first={j === 0}
              />
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
