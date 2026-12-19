import { Check } from 'lucide-react';
import { useRef } from 'react';
import { useInView } from 'framer-motion';
import './Workflow.css';

const tasks = {
  'Book appointments': 'booking.requested',
  'Collect enquiries': 'enquiry.sent',
  'Showcase products': 'product.viewed',
  'Route approvals': 'approval.requested',
  'Track inventory': 'stock.changed',
  'Manage projects': 'project.updated',
  'Schedule visits': 'visit.scheduled',
  'Track deliveries': 'parcel.scanned',
  'Manage memberships': 'member.joined',
  'Accept orders': 'order.placed',
  'Sync stock levels': 'stock.changed',
  'Handle returns': 'return.opened',
  'Explore a product': 'model.opened',
  'Compare materials': 'finish.selected',
  'Demonstrate assembly': 'step.completed',
};

function Route({ caption, outgoing }) {
  const curve = 'M0,24 C32,-2 64,-2 96,24 S160,50 192,24';
  return (
    <div className={'route-line' + (outgoing ? ' outgoing' : '')}>
      <span>{caption}</span>
      <svg viewBox="0 0 192 48" fill="none" preserveAspectRatio="none">
        <path d={curve} stroke="currentColor" opacity=".22" />
        <path d={curve} stroke="currentColor" strokeDasharray="6 6" strokeWidth="1.8" />
        <path
          className="signal kinetic"
          d={curve}
          pathLength="100"
          stroke="currentColor"
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray=".1 32.9"
        />
      </svg>
    </div>
  );
}

export default function Workflow({ plan, goal, target }) {
  const root = useRef(null);
  const visible = useInView(root);
  const Source = plan.icon;
  const [destination, Target, action] = target[1] ? target : ['In app', Check, 'task.complete'];
  return (
    <div className="workflow" ref={root} data-visible={visible} aria-hidden="true">
      <div className="route-nodes">
        <div className="endpoint">
          <Source />
          <strong>{plan.short ?? plan.label}</strong>
        </div>
        <Route caption={tasks[goal] ?? 'brief.review'} />
        <div className="route-hub">
          <svg viewBox="0 0 84 84" fill="none" strokeWidth="2.2" className="kinetic">
            <circle cx="27" cy="31" r="24" stroke="var(--text-color)" />
            <circle cx="57" cy="31" r="24" stroke="var(--accent-color)" />
            <circle cx="42" cy="55" r="24" stroke="var(--blue)" />
          </svg>
          <strong>Vebgenix</strong>
          <small>
            {plan.outputs ? <>Plan <b>Create</b> Deliver</> : <>Validate <b>Map</b> Deliver</>}
          </small>
        </div>
        <Route caption={action} outgoing />
        <div className="endpoint destination">
          <Target />
          <i className="kinetic">
            <Check />
          </i>
          <strong>{destination}</strong>
        </div>
      </div>
      <div className="workflow-note">
        <b>Preview</b> · {goal}
      </div>
    </div>
  );
}
