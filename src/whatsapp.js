import { projectTypes } from './enquiry.js';

function chatLink(message) {
  return 'https://wa.me/918217315239?text=' + encodeURIComponent(message);
}

export function projectChat(service) {
  // Only the public service name belongs in the URL. Leave the visitor's form details private.
  const topic = service !== 'other' && Object.hasOwn(projectTypes, service)
    ? projectTypes[service]
    : 'a project';
  return chatLink(`Hi Vebgenix! I’d like to discuss ${topic}. Could you help me get started?`);
}

export const supportChat = chatLink(
  'Hi Vebgenix! I need help with an existing project. Could I speak with your support team?',
);
