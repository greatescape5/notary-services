// ---------------------------------------------------------------------------
// NOTARY SERVICES — the full list shown in the homepage "Services" section.
// Order here = the numbered order (01, 02, …) on the page. Edit/reorder freely.
// ---------------------------------------------------------------------------

const RAW_SERVICES = [
  {
    title: 'Acknowledgment',
    featured: true,
    desc: `An acknowledgment is the most common notarial act — I verify your identity, witness your signature, and confirm you're signing of your own free will. This is required on a wide range of documents including deeds, powers of attorney, loan documents, and contracts. If you're not sure whether your document needs an acknowledgment, bring it along and I'll take a look.`,
  },
  {
    title: 'Jurat',
    desc: `A jurat is used when a document requires a sworn statement — you sign in my presence and take an oath or affirmation that the contents are true. Common examples include affidavits, sworn declarations, and certain court filings. I'll administer the oath and complete the notarial certificate to make your document legally valid.`,
  },
  {
    title: 'Oath / Affirmation',
    desc: `Sometimes a document or legal proceeding requires a verbal oath or affirmation without a written signature — I'm authorized to administer both. An oath invokes a solemn promise; an affirmation is a non-religious alternative that carries the same legal weight. This service is often requested for depositions, court-related matters, and official proceedings.`,
  },
  {
    title: 'Certified Copies / Copy Certification',
    desc: `Need a verified copy of an important document? I can certify that a photocopy is a true and accurate reproduction of the original. This is commonly used for passports, diplomas, business records, and other personal documents. Note that state laws vary on which documents can be copy-certified — I'll confirm eligibility at the time of your appointment.`,
  },
  {
    title: 'Real Estate Documents (General)',
    featured: true,
    desc: `Real estate transactions involve a wide variety of documents that require notarization — from closing disclosures and purchase agreements to affidavits and transfer paperwork. I'm experienced across the full range of real estate documents and can handle your signing at a time and place that works for you.`,
  },
  {
    title: 'HOA Documents',
    desc: `Homeowners association documents — including transfer paperwork, resale certificates, and governing agreements — often require notarization. I can notarize your HOA-related paperwork quickly and conveniently at your location.`,
  },
  {
    title: 'Easements & Right-of-Way Agreements',
    desc: `Easements and right-of-way documents grant specific access or use rights over a property and must be properly notarized before they can be recorded. I'll handle the notarization accurately so your documents are ready for filing with your county recorder.`,
  },
  {
    title: 'Owner Affidavit',
    desc: `An owner affidavit is a sworn statement made by a property owner confirming specific facts about the property — often required at closing by a title company or lender. I'll administer the oath and complete the notarization so your affidavit is ready for submission.`,
  },
  {
    title: 'Power of Attorney (Financial)',
    featured: true,
    desc: `A financial power of attorney authorizes someone you trust to manage your financial affairs on your behalf — including banking, investments, and property decisions. I'll notarize your document carefully and confidentially, ensuring it's executed correctly so it holds up when it matters most. I come to your location, including homes, hospitals, and care facilities.`,
  },
  {
    title: 'Power of Attorney (Medical / Healthcare)',
    desc: `A medical power of attorney designates someone to make healthcare decisions on your behalf if you're unable to do so. I'll notarize this important document with the care and discretion it deserves, at your home, a hospital, or a care facility — whatever works best for your situation.`,
  },
  {
    title: 'Living Will / Advance Directive',
    desc: `A living will or advance directive puts your end-of-life medical wishes in writing, so your care providers and loved ones know exactly what you want. I'll notarize this document professionally and confidentially. Having it in place is one of the most meaningful things you can do for your family's peace of mind.`,
  },
  {
    title: 'Last Will & Testament',
    featured: true,
    desc: `Your last will and testament ensures your wishes are honored and your loved ones are taken care of after you're gone. I can notarize the required signatures on your will to help ensure it's properly executed under your state's laws. Please note that I do not draft wills or provide legal advice — your document should be completed before your appointment.`,
  },
  {
    title: 'Living Trust / Trust Documents',
    desc: `A living trust is a powerful estate planning tool that allows your assets to pass to your beneficiaries without going through probate. I'm experienced in notarizing full trust packages and can handle multi-document signings at your home or office. Your estate planning attorney will typically prepare the documents — I take care of the notarization.`,
  },
  {
    title: 'Certification of Trust',
    desc: `A certification of trust is an abbreviated document that confirms the existence of a trust and the trustee's authority, without revealing all the details of the full trust agreement. It's commonly required by banks, title companies, and financial institutions. I can notarize your certification of trust quickly and confidentially.`,
  },
  {
    title: 'Affidavits',
    desc: `An affidavit is a written sworn statement used in a wide variety of legal and personal situations — from court proceedings to financial institutions to government agencies. I'll administer your oath and notarize your affidavit so it's ready for official use. I can meet you at your home, office, or any convenient location.`,
  },
  {
    title: 'Divorce Documents',
    desc: `Divorce paperwork often requires notarized signatures from one or both parties — including settlement agreements, property transfers, and other related documents. I can handle your divorce-related notarizations discreetly and professionally, with full respect for the sensitivity of the situation.`,
  },
  {
    title: 'Separation Agreement',
    desc: `A separation agreement outlines the terms agreed upon by separating parties, covering property, finances, and often custody arrangements. I can notarize your separation agreement at a time and place that minimizes stress. Your document should be fully completed and reviewed by your attorney before the appointment.`,
  },
  {
    title: 'Settlement Agreement',
    desc: `Settlement agreements are legally binding documents that resolve disputes outside of court. I'll notarize your settlement agreement with precision, ensuring all signatures are properly witnessed and certified. I'm available for same-day and after-hours appointments when timing is critical.`,
  },
  {
    title: 'Custody / Parenting Documents',
    desc: `Parenting plans, custody agreements, and other child-related legal documents often require notarization to be official. I handle these signings with complete discretion and care. Bring your completed documents and a valid photo ID and I'll take care of the rest.`,
  },
  {
    title: 'Pre-Nuptial / Post-Nuptial Agreement',
    desc: `Prenuptial and postnuptial agreements require both parties to sign before a notary to be legally enforceable. I'll handle your signing professionally and confidentially, ensuring the process meets your state's requirements. Your attorney should review the document before your appointment.`,
  },
  {
    title: 'Room Rental Agreements',
    desc: `Notarizing a room rental or lease agreement adds an extra layer of legal protection for both landlords and tenants. I'll take care of this quickly and conveniently at your location of choice — no office visit required.`,
  },
  {
    title: 'Promissory Notes',
    desc: `A promissory note is a written promise to repay a loan under specified terms. Having it notarized adds credibility and makes it easier to enforce if a dispute arises. I can notarize your promissory note at your home, office, or any convenient meeting spot.`,
  },
  {
    title: 'Debt Settlement / Repayment Agreements',
    desc: `Debt settlement and repayment agreements document an arrangement between a creditor and debtor — and notarizing them provides an added layer of protection for both parties. I'll handle your signing efficiently and confidentially.`,
  },
  {
    title: 'General Legal Documents',
    desc: `Have a legal document that needs notarizing and isn't on this list? I can notarize a wide variety of documents for individuals, businesses, and legal professionals. Reach out with your specific needs and I'll confirm whether I can help.`,
  },
  {
    title: 'Adoption Documents',
    desc: `Adoption paperwork involves a range of legal documents that must be carefully executed and notarized. I handle adoption-related signings with the care and sensitivity this life milestone deserves, at your home, your attorney's office, or wherever works best for your family.`,
  },
  {
    title: 'Domestic Partnership Documents',
    desc: `Domestic partnership agreements and related documents often require notarization to be legally recognized. I'll notarize your documents discreetly and professionally. Please ensure your documents are fully completed before your appointment.`,
  },
  {
    title: 'Name Change Forms',
    desc: `Whether you're changing your name after marriage, divorce, or through a legal court order, your supporting documents may require notarization. I'll handle your paperwork promptly so you can move forward with updating your records without delay.`,
  },
  {
    title: 'School Documents / Field Trip Forms',
    desc: `Schools and educational institutions regularly require notarized signatures on enrollment forms, field trip permission slips, and other student records. I can notarize these quickly at your home or any convenient location — including same-day appointments when you're in a time crunch.`,
  },
  {
    title: 'Car Title / Vehicle Title Transfer',
    featured: true,
    desc: `Transferring a vehicle title requires notarization in many states. I'll notarize your car title or vehicle transfer documents correctly the first time so your DMV process goes smoothly. I can meet you wherever works best — your home, your office, or a public spot like a library or coffee shop.`,
  },
  {
    title: 'Bill of Sale',
    desc: `A notarized bill of sale provides documented proof of ownership transfer for vehicles, personal property, or other assets. I'll make sure your document is properly signed and notarized, giving both buyer and seller peace of mind. I'm available for quick, convenient appointments at your location.`,
  },
  {
    title: 'DMV Documents',
    desc: `Many DMV-related documents require notarized signatures, including title transfers, lien releases, and registration paperwork. I'll handle these efficiently at your location so you're prepared for your DMV visit. Bring your completed forms and a valid photo ID.`,
  },
  {
    title: 'Impound Vehicle Release',
    desc: `Releasing an impounded vehicle often requires notarized documentation to be processed. I can handle this quickly at your location of choice so you can get back on the road without unnecessary delays.`,
  },
  {
    title: 'Auto Dealer Forms',
    desc: `Car dealerships and private sellers frequently need notarized signatures on vehicle purchase contracts, title paperwork, and DMV forms. I work with both individuals and dealerships, providing fast and accurate notarizations at your location.`,
  },
  {
    title: 'Passport Application (DS-3053 / Minor Consent)',
    desc: `When a minor needs a passport and one parent cannot appear in person, Form DS-3053 (Statement of Consent) must be notarized. I'll complete this notarization quickly so your child's application isn't delayed. Bring the completed DS-3053 form and your valid government-issued photo ID to your appointment.`,
  },
  {
    title: 'Minor Travel Authorization',
    desc: `Allowing a minor to travel internationally without both parents typically requires a notarized travel consent letter. I'll notarize this document at your convenience so your child's trip can proceed without issues at the border. Please ensure the letter is fully completed before your appointment.`,
  },
  {
    title: 'Identity Verification Affidavit',
    desc: `An identity verification affidavit is a sworn statement confirming your identity — commonly required by employers, financial institutions, and government agencies. I'll administer your oath and complete the notarization so your affidavit is ready for submission.`,
  },
  {
    title: 'International Travel Affidavit',
    desc: `International travel affidavits confirm specific facts about travel plans, custody arrangements, or parental consent for a minor to travel abroad. I'll notarize your affidavit accurately so it's accepted by airlines, border agents, and foreign authorities.`,
  },
  {
    title: 'I-9 Employment Verification',
    desc: `Employers are required by federal law to verify the identity and work authorization of every new hire using Form I-9. I can serve as an authorized representative to complete this verification on behalf of your business — especially useful for remote employees who can't come into the office. I'll ensure the form is completed accurately to keep your business in compliance.`,
  },
  {
    title: 'Business / Corporate Documents',
    desc: `From LLC operating agreements and articles of incorporation to corporate resolutions and partnership agreements, business documents frequently require notarized signatures. I'm experienced with a wide range of business paperwork and can accommodate group signings at your office or a location that works for your team.`,
  },
  {
    title: 'Vendor / Partnership Agreements',
    desc: `Business contracts, vendor agreements, and partnership documents carry more legal weight when properly notarized. I'll handle your agreements at your office or any convenient location, on a schedule that works for your team.`,
  },
  {
    title: 'Signature Authority Acknowledgements',
    desc: `A signature authority acknowledgement confirms that the person signing a document is authorized to do so on behalf of an organization. I'll complete this notarization accurately so your document holds up with banks, title companies, and other institutions.`,
  },
  {
    title: 'Banking Authorization Forms / Signature Cards',
    desc: `Banks and financial institutions frequently require notarized signature cards and authorization forms to establish accounts or add account holders. I can notarize these documents at your location so your banking transactions stay on track without a branch visit.`,
  },
  {
    title: '401K Spousal Consent Forms',
    desc: `Many retirement plans require a notarized spousal consent form before funds can be distributed or beneficiary changes can take effect. I'll complete this notarization quickly and conveniently — often in just a few minutes at your home or office.`,
  },
  {
    title: 'Insurance Forms',
    desc: `Certain insurance documents — including claims, beneficiary designations, and coverage authorizations — require notarized signatures to be processed. I can notarize your insurance paperwork at your location with fast turnaround.`,
  },
  {
    title: 'Hospital / Bedside Notarizations',
    featured: true,
    desc: `When a patient needs documents notarized and can't leave the hospital, I come to them. I handle bedside notarizations with care, compassion, and discretion — understanding that timing is often critical in these situations. Please call ahead so I can coordinate with nursing staff and arrive fully prepared.`,
  },
  {
    title: 'Prison / Jail Notarizations',
    desc: `I'm available to provide notary services at correctional facilities for incarcerated individuals who need documents notarized. I'll coordinate with facility staff in advance to ensure a smooth visit. Please contact me with the facility name and location so I can make the necessary arrangements.`,
  },
  {
    title: 'Care Facility / Nursing Home Notarizations',
    desc: `Residents of assisted living facilities, nursing homes, and memory care communities often need documents notarized for estate planning, powers of attorney, and other important matters. I come directly to the facility and work respectfully with both residents and staff. Please note that I will assess the signer's awareness and willingness to sign at the time of the appointment.`,
  },
];

function slugify(str) {
  return str
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[/()]/g, ' ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

// Common documents / situations per service, keyed by slug. Adds unique,
// keyword-rich content to each /services/[slug] page (so they aren't thin).
const USES = {
  'acknowledgment': ['Deeds & property transfers', 'Powers of attorney', 'Loan & mortgage documents', 'Contracts & agreements'],
  'jurat': ['Affidavits', 'Sworn declarations', 'Court filings', 'Depositions'],
  'oath-affirmation': ['Depositions', 'Court proceedings', 'Official verbal statements', 'Attestations without a signature'],
  'certified-copies-copy-certification': ['Passports & IDs', 'Diplomas & transcripts', 'Business records', 'Other personal documents'],
  'real-estate-documents-general': ['Closing disclosures', 'Purchase & sale agreements', 'Deeds & transfers', 'Refinance paperwork'],
  'hoa-documents': ['Transfer paperwork', 'Resale certificates', 'Governing agreements', 'Board resolutions'],
  'easements-and-right-of-way-agreements': ['Utility easements', 'Access & right-of-way grants', 'Shared-driveway agreements', 'Documents for county recording'],
  'owner-affidavit': ['Title company closings', 'Lender requirements', 'Property-fact statements', 'Gap & survey affidavits'],
  'power-of-attorney-financial': ['Banking & investments', 'Property management', 'Bill payment & benefits', 'Elder-care arrangements'],
  'power-of-attorney-medical-healthcare': ['Healthcare decision-making', 'Hospital pre-admission', 'Advance care planning', 'Caregiver authorization'],
  'living-will-advance-directive': ['End-of-life care wishes', 'Hospital & hospice planning', 'DNR-related paperwork', 'Estate planning packages'],
  'last-will-and-testament': ['Will signings', 'Self-proving affidavits', 'Witness coordination', 'Estate planning packages'],
  'living-trust-trust-documents': ['Trust signings', 'Pour-over wills', 'Trust funding documents', 'Multi-document estate packages'],
  'certification-of-trust': ['Bank account setup', 'Title company requests', 'Investment accounts', 'Property transactions'],
  'affidavits': ['Court proceedings', 'Financial institutions', 'Government agencies', 'Insurance claims'],
  'divorce-documents': ['Settlement agreements', 'Property transfers', 'Quitclaim deeds', 'Related court filings'],
  'separation-agreement': ['Property division', 'Financial terms', 'Custody arrangements', 'Signed before filing'],
  'settlement-agreement': ['Dispute resolutions', 'Release of claims', 'Out-of-court settlements', 'Same-day signings'],
  'custody-parenting-documents': ['Parenting plans', 'Custody agreements', 'Guardianship forms', 'Child-related consents'],
  'pre-nuptial-post-nuptial-agreement': ['Prenups before marriage', 'Postnups after marriage', 'Both-party signings', 'Attorney-prepared documents'],
  'room-rental-agreements': ['Room & roommate agreements', 'Lease addenda', 'Landlord-tenant protection', 'At-your-location signings'],
  'promissory-notes': ['Personal loans', 'Business loans', 'Family lending', 'Repayment terms'],
  'debt-settlement-repayment-agreements': ['Creditor-debtor arrangements', 'Payment plans', 'Settlement terms', 'Signed acknowledgments'],
  'general-legal-documents': ['Miscellaneous legal paperwork', 'Business & personal documents', 'Attorney-referred signings', 'Documents not otherwise listed'],
  'adoption-documents': ['Consent forms', 'Placement paperwork', 'Home-study documents', 'Attorney-prepared filings'],
  'domestic-partnership-documents': ['Partnership agreements', 'Affidavits of partnership', 'Benefits paperwork', 'Related legal forms'],
  'name-change-forms': ['Marriage name changes', 'Divorce name changes', 'Court-ordered changes', 'Supporting affidavits'],
  'school-documents-field-trip-forms': ['Enrollment forms', 'Field trip permissions', 'Guardianship & consent', 'Student records'],
  'car-title-vehicle-title-transfer': ['Private vehicle sales', 'Title transfers', 'Gifted vehicles', 'DMV submissions'],
  'bill-of-sale': ['Vehicle sales', 'Personal property sales', 'Proof of ownership transfer', 'Buyer & seller records'],
  'dmv-documents': ['Title transfers', 'Lien releases', 'Registration paperwork', 'Vehicle-related affidavits'],
  'impound-vehicle-release': ['Impound lot releases', 'Owner authorization', 'Release documentation', 'Fast at-location signings'],
  'auto-dealer-forms': ['Purchase contracts', 'Title paperwork', 'DMV forms', 'Dealer & buyer signings'],
  'passport-application-ds-3053-minor-consent': ['Minor passport consent', 'When one parent is absent', 'DS-3053 statements', 'Travel documentation'],
  'minor-travel-authorization': ['International travel consent', 'When a parent is absent', 'Border & airline requirements', 'Guardian authorizations'],
  'identity-verification-affidavit': ['Employment verification', 'Financial institutions', 'Government agencies', 'Sworn identity statements'],
  'international-travel-affidavit': ['Parental travel consent', 'Custody confirmation', 'Airline & border acceptance', 'Foreign authority requirements'],
  'i-9-employment-verification': ['New-hire verification', 'Remote employees', 'Authorized representative service', 'Federal I-9 compliance'],
  'business-corporate-documents': ['Operating agreements', 'Articles of incorporation', 'Corporate resolutions', 'Partnership agreements'],
  'vendor-partnership-agreements': ['Vendor contracts', 'Partnership documents', 'Service agreements', 'On-site team signings'],
  'signature-authority-acknowledgements': ['Authorized-signer confirmations', 'Bank & title requirements', 'Corporate authority', 'Institutional acceptance'],
  'banking-authorization-forms-signature-cards': ['Account setup', 'Adding account holders', 'Signature cards', 'Authorization forms'],
  '401k-spousal-consent-forms': ['Retirement distributions', 'Beneficiary changes', 'Spousal consent', 'Quick at-home signings'],
  'insurance-forms': ['Claims', 'Beneficiary designations', 'Coverage authorizations', 'Policy paperwork'],
  'hospital-bedside-notarizations': ['Patient powers of attorney', 'Advance directives', 'Time-sensitive signings', 'Coordinated with nursing staff'],
  'prison-jail-notarizations': ['Incarcerated individuals', 'Legal & personal documents', 'Facility-coordinated visits', 'Powers of attorney'],
  'care-facility-nursing-home-notarizations': ['Estate planning documents', 'Powers of attorney', 'Resident document needs', 'Staff-coordinated visits'],
};

// Per-service SEO title + meta description, keyed by slug. Tuned to how people
// actually search (from Search Console): "{X} notary", "notary for {X}",
// "near me", "mobile". Page titles get " | ML Notary Services" appended by the
// layout template. Fallback below covers any slug not listed here.
const SEO = {
  "acknowledgment": { title: "Notary Acknowledgment in Spokane, WA", desc: "Need a document acknowledged by a notary in Spokane? We verify ID and witness signatures on deeds, POAs, loan docs, and contracts — mobile, we come to you." },
  "jurat": { title: "Jurat Notary in Spokane, WA", desc: "Jurat notary in Spokane — we administer the oath and complete the certificate for affidavits, sworn statements, and court filings. Mobile; we come to you." },
  "oath-affirmation": { title: "Oath & Affirmation Notary in Spokane, WA", desc: "Need a notary to administer an oath or affirmation in Spokane? For depositions, court matters, and official statements. Mobile service; we come to you." },
  "certified-copies-copy-certification": { title: "Certified Copy Notary in Spokane, WA", desc: "Certified copy notary in Spokane — we certify true copies of passports, diplomas, and records where state law allows. Mobile; we come to you." },
  "real-estate-documents-general": { title: "Real Estate Notary in Spokane, WA", desc: "Mobile real estate notary in Spokane — closing disclosures, purchase agreements, deeds, and transfers. We come to you at home, your office, or a public spot." },
  "hoa-documents": { title: "HOA Document Notary in Spokane, WA", desc: "Notary for HOA documents in Spokane — transfer paperwork, resale certificates, and governing agreements. Fast and mobile; we come to you." },
  "easements-and-right-of-way-agreements": { title: "Easement Notary in Spokane, WA", desc: "Notary for easements and right-of-way agreements in Spokane, ready for county recording. Mobile service — we come to you." },
  "owner-affidavit": { title: "Owner Affidavit Notary in Spokane, WA", desc: "Notary for owner affidavits in Spokane — often required at closing by title companies and lenders. We administer the oath and come to you." },
  "power-of-attorney-financial": { title: "Financial POA Notary in Spokane, WA", desc: "Notary for a financial power of attorney in Spokane. We notarize carefully and come to you — home, office, hospital, or care facility." },
  "power-of-attorney-medical-healthcare": { title: "Medical POA Notary in Spokane, WA", desc: "Notary for a medical or healthcare power of attorney in Spokane. We come to you — home, hospital, or care facility — with care and discretion." },
  "living-will-advance-directive": { title: "Living Will Notary in Spokane, WA", desc: "Mobile notary for a living will or advance directive in Spokane. We notarize your care wishes professionally — we come to you." },
  "last-will-and-testament": { title: "Last Will Notary in Spokane, WA", desc: "Need a will notarized in Spokane? We notarize the signatures on your last will and testament, mobile — we come to you. (We don't draft wills.)" },
  "living-trust-trust-documents": { title: "Living Trust Notary in Spokane, WA", desc: "Mobile notary for living trusts and full trust packages in Spokane. We handle multi-document signings at your home or office — we come to you." },
  "certification-of-trust": { title: "Certification of Trust Notary — Spokane", desc: "Notary for a certification of trust in Spokane — commonly required by banks and title companies. Quick and confidential; we come to you." },
  "affidavits": { title: "Affidavit Notary in Spokane, WA", desc: "Mobile notary for affidavits in Spokane — for court, banks, and government agencies. We administer the oath and come to you." },
  "divorce-documents": { title: "Divorce Document Notary in Spokane, WA", desc: "Notary for divorce papers in Spokane — settlement agreements, property transfers, and related documents. Discreet and mobile; we come to you." },
  "separation-agreement": { title: "Separation Agreement Notary — Spokane", desc: "Notary for a separation agreement in Spokane, at a time and place that minimizes stress. Mobile; we come to you. Have your document attorney-reviewed." },
  "settlement-agreement": { title: "Settlement Agreement Notary — Spokane", desc: "Notary for settlement agreements in Spokane — same-day and after-hours available when timing is critical. Mobile; we come to you." },
  "custody-parenting-documents": { title: "Custody & Parenting Notary in Spokane", desc: "Notary for custody agreements and parenting plans in Spokane. Handled with discretion and care — mobile, we come to you." },
  "pre-nuptial-post-nuptial-agreement": { title: "Prenup & Postnup Notary in Spokane", desc: "Notary for prenuptial and postnuptial agreements in Spokane — both parties sign before a notary. Professional and confidential; we come to you." },
  "room-rental-agreements": { title: "Rental Agreement Notary in Spokane, WA", desc: "Notary for room rental and lease agreements in Spokane — protection for landlords and tenants. Mobile; we come to you, no office visit." },
  "promissory-notes": { title: "Promissory Note Notary in Spokane, WA", desc: "Notary for promissory notes in Spokane — adds credibility and makes your loan easier to enforce. We come to you at home, office, or a public spot." },
  "debt-settlement-repayment-agreements": { title: "Debt Agreement Notary in Spokane, WA", desc: "Notary for debt settlement and repayment agreements in Spokane — protection for both parties. Efficient and confidential; we come to you." },
  "general-legal-documents": { title: "Legal Document Notary in Spokane, WA", desc: "Mobile notary for legal documents in Spokane — for individuals, businesses, and attorneys. Not sure if we can help? Just ask. We come to you." },
  "adoption-documents": { title: "Adoption Document Notary in Spokane", desc: "Notary for adoption paperwork in Spokane, handled with care. We come to you — home, your attorney's office, or wherever works for your family." },
  "domestic-partnership-documents": { title: "Domestic Partnership Notary — Spokane", desc: "Notary for domestic partnership agreements in Spokane. Discreet and professional; we come to you. Have your documents completed first." },
  "name-change-forms": { title: "Name Change Notary in Spokane, WA", desc: "Notary for name change forms in Spokane — after marriage, divorce, or a court order. Fast turnaround; we come to you." },
  "school-documents-field-trip-forms": { title: "School Form Notary in Spokane, WA", desc: "Notary for school and field trip forms in Spokane — enrollment, permission slips, and records. Same-day available; we come to you." },
  "car-title-vehicle-title-transfer": { title: "Car Title Notary in Spokane, WA", desc: "Notary for car title & vehicle transfers in Spokane. We notarize DMV title paperwork right the first time and come to you — home, office, or a public spot." },
  "bill-of-sale": { title: "Bill of Sale Notary in Spokane, WA", desc: "Notary for a bill of sale in Spokane — proof of ownership transfer for vehicles and property. Quick and convenient; we come to you." },
  "dmv-documents": { title: "DMV Document Notary in Spokane, WA", desc: "Notary for DMV documents in Spokane — title transfers, lien releases, and registration paperwork. We come to you so you're ready for the DMV." },
  "impound-vehicle-release": { title: "Impound Release Notary in Spokane, WA", desc: "Notary for impound vehicle release documents in Spokane — fast, so you can get back on the road. Mobile; we come to you." },
  "auto-dealer-forms": { title: "Auto Dealer Form Notary in Spokane", desc: "Notary for auto dealer and vehicle purchase forms in Spokane. We work with dealers and private sellers — accurate and mobile; we come to you." },
  "passport-application-ds-3053-minor-consent": { title: "DS-3053 Passport Notary in Spokane, WA", desc: "Notary for Form DS-3053 (minor passport consent) in Spokane when a parent can't appear. Quick so the application isn't delayed — we come to you." },
  "minor-travel-authorization": { title: "Minor Travel Consent Notary — Spokane", desc: "Notary for a minor travel consent letter in Spokane — accepted by airlines and border agents. Mobile; we come to you. Complete the letter first." },
  "identity-verification-affidavit": { title: "ID Verification Notary in Spokane, WA", desc: "Notary for an identity verification affidavit in Spokane — for employers, banks, and agencies. We administer the oath and come to you." },
  "international-travel-affidavit": { title: "Travel Affidavit Notary in Spokane, WA", desc: "Notary for international travel affidavits in Spokane — travel plans, custody, or parental consent for a minor. Accepted abroad; we come to you." },
  "i-9-employment-verification": { title: "I-9 Verification Notary in Spokane, WA", desc: "Authorized representative for I-9 employment verification in Spokane — great for remote hires. We complete the form accurately and come to you." },
  "business-corporate-documents": { title: "Business Document Notary in Spokane", desc: "Notary for business and corporate documents in Spokane — operating agreements, resolutions, and partnerships. Group signings at your office; we come to you." },
  "vendor-partnership-agreements": { title: "Partnership Agreement Notary — Spokane", desc: "Notary for vendor and partnership agreements in Spokane. We come to your office on a schedule that works for your team." },
  "signature-authority-acknowledgements": { title: "Signature Authority Notary — Spokane", desc: "Notary for signature authority acknowledgements in Spokane — confirms authority to sign for an organization. We come to you." },
  "banking-authorization-forms-signature-cards": { title: "Bank Form Notary in Spokane, WA", desc: "Notary for bank signature cards and authorization forms in Spokane — no branch visit needed. We come to you so your banking stays on track." },
  "401k-spousal-consent-forms": { title: "401(k) Spousal Consent Notary — Spokane", desc: "Notary for 401(k) spousal consent forms in Spokane — for distributions or beneficiary changes. A few minutes at home or office; we come to you." },
  "insurance-forms": { title: "Insurance Form Notary in Spokane, WA", desc: "Notary for insurance forms in Spokane — claims, beneficiary designations, and authorizations. Fast turnaround; we come to you." },
  "hospital-bedside-notarizations": { title: "Hospital & Bedside Notary in Spokane", desc: "Mobile notary for hospital and bedside signings in Spokane — POAs and advance directives. We come to the hospital with care; please call ahead." },
  "prison-jail-notarizations": { title: "Jail & Prison Notary in Spokane, WA", desc: "Notary for jail and prison signings in Spokane — coordinated with facility staff in advance. Share the facility name and location to arrange a visit." },
  "care-facility-nursing-home-notarizations": { title: "Nursing Home Notary in Spokane, WA", desc: "Mobile notary for nursing homes and care facilities in Spokane — estate planning, POAs, and resident documents. Staff-coordinated; we come to the facility." },
};

// Per-service FAQs (top-demand pages), keyed by slug. Questions mirror real
// Search Console queries; answers emit FAQPage schema via <Faq>.
const FAQ = {
  "car-title-vehicle-title-transfer": [
    { q: "Where can I get a car title notarized in Spokane?", a: "We're a mobile notary — we come to you across the Spokane area (your home, your office, or a public spot like a library or coffee shop) and notarize your title on the spot. No bank branch or waiting in line." },
    { q: "Can the DMV notarize my car title?", a: "Generally no — Washington licensing offices don't provide notary services for title transfers. Bring your completed title to us and we'll notarize the signature so your transfer goes through smoothly." },
    { q: "What do I need to bring for a car title transfer?", a: "The title (filled out but not yet signed), a valid government-issued photo ID for each person signing, and any lien or bill-of-sale paperwork. Don't sign until we're together — we have to witness it." },
    { q: "Do both the buyer and seller need to be present?", a: "Only the person whose signature is being notarized needs to appear before the notary with ID. If both signatures need notarizing, both must be present — together or at separate appointments." },
  ],
  "real-estate-documents-general": [
    { q: "Can a regular notary notarize real estate documents?", a: "Yes. A commissioned Washington notary can notarize most real estate documents — deeds, affidavits, and transfer paperwork. Full loan signings are also available; just ask when you book." },
    { q: "Do you come to me for real estate signings?", a: "Yes — we're mobile and travel to your home, office, a title company, or a public meeting spot across the Spokane area, including evenings and weekends by appointment." },
    { q: "What should I bring to a real estate notarization?", a: "The documents (unsigned) and a valid, unexpired government-issued photo ID for every signer. If your lender or title company sent instructions, have those handy too." },
  ],
  "last-will-and-testament": [
    { q: "Where can I get a will notarized in Spokane?", a: "We come to you — your home, a care facility, or a public spot across the Spokane area — and notarize the signatures on your will. Many people prefer to sign at home with family present." },
    { q: "Can you notarize my will?", a: "We can notarize the required signatures (including a self-proving affidavit) to help your will be properly executed under Washington law. We don't draft wills or give legal advice — your document should be complete before we meet." },
    { q: "Do I need witnesses to sign my will?", a: "Washington wills typically require witnesses in addition to notarization of the self-proving affidavit. Please arrange your witnesses; we can notarize once everyone is present with valid photo ID." },
  ],
  "hospital-bedside-notarizations": [
    { q: "Do you come to the hospital to notarize documents?", a: "Yes — bedside and hospital notarizations are one of our most common requests. We come to the patient's room with care and discretion. Please reach out ahead of time so we can coordinate with nursing staff and arrive prepared." },
    { q: "What's needed for a hospital notarization?", a: "A valid, unexpired government-issued photo ID for the signer, the completed (unsigned) document, and a signer who is alert and able to communicate their wishes. We assess awareness and willingness at the appointment." },
    { q: "Can you notarize a power of attorney at the hospital?", a: "Yes — financial and medical powers of attorney and advance directives are frequently signed at the bedside. Timing is often critical, so reach out and we'll come as quickly as we can." },
  ],
  "divorce-documents": [
    { q: "Where can I notarize divorce papers in Spokane?", a: "We come to you — your home, office, or a public spot like a library or coffee shop — and notarize your divorce-related signatures discreetly. No courthouse or office visit required." },
    { q: "What divorce documents can you notarize?", a: "Settlement agreements, property transfers, quitclaim deeds, separation agreements, and other related paperwork. We witness and notarize signatures; we don't provide legal advice or prepare the documents." },
    { q: "Do both parties need to be there?", a: "Only the person whose signature is being notarized needs to appear with valid photo ID. If both parties' signatures need notarizing, both must be present — together or at separate appointments." },
  ],
  "name-change-forms": [
    { q: "Can a notary help with a name change in Spokane?", a: "Yes — we notarize the supporting documents for name changes after marriage, divorce, or a court order. We come to you so you can keep moving on updating your records." },
    { q: "What do I bring for a name change notarization?", a: "Your completed (unsigned) forms and a valid, unexpired government-issued photo ID. If your ID still shows your prior name, that's fine for the notarization itself." },
  ],
  "affidavits": [
    { q: "Where can I get an affidavit notarized in Spokane?", a: "We come to you anywhere in the Spokane area — home, office, or a public meeting spot — administer the oath, and notarize your affidavit so it's ready for official use." },
    { q: "What do I need for an affidavit?", a: "The completed (unsigned) affidavit and a valid, unexpired government-issued photo ID. You'll sign and swear to it in front of the notary." },
  ],
  "dmv-documents": [
    { q: "Can the DMV notarize my documents?", a: "Washington licensing offices generally don't notarize documents. Bring your completed DMV paperwork to us and we'll notarize it so you're ready for your visit." },
    { q: "Which DMV documents do you notarize?", a: "Title transfers, lien releases, registration paperwork, and vehicle-related affidavits. Bring the forms (unsigned) and a valid photo ID for each signer." },
  ],
  "bill-of-sale": [
    { q: "Where can I get a bill of sale notarized in Spokane?", a: "We come to you — home, office, or a public meeting spot — and notarize your bill of sale on the spot, giving both buyer and seller documented proof of the transfer." },
    { q: "Do both buyer and seller need to be present?", a: "Only the person whose signature is being notarized must appear with valid photo ID. If both signatures need notarizing, both must be present — together or separately." },
  ],
  "passport-application-ds-3053-minor-consent": [
    { q: "Where do I get Form DS-3053 notarized?", a: "We come to you across the Spokane area and notarize Form DS-3053 (Statement of Consent) when one parent can't appear in person for a child's passport — quick, so the application isn't delayed." },
    { q: "What do I bring for a DS-3053 notarization?", a: "The completed DS-3053 form (don't sign it until we're together) and your valid, unexpired government-issued photo ID. The consenting parent must sign before a notary." },
  ],
};

// Topical clusters for internal linking — a service's "Other services" links
// to its cluster-mates. Every slug belongs to exactly one cluster.
const CLUSTERS = [
  ['car-title-vehicle-title-transfer', 'bill-of-sale', 'dmv-documents', 'auto-dealer-forms', 'impound-vehicle-release'],
  ['last-will-and-testament', 'living-will-advance-directive', 'living-trust-trust-documents', 'certification-of-trust', 'power-of-attorney-financial', 'power-of-attorney-medical-healthcare'],
  ['hospital-bedside-notarizations', 'care-facility-nursing-home-notarizations', 'prison-jail-notarizations'],
  ['divorce-documents', 'separation-agreement', 'settlement-agreement', 'custody-parenting-documents', 'pre-nuptial-post-nuptial-agreement', 'name-change-forms', 'domestic-partnership-documents', 'adoption-documents'],
  ['real-estate-documents-general', 'owner-affidavit', 'easements-and-right-of-way-agreements', 'hoa-documents', 'room-rental-agreements'],
  ['promissory-notes', 'debt-settlement-repayment-agreements', '401k-spousal-consent-forms', 'banking-authorization-forms-signature-cards', 'insurance-forms'],
  ['business-corporate-documents', 'vendor-partnership-agreements', 'signature-authority-acknowledgements', 'i-9-employment-verification'],
  ['passport-application-ds-3053-minor-consent', 'minor-travel-authorization', 'international-travel-affidavit', 'identity-verification-affidavit', 'certified-copies-copy-certification', 'school-documents-field-trip-forms'],
  ['acknowledgment', 'jurat', 'oath-affirmation', 'affidavits', 'general-legal-documents'],
];
const SLUG_CLUSTER = {};
CLUSTERS.forEach((group) => group.forEach((sl) => { SLUG_CLUSTER[sl] = group; }));

// Each service gets a URL slug, its common-uses list, SEO fields, FAQs, and
// its related (cluster-mate) slugs for internal linking.
export const NOTARY_SERVICES = RAW_SERVICES.map((s) => {
  const slug = slugify(s.title);
  const seo = SEO[slug] || {};
  return {
    ...s, slug,
    uses: USES[slug] || [],
    metaTitle: seo.title,
    metaDesc: seo.desc,
    faq: FAQ[slug] || [],
    relatedSlugs: (SLUG_CLUSTER[slug] || []).filter((x) => x !== slug),
  };
});

// The curated subset shown on the homepage (full list lives on /services).
export const FEATURED_SERVICES = NOTARY_SERVICES.filter((s) => s.featured);

export function getService(slug) {
  return NOTARY_SERVICES.find((s) => s.slug === slug) || null;
}
