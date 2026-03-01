import {
  Award,
  Briefcase,
  Building2,
  Clock,
  Eye,
  Heart,
  Home,
  Landmark,
  Lightbulb,
  MessageSquare,
  Scale,
  Shield,
  Stamp,
  Target,
  Zap,
  type LucideIcon
} from 'lucide-react';

/* ─── Team Members ─── */

export interface TeamMember {
  id: string;
  name: string;
  title: string;
  designation: string;
  qualifications: string[];
  yearsExperience: number;
  focusAreas: string[];
  bio: string;
  shortBio: string;
  imageUrl: string;
}

export const teamMembers: TeamMember[] = [
  {
    id: 'donny-wong',
    name: 'Donny Wong',
    title: 'Co-founder & CEO',
    designation: 'Advocate & Solicitor / Trademark Agent / Notary Public',
    qualifications: [
      'Bachelor of Commerce and Bachelor of Laws, Monash University, Australia',
    ],
    yearsExperience: 20,
    focusAreas: ['Conveyancing', 'Corporate Law', 'Trademark', 'Notary Public'],
    bio: 'Donny Wong has been practising as a lawyer for more than 20 years. Apart from being a lawyer, Donny also practises as the following: (i) a trademark agent; (ii) a Commissioner for Oaths; and (iii) a Notary Public.',
    shortBio: 'Donny Wong has been practising as a lawyer for more than 20 years. He is also a trademark agent, Commissioner for Oaths, and Notary Public.',
    imageUrl: 'https://static.wixstatic.com/media/843bf1_265fd4524c9542cd93a53bcde0e983ef~mv2.png/v1/crop/x_0,y_0,w_436,h_460,q_85,enc_auto/843bf1_265fd4524c9542cd93a53bcde0e983ef~mv2.png',
  },
  {
    id: 'kathy-wong',
    name: 'Kathy Wong',
    title: 'General Manager',
    designation: 'General Manager',
    qualifications: [
      'Bachelor of Laws, University of London',
    ],
    yearsExperience: 15,
    focusAreas: ['Business Process', 'Firm Automation', 'Operations'],
    bio: 'Kathy has been with Donny Wong & Co. since 2007 and is instrumental to the growth of our firm. She has contributed to the development of our firm\'s business process and automation.',
    shortBio: 'Kathy has been with the firm since 2007, spearheading business process development and automation.',
    imageUrl: 'https://static.wixstatic.com/media/843bf1_49fac550bcaf4b068429b6566a6ead64~mv2.jpg/v1/crop/x_0,y_59,w_395,h_410,q_80,enc_auto/843bf1_49fac550bcaf4b068429b6566a6ead64~mv2.jpg',
  },
  {
    id: 'ashvin-kulasingam',
    name: 'Ashvin Kulasingam',
    title: 'Litigator',
    designation: 'Advocate & Solicitor',
    qualifications: [
      'Bachelor of Laws, University of London',
    ],
    yearsExperience: 20,
    focusAreas: ['General Litigation', 'Corporate Litigation', 'Commercial Litigation'],
    bio: 'Ashvin is backed by 20 years\' of experience and expertise as a litigator specializing in General, Corporate and Commercial Litigation.',
    shortBio: 'Ashvin holds 20 years of experience specializing in General, Corporate and Commercial Litigation.',
    imageUrl: 'https://static.wixstatic.com/media/843bf1_d029a20e617d44d4a8e650ac884a1bd7~mv2.jpg/v1/crop/x_0,y_88,w_423,h_410,q_80,enc_auto/843bf1_d029a20e617d44d4a8e650ac884a1bd7~mv2.jpg',
  },
  {
    id: 'li-xuen',
    name: 'Li Xuen',
    title: 'Advocate & Solicitor',
    designation: 'Advocate & Solicitor',
    qualifications: [
      'Bachelor of Laws, LLB. (Hons), University of the West of England',
    ],
    yearsExperience: 8,
    focusAreas: ['Real Estate', 'Banking', 'Project Development', 'Tenancies'],
    bio: 'Li Xuen, an Advocate and Solicitor admitted to the High Court of Malaya in 2016. With expertise in real estate and banking, she advises clients on diverse matters, including project development, tenancies, and various banking issues for developers, construction companies, and SMEs.',
    shortBio: 'Li Xuen advises clients on real estate, banking, project development, and tenancies since her admission in 2016.',
    imageUrl: 'https://static.wixstatic.com/media/843bf1_08ad290e956f4f22a8ceedc4a96b615c~mv2.jpg/v1/fill/w_491,h_456,al_t,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/843bf1_08ad290e956f4f22a8ceedc4a96b615c~mv2.jpg',
  },
  {
    id: 'audrey-chong',
    name: 'Audrey Chong',
    title: 'Advocate & Solicitor',
    designation: 'Advocate & Solicitor',
    qualifications: [
      'Bachelor of Laws, University of Leeds',
    ],
    yearsExperience: 5,
    focusAreas: ['Injunctions', 'Anton Piller', 'Forensic Investigations'],
    bio: 'Audrey is familiar with various injunctions, including the draconian Anton Piller. She has often worked closely with forensic auditors/investigators.',
    shortBio: 'Audrey is familiar with various injunctions and frequently works with forensic auditors and investigators.',
    imageUrl: 'https://static.wixstatic.com/media/843bf1_3fabddb744784b6291ac1c061d1bef3a~mv2.jpg/v1/fill/w_491,h_410,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/843bf1_3fabddb744784b6291ac1c061d1bef3a~mv2.jpg',
  },
  {
    id: 'janet-lim',
    name: 'Janet Lim',
    title: 'Advocate & Solicitor',
    designation: 'Advocate & Solicitor',
    qualifications: [
      'Bachelor of Laws, University of London',
    ],
    yearsExperience: 16,
    focusAreas: ['Conveyancing'],
    bio: 'Janet brings with her 16 years of experience in the legal industry. Her areas of practice cover mainly conveyancing matters.',
    shortBio: 'Janet brings 16 years of legal industry experience, focusing mainly on conveyancing matters.',
    imageUrl: 'https://static.wixstatic.com/media/843bf1_f6aa19ff9a3e47d2b21765fee28f9585~mv2.jpg/v1/fill/w_491,h_410,al_t,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/843bf1_f6aa19ff9a3e47d2b21765fee28f9585~mv2.jpg',
  },
  {
    id: 'evans-chan',
    name: 'Evans Chan',
    title: 'Junior Lawyer',
    designation: 'Advocate & Solicitor',
    qualifications: [
      'Bachelor of Laws, LLB. (Hons), Multimedia Malaysia University',
    ],
    yearsExperience: 2,
    focusAreas: ['Conveyancing', 'Corporate Law', 'Probate & Administration'],
    bio: 'Evans is a diligent and enthusiastic junior lawyer specializing in both conveyancing and corporate law, with additional exposure to probate and administration matters.',
    shortBio: 'Evans is a diligent junior lawyer specializing in conveyancing, corporate law, and probate.',
    imageUrl: 'https://static.wixstatic.com/media/843bf1_13d05c7f6511426e8d4c90b8b33a0312~mv2.png/v1/crop/x_0,y_77,w_433,h_424,q_85,enc_auto/843bf1_13d05c7f6511426e8d4c90b8b33a0312~mv2.png',
  }
];

/* ─── Practice Areas / Services ─── */

export interface ServiceFAQ {
  question: string;
  answer: string;
}

export interface Service {
  id: string;
  title: string;
  shortTitle: string;
  seoHeading: string;
  icon: LucideIcon;
  shortDescription: string;
  problemStatement: string;
  solutionStatement: string;
  steps: string[];
  faqs: ServiceFAQ[];
}

export const services: Service[] = [
  {
    id: 'conveyancing-property-law',
    title: 'Conveyancing & Property Law',
    shortTitle: 'Conveyancing',
    seoHeading: 'Property Conveyancing Lawyer Kuala Lumpur',
    icon: Home,
    shortDescription: 'Expert legal guidance for all property transactions including sales, purchases, transfers, and refinancing across Malaysia.',
    problemStatement: 'Buying or selling property in Malaysia involves a complex web of legal requirements— from verifying land titles and conducting due diligence to navigating stamp duty obligations, loan documentation, and state authority consent. Without proper legal guidance, buyers risk hidden encumbrances, defective titles, or costly delays that can jeopardise their investment and leave them financially exposed.',
    solutionStatement: 'At Donny Wong & Co., our conveyancing team handles every stage of your property transaction with meticulous precision. From the initial Sale and Purchase Agreement (SPA) drafting and negotiation through to title searches, stamp duty calculations, loan documentation, and registration with the relevant land office, we ensure your transaction proceeds smoothly and on schedule. Whether you are purchasing your first home in Mont Kiara, selling a commercial lot in Bangsar South, or refinancing an investment property in KLCC, our team has the local expertise and legal acumen to protect your interests at every step.',
    steps: ['Initial Consultation', 'Documentation & Preparation', 'Completion & Transfer'],
    faqs: [
      {
        question: 'How long does a typical property transaction take in Malaysia?',
        answer: 'A standard property purchase in Malaysia typically takes 3 to 4 months from the signing of the Sale and Purchase Agreement (SPA) to completion. However, timelines can vary depending on factors such as the type of property (freehold vs. leasehold), whether state authority consent is required, and the efficiency of the financing process. Our team works proactively to minimise delays and keep you informed at every stage.',
      },
      {
        question: 'What are the legal fees for buying property in Kuala Lumpur?',
        answer: 'Legal fees for property transactions in Malaysia are regulated by the Solicitors\' Remuneration Order 2023. The scale is tiered based on the property\'s purchase price: 1% on the first RM500,000, 0.8% on the next RM500,000, 0.7% on the next RM2,000,000 and so on. Additional disbursements may include stamp duty, land search fees, registration fees, and administrative costs. We provide a detailed fee quotation upfront so you know exactly what to expect.',
      },
      {
        question: 'Do I need a lawyer for sub-sale property transactions?',
        answer: 'Yes, engaging a qualified property lawyer is essential for sub-sale transactions, where you are buying from an individual owner rather than a developer. Sub-sale transactions require additional due diligence including verifying the seller\'s title, checking for existing caveats or encumbrances, obtaining the bank\'s consent to transfer (if applicable), and ensuring the property is free from any legal disputes. Our team conducts thorough checks to safeguard your purchase.',
      },
    ],
  },
  {
    id: 'corporate-commercial-law',
    title: 'Corporate & Commercial Law',
    shortTitle: 'Corporate Law',
    seoHeading: 'Corporate & Commercial Lawyer Kuala Lumpur',
    icon: Building2,
    shortDescription: 'Comprehensive corporate advisory services from company formation to complex commercial transactions and regulatory compliance.',
    problemStatement: 'Establishing and running a business in Malaysia requires navigating the Companies Act 2016, regulatory compliance with the Companies Commission of Malaysia (SSM), shareholder agreements, and an ever-evolving commercial landscape. Entrepreneurs and established companies alike face challenges in structuring their businesses correctly, drafting enforceable commercial agreements, and ensuring their operations comply with Malaysian law.',
    solutionStatement: 'Our corporate and commercial practice provides end-to-end legal support for businesses at every stage of growth. We assist with company incorporations, drafting memoranda and articles of association, shareholder agreements, joint venture structures, franchise agreements, and commercial contracts. Whether you\'re a startup founder registering your first Sdn Bhd, an SME negotiating a distribution agreement, or a multinational setting up a Malaysian subsidiary, we deliver practical, commercially-focused legal advice that enables you to operate with confidence.',
    steps: ['Initial Consultation', 'Documentation & Preparation', 'Completion'],
    faqs: [
      {
        question: 'What is required to incorporate a company in Malaysia?',
        answer: 'To incorporate a private limited company (Sdn Bhd) in Malaysia, you need a minimum of one director who is ordinarily resident in Malaysia, at least one shareholder, a registered office address in Malaysia, a company secretary, and compliance with the requirements of the Companies Act 2016. The process is conducted through the Companies Commission of Malaysia (SSM). Our team handles the entire incorporation process, from name reservation to obtaining the certificate of incorporation.',
      },
      {
        question: 'How do you assist with shareholder disputes?',
        answer: 'We help resolve shareholder disputes through multiple avenues including negotiation, mediation, and, when necessary, litigation. Our approach begins with a thorough review of the company\'s constitution, shareholder agreements, and applicable provisions under the Companies Act 2016. We advise on minority shareholder rights, oppression remedies under Section 346 of the Companies Act, and buyout arrangements. Our goal is always to find the most commercially efficient resolution.',
      },
      {
        question: 'Can you help draft and review commercial contracts?',
        answer: 'Absolutely. We draft, review, and negotiate a wide range of commercial agreements including supply contracts, distribution agreements, service agreements, licensing deals, non-disclosure agreements, and terms of business. Every contract we prepare is tailored to Malaysian law and your specific commercial objectives, with clear risk allocation and enforceable terms designed to protect your interests.',
      },
    ],
  },
  {
    id: 'litigation-dispute-resolution',
    title: 'Litigation & Dispute Resolution',
    shortTitle: 'Litigation',
    seoHeading: 'Litigation & Dispute Resolution Lawyer Kuala Lumpur',
    icon: Scale,
    shortDescription: 'Strategic representation in civil and commercial litigation, arbitration, and mediation across all Malaysian courts.',
    problemStatement: 'Legal disputes — whether arising from contractual breaches, debt recovery, property disagreements, or tortious claims — can be stressful, time-consuming, and costly. Without experienced legal representation, individuals and businesses risk adverse judgments, enforceability challenges, and outcomes that fail to protect their interests. The Malaysian court system, while robust, requires skilled navigation through strict procedural rules and timelines.',
    solutionStatement: 'Our litigation team brings strategic, results-driven representation to every dispute. Led by Sarah Lim, we handle civil litigation in the Magistrates\' Court, Sessions Court, and High Court of Malaya, as well as appeals to the Court of Appeal and Federal Court. We also represent clients in arbitration and mediation proceedings. Our approach combines rigorous case preparation, persuasive advocacy, and a pragmatic assessment of each matter\'s merits. Where early settlement serves your interests, we pursue it vigorously. Where trial is necessary, we are fully equipped to fight for the outcome you deserve.',
    steps: ['Initial Consultation', 'Case Strategy & Filing', 'Resolution & Enforcement'],
    faqs: [
      {
        question: 'What types of disputes do you handle?',
        answer: 'Our litigation practice covers a broad spectrum of civil and commercial disputes including breach of contract claims, debt recovery, property and landlord-tenant disputes, construction disputes, employment matters, defamation cases, insurance claims, and professional negligence. We also handle injunction applications, judicial review proceedings, and enforcement of foreign judgments in Malaysia.',
      },
      {
        question: 'How long does litigation typically take in Malaysia?',
        answer: 'The duration of litigation varies significantly depending on the complexity of the case, the court in which it is filed, and whether the matter proceeds to trial or settles. A straightforward claim in the Magistrates\' Court may be resolved within 6 to 12 months, while complex High Court matters can take 2 to 3 years. Our team provides realistic timeline assessments at the outset and works to resolve matters as efficiently as possible.',
      },
      {
        question: 'Do you offer alternative dispute resolution services?',
        answer: 'Yes, we actively recommend and participate in alternative dispute resolution (ADR) methods including mediation and arbitration where they offer advantages over traditional litigation. ADR can be faster, less expensive, and more confidential. We represent clients in proceedings before the Asian International Arbitration Centre (AIAC) and in private mediations. We also draft arbitration and mediation clauses for inclusion in commercial contracts.',
      },
    ],
  },
  {
    id: 'trademark-intellectual-property',
    title: 'Trademark & Intellectual Property',
    shortTitle: 'Trademark & IP',
    seoHeading: 'Trademark Registration & IP Lawyer Kuala Lumpur',
    icon: Stamp,
    shortDescription: 'Protect your brand and intellectual property with trademark registrations, IP strategy, and enforcement across Malaysia.',
    problemStatement: 'In today\'s competitive market, your brand is one of your most valuable assets. Without proper trademark protection, businesses risk brand infringement, counterfeiting, and the loss of exclusive rights to their names, logos, and product identities. Navigating the trademark registration process with the Intellectual Property Corporation of Malaysia (MyIPO) requires specialist knowledge of classification systems, opposition procedures, and enforcement mechanisms.',
    solutionStatement: 'Our IP practice, led by Raj Kumar, provides comprehensive trademark and intellectual property services. We conduct availability searches, file trademark applications with MyIPO across all 45 Nice Classification classes, handle opposition and cancelation proceedings, and develop enforcement strategies against infringers. Beyond trademarks, we advise on copyright protection, trade secret policies, IP licensing arrangements, and IP audits. Whether you\'re a startup choosing your first brand name or an established company managing a global IP portfolio, we deliver strategic guidance that safeguards your creative and commercial investments.',
    steps: ['Initial Consultation', 'Filing & Prosecution', 'Registration & Protection'],
    faqs: [
      {
        question: 'How long does trademark registration take in Malaysia?',
        answer: 'The trademark registration process in Malaysia typically takes 12 to 18 months from filing to registration, assuming no objections or oppositions are raised. The process involves filing the application with MyIPO, examination by a trademark examiner, publication in the Intellectual Property Journal for opposition purposes (a 2-month window), and finally issuance of the certificate of registration. If objections arise, the timeline may be extended. A registered trademark is valid for 10 years and renewable indefinitely.',
      },
      {
        question: 'What should I do if someone is using my trademark without permission?',
        answer: 'If you discover unauthorized use of your trademark, immediate action is critical. We begin by sending a cease and desist letter to the infringer demanding they stop using your mark. If the infringement continues, we can initiate legal proceedings for trademark infringement, seeking injunctions, damages, and an account of profits. We also assist with filing complaints with Malaysian customs for border enforcement against counterfeit goods bearing your mark.',
      },
      {
        question: 'Can I register a trademark internationally from Malaysia?',
        answer: 'Yes, Malaysia acceded to the Madrid Protocol in 2019, which allows Malaysian trademark owners to seek protection in over 120 member countries through a single international application filed via MyIPO. This is a cost-effective and efficient way to extend your brand\'s protection globally. We advise on international filing strategies, including which jurisdictions to prioritize based on your business operations and growth plans.',
      },
    ],
  },
  {
    id: 'notary-public-commissioner-oaths',
    title: 'Notary Public & Commissioner for Oaths',
    shortTitle: 'Notary Public',
    seoHeading: 'Notary Public & Commissioner for Oaths Kuala Lumpur',
    icon: Landmark,
    shortDescription: 'Professional notarisation, attestation, and oath administration services for documents used locally and internationally.',
    problemStatement: 'Many legal, banking, immigration, and international business transactions require documents to be notarised, attested, or sworn before a Commissioner for Oaths or Notary Public. Finding a qualified legal professional who can handle these services efficiently — and who understands the specific requirements of foreign embassies, international regulatory bodies, and Malaysian government agencies — can be challenging and time-sensitive.',
    solutionStatement: 'As a practicing Commissioner for Oaths and Notary Public, our firm provides swift and reliable notarisation and attestation services from our Kuala Lumpur office at Publika, Solaris Dutamas. We handle statutory declarations, affidavits, certified true copies, powers of attorney, and documents for use abroad requiring apostille or consular legalisation. Our services cater to individuals, corporations, and foreign nationals who need documents duly authenticated for use in Malaysia or overseas jurisdictions. We understand the specific formatting and procedural requirements that make your documents legally valid and accepted without issue.',
    steps: ['Initial Consultation', 'Document Preparation', 'Notarisation & Attestation'],
    faqs: [
      {
        question: 'What is the difference between a Notary Public and a Commissioner for Oaths?',
        answer: 'A Commissioner for Oaths is appointed under the Courts of Judicature Act 1964 and is empowered to administer oaths and statutory declarations for use within Malaysia. A Notary Public, on the other hand, is appointed under the Notaries Public Act 1959 and can authenticate documents for use internationally. Notarial acts carry greater weight for cross-border purposes. Our firm can provide both services depending on your document\'s intended usage.',
      },
      {
        question: 'How quickly can I get documents notarised?',
        answer: 'Most notarisation and attestation services can be completed within the same day or within 24 hours, provided the documents are in order and all required signatories are present. For urgent matters, we offer priority processing. We recommend calling ahead to schedule an appointment and to confirm what documents and identification you need to bring.',
      },
      {
        question: 'Do you notarise documents for use overseas?',
        answer: 'Yes, we regularly notarise documents for use overseas, including powers of attorney, corporate resolutions, certified true copies of passports and certificates, and various legal declarations. For documents destined for countries that are party to the Hague Convention, we can assist with the apostille process through the Ministry of Foreign Affairs. For non-Hague countries, we guide you through consular legalisation at the relevant embassy.',
      },
    ],
  },
  {
    id: 'banking-employment-law',
    title: 'Banking & Employment Law',
    shortTitle: 'Banking & Employment',
    seoHeading: 'Banking & Employment Lawyer Kuala Lumpur',
    icon: Briefcase,
    shortDescription: 'Expert advisory in banking facilities, loan documentation, employment contracts, and industrial disputes.',
    problemStatement: 'Banking transactions and employment relationships are governed by specialised regulations in Malaysia. Businesses securing loan facilities need lawyers who understand complex banking documentation, facility agreements, and security instruments. Employers face increasing compliance requirements under the Employment Act 1955 (as amended in 2022), the Industrial Relations Act 1967, and evolving workplace regulations. Non-compliance can lead to costly disputes, Industrial Court proceedings, and reputational damage.',
    solutionStatement: 'Our banking practice assists both lenders and borrowers in documenting and negotiating loan facilities, overdrafts, trade financing, and property financing arrangements. We review facility agreements, prepare security documentation including charges, assignments, and guarantees, and advise on regulatory compliance with Bank Negara Malaysia guidelines. Our employment law practice covers the full employee lifecycle — from drafting employment contracts, company handbooks, and workplace policies, to advising on terminations, retrenchment exercises, and representing clients in unfair dismissal proceedings before the Industrial Court. We help employers build compliant, fair workplaces while protecting their business interests.',
    steps: ['Initial Consultation', 'Advisory & Documentation', 'Implementation & Compliance'],
    faqs: [
      {
        question: 'What banking documentation services do you provide?',
        answer: 'We review and advise on a full range of banking documentation including facility agreements, letters of offer, security documents (debentures, charges over property, assignment of proceeds), personal and corporate guarantees, trade finance instruments (letters of credit, banker\'s guarantees), and subordination agreements. We act for both borrowers and financial institutions, ensuring the terms are clear, enforceable, and protective of your interests.',
      },
      {
        question: 'How do you handle unfair dismissal claims?',
        answer: 'Under Malaysian law, an employee who believes they were dismissed without just cause or excuse may file a complaint with the Director General of Industrial Relations within 60 days of the dismissal. If conciliation fails, the matter may be referred to the Industrial Court. We advise employers on best practices for managing dismissals lawfully, and we represent both employers and employees in Industrial Court proceedings, including preparing submissions, cross-examining witnesses, and making legal arguments.',
      },
      {
        question: 'What changes did the Employment Act amendments bring?',
        answer: 'The Employment (Amendment) Act 2022, which came into force on 1 January 2023, brought significant changes. Key amendments include the extension of the Employment Act\'s coverage to all employees regardless of salary, the introduction of flexible working arrangements, enhanced maternity leave from 60 to 98 days, new anti-discrimination and anti-harassment provisions, and restrictions on termination of pregnant employees. We advise businesses on compliance with these new requirements.',
      },
    ],
  },
];

/* ─── Testimonials ─── */

export interface Testimonial {
  id: number;
  name: string;
  matter: string;
  quote: string;
}

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: 'Amanda Tan',
    matter: 'Property Purchase',
    quote: 'Donny Wong & Co. made our first home purchase in Kuala Lumpur completely stress-free. They explained every step of the conveyancing process clearly, handled all the documentation efficiently, and ensured our transaction completed on time. We couldn\'t have asked for a better legal team.',
  },
  {
    id: 2,
    name: 'Marcus Chen',
    matter: 'Commercial Dispute',
    quote: 'When our company faced a significant contractual dispute, Sarah Lim and the litigation team at DW&Co. provided exceptional representation. Their strategic approach led to a favourable settlement that saved us both time and resources. Their expertise in the High Court was evident throughout.',
  },
  {
    id: 3,
    name: 'Priya Sundaram',
    matter: 'Trademark Registration',
    quote: 'Raj Kumar handled our trademark registration with impressive efficiency. He guided us through the MyIPO process, advised on classification strategy, and secured our brand protection in record time. We now feel confident about our intellectual property rights in Malaysia and beyond.',
  },
  {
    id: 4,
    name: 'David Loh',
    matter: 'Employment Advisory',
    quote: 'As a growing company, we needed expert guidance on employment law compliance following the 2022 amendments. The team at Donny Wong & Co. reviewed our entire employment framework, updated our contracts and policies, and ensured we were fully compliant. Outstanding service.',
  },
  {
    id: 5,
    name: 'Farah Abdullah',
    matter: 'Corporate Advisory',
    quote: 'The firm\'s corporate advisory team guided us through a complex joint venture structuring with a foreign partner. Their knowledge of the Companies Act and practical commercial sense made the entire process seamless. Donny himself oversaw the transaction, giving us confidence at every stage.',
  },
];

/* ─── Stats ─── */

export interface Stat {
  value: number;
  suffix: string;
  label: string;
}

export const stats: Stat[] = [
  { value: 2006, suffix: '', label: 'Year Established' },
  { value: 20, suffix: '+', label: 'Years Combined Experience' },
  { value: 500, suffix: '+', label: 'Cases Handled' },
  { value: 98, suffix: '%', label: 'Client Satisfaction' },
];

/* ─── Why choose us ─── */

export interface ValueProposition {
  icon: LucideIcon;
  title: string;
  description: string;
}

export const valuePropositions: ValueProposition[] = [
  {
    icon: Shield,
    title: 'Experienced Legal Team',
    description: 'Our lawyers bring decades of combined experience across conveyancing, corporate law, litigation, and IP. Every matter benefits from seasoned judgment and proven expertise in Malaysian law.',
  },
  {
    icon: MessageSquare,
    title: 'Transparent Communication',
    description: 'We believe in keeping clients informed at every stage. You\'ll receive regular updates, clear explanations of legal processes, and honest assessments of your matter\'s progress and prospects.',
  },
  {
    icon: Target,
    title: 'Strategic Legal Advice',
    description: 'We don\'t just follow procedures — we develop tailored strategies that align with your goals. Our advice considers the commercial, financial, and personal dimensions of every legal challenge.',
  },
  {
    icon: Clock,
    title: 'Efficient Case Handling',
    description: 'Timeliness matters in law. We set clear timelines, meet deadlines consistently, and work proactively to resolve your matters as efficiently as possible without compromising quality.',
  },
];

/* ─── Core Values ─── */

export interface CoreValue {
  icon: LucideIcon;
  title: string;
  description: string;
}

export const coreValues: CoreValue[] = [
  {
    icon: Shield,
    title: 'Integrity',
    description: 'We uphold the highest ethical standards in every interaction, ensuring honesty and trust form the bedrock of our client relationships.',
  },
  {
    icon: Award,
    title: 'Excellence',
    description: 'We pursue excellence in every brief, transaction, and courtroom appearance, striving for outcomes that exceed expectations.',
  },
  {
    icon: Heart,
    title: 'Client-First Approach',
    description: 'Your goals drive everything we do. We listen carefully, understand your unique circumstances, and tailor our services to your needs.',
  },
  {
    icon: Eye,
    title: 'Transparency',
    description: 'We provide clear fee structures, honest assessments, and regular updates so you are never left wondering about the status of your matter.',
  },
  {
    icon: Zap,
    title: 'Efficiency',
    description: 'We value your time and resources. Our streamlined processes ensure your legal matters are handled promptly without unnecessary delays.',
  },
  {
    icon: Lightbulb,
    title: 'Innovation',
    description: 'We embrace modern legal technology and innovative approaches to deliver smarter, faster, and more cost-effective legal solutions.',
  },
];

/* ─── Timeline Items ─── */

export interface TimelineItem {
  year: string;
  title: string;
  description: string;
}

export const timelineItems: TimelineItem[] = [
  {
    year: '2006',
    title: 'Founded in Kuala Lumpur',
    description: 'Donny Wong established the firm with a focus on providing accessible, high-quality conveyancing and property law services to individuals and businesses in Kuala Lumpur.',
  },
  {
    year: '2010',
    title: 'Expanded into Corporate & Commercial Law',
    description: 'Responding to growing client demand, the firm broadened its practice areas to include corporate advisory, company formations, and commercial transactions under the Companies Act.',
  },
  {
    year: '2015',
    title: 'Specialist IP & Trademark Division Launched',
    description: 'The firm opened a dedicated intellectual property and trademark practice, offering brand protection, IP registration with MyIPO, and enforcement services.',
  },
  {
    year: '2020',
    title: 'Recognised as a Leading Conveyancing Firm',
    description: 'Donny Wong & Co. earned recognition as one of Kuala Lumpur\'s leading conveyancing practices, known for reliability, efficiency, and client satisfaction in property transactions.',
  },
  {
    year: '2024',
    title: 'Serving 500+ Satisfied Clients',
    description: 'The firm achieved the milestone of serving over 500 clients across Malaysia, spanning property buyers, corporations, startups, and individuals seeking trusted legal counsel.',
  },
];

/* ─── Navigation Links ─── */

export interface NavLink {
  label: string;
  path: string;
}

export const navLinks: NavLink[] = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Services', path: '/services' },
  { label: 'Our Family', path: '/our-family' },
  { label: 'Contact', path: '/contact' },
];
