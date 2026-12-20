import { useState } from 'react';
import { ChevronDown, ArrowUpRight } from 'lucide-react';
import TextDecode from './TextDecode';
import { topics } from '../faq';
import './FAQ.css';

function Answer({ content }) {
  if (typeof content === 'string') return content;
  return content.map(part => {
    if (typeof part === 'string') return part;
    const external = part.href.startsWith('https:');
    return (
      <a key={part.href} href={part.href} target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}>
        {part.text}
      </a>
    );
  });
}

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
        <div><p><Answer content={answer} /></p></div>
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
