import { useState } from 'react';
import { plans, projectBrief } from '../projectPlans';
import TextDecode from './TextDecode';
import { Arrow } from './Arrow';
import Workflow from './Workflow';
import Dropdown from './Dropdown';

function options(labels) {
  return labels.map((label) => ({ value: label, label }));
}

const projects = options(plans.map(({ label }) => label));
const icons = Object.fromEntries(plans.map(({ label, icon }) => [label, icon]));

export default function Deliverables({ onBuild }) {
  const [project, setProject] = useState(plans[0].label);
  const [goalIndex, setGoalIndex] = useState(0);
  const [targetIndex, setTargetIndex] = useState(0);
  const plan = plans.find(({ label }) => label === project);
  const goal = plan.goals[goalIndex];
  const target = plan.targets[targetIndex];
  const brief = projectBrief(plan, goal, target[0]);
  const targets = plan.targets.map(([label]) => label);

  return (
    <section id="build" className="section-container brief-builder">
      <div className="section-intro">
        <span className="label-text">Project planner</span>
        <TextDecode text={'Build your\nproject brief.'} />
        <p className="section-subheading">
          Pick a service and a goal. Choose a deliverable or an integration, then edit your
          draft before sending it to us.
        </p>
      </div>
      <div className="planner reveal">
        <div className="planner-options">
          <Dropdown
            label="What do you need?"
            value={project}
            onChange={(value) => {
              setProject(value);
              setGoalIndex(0);
              setTargetIndex(0);
            }}
            options={projects}
            icons={icons}
          />
          <Dropdown
            label="What’s your goal?"
            value={goal}
            onChange={(value) => setGoalIndex(plan.goals.indexOf(value))}
            options={options(plan.goals)}
          />
          <Dropdown
            label={plan.prompt ?? 'Connect it to'}
            value={target[0]}
            onChange={(value) => setTargetIndex(targets.indexOf(value))}
            options={options(targets)}
            icons={Object.fromEntries(plan.targets)}
          />
        </div>
        <div className="planner-preview">
          <Workflow key={brief} plan={plan} goal={goal} target={target} />
          <p aria-live="polite">{brief}</p>
          <a href="#contact" className="action-solid" onClick={() => onBuild(plan.type, brief)}>
            Use this brief <Arrow diagonal />
          </a>
        </div>
      </div>
    </section>
  );
}
