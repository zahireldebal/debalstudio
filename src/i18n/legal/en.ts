import type { LegalContent } from './types';

/**
 * Legal texts in English. They describe only what the site actually does.
 * Sources and points to review with a professional: see PENDIENTES.md.
 */
const legal: LegalContent = {
  privacy: {
    description: 'What data the Debal Studio website collects, what it is used for, who it is shared with and how to exercise your rights in Venezuela and Brazil.',
    intro:
      'This policy explains, in plain language, what information we receive when you use this site, what we use it for and what your rights are. In short: we only receive the data you type into the contact form, and only if you choose to send it.',
    sections: [
      {
        id: 'controller',
        title: 'Who is responsible',
        blocks: [
          'Debal Studio is the trade name under which Zahir Alfonso El Debal Mora provides web design and development services. We operate in Brazil (Manaus) and Venezuela.',
          'Zahir Alfonso El Debal Mora is the controller of the data received through this site. For anything related to your personal data, write to {email}.',
        ],
      },
      {
        id: 'data',
        title: 'What data we collect',
        blocks: [
          'Only the data in the contact form, and only if you send it:',
          [
            'Name (required).',
            'Country and the service you need (required).',
            'Business or company, ideal timeline, plan of interest and whether you already have a website or domain (optional).',
            'Your email (optional; only if you want a reply by email).',
            'The message you write.',
          ],
          'If you send your enquiry by email, the date and time of sending, the site language and the version of this policy you accepted are added automatically. That information is the record of your consent.',
          'If you choose WhatsApp, the site only opens your app with the message ready: you send it yourself, from your own account, and it reaches us like any other chat.',
          'We do not use tracking or advertising cookies (see the Cookie Policy). If the site measures visits, it uses Cloudflare Web Analytics, which uses no cookies and only shows aggregate figures.',
        ],
      },
      {
        id: 'purpose',
        title: 'What we use it for',
        blocks: [
          'We use your data only to answer your enquiry and, if you ask, to prepare a proposal and a quote. We do not use it to send you advertising, we do not sell it and we do not share it with third parties for commercial purposes.',
        ],
      },
      {
        id: 'venezuela',
        title: 'If you are in Venezuela',
        blocks: [
          'Venezuela does not currently have a comprehensive personal data protection law. This policy relies on the guarantees of the Constitution of the Bolivarian Republic of Venezuela and current legislation:',
          [
            'Article 28 (habeas data): you have the right to access information and data about you held in records, to know how and why it is used, and to request that it be updated, corrected or destroyed if it is wrong or unlawfully affects your rights.',
            'Article 60: protection of your honour, private life, privacy, image, confidentiality and reputation, and limits on the use of information technology to guarantee them.',
            'The Special Law against Computer Crimes (2001), which penalises, among other conduct, violating the privacy of personal data or information.',
          ],
          'We process your data with your consent, given by ticking the "I accept the Privacy Policy" box and sending the form, and only for the purpose described above.',
        ],
      },
      {
        id: 'brazil',
        title: 'If you are in Brazil (LGPD)',
        blocks: [
          'Processing complies with Brazil’s General Data Protection Law (LGPD, Law No. 13,709/2018). The legal bases are:',
          [
            'Your consent (Article 7, item I), given by ticking the box and sending the form.',
            'Carrying out preliminary steps related to a contract at your request (Article 7, item V): answering your enquiry and preparing a quote.',
          ],
          'You can withdraw your consent at any time, without affecting anything done before.',
        ],
      },
      {
        id: 'retention',
        title: 'How long we keep it',
        blocks: [
          [
            'If your enquiry does not lead to a project, we keep your data for up to 12 months from the last contact and then delete it.',
            'If we work together, we keep it for as long as the relationship lasts and for any period required by applicable law (for example, for invoicing).',
          ],
          'You can ask us to delete it sooner at any time (see "Your rights").',
        ],
      },
      {
        id: 'third-parties',
        title: 'Who it is shared with',
        blocks: [
          'To run the site we use these providers, which process only what they need to provide their service:',
          [
            'Web3Forms (Web3Creative, India): receives the form when you choose "Send by email" and forwards it to us by email. According to its documentation, it does not store form content, its servers are in the United States and its technical logs, which may include data such as your IP address, are deleted periodically.',
            'Gmail (Google): our email provider. It receives and stores the messages you send us by email and our replies.',
            'WhatsApp (Meta): only if you choose that channel. You send the message from your own app, under WhatsApp’s terms.',
            'Cloudflare: hosts the site and, if enabled, provides cookie-free analytics (see the Cookie Policy).',
          ],
        ],
      },
      {
        id: 'transfers',
        title: 'International data transfers',
        blocks: [
          'Web3Forms, Google and Cloudflare may process data outside Brazil and Venezuela, for example in the United States. These transfers are necessary to receive and answer your enquiry.',
          'For people in Brazil, they are carried out under Article 33 of the LGPD, in particular when necessary for pre-contractual steps you requested (item IX, together with Article 7, item V), and only with providers whose business is delivering these services securely.',
        ],
      },
      {
        id: 'rights',
        title: 'Your rights',
        blocks: [
          'You can ask us at any time for:',
          [
            'Confirmation and access: whether we hold data about you and what it is.',
            'Update and correction of inaccurate, incomplete or outdated data.',
            'Deletion or destruction of your data.',
            'Information about who we share it with and about the option of not giving consent and its consequences.',
            'Withdrawal of consent and objection.',
            'If you are in Brazil, also: anonymisation or blocking of unnecessary or excessive data, and portability (LGPD, Article 18).',
          ],
          'To exercise them, write to {email} from the email you used, or include the details of your enquiry. We reply within the time limits set by applicable law.',
          'If you are in Brazil and feel your request was not handled properly, you can complain to the National Data Protection Authority (ANPD). In Venezuela, you can bring a habeas data action before the courts under Article 28 of the Constitution.',
        ],
      },
      {
        id: 'security',
        title: 'Security',
        blocks: ['The site always runs over an encrypted connection (HTTPS) and access to enquiries is limited to the controller.'],
      },
      {
        id: 'minors',
        title: 'Minors',
        blocks: ['This site is aimed at businesses and professionals. We do not knowingly collect data from anyone under 18.'],
      },
      {
        id: 'changes',
        title: 'Changes to this policy',
        blocks: ['If we change this policy, we will publish the new version on this page with its number and date. Current version: {version} ({date}).'],
      },
      {
        id: 'note',
        title: 'Note',
        blocks: ['This document is for information only and is not a substitute for legal advice.'],
      },
    ],
  },

  cookies: {
    description: 'The Debal Studio website uses no tracking or advertising cookies. What it stores on your device and why there is no cookie banner.',
    intro:
      'Short and simple: this site uses no tracking or advertising cookies. It only stores a few essential items in your browser so it works properly, and that data never leaves your device.',
    sections: [
      {
        id: 'what-we-dont-use',
        title: 'What we don’t use',
        blocks: ['No Google Analytics, no Google Tag Manager, no social media pixels and no advertising or profiling cookies.'],
      },
      {
        id: 'storage',
        title: 'What is stored on your device',
        blocks: [
          'The site uses your browser’s local storage (these are not cookies and are never sent to any server) only for:',
          [
            'debal:locale (local storage): the language you picked, so the site opens in that language next time.',
            'debal:contact-draft (local storage): your contact form draft, so you don’t lose what you typed. It is deleted when you send your enquiry.',
            'debal:intro (session storage): remembers that you already saw the logo animation, so it doesn’t replay. It is deleted when you close the tab.',
          ],
        ],
      },
      {
        id: 'analytics',
        title: 'Cookie-free analytics',
        blocks: [
          'If the site measures visits, it uses Cloudflare Web Analytics. According to Cloudflare’s documentation, it uses no cookies or local storage and does not identify or track individuals. It only shows aggregate figures, such as the number of visits, top pages, country, device type or browser.',
        ],
      },
      {
        id: 'banner',
        title: 'Why there is no cookie banner',
        blocks: [
          'What is stored is essential for features you use (language, draft and intro), and the analytics use no cookies. That is why no cookie consent banner is needed.',
        ],
      },
      {
        id: 'delete',
        title: 'How to delete this data',
        blocks: [
          'You can delete it at any time from your browser settings ("Clear browsing data" or "Site data"). The site will keep working the same.',
        ],
      },
      {
        id: 'contact-cookies',
        title: 'Contact',
        blocks: ['If you have questions about this policy, write to {email}.'],
      },
      {
        id: 'note',
        title: 'Note',
        blocks: ['This document is for information only and is not a substitute for legal advice.'],
      },
    ],
  },

  terms: {
    description: 'Terms of use of the Debal Studio website: use, intellectual property, quotes, liability and governing law.',
    intro: 'By using this site you accept these terms. There are only a few, and they are written to be understood.',
    sections: [
      {
        id: 'use',
        title: 'Using the site',
        blocks: [
          'This site presents the services of Debal Studio, the web design and development studio of Zahir Alfonso El Debal Mora. You can browse it freely and use the form to send enquiries. Please do not use it to send illegal, offensive or automated content (spam).',
        ],
      },
      {
        id: 'ip',
        title: 'Intellectual property',
        blocks: [
          'The text, design, logo and Debal Studio brand, illustrations and code of this site belong to Debal Studio unless stated otherwise. You may not copy or reuse them without written permission.',
        ],
      },
      {
        id: 'information',
        title: 'Indicative information and quotes',
        blocks: [
          'The information on this site about services, plans and timelines is indicative. Every project is quoted individually: scope, timeline, price and payment terms are agreed in writing with each client before work begins. Nothing published on this site is a binding offer.',
        ],
      },
      {
        id: 'links',
        title: 'Third-party services and links',
        blocks: [
          'The site may open third-party services, such as WhatsApp, or link to other websites. Those services have their own terms, and Debal Studio is not responsible for their content or operation.',
        ],
      },
      {
        id: 'liability',
        title: 'Limitation of liability',
        blocks: [
          'We do our best to keep the site working and its information accurate, but we cannot guarantee it will always be available or error-free.',
          'To the extent permitted by law, Debal Studio is not liable for damages arising from the use of, or inability to use, the site, except in cases of wilful misconduct or gross negligence. This does not limit any rights you have as a consumer.',
        ],
      },
      {
        id: 'law',
        title: 'Governing law',
        blocks: [
          'These terms are governed by the laws of the Federative Republic of Brazil, without prejudice to the consumer protection rights of your own country: in Brazil, the Consumer Protection Code (Law No. 8,078/1990); in Venezuela, current legislation on people’s access to goods and services.',
        ],
      },
      {
        id: 'changes-terms',
        title: 'Changes and contact',
        blocks: ['We may update these terms; the date of the latest version is shown above. For any questions, write to {email}.'],
      },
      {
        id: 'note',
        title: 'Note',
        blocks: ['This document is for information only and is not a substitute for legal advice.'],
      },
    ],
  },
};

export default legal;
