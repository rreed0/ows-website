import { Metadata } from 'next';

export const business = {
  name: 'Oregon Water Services, Inc.',
  phoneDisplay: '(541) 342-1718',
  phoneHref: 'tel:+15413421718',
  addressLine1: '30086 Federal Lane',
  cityStateZip: 'Eugene, OR 97402',
  fullAddress: '30086 Federal Lane, Eugene, OR 97402',
  directionsHref: 'https://maps.google.com/maps?daddr=30086%20Federal%20Lane,%20Eugene,%20OR%2097402',
  license: 'CCB #133505 / 7-103CPI',
  hours: [
    ['Mon', '8:00AM-5:00PM'],
    ['Tue', '8:00AM-5:00PM'],
    ['Wed', '8:00AM-5:00PM'],
    ['Thu', '8:00AM-5:00PM'],
    ['Fri', '8:00AM-5:00PM'],
    ['Sat', 'Closed'],
    ['Sun', 'Closed'],
  ] as const,
  serviceArea: 'Eugene, OR and surrounding areas',
  logoUrl: 'https://oregonwaterservices.com/files/2020/02/logo.png',
  heroImage:
    'https://oregonwaterservices.com/files/2020/02/1582904808363_bigstock_pouring_clear_filtered_water_f_271537660_1_.jpg',
  wastewaterImage:
    'https://oregonwaterservices.com/files/2020/02/1582904834546_bigstock_tank_or_reservoir_for_biologic_308620687.jpg',
};

export const navItems = [
  { href: '/', label: 'Home' },
  { href: '/about-us', label: 'About Us' },
  { href: '/services/water-filtration-services', label: 'Water Filtration Services' },
  { href: '/services/well-water-services', label: 'Well Water Services' },
  { href: '/services/wastewater-services', label: 'Wastewater Services' },
  { href: '/services/septic-system-repair-services', label: 'Septic System Repair Services' },
  { href: '/services/public-water-system-services', label: 'Public Water System Services' },
  { href: '/testimonials', label: 'Testimonials' },
  { href: '/payment-portal', label: 'Payment Portal' },
  { href: '/contact', label: 'Contact' },
];

export const homepage = {
  title: 'Get Peace of Mind About Your Water',
  subtitle: 'Turn to us for water services & septic system services in Eugene, OR and surrounding areas',
  pandemicNoticeTitle: 'Oregon Water Services Inc hopes that everyone is staying safe and healthy!',
  pandemicNotice:
    'We are following all precautions that we can to ensure our clients and staff are staying safe navigating these uncertain times. With that being said, we are operating within normal business hours Monday- Friday 8AM- 5PM. In order to ensure safety, we have limited staff in the office which may result in longer response times. Our service technicians are still ready to assist you with service calls as you may require them. Please continue to call and make an appointment for services as well as supply pick ups. Thank you for your understanding and cooperation!',
  ctaTitle: 'Can You Rely on Your Water Supply?',
  ctaSubtitle: 'Hire us for water services in Eugene, OR or surrounding areas',
  ctaBody:
    'In order to keep the water supply at your home or commercial facility safe for use, your filtration equipment needs to be operating at maximum capacity. When you need water treatment services in Eugene, OR or surrounding areas, trust the pros at Oregon Water Services, Inc. We can troubleshoot problems, repair faults and replace your equipment so you can relax when you take that sip of water.',
  trustTitle: 'Put your trust in top-quality service',
  trustBody:
    "With over two decades of experience in the trade, we're prepared to tackle even the trickiest filtration or septic issue. You can count on the capable Oregon Water Services crew for thorough and efficient service.",
  trustList: [
    'Water filtration services',
    'Well water services',
    'Septic system repair services',
    'Public water system maintenance',
  ],
  storefront:
    'You can also visit our storefront to purchase the products and parts you need to keep your water systems functioning properly. To get a free estimate on a wide range of water services in Eugene, OR or surrounding areas, contact us now.',
  whyTitle: 'Why should you choose Oregon Water Services?',
  whyBody:
    "When it comes to septic system services, don't trust an amateur with your tank. Avoid the mess and stress of septic disasters by hiring a qualified professional.",
  certifications: [
    'Wastewater Operator certification',
    'Oregon Health Authority Drinking Water Services certification',
    'Limited Pump Installation license',
    "We're fully insured for your protection",
  ],
  wastewaterCtaTitle: "Don't Let Wastewater Get Into Your Home",
  wastewaterCtaSubtitle: 'Depend on us for septic system services in the Eugene, OR area',
};

export type ServicePage = {
  slug: string;
  navLabel: string;
  title: string;
  heroTitle: string;
  heroSubtitle?: string;
  introTitle: string;
  intro: string[];
  sectionTitle?: string;
  sectionIntro?: string;
  bullets?: string[];
  closing: string;
  imageUrl: string;
  metaDescription: string;
};

export const servicePages: ServicePage[] = [
  {
    slug: 'water-filtration-services',
    navLabel: 'Water Filtration Services',
    title: 'Water Filtration Services',
    heroTitle: 'Is Your Water Safe to Drink?',
    heroSubtitle: 'Call us today for water services in the Eugene, OR area!',
    introTitle: 'Find out with water filtration services in Eugene, OR or surrounding areas',
    intro: [
      'Are you sure the water flowing into your home in Eugene, OR or the surrounding areas is safe to drink? Play it safe by scheduling water filtration services from Oregon Water Services, Inc. Our experts can install equipment that rids your water of dangerous chemicals and improves the taste and quality of your water.',
      'Get a free estimate on water filtration services—contact us today.',
    ],
    sectionTitle: 'Does your water contain these contaminants?',
    sectionIntro: 'A water filtration system installation can make your well or city water safer to drink by removing contaminants like:',
    bullets: [
      'E. coli, a bacterium that can impair your digestive system.',
      'Heavy metals that can cause brain, blood cell and kidney damage.',
      'Nitrites and nitrates, which are especially harmful to young children.',
    ],
    closing:
      'Protect your family from contaminated water. Call 541-342-1718 now to schedule a water filtration system installation in Eugene, OR or surrounding areas.',
    imageUrl:
      'https://oregonwaterservices.com/files/2020/02/1582904250351_bigstock_young_man_in_workwear_using_pl_315424654.jpg',
    metaDescription:
      'Schedule water filtration services from Oregon Water Services, Inc. in Eugene, OR and surrounding areas.',
  },
  {
    slug: 'well-water-services',
    navLabel: 'Well Water Services',
    title: 'Well Water Services',
    heroTitle: 'Keep Your Well Water Flowing Freely',
    introTitle: 'Count on us for well water services in Eugene, OR or surrounding areas',
    intro: [
      'If your well pump malfunctions, you could end up without running water in your home. Turn to the pros at Oregon Water Services, Inc. for prompt well water services in Eugene, OR or surrounding areas. We can repair your existing system or install a new one so you can continue to enjoy the running water you need.',
      'Contact us today to get a free estimate on well water services.',
    ],
    sectionTitle: "5 signs it's time to call a well pump contractor",
    bullets: [
      'Your pump continuously cycles on and off.',
      'Your power bill spikes for no apparent reason.',
      'Your water pressure is unusually low or keeps fluctuating.',
      'Your water quality has changed or contains sediment.',
      "Your faucet doesn't produce water when turned on.",
    ],
    closing:
      'Call 541-342-1718 now to schedule well pump repair services in Eugene, OR or surrounding areas.',
    imageUrl:
      'https://oregonwaterservices.com/files/2020/02/1582904265093_stainless_faucet_861414_1_.jpg',
    metaDescription:
      'Prompt well water and well pump repair services in Eugene, OR and surrounding areas.',
  },
  {
    slug: 'wastewater-services',
    navLabel: 'Wastewater Services',
    title: 'Wastewater Services',
    heroTitle: 'Pump Repair and Replacement Services',
    introTitle: 'Call us today for septic system services in the Eugene, OR area',
    intro: [
      'Oregon Water Services is here to adhere to your needs no matter how big or small the job. We support wastewater systems with repair, replacement, maintenance, and contract service options.',
    ],
    sectionTitle: 'Services',
    bullets: [
      'Control panels',
      'Simplex, duplex and multiple pumps',
      'High head and low head pumps',
      'Effluent and solids handling pumps',
      'Sewage grinder pumps',
      'Lift stations',
      'Float switches and alarms',
    ],
    closing:
      'We also provide confined space entry, operation and maintenance contract services for sand filters, re-circulating gravel filters, pressure distribution, advanced treatment technology, pump to gravity systems, and preventative maintenance for sampling requirements, treatment units, septic tanks, pump tanks, pump systems, electrical components, and electrical controls.',
    imageUrl:
      'https://oregonwaterservices.com/files/2020/02/1582904782947_bigstock_two_glasses_of_water_in_kitche_313231786.jpg',
    metaDescription:
      'Wastewater, septic system maintenance, and pump repair services in Eugene, OR.',
  },
  {
    slug: 'septic-system-repair-services',
    navLabel: 'Septic System Repair Services',
    title: 'Septic System Repair Services',
    heroTitle: "Don't Let That Trickle Become a Flood",
    introTitle: 'Count on us for septic system maintenance & more!',
    intro: [
      "There's almost nothing worse than seeing or smelling the results of a septic tank malfunction. Luckily, you can count on the Oregon Water Services, Inc. crew for prompt repairs in Eugene, OR or surrounding areas.",
      'Keeping your system functional with routine septic system maintenance can help you avoid the mess and stress of a breakdown. Our team will inspect every part of your septic system to find and fix minor faults before they can lead to a serious problem. We\'re a DEQ-certified wastewater system maintenance provider.',
    ],
    sectionTitle: 'You probably need a septic system repair if you notice:',
    bullets: [
      'Water pooling in the yard near your tank or drain field.',
      'Foul odors near the drain field or around the tank.',
      'Slow drains or backups inside the home.',
      'Alarms, float issues, or other warning signs from the system.',
    ],
    closing:
      'Schedule septic system maintenance at your Eugene, OR area home or commercial facility. Call 541-342-1718 today.',
    imageUrl:
      'https://oregonwaterservices.com/files/2020/02/1582904834546_bigstock_tank_or_reservoir_for_biologic_308620687.jpg',
    metaDescription:
      'Septic system repair and maintenance services in Eugene, OR and surrounding areas.',
  },
  {
    slug: 'public-water-system-services',
    navLabel: 'Public Water System Services',
    title: 'Public Water System Services',
    heroTitle: 'Provide Safe Water at Your Facility',
    introTitle: 'We offer public water system maintenance in the Eugene, OR area',
    intro: [
      "If you run a public facility in Eugene, OR or surrounding areas, there are guidelines you'll have to follow to keep your water system safe for public use. With small public water system services from Oregon Water Services, Inc., we'll help you stay on top of compliance and repairs.",
      'To get a free estimate on small public water system services, reach out to us today.',
    ],
    sectionTitle: 'We proudly provide small public water system services for:',
    bullets: ['Homeowners associations', 'Mobile home parks', 'Campgrounds', 'Restaurants', 'Strip malls', 'Schools'],
    closing:
      "Need help making sure the water at your facility is safe? When you hire us for public water system maintenance, we'll help you stay in compliance with local regulations by sampling your water and filing reports. Call 541-342-1718 now to schedule public water system maintenance in Eugene, OR or surrounding areas.",
    imageUrl:
      'https://oregonwaterservices.com/files/2020/02/1582904790011_water_flows_from_the_tap_to_sink_6256_2_.jpg',
    metaDescription:
      'Small public water system services and maintenance in Eugene, OR and surrounding areas.',
  },
];

export const aboutPage = {
  heroTitle: 'About Oregon Water Services, Inc.',
  body: [
    'Our business is divided into two areas of operation, potable and non-potable water. In the potable side we install water treatment equipment, water well pumps and accessories, perform scheduled and non-scheduled maintenance on water systems, repair pumps and retail pumps and accessories. On the non-potable side we make repairs to existing systems and maintain wastewater systems on a scheduled basis. Many of our customers are mobile home parks, schools, manufacturing plants and residential customer. Our customers rely on us to maintain their drinking water systems and wastewater systems which ensures them of safe drinking water and protection our environment. We have been performing these services in our area for over 30 years.',
    'We deal, install, repair and service all major brands of pumps and pump related equipment, including softeners, UV systems, wells, tanks, and filtration systems.',
    'We can provide operation and maintenance for on-site treatment plants and sewage pump lift stations. We also handle a number of wastewater accounts which include monitor well testing, monthly and quarterly maintenance, lab testing and required end of the year reports to the DEQ.',
    'Oregon Water Services, Inc. is a member of several professional organizations including AWWA and O2WA.',
  ],
  historyTitle: 'A History of Excellence in the Eugene area',
  historyBody: [
    'Oregon Water Services Inc has served its customers with a commitment to service and value. We have the experience and expertise to get the job done right the first time. Our skilled professionals use only the finest tools and materials. We provide personalized service and affordable service rates.',
    "And if there's anything else we can do to make your experience any better, just ask. We appreciate your interest and look forward to earning your business.",
  ],
};

export const contactPage = {
  eyebrow: 'Find Water Services in Eugene, OR and surrounding areas',
  heroTitle: 'Contact Oregon Water Services, Inc. for all your filtration needs',
  sectionTitle: 'We offer septic system services and other water services in the Eugene, OR area',
  body: 'Thank you for visiting our website. Oregon Water Services, Inc. is a licensed water services provider based in Eugene, OR and serving surrounding areas. Turn to us first when you need septic system services, water filtration services, well water services or public water system maintenance.',
  cta: 'Call 541-342-1718 to schedule a free consultation, or use the form on this page to email us.',
};

export const testimonials = [
  {
    name: 'Steve B.',
    quote: 'Answered our calls and questions and responded in a timely manner, Have been providing our septic service contract for two years, excellent',
  },
  {
    name: 'Mike S.',
    quote:
      'Oregon water service is absolutely the best company you could choose for all your water needs. Their service techs and office staff is BEST IN CLASS! We highly recommend these folks and have used them for the past 10 years and we\'ve never been disappointed.',
  },
  {
    name: 'Myrna S.',
    quote:
      'Our well had some issues with bacteria and nitrates. Contacted Oregon Water services. We had sold the house and needed it taken care of right away before closing. Dan was extremely helpful! He answered my questions and told me exactly what we needed. They installed a water softener and UV system quickly and efficiently. Just what we needed, water was pure again and buyer was happy. Thank you so much for your great service. You are number one!!',
  },
  { name: 'Alex King', quote: 'Great company, very polite owner. Called in knowing nothing and he was very courteous and didnt make me feel unwanted. Would recommend to everyone.' },
  { name: 'Juine C.', quote: 'Great customer service! Conscientious, polite and knowledgeable staff. Job well done, reasonable pricing and super follow-up.' },
  {
    name: 'Steve W.',
    quote:
      "OWS did not disappoint! While having a home built, the county needed to sign off on the plumbing, but we didn't have a pressure tank. Dan at OWS promptly brought and hooked up a temporary tank so we could pass inspection within hours of calling. OWS then came and hooked up the permanent tank, tested and shocked our well at a very reasonable price!",
  },
  {
    name: 'Chance S.',
    quote:
      "We just moved into our new house and our well had a very nasty taste and smell. Corey came out, found the problem and fixed it right away. We can finally drink our water without getting sick and run our water without smelling eggs. Thank you so much we can't recommend them enough for any one with water issues.",
  },
  {
    name: 'Lyndsey B.',
    quote:
      'We had a slight emergency with our septic and contact Oregon Water Services. They squeeze us in for same-day inspection and repair. Their office staff and technicians were very polite and informative. We will be calling them again!',
  },
  {
    name: 'Casey R.',
    quote:
      "The girl on the phone was super helpful, contacted her boss and called me right back to tell me they could be out here within a half hour. I'm still in shock they were able to get a tech down here in 30 minutes at the end of the day on a Friday. Thanks so much y'all!",
  },
  {
    name: 'Pete D.',
    quote:
      'Dan explained what would be needed for our pump-house project and provided an accurate cost estimate. Technicians quickly completed the job in a professional and workmanlike manner.',
  },
  {
    name: 'Shawna R.',
    quote:
      'Put in a brand new system. Works great and the customer service was amazing. Dan also took the time to show me how to run and take care of my new system multiple times. They are very patient with newbie well owners.',
  },
];

export const paymentPortal = {
  title: 'Please call our office at 541-342-1718 to take care of any payments.',
};

export const employeeResource = {
  title: 'This content is password protected.',
  subtitle: 'To view it please enter your password below:',
};

export const siteMetadata: Metadata = {
  metadataBase: new URL('https://oregonwaterservices.com'),
  title: {
    default: 'Oregon Water Services, Inc.',
    template: '%s | Oregon Water Services, Inc.',
  },
  description:
    'Keep your water running with the help of Oregon Water Services, Inc. We provide expert well water & septic system services. Visit our office to purchase water filters and more.',
  alternates: {
    canonical: '/',
  },
};

export function getServiceBySlug(slug: string) {
  return servicePages.find((service) => service.slug === slug);
}
