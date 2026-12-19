import { useId } from 'react';
import * as Select from '@radix-ui/react-select';
import { Check, ChevronDown, ChevronUp } from 'lucide-react';
import './Dropdown.css';

export default function Dropdown({
  label, value, onChange, options, icons = {}, name, placeholder, error, disabled,
}) {
  const id = useId();
  const Icon = icons[value];
  return (
    <div className="dropdown-field">
      <label htmlFor={id} id={id + '-label'}>{label}</label>
      <Select.Root value={value} onValueChange={onChange} name={name} disabled={disabled}>
        <Select.Trigger
          className="dropdown-trigger"
          id={id}
          aria-labelledby={id + '-label'}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? id + '-error' : undefined}
        >
          {Icon && <Icon className="dropdown-symbol" size={19} aria-hidden="true" />}
          <Select.Value placeholder={placeholder} />
          <Select.Icon asChild><ChevronDown size={18} aria-hidden="true" /></Select.Icon>
        </Select.Trigger>
        <Select.Portal>
          <Select.Content
            className="dropdown-panel"
            position="popper"
            sideOffset={7}
            collisionPadding={{ top: 82, bottom: 12, left: 12, right: 12 }}
          >
            <Select.ScrollUpButton className="dropdown-scroll">
              <ChevronUp size={16} aria-hidden="true" />
            </Select.ScrollUpButton>
            <Select.Viewport className="dropdown-list">
              {options.map(({ value: key, label: text }) => {
                const Symbol = icons[key];
                return (
                  <Select.Item key={key} value={key} className="dropdown-option">
                    {Symbol && <Symbol className="dropdown-symbol" size={18} aria-hidden="true" />}
                    <Select.ItemText>{text}</Select.ItemText>
                    <Select.ItemIndicator className="dropdown-check">
                      <Check size={17} strokeWidth={2.5} aria-hidden="true" />
                    </Select.ItemIndicator>
                  </Select.Item>
                );
              })}
            </Select.Viewport>
            <Select.ScrollDownButton className="dropdown-scroll">
              <ChevronDown size={16} aria-hidden="true" />
            </Select.ScrollDownButton>
          </Select.Content>
        </Select.Portal>
      </Select.Root>
      {error && <span id={id + '-error'} className="error-note">{error}</span>}
    </div>
  );
}
