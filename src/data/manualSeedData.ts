import type { CountryManual } from '../types';

export const MANUAL_METADATA = {
  airlineName: 'US-BANGLA AIRLINES',
  manualTitle: 'INTERNATIONAL VISA & TRAVEL DOCUMENT VERIFICATION MANUAL',
  subtitle: 'For Check-in, Passenger Handling & Documentation Verification',
  department: 'Airport Services',
  preparedBy: 'Mijanur Rahman Chowdhury (Robin) & Anjan Nandi Akash',
  approvedBy: 'A.K.M Junaied',
  version: '1.0',
  effectiveDate: '13 June 2026',
  status: 'Internal Use Only',
};

export const APPROVAL_PAGE_DATA = {
  title: 'APPROVAL PAGE',
  documentInfo: {
    documentTitle: 'US-Bangla Airlines International Visa & Travel Document Verification Manual',
    department: 'Airport Services',
    version: '1.0',
    effectiveDate: '13 Jun 2026',
  },
  authorizationTitle: 'Approval & Authorization',
  authorizationParagraphs: [
    'This manual has been prepared to provide guidance to Airport Services personnel regarding visa and travel document verification requirements for international destinations operated by US-Bangla Airlines.',
    'All employees responsible for passenger acceptance, check-in procedures, and document verification are required to follow the guidelines contained in this manual.',
    'This document shall remain effective until revised, replaced, or withdrawn by the Airport Services Department.',
  ],
  controlledTitle: 'Controlled Document',
  controlledText:
    'Unauthorized reproduction, distribution, or modification of this document is prohibited without prior approval from US-Bangla Airlines.',
};

export const PURPOSE_OBJECTIVE_DATA = {
  title: 'PURPOSE & OBJECTIVE',
  purposeTitle: 'Purpose',
  purposeParagraphs: [
    'The purpose of this manual is to provide a standardized guideline for verifying visas, travel documents, residence permits, and supporting documents of passengers traveling on US-Bangla Airlines international flights.',
    'This manual is designed to assist Check-in Agents, Airport Services Executives, Supervisors, and Duty Managers in ensuring compliance with destination country immigration requirements and airline document verification procedures.',
  ],
  objectivesTitle: 'Objectives',
  objectivesIntro: 'The objectives of this manual are:',
  objectives: [
    'To establish a uniform document verification process across all international stations operated by US-Bangla Airlines.',
    'To ensure passengers possess valid travel documents before acceptance for travel.',
    'To minimize the risk of carrying inadmissible passengers (INAD).',
    'To reduce financial penalties, repatriation costs, and operational disruptions arising from document verification errors.',
    'To improve staff awareness of visa categories, entry requirements, and destination-specific regulations.',
    'To provide a quick reference guide for frontline airport staff during passenger acceptance and check-in procedures.',
    'To ensure compliance with immigration regulations and carrier obligations imposed by destination countries.',
    'To promote safe, efficient, and professional passenger handling practices throughout the US-Bangla Airlines network.',
  ],
  importantNoticeTitle: 'Important Notice',
  importantNoticeText:
    'Immigration regulations and visa requirements may change without prior notice. Staff must always verify the latest information through official government sources, airline notifications, TIMATIC, and company circulars before making a final passenger acceptance decision.',
  generalGuidelines: {
    title: 'GENERAL DOCUMENT VERIFICATION GUIDELINES',
    passportVerification: [
      'Verify passport validity.',
      'Check for damage or alteration.',
      'Verify passenger name.',
      'Verify date of birth.',
      'Verify passport number.',
      'Verify gender.',
    ],
    visaVerification: [
      'Verify visa validity.',
      'Verify visa type.',
      'Verify entry type.',
      'Verify last date of entry.',
      'Verify supporting documents if required.',
    ],
    travelVerification: [
      'Return ticket.',
      'Onward ticket.',
      'Transit requirements.',
      'Residence permit or ID card.',
    ],
    blankPageRequirement:
      'For international travel, the passenger’s passport must contain sufficient blank pages for visa endorsement and immigration stamps. In general, it is recommended to ensure that the passport has at least Two Blank Pages, although the exact requirement may vary depending on the destination country’s immigration regulations. Passengers may be denied boarding or entry if the passport does not have the required number of blank pages.',
    passportSpecimenImage: '/assets/manual/img_133.jpg',
  },
  disclaimer: [
    'This manual is intended for operational guidance only.',
    'Immigration regulations, visa policies, and entry requirements may change without prior notice.',
    'Airport Services personnel must always verify the latest requirements through official immigration sources, airline circulars, and TIMATIC before making a final passenger acceptance decision.',
    'US-Bangla Airlines reserves the right to amend, revise, or withdraw any part of this manual at any time.',
  ],
};

export const INITIAL_COUNTRIES: CountryManual[] = [
  {
    id: 'singapore',
    name: 'Singapore',
    region: 'Southeast Asia',
    capital: 'Singapore',
    bannerImage: '/assets/manual/img_142.jpg',
    locationSummary: [
      'Singapore is an island country and city-state in Southeast Asia.',
      'It is located at the southern tip of the Malay Peninsula.',
      'The capital city is Singapore.',
    ],
    majorCities: ['Singapore – Capital city and financial hub'],
    airports: [
      {
        name: 'Singapore Changi Airport',
        code: 'SIN',
        location: 'Singapore (Main international airport of Singapore)',
      },
    ],
    visaCategories: [
      {
        id: 'sg-short-term',
        title: '1. Short-Term Visas (Social & Business)',
        subtypes: [
          { label: 'Tourist Visa', detail: '(Single / Double / Multiple Entry).' },
          { label: 'Business Visa', detail: '(Single / Double / Multiple Entry).' },
          { label: 'Medical Visa', detail: '(Single / Double / Multiple Entry).' },
          {
            label: 'Transit Visa',
            detail:
              'Bangladeshi nationals transiting to a third country may be eligible for a 96-hour Visa Free Transit Facility (VFTF).',
          },
        ],
        checklistTitle: 'What do we need to check for these visas?',
        checklist: [
          'Passport validity must be minimum 6 months.',
          'Valid return ticket required. (For Transit Visa, a confirmed onward ticket to the final destination is required within the transit period.)',
          'Check Name, Passport Number, and Date of Birth on the visa copy.',
          'Check the last entry date on the visa copy.',
          'Check the passport to confirm whether the visa has been used previously (for Single or Double Entry Visas).',
          'Check ICA (Arrival Card).',
        ],
        notes: [],
        sampleImages: [
          {
            id: 'sg-evisa',
            caption: 'Singapore ICA e-Visa Specimen',
            url: '/assets/manual/img_144.jpg',
          },
        ],
      },
      {
        id: 'sg-student-pass',
        title: '2A. Long-Term Passes — Student Pass',
        subtypes: [],
        checklistTitle: 'What do we need to check for Student Pass?',
        checklist: [
          'Passenger can travel as long as his/her Passport is valid.',
          'Valid Student Pass Card required.',
          'Check passenger name on the Student Pass Card.',
          'Check ICA.',
        ],
        notes: [],
        sampleImages: [],
      },
      {
        id: 'sg-ep',
        title: '2B-1. Work Passes — Employment Pass (EP)',
        subtypes: [],
        checklistTitle: 'What do we need to check for Employment Pass?',
        checklist: [
          'Passport validity must be minimum 6 months.',
          'Check Name, Date of Birth, and Passport Number on the EP Pass copy.',
          'Check ICA (Arrival Card).',
          'Verify online whether the EP Pass has been approved.',
        ],
        notes: [],
        sampleImages: [
          {
            id: 'sg-ep-ipa',
            caption: 'MOM Employment Pass In-Principle Approval (IPA)',
            url: '/assets/manual/img_146.png',
          },
        ],
      },
      {
        id: 'sg-spass',
        title: '2B-2. Work Passes — S Pass',
        subtypes: [],
        checklistTitle: 'What do we need to check for S Pass?',
        checklist: [
          'Passport validity must be minimum 6 months.',
          'Check Name, Date of Birth, and Passport Number on the S Pass copy.',
          'Check ICA (Arrival Card).',
          'Verify online whether the S Pass has been approved.',
        ],
        notes: [],
        sampleImages: [],
      },
      {
        id: 'sg-wp-new',
        title: '2B-3. Work Passes — Work Permit (New Employment)',
        subtypes: [],
        checklistTitle: 'What do we need to check for Work Permit (New Employment)?',
        checklist: [
          'Passport validity must be minimum 6 months.',
          'Check Name, Passport Number, and Date of Birth on the visa (IPA) copy.',
          'Check the last entry date on the IPA copy.',
          'Verify the Security Bond (Must need MOM Copy): A. Name, B. Passport Number, C. Effective Date, D. Expiry Date.',
          'Check ICA (Arrival Card).',
        ],
        notes: [],
        sampleImages: [
          {
            id: 'sg-wp-ipa',
            caption: 'MOM Work Permit Approval (IPA) Letter',
            url: '/assets/manual/img_148.jpg',
          },
        ],
      },
      {
        id: 'sg-wp-returnee',
        title: '2B-4. Work Passes — Work Permit (Returnee)',
        subtypes: [],
        checklistTitle: 'What do we need to check for Work Permit (Returnee)?',
        checklist: [
          'Passenger can travel as long as his/her Passport is valid.',
          'Check Name on the Work Permit Card.',
          'Scan and verify the Work Permit through the SG Work Pass App.',
          'Check ICA (Arrival Card).',
        ],
        notes: [],
        sampleImages: [
          {
            id: 'sg-wp-card',
            caption: 'Singapore Work Permit & Visit Pass Card Specimen',
            url: '/assets/manual/img_149.jpg',
          },
        ],
      },
      {
        id: 'sg-pr',
        title: '2B-5. PR Card Holder',
        subtypes: [],
        checklistTitle: 'What do we need to check for PR Card Holder?',
        checklist: [
          'Passenger can travel as long as his/her Passport is valid.',
          'Check Name on the PR Card.',
          'Check ICA (Arrival Card).',
        ],
        notes: [],
        sampleImages: [],
      },
      {
        id: 'sg-ltvp',
        title: '2B-6. The Long-Term Visit Pass (LTVP)',
        description:
          'Is a long-term visa for foreigners who want to live in Singapore for a while. It lets you stay for up to 2 or 5 years.',
        subtypes: [
          {
            label: 'Purpose',
            detail: 'It is for family members of people already living or working in Singapore.',
          },
          {
            label: 'Who gets it',
            detail:
              "Usually spouses, parents, He/She has finished studying in Singapore but hasn't found a job yet or kids of Singapore residents and high-earning workers.",
          },
        ],
        checklistTitle: '',
        checklist: [],
        notes: [],
        sampleImages: [
          {
            id: 'sg-ltvp-letter',
            caption: 'ICA Long-Term Visit Pass (LTVP) Approval Letter',
            url: '/assets/manual/img_159.jpg',
          },
        ],
      },
      {
        id: 'sg-dependent',
        title: "2C. Dependent's Pass",
        subtypes: [],
        checklistTitle: "What do we need to check for Dependent's Pass?",
        checklist: [
          'Passenger can travel as long as his/her Passport is valid.',
          "Check Name on the Dependent's Pass Card.",
          'Check ICA (Arrival Card).',
        ],
        notes: [],
        sampleImages: [
          {
            id: 'sg-dep-card',
            caption: "Singapore Dependent's Pass Card Specimen",
            url: '/assets/manual/img_158.jpg',
          },
        ],
      },
    ],
    verificationLinks: [
      {
        label: 'Visa Check Link (Singpass / MOM)',
        url: 'https://portal.singpass.gov.sg/home/ui/register/instructions',
      },
      {
        label: 'SGAC Link (ICA SG Arrival Card)',
        url: 'https://www.ica.gov.sg/enter-transit-depart/entering-singapore/sg-arrival-card',
      },
    ],
    order: 1,
    updatedBy: 'Manual Seed (v1.0)',
    updatedByUid: 'system',
  },
  {
    id: 'thailand',
    name: 'Thailand',
    region: 'Southeast Asia',
    capital: 'Bangkok',
    bannerImage: '/assets/manual/img_161.jpg',
    locationSummary: [
      'Thailand is a country in Southeast Asia.',
      'It shares borders with Myanmar, Laos, Cambodia, and Malaysia.',
      'The capital city is Bangkok.',
    ],
    majorCities: ['Bangkok – Capital city', 'Chiang Mai', 'Phuket'],
    airports: [
      { name: 'Suvarnabhumi Airport', code: 'BKK', location: 'Bangkok' },
      { name: 'Don Mueang International Airport', code: 'DMK', location: 'Bangkok' },
      { name: 'Phuket International Airport', code: 'HKT', location: 'Phuket' },
    ],
    visaCategories: [
      {
        id: 'th-tourist',
        title: '1. Tourist Visa (TR)',
        subtypes: [
          {
            label: 'Single-Entry Tourist Visa',
            detail: 'Valid for 3 months, allowing a stay of up to 60 days.',
          },
          {
            label: 'Multiple-Entry Tourist Visa (METV)',
            detail: 'Valid for 6 months with multiple entries, up to 60 days per stay.',
          },
          {
            label: 'Re-Entry Permit (Single/Multiple)',
            detail: 'Stamped on the passport.',
          },
        ],
        checklistTitle: 'What do we need to check for this visa for the first entry?',
        checklist: [
          'Passport validity must be minimum 6 months.',
          'Valid return ticket.',
          'Digital Arrival Card (TDAC).',
          'Check passport number, date of birth, and name on the visa copy.',
          'Check last date of entry on visa copy.',
          'Check the passport to confirm whether the visa has been used before (for Single Entry Visa).',
          'The email ID and password used during the visa application process.',
          'Visa approval email copy issued by the Thai Embassy.',
        ],
        notes: [],
        sampleImages: [
          {
            id: 'th-evisa',
            caption: 'Thai E-Visa Approval Specimen',
            url: '/assets/manual/img_163.png',
          },
        ],
      },
      {
        id: 'th-non-imm',
        title: '2. Non-Immigrant Visas',
        subtypes: [
          {
            label: 'A. Business Visa (Category “B”)',
            detail: 'For entrepreneurs, investors, meetings, conferences, or employment.',
          },
          {
            label: 'B. Education Visa (Category “ED”)',
            detail: 'For students studying in Thailand.',
          },
          {
            label: 'C. Dependent / Family Visa (Category “O”)',
            detail: 'For spouses, family visits, or retirement stay.',
          },
          {
            label: 'D. Medical Treatment Visa (Category “MT” / Medical O)',
            detail: 'For medical treatment at Thai hospitals.',
          },
        ],
        checklistTitle: 'What do we need to check for this visa for the first entry?',
        checklist: [
          'Passport validity must be minimum 6 months.',
          'Digital Arrival Card.',
          'Check passport number, date of birth, and name on visa copy.',
          'Check last date of entry on visa copy.',
          'Check the passport to confirm whether the visa has been used before (for Single Entry Visa).',
          'The email ID and password used during the visa application process; Visa approval email copy issued by the Thai Embassy.',
        ],
        notes: [],
        sampleImages: [
          {
            id: 'th-reentry',
            caption: 'Non-Immigrant Re-Entry Permit Stamps',
            url: '/assets/manual/img_165.jpg',
          },
        ],
      },
      {
        id: 'th-diplomatic',
        title: '3. Diplomatic & Official Visas',
        description:
          'Bangladeshi official and diplomatic passport holders are granted visa-free entry for up to 30 days.',
        subtypes: [],
        checklistTitle: 'What do we need to check for this visa for the first entry?',
        checklist: [
          'Passport validity must be minimum 6 months.',
          'Digital Arrival Card.',
          'Government Order (GO) required for Official Passport holders (Optional).',
        ],
        notes: [],
        sampleImages: [],
      },
    ],
    verificationLinks: [
      { label: 'Thai E-Visa Check Link', url: 'https://www.thaievisa.go.th/signin' },
    ],
    order: 2,
    updatedBy: 'Manual Seed (v1.0)',
    updatedByUid: 'system',
  },
  {
    id: 'malaysia',
    name: 'Malaysia',
    region: 'Southeast Asia',
    capital: 'Kuala Lumpur',
    bannerImage: '/assets/manual/img_169.jpg',
    locationSummary: [
      'Malaysia is a country in Southeast Asia.',
      'It is split into two regions: Peninsular Malaysia and East Malaysia (on Borneo).',
      'It shares borders with Thailand, Indonesia, and Brunei.',
      'The capital city is Kuala Lumpur (administrative capital is Putrajaya).',
    ],
    majorCities: [
      'Kuala Lumpur – Capital & business hub',
      'George Town – Cultural heritage city',
      'Johor Bahru – Southern major city',
    ],
    airports: [
      {
        name: 'Kuala Lumpur International Airport',
        code: 'KUL',
        location: 'Kuala Lumpur (near Sepang)',
      },
      {
        name: 'Penang International Airport',
        code: 'PEN',
        location: 'George Town / Penang',
      },
      {
        name: 'Senai International Airport',
        code: 'JHB',
        location: 'Johor Bahru',
      },
    ],
    visaCategories: [
      {
        id: 'my-short-term',
        title: '1. Short-Term Visas (Stay up to 30 Days)',
        subtypes: [
          { label: 'A. Tourist Visa (eVISA)', detail: 'For tourism, vacations, or sightseeing.' },
          {
            label: 'B. Business Visit Visa',
            detail: 'For meetings, conferences, or business discussions.',
          },
          {
            label: 'C. Medical Visa',
            detail: 'For medical treatment in recognized Malaysian hospitals.',
          },
          {
            label: 'D. Family / Social Visit Visa',
            detail: 'For visiting family or relatives living in Malaysia.',
          },
          {
            label: 'E. Dependent / Join Family Visa',
            detail: 'For spouses and children of Malaysian Employment Pass or Student Pass holders.',
          },
        ],
        checklistTitle: 'What do we need to check for this visa?',
        checklist: [
          'Passport validity must be minimum 6 months.',
          'Valid return ticket.',
          'Name check on visa copy.',
          'Passport number/Date of birth check on visa copy.',
          'Check number of entries.',
          'Check last entry date on visa copy.',
          'Check the passport to confirm whether the visa has been used before (if Single Entry Visa).',
          'Check Arrival Card.',
        ],
        notes: [],
        sampleImages: [
          {
            id: 'my-entri',
            caption: 'Malaysia Immigration eNTRI / eVISA Note Specimen',
            url: '/assets/manual/img_171.png',
          },
        ],
      },
      {
        id: 'my-long-term',
        title: '2. Long-Term Visas (Requires VDR Pre-Approval)',
        subtypes: [
          {
            label: 'A. Student Visa (Student Pass)',
            detail: 'For students studying in Malaysian institutions.',
          },
          {
            label: 'B. Work / Employment Visa (Employment Pass)',
            detail: 'For professionals or skilled workers with job contracts.',
          },
          {
            label: 'C. Temporary Employment Pass',
            detail: 'For workers in construction, manufacturing, plantation, or service sectors.',
          },
        ],
        checklistTitle: 'What do we need to check for this visa?',
        checklist: [
          'Passport validity must be minimum 6 months.',
          'Name/Passport number/Date of birth check on visa copy.',
          'Check number of entries.',
          'Check last entry date on visa copy.',
          'Check the passport to confirm whether the visa has been used before (if Single Entry Visa).',
        ],
        notes: [
          {
            type: 'note',
            title: 'Note',
            text: 'During first travel, passengers usually enter with an Employment Visa or Student Visa. Later, the visa is normally issued as a sticker inside the passport.',
          },
        ],
        sampleImages: [],
      },
      {
        id: 'my-work-returnee',
        title: '3. Work Visa (Returnee) — Paper Visa & Sticker Visa',
        description: 'Usually issued in two forms: A. Paper Visa and B. Sticker Visa.',
        subtypes: [
          {
            label: 'A. Paper Visa (ePass)',
            detail: 'Electronic pass document printed with holder information and QR code.',
          },
          {
            label: 'B. Sticker Visa',
            detail: 'Visit Pass / Multiple Entry sticker affixed inside the passport.',
          },
        ],
        checklistTitle: 'What do we need to check for Paper Visa & Sticker Visa?',
        checklist: [
          'Passenger can travel as long as his/her Passport is valid.',
          'Name check on visa copy / sticker.',
          'Passport number check on visa copy / sticker.',
          'Check last entry date on visa copy / sticker.',
        ],
        notes: [],
        sampleImages: [
          {
            id: 'my-paper-epass',
            caption: 'Malaysia Electronic Pass (Paper Visa)',
            url: '/assets/manual/img_174.jpg',
          },
          {
            id: 'my-sticker',
            caption: 'Malaysia Immigration Sticker Visa Specimen',
            url: '/assets/manual/img_175.jpg',
          },
        ],
      },
      {
        id: 'my-mm2h',
        title: '4. Malaysia My Second Home (MM2H)',
        description:
          'Passengers may hold: A MyPR Card, a stamped visa in the passport, or a sticker visa in the passport.',
        subtypes: [],
        checklistTitle: 'What do we need to check for this visa?',
        checklist: [
          'Passenger can travel as long as his/her Passport is valid.',
          'Valid Visa / MyPR Card.',
          'Name check on sticker visa / MyPR card.',
          'Passport number check on sticker.',
          'Check last entry date on sticker.',
        ],
        notes: [
          {
            type: 'note',
            title: 'Important Notes',
            text: 'For stamped visas, it will be mentioned on the stamp that the passenger has Malaysian residency. For MyPR cards, verify that the passport name matches the MyPR card name.',
          },
        ],
        sampleImages: [
          {
            id: 'my-mypr',
            caption: 'Malaysia MyPR Residency Card Specimen',
            url: '/assets/manual/img_178.jpg',
          },
        ],
      },
    ],
    verificationLinks: [
      {
        label: 'Malaysia eVISA Check Link',
        url: 'https://malaysiavisa.imi.gov.my/evisa/check-evisa',
      },
    ],
    order: 3,
    updatedBy: 'Manual Seed (v1.0)',
    updatedByUid: 'system',
  },
  {
    id: 'china',
    name: 'China',
    region: 'East Asia',
    capital: 'Beijing',
    bannerImage: '/assets/manual/img_180.jpg',
    locationSummary: [
      'China is a country in East Asia.',
      "It is the world's second-most populous country.",
      'The capital city is Beijing.',
    ],
    majorCities: [
      'Beijing – Capital city',
      'Shanghai – Financial hub',
      'Guangzhou – Major trade center',
      'Shenzhen – Technology hub',
    ],
    airports: [
      { name: 'Beijing Capital International Airport', code: 'PEK', location: 'Beijing' },
      { name: 'Shanghai Pudong International Airport', code: 'PVG', location: 'Shanghai' },
      { name: 'Guangzhou Baiyun International Airport', code: 'CAN', location: 'Guangzhou' },
      { name: "Shenzhen Bao'an International Airport", code: 'SZX', location: 'Shenzhen' },
    ],
    visaCategories: [
      {
        id: 'cn-common',
        title: '1. Common Visa Categories',
        subtypes: [
          { label: 'A. L Visa (Tourism)', detail: 'For independent or group tourists.' },
          {
            label: 'B. M Visa (Commercial Trade)',
            detail: 'For business activities, trade fairs, and commercial visits.',
          },
          {
            label: 'C. F Visa (Exchange)',
            detail: 'For academic exchanges, cultural visits, and study tours.',
          },
          {
            label: 'D. Z Visa (Work)',
            detail: 'For foreign experts, employees, or commercial performers.',
          },
          {
            label: 'E. X1 / X2 Visa (Study)',
            detail: 'X1 Visa: Long-term study (more than 180 days). X2 Visa: Short-term study (up to 180 days).',
          },
          {
            label: 'F. Q1 / Q2 Visa (Family Reunion)',
            detail: 'For relatives of Chinese citizens or permanent residents.',
          },
          {
            label: 'G. G Visa (Transit)',
            detail: 'For passengers transiting through China to a third country.',
          },
          {
            label: 'H. S1 / S2 Visa (Private Visit)',
            detail: 'For family members of foreigners residing in China for work or study.',
          },
        ],
        checklistTitle: 'What do we need to check for these visas?',
        checklist: [
          'Passport must be valid for at least 6 months.',
          'Return ticket is required for: L Visa (Tourist), M Visa (Commercial Trade), F Visa (Exchange).',
          'Onward ticket is required for: G Visa (Transit).',
          "Check the visa entry type (Single / Double / Triple / Multiple Entry). Also verify the passenger's previous arrival and departure travel history.",
          'Check the passport number and passenger name on the visa.',
          'Check the last date of entry mentioned on the visa.',
        ],
        notes: [],
        sampleImages: [
          {
            id: 'cn-visa-sticker',
            caption: 'Chinese Visa Sticker Specimen',
            url: '/assets/manual/img_186.jpg',
          },
        ],
      },
      {
        id: 'cn-specialized',
        title: '2. Specialized Visa Categories & INAD Alert',
        subtypes: [
          {
            label: 'A. C Visa',
            detail: 'For crew members of international trains, aircraft, ships, and their accompanying family members.',
          },
          { label: 'B. D Visa', detail: 'For permanent residence in China.' },
          {
            label: 'C. R Visa',
            detail: 'For high-level talents and specialists needed by the Chinese Government.',
          },
          {
            label: 'D. J1 / J2 Visa',
            detail: 'J1 Visa: For resident foreign journalists stationed in China. J2 Visa: For foreign journalists on temporary assignments.',
          },
          {
            label: 'E. Medical Treatment Visa',
            detail: 'A dedicated "Green Channel" may be available for medical emergency travel to China.',
          },
        ],
        checklistTitle: 'What do we need to check for these visas?',
        checklist: [
          'Passport must be valid for at least 6 months.',
          "Check the visa entry type (Single / Double / Triple / Multiple Entry). Also verify the passenger's previous arrival and departure travel history.",
          'Check the passport number and passenger name on the visa.',
          'Check the last date of entry mentioned on the visa.',
        ],
        notes: [
          {
            type: 'alert',
            title: 'INAD Alert — Residence Permit Extension Sticker (Do Not Accept Alone)',
            text: "Recently, we faced an INAD case related to this type of visa. Please pay close attention to such cases. As you can see, the visa validity date, number of entries, and duration of each stay are not mentioned on this visa. This visa indicates that the passenger's residence permit was extended while already staying in China. It is not an entry visa and cannot be used to enter China from abroad. Therefore, the passenger cannot travel to China using this document alone. To enter China, the passenger must obtain a new entry visa.",
          },
        ],
        sampleImages: [
          {
            id: 'cn-res-permit',
            caption: 'Chinese Residence Permit Sticker',
            url: '/assets/manual/img_188.jpg',
          },
          {
            id: 'cn-inad-s2',
            caption: 'INAD Alert: Extended S2 Residence Permit (Not Valid for Entry from Abroad)',
            url: '/assets/manual/img_189.jpg',
          },
        ],
      },
    ],
    verificationLinks: [],
    order: 4,
    updatedBy: 'Manual Seed (v1.0)',
    updatedByUid: 'system',
  },
  {
    id: 'uae',
    name: 'United Arab Emirates (UAE)',
    region: 'Middle East',
    capital: 'Abu Dhabi',
    bannerImage: '/assets/manual/img_191.jpg',
    locationSummary: [
      'UAE is a country in the Middle East located on the Arabian Peninsula.',
      'It shares borders with Saudi Arabia and Oman.',
      'The country lies along the Persian Gulf.',
      'UAE is made up of 7 emirates (states).',
    ],
    majorCities: [
      'Abu Dhabi – Capital city and political center',
      'Dubai – Business, tourism, and financial hub',
      'Sharjah – Cultural and educational center',
      'Ajman, Ras Al Khaimah, Fujairah, Umm Al Quwain – Other important emirates',
    ],
    airports: [
      { name: 'Dubai International Airport', code: 'DXB', location: 'Dubai City' },
      { name: 'Abu Dhabi International Airport', code: 'AUH', location: 'Abu Dhabi (Capital of UAE)' },
      { name: 'Sharjah International Airport', code: 'SHJ', location: 'Sharjah Emirate (near Dubai)' },
    ],
    visaCategories: [
      {
        id: 'uae-tourist',
        title: '1. Tourist / Family Visit Visa',
        description: 'For vacations, leisure trips, or short family visits.',
        subtypes: [
          { label: '30-Day Tourist Visa', detail: 'Single or multiple entry' },
          { label: '60-Day Tourist Visa', detail: 'Single or multiple entry' },
          { label: '5-Year Multiple Entry Visa', detail: 'Multiple visits over 5 years' },
          { label: 'Family Visit Visa', detail: '14 to 90 days' },
        ],
        checklistTitle: 'What do we need to check for this visa?',
        checklist: [
          'Passport must be valid for at least 6 months.',
          'Return ticket is required.',
          'Check visa entry type (Single / Multiple).',
          'If it is a first entry visa, the first entry must be completed within 58 days.',
          "Check passenger name and father's name letter by letter exactly as per the passport.",
          'Check passport number.',
          'Check date of birth.',
        ],
        notes: [
          {
            type: 'note',
            title: 'Note',
            text: 'For a 5-year multiple-entry visa, if the passenger has traveled multiple times on this visa, a passport validity of 3 months is also acceptable.',
          },
        ],
        sampleImages: [
          {
            id: 'uae-visit-evisa',
            caption: 'UAE Tourist / Visit e-Visa Specimen',
            url: '/assets/manual/img_193.jpg',
          },
        ],
      },
      {
        id: 'uae-transit',
        title: '2. Transit Visas',
        description: 'For passengers transiting through Dubai to another country.',
        subtypes: [
          { label: '48-Hour Transit Visa', detail: 'Valid for short transit stay' },
          { label: '96-Hour Transit Visa', detail: 'Valid for up to 96 hours transit' },
        ],
        checklistTitle: 'What do we need to check for this visa?',
        checklist: [
          'Passport must be valid for at least 6 months.',
          'Check whether the passenger has a next departure flight ticket within the validity period mentioned on the visa.',
          'Check visa entry type (48/96 hours).',
          'Check passenger name letter by letter exactly as per the passport.',
          'Check passport number.',
          'Check date of birth.',
        ],
        notes: [],
        sampleImages: [],
      },
      {
        id: 'uae-residence',
        title: '3. Family Residence / Employment / Student / Partner / Investor & Business Visa',
        subtypes: [
          {
            label: 'First Entry Requirements',
            detail:
              'Passport valid >= 6 months, Return ticket NOT required, Check Single/Multiple entry, First entry within 58 days, verify full name & father name letter by letter, passport number, DOB.',
          },
          {
            label: 'Second or Multiple Entry Requirements',
            detail:
              'Passenger can travel as long as Passport is valid. Check name, DOB, and validity on Resident Card. Investor/Partner visa holders must return within 365 days; all other residence visa holders must return within 180 days.',
          },
        ],
        checklistTitle: 'What do we need to check (First Entry & Returnee)?',
        checklist: [
          'First Entry: Passport must be valid for at least 6 months; Return ticket is NOT required.',
          'First Entry: Check visa entry type (Single / Multiple); first entry must be completed within 58 days.',
          "First Entry: Check passenger name and father's name letter by letter exactly as per the passport, passport number, and date of birth.",
          'Second/Multiple Entry: Passenger can travel as long as his/her Passport is valid.',
          'Second/Multiple Entry: Check the name, date of birth, and validity of the Resident Card.',
          'Second/Multiple Entry: Check how long ago the passenger left Dubai. For Investor and Partner visa holders, they must return within 365 days. For all other residence visa holders, they must return within 180 days.',
        ],
        notes: [
          {
            type: 'warning',
            title: 'Supervisor Notification Rule',
            text: 'If the old passport has expired and the passenger has a new passport but has not yet entered Dubai using the new passport, and there is any mismatch in the name or date of birth between the passport and the Resident ID Card, the supervisor must be informed.',
          },
          {
            type: 'note',
            title: 'Exit Date Calculation (E-Gate / Resident Card Scan)',
            text: 'Resident card holder passengers usually scan/punch their Resident ID card at immigration when they enter the country. Therefore, their passport does not contain an exit stamp. If any such passenger arrives whose passport does not have an exit stamp for the exit date, we will calculate the exit date as one day before the flight date according to the ticket. Example: If the passenger’s flight was at 2:00 AM but they completed immigration before 12:00 AM, then the exit will be considered as completed one day earlier.',
          },
        ],
        sampleImages: [
          {
            id: 'uae-res-sticker',
            caption: 'UAE Residence Visa Sticker',
            url: '/assets/manual/img_196.jpg',
          },
          {
            id: 'uae-emp-entry',
            caption: 'UAE Employment Entry Permit',
            url: '/assets/manual/img_197.jpg',
          },
          {
            id: 'uae-emirates-id',
            caption: 'UAE Resident ID Card Specimen',
            url: '/assets/manual/img_198.jpg',
          },
        ],
      },
    ],
    verificationLinks: [
      {
        label: 'UAE Visa Checking Website Link (ICP)',
        url: 'https://smartservices.icp.gov.ae/echannels/web/client/default.html#/fileValidity',
      },
    ],
    order: 5,
    updatedBy: 'Manual Seed (v1.0)',
    updatedByUid: 'system',
  },
  {
    id: 'qatar',
    name: 'Qatar',
    region: 'Middle East',
    capital: 'Doha',
    bannerImage: '/assets/manual/img_200.jpg',
    locationSummary: [
      'Qatar is a country in the Middle East on the Arabian Peninsula.',
      'It shares its only land border with Saudi Arabia.',
      'The capital city is Doha.',
    ],
    majorCities: ['Doha – Capital city', 'Al Rayyan', 'Al Wakrah'],
    airports: [
      {
        name: 'Hamad International Airport',
        code: 'DOH',
        location: 'Doha (Main international airport of Qatar)',
      },
    ],
    visaCategories: [
      {
        id: 'qa-work-new',
        title: '1A. Work/Employment Visa (New Employment)',
        subtypes: [],
        checklistTitle: 'What do we need to check for this Work/Employment Visa (New)?',
        checklist: [
          'Passport validity must be minimum 6 months.',
          'Check Name, Passport Number, and Date of Birth on the visa copy.',
          'Check the last entry date on the visa copy.',
        ],
        notes: [],
        sampleImages: [
          {
            id: 'qa-work-entry',
            caption: 'Qatar Work / Entry Visa Specimen',
            url: '/assets/manual/img_203.jpg',
          },
        ],
      },
      {
        id: 'qa-work-returnee',
        title: '1B. Work/Employment Visa (Returnee / Old)',
        subtypes: [],
        checklistTitle: 'What do we need to check for this Work/Employment Visa (Old)?',
        checklist: [
          'Passenger can travel as long as his/her Passport is valid.',
          'Check the name on the Qatar ID Card.',
          'Check the validity of the Qatar ID Card.',
          'Passenger must re-enter Qatar within 180 days. If not, he/she will require a Re-Entry Permit.',
        ],
        notes: [],
        sampleImages: [
          {
            id: 'qa-id-card',
            caption: 'State of Qatar Residency Permit (QID) Card Specimen',
            url: '/assets/manual/img_204.jpg',
          },
        ],
      },
      {
        id: 'qa-family',
        title: '2. Family Residence Visa (3 Months / 1 Year / 2 Years)',
        subtypes: [],
        checklistTitle: 'What do we need to check for this Family Residence Visa?',
        checklist: [
          'Passport validity must be minimum 6 months.',
          'Return Ticket required (if visa validity is 3 months).',
          'Check Name, Passport Number, and Date of Birth on the visa copy.',
          'Check visa validity.',
        ],
        notes: [],
        sampleImages: [],
      },
      {
        id: 'qa-hayya',
        title: '3. Tourist Visa (Hayya Visa)',
        subtypes: [],
        checklistTitle: 'What do we need to check for this visa?',
        checklist: [
          'Passport validity must be minimum 6 months.',
          'Visa must be valid.',
          'Return Ticket required.',
          'Check Name, Passport Number, and Date of Birth on the visa copy.',
          'Check visa validity.',
          'Scan the QR code on the visa copy and verify that the visa is available online.',
        ],
        notes: [],
        sampleImages: [
          {
            id: 'qa-hayya-img',
            caption: 'Gateway to Qatar — Hayya Entry Visa Specimen',
            url: '/assets/manual/img_205.jpg',
          },
        ],
      },
    ],
    verificationLinks: [
      {
        label: 'Qatar MOI Visa Check Link',
        url: 'https://portal.moi.gov.qa/wps/portal/MOIInternet/services/inquiries/visaservices',
      },
    ],
    order: 6,
    updatedBy: 'Manual Seed (v1.0)',
    updatedByUid: 'system',
  },
  {
    id: 'oman',
    name: 'Oman',
    region: 'Middle East',
    capital: 'Muscat',
    bannerImage: '/assets/manual/img_207.jpg',
    locationSummary: [
      'Oman is a country in the Middle East on the southeastern coast of the Arabian Peninsula.',
      'It shares borders with United Arab Emirates, Saudi Arabia, and Yemen.',
      'The capital city is Muscat.',
    ],
    majorCities: ['Muscat – Capital city', 'Salalah', 'Sohar'],
    airports: [
      { name: 'Muscat International Airport', code: 'MCT', location: 'Muscat' },
      { name: 'Salalah Airport', code: 'SLL', location: 'Salalah' },
      { name: 'Sohar Airport', code: 'OHS', location: 'Sohar' },
    ],
    visaCategories: [
      {
        id: 'om-work-new',
        title: '1A. Work Visa (New Employment)',
        subtypes: [],
        checklistTitle: 'What do we need to check for this Work Visa (New)?',
        checklist: [
          'Passport validity must be minimum 6 months.',
          'Check Name, Passport Number, and Date of Birth on the visa copy.',
          'Check the last entry date on the visa copy.',
        ],
        notes: [],
        sampleImages: [
          {
            id: 'om-work-evisa',
            caption: 'Sultanate of Oman Work e-Visa Specimen',
            url: '/assets/manual/img_210.jpg',
          },
        ],
      },
      {
        id: 'om-work-returnee',
        title: '1B. Work Visa (Returnee / Old)',
        subtypes: [],
        checklistTitle: 'What do we need to check for this Work Visa (Old)?',
        checklist: [
          'Passenger can travel as long as his/her Passport is valid.',
          'Check the name on the Oman Resident Card (ID Card).',
          'Check the validity of the Oman Resident Card (ID Card).',
          'Passenger must re-enter Oman within 180 days. If not, he/she will require a Re-Entry Permit.',
        ],
        notes: [],
        sampleImages: [
          {
            id: 'om-resident-card',
            caption: 'Oman Resident Card (ID Card / Potaka) Specimen',
            url: '/assets/manual/img_211.jpg',
          },
        ],
      },
      {
        id: 'om-family',
        title: '2. Family Visa (Relatives Joining / Family Joining)',
        subtypes: [],
        checklistTitle: 'What do we need to check for this visa?',
        checklist: [
          'Passport validity must be minimum 6 months.',
          'Check Name/ Passport Number/ Date of Birth on the visa copy.',
          'Check visa validity.',
          'Check original marriage certificate for joining husband.',
        ],
        notes: [
          {
            type: 'note',
            title: 'Note',
            text: 'Officially, the ID card used by expatriates in Oman is called the Resident Card (Residence Card) issued by the Royal Oman Police, although many airline staff informally refer to it as the "Oman ID" or "Potaka".',
          },
        ],
        sampleImages: [],
      },
    ],
    verificationLinks: [
      {
        label: 'Oman ROP Visa Check Link',
        url: 'https://evisa.rop.gov.om/en/track-your-application',
      },
    ],
    order: 7,
    updatedBy: 'Manual Seed (v1.0)',
    updatedByUid: 'system',
  },
  {
    id: 'saudi-arabia',
    name: 'Saudi Arabia (KSA)',
    region: 'Middle East',
    capital: 'Riyadh',
    bannerImage: '/assets/manual/img_213.jpg',
    locationSummary: [
      'Saudi Arabia is the largest country in the Middle East.',
      'It occupies most of the Arabian Peninsula.',
      'The capital city is Riyadh.',
    ],
    majorCities: [
      'Riyadh – Capital city',
      'Jeddah – Commercial hub',
      'Medina – Holy city',
      'Mecca – Holy city',
    ],
    airports: [
      { name: 'King Khalid International Airport', code: 'RUH', location: 'Riyadh' },
      { name: 'King Abdulaziz International Airport', code: 'JED', location: 'Jeddah' },
      { name: 'Prince Mohammad bin Abdulaziz International Airport', code: 'MED', location: 'Medina' },
    ],
    visaCategories: [
      {
        id: 'ksa-religious',
        title: '1. Religious & Pilgrimage Visas (JED / RUH / MED / DMM)',
        subtypes: [
          {
            label: 'A. Umrah Visa',
            detail: 'A dedicated visa strictly for performing the Umrah pilgrimage.',
          },
          {
            label: 'B. Hajj Visa',
            detail: 'A seasonal and strictly regulated visa required exclusively for performing Hajj.',
          },
          {
            label: 'C. Transit Umrah Visa',
            detail:
              'A short-term visa that allows travelers to enter Saudi Arabia during transit and perform Umrah before continuing to their final destination.',
          },
        ],
        checklistTitle: 'What do we need to check for Umrah Visa / Transit Umrah Visa?',
        checklist: [
          'Passport validity must be minimum 6 months.',
          'Return Ticket required.',
          'Check Name, Passport Number, and Date of Birth on the visa copy.',
          'Check the last entry date on the visa copy.',
        ],
        notes: [
          {
            type: 'alert',
            title: 'Important Note — Hajj Visa Acceptance Policy',
            text: 'US-Bangla Airlines does not operate Hajj flights. Therefore, we currently do not accept Hajj passengers traveling with a Hajj Visa. However, passengers holding a Hajj Mission Visa (such as travel agency owners or personnel providing services to Hajj pilgrims) may be accepted subject to approval from the Counter Supervisor. For such passengers: 1. Verify the Hajj Mission Visa. 2. Check the government-issued last entry date mentioned on the visa or supporting documents. 3. Obtain confirmation from the Counter Supervisor before acceptance.',
          },
        ],
        sampleImages: [
          {
            id: 'ksa-umrah-visa',
            caption: 'KSA Umrah / Digital Embassy Visa Specimen',
            url: '/assets/manual/img_215.jpg',
          },
        ],
      },
      {
        id: 'ksa-tourism',
        title: '2. Tourism & Short-Term Visits',
        subtypes: [
          {
            label: 'A. Consulate Tourist Visa',
            detail: 'Standard tourist visa issued via consulate.',
          },
          {
            label: 'B. Conditional Tourist eVisa / Visa on Arrival',
            detail:
              'Bangladeshi citizens eligible if they hold a valid and previously used visa from the USA, UK, Schengen Area, or possess GCC Residency.',
          },
          {
            label: 'C. Stopover / Transit Visa',
            detail: 'Allows a stay of up to 96 hours for eligible transit passengers.',
          },
        ],
        checklistTitle: 'What do we need to check for Tourist / Conditional eVisa / Stopover Visa?',
        checklist: [
          'Consulate Tourist Visa: Passport validity minimum 6 months; Confirmed Return Ticket required; Check Name, Passport Number, DOB, and last entry date on visa copy.',
          'Conditional eVisa / VOA / Stopover: Passport validity minimum 6 months; Confirmed onward ticket required.',
          'Verify that the passenger meets the applicable eligibility conditions (valid used US/UK/Schengen visa or GCC Residency, where applicable).',
          'Check visa validity and travel conditions before acceptance.',
        ],
        notes: [],
        sampleImages: [],
      },
      {
        id: 'ksa-family',
        title: '3. Family Visit Visa (Single or Multiple Entry)',
        subtypes: [],
        checklistTitle: 'What do we need to check for Family Visit Visa?',
        checklist: [
          'Passport validity must be minimum 6 months.',
          'Check Name, Passport Number, and Date of Birth on the visa copy.',
          'Check the number of entries (Single / Multiple).',
          'If Single or Double Entry Visa, check the passport to confirm whether the visa has been used previously.',
        ],
        notes: [],
        sampleImages: [
          {
            id: 'ksa-family-visa',
            caption: 'KSA Family Visit Visa Specimen',
            url: '/assets/manual/img_217.jpg',
          },
        ],
      },
      {
        id: 'ksa-business',
        title: '4. Business Visit Visa',
        subtypes: [],
        checklistTitle: 'What do we need to check for Business Visit Visa?',
        checklist: [
          'Passport validity must be minimum 6 months.',
          'Check Name, Passport Number, and Date of Birth on the visa copy.',
          'Check the number of entries (Single / Multiple).',
          'If Single or Double Entry Visa, check the passport to confirm whether the visa has been used previously.',
        ],
        notes: [],
        sampleImages: [],
      },
      {
        id: 'ksa-work-new',
        title: '5A. Work & Residence Visas — Employment Visa (New)',
        subtypes: [],
        checklistTitle: 'What do we need to check for Employment Visa (New)?',
        checklist: [
          'Passport validity must be minimum 6 months.',
          'Check Name, Passport Number, and Date of Birth on the visa copy.',
          'Check the last entry date on the visa copy.',
        ],
        notes: [],
        sampleImages: [
          {
            id: 'ksa-emp-new',
            caption: 'KSA New Employment Visa Specimen',
            url: '/assets/manual/img_221.jpg',
          },
        ],
      },
      {
        id: 'ksa-work-old',
        title: '5B. Work & Residence Visas — Employment Visa (Old / Re-Entry)',
        subtypes: [],
        checklistTitle: 'What do we need to check for Employment Visa (Old)?',
        checklist: [
          'Passenger can travel as long as his/her Passport is valid.',
          'Valid Re-Entry Approval Letter required.',
          'Check Name and Passport Number on the Valid Re-Entry Approval Letter.',
          'Please check whether the verification seal from the Probashi Kallyan Desk has been affixed to the Valid Re-entry Approval Letter.',
          'Check the last entry date on the Valid Re-Entry Approval Letter.',
          'Calculate leave validity (Leave period) if required.',
        ],
        notes: [],
        sampleImages: [
          {
            id: 'ksa-reentry-letter',
            caption: 'KSA Electronic Exit Re-Entry Visa Approval Letter',
            url: '/assets/manual/img_222.jpg',
          },
        ],
      },
    ],
    verificationLinks: [
      {
        label: 'Check Visa Link (MOFA KSA)',
        url: 'https://visa.mofa.gov.sa/visaservices/searchvisa',
      },
      {
        label: 'App For Visa Check (Saudi Visa Check App)',
        url: 'https://play.google.com/store/apps/details?id=com.tsmblue.saudivisacheck&hl=en',
      },
    ],
    order: 8,
    updatedBy: 'Manual Seed (v1.0)',
    updatedByUid: 'system',
  },
  {
    id: 'india',
    name: 'India',
    region: 'South Asia',
    capital: 'New Delhi',
    bannerImage: '/assets/manual/img_224.jpg',
    locationSummary: [
      'India is a country in South Asia.',
      'It shares borders with Bangladesh, Pakistan, China, Nepal, Bhutan, and Myanmar.',
      'The capital city is New Delhi.',
    ],
    majorCities: [
      'New Delhi – Capital city',
      'Mumbai – Financial hub',
      'Kolkata – Cultural center',
      'Chennai – Major southern city',
    ],
    airports: [
      { name: 'Indira Gandhi International Airport', code: 'DEL', location: 'New Delhi' },
      { name: 'Chhatrapati Shivaji Maharaj International Airport', code: 'BOM', location: 'Mumbai' },
      { name: 'Netaji Subhas Chandra Bose International Airport', code: 'CCU', location: 'Kolkata' },
      { name: 'Chennai International Airport', code: 'MAA', location: 'Chennai' },
    ],
    visaCategories: [
      {
        id: 'in-tourist',
        title: '1. Tourist Visa',
        subtypes: [],
        checklistTitle: 'What do we need to check for this visa?',
        checklist: [
          'Passport must be valid for at least 6 months.',
          'Return ticket is required.',
          "Check the visa entry type (Single / Double / Triple / Multiple Entry). Also verify the passenger's previous arrival and departure travel history.",
          'Check the passport number and passenger name on the visa.',
          'Check the last date of entry mentioned on the visa.',
        ],
        notes: [],
        sampleImages: [
          {
            id: 'in-tourist-img',
            caption: 'Indian Tourist Visa Sticker Specimen',
            url: '/assets/manual/img_226.jpg',
          },
        ],
      },
      {
        id: 'in-medical',
        title: '2. Medical Visa (MED-1 & MED-2)',
        subtypes: [
          { label: 'A. MED-1 (Patient)', detail: 'Issued to the patient seeking medical treatment.' },
          {
            label: 'B. MED-2 (Medical Attendant)',
            detail: 'Issued to the attendant accompanying the MED-1 patient.',
          },
        ],
        checklistTitle: 'What do we need to check for MED-1 & MED-2?',
        checklist: [
          'MED-1 & MED-2: Passport must be valid for at least 3 months.',
          "Check the visa entry type (Single / Double / Triple / Multiple Entry). Also verify the passenger's previous arrival and departure travel history.",
          'Check the passport number and passenger name on the visa.',
          'MED-2 Specific: Check the reference passport number of the MED-1 visa on the visa paper. The passport number must exactly match the MED-1 holder’s passport number.',
          'MED-2 Specific: Need Medical Document of MED 1.',
          'Check the last date of entry mentioned on the visa.',
        ],
        notes: [
          {
            type: 'note',
            title: 'Note — MED-2 Traveling Alone',
            text: 'MED-2 holders normally cannot travel without the MED-1 holder. However, if proper supporting documents are available and the patient is already in India, the MED-2 passenger may travel without the MED-1 holder.',
          },
        ],
        sampleImages: [
          {
            id: 'in-med1-img',
            caption: 'Indian Medical Visa (MED-1) Specimen',
            url: '/assets/manual/img_227.jpg',
          },
          {
            id: 'in-med2-img',
            caption: 'Indian Medical Attendant Visa (MED-2) Specimen',
            url: '/assets/manual/img_228.jpg',
          },
        ],
      },
      {
        id: 'in-business-student',
        title: '3. Business Visa & 4. Student Visa',
        subtypes: [
          { label: 'Business Visa', detail: 'For business meetings, trade, and commercial purposes.' },
          { label: 'Student Visa', detail: 'For enrolled students in recognized Indian institutions.' },
        ],
        checklistTitle: 'What do we need to check for Business & Student Visa?',
        checklist: [
          'Passport must be valid for at least 3 months.',
          "Check the visa entry type (Single / Double / Triple / Multiple Entry). Also verify the passenger's previous arrival and departure travel history.",
          'Check the passport number and passenger name on the visa.',
          'Check the last date of entry mentioned on the visa.',
        ],
        notes: [],
        sampleImages: [],
      },
      {
        id: 'in-transit-entry',
        title: '5. Transit & Entry Categories for India',
        subtypes: [
          {
            label: 'A. Transit Visa',
            detail: 'Used for traveling through India via land, river, or air routes to a final destination.',
          },
          {
            label: 'B. Double Entry Transit Visa',
            detail: 'Issued for travelers transiting through India to visit neighboring third countries such as Nepal or Bhutan.',
          },
          {
            label: 'C. Entry (X) Visa',
            detail:
              'Reserved for: Individuals of Bangladeshi origin married to Indian citizens, their children, and dependents of Business, Student, or Employment Visa holders.',
          },
          {
            label: 'D. Double Entry Visa',
            detail:
              'Granted to individuals applying for a visa to a third country whose foreign mission is located in India but accredited to Bangladesh.',
          },
        ],
        checklistTitle: 'What do we need to check for these visas?',
        checklist: [
          'Passport must be valid for at least 3 months.',
          'Return ticket is required.',
          "Check the visa entry type (Single / Double / Triple / Multiple Entry). Also verify the passenger's previous arrival and departure travel history.",
          'Check the passport number and passenger name on the visa.',
          'Check the last date of entry mentioned on the visa.',
        ],
        notes: [],
        sampleImages: [],
      },
      {
        id: 'in-specialized',
        title: '6. Specialized Visa Categories',
        subtypes: [
          {
            label: 'A. Conference Visa',
            detail: 'For attending seminars, professional workshops, or academic conferences.',
          },
          {
            label: 'B. Journalist Visa',
            detail: 'For professional media personnel working in print, electronic, or digital media fields.',
          },
          {
            label: 'C. Research Visa',
            detail: 'For scholars conducting academic research in Indian archives, libraries, or universities.',
          },
          {
            label: 'D. Missionary Visa',
            detail: 'For individuals traveling to work with registered religious or philanthropic organizations.',
          },
        ],
        checklistTitle: 'What do we need to check for these visas?',
        checklist: [
          'Passport must be valid for at least 3 months.',
          'Return ticket is required.',
          "Check the visa entry type (Single / Double / Triple / Multiple Entry). Also verify the passenger's previous arrival and departure travel history.",
          'Check the passport number and passenger name on the visa.',
          'Check the last date of entry mentioned on the visa.',
        ],
        notes: [],
        sampleImages: [],
      },
      {
        id: 'in-frro',
        title: '7. Foreigners Regional Registration Office (FRRO)',
        description:
          'FRRO registration is a mandatory immigration requirement for foreign nationals visiting India on long-term visas (more than 180 days).',
        subtypes: [],
        checklistTitle: 'What do we need to check for this visa?',
        checklist: [
          'Passport must be valid for at least 3 months.',
          "Check the visa entry type (Single / Double / Triple / Multiple Entry). Also verify the passenger's previous arrival and departure travel history.",
          'Check the passport number and passenger name on the visa.',
          "If the FRRO visa is issued under MED-2, check the MED-1 passport number mentioned on the visa paper. The passport number must exactly match the MED-1 holder's passport number.",
          'Check the last date of entry mentioned on the visa.',
        ],
        notes: [],
        sampleImages: [
          {
            id: 'in-frro-doc',
            caption: 'Indian e-FRRO Stay Visa Certificate Specimen',
            url: '/assets/manual/img_233.jpg',
          },
        ],
      },
      {
        id: 'in-exceptions',
        title: '8. Important Exceptions & Alternative Options',
        subtypes: [
          {
            label: 'Visa-Free Entry',
            detail:
              'Citizens of Nepal, Bhutan, and the Maldives do not require a visa to enter India for stays of up to 90 days.',
          },
          {
            label: 'e-Visa Facility',
            detail:
              'Citizens of more than 160 countries who are not eligible for Visa-on-Arrival (VoA) may apply online through the official Indian e-Visa system before travel.',
          },
          {
            label: 'Diplomatic & Official Visa',
            detail:
              'Issued to government delegates and diplomatic passport holders. In many cases, reciprocal visa-free entry privileges may apply.',
          },
          {
            label: 'Visa-on-Arrival (VOA)',
            detail:
              'Available only for citizens of: a) Japan, b) South Korea. Designated Airports: Bengaluru/Chennai/Delhi/Hyderabad/Kolkata/Mumbai.',
          },
        ],
        checklistTitle: 'e-Visa Subsequent Entry Verification',
        checklist: [
          'For passengers holding an e-Visa from eligible countries, confirm whether it is their first entry or a subsequent entry.',
          'If it is not their first entry, check the passport for the first entry stamp and verify: a) Whether the visa permits Single, Double, or Multiple Entries. b) The Last Date of Entry.',
          'This verification is essential to ensure that the passenger is still eligible to travel, including how many entries remain available.',
        ],
        notes: [
          {
            type: 'warning',
            title: 'Designated Airports for Visa-on-Arrival',
            text: 'Bengaluru / Chennai / Delhi / Hyderabad / Kolkata / Mumbai.',
          },
        ],
        sampleImages: [
          {
            id: 'in-evisa-stamp',
            caption: 'Bureau of Immigration India e-Visa Arrival Stamp Specimen',
            url: '/assets/manual/img_234.jpg',
          },
        ],
      },
    ],
    verificationLinks: [
      {
        label: 'Indian Visa Status Enquiry Link',
        url: 'https://indianvisaonline.gov.in/evisa/StatusEnquiry',
      },
    ],
    order: 9,
    updatedBy: 'Manual Seed (v1.0)',
    updatedByUid: 'system',
  },
  {
    id: 'maldives',
    name: 'Maldives',
    region: 'South Asia',
    capital: 'Malé',
    bannerImage: '/assets/manual/img_236.jpg',
    locationSummary: [
      'Maldives is an island country in the Indian Ocean.',
      'It is located southwest of India and Sri Lanka.',
      'The capital city is Malé.',
    ],
    majorCities: ['Malé – Capital city', 'Addu City', 'Fuvahmulah'],
    airports: [
      { name: 'Velana International Airport', code: 'MLE', location: 'Malé' },
      { name: 'Gan International Airport', code: 'GAN', location: 'Addu City' },
    ],
    visaCategories: [
      {
        id: 'mv-tourist',
        title: '1. Tourist Visa',
        description:
          'Granted for up to 30 days free of charge for tourism purposes. Bangladeshi passport holders are eligible for Visa on Arrival.',
        subtypes: [],
        checklistTitle: 'What do we need to check for this visa for the first entry?',
        checklist: [
          'Passport validity must be minimum 6 months.',
          'Return ticket required / Confirm Hotel booking.',
          'Check IMUGA.',
        ],
        notes: [],
        sampleImages: [],
      },
      {
        id: 'mv-work-new',
        title: '2A. Work Visa — Work (New Employment)',
        subtypes: [],
        checklistTitle: 'What do we need to check for this visa for the first entry?',
        checklist: [
          'Passport validity must be minimum 6 months.',
          'Check IMUGA.',
          'Check passport number, date of birth, and last date of entry.',
          'Check online whether the visa is valid or not.',
        ],
        notes: [],
        sampleImages: [
          {
            id: 'mv-work-entry-pass',
            caption: 'Maldives Work Permit Entry Pass Specimen',
            url: '/assets/manual/img_240.jpg',
          },
        ],
      },
      {
        id: 'mv-work-returnee',
        title: '2B. Work Visa — Work (Returnee)',
        subtypes: [],
        checklistTitle: 'What do we need to check for this visa for the first entry?',
        checklist: [
          'Passenger can travel as long as his/her Passport is valid.',
          'Check IMUGA.',
          'Check E-visa copy (passport number and last date of entry).',
          'Check online whether the visa is valid or not.',
        ],
        notes: [
          {
            type: 'warning',
            title: 'Note — Old Passport E-Visa Restriction',
            text: 'For Maldives expatriates: If their E-Visa is in the old passport they will not get entry; in that case the E-Visa must be issued on the passenger’s current valid passport.',
          },
        ],
        sampleImages: [
          {
            id: 'mv-evisa',
            caption: 'Maldives Immigration e-Visa Specimen',
            url: '/assets/manual/img_241.jpg',
          },
        ],
      },
      {
        id: 'mv-dependent-student',
        title: '3. Dependent Visa / Student Visa',
        description: 'Children of parents working in the Maldives receive Dependent or Student Visas.',
        subtypes: [],
        checklistTitle: 'What do we need to check for this visa for the first entry?',
        checklist: [
          'Passport validity must be minimum 3 months.',
          'Check IMUGA.',
          'Check visa copy or Dependent ID card.',
          'Check passport number, date of birth, and validity on visa or dependent pass.',
          'Check last entry date on visa copy.',
        ],
        notes: [],
        sampleImages: [],
      },
    ],
    verificationLinks: [
      {
        label: 'XPAT Maldives Visa Check',
        url: 'https://xpat.egov.mv/',
      },
      {
        label: 'Maldives Immigration Visa Status',
        url: 'https://imuga.immigration.gov.mv/',
      },
    ],
    order: 10,
    updatedBy: 'Manual Seed (v1.0)',
    updatedByUid: 'system',
  },
];
