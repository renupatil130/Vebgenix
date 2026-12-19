import {
  BookOpen,
  Building2,
  Bus,
  Dumbbell,
  FileChartColumn,
  GraduationCap,
  HeartPulse,
  House,
  MapPin,
  NotebookPen,
  Package,
  Pill,
  Route,
  ScanLine,
  ShoppingCart,
  Stethoscope,
  Store,
  TestTubeDiagonal,
  Ticket,
  Truck,
  Users,
  Utensils,
  Warehouse,
  Workflow,
} from 'lucide-react';

// These are options for a prospective project, not case studies or live integrations.
const platforms = {
  web: 'Web',
  mobile: 'Mobile',
  software: 'Web + mobile',
  integrations: 'Web',
};

function app(name, Icon, type, features, stack) {
  return { name, Icon, type, platform: platforms[type], features, stack };
}

export const categories = [
  {
    name: 'Business',
    apps: [
      app(
        'Sales CRM',
        Users,
        'web',
        [
          'Capture enquiries from your website',
          'Assign a lead to a salesperson',
          'Schedule follow-ups and track deals',
        ],
        ['Next.js', 'Node.js', 'PostgreSQL'],
      ),
      app(
        'Business ERP',
        Building2,
        'software',
        [
          'Raise purchase orders',
          'Track stock across branches',
          'Reconcile invoices with deliveries',
        ],
        ['React', 'React Native', 'Laravel', 'MySQL'],
      ),
      app(
        'HR & payroll',
        FileChartColumn,
        'software',
        ['Record shifts and attendance', 'Approve leave requests', 'Issue monthly payslips'],
        ['Vue.js', 'Flutter', 'Python', 'PostgreSQL'],
      ),
      app(
        'Approval desk',
        Workflow,
        'web',
        [
          'Route requests to the right manager',
          'Send reminders for overdue decisions',
          'Keep a history of sign-offs',
        ],
        ['React', 'TypeScript', 'Supabase'],
      ),
    ],
  },
  {
    name: 'Education',
    apps: [
      app(
        'Educational ERP',
        GraduationCap,
        'software',
        [
          'Track attendance by class',
          'Give parents access to results',
          'Manage fees and issue receipts',
        ],
        ['React', 'Flutter', 'Node.js', 'PostgreSQL'],
      ),
      app(
        'Learning portal',
        BookOpen,
        'web',
        [
          'Publish courses and video lessons',
          'Set assignments for each class',
          'Track lesson completion',
        ],
        ['Next.js', 'TypeScript', 'Supabase'],
      ),
      app(
        'Exam practice',
        NotebookPen,
        'mobile',
        [
          'Build practice sets by subject',
          'Run timed mock tests',
          'Review mistakes with explanations',
        ],
        ['Flutter', 'Firebase', 'Node.js'],
      ),
      app(
        'School transport',
        Bus,
        'mobile',
        [
          'Assign children to bus routes',
          'Share arrival estimates with families',
          'Record pickup and drop-off',
        ],
        ['React Native', 'Node.js', 'PostgreSQL'],
      ),
    ],
  },
  {
    name: 'Commerce',
    apps: [
      app(
        'Online store',
        ShoppingCart,
        'integrations',
        [
          'Browse a searchable catalogue',
          'Choose delivery or pickup at checkout',
          'Track orders and returns',
        ],
        ['Next.js', 'Node.js', 'Stripe'],
      ),
      app(
        'Marketplace',
        Store,
        'integrations',
        [
          'Onboard independent sellers',
          'Manage listings and commissions',
          'Split orders by seller',
        ],
        ['React', 'Laravel', 'MySQL', 'Redis'],
      ),
      app(
        'Point of sale',
        ScanLine,
        'software',
        [
          'Scan items at the counter',
          'Apply discounts and issue receipts',
          'Update stock after each sale',
        ],
        ['React', 'Flutter', 'Node.js', 'PostgreSQL'],
      ),
      app(
        'Wholesale orders',
        Package,
        'web',
        [
          'Display buyer-specific catalogues',
          'Place bulk orders from a saved list',
          'Download invoices and reorder',
        ],
        ['Vue.js', 'Laravel', 'MySQL'],
      ),
    ],
  },
  {
    name: 'Health',
    apps: [
      app(
        'Clinic bookings',
        Stethoscope,
        'software',
        [
          'Find open appointment slots',
          'Manage the reception queue',
          'Reschedule visits and send reminders',
        ],
        ['React', 'React Native', 'Node.js', 'PostgreSQL'],
      ),
      app(
        'Pharmacy stock',
        Pill,
        'web',
        [
          'Record incoming batches',
          'Flag approaching expiry dates',
          'Prepare replenishment orders',
        ],
        ['Vue.js', 'Laravel', 'MySQL'],
      ),
      app(
        'Care visits',
        HeartPulse,
        'mobile',
        [
          'Assign home visits to staff',
          'Share the daily schedule',
          'Mark completed visits for follow-up',
        ],
        ['Flutter', 'Python', 'PostgreSQL'],
      ),
      app(
        'Lab operations',
        TestTubeDiagonal,
        'web',
        [
          'Register sample pickups',
          'Track each processing stage',
          'Notify staff when a report is ready',
        ],
        ['Next.js', 'Node.js', 'PostgreSQL'],
      ),
    ],
  },
  {
    name: 'Logistics',
    apps: [
      app(
        'Fleet manager',
        Truck,
        'software',
        ['Assign drivers and vehicles', 'Track mileage by trip', 'Schedule maintenance reminders'],
        ['React', 'Flutter', 'Python', 'PostgreSQL'],
      ),
      app(
        'Delivery tracker',
        MapPin,
        'mobile',
        ['Scan parcels at dispatch', 'Share delivery progress', 'Capture proof of delivery'],
        ['React Native', 'Firebase', 'Node.js'],
      ),
      app(
        'Warehouse',
        Warehouse,
        'software',
        [
          'Receive goods by barcode',
          'Locate stock by rack and bin',
          'Create picking lists for dispatch',
        ],
        ['React', 'Flutter', 'Laravel', 'MySQL'],
      ),
      app(
        'Route planner',
        Route,
        'web',
        ['Group stops into routes', 'Balance driver workloads', 'Reassign missed stops'],
        ['React', 'Python', 'Redis', 'PostgreSQL'],
      ),
    ],
  },
  {
    name: 'Lifestyle',
    apps: [
      app(
        'Food ordering',
        Utensils,
        'mobile',
        [
          'Customise menu items',
          'Choose a pickup or delivery slot',
          'Follow the order from kitchen to door',
        ],
        ['React Native', 'Node.js', 'Stripe'],
      ),
      app(
        'Event tickets',
        Ticket,
        'software',
        [
          'Publish events and seat options',
          'Send QR tickets to attendees',
          'Scan entries at the door',
        ],
        ['Next.js', 'Flutter', 'Supabase', 'Stripe'],
      ),
      app(
        'Fitness club',
        Dumbbell,
        'mobile',
        [
          'Book classes and join waitlists',
          'Check in with a digital pass',
          'Manage membership renewals',
        ],
        ['Flutter', 'Firebase', 'Stripe'],
      ),
      app(
        'Property finder',
        House,
        'web',
        [
          'Filter homes by neighbourhood',
          'Explore interactive floor plans',
          'Book a viewing with an agent',
        ],
        ['Next.js', 'Three.js', 'PostgreSQL'],
      ),
    ],
  },
];

export const allApps = categories.flatMap(({ name, apps }) =>
  apps.map((entry) => ({ ...entry, category: name })),
);
