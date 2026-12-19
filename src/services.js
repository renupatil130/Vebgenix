import {
  Clapperboard, CodeXml, Megaphone, PenTool, Printer, Search,
} from 'lucide-react';
import { projectTypes } from './enquiry';

export const services = [
  {
    type: 'branding',
    page: '/services/branding-graphic-design/',
    icon: PenTool,
    summary: 'Identity, packaging and brand guidelines',
    description: 'Give your team a visual identity they can use every day. We design the logo, colour palette and typography, then show how they work together on packaging, presentations and social posts.',
    deliverables: ['Logo suite', 'Brand guide', 'Editable templates'],
    action: 'Discuss your brand',
  },
  {
    type: 'web',
    page: '/services/website-app-development/',
    icon: CodeXml,
    summary: 'Websites, mobile apps and custom software',
    description: 'We map how customers book, buy or get help, then design and build the screens they use. We also connect online stores and mobile apps to payments, inventory, custom dashboards and ERP systems.',
    deliverables: ['UI/UX prototypes', 'Web & mobile apps', 'API integrations'],
    action: 'Plan a website or app',
  },
  {
    type: 'motion-3d',
    page: '/services/video-production-3d/',
    icon: Clapperboard,
    summary: 'Brand films, motion graphics and 3D',
    description: 'Show how a product works with a short film, animated explainer or interactive 3D model. We plan each shot, edit the story and prepare versions for your website, social channels and event screens.',
    deliverables: ['Storyboards', 'Video edits', '3D product visuals'],
    action: 'Discuss a production',
  },
  {
    type: 'seo',
    page: '/services/seo-digital-marketing/',
    icon: Search,
    summary: 'Search optimisation, content and campaigns',
    description: 'We research what customers search for, audit your site for technical issues and improve page titles, content and internal links. For local search and paid campaigns, we track which visits lead to calls, bookings or enquiries.',
    deliverables: ['Technical SEO audit', 'Keyword plan', 'Campaign reporting'],
    action: 'Discuss marketing and SEO',
  },
  {
    type: 'print',
    page: '/services/print-event-branding/',
    icon: Printer,
    summary: 'Print collateral, signage and exhibitions',
    description: 'Take your brand into the room. We design invitations, brochures, booths and wayfinding signs around the venue and prepare artwork to your print supplier’s dimensions and specifications.',
    deliverables: ['Print-ready files', 'Event signage', 'Exhibition graphics'],
    action: 'Plan your print or event brief',
  },
  {
    type: 'pr',
    page: '/services/pr-media-relations/',
    icon: Megaphone,
    summary: 'Press releases, pitches and media outreach',
    description: 'Planning a launch or announcing company news? We shape the story, prepare a press kit and pitch relevant journalists. We also help spokespeople prepare for interviews and track published coverage.',
    deliverables: ['Press kit', 'Media outreach', 'Coverage report'],
    action: 'Discuss media outreach',
  },
].map((service) => ({ ...service, title: projectTypes[service.type] }));

export const serviceIcons = Object.fromEntries(services.map(({ type, icon }) => [type, icon]));
