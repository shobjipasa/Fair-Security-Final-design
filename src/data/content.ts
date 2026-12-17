/*
 * Site content, copied from the current fairsecuritybd.com CMS (admin.fairsecuritybd.com/api).
 * Shapes mirror the API so a later backend pass can swap these constants for fetches.
 * Images are still served from the CMS host; move them into /public before launch.
 */

const CMS = 'https://admin.fairsecuritybd.com';

export const company = {
  name: 'Fair Security & Logistics Services',
  phoneDisplay: '+880 1711-657247',
  phoneHref: 'tel:+8801711657247',
  email: 'fair5bd@gmail.com',
  address: 'Priyanka City, House 12/13, Road 3, Sector 12, Uttara, Dhaka 1230',
  facebook: 'https://www.facebook.com/profile.php?id=61588367365305',
  logo: 'https://fairsecuritybd.com/images/logo.png',
  years: 10,
  employees: '2,700+',
  districts: 64,
  regionalOffices: 4,
};

export type Service = {
  slug: string;
  name: string;
  line: string;
  body: string[];
  image: string;
  diagram?: string; // reference figure shown inside the detail page
};

export const services: Service[] = [
  {
    slug: 'uniformed-guards',
    name: 'Uniformed guards',
    line: 'Access control, patrols and premises protection, down to upazila level.',
    image: `${CMS}/uploads/galleries/1776671738_69e5dbfa5e066.jpg`,
    diagram: `${CMS}/uploads/our_services/1776668882_69e5d0d20d39c.jpg`,
    body: [
      'Our uniformed guards are highly trained, professional, committed and well motivated. We set our expectations high because our clients deserve nothing less than the best.',
      'We provide all kinds of uniformed security personnel and are available 24 hours a day to respond to your calls in the fastest possible time. Whatever your security need, we have the resources, training, capabilities and experience to meet it.',
      'Uniformed guarding covers access control, patrolling and protection of premises, offices, factories, banks, ATM booths, warehouses and multinational companies anywhere in Bangladesh, up to the upazila level.',
    ],
  },
  {
    slug: 'lady-security-officer',
    name: 'Lady security officers',
    line: 'Trained women officers for offices, embassies and factory floors.',
    image: `${CMS}/uploads/our_services/1771167411_6991deb3a76e2.png`,
    body: [
      'We provide lady security officers for corporate offices, multinational companies, embassies and factories with a significant number of female employees or visitors. They are educated, well trained and presentable, with specialised training in manners, etiquette and security checking.',
      'We select these officers carefully from among many applicants to keep quality and professionalism high.',
      'Fair Security & Logistics Services is an equal opportunity employer, offering career development to both male and female personnel.',
    ],
  },
  {
    slug: 'close-protection-officer',
    name: 'Close protection officers',
    line: 'Officers trained by SSF veterans for VIPs and visiting dignitaries.',
    image: `${CMS}/uploads/our_services/1776669014_69e5d156e0c66.jpg`,
    body: [
      'Our Close Protection Officers (CPOs) work with multinational companies and organisations. They are trained by senior military professionals who received advanced training abroad and served in elite forces, including the Special Security Force (SSF), which protects heads of state and foreign VVIPs.',
      'Our CPOs are well educated, analytical and quick to react. They are trained to work in a team or independently, depending on the operation.',
      'They keep high standards of etiquette, communicate well in written and spoken English, and are fluent with computers, smartphones and the applications needed to protect international VIPs and dignitaries.',
      'They are physically fit, smartly turned out and experienced in the field, and carry out protocol duties with precision.',
    ],
  },
  {
    slug: 'body-guard',
    name: 'Bodyguards and escorts',
    line: 'Armed escorts, unarmed bodyguards and vehicle escorts on VIP routes.',
    image: `${CMS}/uploads/our_services/1771168070_6991e14651bdb.jpg`,
    body: [
      'With the threat of terrorism, criminal activity and the risk of kidnapping, extortion and homicide, protecting VIPs, dignitaries and executives has never mattered more.',
      'We provide well-trained armed escorts and unarmed bodyguards, and vehicle escorts for VIPs and dignitaries. Our agents coordinate with local law enforcement for the best result.',
      'We run mobile route patrols and post point men along VIP routes to give early warning and secure the path. Our drivers are trained to extract the VIP safely from an ambush or roadblock.',
    ],
  },
  {
    slug: 'armed-guard',
    name: 'Armed guards',
    line: 'Licensed armed guards for banks, vaults and sensitive sites.',
    image: `${CMS}/uploads/our_services/1776669196_69e5d20c0a485.jpg`,
    body: [
      'We provide armed and unarmed personnel for banks, in uniform or plain clothes, to protect offices, installations and warehouses. Our armed guards are specially trained and licensed to give a higher level of deterrence for high-value assets and sensitive locations.',
      'They work in managed shifts and control vehicle and pedestrian entry at the gates.',
      'Premises security also means preventing and containing workplace violence, which often follows terminations or disputes. In those moments our armed personnel are trained to de-escalate, or respond decisively, to keep client staff safe.',
    ],
  },
  {
    slug: 'event-security',
    name: 'Event security',
    line: 'Site survey, deployment plan and police coordination for events.',
    image: `${CMS}/uploads/our_services/1776669305_69e5d2795dd10.jpg`,
    body: [
      'We secure venues for annual general meetings, distributor conferences, corporate dinners and cultural programmes, sports events, annual picnics and more.',
      'We coordinate with local law enforcement and ask for their support in an emergency. Before deploying anyone we survey the site and hold coordination meetings with the client to agree the deployment plan.',
      'Our event teams are experienced, well trained and focused on a safe, smooth event.',
    ],
  },
  {
    slug: 'front-desk-executive',
    name: 'Front desk executives',
    line: 'Front office executives, trained for a week at our head office.',
    image: `${CMS}/uploads/our_services/1771168424_6991e2a8bfd8b.jpg`,
    body: [
      'Our Front Desk Executives work in the front offices of multinational companies and corporate houses. They are young, well educated and highly capable.',
      'Each one passes a thorough selection process, then a week of professional training at our head office before placement at a client office.',
    ],
  },
];

export type Division = { name: string; guards: number; support: number };

export const deployment: Division[] = [
  { name: 'Dhaka', guards: 946, support: 24 },
  { name: 'Chattogram', guards: 428, support: 18 },
  { name: 'Rangpur', guards: 555, support: 30 },
  { name: 'Rajshahi', guards: 218, support: 15 },
  { name: 'Sylhet', guards: 142, support: 9 },
  { name: 'Khulna', guards: 187, support: 10 },
  { name: 'Barishal', guards: 105, support: 8 },
];

export const totals = deployment.reduce(
  (t, d) => ({ guards: t.guards + d.guards, support: t.support + d.support, all: t.all + d.guards + d.support }),
  { guards: 0, support: 0, all: 0 },
);

export type Person = {
  name: string;
  role: string;
  phone: string;
  photo: string | null; // null where the CMS holds only a placeholder avatar
  initials: string;
  message?: string[];
};

export const people: Person[] = [
  {
    name: 'Major Md. Fariqul Islam (Retd)',
    role: 'Chairman & CEO',
    phone: '+880 1712-680068',
    photo: null,
    initials: 'FI',
    message: [
      'Major Md. Fariqul Islam, MBA (Retd) is an ex-cadet of Pabna Cadet College. He was commissioned in the Armoured Corps after training at the Bangladesh Military Academy, and earned an MBA from Manarat International University, Dhaka, where he received the Dean’s Gold Medal.',
      'In 26 years of military service he served as Troop Leader and Squadron Commander in Armoured Corps units, as staff at the Movement & Quartering and Personnel Administration Directorates at Army Headquarters, and as a staff officer in an infantry brigade. He was Operations Staff Officer with Banabat-3 in the United Nations Iraq-Kuwait Observer Mission, and second in command at STMK (Skilled Technical Manpower in Kuwait). He received advanced training on the T69 tank in China and in interrogation and intelligence in Pakistan.',
      'He spent four years at the Army Security Unit and two at the Directorate General of Forces Intelligence (DGFI). He is the founding Chairman & CEO of Fair Security & Logistics Services, whose security professionals work for NGOs, banks, factories, warehouses, government organisations and corporate houses.',
      '“Our aim is to create more job opportunities for the thousands of unemployed youth, in a country where people are forced to go to the extreme limit to make a living to support their poor families.”',
      'He is a member of RAOWA, plays football and has travelled across Asia and Africa.',
    ],
  },
  {
    name: 'Md. Saiful Islam',
    role: 'Director',
    phone: '+880 1713-086685',
    photo: `${CMS}/management_images/1776663490_69e5bbc2ae2fc.png`,
    initials: 'SI',
    message: [
      'Fair Security & Logistics Services was established to stand beside the people of this country, to support them in doing good and to create meaningful change in society. Unemployment remains one of the most serious challenges facing our nation, especially for communities without access to education, skills or financial resources.',
      'We are committed to supporting people with limited education or training who struggle to meet even their basic needs. Without proper work, many are pushed into difficult circumstances that harm their lives and their families.',
      'We believe in creating opportunities that restore dignity, provide stability and help people build a future grounded in respect and justice. This is more than a business for us. It is our Magnum Opus.',
    ],
  },
  { name: 'Mohammad Shalim', role: 'Director, Admin', phone: '01732-337700', photo: null, initials: 'MS' },
  { name: 'Rabby Firoz', role: 'Director, Management', phone: '01717-094877', photo: null, initials: 'RF' },
  { name: 'A.B.M Atiqul Ashfar (Ex Cadet)', role: 'Legal Adviser', phone: '01716-036927', photo: null, initials: 'AA' },
  { name: 'Arshaduzzaman Shimul', role: 'Manager, Operations', phone: '01717-506918', photo: `${CMS}/management_images/1776667264_69e5ca80b0dd9.png`, initials: 'AS' },
  { name: 'Sgt. Md. Selim Reza (Rtd.)', role: 'Manager, Operations', phone: '01677-510967', photo: `${CMS}/management_images/1776667428_69e5cb24008ed.png`, initials: 'SR' },
  { name: 'Rakubul Islam Rana', role: 'Manager, Operations', phone: '01322-397625', photo: `${CMS}/management_images/1776667510_69e5cb761b932.png`, initials: 'RR' },
];

export type Partner = { name: string; since: string; year: number; month: number; logo: string };

const p = (name: string, since: string, file: string): Partner => {
  const [m, y] = since.split(' ');
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return { name, since, year: Number(y), month: months.indexOf(m.slice(0, 3)) + 1, logo: `${CMS}/uploads/partners/${file}` };
};

export const partners: Partner[] = [
  p('BRAC Bank', 'May 2016', '1771182649_69921a39f194b.png'),
  p('Meghna Bank', 'August 2016', '1771182809_69921ad9dc87d.png'),
  p('Jamuna Bank PLC', 'September 2016', '1771182553_699219d9bad6a.png'),
  p('OEN Bank PLC', 'April 2017', '1771182486_69921996d6a36.jpg'),
  p('Dutch-Bangla Bank Limited', 'January 2018', '1771182596_69921a0480d76.png'),
  p('Link3', 'June 2018', '1771182168_69921858cbac3.jpg'),
  p('First Security Islami Bank PLC', 'November 2018', '1771182753_69921aa1c6159.png'),
  p('Standard Bank Limited', 'December 2018', '1771182704_69921a708086e.png'),
  p('Green Field', 'August 2019', '1771182277_699218c599afc.jpg'),
  p('Citygroup', 'October 2022', '1771182226_699218923abc9.jpg'),
  p('Union Bank PLC', 'April 2025', '1771182350_6992190e6b633.jpg'),
  p('IFIC Bank PLC', 'February 2026', '1771181977_69921799e49a7.jpg'),
  p('Modhumoti Bank PLC', 'March 2026', '1771182118_699218266cc79.jpg'),
];

const g = (f: string) => `${CMS}/uploads/galleries/${f}.jpg`;
export const gallery: string[] = [
  '1776670270_69e5d63e772ea', '1776671738_69e5dbfa5e066', '1776670455_69e5d6f7a8b21', '1776670270_69e5d63e81282',
  '1776671738_69e5dbfa69c81', '1776670270_69e5d63e8be5f', '1776671738_69e5dbfa70ca6', '1776670455_69e5d6f7af1f8',
  '1776670270_69e5d63e960fc', '1776671738_69e5dbfa7adf5', '1776670270_69e5d63e9c93f', '1776671738_69e5dbfa81587',
  '1776670455_69e5d6f7b4da5', '1776670270_69e5d63ea144a', '1776671738_69e5dbfa8afeb', '1776670270_69e5d63ea9749',
  '1776671738_69e5dbfa94ab2', '1776670270_69e5d63eae822', '1776671738_69e5dbfaa0037', '1776670270_69e5d63eb2937',
  '1776671738_69e5dbfaa9a99', '1776670270_69e5d63ebdc73', '1776671738_69e5dbfab3b4a', '1776671738_69e5dbfabe569',
  '1776671738_69e5dbfac5ba5', '1776671738_69e5dbfacd14d', '1776671738_69e5dbfad7b07', '1776671738_69e5dbfae227d',
  '1776671738_69e5dbfaebb6e', '1776671739_69e5dbfb0193b', '1776671739_69e5dbfb0c019', '1776671739_69e5dbfb134f3',
  '1776671739_69e5dbfb1a751',
].map(g);

export const pageImages = {
  aboutTeam: `${CMS}/uploads/about_page_banners/1771209423_699282cf64252.jpg`,
  journey: `${CMS}/uploads/our_journeys/1771208495_69927f2f2fa34.jpg`,
  mission: `${CMS}/uploads/missions/1771210075_6992855b8d2a2.jpg`,
  vision: `${CMS}/uploads/vissions/1771210767_6992880f559fb.jpg`,
  services: `${CMS}/uploads/service_page_banners/1771211942_69928ca631f5b.jpg`,
  management: `${CMS}/uploads/management_page_banners/1771212485_69928ec54613c.jpg`,
  certificates: `${CMS}/uploads/certification_page_banners/1771213822_699293fe54b36.jpg`,
  contact: `${CMS}/uploads/contact_page_banners/1771215565_69929acde6c04.jpg`,
};

export const values = [
  { name: 'Compassion', text: 'Clients and their assets sit at the centre of our work, served with respect, compassion and dignity.' },
  { name: 'Commitment', text: 'We keep our clients’ trust by holding the highest professional standards and integrity.' },
  { name: 'Excellence', text: 'We keep looking for better ways to raise the quality of our service.' },
  { name: 'Team work', text: 'We pool our skills, knowledge and experience for the client’s benefit.' },
  { name: 'Value', text: 'We always look to create and deliver value for the client.' },
  { name: 'Ethnicity & culture', text: 'We keep a multi-ethnic, multi-cultural workplace and promote equal opportunity for women and men.' },
];

export const offices = [
  { name: 'Head office, Uttara', short: 'Priyanka City, Sector 12, Uttara', detail: company.address, query: 'Priyanka City Sector 12 Uttara Dhaka' },
  { name: 'Dhaka office, Gulshan', short: 'Gulshan, Dhaka', detail: 'Gulshan, Dhaka', query: 'Gulshan Dhaka' },
  { name: 'Chattogram office, Agrabad', short: 'Agrabad, Chattogram', detail: 'Agrabad, Chattogram', query: 'Agrabad Chattogram' },
];

export const districtsByDivision: Record<string, string[]> = {
  Dhaka: ['Dhaka', 'Gazipur', 'Narayanganj', 'Narsingdi', 'Manikganj', 'Munshiganj', 'Tangail', 'Kishoreganj', 'Faridpur', 'Gopalganj', 'Madaripur', 'Shariatpur', 'Rajbari'],
  Chattogram: ['Chattogram', 'Cox’s Bazar', 'Bandarban', 'Rangamati', 'Khagrachhari', 'Feni', 'Noakhali', 'Lakshmipur', 'Cumilla', 'Brahmanbaria', 'Chandpur'],
  Rajshahi: ['Rajshahi', 'Natore', 'Naogaon', 'Chapainawabganj', 'Pabna', 'Sirajganj', 'Bogura', 'Joypurhat'],
  Khulna: ['Khulna', 'Jashore', 'Satkhira', 'Bagerhat', 'Narail', 'Jhenaidah', 'Magura', 'Chuadanga', 'Meherpur', 'Kushtia'],
  Barishal: ['Barishal', 'Bhola', 'Patuakhali', 'Pirojpur', 'Jhalokathi', 'Barguna'],
  Sylhet: ['Sylhet', 'Sunamganj', 'Habiganj', 'Moulvibazar'],
  Rangpur: ['Rangpur', 'Dinajpur', 'Thakurgaon', 'Panchagarh', 'Nilphamari', 'Lalmonirhat', 'Kurigram', 'Gaibandha'],
  Mymensingh: ['Mymensingh', 'Jamalpur', 'Netrokona', 'Sherpur'],
};

export const nav = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/management', label: 'Management' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/partners', label: 'Partners' },
  { to: '/certifications', label: 'Certifications' },
  { to: '/contact', label: 'Contact' },
];

export const mapsLink = (q: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
