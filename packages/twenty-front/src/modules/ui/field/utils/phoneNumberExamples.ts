import { type CountryCode, type PhoneNumber } from 'libphonenumber-js';

type PhoneNumberExample = {
  national: string;
  international: string;
  e164: string;
};

// An example mobile number per country, as people write it there, for the phone input's hint
export const PHONE_NUMBER_EXAMPLES: Partial<
  Record<CountryCode, PhoneNumberExample>
> = {
  AC: {
    national: '40123',
    international: '+247 40123',
    e164: '+24740123',
  },
  AD: {
    national: '312 345',
    international: '+376 312 345',
    e164: '+376312345',
  },
  AE: {
    national: '050 123 4567',
    international: '+971 50 123 4567',
    e164: '+971501234567',
  },
  AF: {
    national: '070 123 4567',
    international: '+93 70 123 4567',
    e164: '+93701234567',
  },
  AG: {
    national: '(268) 464-1234',
    international: '+1 268 464 1234',
    e164: '+12684641234',
  },
  AI: {
    national: '(264) 235-1234',
    international: '+1 264 235 1234',
    e164: '+12642351234',
  },
  AL: {
    national: '067 212 3456',
    international: '+355 67 212 3456',
    e164: '+355672123456',
  },
  AM: {
    national: '077 123456',
    international: '+374 77 123456',
    e164: '+37477123456',
  },
  AO: {
    national: '923 123 456',
    international: '+244 923 123 456',
    e164: '+244923123456',
  },
  AR: {
    national: '011 15-2345-6789',
    international: '+54 9 11 2345 6789',
    e164: '+5491123456789',
  },
  AS: {
    national: '(684) 733-1234',
    international: '+1 684 733 1234',
    e164: '+16847331234',
  },
  AT: {
    national: '0664 123456',
    international: '+43 664 123456',
    e164: '+43664123456',
  },
  AU: {
    national: '0412 345 678',
    international: '+61 412 345 678',
    e164: '+61412345678',
  },
  AW: {
    national: '560 1234',
    international: '+297 560 1234',
    e164: '+2975601234',
  },
  AX: {
    national: '041 2345678',
    international: '+358 41 2345678',
    e164: '+358412345678',
  },
  AZ: {
    national: '040 123 45 67',
    international: '+994 40 123 45 67',
    e164: '+994401234567',
  },
  BA: {
    national: '061 123 456',
    international: '+387 61 123 456',
    e164: '+38761123456',
  },
  BB: {
    national: '(246) 250-1234',
    international: '+1 246 250 1234',
    e164: '+12462501234',
  },
  BD: {
    national: '01812-345678',
    international: '+880 1812 345678',
    e164: '+8801812345678',
  },
  BE: {
    national: '0470 12 34 56',
    international: '+32 470 12 34 56',
    e164: '+32470123456',
  },
  BF: {
    national: '70 12 34 56',
    international: '+226 70 12 34 56',
    e164: '+22670123456',
  },
  BG: {
    national: '043 012 345',
    international: '+359 43 012 345',
    e164: '+35943012345',
  },
  BH: {
    national: '3600 1234',
    international: '+973 3600 1234',
    e164: '+97336001234',
  },
  BI: {
    national: '79 56 12 34',
    international: '+257 79 56 12 34',
    e164: '+25779561234',
  },
  BJ: {
    national: '90 01 12 34',
    international: '+229 90 01 12 34',
    e164: '+22990011234',
  },
  BL: {
    national: '0690 00 12 34',
    international: '+590 690 00 12 34',
    e164: '+590690001234',
  },
  BM: {
    national: '(441) 370-1234',
    international: '+1 441 370 1234',
    e164: '+14413701234',
  },
  BN: {
    national: '712 3456',
    international: '+673 712 3456',
    e164: '+6737123456',
  },
  BO: {
    national: '71234567',
    international: '+591 71234567',
    e164: '+59171234567',
  },
  BQ: {
    national: '318 1234',
    international: '+599 318 1234',
    e164: '+5993181234',
  },
  BR: {
    national: '(11) 96123-4567',
    international: '+55 11 96123 4567',
    e164: '+5511961234567',
  },
  BS: {
    national: '(242) 359-1234',
    international: '+1 242 359 1234',
    e164: '+12423591234',
  },
  BT: {
    national: '17 12 34 56',
    international: '+975 17 12 34 56',
    e164: '+97517123456',
  },
  BW: {
    national: '71 123 456',
    international: '+267 71 123 456',
    e164: '+26771123456',
  },
  BY: {
    national: '8 029 491-19-11',
    international: '+375 29 491 19 11',
    e164: '+375294911911',
  },
  BZ: {
    national: '622-1234',
    international: '+501 622 1234',
    e164: '+5016221234',
  },
  CA: {
    national: '(506) 234-5678',
    international: '+1 506 234 5678',
    e164: '+15062345678',
  },
  CC: {
    national: '0412 345 678',
    international: '+61 412 345 678',
    e164: '+61412345678',
  },
  CD: {
    national: '0991 234 567',
    international: '+243 991 234 567',
    e164: '+243991234567',
  },
  CF: {
    national: '70 01 23 45',
    international: '+236 70 01 23 45',
    e164: '+23670012345',
  },
  CG: {
    national: '06 123 4567',
    international: '+242 06 123 4567',
    e164: '+242061234567',
  },
  CH: {
    national: '078 123 45 67',
    international: '+41 78 123 45 67',
    e164: '+41781234567',
  },
  CI: {
    national: '01 23 45 6789',
    international: '+225 01 23 45 6789',
    e164: '+2250123456789',
  },
  CK: {
    national: '71 234',
    international: '+682 71 234',
    e164: '+68271234',
  },
  CL: {
    national: '(2) 2123 4567',
    international: '+56 2 2123 4567',
    e164: '+56221234567',
  },
  CM: {
    national: '6 71 23 45 67',
    international: '+237 6 71 23 45 67',
    e164: '+237671234567',
  },
  CN: {
    national: '131 2345 6789',
    international: '+86 131 2345 6789',
    e164: '+8613123456789',
  },
  CO: {
    national: '321 1234567',
    international: '+57 321 1234567',
    e164: '+573211234567',
  },
  CR: {
    national: '8312 3456',
    international: '+506 8312 3456',
    e164: '+50683123456',
  },
  CU: {
    national: '05 1234567',
    international: '+53 5 1234567',
    e164: '+5351234567',
  },
  CV: {
    national: '991 12 34',
    international: '+238 991 12 34',
    e164: '+2389911234',
  },
  CW: {
    national: '9 518 1234',
    international: '+599 9 518 1234',
    e164: '+59995181234',
  },
  CX: {
    national: '0412 345 678',
    international: '+61 412 345 678',
    e164: '+61412345678',
  },
  CY: {
    national: '96 123456',
    international: '+357 96 123456',
    e164: '+35796123456',
  },
  CZ: {
    national: '601 123 456',
    international: '+420 601 123 456',
    e164: '+420601123456',
  },
  DE: {
    national: '01512 3456789',
    international: '+49 1512 3456789',
    e164: '+4915123456789',
  },
  DJ: {
    national: '77 83 10 01',
    international: '+253 77 83 10 01',
    e164: '+25377831001',
  },
  DK: {
    national: '34 41 23 45',
    international: '+45 34 41 23 45',
    e164: '+4534412345',
  },
  DM: {
    national: '(767) 225-1234',
    international: '+1 767 225 1234',
    e164: '+17672251234',
  },
  DO: {
    national: '(809) 234-5678',
    international: '+1 809 234 5678',
    e164: '+18092345678',
  },
  DZ: {
    national: '0551 23 45 67',
    international: '+213 551 23 45 67',
    e164: '+213551234567',
  },
  EC: {
    national: '099 123 4567',
    international: '+593 99 123 4567',
    e164: '+593991234567',
  },
  EE: {
    national: '5123 4567',
    international: '+372 5123 4567',
    e164: '+37251234567',
  },
  EG: {
    national: '010 01234567',
    international: '+20 10 01234567',
    e164: '+201001234567',
  },
  EH: {
    national: '0650-123456',
    international: '+212 650 123456',
    e164: '+212650123456',
  },
  ER: {
    national: '07 123 456',
    international: '+291 7 123 456',
    e164: '+2917123456',
  },
  ES: {
    national: '612 34 56 78',
    international: '+34 612 34 56 78',
    e164: '+34612345678',
  },
  ET: {
    national: '091 123 4567',
    international: '+251 91 123 4567',
    e164: '+251911234567',
  },
  FI: {
    national: '041 2345678',
    international: '+358 41 2345678',
    e164: '+358412345678',
  },
  FJ: {
    national: '701 2345',
    international: '+679 701 2345',
    e164: '+6797012345',
  },
  FK: {
    national: '51234',
    international: '+500 51234',
    e164: '+50051234',
  },
  FM: {
    national: '350 1234',
    international: '+691 350 1234',
    e164: '+6913501234',
  },
  FO: {
    national: '211234',
    international: '+298 211234',
    e164: '+298211234',
  },
  FR: {
    national: '06 12 34 56 78',
    international: '+33 6 12 34 56 78',
    e164: '+33612345678',
  },
  GA: {
    national: '06 03 12 34',
    international: '+241 06 03 12 34',
    e164: '+24106031234',
  },
  GB: {
    national: '07400 123456',
    international: '+44 7400 123456',
    e164: '+447400123456',
  },
  GD: {
    national: '(473) 403-1234',
    international: '+1 473 403 1234',
    e164: '+14734031234',
  },
  GE: {
    national: '555 12 34 56',
    international: '+995 555 12 34 56',
    e164: '+995555123456',
  },
  GF: {
    national: '0694 20 12 34',
    international: '+594 694 20 12 34',
    e164: '+594694201234',
  },
  GG: {
    national: '07781 123456',
    international: '+44 7781 123456',
    e164: '+447781123456',
  },
  GH: {
    national: '023 123 4567',
    international: '+233 23 123 4567',
    e164: '+233231234567',
  },
  GI: {
    national: '57123456',
    international: '+350 57123456',
    e164: '+35057123456',
  },
  GL: {
    national: '22 12 34',
    international: '+299 22 12 34',
    e164: '+299221234',
  },
  GM: {
    national: '301 2345',
    international: '+220 301 2345',
    e164: '+2203012345',
  },
  GN: {
    national: '601 12 34 56',
    international: '+224 601 12 34 56',
    e164: '+224601123456',
  },
  GP: {
    national: '0690 00 12 34',
    international: '+590 690 00 12 34',
    e164: '+590690001234',
  },
  GQ: {
    national: '222 123 456',
    international: '+240 222 123 456',
    e164: '+240222123456',
  },
  GR: {
    national: '691 234 5678',
    international: '+30 691 234 5678',
    e164: '+306912345678',
  },
  GT: {
    national: '5123 4567',
    international: '+502 5123 4567',
    e164: '+50251234567',
  },
  GU: {
    national: '(671) 300-1234',
    international: '+1 671 300 1234',
    e164: '+16713001234',
  },
  GW: {
    national: '955 012 345',
    international: '+245 955 012 345',
    e164: '+245955012345',
  },
  GY: {
    national: '609 1234',
    international: '+592 609 1234',
    e164: '+5926091234',
  },
  HK: {
    national: '5123 4567',
    international: '+852 5123 4567',
    e164: '+85251234567',
  },
  HN: {
    national: '9123-4567',
    international: '+504 9123 4567',
    e164: '+50491234567',
  },
  HR: {
    national: '092 123 4567',
    international: '+385 92 123 4567',
    e164: '+385921234567',
  },
  HT: {
    national: '34 10 1234',
    international: '+509 34 10 1234',
    e164: '+50934101234',
  },
  HU: {
    national: '06 20 123 4567',
    international: '+36 20 123 4567',
    e164: '+36201234567',
  },
  ID: {
    national: '0812-345-678',
    international: '+62 812 345 678',
    e164: '+62812345678',
  },
  IE: {
    national: '085 012 3456',
    international: '+353 85 012 3456',
    e164: '+353850123456',
  },
  IL: {
    national: '050-234-5678',
    international: '+972 50 234 5678',
    e164: '+972502345678',
  },
  IM: {
    national: '07924 123456',
    international: '+44 7924 123456',
    e164: '+447924123456',
  },
  IN: {
    national: '081234 56789',
    international: '+91 81234 56789',
    e164: '+918123456789',
  },
  IO: {
    national: '380 1234',
    international: '+246 380 1234',
    e164: '+2463801234',
  },
  IQ: {
    national: '0791 234 5678',
    international: '+964 791 234 5678',
    e164: '+9647912345678',
  },
  IR: {
    national: '0912 345 6789',
    international: '+98 912 345 6789',
    e164: '+989123456789',
  },
  IS: {
    national: '611 1234',
    international: '+354 611 1234',
    e164: '+3546111234',
  },
  IT: {
    national: '312 345 6789',
    international: '+39 312 345 6789',
    e164: '+393123456789',
  },
  JE: {
    national: '07797 712345',
    international: '+44 7797 712345',
    e164: '+447797712345',
  },
  JM: {
    national: '(876) 210-1234',
    international: '+1 876 210 1234',
    e164: '+18762101234',
  },
  JO: {
    national: '07 9012 3456',
    international: '+962 7 9012 3456',
    e164: '+962790123456',
  },
  JP: {
    national: '090-1234-5678',
    international: '+81 90 1234 5678',
    e164: '+819012345678',
  },
  KE: {
    national: '0712 123456',
    international: '+254 712 123456',
    e164: '+254712123456',
  },
  KG: {
    national: '0700 123 456',
    international: '+996 700 123 456',
    e164: '+996700123456',
  },
  KH: {
    national: '091 234 567',
    international: '+855 91 234 567',
    e164: '+85591234567',
  },
  KI: {
    national: '72001234',
    international: '+686 72001234',
    e164: '+68672001234',
  },
  KM: {
    national: '321 23 45',
    international: '+269 321 23 45',
    e164: '+2693212345',
  },
  KN: {
    national: '(869) 765-2917',
    international: '+1 869 765 2917',
    e164: '+18697652917',
  },
  KP: {
    national: '0192 123 4567',
    international: '+850 192 123 4567',
    e164: '+8501921234567',
  },
  KR: {
    national: '010-2000-0000',
    international: '+82 10 2000 0000',
    e164: '+821020000000',
  },
  KW: {
    national: '500 12345',
    international: '+965 500 12345',
    e164: '+96550012345',
  },
  KY: {
    national: '(345) 323-1234',
    international: '+1 345 323 1234',
    e164: '+13453231234',
  },
  KZ: {
    national: '8 (771) 000 9998',
    international: '+7 771 000 9998',
    e164: '+77710009998',
  },
  LA: {
    national: '020 23 123 456',
    international: '+856 20 23 123 456',
    e164: '+8562023123456',
  },
  LB: {
    national: '71 123 456',
    international: '+961 71 123 456',
    e164: '+96171123456',
  },
  LC: {
    national: '(758) 284-5678',
    international: '+1 758 284 5678',
    e164: '+17582845678',
  },
  LI: {
    national: '660 234 567',
    international: '+423 660 234 567',
    e164: '+423660234567',
  },
  LK: {
    national: '071 234 5678',
    international: '+94 71 234 5678',
    e164: '+94712345678',
  },
  LR: {
    national: '077 012 3456',
    international: '+231 77 012 3456',
    e164: '+231770123456',
  },
  LS: {
    national: '5012 3456',
    international: '+266 5012 3456',
    e164: '+26650123456',
  },
  LT: {
    national: '(0-612) 34567',
    international: '+370 612 34567',
    e164: '+37061234567',
  },
  LU: {
    national: '628 123 456',
    international: '+352 628 123 456',
    e164: '+352628123456',
  },
  LV: {
    national: '21 234 567',
    international: '+371 21 234 567',
    e164: '+37121234567',
  },
  LY: {
    national: '091-2345678',
    international: '+218 91 2345678',
    e164: '+218912345678',
  },
  MA: {
    national: '0650-123456',
    international: '+212 650 123456',
    e164: '+212650123456',
  },
  MC: {
    national: '06 12 34 56 78',
    international: '+377 6 12 34 56 78',
    e164: '+377612345678',
  },
  MD: {
    national: '0621 12 345',
    international: '+373 621 12 345',
    e164: '+37362112345',
  },
  ME: {
    national: '067 622 901',
    international: '+382 67 622 901',
    e164: '+38267622901',
  },
  MF: {
    national: '0690 00 12 34',
    international: '+590 690 00 12 34',
    e164: '+590690001234',
  },
  MG: {
    national: '032 12 345 67',
    international: '+261 32 12 345 67',
    e164: '+261321234567',
  },
  MH: {
    national: '235-1234',
    international: '+692 235 1234',
    e164: '+6922351234',
  },
  MK: {
    national: '072 345 678',
    international: '+389 72 345 678',
    e164: '+38972345678',
  },
  ML: {
    national: '65 01 23 45',
    international: '+223 65 01 23 45',
    e164: '+22365012345',
  },
  MM: {
    national: '09 212 3456',
    international: '+95 9 212 3456',
    e164: '+9592123456',
  },
  MN: {
    national: '8812 3456',
    international: '+976 8812 3456',
    e164: '+97688123456',
  },
  MO: {
    national: '6612 3456',
    international: '+853 6612 3456',
    e164: '+85366123456',
  },
  MP: {
    national: '(670) 234-5678',
    international: '+1 670 234 5678',
    e164: '+16702345678',
  },
  MQ: {
    national: '0696 20 12 34',
    international: '+596 696 20 12 34',
    e164: '+596696201234',
  },
  MR: {
    national: '22 12 34 56',
    international: '+222 22 12 34 56',
    e164: '+22222123456',
  },
  MS: {
    national: '(664) 492-3456',
    international: '+1 664 492 3456',
    e164: '+16644923456',
  },
  MT: {
    national: '9696 1234',
    international: '+356 9696 1234',
    e164: '+35696961234',
  },
  MU: {
    national: '5251 2345',
    international: '+230 5251 2345',
    e164: '+23052512345',
  },
  MV: {
    national: '771-2345',
    international: '+960 771 2345',
    e164: '+9607712345',
  },
  MW: {
    national: '0991 23 45 67',
    international: '+265 991 23 45 67',
    e164: '+265991234567',
  },
  MX: {
    national: '222 123 4567',
    international: '+52 222 123 4567',
    e164: '+522221234567',
  },
  MY: {
    national: '012-345 6789',
    international: '+60 12 345 6789',
    e164: '+60123456789',
  },
  MZ: {
    national: '82 123 4567',
    international: '+258 82 123 4567',
    e164: '+258821234567',
  },
  NA: {
    national: '081 123 4567',
    international: '+264 81 123 4567',
    e164: '+264811234567',
  },
  NC: {
    national: '75.12.34',
    international: '+687 75 12 34',
    e164: '+687751234',
  },
  NE: {
    national: '93 12 34 56',
    international: '+227 93 12 34 56',
    e164: '+22793123456',
  },
  NF: {
    national: '3 81234',
    international: '+672 3 81234',
    e164: '+672381234',
  },
  NG: {
    national: '0802 123 4567',
    international: '+234 802 123 4567',
    e164: '+2348021234567',
  },
  NI: {
    national: '8123 4567',
    international: '+505 8123 4567',
    e164: '+50581234567',
  },
  NL: {
    national: '06 12345678',
    international: '+31 6 12345678',
    e164: '+31612345678',
  },
  NO: {
    national: '40 61 23 45',
    international: '+47 40 61 23 45',
    e164: '+4740612345',
  },
  NP: {
    national: '984-1234567',
    international: '+977 984 1234567',
    e164: '+9779841234567',
  },
  NR: {
    national: '555 1234',
    international: '+674 555 1234',
    e164: '+6745551234',
  },
  NU: {
    national: '888 4012',
    international: '+683 888 4012',
    e164: '+6838884012',
  },
  NZ: {
    national: '021 123 4567',
    international: '+64 21 123 4567',
    e164: '+64211234567',
  },
  OM: {
    national: '9212 3456',
    international: '+968 9212 3456',
    e164: '+96892123456',
  },
  PA: {
    national: '6123-4567',
    international: '+507 6123 4567',
    e164: '+50761234567',
  },
  PE: {
    national: '912 345 678',
    international: '+51 912 345 678',
    e164: '+51912345678',
  },
  PF: {
    national: '87 12 34 56',
    international: '+689 87 12 34 56',
    e164: '+68987123456',
  },
  PG: {
    national: '7012 3456',
    international: '+675 7012 3456',
    e164: '+67570123456',
  },
  PH: {
    national: '0905 123 4567',
    international: '+63 905 123 4567',
    e164: '+639051234567',
  },
  PK: {
    national: '0301 2345678',
    international: '+92 301 2345678',
    e164: '+923012345678',
  },
  PL: {
    national: '512 345 678',
    international: '+48 512 345 678',
    e164: '+48512345678',
  },
  PM: {
    national: '055 12 34',
    international: '+508 55 12 34',
    e164: '+508551234',
  },
  PR: {
    national: '(787) 234-5678',
    international: '+1 787 234 5678',
    e164: '+17872345678',
  },
  PS: {
    national: '0599 123 456',
    international: '+970 599 123 456',
    e164: '+970599123456',
  },
  PT: {
    national: '912 345 678',
    international: '+351 912 345 678',
    e164: '+351912345678',
  },
  PW: {
    national: '620 1234',
    international: '+680 620 1234',
    e164: '+6806201234',
  },
  PY: {
    national: '0961 456789',
    international: '+595 961 456789',
    e164: '+595961456789',
  },
  QA: {
    national: '3312 3456',
    international: '+974 3312 3456',
    e164: '+97433123456',
  },
  RE: {
    national: '0692 12 34 56',
    international: '+262 692 12 34 56',
    e164: '+262692123456',
  },
  RO: {
    national: '0712 034 567',
    international: '+40 712 034 567',
    e164: '+40712034567',
  },
  RS: {
    national: '060 1234567',
    international: '+381 60 1234567',
    e164: '+381601234567',
  },
  RU: {
    national: '8 (912) 345-67-89',
    international: '+7 912 345 67 89',
    e164: '+79123456789',
  },
  RW: {
    national: '0720 123 456',
    international: '+250 720 123 456',
    e164: '+250720123456',
  },
  SA: {
    national: '051 234 5678',
    international: '+966 51 234 5678',
    e164: '+966512345678',
  },
  SB: {
    national: '74 21234',
    international: '+677 74 21234',
    e164: '+6777421234',
  },
  SC: {
    national: '2 510 123',
    international: '+248 2 510 123',
    e164: '+2482510123',
  },
  SD: {
    national: '091 123 1234',
    international: '+249 91 123 1234',
    e164: '+249911231234',
  },
  SE: {
    national: '070-123 45 67',
    international: '+46 70 123 45 67',
    e164: '+46701234567',
  },
  SG: {
    national: '8123 4567',
    international: '+65 8123 4567',
    e164: '+6581234567',
  },
  SH: {
    national: '51234',
    international: '+290 51234',
    e164: '+29051234',
  },
  SI: {
    national: '031 234 567',
    international: '+386 31 234 567',
    e164: '+38631234567',
  },
  SJ: {
    national: '41 23 45 67',
    international: '+47 41 23 45 67',
    e164: '+4741234567',
  },
  SK: {
    national: '0912 123 456',
    international: '+421 912 123 456',
    e164: '+421912123456',
  },
  SL: {
    national: '(025) 123456',
    international: '+232 25 123456',
    e164: '+23225123456',
  },
  SM: {
    national: '66 66 12 12',
    international: '+378 66 66 12 12',
    e164: '+37866661212',
  },
  SN: {
    national: '70 123 45 67',
    international: '+221 70 123 45 67',
    e164: '+221701234567',
  },
  SO: {
    national: '7 1123456',
    international: '+252 7 1123456',
    e164: '+25271123456',
  },
  SR: {
    national: '741-2345',
    international: '+597 741 2345',
    e164: '+5977412345',
  },
  SS: {
    national: '0977 123 456',
    international: '+211 977 123 456',
    e164: '+211977123456',
  },
  ST: {
    national: '981 2345',
    international: '+239 981 2345',
    e164: '+2399812345',
  },
  SV: {
    national: '7012 3456',
    international: '+503 7012 3456',
    e164: '+50370123456',
  },
  SX: {
    national: '(721) 520-5678',
    international: '+1 721 520 5678',
    e164: '+17215205678',
  },
  SY: {
    national: '0944 567 890',
    international: '+963 944 567 890',
    e164: '+963944567890',
  },
  SZ: {
    national: '7612 3456',
    international: '+268 7612 3456',
    e164: '+26876123456',
  },
  TA: {
    national: '8999',
    international: '+290 8999',
    e164: '+2908999',
  },
  TC: {
    national: '(649) 231-1234',
    international: '+1 649 231 1234',
    e164: '+16492311234',
  },
  TD: {
    national: '63 01 23 45',
    international: '+235 63 01 23 45',
    e164: '+23563012345',
  },
  TG: {
    national: '90 11 23 45',
    international: '+228 90 11 23 45',
    e164: '+22890112345',
  },
  TH: {
    national: '081 234 5678',
    international: '+66 81 234 5678',
    e164: '+66812345678',
  },
  TJ: {
    national: '91 712 3456',
    international: '+992 91 712 3456',
    e164: '+992917123456',
  },
  TK: {
    national: '7290',
    international: '+690 7290',
    e164: '+6907290',
  },
  TL: {
    national: '7721 2345',
    international: '+670 7721 2345',
    e164: '+67077212345',
  },
  TM: {
    national: '8 66 123456',
    international: '+993 66 123456',
    e164: '+99366123456',
  },
  TN: {
    national: '20 123 456',
    international: '+216 20 123 456',
    e164: '+21620123456',
  },
  TO: {
    national: '771 5123',
    international: '+676 771 5123',
    e164: '+6767715123',
  },
  TR: {
    national: '0501 234 56 78',
    international: '+90 501 234 56 78',
    e164: '+905012345678',
  },
  TT: {
    national: '(868) 291-1234',
    international: '+1 868 291 1234',
    e164: '+18682911234',
  },
  TV: {
    national: '90 1234',
    international: '+688 90 1234',
    e164: '+688901234',
  },
  TW: {
    national: '0912 345 678',
    international: '+886 912 345 678',
    e164: '+886912345678',
  },
  TZ: {
    national: '0621 234 567',
    international: '+255 621 234 567',
    e164: '+255621234567',
  },
  UA: {
    national: '050 123 4567',
    international: '+380 50 123 4567',
    e164: '+380501234567',
  },
  UG: {
    national: '0712 345678',
    international: '+256 712 345678',
    e164: '+256712345678',
  },
  US: {
    national: '(201) 555-0123',
    international: '+1 201 555 0123',
    e164: '+12015550123',
  },
  UY: {
    national: '094 231 234',
    international: '+598 94 231 234',
    e164: '+59894231234',
  },
  UZ: {
    national: '91 234 56 78',
    international: '+998 91 234 56 78',
    e164: '+998912345678',
  },
  VA: {
    national: '312 345 6789',
    international: '+39 312 345 6789',
    e164: '+393123456789',
  },
  VC: {
    national: '(784) 430-1234',
    international: '+1 784 430 1234',
    e164: '+17844301234',
  },
  VE: {
    national: '0412-1234567',
    international: '+58 412 1234567',
    e164: '+584121234567',
  },
  VG: {
    national: '(284) 300-1234',
    international: '+1 284 300 1234',
    e164: '+12843001234',
  },
  VI: {
    national: '(340) 642-1234',
    international: '+1 340 642 1234',
    e164: '+13406421234',
  },
  VN: {
    national: '0912 345 678',
    international: '+84 912 345 678',
    e164: '+84912345678',
  },
  VU: {
    national: '591 2345',
    international: '+678 591 2345',
    e164: '+6785912345',
  },
  WF: {
    national: '82 12 34',
    international: '+681 82 12 34',
    e164: '+681821234',
  },
  WS: {
    national: '72 12345',
    international: '+685 72 12345',
    e164: '+6857212345',
  },
  XK: {
    national: '043 201 234',
    international: '+383 43 201 234',
    e164: '+38343201234',
  },
  YE: {
    national: '0712 345 678',
    international: '+967 712 345 678',
    e164: '+967712345678',
  },
  YT: {
    national: '0639 01 23 45',
    international: '+262 639 01 23 45',
    e164: '+262639012345',
  },
  ZA: {
    national: '071 123 4567',
    international: '+27 71 123 4567',
    e164: '+27711234567',
  },
  ZM: {
    national: '095 5123456',
    international: '+260 95 5123456',
    e164: '+260955123456',
  },
  ZW: {
    national: '071 234 5678',
    international: '+263 71 234 5678',
    e164: '+263712345678',
  },
};

export const getPhoneNumberPlaceholder = (
  countryCode: string | undefined,
): string | undefined =>
  countryCode
    ? PHONE_NUMBER_EXAMPLES[countryCode.toUpperCase() as CountryCode]?.national
    : undefined;

// Phone numbers read the way the example numbers above are written
export const formatPhoneNumberForDisplay = (phoneNumber: PhoneNumber) =>
  phoneNumber.formatNational();
