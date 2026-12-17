/**
 * Visa requirement content, rebuilt from the embassy / consulate checklists kept in
 * /public/pdf-content (PDF + Word). The original files stay downloadable from each popup.
 * Requirements change often — every popup tells visitors to confirm the final list with us.
 */

export type VisaSection = { title: string; items: string[] };

export type VisaCategory = {
  id: string;
  label: string;
  intro?: string;
  sections: VisaSection[];
};

export type VisaFile = { label: string; file: string };

export type VisaCountry = {
  slug: string;
  name: string;
  region: "Europe" | "Asia" | "Africa" | "Oceania" | "Americas";
  /** one-line card summary */
  blurb: string;
  /** typical processing time, shown on the card */
  processing?: string;
  facts: { label: string; value: string }[];
  /** shown above the category sections, for every category */
  common?: VisaSection[];
  categories: VisaCategory[];
  notes: string[];
  files: VisaFile[];
};

const pdf = (name: string) => `/pdf-content/${encodeURIComponent(name)}`;

export const VISA_DISCLAIMER =
  "This is a summary of the official checklist and is not exhaustive. Embassies can ask for extra documents and may change rules without notice, and submitting every document does not guarantee a visa. Our team confirms the current list for your case before you apply.";

export const VISA_COUNTRIES: VisaCountry[] = [
  /* ───────────────────────────── AUSTRALIA ───────────────────────────── */
  {
    slug: "australia",
    name: "Australia",
    region: "Oceania",
    blurb: "Tourist visa (Subclass 600)",
    facts: [
      { label: "Visa", value: "Tourist, Subclass 600" },
      { label: "Lodged with", value: "Australian High Commission, Islamabad" },
      { label: "Fee payment", value: "Bank draft in PKR to “Australian High Commission, Islamabad” — no cash, personal cheque or card" },
      { label: "Passport", value: "At least 6 months validity" },
    ],
    categories: [
      {
        id: "tourist",
        label: "Tourist (Subclass 600)",
        intro: "Sign and date the application only after every document below is attached, and put the completed checklist on top of your file.",
        sections: [
          {
            title: "Core documents",
            items: [
              "Completed and signed Form 1419",
              "Current passport for each person on the application, with at least 6 months left. Add expired passports showing past travel, or copies of their visa and stamp pages",
              "Visa Application Charge, paid by bank draft (current fees are on the Department of Home Affairs website). If it was paid at an office in Australia, attach the receipt copy",
              "Two recent passport-size photos per applicant (taken in the last 6 months)",
              "The start date and year of your residence at the address given on the form",
            ],
          },
          {
            title: "Work, study and funds",
            items: [
              "If employed: salary slips, certified copy of NTN registration certificate (FBR), and an employer letter or contract with your position, income, contract length, approved leave and that your job continues after you return",
              "If self-employed: company details (nature of business, registration licence, bank statements) and a certified copy of the NTN certificate",
              "If a student: proof of enrolment at your school, college or university",
              "Evidence of enough funds for your stay, for example bank statements",
            ],
          },
          {
            title: "Trip and ties to Pakistan",
            items: [
              "Accommodation details and a planned itinerary. Do not confirm bookings or buy tickets until the visa is decided",
              "Evidence of reasons to return home: land or assets, personal funds, employment or business registration, immediate family (NADRA Family Registration Certificate)",
              "If a relative or friend in Australia supports the trip: their full name and date of birth, a letter stating what they cover (airfare, accommodation, spending money) and proof of their finances (bank statements, pay slips, employment letter)",
              "If you are not a Pakistani national: proof of permission to remain in or return to your country of residence",
            ],
          },
          {
            title: "Special cases",
            items: [
              "Stay of more than 3 months: X-ray examination with a Department of Home Affairs panel doctor, plus two extra passport photos",
              "Parent visiting a child who is an Australian PR or citizen, and you have visited before: health insurance valid for 12 months",
              "Applicants 75 or older: medical insurance for the whole stay",
              "Under 18 and travelling without one or both parents: statutory declaration or Form 1229 consent from the non-travelling parent(s), birth certificate and certified copies of the parents’ ID cards or passports",
              "Optional: Form 956 if a migration agent will receive communication on your behalf",
            ],
          },
        ],
      },
    ],
    notes: [
      "Submit original documents or certified copies. Documents must be in English or come with a certified translation.",
      "Originals you want back should be placed in a separate envelope, with copies in the file.",
    ],
    files: [{ label: "Australia tourist checklist", file: pdf("Australia Tourist-checklist-Pakistan.pdf") }],
  },

  /* ───────────────────────────── CHINA ───────────────────────────── */
  {
    slug: "china",
    name: "China",
    region: "Asia",
    blurb: "Tourist, business and family visas",
    facts: [
      { label: "Consulate", value: "Chinese Consulate General, Karachi" },
      { label: "Police certificate", value: "Applicants aged 10+, covering birth to date, apostilled by MOFA Pakistan" },
      { label: "Passport", value: "At least 6 months validity and blank visa pages" },
      { label: "Interview", value: "Required in person for S1, S2, D, Q1, Q2, X1, X2 and Z visas" },
    ],
    categories: [
      {
        id: "tourist",
        label: "Tourist",
        sections: [
          {
            title: "Common documents",
            items: [
              "Passport valid for more than 6 months with at least one blank visa page",
              "Copy of the passport personal information page",
              "Copy of the front and back of your Pakistan CNIC (Pakistani citizens)",
              "Third-country nationals: copy of evidence of legal stay in Pakistan (visa, Pakistan Origin Card etc.)",
              "Former Chinese nationals applying for the first time after naturalisation elsewhere: original Chinese passport and a copy of its personal information page",
              "If your name changed: official name-change certificate apostilled by the Ministry of Foreign Affairs of Pakistan",
              "Valid police clearance certificate for ages 10 and above, covering “since birth till now”. Without a verifiable QR code it needs an MOFA apostille. Not required under 10",
            ],
          },
          {
            title: "Tourist-specific",
            items: [
              "Invitation letter for a tourist group, issued by the authorised tourism office in China (usually the local Culture and Tourism Bureau, requested by the local travel agency)",
            ],
          },
          {
            title: "Per-person application (group file)",
            items: [
              "VLN / TE barcode letter issued by the Chinese ministry, addressed to the Consulate General of China in Karachi",
              "Chinese company invitation addressed to the Consulate in Karachi, and the Chinese company’s trade licence",
              "Pakistani company covering letter — original, stamped and signed (colour copy not accepted)",
              "Letter listing the sponsor company and agency",
              "Police clearance certificate attested by the Ministry of Foreign Affairs (first-time travellers, within 5 years)",
              "Old passports from 2015 onwards, and 2 photographs on a white background",
            ],
          },
          {
            title: "Master file (sponsor company and agency)",
            items: [
              "VLN / TE barcode letter, Chinese company invitation and the Chinese company’s trade licence",
              "Original letter listing the sponsor company and agency",
              "Membership certificate of the Pakistani sponsor company and agency",
              "NTN certificate and 3 years of tax returns of the sponsor company and agency",
              "Account maintenance certificate and original 6-month bank statement (stamped and signed) of the sponsor company and agency",
            ],
          },
        ],
      },
      {
        id: "business",
        label: "Business",
        sections: [
          {
            title: "Basic documents",
            items: [
              "Original passport valid 6+ months with blank pages, plus a copy of the data page (and photo page if separate)",
              "Any old or cancelled original passports from 1 January 2016 onwards",
              "Two recent colour passport photos, bare-headed, full face, white background",
              "Copy of CNIC, front and back",
              "Proof of legal stay or residence if you apply outside your country of citizenship",
              "Previous Chinese passport or visa copies (first-time applicants: previous Chinese passport and data page copy; repeat applicants with a new passport: previous data/photo page and the old Chinese visa page)",
              "Official name-change certificate, apostilled by MOFA Pakistan (if applicable)",
              "Police clearance certificate for ages 10+, covering since birth, apostilled by MOFA Pakistan",
            ],
          },
          {
            title: "Supporting documents",
            items: [
              "Verification Letter of Invitation (VLN) or an Invitation Letter (TE) from a relevant entity or individual in China",
              "Supporting or cover letter from your organisation or employer",
            ],
          },
          {
            title: "Exemptions and repeat visitors",
            items: [
              "Government employees are exempt from the VLN (not the ordinary invitation letter): NOC to travel abroad from the employer, apostilled by MOFA Pakistan",
              "Frequent visitors (more than 3 visits to China since 1 January 2016): copies of passport pages with Chinese entry/exit stamps",
              "Not a first visit: copies of old visas and entry-exit stamps, a guarantee letter (not needed with more than 3 trips) and an ordinary invitation letter from a genuine inviting company in China",
              "Personal account maintenance certificate and last 6 months bank statement, apostilled by MOFA Pakistan, with a sufficient closing balance (minimum US$100 per day equivalent)",
              "First-time visitors may be asked for additional documents at the interview",
            ],
          },
        ],
      },
      {
        id: "s2",
        label: "Family visit (S2)",
        sections: [
          {
            title: "Basic documents",
            items: [
              "Original passport valid 6+ months with blank pages, plus a copy of the data page and photo page",
              "All old or cancelled original passports from 1 January 2016",
              "Online China visa application form, printed and signed (with the confirmation page)",
              "Two recent colour passport-size photos, white background, bare-headed, full face, 48 mm × 33 mm",
              "Copy of CNIC, front and back",
              "Applying outside Pakistan: original and photocopy of your valid visa or residence permit",
              "Former Chinese nationals: old Chinese passport data page. Previous Chinese visa on an old passport: copies of that data page and visa pages",
              "Name changed: official name-change certificate, apostilled by MOFA Pakistan",
              "Police clearance certificate for ages 10+, since birth to date, apostilled by MOFA Pakistan (not needed under 10)",
            ],
          },
          {
            title: "Supporting documents",
            items: [
              "Invitation letter from the inviting person (a foreigner living or working in China) with your full details, visit details (purpose, duration, dates, places, relationship, financial source) and the inviter’s name, phone, address and signature",
              "Copy of the inviter’s passport bio page and valid Chinese residence permit (at least 6 months validity)",
              "Proof of relationship: marriage certificate, birth certificate or notarised kinship certificate, apostilled by MOFA Pakistan if issued in Pakistan, and issued within the last 6 months",
              "Minors travelling with one parent or visiting a family member: No Objection Certificate from the non-inviting parent",
            ],
          },
        ],
      },
      {
        id: "s1",
        label: "Long-term family (S1)",
        sections: [
          {
            title: "Basic documents",
            items: [
              "Same basic documents as the S2 family visit: passport, old passports since 2016, signed online application form, two 48 × 33 mm photos, CNIC, legal-stay proof if applying outside Pakistan, name-change certificate and apostilled police clearance (ages 10+)",
            ],
          },
          {
            title: "Supporting documents",
            items: [
              "Invitation letter from an individual legally living, working or studying in China (residence permit must have more than 6 months validity), with your details, visit details and the inviter’s details and signature",
              "Copies of the inviter’s passport bio page and Chinese residence permit, both valid at least 6 months",
              "Proof of relationship (marriage certificate, birth certificate or notarised kinship certificate; apostilled if issued in Pakistan; valid within 6 months)",
              "Minors travelling with one parent: No Objection Certificate from the non-inviting parent",
              "No-objection letter from the inviter’s employer or university confirming employment or enrolment and no objection to the family reunion",
            ],
          },
          {
            title: "Good to know",
            items: [
              "Immediate family: spouse, parents, children under 18 and parents-in-law",
              "S1 visa holders must apply for a Residence Permit within 30 days of entering China, at the Exit-Entry Administration Office of the local Public Security Bureau",
            ],
          },
        ],
      },
    ],
    notes: [
      "Visa processing time is counted from the date your documents are complete.",
      "The consular officer can ask for more documents, an interview, or sign-off after your visit, and decides visa validity, stay and number of entries.",
      "The family visit (S2) list also covers brothers, sisters, grandparents, grandchildren and children’s spouses as “family members”; the inviter must be living in China at the time.",
    ],
    files: [
      { label: "Tourist documents list (PDF)", file: pdf("China Documents List for tourist.pdf") },
      { label: "Tourist documents list (Word)", file: pdf("China Documents List for tourist.docx") },
      { label: "Business visa checklist", file: pdf("China Business Visa Check list.pdf") },
      { label: "S2 family visit checklist", file: pdf("China Visa.pdf") },
      { label: "S1 long-term family checklist", file: pdf("China Visa S1.pdf") },
    ],
  },

  /* ───────────────────────────── CYPRUS ───────────────────────────── */
  {
    slug: "cyprus",
    name: "Cyprus",
    region: "Europe",
    blurb: "Tourist visa via VFS",
    processing: "~7 working days",
    facts: [
      { label: "Where to apply", value: "VFS visa application centre" },
      { label: "Apply at least", value: "10 working days before travel" },
      { label: "Typical processing", value: "7 working days once documents are complete" },
      { label: "Visa fee", value: "Non-refundable in all cases" },
    ],
    categories: [
      {
        id: "tourist",
        label: "Tourist",
        intro: "Incomplete applications are not accepted. Tickets and hotel bookings alone do not guarantee a visa.",
        sections: [
          {
            title: "Core documents",
            items: [
              "Visa application form, fully completed in English and signed. For minors, both parents must sign",
              "Two recent passport photos taken within the last 3 months (3.5 × 4.5 cm, white or plain light background, frontal)",
              "Copy of valid passport, valid at least 3 months beyond your planned stay. New passport holders also need the old passport",
              "Foreign passport holders: residence permit valid for more than 6 months after your return date",
              "Round-trip ticket reservation",
            ],
          },
          {
            title: "Employment or study",
            items: [
              "Employed: employment letter in English and/or contract showing monthly salary, plus employer’s business licence or registration certificate",
              "Self-employed: business licence or registration certificate, plus the company’s original stamped bank statement for the last 3 months with current balance",
              "University students: proof of enrolment",
              "Business travel: invitation letter from the host company in Cyprus",
              "Domestic staff travelling with or without their employer: valid residency permit (at least 90 days from visa issue), valid work permit, travel insurance and, if travelling alone, an employer authorisation letter signed before an authorised attorney",
            ],
          },
          {
            title: "Accommodation",
            items: [
              "Hotel reservation for the entire stay, or",
              "“Assumption of Responsibility for Hosting”, stamped by the Cyprus municipality or mayor, with the host’s passport copy and visa or residency (form available on the Cyprus Ministry of Foreign Affairs website). An original stamped bank statement from you for the last 3 months is still required",
            ],
          },
          {
            title: "Financial means",
            items: [
              "Original stamped bank account statement for the last 3 months with present balance",
              "Sponsorship (if the sponsor is your parent and you are 25 or under, your spouse, or your child and you are over 65): sponsorship letter in English, the sponsor’s original stamped 3-month bank statement and your own statement (where available)",
              "Employer sponsorship for business trips: sponsorship letter in English, the employer’s original stamped 3-month bank statement and your own 3-month statement",
            ],
          },
          {
            title: "Students and minors",
            items: [
              "Studying in Cyprus: acceptance letter from the university and a copy of the Blue Slip from the Cyprus Migration Department, if available",
              "Minor travelling alone: consent letter from both parents, legalised. Divorced parents: custody decree. A deceased parent: death certificate",
              "Minor travelling with one parent: consent letter from the other parent, legalised (same rules for custody or death)",
              "Minor travelling with parents who do not need a Cyprus visa (valid Cyprus visa, double or multiple Schengen visa, or an EU citizen parent): ticket and hotel reservations of all travellers and a consent letter from the parent(s) who do not need a visa, signed before a VFS officer",
            ],
          },
          {
            title: "Who does not need a Cyprus visa",
            items: [
              "Holders of a valid double or multiple-entry Schengen visa (even if not yet used)",
              "Residence permit holders of any EU member state",
              "Visa fee waived (service fee still applies): spouses of EU citizens and children of Cyprus or EU citizens under 21",
            ],
          },
        ],
      },
    ],
    notes: [
      "The embassy may ask for additional documents or an interview. The checklist is not exhaustive.",
      "Documents attested by a foreign ministry follow the rules of your country of residence; we guide you on the exact attestation.",
    ],
    files: [{ label: "Cyprus tourist visa checklist", file: pdf("CYPRUS – CHECKLIST FOR TOURIST VISA.pdf") }],
  },

  /* ───────────────────────────── IRELAND ───────────────────────────── */
  {
    slug: "ireland",
    name: "Ireland",
    region: "Europe",
    blurb: "Visit / tourist visa via VFS",
    facts: [
      { label: "Where to apply", value: "VFS Ireland Visa Application Centre" },
      { label: "Passport", value: "Valid 6 months after you leave Ireland, with 2 empty pages" },
      { label: "Photos", value: "Two, 35 × 45 mm, colour, white background, under 6 months old" },
      { label: "Bank statement", value: "6 months, with immediate access to funds (no fixed-term accounts)" },
    ],
    categories: [
      {
        id: "tourist",
        label: "Tourist",
        intro: "Arrange documents in this order and place the completed checklist on top. All documents must be originals — keep copies for yourself.",
        sections: [
          {
            title: "Passport, form and photos",
            items: [
              "Original passport valid at least 6 months after your planned departure from Ireland, with at least two empty pages. Copies of every stamped or visa page",
              "All previous passports, with copies of stamped and visa pages",
              "Details (preferably the original letter) of any visa refusal for any country — concealing a refusal leads to refusal",
              "Not a citizen of the country you apply from: proof of permission to stay there (3+ months beyond your return date)",
              "Fully completed, signed online application form. Minors need the signature of their guardian(s)",
              "Two recent colour photographs (35 × 45 mm, white background) with your full name on the back",
            ],
          },
          {
            title: "Letters",
            items: [
              "Signed letter of application: reason for visit, family members in Ireland or the EU, length of stay, who pays for the trip, a business contact in Ireland, reasons to return home, and that you will follow your visa conditions, not become a burden on the State and leave on time",
              "Evidence of obligations to return: employer letter with employment duration, leave dates and return date; student letter from your college (course, years completed and left); or pension evidence if retired",
            ],
          },
          {
            title: "Work, business and family papers",
            items: [
              "Company documents (business owners): signature circulars, chamber of commerce registration, tax registration certificate valid for the current year, and a copy of the notice of the company’s formation",
              "Farmers: certificate from the Chamber of Agriculture and proof of land or produce",
              "Your three most recent original payslips authenticated by your employer",
              "Detailed Family Registration Certificate (NADRA)",
            ],
          },
          {
            title: "Money",
            items: [
              "Detailed bank statement of yourself or your sponsor for the 6 months before applying, showing enough funds. Fixed-term savings and unexplained deposits shortly before the statement date are not accepted",
              "Visa fee and service fee",
            ],
          },
          {
            title: "Travel arrangements",
            items: [
              "Confirmed hotel reservation for the entire stay, with dates matching your flight reservation. If you also visit the UK, details of entry to the UK and the whole trip",
              "Flight reservation for outbound and return",
              "Valid travel health insurance covering repatriation for medical reasons, emergency medical and hospital care and death, valid for the whole territory and whole stay",
            ],
          },
          {
            title: "Child under 18",
            items: [
              "Travelling alone: birth certificate",
              "Travelling alone or with someone other than a parent or guardian: written consent from both parents or guardians with copies of their passports or ID cards showing signatures",
              "Travelling with one parent: consent from the other parent with a copy of their passport or ID. Sole custody: the Court Order",
            ],
          },
        ],
      },
      {
        id: "family",
        label: "Visiting family / friends",
        intro: "Everything in the Tourist list applies, with these additions instead of the hotel booking.",
        sections: [
          {
            title: "From your host in Ireland",
            items: [
              "Letter of invitation confirming that accommodation is provided for the whole visit",
              "Recent utility bill in the host’s name for the address where you will stay (if any)",
              "Host’s passport copy; if an Irish citizen, other proof of citizenship. If not, proof of permission to remain, copy of their GNIB card and passport showing immigration stamps",
            ],
          },
          {
            title: "Relationship and undertakings",
            items: [
              "Written undertaking from you and your host that you will follow your visa conditions, not become a burden on the State and will leave when your visa expires",
              "How you are related to or known by your host, with proof (birth or marriage certificates)",
            ],
          },
          {
            title: "Funds",
            items: [
              "How you will pay for the trip and cope with unforeseen events such as illness: a detailed 6-month bank statement showing enough funds. If your host supports you, their 6-month statement showing enough funds for your stay",
            ],
          },
        ],
      },
    ],
    notes: [
      "Documents not in English need a full translation that carries the translator’s confirmation of accuracy, the date, their full name and signature, and contact details.",
      "To get originals back, list them with the application, place them in a separate folder and also submit photocopies.",
      "The list is not exhaustive and a Visa Officer can ask for more documents.",
    ],
    files: [
      { label: "Tourist visa checklist", file: pdf("UK Tourist-or-Visit-Visa-Checklist.pdf") },
      { label: "Visit / tourist checklist (with family-visit list)", file: pdf("Canada checklist-tourist-visa.pdf") },
    ],
  },

  /* ───────────────────────────── ITALY ───────────────────────────── */
  {
    slug: "italy",
    name: "Italy",
    region: "Europe",
    blurb: "Tourist (Schengen) visa — Karachi consulate",
    facts: [
      { label: "Consulate", value: "Consulate of Italy, Karachi" },
      { label: "Eligibility", value: "Residents of Sindh and Balochistan only" },
      { label: "Passports", value: "Photocopies of the last three passports" },
    ],
    categories: [
      {
        id: "tourist",
        label: "Tourist",
        sections: [
          {
            title: "Application",
            items: [
              "Application form fully completed and signed with place and date. Colour photo affixed where indicated, plus two additional photos. For minors, both parents or the legal guardian sign",
              "Photocopy of CNIC",
              "Motivational letter to the Visa Officer explaining the purpose of your visit",
              "Photocopies of your last three passports (first two pages and all visas and stamps)",
            ],
          },
          {
            title: "Travel",
            items: [
              "Travellers accident and hospitalisation (sickness) policy",
              "Airline ticket with a confirmed return date",
              "Confirmed hotel reservation, or a letter of invitation from an Italian resident",
            ],
          },
          {
            title: "Work and finances",
            items: [
              "Recommendation letter from your company on letterhead",
              "Proof of work in Pakistan: salary evidence if employed; proprietorship or partnership deed if you own or partner in a company; chamber of commerce or other government association registration; NTN and income tax documents",
              "Personal or company bank statement for the last 6 months with a bank maintenance certificate (up to date)",
              "Family Registration Certificate (FRC) and Marriage Registration Certificate (MRC)",
            ],
          },
          {
            title: "Minors",
            items: [
              "Both parents sign the application",
              "Under 12 travelling alone or with one parent: authorisation from the other parent (death certificate if deceased)",
              "Divorced parents: divorce certificate, court custody document and an affidavit authorisation from the other parent",
            ],
          },
        ],
      },
    ],
    notes: [],
    files: [{ label: "Italy tourist visa documents", file: pdf("Italy Tourist_Visa_Docs.pdf") }],
  },

  /* ───────────────────────────── JAPAN ───────────────────────────── */
  {
    slug: "japan",
    name: "Japan",
    region: "Asia",
    blurb: "Tourism visa, single entry",
    facts: [
      { label: "Visa", value: "Tourism, single entry" },
      { label: "Photo", value: "1 colour photo, 4.5 × 3.5 cm, taken within 6 months" },
      { label: "Bookings", value: "Itinerary and accommodation details needed — bookings are not necessary" },
    ],
    categories: [
      {
        id: "tourist",
        label: "Tourism",
        sections: [
          {
            title: "Basic documents",
            items: [
              "Passport, signed by the holder",
              "Typed visa application form with the applicant’s signature (a parent may sign for underage or disabled applicants)",
              "One colour photograph (4.5 × 3.5 cm, taken within 6 months)",
              "One colour copy of the passport bio page, and a colour copy of any used Japan visa",
              "Birth certificate and, if married, marriage certificate, issued within the last year (not needed if the passport carries a used Japan visa)",
            ],
          },
          {
            title: "Itinerary",
            items: [
              "Dates of entry to and departure from Japan, with flight information if possible",
              "Accommodation details: hotel name, address and phone number",
            ],
          },
          {
            title: "If you pay for the trip",
            items: [
              "Bank certificate showing the average daily balance for the last six months",
              "Tax payment certificate (business owners also need proof of actual tax payment)",
              "Employment certificate stating period of employment, salary and position",
              "Business owners: business registration documents and permit. Students: school ID or enrolment certificate. If you cannot provide bank and tax documents (other than retirees, full-time homemakers or unemployed), a letter explaining why",
            ],
          },
          {
            title: "If a guarantor pays",
            items: [
              "Guarantee letter",
              "Proof of relationship between you and the guarantor (e.g. birth certificate or photos)",
              "The guarantor’s bank certificate, tax payment certificate and employment certificate",
            ],
          },
          {
            title: "If applying through a representative",
            items: [
              "Authorisation letter listing all travellers — signed by the head of the family, the head of the company (incentive groups) or the head of the tour company (tour packages)",
              "Company ID card of the designated representative",
            ],
          },
        ],
      },
    ],
    notes: [
      "Supporting documents other than the passport are not returned after assessment.",
      "The embassy can ask for additional documents. Names of local certificates vary by country of application — we confirm the exact list for Pakistan before you submit.",
    ],
    files: [{ label: "Japan tourism visa checklist", file: pdf("Japan Tourism-Visa-Checklist.pdf") }],
  },

  /* ───────────────────────────── MOROCCO ───────────────────────────── */
  {
    slug: "morocco",
    name: "Morocco",
    region: "Africa",
    blurb: "Visa via the Moroccan consulate, Karachi",
    processing: "Submit 3 weeks ahead",
    facts: [
      { label: "Submit at least", value: "3 weeks before travel, in 3 sets" },
      { label: "Format", value: "A4 paper, no staples; form typed in CAPITAL LETTERS" },
      { label: "Photos", value: "3 photos, 4.5 × 3.5 cm, bright blue or dark blue background" },
      { label: "Visa fee", value: "Confirm with the consulate before submission" },
    ],
    categories: [
      {
        id: "visa",
        label: "Visa",
        intro: "Arrange documents in exactly this order.",
        sections: [
          {
            title: "Documents, in order",
            items: [
              "Valid biometric passport with at least 6 months validity (attach previous passports)",
              "Covering letter on letterhead addressed to the Embassy of the Kingdom of Morocco, Islamabad. Business visa: attach your business profile",
              "NTN certificate copy and the latest paid tax documents",
              "Job certificate with salary details (salaried applicants)",
              "Colour photocopy of the first two passport pages and every page with visas of other countries (especially Europe, UK and US), on a full uncut A4 sheet",
              "Colour copy of the CNIC on a full A4 sheet",
              "Three photographs, 4.5 × 3.5 cm, bright or dark blue background",
              "Personal bank statement for the last 6 months",
              "Return air ticket reservation",
              "Hotel reservation or voucher",
              "Vaccination certificate (NADRA), birth certificate copy, FRC copy (not older than 3 months) and travel insurance",
            ],
          },
          {
            title: "Special cases",
            items: [
              "Business visa: the invitation letter must be attested by the Ministry of Foreign Affairs, Morocco and by a Moroccan notary public",
              "Invited by a Moroccan citizen: attested invitation letter (Ministry of Foreign Affairs and notary), with copies of their passport and national ID",
              "Single women and students: permission letter from parents with their CNIC copies",
            ],
          },
          {
            title: "Before you submit (Karachi)",
            items: [
              "Scan and send these first: signed visa application form, blue-background photo (JPEG), colour CNIC, passport first page and all endorsed visas (especially Canada, UK, USA, Schengen and previous Morocco visas), attested invitation letter, covering letter, job certificate, hotel reservation, air ticket, bank statement (first page and last 3 pages), NTN, tax paper, travel insurance, FRC and vaccination certificate",
              "Our consultant tells you where to send the scans",
            ],
          },
        ],
      },
    ],
    notes: [],
    files: [{ label: "Morocco visa requirements (Karachi)", file: pdf("Visa Requirement’s – Morocco Consulate Karachi.pdf") }],
  },

  /* ───────────────────────────── POLAND ───────────────────────────── */
  {
    slug: "poland",
    name: "Poland",
    region: "Europe",
    blurb: "Schengen tourist visa (Type C)",
    facts: [
      { label: "Visa", value: "Schengen tourist, Type C" },
      { label: "Where to apply", value: "Embassy of Poland, Islamabad — appointment via the Polish e-Consulate, in person" },
      { label: "Insurance", value: "Minimum EUR 30,000 across the Schengen Area" },
    ],
    categories: [
      {
        id: "tourist",
        label: "Tourist",
        sections: [
          {
            title: "Identity and application",
            items: [
              "Visa application form completed online through the Polish e-Consulate, printed and signed",
              "Passport issued within the last 10 years, valid 3+ months beyond your planned departure from Schengen, with at least 2 blank pages. Copies of previous passports and used visa pages",
              "Recent colour photograph, 3.5 × 4.5 cm, white background, taken within 6 months",
              "Clear photocopy of your valid CNIC",
              "Original Family Registration Certificate from NADRA (English version preferred)",
            ],
          },
          {
            title: "Travel arrangements",
            items: [
              "Travel medical insurance valid across the Schengen Area, minimum EUR 30,000, covering the whole trip",
              "Hotel reservations for the whole stay, or an invitation letter from a host in Poland",
              "Round-trip flight reservation — do not buy non-refundable tickets before approval",
              "Day-wise itinerary with places in Poland and other Schengen countries",
            ],
          },
          {
            title: "Money and work",
            items: [
              "Personal bank statements for 6 months and a bank maintenance certificate",
              "Proof of income, savings, investments or business ownership, or sponsorship documents if someone else pays",
              "Employees: employment letter, leave approval or NOC, salary slips if available",
              "Business owners: company registration documents, chamber of commerce membership if applicable, NTN certificate, tax returns and company bank statements if relevant",
              "Copies of any previous visa refusal letters from any country",
            ],
          },
          {
            title: "Minors",
            items: [
              "Birth certificate and copies of the parents’ passports",
              "Notarised parental consent if travelling with one parent or alone",
            ],
          },
          {
            title: "Strongly advised: proof of ties to Pakistan",
            items: [
              "Property documents, vehicle registration, investment or stock statements, pension documents",
              "Family ties in Pakistan and previous travel history (old visas and entry/exit stamps)",
            ],
          },
        ],
      },
    ],
    notes: [],
    files: [{ label: "Poland Schengen visa checklist", file: pdf("Poland Visa check list.pdf") }],
  },

  /* ───────────────────────────── SOUTH AFRICA ───────────────────────────── */
  {
    slug: "south-africa",
    name: "South Africa",
    region: "Africa",
    blurb: "Visitor and study visas",
    facts: [
      { label: "Where to apply", value: "South African High Commission, Islamabad" },
      { label: "Visa fee", value: "Rs 5,300, non-refundable (per the 2023 checklist)" },
      { label: "Funds", value: "3-month original bank statement, signed and stamped by the bank" },
    ],
    categories: [
      {
        id: "visitor",
        label: "Visitor",
        sections: [
          {
            title: "Required documents",
            items: [
              "Completed and signed visa application form (DHA-84, Form 11)",
              "A recent photograph",
              "Original passport with at least 6 months validity and two unused visa pages",
              "Visa fee Rs 5,300 (non-refundable)",
              "Proof of sufficient funds: 3-month bank statement (original, signed and stamped) and cash available",
              "Valid return or onward ticket, or proof of ticket purchase",
              "Documents showing purpose and duration of the visit, or a written invitation from the host",
              "Attending an event: letter from the organiser confirming attendance and whether you are paid (and how much), plus a letter from your employer or associated organisation",
              "Yellow fever vaccination certificate (where applicable)",
            ],
          },
          {
            title: "If invited by a host in South Africa",
            items: [
              "Host letter confirming purpose, duration and removal of the applicant, and proof of accommodation",
              "If the host pays: 3-month bank statement certified by the bank",
              "Certified copy of the host’s ID, or passport with current visa",
              "Certified PR certificate if the host is a PR holder or naturalised citizen, and proof of relationship if a close family member",
            ],
          },
          {
            title: "Child under 18",
            items: [
              "Certified copy of the birth certificate",
              "Consent from one or both parents (letter or affidavit)",
              "Letter from the person receiving the child with their residential address, a copy of their ID or passport and visa or PR permit, and the parents’ contact details",
            ],
          },
          {
            title: "Additional documents",
            items: [
              "Copy of your CNIC (birth certificate for a minor) and passport bio page",
              "Previous passports (10 years of travel history where applicable)",
              "Certified marriage certificate (where applicable)",
              "Proof of accommodation, and proof of employment or business with registration and bank statement (where applicable)",
            ],
          },
        ],
      },
      {
        id: "study",
        label: "Study",
        sections: [
          {
            title: "Required documents",
            items: [
              "Completed and signed visa application form (DHA-1738, Form 8) and a recent photograph",
              "Original passport with more than two years validity and at least two unused visa pages",
              "Visa fee Rs 5,300 (non-refundable)",
              "Yellow fever vaccination certificate (where applicable)",
              "Medical report on form BI-811, original and not older than six months",
              "Police clearance certificate(s) from each country where you lived 12+ months in the last five years after turning 18 (original and copy, under six months old)",
              "Written consent from both parents, with full parental responsibilities and rights (where applicable)",
              "Proof of medical cover for the whole period of study with a registered medical scheme, renewed annually",
              "Proof of financial means: 3-month original bank statement (signed and stamped) and cash available",
              "Official letter of acceptance (or provisional acceptance) with course duration",
              "Undertaking from the institution’s Registrar or Principal to prove your registration within 60 days, report failure to register within 7 days of closing date, and report within 30 days if you stop studying or complete or extend your studies",
            ],
          },
          {
            title: "Learner under 18",
            items: [
              "Unabridged birth certificate and copy of ID (if applicable)",
              "Proof of address and contact number of the adult guardian in South Africa, with a confirmatory letter from them",
              "Proof of consent from both parents",
            ],
          },
          {
            title: "Additional documents",
            items: [
              "Copy of CNIC (or birth certificate for a minor) and passport bio page",
              "Previous passports (10 years of travel history where applicable)",
              "Certified marriage certificate, divorce decree or death certificate (where applicable)",
              "Written, signed invitation from the host, with certified copies of the host’s ID or passport, PR certificate or naturalisation certificate",
              "Proof of the institution’s registration with the DHET or another relevant body",
            ],
          },
        ],
      },
    ],
    notes: [
      "Documents in a foreign language must be translated into English by a sworn translator.",
      "Submit certified copies only (police clearance certificates excepted). The mission can ask for more documents.",
    ],
    files: [
      { label: "Visitor’s visa checklist", file: pdf("SOUTH AFRICAN Check List.pdf") },
      { label: "Study visa checklist", file: pdf("CheckList_StudyVisa_Ver01.pdf") },
    ],
  },

  /* ───────────────────────────── SOUTH KOREA ───────────────────────────── */
  {
    slug: "south-korea",
    name: "South Korea",
    region: "Asia",
    blurb: "Short-term, student and family visas",
    processing: "Min. 3 weeks",
    facts: [
      { label: "Where to apply", value: "Embassy of the Republic of Korea, Islamabad" },
      { label: "Submission", value: "Mon–Fri, 9:00–11:00. Passports returned Mon–Fri, 9:30–11:30" },
      { label: "Processing", value: "Minimum 3 weeks after receiving the application" },
      { label: "Visa fee (non-refundable)", value: "Single entry under 90 days $40 · over 91 days $60 · multiple entry $90" },
    ],
    common: [
      {
        title: "Required from all applicants",
        items: [
          "Passport valid for at least six months",
          "One application form, filled in personally by the applicant",
          "One latest colour passport-size photograph",
          "Documents for your visa category (see below)",
          "Authority letter (a second-time visitor does not need to appear in person)",
          "Stays over 91 days: medical certificate and TB test report from an official medical centre",
          "Consent to quarantine",
        ],
      },
    ],
    categories: [
      {
        id: "business",
        label: "Business (C-3-4)",
        intro: "Short-term business visit, under 90 days.",
        sections: [
          {
            title: "From the Korean inviter",
            items: [
              "Letter of invitation from the Korean company (original and notarised)",
              "Guarantee letter from the Korean company (original and notarised) — official form on the Korean Immigration website",
              "Copy of the Korean company’s registration certificate",
            ],
          },
          {
            title: "From the Pakistani invitee",
            items: [
              "Company and personal NTN certificate (original and copy)",
              "Company and personal tax payment receipt (original and copy)",
              "Company registration certificate (original and copy)",
              "Company and personal bank statements for the previous six months",
              "Business relationship documents, e.g. L/C, B/L, sales contract",
            ],
          },
          {
            title: "Multiple-entry visa",
            items: [
              "Eligible if you visited Korea more than 4 times in the last 2 years without violations. Documents are the same",
              "Visa fee waived if you visited more than 4 times in the last 2 years, or more than 10 times in total (at least one within the last 2 years). Issued as short-term general C-3-1, valid 5 years with a maximum stay of 30 days",
            ],
          },
        ],
      },
      {
        id: "family",
        label: "Family visit / conference (C-3-1)",
        intro: "Short-term visit, under 90 days.",
        sections: [
          {
            title: "From the Korean inviter",
            items: [
              "Letter of invitation (original and notarised)",
              "Guarantee letter (original and notarised)",
              "Copy of Alien Registration Certificate or visa (if the inviter is a Pakistani national)",
              "Other documents explaining the purpose of entry",
            ],
          },
          {
            title: "From the Pakistani invitee",
            items: [
              "Job certificate or recommendation letter",
              "Bank statement for the previous six months",
              "Other proof, e.g. marriage certificate (if married to a Korean) or family relationship papers",
            ],
          },
        ],
      },
      {
        id: "student",
        label: "Student (D-2)",
        sections: [
          {
            title: "From Korea",
            items: [
              "Letter of admission from the President of the college or university (original)",
              "Certificate of scholarship from the institute",
              "Business registration certificate of the school in Korea",
            ],
          },
          {
            title: "From Pakistan",
            items: [
              "Original educational certificates and degrees attested by HEC or the relevant board, with copies",
              "English language certificate (IELTS preferred)",
              "Scholarship or financial support letter, if applicable",
              "Bank statements of financial guarantee (your own and, where needed, your parents’ with a financial affidavit)",
            ],
          },
          {
            title: "Bank statement rules",
            items: [
              "Last 6 months, with enough money to cover your whole stay as per the certificate of admission, held in the account for at least 1 month. Statements issued more than 2 weeks before applying are not accepted",
              "If you cannot support yourself: parents’ financial affidavit (passport copy, signed agreement letter, 6-month bank statement and a birth or family relationship certificate) or a scholarship certificate naming the receiver and total amount",
            ],
          },
        ],
      },
      {
        id: "marriage",
        label: "Spouse of Korean (F-6-1)",
        sections: [
          {
            title: "From the Korean spouse",
            items: [
              "Official marriage, basic and family certificates, copy of Korean ID card, original certificate of resident registration and passport copy",
              "Certificate of real estate register or rental agreement",
              "Letter of invitation and guarantee letter (original and notarised)",
              "Personal details form for the marriage migrant visa",
              "Proof of enough assets or a job certificate, and financial support documents (bank statement, lease or owned property)",
              "Credit history certificate from the National Bank Association of Korea, and a medical certificate",
            ],
          },
          {
            title: "From the applicant in Pakistan",
            items: [
              "Marriage certificate issued by NADRA in English, attested by a Notary Public of Pakistan",
              "Police character certificate",
              "Medical certificate and TB test report",
            ],
          },
        ],
      },
      {
        id: "dependent",
        label: "Joining family (F-3)",
        intro: "For the spouse and minor family of Pakistani nationals holding D-1, D-2, D-4, D-7, D-8, D-9 or E-7 visas.",
        sections: [
          {
            title: "From the family in Korea",
            items: [
              "Copy of Alien Registration card",
              "Letter of invitation and guarantee letter (original and notarised)",
              "Financial support documents: job certificate, tax paper, bank statements",
              "House rental statement",
            ],
          },
          {
            title: "From the family in Pakistan",
            items: ["Marriage, birth or family certificates in English issued by NADRA"],
          },
        ],
      },
    ],
    notes: [
      "The embassy is not obliged to explain the reason for a refusal.",
      "Diplomatic and official passport holders are exempt from a visa for stays under 90 days.",
      "Fees and hours are from the embassy page saved in our checklist; confirm them before you apply.",
    ],
    files: [{ label: "Korea visa requirements", file: pdf("KOREA VISA REQUIRMENT.pdf") }],
  },

  /* ───────────────────────────── SPAIN / SCHENGEN ───────────────────────────── */
  {
    slug: "spain",
    name: "Spain (Schengen)",
    region: "Europe",
    blurb: "Schengen short-stay visa",
    facts: [
      { label: "Valid in", value: "26 Schengen countries, stays up to 3 months" },
      { label: "Apply to", value: "The country where you will stay longest (not a transit country)" },
      { label: "Submission", value: "BLS Spain visa centre, appointment needed — in person only. Helpline +92 51 2607 123" },
      { label: "Insurance", value: "EUR 30,000 incl. repatriation, covering all Schengen states for the whole stay" },
    ],
    common: [
      {
        title: "Required from all applicants",
        items: [
          "Schengen visa application form, fully answered and signed. Both parents or guardians sign for minors",
          "Two recent colour passport photos on a white background, glued to the form (men uncovered head)",
          "Original and photocopy of your passport. All passports issued in the last 10 years and valid at least 3 months beyond the visa validity. Copies of the personal-data page, other relevant pages and previous visas",
          "Visa fee",
          "Full-page copy of your medical insurance (EUR 30,000, including repatriation) covering all Schengen states for the whole stay",
          "Proof of residence: copy of CNIC (Pakistani nationals) or proof of legal residence in Pakistan (non-nationals)",
          "Proof of transport: return flight reservation, and intra-Schengen reservations (train, flights, car rental) if you make several stops",
          "Proof of lodging for the whole stay (hotel, apart-hotel, holiday home, camping, hostel), or proof of sponsorship / private accommodation if staying with family or friends",
          "Family Registration Certificate (FRC) in English from NADRA",
          "Bank statements for the last six months, signed and stamped, plus NTN certificate and FBR acknowledgement of tax returns for the last two fiscal years (or other proof of income-generating assets)",
        ],
      },
      {
        title: "Depending on your status",
        items: [
          "Employed: pay slips for the last three months, employment contract, and an employer letter approving leave with dates, position, salary, length of employment and purpose",
          "Company owner or self-employed: certificate of registration of the company",
          "Civil servant: NOC from the employing administration with the dates of the visit",
          "Retired: pension statements for the last six months",
          "Student: proof of enrolment and student card",
          "Sponsored: proof of sponsorship (some states need their own official form)",
          "Dependent on another applicant: proof of family relationship through civil records if the FRC does not show it",
          "Minor travelling with one or no parent: affidavit of consent from one or both parents with trip details and sponsor names, copies of the non-travelling parents’ CNIC and passport, proof of school enrolment, and a court order where guardianship applies",
        ],
      },
    ],
    categories: [
      {
        id: "tourist",
        label: "Tourism / family visit",
        sections: [
          {
            title: "Additional documents",
            items: [
              "Proof of sponsorship, if applicable (some states require their own national format)",
              "Visiting a close relative: FRC from NADRA or civil status records proving the relationship",
              "Visiting your spouse: marriage certificate (Nikahnama) or Marriage Registration Certificate in English from the Union Council",
            ],
          },
        ],
      },
      {
        id: "business",
        label: "Business",
        sections: [
          {
            title: "Additional documents",
            items: [
              "Invitation on company letterhead naming the invitee and position, the purpose (meetings, conference, factory visits), dates and itinerary",
              "Evidence of the business relationship (invoices, shipments, correspondence)",
              "Commercial fairs: entry tickets or stall booking with payment receipt",
              "Media reportage: copy of the press card and the sending organisation’s letter (freelancers: proof of professional activity)",
            ],
          },
        ],
      },
      {
        id: "study",
        label: "Study / internship",
        sections: [
          {
            title: "Additional documents",
            items: [
              "Letter from the receiving academic institute or company stating duration, topic and (for internships) the mentor’s name and position",
              "Proof of affiliation: student card and letter, or employer letter stating the purpose",
              "Proof of personal income, or of your parents’ income or other means",
            ],
          },
        ],
      },
      {
        id: "medical",
        label: "Medical treatment",
        sections: [
          {
            title: "Additional documents",
            items: [
              "Medical certificate stating the need for treatment at an establishment in the Schengen area",
              "Letter from the receiving medical establishment confirming it can perform the treatment",
              "Proof of enough funds for the full treatment, and proof of pre-payment where applicable",
              "Correspondence between the sending and receiving doctors on arrival date, expected duration and the patient’s attendants",
              "Transplants: registration on the national waiting list from the surgical team",
            ],
          },
        ],
      },
      {
        id: "other",
        label: "Other purposes",
        sections: [
          {
            title: "Incentive package tours",
            items: ["Letter from the organising entity with the objective, conditions met, and a final list of participants with name, surname and date of birth as in the passport"],
          },
          {
            title: "Sports competitions",
            items: [
              "Letter from the national federation with the athlete’s details, CNIC number and ranking, and the event",
              "Invitation from the organisers and proof of enrolment in the event",
              "Insurance covering injuries in training or competition",
            ],
          },
          {
            title: "Seafarers",
            items: [
              "Seafarer’s book and appointment letter from the maritime agency (vessel name and flag, registration and IMO number, position, boarding dates, local agency details)",
              "Flight reservations and itinerary before boarding, a written repatriation commitment from the agency, and the contract or appointment letter",
            ],
          },
          {
            title: "Airport transit",
            items: ["Valid visa or entry permit for the final country of destination, and proof of the onward flight reservation"],
          },
          {
            title: "Official visits",
            items: [
              "Official or diplomatic passport holders: Note Verbale from the Ministry of Foreign Affairs and an NOC from their department stating purpose and duration",
              "Others in an official delegation on ordinary passports: letters from the sending and receiving authorities naming participants, positions and purpose",
            ],
          },
        ],
      },
    ],
    notes: [
      "A Schengen visa is not suitable for stays beyond 3 months, or for work, setting up a business or practising a profession.",
      "Schengen states: Austria, Belgium, Czech Republic, Denmark, Estonia, Finland, France, Germany, Greece, Hungary, Iceland, Italy, Latvia, Liechtenstein, Lithuania, Luxembourg, Malta, Netherlands, Norway, Poland, Portugal, Slovakia, Slovenia, Spain, Sweden and Switzerland.",
      "Applications must be submitted personally by the applicant.",
    ],
    files: [{ label: "Spain Schengen visa requirements", file: pdf("Spain Schengen-Visa.pdf") }],
  },

  /* ───────────────────────────── TURKEY ───────────────────────────── */
  {
    slug: "turkey",
    name: "Türkiye (Turkey)",
    region: "Asia",
    blurb: "Tourism visa — individual and corporate group",
    facts: [
      { label: "Where to apply", value: "Anatolia Visa Application Centres across Pakistan" },
      { label: "Apply within", value: "15 days to 3 months before travel" },
      { label: "Passport validity", value: "180 days (single entry) or 365 days (multiple entry) from travel date" },
      { label: "Insurance", value: "USD 60,000 health cover, fixed 3, 6 or 12 month terms, from the embassy-approved insurer only" },
    ],
    categories: [
      {
        id: "individual",
        label: "Individual tourism",
        intro: "Which documents apply depends on your occupation and circumstances. Missing documents can cause refusal.",
        sections: [
          {
            title: "Application and passport",
            items: [
              "Visa Application Form (VAF) filled and printed at an Anatolia centre, checked and signed, with two recent biometric photos (white background, 50 × 60 mm)",
              "Passport valid 180 days (single entry) or 365 days (multiple entry) from the travel date, with copies of the bio page and used pages (max last 5 years of travel) on A4, and at least two blank visa pages. A lost passport needs a police report and notarised English translation",
              "A visa refused in the last 6 months means you cannot apply again within 6 months of the refusal date",
              "Every adult (18+) completes the interview form personally at Anatolia — leave no question unanswered",
            ],
          },
          {
            title: "Letters and family papers",
            items: [
              "One-page typed A4 cover letter (adults): introduction, purpose, travel dates, places, who bears the expenses, who you travel with, and whether you have visited before. Businessmen use business letterhead. Families: head of the family only",
              "Family Registration Certificate (with spouse and children if married) or Marriage Registration Certificate (newly married, within 90 days). Single applicants: FRC with siblings",
              "Divorce certificate or death certificate where applicable",
            ],
          },
          {
            title: "Money and income",
            items: [
              "Employee: original bank statement of your salary account, last 3 months. Businessman: company and personal statements, last 3 months. A4, signed and stamped by the bank and not older than 30 days at submission",
              "Bank account maintenance certificate, signed and stamped by the bank",
              "Income proof: salary cheques, FBR last-year tax returns, NTN (personal and/or business), active taxpayer certificate",
              "Employee: original job letter signed by the employer on company letterhead (title, duration, current city, mode of salary), not older than 30 days, plus last 3 months’ salary slips",
              "Government officer: NOC or ex-Pakistan leave paper. Retired: retirement or pension proof",
              "Business owner: business letterhead or NTN, Partnership Deed, SECP certification, Form 29, Memorandum of Article or Association, valid chamber certificate or card, and documents of the company’s financial standing; valid licence if applicable (DTS, DRA, Food Authority etc.)",
              "Professionals: valid professional qualification certificate (PMDC, Engineering Council, Bar Association letters, etc.) or skill certificate",
              "Students: original bonafide or fee challan or student card copy confirming enrolment",
            ],
          },
          {
            title: "If someone sponsors you",
            items: [
              "Sponsor in Pakistan: affidavit on stamp paper (with valid CNIC copy) covering expenses, with proof of income (business letterhead, NTN, last salary slip, pension, remittance etc.)",
              "Sponsor is a Pakistani company: cover letter with company registration, bank statement (last 3 months, A4, signed and stamped, under 30 days old), last year’s tax returns, NTN, chamber of commerce certificate and invitation letter",
              "Sponsor lives abroad: typed sponsorship letter attested by a Pakistani diplomatic mission or notarised, plus the sponsor’s bank statement for the last 3 months (manual writing is not acceptable)",
            ],
          },
          {
            title: "Travel arrangements",
            items: [
              "Proof of accommodation in Türkiye: hotel reservation, or a notarised invitation letter with the host’s ID and residence or lease papers. Do not pay for hotels before getting the visa",
              "Proof of return or onward travel (return ticket reservation, transit ticket etc.). Do not buy tickets before getting the visa",
              "Travel health insurance of USD 60,000 covering the whole stay including repatriation. Only the insurer approved by the embassy and offered at Anatolia centres is accepted",
              "Travelling with a person who already holds a valid Turkish sticker visa, e-Visa or residence permit: a copy of that document and proof of their air ticket reservation",
              "Visiting the diplomatic mission of another country in Türkiye: printout of the appointment letter",
            ],
          },
          {
            title: "Under 18",
            items: [
              "With both parents who hold a valid sticker visa, e-Visa or residence permit, or with one or no parent: original consent letter on stamp paper (with CNIC copy), notarised",
              "Parent deceased: death certificate from the Union Council. Separated, divorced or widowed: original consent from the legal guardian on notarised stamp paper, with guardianship papers and court permission",
              "Parents abroad: consent letter attested by a Pakistani diplomatic mission or notarised, typed (not handwritten) with correct name and passport number",
            ],
          },
        ],
      },
      {
        id: "group",
        label: "Corporate group",
        intro: "All documents are mandatory. Missing company documents can cause refusal of the whole group. Travel dates must start 30 days after submission.",
        sections: [
          {
            title: "Letters and affidavits",
            items: [
              "Cover letter on the sponsoring company’s letterhead, signed by the signatory: company introduction, reason for visiting Türkiye, intended travel dates and the company bank account that covers expenses",
              "“List of Group Members” downloaded from the Anatolia website (Group Visa Application Forms), typed, printed on company letterhead, signed and stamped. Attach a copy to each applicant’s file with their name highlighted; the original is submitted separately",
              "Notarised Sponsorship Affidavit on stamp paper: reason for sponsorship, travel dates, the list of group members, sponsorship cover details (expenses, accommodation, flights) and a guarantee of return to Pakistan on time. Signed by the person with authority over the company bank account. Same rule: copy in each file, original separately",
              "ID card of the CEO, MD, Chairman or executive who signs, with proof (Form 29, board resolution or bank letter) confirming the signatory. The signature must match the notarised affidavit",
            ],
          },
          {
            title: "Company documents",
            items: [
              "FBR tax returns of the sponsor company for the last three fiscal years",
              "NTN certificate and Active Taxpayer List (ATL) status",
              "Company Registration Certificate (Certificate of Incorporation)",
              "Chamber of Commerce and Industry membership certificate (if applicable)",
              "Letter of recommendation from the relevant Chamber of Commerce or Ministry (if any)",
            ],
          },
          {
            title: "Finances",
            items: [
              "Company bank statement for the last 3 months, A4, signed and stamped and not older than 30 days at submission",
              "Account maintenance certificate. The CEO or executive who signs the affidavit and cover letter needs bank authorisation to use the account",
            ],
          },
          {
            title: "Travel arrangements",
            items: [
              "Proof of accommodation in Türkiye and proof of return or onward travel. Do not pay before getting the visa",
              "Travel health insurance of USD 60,000 from the approved insurer (3, 6 or 12 month fixed terms)",
              "Missing a document? Explain the reason in the checklist’s explanation box",
            ],
          },
        ],
      },
    ],
    notes: [
      "Embassies recommend applying 15 days to 3 months before travel; this does not mean processing takes 15 days.",
      "The checklist is signed and dated by the applicant at submission.",
    ],
    files: [
      { label: "Individual tourism checklist", file: pdf("Turkey checklist-form-tourism.pdf") },
      { label: "Corporate group checklist", file: pdf("group-corporate-checklist.pdf") },
    ],
  },
];


/* ───────────── Travelution visa guides (countries without an embassy checklist file) ───────────── */

const bank = (extra?: string): VisaSection => ({
  title: "Money",
  items: ["Last 6 months stamped bank statement with bank certificate", ...(extra ? [extra] : [])],
});
const work = (card = true): VisaSection => ({
  title: "Work or business proof",
  items: [
    `Employed in a private company: job letter and salary slips for the last 3 months${card ? ", visiting card" : ""}`,
    `Self-employed: letterhead, tax documents, NTN certificate${card ? ", visiting card" : ""}`,
    `Government officer: job letter (if possible) and NOC from the relevant department${card ? ", visiting card" : ""}`,
  ],
});
const ids = (extra: string[] = [], photo: string | null = "3 passport photographs, 3.5 × 4.5 cm, matt finish, white background"): VisaSection => ({
  title: photo ? "Photos, passports and ID" : "Passports and ID",
  items: [...(photo ? [photo] : []), "Passport copies of the first four pages and all used pages of all valid and previous passports", "CNIC / B-form copy", ...extra],
});
const invest: VisaSection = { title: "Other support", items: ["Any other investment documents (property etc.)"] };
const guide = (c: Omit<VisaCountry, "facts" | "notes" | "files"> & { facts?: VisaCountry["facts"]; notes?: string[] }): VisaCountry => ({
  facts: [],
  notes: [],
  files: [],
  ...c,
});
const AGENCY_NOTE = "Requirements and processing times are Travelution’s guide and can change. Visa issuance is always at the embassy’s discretion.";

export const GUIDE_COUNTRIES: VisaCountry[] = [
  guide({
    slug: "algeria", name: "Algeria", region: "Africa", blurb: "Visa requirements", processing: "4–6 weeks",
    facts: [{ label: "Processing time", value: "4–6 weeks" }],
    categories: [{ id: "visa", label: "Visa", sections: [bank(), work(), ids(), invest] }],
    notes: [AGENCY_NOTE],
  }),
  guide({
    slug: "austria", name: "Austria", region: "Europe", blurb: "Schengen visa requirements", processing: "30–45 days",
    facts: [{ label: "Processing time", value: "30–45 days" }],
    categories: [{ id: "visa", label: "Visa", sections: [bank(), work(), ids(["Family Registration Certificate (FRC)"]), invest] }],
    notes: [AGENCY_NOTE],
  }),
  guide({
    slug: "bahrain", name: "Bahrain", region: "Asia", blurb: "Visa requirements", processing: "Min. 2 weeks",
    facts: [
      { label: "Closing balance", value: "Personal bank statement closing balance of BD 300 required" },
      { label: "Processing time", value: "Minimum two weeks (working days Mon–Fri)" },
    ],
    categories: [{ id: "visa", label: "Visa", sections: [{ title: "Required documents", items: ["Bank certificate", "Passport copy", "Last 6 months bank statement"] }] }],
    notes: [AGENCY_NOTE],
  }),
  guide({
    slug: "belgium", name: "Belgium", region: "Europe", blurb: "Family visit visa", processing: "24–38 days",
    facts: [
      { label: "Processing time", value: "24–38 days" },
      { label: "Apply", value: "At least four weeks before the travel date" },
    ],
    categories: [
      {
        id: "family",
        label: "Family visit",
        sections: [
          {
            title: "Applicant",
            items: [
              "Valid passport (valid at least 3 months beyond the end of the trip), copy of the used pages, 1 copy of national ID card and copy of used pages of any previous passport",
              "Proof of employment and proof of leave",
              "Proof of personal financial means: credit card with 1 copy, job confirmation or business letter, personal salary slips (12 months) and personal bank statements (6 months)",
              "If applicable: proof of family ties (birth and marriage certificates etc.) or an invitation letter describing the ties between host and invitee",
            ],
          },
          {
            title: "Sponsor in Belgium",
            items: [
              "Sponsorship form (annex 3 bis) from Belgium — recommended",
              "Copy of the sponsor’s ID card",
              "Proof of the sponsor’s solvency: minimum monthly income of €1,000, plus €150 per person under their charge and €200 per person invited. If the sponsor is a family member the base is €800 plus €150 per person under their charge and per person invited",
              "Family composition of the sponsor and their latest income tax papers",
            ],
          },
        ],
      },
    ],
    notes: ["A complete file does not necessarily mean a visa will be issued, and additional documents may be required.", AGENCY_NOTE],
  }),
  guide({
    slug: "brazil", name: "Brazil", region: "Americas", blurb: "Tourist visa", processing: "17–31 days",
    facts: [{ label: "Processing time", value: "17–31 days" }],
    categories: [
      {
        id: "tourist",
        label: "Tourist",
        sections: [
          {
            title: "Documents",
            items: [
              "Birth certificate (if not married) or marriage certificate (if married), attested by the Ministry of Foreign Affairs",
              "Original FRC (Family Registration Certificate), attested by the Ministry of Foreign Affairs",
              "Copy of passport on A4-size paper (do not cut it down)",
              "Original police character certificate, attested by the Ministry of Foreign Affairs",
              "Bank statement of the last six months along with a bank letter",
              "Employment letter and visa request letter",
            ],
          },
          {
            title: "Special cases",
            items: [
              "Academic conferences, seminars and congresses: invitation letter from the sponsoring organisation",
              "Minors under 18: notarised consent letter from the parent not travelling, or from both parents if the minor travels alone",
            ],
          },
        ],
      },
    ],
    notes: [AGENCY_NOTE],
  }),
  guide({
    slug: "brunei", name: "Brunei Darussalam", region: "Asia", blurb: "Visa requirements", processing: "5–6 working days",
    facts: [{ label: "Processing time", value: "5–6 working days" }, { label: "Passport", value: "Valid at least six months beyond the date of entry" }],
    categories: [
      {
        id: "visa",
        label: "Visa",
        sections: [
          {
            title: "Documents",
            items: [
              "Passport or internationally recognised travel document endorsed for travel to Brunei Darussalam, valid at least six months beyond your entry date",
              "Introductory or sponsorship letters from associated companies, business representatives, government agencies or other authority",
              "Bank statement with certificate, job letter and salary slips",
              "3 passport-size photographs, white background",
              "Invitation from Brunei (optional)",
              "CNIC copy",
            ],
          },
          { title: "Good to know", items: ["A formal interview may be required"] },
        ],
      },
    ],
    notes: [AGENCY_NOTE],
  }),
  guide({
    slug: "bulgaria", name: "Bulgaria", region: "Europe", blurb: "Visa requirements", processing: "20–30 days",
    facts: [{ label: "Processing time", value: "20–30 days" }],
    categories: [{ id: "visa", label: "Visa", sections: [bank(), work(), ids(["Family Registration Certificate (FRC)"]), invest] }],
    notes: [AGENCY_NOTE],
  }),
  guide({
    slug: "canada", name: "Canada", region: "Americas", blurb: "Visa requirements", processing: "30–60 days",
    facts: [{ label: "Processing time", value: "30–60 days" }],
    categories: [{ id: "visa", label: "Visa", sections: [bank(), work(false), ids(), invest] }],
    notes: [AGENCY_NOTE],
  }),
  guide({
    slug: "dubai", name: "Dubai (UAE)", region: "Asia", blurb: "Visit visa — 14–30 days and 3 months", processing: "2–7 days",
    facts: [
      { label: "14–30 day visa", value: "2–7 days" },
      { label: "3 month visa", value: "4–7 days" },
      { label: "If stuck in security check", value: "10–20 days" },
    ],
    categories: [
      {
        id: "visit",
        label: "Visit visa",
        sections: [{ title: "Scans needed", items: ["Passport first and second page scan", "SNIC (Pakistan Smart National Identity Card) scan, front and back", "Clear coloured scan picture"] }],
      },
    ],
    notes: [AGENCY_NOTE],
  }),
  guide({
    slug: "egypt", name: "Egypt", region: "Africa", blurb: "Visa requirements", processing: "20–45 days",
    facts: [{ label: "Processing time", value: "20–45 days" }],
    categories: [{ id: "visa", label: "Visa", sections: [bank(), work(), ids(["Dengue test"]), invest] }],
    notes: [AGENCY_NOTE],
  }),
  guide({
    slug: "france", name: "France", region: "Europe", blurb: "Schengen visa requirements", processing: "15–20 days",
    facts: [
      { label: "Processing time", value: "15–20 days" },
      { label: "Fee", value: "Equivalent of €60 for a short stay, €99 for a long stay (at the daily exchange rate)" },
      { label: "Format", value: "All pages in A4 — 1 set of originals + 1 set of copies" },
    ],
    categories: [
      {
        id: "visa",
        label: "Visa",
        intro: "All the documents are compulsory. A visa can be refused if the documents are incomplete, and any additional document can be required.",
        sections: [
          {
            title: "Identity and photos",
            items: [
              "2 recent photos (passport size 2 × 1.5 inches, white background, taken within the last 6 months — no side pose, hat or veil, no “photoshop”)",
              "Copies of the passport (all pages) with at least 3 months validity — children must hold their own passport",
              "Copy of previous passports (all pages) and copy of the ID card",
              "Introduction letter explaining the purpose of travel",
            ],
          },
          {
            title: "Work and money",
            items: [
              "Salary slips (last 3 months), original + copy",
              "Income tax documents if you own a business, original + copy",
              "Personal bank statement (last 6 months + 1 previous year), original + copy, with a letter from the bank manager",
              "Other personal financial resources (original + copy), traveller’s cheques, or a recent valid credit card copy with statement",
            ],
          },
          {
            title: "Family situation",
            items: [
              "Proof of your situation: marriage certificate if married, death certificate if widowed, divorce certificate if divorced or separated",
              "Family Registration Certificate of the family residing in Pakistan",
              "Documents (NADRA family registration, B-form…) showing the family relationship between you and the sponsor, translated into French by an Alliance Française in Pakistan, original + copy",
              "If you leave with children: B-form and children’s birth certificates translated into French by Alliance Française, original + copy",
            ],
          },
          {
            title: "Sponsor in France (if any)",
            items: [
              "Bank statements (last 6 months) and financial resources, original + copy",
              "Salary slips (6 months), original + copy",
              "Cover letter from the bank certifying the financial situation",
              "Tax payment assessment, original + copy",
              "Copies of the CNI and CNF, original + copy",
              "Photocopy of the French resident card, if the sponsor is a resident of France",
            ],
          },
        ],
      },
    ],
    notes: [AGENCY_NOTE],
  }),
  guide({
    slug: "germany", name: "Germany", region: "Europe", blurb: "Schengen visa requirements", processing: "15–20 days",
    facts: [{ label: "Processing time", value: "15–20 days" }],
    categories: [{ id: "visa", label: "Visa", sections: [bank(), work(), ids(), invest] }],
    notes: [AGENCY_NOTE],
  }),
  guide({
    slug: "indonesia", name: "Indonesia", region: "Asia", blurb: "Visa requirements", processing: "5–9 days",
    facts: [{ label: "Processing time", value: "5–9 days" }],
    categories: [{ id: "visa", label: "Visa", sections: [bank(), work(), ids()] }],
    notes: [AGENCY_NOTE],
  }),
  guide({
    slug: "kenya", name: "Kenya", region: "Africa", blurb: "e-Visa requirements", processing: "5–9 days",
    facts: [
      { label: "Processing time", value: "5–9 days" },
      { label: "Format", value: "All documents as scan / soft (JPEG) copies" },
    ],
    categories: [
      {
        id: "evisa",
        label: "e-Visa",
        sections: [
          {
            title: "Documents (scan / JPEG)",
            items: [
              "Job / business / government letter",
              "3 passport-size photographs as per the specification",
              "Passport copies of the first four pages",
              "CNIC / B-form copy",
              "Invitation letter from Kenya (optional)",
            ],
          },
        ],
      },
    ],
    notes: [AGENCY_NOTE],
  }),
  guide({
    slug: "malaysia", name: "Malaysia", region: "Asia", blurb: "e-Visa requirements", processing: "5–9 days",
    facts: [
      { label: "Processing time", value: "5–9 days" },
      { label: "Format", value: "All documents as scan / soft (JPEG) copies" },
    ],
    categories: [
      {
        id: "evisa",
        label: "e-Visa",
        sections: [
          {
            title: "Documents (scan / JPEG)",
            items: [
              "Last 6 months stamped bank statement with certificate",
              "Job / business / government proof",
              "3 passport-size photographs as per the specification",
              "Passport copies of the first four pages",
              "CNIC / B-form copy",
            ],
          },
        ],
      },
    ],
    notes: [AGENCY_NOTE],
  }),
  guide({
    slug: "singapore", name: "Singapore", region: "Asia", blurb: "Online and consulate visas",
    facts: [],
    categories: [
      {
        id: "online",
        label: "Online",
        sections: [{ title: "Scans needed", items: ["Scan of the first and second passport pages", "Scan of white-background pictures", "Scan of CNIC", "Scan of office visiting card, or business details"] }],
      },
      {
        id: "invitation",
        label: "Consulate (with invitation)",
        sections: [{ title: "Documents", items: ["Invitation letter", "Letter of introduction from the host company", "Recent white-background pictures", "CNIC copy", "Local company letter", "Original passport"] }],
      },
      {
        id: "no-invitation",
        label: "Consulate (no invitation)",
        sections: [{ title: "Documents", items: ["Recent white-background pictures", "CNIC copy", "Local company letter", "Original passport"] }],
      },
    ],
    notes: ["Documents and fees are subject to change, and visa issuance is not guaranteed.", AGENCY_NOTE],
  }),
  guide({
    slug: "thailand", name: "Thailand", region: "Asia", blurb: "Tourist and student group visas", processing: "7 days",
    facts: [{ label: "Processing time", value: "7 days" }],
    categories: [
      {
        id: "tourist",
        label: "Tourist",
        sections: [
          {
            title: "Documents",
            items: [
              "Last 6 months stamped bank statement with certificate",
              "Job / business / government proof",
              "Blank cheque copy of the same account as the statement",
              "3 passport-size photographs",
              "Passport copies of the first four pages and all used pages of all valid and previous passports",
              "CNIC / B-form copy",
            ],
          },
        ],
      },
      {
        id: "student",
        label: "Student group",
        sections: [
          {
            title: "Parents’ documents",
            items: [
              "Mother’s or father’s last 6 months stamped bank statement with certificate",
              "Father’s or mother’s letter from job / business / government",
              "Blank cheque copy of the same account as the statement",
              "CNIC copies of mother and father",
            ],
          },
          {
            title: "Student’s documents",
            items: [
              "3 passport-size photographs",
              "Passport copies of the first four pages and all used pages of all valid and previous passports",
              "B-form copy",
              "Letter from the school or college confirming the student’s name, date of birth and passport number",
              "School or college ID card copy",
            ],
          },
        ],
      },
    ],
    notes: [AGENCY_NOTE],
  }),
  guide({
    slug: "uk", name: "United Kingdom", region: "Europe", blurb: "Visit visa requirements", processing: "15–31 days",
    facts: [{ label: "Processing time", value: "15–31 days" }],
    categories: [
      {
        id: "visit",
        label: "Visit",
        sections: [
          bank(),
          work(false),
          { title: "Invitation and support", items: ["Invitation letter with host passport copy (if any)", "Any other investment documents"] },
          ids([], null),
        ],
      },
    ],
    notes: [AGENCY_NOTE],
  }),
  guide({
    slug: "usa", name: "United States", region: "Americas", blurb: "Visa requirements", processing: "2 days – 6 months",
    facts: [{ label: "Processing time", value: "2 days to 6 months" }],
    categories: [
      {
        id: "visa",
        label: "Visa",
        sections: [
          bank(),
          work(false),
          ids(["Invitation letter with host passport copy (if any)"], "3 photographs, 2 × 2 inches, matt finish, white background"),
          invest,
        ],
      },
    ],
    notes: [AGENCY_NOTE],
  }),
  guide({
    slug: "ukraine", name: "Ukraine", region: "Europe", blurb: "Visa requirements", processing: "10–12 working days",
    facts: [
      { label: "Processing time", value: "10–12 working days" },
      { label: "Closing balance", value: "USD 750 per day" },
    ],
    categories: [
      {
        id: "visa",
        label: "Visa",
        sections: [
          { title: "Money and tax", items: ["Bank statement with certificate (closing balance should be USD 750 per day)", "Tax documents for the last 2 years"] },
          work(),
          ids([], "3 coloured photographs, 35 × 45 mm"),
        ],
      },
    ],
    notes: [AGENCY_NOTE],
  }),
];

/* ───────────────────────────── INSURANCE ───────────────────────────── */

export type InsuranceRule = {
  slug: string;
  destination: string;
  headline: string;
  points: string[];
};

/** What the destination checklists say about travel insurance (taken from the same documents). */
export const INSURANCE_RULES: InsuranceRule[] = [
  {
    slug: "schengen",
    destination: "Schengen (Spain, Italy, Poland…)",
    headline: "EUR 30,000 minimum",
    points: [
      "Medical cover of at least EUR 30,000 including repatriation in an emergency",
      "Valid in all Schengen states and for the entire stay",
      "Spain asks for a full-page copy of the policy. Italy asks for a travellers accident and hospitalisation (sickness) policy",
    ],
  },
  {
    slug: "turkey",
    destination: "Türkiye (Turkey)",
    headline: "USD 60,000, approved insurer only",
    points: [
      "Compulsory travel health insurance of USD 60,000 covering the stay, including repatriation",
      "Fixed terms only: 3, 6 or 12 months",
      "Only the insurer approved by the embassy, offered at Anatolia centres, is accepted",
    ],
  },
  {
    slug: "ireland",
    destination: "Ireland",
    headline: "Whole stay, whole territory",
    points: [
      "Covers repatriation for medical reasons, emergency medical care, emergency hospital care and death",
      "Must be valid for the whole of Ireland and the whole length of the stay",
    ],
  },
  {
    slug: "australia",
    destination: "Australia",
    headline: "Required in specific cases",
    points: [
      "Applicants aged 75 or older: medical insurance for the whole stay",
      "Parents of an Australian PR or citizen who have visited before: adequate health insurance valid for 12 months",
    ],
  },
  {
    slug: "morocco",
    destination: "Morocco",
    headline: "Part of the visa file",
    points: ["Travel insurance is on the consulate’s list of required documents"],
  },
  {
    slug: "cyprus",
    destination: "Cyprus",
    headline: "Domestic staff",
    points: ["Travel insurance is required for domestic staff (housekeepers, nannies, drivers) travelling with or without their employer"],
  },
  {
    slug: "south-africa",
    destination: "South Africa (study)",
    headline: "Annual medical cover",
    points: ["Student visas need proof of medical cover for the period of study, renewed every year, with a registered medical scheme"],
  },
];

export const INSURANCE_COVER = [
  { title: "Emergency medical", body: "Doctor, hospital and treatment costs abroad if you fall ill or are hurt." },
  { title: "Repatriation", body: "Getting you home for medical reasons — a requirement for most Schengen and Turkish visa files." },
  { title: "Accident & hospitalisation", body: "Cover for accidents and hospital stays, as asked for by consulates such as Italy’s." },
  { title: "Trip protection", body: "Ask us about cover for cancellations, delays and lost baggage when you request a quote." },
];
