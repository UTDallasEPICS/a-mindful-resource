export interface ResourceSeedItem {
  name: string
  category: string
  description: string
  audience: string
  cost: string
  goodFit: string
  phoneNumber: string | null
  website: string | null
  city: string | null
  zipCode: string | null
}

export const initialResources: ResourceSeedItem[] = [
  {
    name: 'Therapy for Black Men',
    category: 'For Black Men',
    description:
      'A directory connecting Black men with culturally competent therapists who understand the unique challenges facing Black men. Real talk, real support.',
    audience: 'Black men seeking therapy with someone who gets it',
    cost: 'Varies by therapist — many accept insurance',
    goodFit:
      "You want a therapist who understands the Black male experience and won't judge you for seeking help.",
    phoneNumber: null,
    website: 'https://therapyforblackmen.org',
    city: 'Dallas',
    zipCode: null,
  },
  {
    name: 'Black Men Heal',
    category: 'For Black Men',
    description:
      'Provides free mental health treatment to Black men. Up to 8 free therapy sessions — no insurance needed, no excuses needed.',
    audience: 'Black men who need therapy but cost is a barrier',
    cost: 'Free (up to 8 sessions)',
    goodFit: "You've been thinking about therapy but cost has been holding you back.",
    phoneNumber: null,
    website: 'https://blackmenheal.org',
    city: 'Dallas',
    zipCode: null,
  },
  {
    name: 'The Confess Project',
    category: 'Community & Support',
    description:
      'Training barbers as mental health advocates in their communities. Because sometimes the barbershop is the safest space to open up.',
    audience: 'Black men and boys who find community in barbershops',
    cost: 'Free',
    goodFit: "You want to talk about what's on your mind in a space that already feels like home.",
    phoneNumber: null,
    website: 'https://theconfessprojectofamerica.org/',
    city: 'Dallas',
    zipCode: null,
  },
  {
    name: "Brother, You're on My Mind (NAMI)",
    category: 'For Black Men',
    description:
      'A faith-based outreach program addressing mental health in the African American community, particularly for men. Conversations rooted in trust.',
    audience: 'Black men in faith communities who want support',
    cost: 'Free',
    goodFit:
      "You're connected to a faith community and want mental health support that respects your spiritual life.",
    phoneNumber: null,
    website: 'https://www.nami.org',
    city: 'Dallas',
    zipCode: null,
  },
  {
    name: 'Bro Chill™ (AMRI)',
    category: 'Peer Support',
    description:
      'A peer-led mental wellness experience for Black and Brown men. Real conversations, real connection, and real growth.',
    audience: 'Black and Brown men looking for brotherhood and mental wellness',
    cost: 'Free',
    goodFit: 'You want a space where you can breathe, talk, and grow with other men who get it.',
    phoneNumber: '(214) 506-0691',
    website: 'https://www.amindfulresourceinc.org/programs/bro-chill',
    city: 'Dallas',
    zipCode: null,
  },
  {
    name: 'Henry Health',
    category: 'Therapy & Counseling',
    description:
      'Connecting Black men with Black male therapists. Because representation matters in the therapy room too.',
    audience: 'Black men who want a Black male therapist',
    cost: 'Accepts insurance — many options available',
    goodFit: 'You want a therapist who looks like you and has walked a similar path.',
    phoneNumber: null,
    website: 'https://henryhealth.com',
    city: 'Dallas',
    zipCode: null,
  },
  {
    name: 'Man Therapy',
    category: 'Crisis Support',
    description:
      'A mental health resource designed specifically for men, using humor and straight talk to break through stigma.',
    audience: 'Men looking for straightforward mental health tools',
    cost: 'Free',
    goodFit: 'You want practical, down-to-earth tools to check in on your well-being.',
    phoneNumber: null,
    website: 'https://mantherapy.org',
    city: 'Dallas',
    zipCode: null,
  },
  {
    name: 'The Steve Fund',
    category: 'Youth Services',
    description:
      'Focused on the mental health of young people of color. Programs, crisis support, and resources designed for the next generation.',
    audience: 'Young people of color (ages 15-25)',
    cost: 'Free',
    goodFit: 'You want resources built specifically by and for youth of color.',
    phoneNumber: null,
    website: 'https://www.stevefund.org',
    city: 'Dallas',
    zipCode: null,
  },
  {
    name: 'Teen Health Connection',
    category: 'For Youth',
    description:
      'Providing adolescent-focused healthcare including mental health counseling, support groups, and wellness education for teens in Dallas.',
    audience: 'Teens (ages 12-18) in the Dallas area needing mental health support',
    cost: 'Sliding scale — accepts most insurance',
    goodFit:
      "You're a teen looking for a safe space to talk about what you're going through, or a parent seeking support for your teen.",
    phoneNumber: null,
    website: 'https://www.teenhealthconnection.org/',
    city: 'Dallas',
    zipCode: null,
  },
  {
    name: "Brother, You're on My Mind (Omega Psi Phi + NIMHD)",
    category: 'For Black Men',
    description:
      'Free toolkits and community conversations from Omega Psi Phi and NIMHD to help Black men talk openly about depression and stress.',
    audience: 'Black men, families, and community groups starting mental health conversations',
    cost: 'Free',
    goodFit:
      'You want trusted information to check in on yourself or a brother, or host a community conversation.',
    phoneNumber: null,
    website: 'https://www.nimhd.nih.gov',
    city: 'Dallas',
    zipCode: null,
  },
  {
    name: 'Bro RISE™ (AMRI)',
    category: 'For Youth',
    description:
      'Youth leadership and emotional wellness programming building resilience, identity, strength, and empowerment for young men in Dallas.',
    audience: 'Young Black and Brown men in Dallas seeking leadership and wellness',
    cost: 'Free',
    goodFit: 'You want to build confidence, connect with mentors, and grow emotionally.',
    phoneNumber: '(214) 506-0691',
    website: 'https://www.amindfulresourceinc.org/programs/bro-rise',
    city: 'Dallas',
    zipCode: null,
  },
  {
    name: 'Youth Emotional First Aid™ (AMRI)',
    category: 'For Youth',
    description:
      'Training for adults to recognize and respond to youth emotional distress early before it escalates into a crisis.',
    audience: 'Educators, coaches, parents, faith leaders, and adults supporting youth',
    cost: 'Sliding scale — contact for training pricing',
    goodFit: 'You care for or work with young people and want practical tools to support them.',
    phoneNumber: '(214) 506-0691',
    website: 'https://www.amindfulresourceinc.org/programs/youth-first-aid',
    city: 'Dallas',
    zipCode: null,
  },
  {
    name: 'Momentous Institute',
    category: 'For Families',
    description:
      'Trauma-informed, culturally responsive therapy and parent support in English and Spanish across DFW, in-person and via telehealth.',
    audience: 'Children ages 0 to 15 and their families anywhere in DFW',
    cost: 'Sliding scale; no one denied for inability to pay',
    goodFit:
      'You want affordable, family-centered therapy for a child 15 or under in English or Spanish.',
    phoneNumber: '(214) 916-4000',
    website: 'https://momentousinstitute.org',
    city: 'Dallas',
    zipCode: null,
  },
  {
    name: 'Dallas 24 Hour Club',
    category: 'Crisis Support',
    description:
      'Safe, 24/7 sober transitional living and on-site recovery meetings in Dallas for adults rebuilding from alcohol or drug addiction.',
    audience: 'Adults in Dallas experiencing homelessness and addiction',
    cost: 'Free / no one turned away for lack of funds',
    goodFit: "You're ready to get sober and need a safe place to live while rebuilding.",
    phoneNumber: '(214) 823-3200',
    website: 'https://dallas24hourclub.org',
    city: 'Dallas',
    zipCode: null,
  },
  {
    name: 'Lena Pope',
    category: 'For Families',
    description:
      'Culturally responsive mental health counseling and family support services for children, teens, and families across DFW.',
    audience: 'Children, teens, and families in DFW needing counseling',
    cost: 'Sliding scale — accepts Medicaid',
    goodFit: 'Your family needs counseling support from a culturally responsive provider.',
    phoneNumber: '(817) 255-2500',
    website: 'https://lenapope.org',
    city: 'Fort Worth',
    zipCode: null,
  },

  {
    name: 'NAMI North Texas',
    category: 'Community & Support',
    description:
      'Local NAMI affiliate serving North Texas with free peer-led support groups, family education classes, and mental health advocacy in the Dallas area.',
    audience: 'Individuals and families in North Texas navigating mental health conditions',
    cost: 'Free programs and support groups',
    goodFit:
      'You want free local support groups or family education in the Dallas / North Texas area.',
    phoneNumber: '(214) 341-7133',
    website: 'https://www.naminorthtexas.org',
    city: 'Dallas',
    zipCode: '75204',
  },
  {
    name: 'Here For Texas / Grant Halliburton Foundation',
    category: 'Community & Support',
    description:
      'North Texas mental health and addiction resource hub and navigator helpline connecting callers to local providers, treatment options, and support services (English and Spanish).',
    audience:
      'North Texans, parents, and caregivers looking for local mental health or addiction care',
    cost: 'Free navigation helpline',
    goodFit:
      "You aren't sure what kind of care you need in North Texas and want a navigator to point you to options.",
    phoneNumber: '(972) 525-8181',
    website: 'https://www.granthalliburton.org/herefortexas',
    city: 'Dallas',
    zipCode: '75247',
  },
  {
    name: 'Metrocare Services',
    category: 'Therapy & Counseling',
    description:
      'Major North Texas behavioral health, psychiatric, and developmental/substance use provider operating adult and family clinics across Dallas County.',
    audience:
      'Dallas County adults, youth, and families seeking outpatient mental health or psychiatric services',
    cost: 'Accepts insurance — sliding scale and public programs available',
    goodFit:
      'You want an established local Dallas clinic for ongoing mental health or psychiatric care.',
    phoneNumber: '(214) 330-0036',
    website: 'https://www.metrocareservices.org',
    city: 'Dallas',
    zipCode: '75211',
  },
  {
    name: 'Child & Family Guidance Center (Dallas)',
    category: 'For Families',
    description:
      'Dallas-area behavioral and mental health center offering counseling, psychiatric services, and family support across North Texas locations.',
    audience:
      'Children, teens, adults, and families in Dallas and surrounding North Texas communities',
    cost: 'Sliding scale and insurance options available',
    goodFit:
      'Your child, teen, or family needs local counseling or behavioral health care in the DFW area.',
    phoneNumber: '(214) 351-3490',
    website: 'https://www.childrenandfamilies.org',
    city: 'Dallas',
    zipCode: '75235',
  },
  {
    name: '988 Suicide & Crisis Lifeline',
    category: 'Crisis Support',
    description:
      'Free, confidential 24/7 crisis support by call, text, or chat for emotional distress, mental health crises, or suicidal thoughts, with options for Spanish and LGBTQ+ youth.',
    audience: 'Anyone experiencing emotional distress or a mental health crisis',
    cost: 'Free',
    goodFit:
      'You or someone you care about needs immediate, free, confidential crisis support any time of day.',
    phoneNumber: '988',
    website: 'https://988lifeline.org',
    city: 'Dallas',
    zipCode: null,
  },
  {
    name: 'The Trevor Project',
    category: 'Crisis Support',
    description:
      'Free, confidential 24/7 crisis intervention and suicide prevention support for LGBTQ+ young people via phone, text, and online chat.',
    audience: 'LGBTQ+ youth and young adults needing crisis support',
    cost: 'Free',
    goodFit:
      'You are an LGBTQ+ young person looking for affirming, confidential crisis support 24/7.',
    phoneNumber: '(866) 488-7386',
    website: 'https://www.thetrevorproject.org',
    city: 'Dallas',
    zipCode: null,
  },
  {
    name: 'Open Path Psychotherapy Collective',
    category: 'Therapy & Counseling',
    description:
      'Nonprofit network connecting individuals, couples, and families with licensed therapists offering reduced sliding-scale session rates.',
    audience: 'People without sufficient insurance coverage seeking affordable therapy sessions',
    cost: 'Low-cost / sliding scale',
    goodFit: 'Out-of-pocket therapy costs are high and you want reduced sliding-scale rates.',
    phoneNumber: null,
    website: 'https://openpathcollective.org',
    city: 'Dallas',
    zipCode: null,
  },
  {
    name: 'Inclusive Therapists',
    category: 'Therapy & Counseling',
    description:
      'Directory focused on connecting clients with culturally responsive, neurodiversity-affirming, and LGBTQIA+-inclusive mental health providers.',
    audience: 'Clients seeking identity-affirming or neurodiversity-aware therapy',
    cost: 'Varies by therapist — insurance and sliding scale options vary',
    goodFit: 'You prioritize neurodiversity-affirming or culturally inclusive care.',
    phoneNumber: null,
    website: 'https://www.inclusivetherapists.com',
    city: 'Dallas',
    zipCode: null,
  },
  {
    name: 'Therapy for Black Girls',
    category: 'Therapy & Counseling',
    description:
      'Online directory and community space helping Black women and girls find culturally competent therapists, including insurance and pro bono filters.',
    audience:
      'Black women, girls, and femmes looking for a Black female or culturally aligned therapist',
    cost: 'Varies by therapist — accepts insurance and pro bono options vary',
    goodFit:
      'You want to search specifically for a Black woman therapist with insurance or affordable options.',
    phoneNumber: null,
    website: 'https://therapyforblackgirls.com',
    city: 'Dallas',
    zipCode: null,
  },
  {
    name: 'Latinx Therapy',
    category: 'Therapy & Counseling',
    description:
      'Directory of bilingual and culturally grounded Latinx mental health providers offering therapy and educational resources.',
    audience:
      'Latinx individuals, families, and Spanish-speaking clients seeking culturally aligned care',
    cost: 'Varies by provider',
    goodFit: 'You want a bilingual or culturally attuned Latinx therapist.',
    phoneNumber: null,
    website: 'https://latinxtherapy.com',
    city: 'Dallas',
    zipCode: null,
  },
]
