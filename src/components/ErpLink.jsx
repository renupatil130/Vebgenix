import { ArrowUpRight } from 'lucide-react';

export default function ErpLink({ children = 'Open ERP portal' }) {
  return (
    <a
      className="erp-link"
      href="https://app.vebgenix.com/"
      target="_blank"
      rel="noopener noreferrer"
      aria-label={children + ' (opens in a new tab)'}
    >
      {children}
      <ArrowUpRight size={17} aria-hidden="true" />
    </a>
  );
}
