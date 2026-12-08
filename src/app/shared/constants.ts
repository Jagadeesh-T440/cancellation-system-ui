export const API_CONST_SUCCESS = 'success';

  export const FORM_LABELS_BY_SERVICE: {[key: string]: string} = {
    'New registrations' : 'Proof of Form-3 New Registration',
    'Alien New Registration' : 'Proof of Form-4 Alien New Registration',
    'Renewal of card': 'Proof of Form-9 Renewal',
    'Lost/ Replacement of card': 'Proof of Form-11 Replacement',
    'Renewal of Alien': 'Proof of Form-10 Renewal of Alien',
    'Alien Replacement': 'Proof of Form-11 Replacement',
    'Change of Particulars': 'Proof of Form-1/1A COP',
    'GetFirst ID': 'Proof of Form-7A GetFirst ID'
  }


  export const TITLE_MAP: { [key: string]: string[] } = {
    proofOfPhysicalApplicationForm: ['Physical Application Form'],
    proofOfAbandonment: ['Police Report'],
    proofOfException: ['Expetion Photo'],
    proofOfPayment: ['Payment Slip'],
    proofOfRelationship: ['LC 1 Recommendation Letter', 'Immunization Card', 'Mother National ID Card', 'Father National ID Card', 'Guardian introduction letter', 'Guardian National ID Card'],
    proofOfCitizenship: ['LC 1 Recommendation Letter', 'Notification Of Birth Record', 'Passport Document', 'Mother National ID Card', 'Certificate of Dual Citizenship', 'Father National ID Card', 'Relative National ID Card', 'Guardian National ID Card', 'Birth Certificate', 'Tax Document', 'Previous Immigration records', 'National Id', 'Previous passports of self, parents, or grandparents', 'Copies of birth certificates of self parents or grandparents', 'Naturalization Certificate of self parents', 'Certificate of Citizenship by Naturalization', 'Certificate of Citizenship by Registration'],
    proofOfLegalDOcuments: [],
    proofOfIdentity: ['Mother National ID Card', 'Father National ID Card', 'Passport Document', 'Relative National ID Card', 'Guardian National ID Card', 'Photo identification cards issued by the Government', 'Medical card issued by the State Govt', 'Voter Identification card', 'Driving licence of the applicant', 'Expired Card'
      ],
    proofOfAddress: ['Birth Document', 'Passport Document', 'LC 1 Recommendation Letter', 'Mother National ID Card', 'Certificate of Relationship', 'Guardian introduction letter', 'Birth Certificate', 'Certificate of Citizenship by Naturalization', 'Address Of Residence Diaspora', 'Guardian National ID Card'],
    proofOfReplacement: ['Police Letter', 'Damaged Card', 'CID Report'],
    proofOfBirth: ['Immunization Card', 'Notification Of Birth Record', 'Birth Certificate'],
    proofOfOtherSupportingdocumentIssuedbyGovt: ['Court Report', 'Welfare and Family', 'Passport Document', 'Voter Card', 'Driving Permit', 'Care Order', 'Probation report', 'Birth Certificate', 'Academic Documents', 'Marriage certificate or Divorce Decree', 'Certified copy of DNA test results', 'Court Order', 'Parent National ID'],
    proofOfOtherSupportingDocuments: ['Previous Immigration records', 'Baptism Card', 'Any other relevant Documents', 'Certificate of Marriage'],
    applicantProofOfSignature: [],
    introducerProofOfSignature: [],
    proofOfRegistration: [],
    proofOfAdoption: ['Police Report'],
    proofOfChangeOfParticulars: [],
    proofOfDeclarant: ['Declarant National ID Card'],
    proofOfLegalDeepPoll: ['Deed Poll'],
    proofOfLegalGazzette: ['Gazzette'],
    proofOfLegalStatutoryDeclaration: [],
    proofOfModificationConsent: ['Modification Consent Form'],
    proofOfIntroducerSignature: ['Introducer Signature'],
    proofOfCourtOrder: ['Court Order'],
    proofOfLoss:['Police Report'],
    proofOfNationalId:['National Id'],
    proofOfLC1Letter: ['LC 1 Letter'],
    proofOfDamaged: ['Damaged Card']
  };
  // Define the mappings for categories and titles based on service and service type
export const SERVICE_CATEGORY_MAP: { [key: string]: { [key: string]: string[] } } = {
  'New registrations': {
    'Registration of citizens by birth': ['proofOfCitizenship', 'proofOfAddress', 'proofOfBirth',
       'proofOfOtherSupportingdocumentIssuedbyGovt', 'proofOfOtherSupportingDocuments'],
    'Citizenship under the Article 9': ['proofOfCitizenship', 'proofOfBirth',
      'proofOfOtherSupportingDocuments', 'proofOfLegalStatutoryDeclaration'],
    'Registration of Citizens by Naturalization': ['proofOfCitizenship', 'proofOfBirth',
       'proofOfOtherSupportingdocumentIssuedbyGovt'],
    'Registration of Citizens by Registration': ['proofOfCitizenship', 'proofOfBirth',
       'proofOfOtherSupportingdocumentIssuedbyGovt'],
    'Registration of Dual Citizens': ['proofOfCitizenship', 'proofOfAddress', 'proofOfBirth',
       'proofOfOtherSupportingdocumentIssuedbyGovt', 'proofOfOtherSupportingDocuments'],
    'Registration of child citizen': ['proofOfCitizenship', 'proofOfAddress', 'proofOfBirth',
       'proofOfOtherSupportingdocumentIssuedbyGovt', 'proofOfOtherSupportingDocuments'],
    'Registration of foundlings': ['proofOfAbandonment', 'proofOfAddress', 'proofOfBirth',
          'proofOfOtherSupportingdocumentIssuedbyGovt'],
     'Alien New Registration': ['proofOfImmigrationFacility', 'proofOfPassportCopy', 'proofOfPayment', 'proofOfPrinciplePassport']
  },
  'Renewal of card': {
    'Renewal of a card': ['proofOfCitizenship', 'proofOfAddress'],
    'Replacement of a card': [''],
    'Renewal of Alien': ['proofOfImmigrationFacility','proofOfPassportCopy','proofOfPayment','proofOfPhysicalApplicationForm','proofOfPrinciplePassport']

  },
  'Lost/ Replacement of card': {
    'Lost/ Replacement of card': ['proofOfPhysicalApplicationForm', 'proofOfAbandonment', 'proofOfLoss', 'proofOfDamaged', 'proofOfNationalId']
  },
  'Replacement of card': {
    'Alien Replacement': ['proofOfImmigrationFacility','proofOfPassportCopy','proofOfPoliceLetter','proofOfPayment','proofOfAlienID','proofOfPhysicalApplicationForm']
  },
  'Deactivated':{
    'Alien Deactivated' : ['proofOfImmigrationFacility']
  },
  'Change of Particulars': {
    'addingName': ['proofOfNoticeOfIntension', 'proofOfDeedPoll', 'proofOfBirthCert', 'proofOfAcademic', 'proofOfPassport', 'proofOfVoters', 'proofOfDriving', 'proofOfBaptism', 'proofOfOtherRelevant'],
    'removingName': ['proofOfNoticeOfIntension', 'proofOfDeedPoll', 'proofOfBirthCert', 'proofOfAcademic', 'proofOfPassport', 'proofOfVoters', 'proofOfDriving', 'proofOfBaptism', 'proofOfOtherRelevant'],
    'changeOrderOfNames': ['proofOfStatutory', 'proofOfAll'],
    'completeChangeofName': ['proofOfNoticeOfIntension', 'proofOfDeedPoll', 'proofOfCID', 'proofOfInterpol', 'proofOfBirthCert', 'proofOfAcademic', 'proofOfPassport', 'proofOfVoters', 'proofOfDriving', 'proofOfBaptism', 'proofOfOtherRelevant'],
    'changeOfDateOfBirth': ['proofOfStatutory', 'proofOfCID', 'proofOfBirthCert', 'proofOfAcademic', 'proofOfPassport', 'proofOfVoters', 'proofOfDriving', 'proofOfLegalReport', 'proofOfBaptism'],
    'changeInPlaceOfResidence': ['proofOfLC1Letter'],
    'changeInPlaceOfBirth': ['proofOfStatutory', 'proofOfBirthNotification'],
    'changeInPlaceOfOrigin': ['proofOfStatutory','proofOfLC1Letter', 'proofOfBirthCert', 'proofOfBaptism', 'proofOfOtherSupporting'],
    'changeInCitizenshipType': ['proofOfStatutory', 'proofOfCbyReg', 'proofOfCbyNat', 'proofOfCbyDual'],
    'addSpouse': ['proofOfMarCert'],
    'removeSpouse': ['proofOfDecAbsolute'],
    'changeDetailsOfFather': ['proofOfBirthCertBeforeReg', 'proofOfCID', 'proofOfDNA', 'proofOfCourtOrder'],
    'changeDetailsOfMother': ['proofOfBirthCertBeforeReg', 'proofOfCID', 'proofOfDNA', 'proofOfCourtOrder'],
    'addingNamesFromPreviousCertorDoc':['proofOfStatutory', 'proofOfBAP'],
    'otherNameCorrections':['proofOfStatutory', 'proofOfAll'],
    'changeInGender':['proofOfStatutory', 'proofOfMedRep', 'proofOfAll']
  },
  'GetFirst ID': {
    'GetFirst ID': ['proofOfRegistration', 'proofOfOtherSupportingdocumentIssuedbyGovt', 
      'proofOfOtherSupportingDocuments']
  }
};

export const ALIEN_COP_CATEGORY_MAP: { [key: string]: string[] } = {
  addingName: ['proofOfPassport', 'proofOfAlienImmigrationFacility', 'proofOfAlienStatutoryDeclaration'],
  removingName: ['proofOfPassport', 'proofOfAlienImmigrationFacility', 'proofOfAlienStatutoryDeclaration'],
  changeOrderOfNames: ['proofOfPassport', 'proofOfAlienImmigrationFacility', 'proofOfAlienStatutoryDeclaration'],
  completeChangeofName: ['proofOfPassport', 'proofOfAlienImmigrationFacility', 'proofOfAlienStatutoryDeclaration'],
  changeOfDateOfBirth: ['proofOfPassport', 'proofOfAlienImmigrationFacility', 'proofOfAlienStatutoryDeclaration', 'proofOfBirthCert'],
  changeInPlaceOfBirth: ['proofOfPassport', 'proofOfAlienImmigrationFacility', 'proofOfAlienStatutoryDeclaration', 'proofOfBirthCert'],
  changeInPlaceOfResidence: ['proofOfAlienLCLetter'],
  otherNameCorrections: ['proofOfPassport', 'proofOfAlienImmigrationFacility', 'proofOfAlienStatutoryDeclaration'],
  changeInGender: ['proofOfPassport', 'proofOfAlienImmigrationFacility', 'proofOfAlienStatutoryDeclaration', 'proofOfBirthCert']
};

export const SERVICE_TITLE_MAP: { [key: string]: { [key: string]: { [key: string]: string[] } } } = {
  'New registrations': {
    'Registration of citizens by birth': {
      proofOfCitizenship: ['National ID of Parents/ Blood Relatives'],
      proofOfAddress: ['Local Council Letter'],
      proofOfBirth:['Birth Certificate'],
      proofOfOtherSupportingdocumentIssuedbyGovt:['Passport','Voters Card', 'Driving Permit'],
      proofOfOtherSupportingDocuments:['Baptism Card']
    },
    'Citizenship under the Article 9': {
      proofOfCitizenship: ['Previous Passports Details','Naturalization Certificate','Birth Certificates'],
      proofOfBirth:['Birth Certificate'],
      proofOfOtherSupportingDocuments:['Previous immigration records'],
      proofOfLegalStatutoryDeclaration:['Statutory Declaration']
    },
    'Registration of Citizens by Naturalization': {
      proofOfCitizenship: ['Certificate of Naturalization'],
      proofOfBirth:['Birth Certificate'],
      proofOfOtherSupportingdocumentIssuedbyGovt:['Passport']
    },
    'Registration of Citizens by Registration': {
      proofOfCitizenship: ['Certificate of Registration'],
      proofOfBirth:['Birth Certificate'],
      proofOfOtherSupportingdocumentIssuedbyGovt:['Passport']
    },
    'Registration of Dual Citizens': {
      proofOfCitizenship: ['Certificate of Dual Citizenship'],
      proofOfAddress: ['Local Council Letter'],
      proofOfBirth:['Birth Certificate'],
      proofOfOtherSupportingdocumentIssuedbyGovt:['Passport/s', 'Voters Card','Driving Permit'],
      proofOfOtherSupportingDocuments:['Baptism Card']
    },
    'Registration of child citizen': {
      proofOfCitizenship: ['National ID of Parents/ Blood Relatives'],
      proofOfAddress: ['Local Council Letter'],
      proofOfBirth:['Birth Certificate'],
      proofOfOtherSupportingdocumentIssuedbyGovt:['Passport'],
      proofOfOtherSupportingDocuments:['Baptism Card']
    },
    'Registration of foundlings': {
      proofOfAbandonment: ['Police Report'],
      proofOfAddress: ['Local Council Letter'],
      proofOfBirth:['Birth Certificate'],
      proofOfOtherSupportingdocumentIssuedbyGovt:['Care order', 'Probation report','Welfare and family court reports']
    },
    'Alien New Registration': {
      proofOfImmigrationFacility: ['Copy of Immigration Facility'],
      proofOfPassportCopy: ['Copy of Passport'],
      proofOfPayment:['Payment Receipt'],
      proofOfPrinciplePassport:['Copy of Principal\'s Passport']
    }
  },
  'Renewal of card': {
    'Renewal of a card': {
      proofOfAddress: ['Local Council Letter'],
      proofOfCitizenship:['National ID of Parents/ Blood Relatives']
    },
    'Replacement of a card': {
    },
    'Renewal of Alien': {
      proofOfImmigrationFacility: ['Copy of Immigration Facility'],
      proofOfPassportCopy: ['Copy of Passport'],
      proofOfPayment:['Payment Receipt'],
      proofOfPhysicalApplicationForm: ['Physical Application Form'],
      proofOfPrinciplePassport:['Copy of Principal\'s Passport']
    }
  },
  'Lost/ Replacement of card': {
    'Lost/ Replacement of card': {
      proofOfPhysicalApplicationForm: ['Physical Application Form'],
      proofOfLoss: ['Police Report'],
      proofOfNationalId:['National Id'],
      proofOfDamaged: ['Damaged Card']
      }
  },
  'Replacement of card': {
    'Alien Replacement': {
      proofOfImmigrationFacility: ['Copy of Immigration Facility'],
      proofOfPassportCopy: ['Copy of Passport'],
      proofOfPoliceLetter: ['Police Letter'],
      proofOfPayment:['Payment Receipt'],
      proofOfAlienID:['Copy of AIN Card'],
      proofOfPhysicalApplicationForm: ['Physical Application Form']
    }
  },
  'Deactivated':{
    'Alien Deactivated' : {
      proofOfImmigrationFacility: ['Copy of Immigration Facility']
    }
  },
  'Change of Particulars': {
    // Added individual mappings for each COP service type
    'addingName': {
      proofOfNoticeOfIntension: ['Notice of Intention to Change Name'],
      proofOfDeedPoll: ['Deed Poll Registered with URSB'],
      proofOfBirthCert: ['Birth Certificate'],
      proofOfAcademic: ['Academic Documents'],
      proofOfPassport: ['Passport'],
      proofOfVoters: ['Voters Card'],
      proofOfDriving: ['Driving Permit'],
      proofOfBaptism: ['Baptism Card'],
      proofOfOtherRelevant: ['Any other relevant docs'],
      
    },
    'removingName': {
      proofOfNoticeOfIntension: ['Notice of Intention to Change Name'],
      proofOfDeedPoll: ['Deed Poll Registered with URSB'],
      proofOfBirthCert: ['Birth Certificate'],
      proofOfAcademic: ['Academic Documents'],
      proofOfPassport: ['Passport'],
      proofOfVoters: ['Voters Card'],
      proofOfDriving: ['Driving Permit'],
      proofOfBaptism: ['Baptism Card'],
      proofOfOtherRelevant: ['Any other relevant docs'],
    },
    'changeOrderOfNames': {
      proofOfStatutory: ['Statutory Declaration'],
      proofOfAll: ['Passport/ Voters Card/ Driving Permit/ Baptism Card/ Other'] 
    },
    'completeChangeofName': {
      proofOfNoticeOfIntension: ['Notice of Intention to Change Name'],
      proofOfDeedPoll: ['Deed Poll Registered with URSB'],
      proofOfCID: ['CID Report'],
      proofOfInterpol: ['Interpol clearance'],
      proofOfBirthCert: ['Birth Certificate'],
      proofOfAcademic: ['Academic Documents'],
      proofOfPassport: ['Passport'],
      proofOfVoters: ['Voters Card'],
      proofOfDriving: ['Driving Permit'],
      proofOfBaptism: ['Baptism Card'],
      proofOfOtherRelevant: ['Any other relevant docs'],
    },
    'changeOfDateOfBirth': {
      proofOfStatutory: ['Statutory Declaration'],
      proofOfCID: ['CID Report'],
      proofOfBirthCert: ['Birth Certificate'],
      proofOfAcademic: ['Academic Documents'],
      proofOfPassport: ['Passport'],
      proofOfVoters: ['Voters Card'],
      proofOfDriving: ['Driving Permit'],
      proofOfLegalReport: ['Legal Report'],
      proofOfBaptism: ['Baptism Card']
    },
    'changeInPlaceOfResidence': {
      proofOfLC1Letter: ['Letter from LC 1 Chairperson']
    },
    'changeInPlaceOfBirth': {
      proofOfStatutory: ['Statutory Declaration'],
      proofOfBirthNotification: ['Birth Certificate / Notification Record'],
    },
    'changeInPlaceOfOrigin': {
      proofOfStatutory: ['Statutory Declaration'],
      proofOfLC1Letter: ['Letter from LC 1 Chairperson'],
      proofOfBirthCert: ['Birth Certificate'],
      proofOfBaptism: ['Baptism Card'],
      proofOfOtherSupporting: ['Any other supporting Documents']
    },
    'changeInCitizenshipType': {
      proofOfStatutory: ['Statutory Declaration'],
      proofOfCbyReg: ['Certificate of Citizenship by Registration'],
      proofOfCbyNat: ['Certificate of Citizenship by Naturalization'],
      proofOfCbyDual: ['Certificate of Dual Citizenship']   
    },
    'addSpouse': {
      proofOfMarCert: ['Certified copy of marriage certificate']
    },
    'removeSpouse': {
      proofOfDecAbsolute: ['Certified copy of decree absolute']
    },
    'changeDetailsOfFather': {
      proofOfBirthCertBeforeReg: ['DNA test results'],
      proofOfCID: ['CID Report'],
      proofOfDNA: ['DNA test results'],
      proofOfCourtOrder: ['Court Order']
    },
    'changeDetailsOfMother': {
      proofOfBirthCertBeforeReg: ['DNA test results'],
      proofOfCID: ['CID Report'],
      proofOfDNA: ['DNA test results'],
      proofOfCourtOrder: ['Court Order']
    },
    'addingNamesFromPreviousCertorDoc': {
      proofOfStatutory: ['Statutory Declaration'],
      proofOfBAP: ['Birth Certificate/ Acadamic Docs/ Passport']
    },
    'otherNameCorrections': {
      proofOfStatutory: ['Statutory Declaration'],
      proofOfAll: ['Passport/ Voters Card/ Driving Permit/ Baptism Card/ Other']
    },
    'changeInGender': {
      proofOfStatutory: ['Statutory Declaration'],
      proofOfMedRep: ['Medical Report'],
      proofOfAll: ['Passport/ Voters Card/ Driving Permit/ Baptism Card/ Other']
    },
    'Alien COP': {
      proofOfAlienImmigrationFacility: ['Immigration Facility Originally Submitted During Registration'],
      proofOfAlienStatutoryDeclaration: ['Statutory Declaration Explaining Error'],
      proofOfAlienLCLetter: ['LC Letter Confirming New Place of Residence']
    }
  },
  'GetFirst ID': {
    'GetFirst ID': {
      proofOfRegistration: ['National Identification Number of applicant'],
      proofOfOtherSupportingdocumentIssuedbyGovt: ['National ID of parent','Birth Certificate',
        'Academic Documents','Passport','Voters Card','Driving Permit'],
        proofOfOtherSupportingDocuments: ['Baptism Card ','Any other relevant Documents']

    }
  }
};
  export const NEW_REJECTION_CATEGORIES = [
    { value: 'Rejected due to evidence of non citizenship',  default: false},
    { value: 'Insufficient supporting documents to determine citizenship',  default: false},
    { value: 'Documents provided have inconsistent information',  default: false},
    { value: 'Documents not in required format ',  default: false},
    { value: 'Unsatisfactory CV Interview at Point of Registration ',  default: false},
    { value: 'Second register/application exists (May or may not have a NIN, stop listed)',  default: false},
    { value: 'Poorly scanned documents to enable decision',  default: false},
    { value: 'Fraudulent/Altered /doctored documents ',  default: false},
    { value: 'Other',  default: false}
  ];

  export const RENEWAL_REJECTION_CATEGORIES = [
    { value: 'Documents provided have inconsistent information', default: false},
    { value: 'Insufficient supporting documents ', default: false},
    { value: 'Documents not in required format (i.e SD exists but not registered)', default: false},
    { value: 'Poorly scanned documents to enable decision', default: false},
    { value: 'Fraudulent/Altered /doctored documents', default: false},
    { value: 'No payment receipt attached', default: false},
    { value: 'Payments used on previous unrelated application', default: false},
    { value: 'Payment lower than statutory fees', default: false},
    { value: 'Evidence of multiple changes in short period of time(Time should be specified)', default: false},
    { value: 'An existing record is stop listed', default: false},
    { value: 'Other ( Free Text)', default: false}
  ];

    export const COP_REJECTION_CATEGORIES = [
      { value: 'Documents provided have inconsistent information', default: false },
      { value: 'Insufficient supporting documents', default: false },
      { value: 'Documents not in required format (i.e SD exists but not registered)', default: false },
      { value: 'Poorly scanned documents to enable decision', default: false },
      { value: 'Fraudulent/Altered /doctored documents ', default: false },
      { value: 'No payment receipt attached', default: false },
      { value: 'Payments used on previous unrelated application', default: false },
      { value: 'Payment lower than statutory fees', default: false },
      { value: 'Evidence of multiple changes in short period of time(Time should be specified)', default: false },
      { value: 'An existing record is stop listed', default: false },
      { value: 'Correction Not Supported by Original Records', default: false },
      { value: 'Identity Not Established', default: false },
      { value: 'Confirmed Duplicate Registration', default: false },
      { value: 'Application Outside Alien COP Scope', default: false },
      { value: 'False or Misleading Information', default: false },
      { value: 'Other',  default: false}
    ];

  export const GETFIRSTID_REJECTION_CATEGORIES = [
    { value: 'Documents provided have inconsistent information', default: false },
    { value: 'Insufficient supporting documents', default: false },
    { value: 'Documents not in required format (i.e SD exists but not registered)', default: false },
    { value: 'Poorly scanned documents to enable decision', default: false },
    { value: 'Fraudulent/Altered /doctored documents ', default: false },
    { value: 'Evidence of multiple changes in short period of time(Time should be specified)', default: false },
    { value: 'An existing record is stop listed', default: false },
    { value: 'Other',  default: false}
  ];

  export const LR_REJECTION_CATEGORIES = [
    { value: 'Documents provided have inconsistent information', default: false },
    { value: 'Insufficient supporting documents', default: false },
    { value: 'Documents not in required format (i.e SD exists but not registered)', default: false },
    { value: 'Poorly scanned documents to enable decision', default: false },
    { value: 'Fraudulent/Altered /doctored documents ', default: false },
    { value: 'No payment receipt attached', default: false },
    { value: 'Payments used on previous unrelated application', default: false },
    { value: 'Payment lower than statutory fees', default: false },
    { value: 'Evidence of multiple changes in short period of time(Time should be specified)', default: false },
    { value: 'An existing record is stop listed', default: false },
    { value: 'Other',  default: false}
  ];

  export const DEACTIVATION_REJECTION_CATEGORIES = [
    { value: 'Documents provided have inconsistent information', default: false },
    { value: 'Poorly scanned documents to enable decision', default: false },
    { value: 'Fraudulent/Altered /doctored documents ', default: false },
    { value: 'Other ( Free Text)', default: false}
  ]
  
  export const NEW_ESCALATION_CATEGORIES = [
    { value: 'Suspected Non Citizen',  default: false},
    { value: 'Supporting documents look suspicious/forged/Altered',  default: false},
    { value: 'Inconsistent information on tribe of mother',  default: false},
    { value: 'Inconsistent information on clan of mother',  default: false},
    { value: 'Inconsistent information on tribe of father',  default: false},
    { value: 'Inconsistent information on clan of father',  default: false},
    { value: 'Inconsistent information on place of origin-Father',  default: false},
    { value: 'Inconsistent information on place of origin-Mother',  default: false},
    { value: 'Inconsistent information on place of origin-Blood Relative',  default: false},
    { value: 'Wrong citizenship category/Type',  default: false},
    { value: 'Applicant’s citizenship is stoplisted/blocked',  default: false},
    { value: 'Father/Mother is too young',  default: false},
    { value: 'Grandparents are too young',  default: false},
    { value: 'Different DOB/Age of mother on mother’s individual application',  default: false},
    { value: 'Different DOB/Age of father on father’s individual application',  default: false},
    { value: 'Different DOB/Age of blood relative on blood relative individual application',  default: false},
    { value: 'Attempting double registration',  default: false},
    { value: 'NIN has already been used to identify more than 20 people',  default: false},
    { value: 'Indigenous community not listed under Schedule 3',  default: false},
    { value: 'Missing Documentation',  default: false},
    { value: 'Insufficient Documentation',  default: false}
];

export const NEW_ESCALATION_CATEGORIES_FOR_OFFICER = [
  { value: 'Suspected Non Citizen',  default: false},
  { value: 'Supporting documents look suspicious/forged/Altered',  default: false},
  { value: 'Inconsistent information on tribe of mother',  default: false},
  { value: 'Inconsistent information on clan of mother',  default: false},
  { value: 'Inconsistent information on tribe of father',  default: false},
  { value: 'Inconsistent information on clan of father',  default: false},
  { value: 'Inconsistent information on place of origin-Father',  default: false},
  { value: 'Inconsistent information on place of origin-Mother',  default: false},
  { value: 'Inconsistent information on place of origin-Blood Relative',  default: false},
  { value: 'Wrong citizenship category/Type',  default: false},
  { value: 'Applicant’s citizenship is stoplisted/blocked',  default: false},
  { value: 'Father/Mother is too young',  default: false},
  { value: 'Grandparents are too young',  default: false},
  { value: 'Different DOB/Age of mother on mother’s individual application',  default: false},
  { value: 'Different DOB/Age of father on father’s individual application',  default: false},
  { value: 'Different DOB/Age of blood relative on blood relative individual application',  default: false},
  { value: 'Attempting double registration',  default: false},
  { value: 'NIN has already been used to identify more than 20 people',  default: false},
  { value: 'Indigenous community not listed under Schedule 3',  default: false},
  { value: 'Missing Documentation',  default: false},
  { value: 'Insufficient Documentation',  default: false}
];


export const RENEWAL_ESCALATION_CATEGORIES = [
  { value: 'Suspected Non Citizen',  default: false},
  { value: 'Supporting documents look suspicious/forged/Altered',  default: false},
  { value: 'Wrong citizenship category/Type',  default: false},
  { value: 'Applicant’s citizenship is stoplisted/blocked',  default: false},
  { value: 'Father is too young',  default: false},
  { value: 'Mother is too young',  default: false},
  { value: 'Additional Renewal application',  default: false},
  { value: 'Names are inconsistent with original application',  default: false},
  { value: 'Insufficient Documentation',  default: false},
  { value: 'Missing Documentation',  default: false}
];

export const RENEWAL_ESCALATION_CATEGORIES_FOR_OFFICER = [
  { value: 'Suspected Non Citizen',  default: false},
  { value: 'Supporting documents look suspicious/forged/Altered',  default: false},
  { value: 'Wrong citizenship category/Type',  default: false},
  { value: 'Applicant’s citizenship is stoplisted/blocked',  default: false},
  { value: 'Father is too young',  default: false},
  { value: 'Mother is too young',  default: false},
  { value: 'Additional Renewal application',  default: false},
  { value: 'Names are inconsistent with original application',  default: false},
  { value: 'Insufficient Documentation',  default: false}
];

export const GETFIRSTID_ESCALATION_CATEGORIES = [
  { value: 'Suspected Non Citizen',  default: false},
  { value: 'Supporting documents look suspicious/forged/Altered',  default: false},
  { value: 'Unsatisfactory Evidence of intended changes',  default: false},
  { value: 'Unauthorized Second Register Entry',  default: false},
  { value: 'Submission of falsified documents',  default: false},
  { value: 'Insufficient supporting Documents',  default: false}
];
export const LR_ESCALATION_CATEGORIES = [
  { value: 'Suspected Non Citizen',  default: false},
  { value: 'Supporting documents look suspicious/forged/Altered',  default: false},
  { value: 'Unsatisfactory Evidence of intended changes',  default: false},
  { value: 'Unauthorized Second Register Entry',  default: false},
  { value: 'Submission of falsified documents',  default: false},
  { value: 'Insufficient supporting Documents',  default: false}
];

export const COP_ESCALATION_CATEGORIES = [
  { value: 'Suspected Non Citizen',  default: false},
  { value: 'Supporting documents look suspicious/forged/Altered',  default: false},
  { value: 'Unsatisfactory Evidence of intended changes',  default: false},
  { value: 'Unauthorized Second Register Entry',  default: false},
  { value: 'Submission of falsified documents',  default: false},
  { value: 'Insufficient supporting Documents',  default: false},
  { value: 'Material Identity Discrepancies',  default: false},
  { value: 'Court Order or Pending Litigation',  default: false},
  { value: 'Significant Legal or Institutional Risk',  default: false},
  { value: 'Exceptional Case Requiring Executive Direction',  default: false}
];

  export const FILTERED_SERVICE_TYPES: { value: string; label: string }[] = [
    { value: 'Registration of citizens by birth', label: 'Registration of citizens by birth' },
    { value: 'Citizenship under the Article 9', label: 'Citizenship under the Article 9' },
    { value: 'Registration of Citizens by Naturalization', label: 'Registration of Citizens by Naturalization' },
    { value: 'Registration of Citizens by Registration', label: 'Registration of Citizens by Registration' },
    { value: 'Registration of Dual Citizens', label: 'Registration of Dual Citizens' },
    { value: 'Registration of citizens by birth', label: 'Registration of Child Citizens by birth' },
    { value: 'Registration of citizens by birth', label: 'Registration of Foundlings' },
    { value: 'Renewal of a card', label: 'Renewal of a card' },
    { value: 'Replacement of a card', label: 'Replacement of a card' },
    { value: 'Add Name', label: 'Adding a Name' },
    { value: 'Remove Name', label: 'Removing a name' },
    { value: 'Change Order of Names', label: 'Change of Order of Names' },
    { value: 'Complete Name Change', label: 'Complete Change of Name' },
    { value: 'Change DOB', label: 'Change of Data of Birth' },
    { value: 'Change DOB > 4 years', label: 'Change of Date of Birth > 4 years' },
    { value: 'Change Residence Adult', label: 'Change in place of Residence of Adult' },
    { value: 'Change Residence Child', label: 'Change in Place of Residence of Child' },
    { value: 'Change Birth Place Adult', label: 'Change in place of Birth of Adult' },
    { value: 'Change Birth Place Child', label: 'Change in Place of Birth of Child' },
    { value: 'Correct Origin Adult', label: 'Correction in place of Origin of Adult' },
    { value: 'Correct Origin Child', label: 'Correction in Place of Origin of Child' },
    { value: 'Change Citizenship Type', label: 'Change in citizenship type' },
    { value: 'Change Polling Station', label: 'Change in polling station' },
    { value: 'Add Spouse', label: 'Add a spouse' },
    { value: 'Remove Spouse', label: 'Remove a spouse' },
    { value: 'Change Father Details', label: 'Change the details of the father' },
    { value: 'Change Mother Details', label: 'Change the details of the mother' },
    { value: 'Correct NIN Error', label: 'Correction of error regarding NIN' }
  ]; // Holds the filtered service types

  export const SERVICES_WITH_TYPES = [
    {
      value: 'New registrations',
      label: 'New registrations',
      serviceTypes: [
        { value: 'Registration of citizens by birth', label: 'Registration of citizens by birth' },
        { value: 'Citizenship under the Article 9', label: 'Citizenship under the Article 9' },
        { value: 'Registration of Citizens by Naturalization', label: 'Registration of Citizens by Naturalization' },
        { value: 'Registration of Citizens by Registration', label: 'Registration of Citizens by Registration' },
        { value: 'Registration of Dual Citizens', label: 'Registration of Dual Citizens' }
      ]
    },
    {
      value: 'Renewal of card',
      label: 'Renewal of card',
      serviceTypes: [
        { value: 'Renewal of a card', label: 'Renewal of a card' },
      ]
    },
    {
      value: 'Lost/ Replacement of card',
      label: 'Lost/ Replacement of card',
      serviceTypes: [
        { value: 'Lost/ Replacement of card', label: 'Lost/ Replacement of card' }
      ]
    },
    {
      value: 'Change of Particulars',
      label: 'Change of Particulars',
      serviceTypes: [
        { value: 'Change of Particulars', label: 'Change of Particulars' },
        { value: 'Alien COP', label: 'Alien COP' }
        // { value: 'Add Name', label: 'Adding a Name' },
        // { value: 'Remove Name', label: 'Removing a name' },
        // { value: 'Change Order of Names', label: 'Change of Order of Names' },
        // { value: 'Complete Name Change', label: 'Complete Change of Name' },
        // { value: 'Change DOB', label: 'Change of Data of Birth' },
        // { value: 'Change DOB > 4 years', label: 'Change of Date of Birth > 4 years' },
        // { value: 'Change Residence Adult', label: 'Change in place of Residence of Adult' },
        // { value: 'Change Residence Child', label: 'Change in Place of Residence of Child' },
        // { value: 'Change Birth Place Adult', label: 'Change in place of Birth of Adult' },
        // { value: 'Change Birth Place Child', label: 'Change in Place of Birth of Child' },
        // { value: 'Correct Origin Adult', label: 'Correction in place of Origin of Adult' },
        // { value: 'Correct Origin Child', label: 'Correction in Place of Origin of Child' },
        // { value: 'Change Citizenship Type', label: 'Change in citizenship type' },
        // { value: 'Change Polling Station', label: 'Change in polling station' },
        // { value: 'Add Spouse', label: 'Add a spouse' },
        // { value: 'Remove Spouse', label: 'Remove a spouse' },
        // { value: 'Change Father Details', label: 'Change the details of the father' },
        // { value: 'Change Mother Details', label: 'Change the details of the mother' },
        // { value: 'Correct NIN Error', label: 'Correction of error regarding NIN' }
      ]
    },
    {
      value: 'GetFirst ID',
      label: 'GetFirst ID',
      serviceTypes: [
        { value: 'GetFirst ID', label: 'GetFirst ID' }
      ]
    },
    {
      value: 'Alien New Registration',
      label: 'Alien New Registration',
       serviceTypes: [
        { value: 'Alien New Registration', label: 'Alien New Registration' }
      ]
    },
     {
      value: 'Renewal of Alien',
      label: 'Renewal of Alien',
       serviceTypes: [
        { value: 'Renewal of Alien', label: 'Renewal of Alien' }
      ]
    },
     {
      value: 'Alien Replacement',
      label: 'Alien Replacement',
       serviceTypes: [
        { value: 'Alien Replacement', label: 'Alien Replacement' }
      ]
    },
  ];


  export const PERSONAL_INFO_FIELD_ORDER: string[] = [
  'fullname',
  'surname',
  'givenName',
  'otherNames',
  'maidenName',
  'previousName',
  'changeReasonNameChange',
  'otherNameCorrectionsReason',
  'changeReasonNameRemove',
  'otherchangeReasonNameChange',
  'dateOfBirth',
  'gender',
  'phone',
  'nonLocalPhone',
  'email',
  'applicantLivingStatus',
  'CountryCode',
  'nonLocalCountryCode',
  'homePhoneNumber',
  'highestLevelOfEducation',
  'otherHighestLevelOfEducation',
  'profession',
  'otherProfession',
  'occupation',
  'otherOccupation',
  'religion',
  'otherReligion',
  'disabilities',
  'otherDisability',
  'userServiceType',
  'userServiceTypeReplacement',
  'userService',
  'cardNumber',
  'UIN',
  'NIN',
  'preferredLang',
  'NINVerified',
  'updatedAt',
  'renewalNIN',
  'nextOfKinPhoneNumber',
  'ninExpiryDate',
  'applicantNationality',
  'applicantOtherNationality',
  'citizenshipCertificateNo',
  'foundLink',
  'drivingLicenceNumber',
  'taxIdentificationNumber'
];

export const RESIDENCE_INFO_FIELDS: string[] = [
  'residenceStatus',
  'applicantPlaceOfResidence',
  'applicantForeignResidenceCountry',
  'applicantForeignResidenceAddress',
  'appResCountryUGA',
  'applicantPlaceOfResidenceCounty',
  'applicantPlaceOfResidenceSubCounty',
  'applicantPlaceOfResidenceParish',
  'applicantPlaceOfResidenceVillage',
  'applicantPlaceOfResidenceStreet',
  'applicantPlaceOfResidenceYearsLived',
  'applicantPlaceOfResidenceDistrictOfPrevRes',
  'applicantPlaceOfResidencePostalAddress',
  'applicantPlaceOfResidenceHouseNo',
  'applicantPlaceOfResidenceDistrict'
];

export const BIRTH_INFO_FIELDS: string[] = [
  'applicantForeignBirthCountry',
  'applicantForeignBirthAddress',
  'appBirCountryUGA',
  'applicantPlaceOfBirthDistrict',
  'applicantPlaceOfBirthCounty',
  'applicantPlaceOfBirthSubCounty',
  'applicantPlaceOfBirthParish',
  'applicantPlaceOfBirthVillage',
  'applicantPlaceOfBirthCity',
  'applicantPlaceOfBirthHealthFacility'
];

export const ORIGIN_INFO_FIELDS: string[] = [
  'applicantForeignOriginCountry',
  'applicantForeignOriginAddress',
  'appOriCountryUGA',
  'applicantPlaceOfOriginDistrict',
  'applicantPlaceOfOriginCounty',
  'applicantPlaceOfOriginSubCounty',
  'applicantPlaceOfOriginParish',
  'applicantPlaceOfOriginVillage',
  'applicantPlaceOfOriginIndigenousCommunityTribe',
  'applicantPlaceOfOriginClan'
];

export const CITIZENSHIP_INFO_FIELDS: string[] = [
  'dualNationalityStatus',
  'primaryNationality',
  'secondaryNationality',
  'applicantPassportNumber',
  'applicantPassportFileNumber',
  'dualCitizenshipCertificateNumber',
  'registrationCertificateNumber',
  'naturalizationCertificateNumber',
  'citizenshipOrNationality',
  'previousNationality',
  'placeOfIssue',
  'dateOfIssue',
  'issuingAuthority'
];

export const POLLING_INFO_FIELDS: string[] = [
  'preferredPollingStation',
  'pollingStationNameResidence',
  'pollingStationNameOrigin'
];

export const SPOUSE_INFO_FIELDS: string[] = [
  'spouseSurname',
  'spouseGivenName',
  'spouseOtherNames',
  'spouseMaidenName',
  'spousePreviousName',
  'spouseNIN',
  'spouseCitizenshipType',
  'spousePlaceOfMarriage',
  'spouseDateOfMarriage',
  'spouseTypeOfMarriage',
  'spouseMarriageCertificateNumber',
  'numberOfOtherSpouses',
  'spouseTwoSurname',
  'spouseTwoGivenName',
  'spouseTwoOtherNames',
  'spouseTwoPreviousName',
  'spouseTwoNIN',
  'spouseTwoCitizenshipType',
  'spouseTwoPlaceOfMarriage',
  'spouseTwoDateOfMarriage',
  'spouseTwoTypeOfMarriage',
  'spouseTwoMarriageCertificateNumber',
  'spouseThreeSurname',
  'spouseThreeGivenName',
  'spouseThreeOtherNames',
  'spouseThreeMaidenName',
  'spouseThreePreviousName',
  'spouseThreeNIN',
  'spouseThreeCitizenshipType',
  'spouseThreePlaceOfMarriage',
  'spouseThreeDateOfMarriage',
  'spouseThreeTypeOfMarriage',
  'spouseThreeMarriageCertificateNumber',
  'removeSpouseSurname',
  'removeSpouseGivenName',
  'removeSpouseDateOfMarriage',
  'numberOfOtherSpousesAlien',
  'spouseName',
  'spouseTwoName',
  'spouseThreeName',
  'spouseFourName',
  'spouseFiveName',
  'spouseSixName'
];

export const FATHER_INFO_FIELDS: string[] = [
  'fatherLivingStatus',
  'fatherSurname',
  'fatherGivenName',
  'fatherOtherNames',
  'fatherPreviousName',
  'fatherNIN',
  'fatherUIN',
  'fatherIDDocumentNo',
  'fatherCitizenshipType',
  'fatherCitizenCertificateNumber',
  'fatherIndigenousCommunityTribe',
  'fatherIndigenousCommunityClan',
  'fatherOccupation',
  'fatherForeignResidenceCountry',
  'fatherForeignResidenceAddress',
  'fatherPostalAddress',
  'fatResCountryUGA',
  'fatherPlaceOfResidenceDistrict',
  'fatherPlaceOfResidenceCounty',
  'fatherPlaceOfResidenceSubCounty',
  'fatherPlaceOfResidenceParish',
  'fatherPlaceOfResidenceVillage',
  'fatherPlaceOfResidenceStreet',
  'fatherPlaceOfResidenceHouseNo',
  'fatherForeignOriginCountry',
  'fatherForeignOriginAddress',
  'fatOriCountryUGA',
  'fatherPlaceOfOriginDistrict',
  'fatherPlaceOfOriginCounty',
  'fatherPlaceOfOriginSubCounty',
  'fatherPlaceOfOriginParish',
  'fatherPlaceOfOriginVillage'
];

export const MOTHER_INFO_FIELDS: string[] = [
  'motherLivingStatus',
  'motherSurname',
  'motherGivenName',
  'motherOtherNames',
  'motherPreviousName',
  'motherMaidenName',
  'motherNIN',
  'motherIDDocumentNo',
  'motherCitizenshipType',
  'motherCitizenCertificateNumber',
  'motherIndigenousCommunityTribe',
  'motherIndigenousCommunityClan',
  'motherOccupation',
  'motherForeignResidenceCountry',
  'motherForeignResidenceAddress',
  'motherPostalAddress',
  'motResCountryUGA',
  'motherPlaceOfResidenceDistrict',
  'motherPlaceOfResidenceCounty',
  'motherPlaceOfResidenceSubCounty',
  'motherPlaceOfResidenceParish',
  'motherPlaceOfResidenceVillage',
  'motherPlaceOfResidenceStreet',
  'motherPlaceOfResidenceHouseNo',
  'motherForeignOriginCountry',
  'motherForeignOriginAddress',
  'motOriCountryUGA',
  'motherPlaceOfOriginDistrict',
  'motherPlaceOfOriginCounty',
  'motherPlaceOfOriginSubCounty',
  'motherPlaceOfOriginParish',
  'motherPlaceOfOriginVillage'
];

export const GUARDIAN_INFO_FIELDS: string[] = [
  'guardianRelationToApplicant',
  'guardianSurname',
  'guardianGivenName',
  'guardianOtherNames',
  'guardianOccupation',
  'guardianNIN_AIN',
  'guardianIDDocumentnumber',
  'guardianPassportNumber',
  'guardianTribe',
  'guardianClan',
  'guardianCitizenshipType',
  'guardianCitizenshipCertificateNumber',
  'guardianOtherNationality',
  'guardianForeignOriginCountry',
  'guardianForeignOriginAddress',
  'guardiansCountry',
  'guardianResidenceDistrict',
  'guardianResidenceCounty',
  'guardianResidenceSubCounty',
  'guardianResidenceParish',
  'guardianResidenceVillage',
  'guardianResidenceStreet',
  'guardianResidence',
  'guardianDateOfBirth'
];

export const CHILD_INFO_FIELDS: string[] = [
  'numberOfOtherChild',

  'childName',
  'childSurname',
  'childGivenName',
  'childOtherName',
  'childNIN',
  'childSex',
  'childDateOfBirth',

  'childTwoName',
  'childTwoSurname',
  'childTwoGivenName',
  'childTwoOtherName',
  'childTwoNIN',
  'childTwoSex',
  'childTwoDateOfBirth',

  'childThreeName',
  'childThreeSurname',
  'childThreeGivenName',
  'childThreeOtherName',
  'childThreeNIN',
  'childThreeSex',
  'childThreeDateOfBirth',

  'childFourName',
  'childFourSurname',
  'childFourGivenName',
  'childFourOtherName',
  'childFourNIN',
  'childFourSex',
  'childFourDateOfBirth',

  'childFiveName',
  'childFiveSurname',
  'childFiveGivenName',
  'childFiveOtherName',
  'childFiveNIN',
  'childFiveSex',
  'childFiveDateOfBirth',

  'childSixName',
  'childSixSurname',
  'childSixGivenName',
  'childSixOtherName',
  'childSixNIN',
  'childSixSex',
  'childSixDateOfBirth'
];
export const DECLARANT_INFO_FIELDS: string[] = [
  'declarant',
  'declarantSurname',
  'declarantgivenName',
  'declarantotherNames',
  'declarantPreviousNames',
  'declarantMaidenName',
  'declarantGender',
  'declarantNationality',
  'declarantResidenceStatus',
  'introducerNIN',
  'relationToApplicant',
  'otherDeclarantRelationship'
];
export const ENROLMENT_INFO_FIELDS: string[] = [
  'enrolmentStatus',
  'enrolmentCountry',
  'applicantPlaceOfEnrolmentDistrict',
  'applicantPlaceOfEnrolmentCounty',
  'applicantPlaceOfEnrolmentSubCounty',
  'applicantPlaceOfEnrolmentParish',
  'applicantPlaceOfEnrolmentVillage'
];

export const PAYMENT_INFO_FIELDS: string[] = [
  'PRNId'
];

export const EMPLOYER_DETAILS: string[] =[
  'employerName',
  'employerPhone',
  'employerDistrict',
  'employerCounty',
  'employerSubCounty',
  'employerParish',
  'employerVillage',
  'employerStreet',
  'employerCountryCode'
]
export const IMMIGRATION_DETAILS: string[] =[
  'dateOfEntryInUganda',
  'immigrationFacitityNo',
  'facilityType',
  'facilityTypeCategory',
  'dateOfIssuance',
  'dateOfExpiry',
  'facilityTypeSubCategory',
  'reasonforCancellation'
]
export const LINKED_TO_DETAILS: string[] =[
  'ownerType',
  'primaryOwnerAIN',
  'numberOfSecondaryOwner',
  'firstSecondaryOwner',
  'secondSecondaryOwner',
  'thirdSecondaryOwner',
  'fourthSecondaryOwner',
  'fifthSecondaryOwner',
  'sixthSecondaryOwner',
  'seventhSecondaryOwner',
  'eighthSecondaryOwner',
  'ninthSecondaryOwner'
]

export const PRINCIPAL_DEPENDENT_FIELDS: string[] =[
  'principalOfAIN',
  'applicationIDofPrincipal'
]

export const SCHOOL_DETAIL_FIELDS: string[] =[
  'nameOfSchool',
  'schoolCountryCode',
  'schoolPhone',
  'schoolDistrict',
  'schoolCounty',
  'schoolSubCounty',
  'schoolParish',
  'schoolVillage',
  'schoolStreet'
]

// Service-specific label mappings for Alien service types
export const ALIEN_SERVICE_LABEL_MAP: Record<string, string> = {
  phone: 'Local Mobile Number',
  CountryCode: 'Local Mobile No. Country Code',
  nonLocalPhone: 'Non-Local Mobile Number',
  nonLocalCountryCode: 'Non-Local Mobile No. Country Code',
  principalOfAIN: 'AIN of Principal',
  applicationIDofPrincipal: 'Application ID of Principal'
};

export const FIELD_LABEL_MAP: Record<string, string> = {
  phone: 'Mobile Number',
  changeReasonNameChange: 'Reason for name change',
  otherNameCorrectionsReason: 'Reason for name change',
  changeReasonNameRemove: 'Reason for name change',
  otherchangeReasonNameChange: 'Other Reason for name change',
  NIN: 'National ID Number(NIN)',
  ninExpiryDate: 'Card Expiry Date',
  foundLink: 'Foundling',
  appResCountryUGA: 'Applicant Place of Residence Country',
  applicantPlaceOfResidenceDistrictOfPrevRes: 'District of Previous Residence',
  appBirCountryUGA: 'Applicant Place of Birth Country',
  applicantPlaceOfBirthHealthFacility: 'Health Facility',
  appOriCountryUGA: 'Applicant Place of Origin Country',
  applicantPlaceOfOriginIndigenousCommunityTribe: 'Indigenous Community Tribe',
  pollingStationNameResidence: 'Polling Station Name',
  pollingStationNameOrigin: 'Polling Station Name',
  removeSpouseSurname: 'Surname',
  removeSpouseGivenName: 'Given Name',
  removeSpouseDateOfMarriage: 'Date of Marriage',
  fatOriCountryUGA: 'Father Origin Country',
  fatResCountryUGA: 'Father Residence Country',
  motResCountryUGA: 'Mother Residence Country',
  motOriCountryUGA: 'Mother Origin Country',
  guardianRelationToApplicant: "Blood Relative's Relation To Applicant",
  guardianSurname: "Blood Relative's Surname",
  guardianGivenName: "Blood Relative's Given Name",
  guardianOtherNames: "Blood Relative's Other Names",
  guardianOccupation: "Blood Relative's Occupation",
  guardianNIN_AIN: "Blood Relative's Nin",
  guardianIDDocumentnumber: "Blood Relative's Id Document Number",
  guardianPassportNumber: "Blood Relative's Passport Number",
  guardianTribe: "Blood Relative's Tribe",
  guardianClan: "Blood Relative's Clan",
  guardianCitizenshipType: "Blood Relative's Citizenship Type",
  guardianCitizenshipCertificateNumber: "Blood Relative's Citizenship Certificate Number",
  guardianOtherNationality: "Blood Relative's Other Nationality",
  guardianForeignOriginCountry: "Blood Relative's Foreign Origin Country",
  guardianForeignOriginAddress: "Blood Relative's Foreign Origin Address",
  guardiansCountry: "Blood Relative's Country",
  guardianResidenceDistrict: "Blood Relative's Residence District",
  guardianResidenceCounty: "Blood Relative's Residence County",
  guardianResidenceSubCounty: "Blood Relative's Residence Subcounty",
  guardianResidenceParish: "Blood Relative's Residence Parish",
  guardianResidenceVillage: "Blood Relative's Residence Village",
  guardianResidenceStreet: "Blood Relative's Residence Street",
  guardianResidence: "Blood Relative's Residence",
  guardianDateOfBirth: "Blood Relative's Date of Birth",
  enrolmentCountry: 'Country',
  applicantPlaceOfEnrolmentDistrict: 'District',
  applicantPlaceOfEnrolmentCounty: 'County',
  applicantPlaceOfEnrolmentSubCounty: 'Subcounty',
  applicantPlaceOfEnrolmentParish: 'Parish',
  applicantPlaceOfEnrolmentVillage: 'Village',
  motherIDDocumentNo: 'Mother Id Document No',
  fatherIDDocumentNo: 'Fater Id Document No',
  PRNId: 'PRN Number'
};
