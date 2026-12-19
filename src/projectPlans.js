import {
  BookOpen, Box, CalendarDays, ChartNoAxesCombined, CreditCard, Database, FileText,
  Globe, Layers, Mail, MapPin, Monitor, Newspaper, Package, PanelsTopLeft,
  Presentation, Printer, Send, ShoppingBag, Smartphone, Video,
} from 'lucide-react';
import { serviceIcons } from './services';

const connections = [
  ['Customer database', Database, 'record.update'],
  ['Email', Mail, 'email.send'],
  ['Payments', CreditCard, 'payment.request'],
  ['Calendar', CalendarDays, 'event.create'],
  ['ERP', Layers, 'erp.sync'],
  ['No integration yet', null, null],
];

export const plans = [
  {
    type: 'web', label: 'Website', icon: Globe, project: 'a website',
    goals: ['Book appointments', 'Collect enquiries', 'Showcase products'],
  },
  {
    type: 'mobile', label: 'Mobile app', icon: Smartphone, project: 'a mobile app',
    goals: ['Schedule visits', 'Track deliveries', 'Manage memberships'],
  },
  {
    type: 'branding', label: 'Brand identity', project: 'a visual identity',
    goals: ['Launch a brand', 'Refresh our look', 'Unify our design'],
    prompt: 'First deliverable',
    outputs: [
      ['Logo suite', serviceIcons.branding, 'logo.design', 'a logo suite'],
      ['Brand guide', BookOpen, 'guide.create', 'a brand guide'],
      ['Packaging', Package, 'pack.design'],
    ],
  },
  {
    type: 'seo', label: 'Digital marketing & SEO', short: 'SEO', project: 'a digital marketing and SEO plan',
    goals: ['Reach local customers', 'Improve search visibility', 'Generate enquiries'],
    prompt: 'Where should we start?',
    outputs: [
      ['Technical SEO audit', FileText, 'site.audit', 'a technical SEO audit'],
      ['Keyword research', serviceIcons.seo, 'query.map'],
      ['Local SEO', MapPin, 'local.search'],
      ['Paid campaigns', ChartNoAxesCombined, 'ads.plan'],
    ],
  },
  {
    type: 'motion-3d', label: 'Video production', short: 'Video', project: 'a video',
    goals: ['Introduce our brand', 'Explain a product', 'Promote an event'],
    prompt: 'Video format',
    outputs: [
      ['Brand film', Video, 'film.edit', 'a brand film'],
      ['Social clips', Smartphone, 'clips.cut'],
      ['3D animation', Box, 'scene.render'],
    ],
  },
  {
    type: 'print', label: 'Print & event branding', short: 'Print', project: 'print and event graphics',
    goals: ['Brand an exhibition', 'Guide visitors', 'Promote a launch'],
    prompt: 'First deliverable',
    outputs: [
      ['Booth graphics', Presentation, 'booth.design'],
      ['Signage', Printer, 'sign.design'],
      ['Brochures', BookOpen, 'print.layout'],
    ],
  },
  {
    type: 'pr', label: 'PR & media relations', short: 'PR', project: 'a media relations plan',
    goals: ['Announce a launch', 'Share company news', 'Prepare for interviews'],
    prompt: 'First deliverable',
    outputs: [
      ['Press release', Newspaper, 'news.write', 'a press release'],
      ['Media kit', FileText, 'kit.prepare', 'a media kit'],
      ['Pitch emails', Send, 'pitch.draft'],
    ],
  },
  {
    type: 'software', label: 'Business software', icon: Monitor, project: 'a custom business system',
    goals: ['Route approvals', 'Track inventory', 'Manage projects'],
  },
  {
    type: 'integrations', label: 'Online store', icon: ShoppingBag, project: 'an online store',
    goals: ['Accept orders', 'Sync stock levels', 'Handle returns'],
  },
  {
    type: 'motion-3d', label: '3D experience', icon: Box, project: 'an interactive 3D experience',
    goals: ['Explore a product', 'Compare materials', 'Demonstrate assembly'],
  },
  {
    type: 'product-design', label: 'UI/UX design', icon: PanelsTopLeft, project: 'a user interface',
    goals: ['Simplify checkout', 'Improve navigation', 'Test a new idea'],
    prompt: 'First deliverable',
    outputs: [
      ['Wireframes', PanelsTopLeft, 'flow.sketch'],
      ['Prototype', Smartphone, 'screen.test', 'a prototype'],
      ['Design system', Layers, 'system.build', 'a design system'],
    ],
  },
].map((plan) => ({
  ...plan,
  icon: plan.icon ?? serviceIcons[plan.type],
  targets: plan.outputs ?? connections,
}));

export function projectBrief(plan, goal, target) {
  const intro = 'We need ' + plan.project + ' to ' + goal.toLowerCase() + '.';
  if (plan.outputs) {
    const output = plan.outputs.find(([name]) => name === target);
    const request = output[3] ?? target[0].toLowerCase() + target.slice(1);
    return intro + ' We’d like to start with ' + request + '.';
  }
  const tool = {
    'Customer database': 'customer database',
    Email: 'email service',
    Payments: 'payment provider',
    Calendar: 'calendar',
    ERP: 'ERP system',
  }[target];
  return tool ? intro + ' It should connect to our ' + tool + '.' : intro;
}
