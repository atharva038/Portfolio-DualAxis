import type { Metadata } from 'next';
import { FileText } from 'lucide-react';
import LegalDocument, { type LegalSection } from '@/components/LegalDocument';
import { COMPANY } from '@/lib/company';

export const metadata: Metadata = {
  title: 'Terms & Conditions — Dual Axis',
  description: `Terms and Conditions for software, website, app and AI development services by Dual Axis, a brand of ${COMPANY.legalName}.`,
  alternates: {
    canonical: '/terms',
  },
};

const sections: LegalSection[] = [
  {
    id: 'project-agreement',
    title: '1. Project Agreement',
    paragraphs: [
      'All projects will be carried out according to the requirements, features, deliverables, timeline, and pricing mutually agreed upon between Dual-Axis and the client.',
      'Any requirements not included in the agreed project scope may be treated as additional work.',
    ],
  },
  {
    id: 'payment-terms',
    title: '2. Payment Terms',
    paragraphs: ['Our standard payment structure is:'],
    highlight: '50% Advance + 50% Before Final Delivery',
    list: [
      '50% advance payment is required before project development begins.',
      'The remaining 50% payment must be cleared before final delivery, deployment, source-code handover, or transfer of project access, as applicable.',
      'Development will generally begin only after the advance payment has been received.',
      'Dual-Axis may withhold final delivery or project access until all outstanding payments are cleared.',
      'Quoted prices are exclusive of applicable taxes, including GST, which will be charged as required by law.',
      `Invoices are issued by, and payments must be made to, ${COMPANY.legalName}.`,
    ],
  },
  {
    id: 'additional-requirements',
    title: '3. Additional Requirements',
    paragraphs: [
      'Any feature, modification, integration, redesign, or functionality requested outside the originally agreed scope may incur additional charges.',
      'Additional work will be undertaken after the client approves the applicable additional cost.',
      'Changes to requirements during development may also affect the estimated delivery timeline.',
    ],
  },
  {
    id: 'project-timeline',
    title: '4. Project Timeline',
    paragraphs: [
      'Dual-Axis will make reasonable efforts to complete the project within the agreed timeline.',
      'The timeline may be extended due to:',
    ],
    list: [
      'Delayed payments',
      'Delayed client feedback or approvals',
      'Delayed submission of required content or information',
      'Changes in project requirements',
      'Additional features',
      'Third-party service issues',
      'Hosting, server, domain, or API-related issues',
      'Other circumstances outside the reasonable control of Dual-Axis',
    ],
  },
  {
    id: 'client-responsibilities',
    title: '5. Client Responsibilities',
    paragraphs: [
      'The client must provide required content, information, credentials, access, approvals, and feedback within a reasonable time.',
      'Dual-Axis will not be responsible for delays caused by the client\'s failure to provide the required information or approvals.',
    ],
  },
  {
    id: 'revisions',
    title: '6. Revisions',
    paragraphs: [
      'Revisions related to the originally agreed requirements may be provided according to the project agreement.',
      'Requests that change the original scope, design direction, functionality, or technical requirements may be considered additional work and may incur additional charges.',
    ],
  },
  {
    id: 'testing-approval',
    title: '7. Testing and Approval',
    paragraphs: [
      'The client is responsible for reviewing the completed project and providing feedback during the agreed review period.',
      'Once the project has been approved or accepted by the client, subsequent changes or new requirements may be treated as additional work.',
    ],
  },
  {
    id: 'cancellation',
    title: '8. Cancellation',
    paragraphs: [
      'If a client cancels a project after development has started, the advance payment is generally non-refundable, as it covers project planning, resource allocation, design, development, and work already performed.',
      'If additional work has been completed beyond the amount covered by the advance payment, the client may be required to pay for the completed work.',
    ],
  },
  {
    id: 'final-delivery',
    title: '9. Final Delivery',
    paragraphs: [
      'Final project files, source code, credentials, deployment access, or other agreed deliverables will be provided after the full project payment has been received.',
      'Dual-Axis reserves the right to temporarily withhold final deliverables where any outstanding payment remains unpaid.',
    ],
  },
  {
    id: 'intellectual-property',
    title: '10. Intellectual Property',
    paragraphs: [
      'After full payment has been received, the client will receive the agreed rights to the custom project deliverables as specified in the project agreement.',
      'Dual-Axis retains ownership of its pre-existing code, frameworks, libraries, reusable components, development tools, templates, and internal methodologies unless otherwise agreed in writing.',
      'Third-party software, libraries, APIs, fonts, plugins, and other licensed materials remain subject to their respective licenses.',
    ],
  },
  {
    id: 'third-party-services',
    title: '11. Third-Party Services',
    paragraphs: [
      'Projects may depend on third-party services, APIs, hosting providers, payment gateways, plugins, software, or other external services.',
      'Dual-Axis is not responsible for changes in pricing, availability, limitations, suspension, downtime, or failure of third-party services.',
      'Any third-party subscription, license, hosting, domain, API, or other recurring charges are the client\'s responsibility unless explicitly included in the project quotation.',
    ],
  },
  {
    id: 'maintenance-support',
    title: '12. Maintenance and Support',
    paragraphs: [
      'Unless specifically included in the project agreement, ongoing maintenance, updates, modifications, server management, and technical support after project delivery are not included in the development cost.',
      'Such services may be provided separately based on the applicable support or maintenance charges.',
    ],
  },
  {
    id: 'security-data',
    title: '13. Security and Data',
    paragraphs: [
      'Dual-Axis will take reasonable measures to develop and maintain secure software.',
      'However, no software, server, network, or online service can be guaranteed to be completely secure.',
      'The client is responsible for maintaining the security of credentials, accounts, hosting access, and other information under their control.',
    ],
  },
  {
    id: 'limitation-liability',
    title: '14. Limitation of Liability',
    paragraphs: [
      'Dual-Axis will make reasonable efforts to provide reliable services but will not be responsible for indirect or consequential losses resulting from circumstances outside its reasonable control, including third-party service failures, hosting failures, cyberattacks, infrastructure failures, or unauthorized modifications.',
      'Where liability is legally applicable, Dual-Axis\'s liability shall generally be limited to the amount paid by the client for the specific service giving rise to the claim.',
    ],
  },
  {
    id: 'force-majeure',
    title: '15. Force Majeure',
    paragraphs: [
      'Dual-Axis shall not be held responsible for delays or failure to perform caused by circumstances beyond its reasonable control, including natural disasters, government actions, infrastructure failures, major service outages, cyber incidents, or other unforeseen circumstances.',
    ],
  },
  {
    id: 'changes-terms',
    title: '16. Changes to Terms',
    paragraphs: [
      'Dual-Axis reserves the right to update these Terms & Conditions when necessary.',
      'The latest version published on the website will apply to future engagements unless otherwise agreed in writing.',
    ],
  },
  {
    id: 'governing-law',
    title: '17. Governing Law',
    paragraphs: [
      `These Terms & Conditions are governed by the laws of India. Any dispute will be subject to the jurisdiction of the courts at ${COMPANY.jurisdiction}.`,
    ],
  },
  {
    id: 'acceptance',
    title: '18. Acceptance',
    paragraphs: [
      'By making an advance payment, approving a quotation or proposal, signing an agreement, or otherwise engaging Dual-Axis for services, the client confirms that they have read, understood, and agreed to these Terms & Conditions.',
    ],
  },
];

export default function TermsPage() {
  return (
    <LegalDocument
      title="Terms & Conditions"
      lastUpdated="18 December 2026"
      icon={<FileText className="h-7 w-7 text-[#C07A3D] dark:text-[#C6A75E]" />}
      intro={
        <p>
          <strong className="font-medium text-[#3F3A34] dark:text-white">Dual Axis</strong> (also written
          &ldquo;Dual-Axis&rdquo;) is a brand of {COMPANY.legalName} (CIN {COMPANY.cin}), registered office{' '}
          {COMPANY.registeredOffice}. By engaging Dual Axis for software development, website development, application
          development, AI solutions, design, deployment, maintenance, or related services, the client agrees to the
          following terms with {COMPANY.legalName}.
        </p>
      }
      sections={sections}
      ctaTitle="Questions about these terms?"
    />
  );
}
