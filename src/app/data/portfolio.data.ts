import { PortfolioData } from '../models/portfolio.models';

export const portfolioData: PortfolioData = {
  profile: {
    name: 'Lubabalo Jonas',
    brand: 'cyber simplified | security analyst',
    headline: 'Cybersecurity Analyst | Security Engineer | Threat Detection & Incident Response',
    location: 'Cape Town, South Africa',
    linkedIn: 'https://www.linkedin.com/in/lulo-jonas/',
    profilePhotoUrl: 'TODO',
    cvUrl: 'TODO',
    email: 'TODO',
    github: 'TODO',
  },
  about:
    'Cybersecurity analyst with cross-disciplinary experience across IT support and insurance underwriting. I specialise in threat detection, incident response and network security, combining technical precision with a risk-focused mindset to protect digital assets and streamline SecOps workflows.',
  skillGroups: [
    {
      title: 'Security',
      items: [
        'Information security',
        'SIEM monitoring',
        'Threat hunting',
        'Log analysis',
        'Incident handling (MITRE ATT&CK)',
        'Risk assessment',
        'Network security',
      ],
    },
    {
      title: 'Tools',
      items: ['Microsoft Sentinel', 'Defender XDR', 'Defender for Endpoint', 'Purview', 'KQL', 'Nessus'],
    },
    {
      title: 'IT',
      items: ['Technical support', 'Google Workspace', 'Network and hardware troubleshooting', 'IT integration'],
    },
    {
      title: 'Migration',
      items: ['Data', 'System', 'Server', 'Email'],
    },
  ],
  experience: [
    {
      role: 'Technical Support Analyst',
      organisation: 'Concentrix',
      period: 'Jun 2025 - Present',
      details: [],
    },
    {
      role: 'Cloud Support Engineer',
      organisation: 'Smollan',
      period: 'Sep 2024 - Feb 2025',
      details: [
        'Google Workspace support',
        'Account lifecycle',
        'MFA and DLP',
        'Mail routing',
        'App integrations',
        'User training',
      ],
    },
  ],
  certifications: [
    {
      name: 'Microsoft SC-200',
      date: 'Oct 2026',
      verifyUrl:
        'https://learn.microsoft.com/api/credentials/share/en-us/LubabaloJonas-2642/8ED4B43DD68CAE4E?sharingId=EB53A9043839B1CF',
    },
    {
      name: 'CompTIA SecurityX',
      date: 'Apr 2026',
      verifyUrl: 'https://www.credly.com/badges/78fce28c-069c-4bab-be3c-f6601e54e489',
    },
    {
      name: 'CompTIA CSAE',
      date: 'Apr 2026',
      verifyUrl: 'https://www.credly.com/badges/7d789951-1043-4e0d-9d9f-e38975102f88',
    },
    {
      name: 'CompTIA CSAP',
      date: 'Mar 2025',
      verifyUrl: 'https://www.credly.com/badges/a25dae48-c759-4af2-ba26-9c8b46f482bc',
    },
    {
      name: 'CompTIA CySA+',
      date: 'Mar 2025',
      verifyUrl: 'https://www.credly.com/badges/e29021371ce9',
    },
    {
      name: 'CompTIA Security+',
      date: 'Sep 2024',
      verifyUrl: 'https://www.credly.com/badges/f69f1ff8-a893-485d-ae51-0ca1eebe4a8a',
    },
    {
      name: 'Google Cybersecurity Certificate',
      date: 'Dec 2023',
      verifyUrl: 'https://www.credly.com/badges/366879b9-3f14-4794-95b4-32c390e3330b',
    },
    { name: 'Cisco Introduction to Cybersecurity', date: 'Oct 2023' },
  ],
  simulations: [
    { provider: 'Forage', date: 'Mar 2025', name: 'Tata Group Cybersecurity Analyst' },
    { provider: 'Forage', date: 'Mar 2025', name: 'Mastercard Cybersecurity' },
  ],
  volunteering: [
    { organisation: 'ISC2 Cape Town Chapter', period: 'Jan 2025 - Present' },
    {
      organisation: 'BSides Cape Town',
      period: 'TODO',
      contribution: 'Attendee guidance and timekeeping',
    },
  ],
  blogTopics: [
    'Third-party vendor risk',
    'Log analysis',
    'Malware analysis',
    'Vulnerability scanning with Nessus',
  ],
  projects: [{ name: 'TODO', description: 'Projects will be added here.' }],
  education: 'TODO',
};
