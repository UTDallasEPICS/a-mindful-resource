export interface ServiceSeedItem {
  name: string
  phoneNumber: string | null
  URL: string | null
  email: string | null
  description: string
  operatingHours: string
  license_credentials: string
  availability: string
  insuranceAccepted: boolean
  lowCost: boolean
  virtual: boolean
  locations: string[]
  specialty: {
    race: boolean
    gender: boolean
    lgbtq: boolean
    youth: boolean
    adult: boolean
    anxiety: boolean
    trauma: boolean
    couplesCounseling: boolean
  }
}

export const initialServices: ServiceSeedItem[] = [
  {
    "name": "Tony Hunt",
    "phoneNumber": "4698094584",
    "URL": null,
    "email": null,
    "description": "Culturally competent counselor specializing in anxiety and trauma recovery for adults and couples.",
    "operatingHours": "Call for hours",
    "license_credentials": "LPC, MA, NCC, CTMH, CCTP",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": false,
    "virtual": true,
    "locations": [
      "Online (Dallas-based)"
    ],
    "specialty": {
      "race": true,
      "gender": false,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": true,
      "trauma": true,
      "couplesCounseling": true
    }
  },
  {
    "name": "Reinesha Jarman",
    "phoneNumber": "4698741540",
    "URL": null,
    "email": null,
    "description": "Licensed clinical social worker dedicated to providing therapy specifically for the Black community in Dallas.",
    "operatingHours": "Call for hours",
    "license_credentials": "LCSW",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": false,
    "virtual": false,
    "locations": [
      "Dallas, TX 75208"
    ],
    "specialty": {
      "race": true,
      "gender": false,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": false
    }
  },
  {
    "name": "Alfonso Holmes",
    "phoneNumber": "2818015789",
    "URL": null,
    "email": null,
    "description": "Supervisor-level counselor focused on men's mental health, relationship challenges, and personal growth.",
    "operatingHours": "Call for hours",
    "license_credentials": "LPC-S, MA",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": false,
    "virtual": true,
    "locations": [
      "Online (Texas)"
    ],
    "specialty": {
      "race": false,
      "gender": true,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": true
    }
  },
  {
    "name": "Bree Hearn",
    "phoneNumber": "4693064868",
    "URL": null,
    "email": null,
    "description": "Specializes in EMDR and somatic (body-based) therapy for trauma survivors. Helps you process what words alone can't reach.",
    "operatingHours": "Call for hours",
    "license_credentials": "LPC-S, MA, EMDR, Somatic",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": false,
    "virtual": true,
    "locations": [
      "Online (Texas)"
    ],
    "specialty": {
      "race": false,
      "gender": false,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": true,
      "couplesCounseling": false
    }
  },
  {
    "name": "Dr. Shanel D. Harris",
    "phoneNumber": "9724609282",
    "URL": null,
    "email": null,
    "description": "Dual-doctorate psychologist and board-certified behavior analyst providing evidence-based care for complex mental health needs.",
    "operatingHours": "Call for hours",
    "license_credentials": "PsyD, EdD, BCBA",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": false,
    "virtual": true,
    "locations": [
      "Online (Texas)"
    ],
    "specialty": {
      "race": false,
      "gender": false,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": true,
      "trauma": true,
      "couplesCounseling": false
    }
  },
  {
    "name": "Kenyatta Black (Kenyatta Black Counseling)",
    "phoneNumber": "8178393590",
    "URL": "https://kenyattablacklpc.com/",
    "email": null,
    "description": "Trauma-informed counselor offering virtual therapy across Texas — individual, relationship, and trauma-focused care.",
    "operatingHours": "Call for hours",
    "license_credentials": "LPC",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": false,
    "virtual": true,
    "locations": [
      "Dallas, TX 75204"
    ],
    "specialty": {
      "race": true,
      "gender": false,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": true,
      "trauma": true,
      "couplesCounseling": true
    }
  },
  {
    "name": "Landrell Potts (Monarch Family Counseling)",
    "phoneNumber": "4692965673",
    "URL": null,
    "email": null,
    "description": "Family-focused counselor helping families strengthen communication and build healthier relationships.",
    "operatingHours": "Call for hours",
    "license_credentials": "LPC, MS",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": false,
    "virtual": false,
    "locations": [
      "Dallas, TX 75243"
    ],
    "specialty": {
      "race": false,
      "gender": false,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": true
    }
  },
  {
    "name": "Sandra Harris",
    "phoneNumber": "4696328276",
    "URL": null,
    "email": null,
    "description": "Dual-licensed in counseling and chemical dependency, providing integrated care for substance use and mental health.",
    "operatingHours": "Call for hours",
    "license_credentials": "LPC, MA, LCDC",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": false,
    "virtual": true,
    "locations": [
      "Online (Texas)"
    ],
    "specialty": {
      "race": false,
      "gender": false,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": false
    }
  },
  {
    "name": "Tizita Seifu",
    "phoneNumber": "5712007725",
    "URL": null,
    "email": null,
    "description": "Integrates faith, culture, and play therapy to serve children and families from diverse backgrounds.",
    "operatingHours": "Call for hours",
    "license_credentials": "LPC, MA, LPCS, RPT",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": false,
    "virtual": true,
    "locations": [
      "Online (Texas)"
    ],
    "specialty": {
      "race": true,
      "gender": false,
      "lgbtq": false,
      "youth": true,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": true
    }
  },
  {
    "name": "Jennifer Joelle Jacobs",
    "phoneNumber": "2143936690",
    "URL": null,
    "email": null,
    "description": "Specializes in trauma recovery, self-relationship healing, and supporting immigrants navigating identity and belonging.",
    "operatingHours": "Call for hours",
    "license_credentials": "LPC, MS, NCC",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": false,
    "virtual": true,
    "locations": [
      "Online (Texas)"
    ],
    "specialty": {
      "race": false,
      "gender": false,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": true,
      "couplesCounseling": true
    }
  },
  {
    "name": "Mindful Behavioral Solutions (MBS)",
    "phoneNumber": "2143675893",
    "URL": "https://www.mbspsych.org/",
    "email": null,
    "description": "Black-owned psychiatric practice providing evidence-based medication management for depression, anxiety, and more. Serves children, adults, and elderly. Virtual and in-person.",
    "operatingHours": "Call for hours",
    "license_credentials": "PMHNP Team (MSN, APRN)",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": false,
    "virtual": true,
    "locations": [
      "Dallas, TX 75228"
    ],
    "specialty": {
      "race": true,
      "gender": false,
      "lgbtq": false,
      "youth": true,
      "adult": true,
      "anxiety": true,
      "trauma": false,
      "couplesCounseling": false
    }
  },
  {
    "name": "A Therapized Life (ATL) — Melinda",
    "phoneNumber": "2142258761",
    "URL": null,
    "email": null,
    "description": "Board-certified psychiatric nurse practitioner who actually listens. Frustrated with providers who just prescribe without hearing you? Melinda is different.",
    "operatingHours": "Call for hours",
    "license_credentials": "APRN, PMHNP, BC",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": false,
    "virtual": true,
    "locations": [
      "Online Only"
    ],
    "specialty": {
      "race": false,
      "gender": false,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": false
    }
  },
  {
    "name": "Seraphim Mental Wholeness LLC",
    "phoneNumber": "4694150961",
    "URL": null,
    "email": null,
    "description": "Highly endorsed holistic psychiatric practice. Tailored, compassionate care for individuals from diverse backgrounds finding healing and balance.",
    "operatingHours": "Call for hours",
    "license_credentials": "PMHNP (8 Endorsed)",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": false,
    "virtual": false,
    "locations": [
      "Dallas, TX 75204"
    ],
    "specialty": {
      "race": false,
      "gender": false,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": true,
      "trauma": false,
      "couplesCounseling": false
    }
  },
  {
    "name": "Consuela Harris (MindGlamour)",
    "phoneNumber": "4693404645",
    "URL": "https://www.mindglamour.com/",
    "email": null,
    "description": "Trauma-informed psychiatric care addressing ADHD, depression, anxiety, and substance use. Focused on reducing stigma and improving access for underserved communities.",
    "operatingHours": "Call for hours",
    "license_credentials": "DNP-BC",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": false,
    "virtual": false,
    "locations": [
      "Dallas, TX 75247"
    ],
    "specialty": {
      "race": false,
      "gender": false,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": true,
      "trauma": true,
      "couplesCounseling": false
    }
  },
  {
    "name": "Jennifer Adesina",
    "phoneNumber": "4692183356",
    "URL": null,
    "email": null,
    "description": "Integrative psychiatric NP who looks at the whole picture — lifestyle, labs, hormones, stress. Many clients feel better with little to no medication.",
    "operatingHours": "Call for hours",
    "license_credentials": "MSN, APRN, PMHNP (8 Endorsed)",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": false,
    "virtual": false,
    "locations": [
      "Dallas, TX 75206"
    ],
    "specialty": {
      "race": false,
      "gender": false,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": true,
      "trauma": false,
      "couplesCounseling": false
    }
  },
  {
    "name": "Dr. Bridgette Jones (JonesWay Psychiatry)",
    "phoneNumber": "4697707297",
    "URL": null,
    "email": null,
    "description": "Board-certified psychiatrist creating safe spaces for healing and growth. Dedicated to guiding you on your journey to emotional well-being.",
    "operatingHours": "Call for hours",
    "license_credentials": "MD, MS",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": false,
    "virtual": true,
    "locations": [
      "Online (Texas)"
    ],
    "specialty": {
      "race": false,
      "gender": false,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": false
    }
  },
  {
    "name": "Jelilat Omowumi Buhari",
    "phoneNumber": "4695172966",
    "URL": null,
    "email": null,
    "description": "Compassionate provider focused on empowerment and informed decision-making. Guides clients toward healing and holistic wellness.",
    "operatingHours": "Call for hours",
    "license_credentials": "APRN, PMHNP (4 Endorsed)",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": false,
    "virtual": true,
    "locations": [
      "Online Only"
    ],
    "specialty": {
      "race": false,
      "gender": false,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": true,
      "trauma": false,
      "couplesCounseling": false
    }
  },
  {
    "name": "Steve Osasere Erimwioghae",
    "phoneNumber": "4696587796",
    "URL": null,
    "email": null,
    "description": "Psychiatric NP helping clients navigate anxiety, depression, sleep issues, and mood disorders with evidence-based medication management and brief psychotherapy.",
    "operatingHours": "Call for hours",
    "license_credentials": "PMHNP",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": false,
    "virtual": false,
    "locations": [
      "Dallas, TX 75238"
    ],
    "specialty": {
      "race": false,
      "gender": false,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": true,
      "trauma": false,
      "couplesCounseling": false
    }
  },
  {
    "name": "Doris Cudjoe (Anew Era TMS & Psychiatry)",
    "phoneNumber": "9723038338",
    "URL": null,
    "email": null,
    "description": "Experienced psychiatric NP offering TMS (Transcranial Magnetic Stimulation) for treatment-resistant depression. Compassionate, detail-oriented care.",
    "operatingHours": "Call for hours",
    "license_credentials": "PMHNP (12 yrs experience)",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": false,
    "virtual": true,
    "locations": [
      "Online Only"
    ],
    "specialty": {
      "race": false,
      "gender": false,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": true,
      "trauma": false,
      "couplesCounseling": false
    }
  },
  {
    "name": "AddisMind PLLC",
    "phoneNumber": "2143078661",
    "URL": null,
    "email": null,
    "description": "Board-certified psychiatric NP offering personalized, compassionate virtual care. Every patient gets the time and attention they deserve.",
    "operatingHours": "Call for hours",
    "license_credentials": "PMHNP, BC",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": false,
    "virtual": true,
    "locations": [
      "Online Only"
    ],
    "specialty": {
      "race": false,
      "gender": false,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": false
    }
  },
  {
    "name": "The Mind Parlor",
    "phoneNumber": "9032252738",
    "URL": "https://www.themindparlor.com/",
    "email": null,
    "description": "Black-owned culturally affirming practice serving BIPOC and LGBTQIA+ communities. Individual therapy, group sessions, and workshops in a safe, judgment-free space.",
    "operatingHours": "Call for hours",
    "license_credentials": "Group Practice",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": true,
    "virtual": false,
    "locations": [
      "Dallas, TX"
    ],
    "specialty": {
      "race": true,
      "gender": false,
      "lgbtq": true,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": false
    }
  },
  {
    "name": "Aspen Counseling & Wellness",
    "phoneNumber": "7135814527",
    "URL": "https://www.aspencw.com/",
    "email": null,
    "description": "Black-owned practice with multiple locations across DFW. Team includes Dr. Bernadette P. Smith (LPC-S), Donetta Shelby, and Journe' Dupree. Free 15-minute consultation available.",
    "operatingHours": "Call for hours",
    "license_credentials": "Black-Owned Practice",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": true,
    "virtual": true,
    "locations": [
      "Dallas, Fort Worth, Plano, Garland, McKinney + Online"
    ],
    "specialty": {
      "race": true,
      "gender": true,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": true,
      "trauma": true,
      "couplesCounseling": true
    }
  },
  {
    "name": "Wellness 360 Dallas",
    "phoneNumber": "4694580106",
    "URL": null,
    "email": null,
    "description": "Diverse team of therapists providing culturally sensitive care for individuals and families in a welcoming environment.",
    "operatingHours": "Call for hours",
    "license_credentials": "Group Practice",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": false,
    "virtual": false,
    "locations": [
      "1340 Prudential Dr, Dallas, TX 75235"
    ],
    "specialty": {
      "race": true,
      "gender": false,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": true
    }
  },
  {
    "name": "Deep Eddy Psychotherapy",
    "phoneNumber": "9723480008",
    "URL": "https://www.deepeddypsychotherapy.com/",
    "email": null,
    "description": "Large practice with dedicated Black therapists and POC-focused counseling across the DFW metroplex.",
    "operatingHours": "Call for hours",
    "license_credentials": "Group Practice",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": false,
    "virtual": false,
    "locations": [
      "Dallas / Fort Worth"
    ],
    "specialty": {
      "race": true,
      "gender": false,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": true,
      "trauma": true,
      "couplesCounseling": false
    }
  },
  {
    "name": "Motivating Minds Mental Health Counseling",
    "phoneNumber": "9724722927",
    "URL": "https://motivatingmindscounseling.com/",
    "email": null,
    "description": "Therapy for Black teens and young adults (BIPOC + LGBTQ+) navigating anxiety, trauma, and identity. Licensed in TX & IL.",
    "operatingHours": "Call for hours",
    "license_credentials": "LCPC, LPC (Owner: Mills)",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": false,
    "virtual": true,
    "locations": [
      "Dallas, TX (also online in TX & IL)"
    ],
    "specialty": {
      "race": true,
      "gender": false,
      "lgbtq": true,
      "youth": true,
      "adult": true,
      "anxiety": true,
      "trauma": true,
      "couplesCounseling": false
    }
  },
  {
    "name": "Monarch Family Counseling",
    "phoneNumber": "4692965673",
    "URL": null,
    "email": null,
    "description": "Family-centered practice helping Black and Brown families build stronger bonds and healthier communication patterns.",
    "operatingHours": "Call for hours",
    "license_credentials": "Group Practice",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": false,
    "virtual": false,
    "locations": [
      "Dallas, TX 75243"
    ],
    "specialty": {
      "race": true,
      "gender": false,
      "lgbtq": false,
      "youth": true,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": true
    }
  },
  {
    "name": "Shaw Therapy & Consulting",
    "phoneNumber": "4697470736",
    "URL": null,
    "email": null,
    "description": "Therapy and consulting practice offering both clinical services and professional development support.",
    "operatingHours": "Call for hours",
    "license_credentials": "LPC, MS",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": false,
    "virtual": true,
    "locations": [
      "Online (Texas)"
    ],
    "specialty": {
      "race": false,
      "gender": false,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": false
    }
  },
  {
    "name": "Dallas Behavioral Healthcare Hospital",
    "phoneNumber": "9729820897",
    "URL": "https://www.dallasbehavioral.com/",
    "email": null,
    "description": "Full-service behavioral health hospital providing inpatient and outpatient psychiatric care, crisis stabilization, and emergency services.",
    "operatingHours": "Call for hours",
    "license_credentials": "Treatment Center",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": false,
    "virtual": false,
    "locations": [
      "Dallas, TX"
    ],
    "specialty": {
      "race": false,
      "gender": false,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": true,
      "couplesCounseling": false
    }
  },
  {
    "name": "Metrocare Services",
    "phoneNumber": "2147431200",
    "URL": "https://www.metrocareservices.org/",
    "email": null,
    "description": "North Texas' largest provider of mental health services. Offers therapy, psychiatric care, crisis intervention, and support for children and adults. Good fit: You need comprehensive mental health services and want a provider that works with your budget.",
    "operatingHours": "Call for hours",
    "license_credentials": "Community Mental Health Center",
    "availability": "yes",
    "insuranceAccepted": true,
    "lowCost": true,
    "virtual": false,
    "locations": [
      "Dallas County (Multiple Locations)",
      "North Texas, TX"
    ],
    "specialty": {
      "race": false,
      "gender": false,
      "lgbtq": false,
      "youth": true,
      "adult": true,
      "anxiety": false,
      "trauma": true,
      "couplesCounseling": true
    }
  },
  {
    "name": "A Mindful Resource Inc.",
    "phoneNumber": null,
    "URL": "https://amindfulresource.org/",
    "email": null,
    "description": "The organization behind this directory. Providing trust-first mental wellness programming for Black and Brown communities through Bro Chill™, YEFA™, Care Connections™, and more.",
    "operatingHours": "Call for hours",
    "license_credentials": "Community Organization",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": false,
    "virtual": false,
    "locations": [
      "Dallas, TX"
    ],
    "specialty": {
      "race": true,
      "gender": false,
      "lgbtq": false,
      "youth": true,
      "adult": true,
      "anxiety": false,
      "trauma": true,
      "couplesCounseling": false
    }
  },
  {
    "name": "Ugonma Anyanya",
    "phoneNumber": "4699331023",
    "URL": "https://www.psychologytoday.com/us/therapists/ugonma-anyanya-dallas-tx/439792",
    "email": null,
    "description": "Licensed professional counselor providing culturally responsive therapy for adults in Dallas.",
    "operatingHours": "Call for hours",
    "license_credentials": "LPC, MA",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": false,
    "virtual": false,
    "locations": [
      "Dallas, TX 75243"
    ],
    "specialty": {
      "race": true,
      "gender": false,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": true,
      "trauma": false,
      "couplesCounseling": false
    }
  },
  {
    "name": "Khiara Mills",
    "phoneNumber": "9724722927",
    "URL": "https://www.psychologytoday.com/us/therapists/khiara-mills-dallas-tx/934808",
    "email": null,
    "description": "Counselor licensed in Texas and Illinois, supporting BIPOC and LGBTQ+ teens and young adults.",
    "operatingHours": "Call for hours",
    "license_credentials": "LPC, LCPC, NCC",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": false,
    "virtual": true,
    "locations": [
      "Dallas, TX 75244"
    ],
    "specialty": {
      "race": true,
      "gender": false,
      "lgbtq": true,
      "youth": true,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": false
    }
  },
  {
    "name": "Dr. Damion Davis (Davis Counseling Center)",
    "phoneNumber": "9723883467",
    "URL": "https://thedaviscounselingcenter.com/",
    "email": null,
    "description": "Founder of Davis Counseling Center. Holistic counseling for adults and couples navigating relational and emotional challenges.",
    "operatingHours": "Call for hours",
    "license_credentials": "PhD, LPC",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": false,
    "virtual": false,
    "locations": [
      "Addison, TX 75001"
    ],
    "specialty": {
      "race": false,
      "gender": false,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": true
    }
  },
  {
    "name": "Marquita Y. Clay",
    "phoneNumber": "4699958307",
    "URL": "https://www.psychologytoday.com/us/therapists/marquita-y-clay-dallas-tx/334962",
    "email": null,
    "description": "Counselor offering culturally affirming therapy for adults across North Dallas.",
    "operatingHours": "Call for hours",
    "license_credentials": "LPC, MA",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": false,
    "virtual": false,
    "locations": [
      "Dallas, TX 75252"
    ],
    "specialty": {
      "race": true,
      "gender": false,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": true,
      "trauma": false,
      "couplesCounseling": false
    }
  },
  {
    "name": "Chemwapuwa Blackman",
    "phoneNumber": "4692288753",
    "URL": "https://www.psychologytoday.com/us/therapists/chemwapuwa-blackman-dallas-tx/1284615",
    "email": null,
    "description": "Doctorally-trained pre-licensed clinician supporting individuals through trauma and identity work.",
    "operatingHours": "Call for hours",
    "license_credentials": "PsyD, Pre-Licensed Professional",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": false,
    "virtual": false,
    "locations": [
      "Dallas, TX 75235"
    ],
    "specialty": {
      "race": false,
      "gender": false,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": true,
      "couplesCounseling": false
    }
  },
  {
    "name": "Jamila Woods",
    "phoneNumber": "4697153465",
    "URL": "https://www.psychologytoday.com/us/therapists/jamila-woods-dallas-tx/1338846",
    "email": null,
    "description": "Clinical social worker offering therapy for adults navigating life transitions, anxiety, and identity.",
    "operatingHours": "Call for hours",
    "license_credentials": "LCSW",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": false,
    "virtual": false,
    "locations": [
      "Dallas, TX 75254"
    ],
    "specialty": {
      "race": true,
      "gender": true,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": true,
      "trauma": false,
      "couplesCounseling": false
    }
  },
  {
    "name": "Ulylesia Griffith",
    "phoneNumber": "4692029721",
    "URL": "https://www.psychologytoday.com/us/therapists/ulylesia-griffith-dallas-tx/756168",
    "email": null,
    "description": "Online-only LCSW providing affirming, warm therapy for Texas residents.",
    "operatingHours": "Call for hours",
    "license_credentials": "LCSW",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": false,
    "virtual": true,
    "locations": [
      "Dallas, TX 75231 (Online)"
    ],
    "specialty": {
      "race": false,
      "gender": false,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": true,
      "trauma": false,
      "couplesCounseling": false
    }
  },
  {
    "name": "Abigail Bon",
    "phoneNumber": "9724498469",
    "URL": "https://www.psychologytoday.com/us/therapists/abigail-bon-carrollton-tx/1563711",
    "email": null,
    "description": "In-person and virtual therapy in Carrollton/North Dallas — supportive, evidence-based care.",
    "operatingHours": "Call for hours",
    "license_credentials": "LCSW",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": false,
    "virtual": true,
    "locations": [
      "Carrollton, TX 75287"
    ],
    "specialty": {
      "race": false,
      "gender": false,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": true,
      "trauma": true,
      "couplesCounseling": false
    }
  },
  {
    "name": "Kiandra Daniels",
    "phoneNumber": "4695644035",
    "URL": "https://www.psychologytoday.com/us/therapists/kiandra-daniels-dallas-tx/821556",
    "email": null,
    "description": "Marriage and family therapist supervisor specializing in couples and family work in Dallas.",
    "operatingHours": "Call for hours",
    "license_credentials": "LMFT-S",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": false,
    "virtual": false,
    "locations": [
      "Dallas, TX 75207"
    ],
    "specialty": {
      "race": false,
      "gender": false,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": true
    }
  },
  {
    "name": "Martinique Nicol",
    "phoneNumber": "4698401679",
    "URL": "https://www.psychologytoday.com/us/therapists/martinique-nicol-dallas-tx/1237867",
    "email": null,
    "description": "Marriage and family therapist associate supporting couples, families, and individuals.",
    "operatingHours": "Call for hours",
    "license_credentials": "LMFT-Associate",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": false,
    "virtual": false,
    "locations": [
      "Dallas, TX 75204"
    ],
    "specialty": {
      "race": false,
      "gender": false,
      "lgbtq": false,
      "youth": true,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": true
    }
  },
  {
    "name": "Rod Warner Counseling",
    "phoneNumber": "2142419229",
    "URL": "https://rodwarnercounseling.com/",
    "email": null,
    "description": "Counseling for Black couples, men, and women — culturally grounded support across Dallas.",
    "operatingHours": "Call for hours",
    "license_credentials": "Licensed Counselor",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": false,
    "virtual": false,
    "locations": [
      "Dallas, TX"
    ],
    "specialty": {
      "race": true,
      "gender": true,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": true
    }
  },
  {
    "name": "Something to Think About Therapy PLLC",
    "phoneNumber": null,
    "URL": "https://somethingtothinkabouttherapy.com/",
    "email": null,
    "description": "Online therapy practice based in Dallas with a focus on LGBTQ+ Black male clients and adults.",
    "operatingHours": "Call for hours",
    "license_credentials": "Licensed Therapist",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": false,
    "virtual": true,
    "locations": [
      "Online (Dallas, TX)"
    ],
    "specialty": {
      "race": true,
      "gender": true,
      "lgbtq": true,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": false
    }
  },
  {
    "name": "David Reynolds (The Courageous You PLLC)",
    "phoneNumber": null,
    "URL": "https://www.thecourageousyou.com/",
    "email": null,
    "description": "Black male clinical social worker offering compassionate therapy for men of color across Texas.",
    "operatingHours": "Call for hours",
    "license_credentials": "LCSW",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": false,
    "virtual": true,
    "locations": [
      "Texas (Online)"
    ],
    "specialty": {
      "race": true,
      "gender": true,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": false
    }
  },
  {
    "name": "Shades of Resilience Counseling",
    "phoneNumber": null,
    "URL": "https://shadesofresiliencecounseling.com/",
    "email": null,
    "description": "Therapy, group support, and coaching for Black men in Texas — practical, culturally competent, no code-switching required.",
    "operatingHours": "Call for hours",
    "license_credentials": "Group Practice",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": false,
    "virtual": true,
    "locations": [
      "Texas (In-person & Online)"
    ],
    "specialty": {
      "race": true,
      "gender": true,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": false
    }
  },
  {
    "name": "Cornerstone Mental Health (Jewel Weah)",
    "phoneNumber": null,
    "URL": "https://www.cornerstonementalhealth.com/",
    "email": null,
    "description": "Black female therapist in Dallas helping high-functioning anxious women release perfectionism and overthinking.",
    "operatingHours": "Call for hours",
    "license_credentials": "Licensed Therapist",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": false,
    "virtual": false,
    "locations": [
      "Dallas, TX"
    ],
    "specialty": {
      "race": true,
      "gender": true,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": true,
      "trauma": false,
      "couplesCounseling": false
    }
  },
  {
    "name": "Honea Owens Counseling",
    "phoneNumber": null,
    "URL": "https://www.honeaowens.com/",
    "email": null,
    "description": "Team of licensed social workers in Dallas offering person-focused therapy for individuals and families.",
    "operatingHours": "Call for hours",
    "license_credentials": "LCSW Team",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": false,
    "virtual": false,
    "locations": [
      "3811 Turtle Creek Blvd Ste 980, Dallas, TX 75219"
    ],
    "specialty": {
      "race": false,
      "gender": false,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": true
    }
  },
  {
    "name": "Fortified Counseling PLLC",
    "phoneNumber": null,
    "URL": "https://www.fortifiedcounseling.com/",
    "email": null,
    "description": "Mental health therapy services helping clients build the tools to rise above difficult moments.",
    "operatingHours": "Call for hours",
    "license_credentials": "Group Practice",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": false,
    "virtual": false,
    "locations": [
      "Dallas, TX"
    ],
    "specialty": {
      "race": false,
      "gender": false,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": true,
      "trauma": false,
      "couplesCounseling": true
    }
  },
  {
    "name": "Regal Oak Counseling LLC",
    "phoneNumber": "6826517621",
    "URL": "https://regaloakcounseling.com/",
    "email": null,
    "description": "DFW practice specializing in EMDR for trauma, PTSD, anxiety, depression, and life transitions.",
    "operatingHours": "Call for hours",
    "license_credentials": "Group Practice (EMDR Certified)",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": false,
    "virtual": false,
    "locations": [
      "Dallas/Fort Worth, TX"
    ],
    "specialty": {
      "race": false,
      "gender": false,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": true,
      "trauma": true,
      "couplesCounseling": false
    }
  },
  {
    "name": "Dr. Zian Omene",
    "phoneNumber": "4693691736",
    "URL": "https://www.psychologytoday.com/us/psychiatrists/zian-omene-dallas-tx/1483312",
    "email": null,
    "description": "Christian-aligned psychiatric NP providing compassionate, listening-first medication management in Dallas.",
    "operatingHours": "Call for hours",
    "license_credentials": "DNP, PMHNP, FNP-C",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": false,
    "virtual": false,
    "locations": [
      "Dallas, TX 75215"
    ],
    "specialty": {
      "race": false,
      "gender": false,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": true,
      "trauma": false,
      "couplesCounseling": false
    }
  },
  {
    "name": "Oluwatoyin Omodaratan",
    "phoneNumber": "3464856089",
    "URL": "https://www.psychologytoday.com/us/psychiatrists/oluwatoyin-omodaratan-dallas-tx/1343474",
    "email": null,
    "description": "Psychiatric nurse practitioner offering medication management and supportive psychiatric care in downtown Dallas.",
    "operatingHours": "Call for hours",
    "license_credentials": "PMHNP",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": false,
    "virtual": false,
    "locations": [
      "Dallas, TX 75201"
    ],
    "specialty": {
      "race": false,
      "gender": false,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": true,
      "trauma": false,
      "couplesCounseling": false
    }
  },
  {
    "name": "Tonya Williams",
    "phoneNumber": "2142471358",
    "URL": "https://www.psychologytoday.com/us/psychiatrists/tonya-williams-dallas-tx/759966",
    "email": null,
    "description": "Doctorate-prepared psychiatric NP with dual family-practice training. Endorsed for compassionate, integrated care.",
    "operatingHours": "Call for hours",
    "license_credentials": "DNP, PMHNP-C, FNP-C",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": false,
    "virtual": false,
    "locations": [
      "Dallas, TX 75251"
    ],
    "specialty": {
      "race": false,
      "gender": false,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": true
    }
  },
  {
    "name": "BROKIN — Mental Health Solutions for Men of Color",
    "phoneNumber": "8179667475",
    "URL": "https://brokin.org/",
    "email": null,
    "description": "Therapy, group programs, and mentoring designed by and for men of color. Dallas-based with international wellness retreats.",
    "operatingHours": "Call for hours",
    "license_credentials": "Community Practice",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": false,
    "virtual": false,
    "locations": [
      "Dallas, TX"
    ],
    "specialty": {
      "race": false,
      "gender": false,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": false
    }
  },
  {
    "name": "Brothers To Brothers — Sankofa Wellness Project",
    "phoneNumber": null,
    "URL": "https://brotherstobrothers.org/sankofa/",
    "email": null,
    "description": "Holistic healing and empowerment cohort for Black men, rooted in community and ancestral wisdom.",
    "operatingHours": "Call for hours",
    "license_credentials": "Community Organization",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": false,
    "virtual": false,
    "locations": [
      "Dallas, TX"
    ],
    "specialty": {
      "race": true,
      "gender": true,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": false
    }
  },
  {
    "name": "Mentoring Brother 2 Brother (MB2B)",
    "phoneNumber": null,
    "URL": "https://www.linkedin.com/company/mentoring-brother-2-brother",
    "email": null,
    "description": "Faith-based 501(c)(3) mentoring at-risk African American male youth from single-mother households in southern Dallas since 1998.",
    "operatingHours": "Call for hours",
    "license_credentials": "Faith-Based Nonprofit",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": false,
    "virtual": false,
    "locations": [
      "Dallas, TX"
    ],
    "specialty": {
      "race": true,
      "gender": true,
      "lgbtq": false,
      "youth": true,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": false
    }
  },
  {
    "name": "Melanin Minds Mental Health Resources",
    "phoneNumber": null,
    "URL": "https://melaninminds.org/mentalhealthresources",
    "email": null,
    "description": "Curated directory of Black-affirming therapy, crisis support, group practices, and culturally aligned providers.",
    "operatingHours": "Call for hours",
    "license_credentials": "Resource Hub",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": false,
    "virtual": true,
    "locations": [
      "National (Online Directory)"
    ],
    "specialty": {
      "race": true,
      "gender": false,
      "lgbtq": true,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": true,
      "couplesCounseling": false
    }
  },
  {
    "name": "Dr. Wendy Bates",
    "phoneNumber": "9724459560",
    "URL": "https://addisontherapy.com/",
    "email": null,
    "description": "Black woman-owned practice founder. Specializes in relationship problems, meaning-making, and unlocking creative potential in a non-judgmental, compassionate environment.",
    "operatingHours": "Call for hours",
    "license_credentials": "PsyD, Licensed Psychologist",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": false,
    "virtual": false,
    "locations": [
      "16970 Dallas Pkwy, Suite 300, Dallas, TX 75248"
    ],
    "specialty": {
      "race": true,
      "gender": false,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": true
    }
  },
  {
    "name": "Porscha M. Stevens",
    "phoneNumber": "7086203904",
    "URL": "https://journeytojourneytherapy.com/",
    "email": null,
    "description": "Black woman-owned. Down-to-earth, collaborative therapist who identifies root causes and creates tailored plans for individuals, families, and couples.",
    "operatingHours": "Call for hours",
    "license_credentials": "LCSW-S",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": false,
    "virtual": false,
    "locations": [
      "10228 E. Northwest Hwy, Suite 1093, Dallas, TX 75238"
    ],
    "specialty": {
      "race": true,
      "gender": false,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": true,
      "trauma": true,
      "couplesCounseling": true
    }
  },
  {
    "name": "LaKeshia Grant",
    "phoneNumber": null,
    "URL": "https://mindfullyrestoredcounseling.com/",
    "email": null,
    "description": "Listed in Therapy for Black Girls directory. Specializes in therapy for millennial women navigating relationship issues, life transitions, identity, anxiety, and depression.",
    "operatingHours": "Call for hours",
    "license_credentials": "LPC-S",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": false,
    "virtual": false,
    "locations": [
      "Dallas, TX"
    ],
    "specialty": {
      "race": true,
      "gender": true,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": true,
      "trauma": false,
      "couplesCounseling": true
    }
  },
  {
    "name": "Tristan Frazier",
    "phoneNumber": null,
    "URL": "https://www.psychologytoday.com/us/therapists/tx/dallas?category=african-american",
    "email": null,
    "description": "Dual-licensed in professional counseling and marriage & family therapy. Verified on Psychology Today.",
    "operatingHours": "Call for hours",
    "license_credentials": "LPC, LMFT",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": false,
    "virtual": false,
    "locations": [
      "Dallas, TX"
    ],
    "specialty": {
      "race": true,
      "gender": false,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": true,
      "trauma": true,
      "couplesCounseling": true
    }
  },
  {
    "name": "Schavonda Burton-Johnson",
    "phoneNumber": null,
    "URL": "https://www.psychologytoday.com/us/therapists/tx/dallas?category=african-american",
    "email": null,
    "description": "Licensed Professional Counselor and Certified School Counselor. Verified on Psychology Today.",
    "operatingHours": "Call for hours",
    "license_credentials": "LPC, CSC",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": false,
    "virtual": false,
    "locations": [
      "Dallas, TX"
    ],
    "specialty": {
      "race": true,
      "gender": false,
      "lgbtq": false,
      "youth": true,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": false
    }
  },
  {
    "name": "LaShaun N. Mwangi",
    "phoneNumber": null,
    "URL": "https://www.psychologytoday.com/us/therapists/tx/dallas?category=african-american",
    "email": null,
    "description": "Supervisor-level counselor. Verified on Psychology Today.",
    "operatingHours": "Call for hours",
    "license_credentials": "MA, LPC-S",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": false,
    "virtual": false,
    "locations": [
      "Dallas, TX"
    ],
    "specialty": {
      "race": true,
      "gender": false,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": false
    }
  },
  {
    "name": "Breuna Timmons",
    "phoneNumber": null,
    "URL": "https://www.psychologytoday.com/us/therapists/tx/dallas?category=african-american",
    "email": null,
    "description": "Verified on Psychology Today — Dallas Black therapist directory.",
    "operatingHours": "Call for hours",
    "license_credentials": "LPC",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": false,
    "virtual": false,
    "locations": [
      "Dallas, TX"
    ],
    "specialty": {
      "race": true,
      "gender": false,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": false
    }
  },
  {
    "name": "Devyn Walker",
    "phoneNumber": null,
    "URL": "https://www.psychologytoday.com/us/therapists/tx/dallas?category=african-american",
    "email": null,
    "description": "EMDR-trained counselor. Verified on Psychology Today.",
    "operatingHours": "Call for hours",
    "license_credentials": "LPC, EMDR",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": false,
    "virtual": false,
    "locations": [
      "Dallas, TX"
    ],
    "specialty": {
      "race": true,
      "gender": false,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": true,
      "trauma": true,
      "couplesCounseling": false
    }
  },
  {
    "name": "L. Michelle Thomas",
    "phoneNumber": null,
    "URL": "https://therapyforblackgirls.com/",
    "email": null,
    "description": "Listed in the Therapy for Black Girls directory. Works with adolescents, adults, families, and couples; background includes Carrollton Springs Hospital and Genesis Women's Shelter.",
    "operatingHours": "Call for hours",
    "license_credentials": "LPC",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": false,
    "virtual": false,
    "locations": [
      "Dallas, TX"
    ],
    "specialty": {
      "race": true,
      "gender": true,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": true,
      "trauma": true,
      "couplesCounseling": true
    }
  },
  {
    "name": "Dr. Tamyra Johnson",
    "phoneNumber": null,
    "URL": "https://www.psychologytoday.com/us/therapists/tx/dallas-county?category=african-american",
    "email": null,
    "description": "Licensed Psychologist. Verified on Psychology Today — Dallas County Black therapist directory.",
    "operatingHours": "Call for hours",
    "license_credentials": "PsyD, MA",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": false,
    "virtual": false,
    "locations": [
      "Dallas County, TX"
    ],
    "specialty": {
      "race": true,
      "gender": false,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": false
    }
  },
  {
    "name": "Tatianna Chin",
    "phoneNumber": null,
    "URL": "https://www.psychologytoday.com/us/therapists/tx/dallas-county?category=african-american",
    "email": null,
    "description": "Licensed Marriage & Family Therapist. Verified on Psychology Today.",
    "operatingHours": "Call for hours",
    "license_credentials": "MA, LMFT",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": false,
    "virtual": false,
    "locations": [
      "Dallas County, TX"
    ],
    "specialty": {
      "race": false,
      "gender": false,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": true
    }
  },
  {
    "name": "Shaunae Unique Tolson",
    "phoneNumber": null,
    "URL": "https://www.psychologytoday.com/us/therapists/tx/dallas-county?category=african-american",
    "email": null,
    "description": "Verified on Psychology Today — Dallas County directory.",
    "operatingHours": "Call for hours",
    "license_credentials": "LPC",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": false,
    "virtual": false,
    "locations": [
      "Dallas County, TX"
    ],
    "specialty": {
      "race": true,
      "gender": false,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": false
    }
  },
  {
    "name": "Ron Johnson",
    "phoneNumber": null,
    "URL": "https://www.psychologytoday.com/us/therapists/tx/dallas-county?category=african-american",
    "email": null,
    "description": "Verified on Psychology Today — Dallas County directory.",
    "operatingHours": "Call for hours",
    "license_credentials": "MS, LPC",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": false,
    "virtual": false,
    "locations": [
      "Dallas County, TX"
    ],
    "specialty": {
      "race": false,
      "gender": true,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": false
    }
  },
  {
    "name": "Jacqueline Jernigan",
    "phoneNumber": null,
    "URL": "https://www.psychologytoday.com/us/therapists/tx/dallas-county?category=african-american",
    "email": null,
    "description": "Verified on Psychology Today — Dallas County directory.",
    "operatingHours": "Call for hours",
    "license_credentials": "MA, LPC",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": false,
    "virtual": false,
    "locations": [
      "Dallas County, TX"
    ],
    "specialty": {
      "race": false,
      "gender": true,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": false
    }
  },
  {
    "name": "Shondreka Amos",
    "phoneNumber": null,
    "URL": "https://www.psychologytoday.com/us/therapists/tx/dallas-county?category=african-american",
    "email": null,
    "description": "Verified on Psychology Today — Dallas County directory.",
    "operatingHours": "Call for hours",
    "license_credentials": "MA, LPC",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": false,
    "virtual": false,
    "locations": [
      "Dallas County, TX"
    ],
    "specialty": {
      "race": true,
      "gender": false,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": false
    }
  },
  {
    "name": "Jaylon Seastrunk",
    "phoneNumber": null,
    "URL": "https://www.psychologytoday.com/us/therapists/tx/dallas?category=african-american",
    "email": null,
    "description": "Highly knowledgeable in LGBTQIA+ issues, Borderline Personality Disorder, sexual abuse, and transgender care. Verified on Psychology Today.",
    "operatingHours": "Call for hours",
    "license_credentials": "LPC (pursuing PsyD)",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": false,
    "virtual": false,
    "locations": [
      "Dallas, TX"
    ],
    "specialty": {
      "race": false,
      "gender": false,
      "lgbtq": true,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": true,
      "couplesCounseling": false
    }
  },
  {
    "name": "Dr. Bree Ajayi",
    "phoneNumber": null,
    "URL": "https://www.psychologytoday.com/us/therapists/tx/fort-worth?category=african-american",
    "email": null,
    "description": "Specializes in sexual and relational well-being with culturally responsive care. Verified on Psychology Today — Fort Worth.",
    "operatingHours": "Call for hours",
    "license_credentials": "PhD, LPC",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": false,
    "virtual": false,
    "locations": [
      "Fort Worth, TX"
    ],
    "specialty": {
      "race": true,
      "gender": false,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": true
    }
  },
  {
    "name": "Jasmine Griffin",
    "phoneNumber": null,
    "URL": "https://www.psychologytoday.com/us/therapists/tx/fort-worth?category=african-american",
    "email": null,
    "description": "7+ years of experience. Solution-Focused, CBT, and Client-Centered approach. Verified on Psychology Today — Fort Worth.",
    "operatingHours": "Call for hours",
    "license_credentials": "LPC",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": false,
    "virtual": false,
    "locations": [
      "Fort Worth, TX"
    ],
    "specialty": {
      "race": false,
      "gender": false,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": true,
      "trauma": true,
      "couplesCounseling": true
    }
  },
  {
    "name": "Monique Braggs",
    "phoneNumber": null,
    "URL": "https://www.psychologytoday.com/us/therapists/tx/fort-worth?category=african-american",
    "email": null,
    "description": "Verified on Psychology Today — Fort Worth Black therapist directory.",
    "operatingHours": "Call for hours",
    "license_credentials": "LPC",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": false,
    "virtual": false,
    "locations": [
      "Fort Worth, TX"
    ],
    "specialty": {
      "race": true,
      "gender": false,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": false
    }
  },
  {
    "name": "Abbie Ibitoye",
    "phoneNumber": null,
    "URL": "https://www.psychologytoday.com/us/therapists/tx/fort-worth?category=african-american",
    "email": null,
    "description": "Verified on Psychology Today — Fort Worth Black therapist directory.",
    "operatingHours": "Call for hours",
    "license_credentials": "MA, LPC",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": false,
    "virtual": false,
    "locations": [
      "Fort Worth, TX"
    ],
    "specialty": {
      "race": true,
      "gender": false,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": false
    }
  },
  {
    "name": "Jennifer Sims Adams",
    "phoneNumber": null,
    "URL": "https://www.psychologytoday.com/us/therapists/tx/fort-worth?category=african-american",
    "email": null,
    "description": "Verified on Psychology Today — Fort Worth Black therapist directory.",
    "operatingHours": "Call for hours",
    "license_credentials": "LPC",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": false,
    "virtual": false,
    "locations": [
      "Fort Worth, TX"
    ],
    "specialty": {
      "race": true,
      "gender": true,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": false
    }
  },
  {
    "name": "Tamika Terry",
    "phoneNumber": null,
    "URL": "https://www.psychologytoday.com/us/therapists/tx/fort-worth?category=african-american",
    "email": null,
    "description": "Dedicated cycle-breaker helping clients overcome trauma, grief, and anxiety using evidence-based practices.",
    "operatingHours": "Call for hours",
    "license_credentials": "LPC Associate",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": false,
    "virtual": false,
    "locations": [
      "Fort Worth, TX"
    ],
    "specialty": {
      "race": false,
      "gender": false,
      "lgbtq": false,
      "youth": true,
      "adult": true,
      "anxiety": true,
      "trauma": true,
      "couplesCounseling": false
    }
  },
  {
    "name": "Dr. Jacobie Robinson",
    "phoneNumber": null,
    "URL": "https://www.psychologytoday.com/us/therapists/tx/fort-worth?category=african-american",
    "email": null,
    "description": "Faith-driven therapist with expertise in men's issues and co-parenting. Helps clients capitalize on their strengths.",
    "operatingHours": "Call for hours",
    "license_credentials": "PhD, LPC-S",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": false,
    "virtual": false,
    "locations": [
      "Fort Worth, TX"
    ],
    "specialty": {
      "race": false,
      "gender": true,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": true
    }
  },
  {
    "name": "Maria Isabel Martinez",
    "phoneNumber": null,
    "URL": "https://www.psychologytoday.com/us/therapists/tx/mckinney?spec=309",
    "email": null,
    "description": "Specializes in trauma recovery and breaking mental health stigmas in Hispanic/Latino communities. Therapy in English and Spanish.",
    "operatingHours": "Call for hours",
    "license_credentials": "LPC (Bilingual English/Spanish)",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": false,
    "virtual": false,
    "locations": [
      "McKinney/Frisco, TX"
    ],
    "specialty": {
      "race": true,
      "gender": false,
      "lgbtq": false,
      "youth": true,
      "adult": true,
      "anxiety": false,
      "trauma": true,
      "couplesCounseling": false
    }
  },
  {
    "name": "Ana Marcela Rodríguez",
    "phoneNumber": null,
    "URL": "https://www.psychologytoday.com/us/therapists/tx/dallas?spec=309",
    "email": null,
    "description": "Blends Mexican heritage with advanced U.S. training. Specializes in trauma, couples therapy, and adolescent mental health.",
    "operatingHours": "Call for hours",
    "license_credentials": "MS, LMFT (Bilingual)",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": false,
    "virtual": false,
    "locations": [
      "Multiple DFW locations"
    ],
    "specialty": {
      "race": true,
      "gender": false,
      "lgbtq": false,
      "youth": true,
      "adult": true,
      "anxiety": false,
      "trauma": true,
      "couplesCounseling": true
    }
  },
  {
    "name": "Dr. Karina Samaniego Estrada",
    "phoneNumber": "4692995701",
    "URL": null,
    "email": null,
    "description": "Specializes in psychological evaluations for immigration cases and broad mental health services for the Spanish-speaking community.",
    "operatingHours": "Call for hours",
    "license_credentials": "PsyD, Licensed Psychologist (Bilingual Spanish)",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": false,
    "virtual": false,
    "locations": [
      "Irving, TX"
    ],
    "specialty": {
      "race": false,
      "gender": false,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": false
    }
  },
  {
    "name": "Addison Therapy Associates (ATA)",
    "phoneNumber": "2145563739",
    "URL": "https://addisontherapy.com/",
    "email": null,
    "description": "Black woman-owned, founded 2019. Multi-specialty group practice with parenting and substance use support groups in a non-judgmental, compassionate environment.",
    "operatingHours": "Call for hours",
    "license_credentials": "Group Practice (Founder: Dr. Wendy Bates, PsyD)",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": false,
    "virtual": false,
    "locations": [
      "16970 Dallas Pkwy, Suite 300, Dallas, TX 75248"
    ],
    "specialty": {
      "race": true,
      "gender": false,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": true
    }
  },
  {
    "name": "Dallas Therapy Associates (DTA)",
    "phoneNumber": "4693738642",
    "URL": "https://dtacare.com/",
    "email": null,
    "description": "Sister practice to ATA. Premiere multi-specialty group practice offering a compassionate, non-judgmental space.",
    "operatingHours": "Call for hours",
    "license_credentials": "Group Practice (Founder: Dr. Wendy Bates, PsyD)",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": false,
    "virtual": false,
    "locations": [
      "Dallas, TX 75206"
    ],
    "specialty": {
      "race": false,
      "gender": true,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": true
    }
  },
  {
    "name": "Color Wheel Therapy, PLLC",
    "phoneNumber": "4695644035",
    "URL": "https://colorwheeltherapy.com/",
    "email": null,
    "description": "Black woman-owned virtual practice serving all of Texas. Mission: improve Black mental health access and reduce stigma. Insurance: BCBS, Cigna, United, Aetna.",
    "operatingHours": "Call for hours",
    "license_credentials": "Group Practice (Founder: Kiandra Daniels, LMFT-S)",
    "availability": "yes",
    "insuranceAccepted": true,
    "lowCost": false,
    "virtual": true,
    "locations": [
      "Dallas, TX (Virtual — all of Texas)"
    ],
    "specialty": {
      "race": true,
      "gender": false,
      "lgbtq": true,
      "youth": false,
      "adult": true,
      "anxiety": true,
      "trauma": false,
      "couplesCounseling": true
    }
  },
  {
    "name": "Journey to Journey Therapy Services, PLLC",
    "phoneNumber": "7086203904",
    "URL": "https://journeytojourneytherapy.com/",
    "email": null,
    "description": "Black woman-owned. Compassionate, culturally sensitive therapy for individuals, families, and couples in NE Dallas.",
    "operatingHours": "Call for hours",
    "license_credentials": "Group Practice (Founder: Porscha M. Stevens, LCSW-S)",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": false,
    "virtual": false,
    "locations": [
      "10228 E. Northwest Hwy, Suite 1093, Dallas, TX 75238"
    ],
    "specialty": {
      "race": true,
      "gender": false,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": true,
      "trauma": true,
      "couplesCounseling": true
    }
  },
  {
    "name": "Therapy for Black Men",
    "phoneNumber": null,
    "URL": "https://therapyforblackmen.org/",
    "email": null,
    "description": "A directory connecting Black men with culturally competent therapists who understand the unique challenges facing Black men. Real talk, real support. Good fit: You want a therapist who understands the Black male experience and won't judge you for seeking help.",
    "operatingHours": "24/7 (Online Directory)",
    "license_credentials": "Therapy & Counseling",
    "availability": "yes",
    "insuranceAccepted": true,
    "lowCost": false,
    "virtual": true,
    "locations": [
      "Online"
    ],
    "specialty": {
      "race": true,
      "gender": true,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": false
    }
  },
  {
    "name": "Black Men Heal",
    "phoneNumber": null,
    "URL": "https://blackmenheal.org/",
    "email": null,
    "description": "Provides free mental health treatment to Black men. Up to 8 free therapy sessions — no insurance needed, no excuses needed. Good fit: You've been thinking about therapy but cost has been holding you back.",
    "operatingHours": "Call for hours",
    "license_credentials": "Therapy & Counseling",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": true,
    "virtual": false,
    "locations": [
      "Dallas, TX"
    ],
    "specialty": {
      "race": true,
      "gender": true,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": false
    }
  },
  {
    "name": "Confess Project",
    "phoneNumber": null,
    "URL": "https://www.theconfessproject.com/",
    "email": null,
    "description": "Training barbers as mental health advocates in their communities. Because sometimes the barbershop is the safest space to open up. Good fit: You want to talk about what's on your mind in a space that already feels like home.",
    "operatingHours": "Call for hours",
    "license_credentials": "Community Resource",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": true,
    "virtual": false,
    "locations": [
      "Dallas, TX"
    ],
    "specialty": {
      "race": true,
      "gender": true,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": false
    }
  },
  {
    "name": "Brother, You're on My Mind (NAMI)",
    "phoneNumber": null,
    "URL": "https://www.nami.org/Support-Education/Mental-Health-Education/NAMI-Sharing-Hope",
    "email": null,
    "description": "A faith-based outreach program by NAMI addressing mental health in the African American community, particularly for men. Conversations rooted in trust. Good fit: You're connected to a faith community and want mental health support that respects your spiritual life.",
    "operatingHours": "Call for hours",
    "license_credentials": "Community Resource",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": true,
    "virtual": false,
    "locations": [
      "Dallas, TX"
    ],
    "specialty": {
      "race": true,
      "gender": true,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": false
    }
  },
  {
    "name": "Bro Chill™ (AMRI)",
    "phoneNumber": "2145060691",
    "URL": "https://amindfulresourceinc.org/bro-chill",
    "email": null,
    "description": "A peer-led mental wellness experience for Black and Brown men. Real conversations, real connection, real growth — facilitated by leaders who understand the culture. Good fit: You want a space where you can breathe, talk, and grow with other men who get it.",
    "operatingHours": "Call for hours",
    "license_credentials": "Community Resource",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": true,
    "virtual": false,
    "locations": [
      "Dallas, TX"
    ],
    "specialty": {
      "race": true,
      "gender": true,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": false
    }
  },
  {
    "name": "Henry Health",
    "phoneNumber": null,
    "URL": "https://www.henryhealth.com/",
    "email": null,
    "description": "Connecting Black men with Black male therapists. Because representation matters in the therapy room too. Good fit: You want a therapist who looks like you and has walked a similar path.",
    "operatingHours": "Call for hours",
    "license_credentials": "Therapy & Counseling",
    "availability": "yes",
    "insuranceAccepted": true,
    "lowCost": false,
    "virtual": false,
    "locations": [
      "Dallas, TX"
    ],
    "specialty": {
      "race": true,
      "gender": true,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": false
    }
  },
  {
    "name": "Man Therapy",
    "phoneNumber": null,
    "URL": "https://mantherapy.org/",
    "email": null,
    "description": "A mental health resource designed specifically for men, using humor and straight talk to break through stigma. Tools, assessments, and real guidance. Good fit: You want to check in on your mental health without it feeling like a therapy session.",
    "operatingHours": "Call for hours",
    "license_credentials": "Community Resource",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": true,
    "virtual": false,
    "locations": [
      "Dallas, TX"
    ],
    "specialty": {
      "race": true,
      "gender": true,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": false
    }
  },
  {
    "name": "The Steve Fund",
    "phoneNumber": null,
    "URL": "https://stevefund.org/",
    "email": null,
    "description": "Focused on the mental health of young people of color. Programs, crisis support, and resources designed for the next generation. Good fit: You're a young person of color who wants mental health support that actually speaks to your experience.",
    "operatingHours": "Call for hours",
    "license_credentials": "Community Resource",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": true,
    "virtual": false,
    "locations": [
      "Dallas, TX"
    ],
    "specialty": {
      "race": true,
      "gender": false,
      "lgbtq": false,
      "youth": true,
      "adult": true,
      "anxiety": false,
      "trauma": true,
      "couplesCounseling": false
    }
  },
  {
    "name": "Bro RISE™ (AMRI)",
    "phoneNumber": "2145060691",
    "URL": "https://amindfulresourceinc.org/programs/bro-rise",
    "email": null,
    "description": "Youth leadership and emotional wellness programming that builds the next generation of resilient, empowered young men. Resilience. Identity. Strength. Empowerment. Good fit: You're a young man who wants to build confidence, connect with mentors, and grow emotionally.",
    "operatingHours": "Call for hours",
    "license_credentials": "Community Resource",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": true,
    "virtual": false,
    "locations": [
      "Dallas, TX"
    ],
    "specialty": {
      "race": true,
      "gender": true,
      "lgbtq": false,
      "youth": true,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": false
    }
  },
  {
    "name": "Youth Emotional First Aid™ (AMRI)",
    "phoneNumber": "2145060691",
    "URL": "https://amindfulresourceinc.org/programs/youth-first-aid",
    "email": null,
    "description": "Training adults — educators, coaches, parents, faith leaders — to recognize and respond to youth emotional distress before it becomes a crisis. Good fit: You're an educator, coach, or parent who wants to better support the young people in your life.",
    "operatingHours": "Call for hours",
    "license_credentials": "Community Resource",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": false,
    "virtual": false,
    "locations": [
      "Dallas, TX"
    ],
    "specialty": {
      "race": false,
      "gender": false,
      "lgbtq": false,
      "youth": true,
      "adult": true,
      "anxiety": false,
      "trauma": true,
      "couplesCounseling": true
    }
  },
  {
    "name": "Teen Health Connection",
    "phoneNumber": "9725664255",
    "URL": "https://www.teenhealthconnection.org/",
    "email": null,
    "description": "Providing adolescent-focused healthcare including mental health counseling, support groups, and wellness education for teens in Dallas. Good fit: You're a teen who wants a safe space to talk about what's going on — or a parent looking for help for your teen.",
    "operatingHours": "Call for hours",
    "license_credentials": "Therapy & Counseling",
    "availability": "yes",
    "insuranceAccepted": true,
    "lowCost": true,
    "virtual": false,
    "locations": [
      "Dallas, TX"
    ],
    "specialty": {
      "race": false,
      "gender": false,
      "lgbtq": false,
      "youth": true,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": false
    }
  },
  {
    "name": "Momentous Institute",
    "phoneNumber": "2149164000",
    "URL": "https://momentousinstitute.org/mental-health-services/",
    "email": null,
    "description": "Momentous Institute offers trauma-informed, culturally responsive mental health care for children ages 0 to 15 and their families across DFW. Services include individual, family, play and group therapy, plus parent education, in English and Spanish. In-person and telehealth options are available. Fees use a sliding scale, and no one is denied services because of an inability to pay. Insurance is not billed. No ZIP code restrictions. Psychiatric services are available to families receiving counseling through Momentous Institute. Wait times vary; daytime flexibility may allow earlier appointments. Call 214-916-4000 or visit their website to inquire.",
    "operatingHours": "Call for hours",
    "license_credentials": "Therapy & Counseling",
    "availability": "waitlist only",
    "insuranceAccepted": false,
    "lowCost": true,
    "virtual": true,
    "locations": [
      "DFW, TX",
      "Dallas, TX and all of DFW (no ZIP restrictions) · In-person and telehealth (online)"
    ],
    "specialty": {
      "race": true,
      "gender": false,
      "lgbtq": false,
      "youth": true,
      "adult": true,
      "anxiety": false,
      "trauma": true,
      "couplesCounseling": true
    }
  },
  {
    "name": "The 24 Hour Club",
    "phoneNumber": "2146307500",
    "URL": "https://www.the24hourclub.org/",
    "email": null,
    "description": "Providing safe shelter and support for homeless youth in Dallas. A place to rest, regroup, and get connected to resources. Good fit: You're a young person who needs a safe place tonight and someone to help you figure out next steps.",
    "operatingHours": "Call for hours",
    "license_credentials": "Crisis Support",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": true,
    "virtual": false,
    "locations": [
      "Dallas, TX"
    ],
    "specialty": {
      "race": false,
      "gender": false,
      "lgbtq": false,
      "youth": true,
      "adult": true,
      "anxiety": false,
      "trauma": true,
      "couplesCounseling": false
    }
  },
  {
    "name": "Lena Pope",
    "phoneNumber": "8172552500",
    "URL": "https://www.lenapope.org/",
    "email": null,
    "description": "Mental health counseling and family support services for children and teens in the DFW area. Culturally responsive care that meets families where they are. Good fit: Your family needs counseling support and you want a provider that understands diverse communities.",
    "operatingHours": "Call for hours",
    "license_credentials": "Therapy & Counseling",
    "availability": "yes",
    "insuranceAccepted": true,
    "lowCost": true,
    "virtual": false,
    "locations": [
      "DFW, TX"
    ],
    "specialty": {
      "race": true,
      "gender": false,
      "lgbtq": false,
      "youth": true,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": true
    }
  },
  {
    "name": "The Family Place",
    "phoneNumber": "2149411991",
    "URL": "https://www.familyplace.org/",
    "email": null,
    "description": "Dallas' largest family violence service provider. Offers emergency shelter, counseling, legal services, and support for families affected by domestic violence. Good fit: You or your family is dealing with domestic violence and needs a safe place and real support.",
    "operatingHours": "Call for hours",
    "license_credentials": "Crisis Support",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": true,
    "virtual": false,
    "locations": [
      "Dallas, TX"
    ],
    "specialty": {
      "race": false,
      "gender": false,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": true,
      "couplesCounseling": true
    }
  },
  {
    "name": "Family Compass",
    "phoneNumber": "2143709810",
    "URL": "https://www.family-compass.org/",
    "email": null,
    "description": "Preventing child abuse through family support, parenting education, and counseling. Helping Dallas families build healthy, safe homes. Good fit: You want to be a better parent and need support — not judgment — to get there.",
    "operatingHours": "Call for hours",
    "license_credentials": "Community Resource",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": true,
    "virtual": false,
    "locations": [
      "Dallas, TX"
    ],
    "specialty": {
      "race": false,
      "gender": false,
      "lgbtq": false,
      "youth": true,
      "adult": true,
      "anxiety": false,
      "trauma": true,
      "couplesCounseling": true
    }
  },
  {
    "name": "Jewish Family Service of Greater Dallas",
    "phoneNumber": "9724379950",
    "URL": "https://www.jfsdallas.org/",
    "email": null,
    "description": "Serving ALL communities regardless of faith. Offers counseling, financial assistance, and family support services throughout Dallas County. Good fit: You need counseling or family support and want a provider that serves everyone — regardless of background.",
    "operatingHours": "Call for hours",
    "license_credentials": "Therapy & Counseling",
    "availability": "yes",
    "insuranceAccepted": true,
    "lowCost": true,
    "virtual": false,
    "locations": [
      "Dallas, TX"
    ],
    "specialty": {
      "race": false,
      "gender": false,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": true
    }
  },
  {
    "name": "Dallas Children's Advocacy Center",
    "phoneNumber": "2148182600",
    "URL": "https://www.dcac.org/",
    "email": null,
    "description": "Providing healing services for children who have experienced abuse. Therapy, family advocacy, and support in a safe, child-friendly environment. Good fit: Your child has experienced trauma and you need specialized support in a safe environment.",
    "operatingHours": "Call for hours",
    "license_credentials": "Therapy & Counseling",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": true,
    "virtual": false,
    "locations": [
      "Dallas, TX"
    ],
    "specialty": {
      "race": false,
      "gender": false,
      "lgbtq": false,
      "youth": true,
      "adult": true,
      "anxiety": false,
      "trauma": true,
      "couplesCounseling": true
    }
  },
  {
    "name": "Buckner Family Pathways",
    "phoneNumber": "2147588000",
    "URL": "https://www.buckner.org/",
    "email": null,
    "description": "Comprehensive support for single-parent families including housing, education, counseling, and life skills. Building self-sufficiency with dignity. Good fit: You're a single parent who needs help getting back on your feet — housing, education, and emotional support.",
    "operatingHours": "Call for hours",
    "license_credentials": "Community Resource",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": true,
    "virtual": false,
    "locations": [
      "Dallas, TX"
    ],
    "specialty": {
      "race": false,
      "gender": false,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": true
    }
  },
  {
    "name": "Parkland Behavioral Health",
    "phoneNumber": "2145905536",
    "URL": "https://www.parklandhospital.com/behavioral-health",
    "email": null,
    "description": "Dallas County's safety-net hospital providing comprehensive behavioral health services including crisis care, outpatient therapy, and substance use treatment. Good fit: You need professional mental health care and cost is a concern — Parkland works with you.",
    "operatingHours": "Call for hours",
    "license_credentials": "Crisis Support",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": true,
    "virtual": false,
    "locations": [
      "Dallas, TX"
    ],
    "specialty": {
      "race": false,
      "gender": false,
      "lgbtq": false,
      "youth": true,
      "adult": true,
      "anxiety": false,
      "trauma": true,
      "couplesCounseling": true
    }
  },
  {
    "name": "UT Southwestern Psychiatry",
    "phoneNumber": "2146458300",
    "URL": "https://utswmed.org/conditions-treatments/psychiatric-disorders",
    "email": null,
    "description": "One of the top academic medical centers in the nation, offering comprehensive psychiatric and psychological services for adults, children, and families. Good fit: You want access to top-tier mental health professionals and the latest treatment options.",
    "operatingHours": "Call for hours",
    "license_credentials": "Therapy & Counseling",
    "availability": "yes",
    "insuranceAccepted": true,
    "lowCost": false,
    "virtual": false,
    "locations": [
      "Dallas, TX"
    ],
    "specialty": {
      "race": false,
      "gender": false,
      "lgbtq": false,
      "youth": true,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": true
    }
  },
  {
    "name": "Inclusive Therapists",
    "phoneNumber": null,
    "URL": "https://www.inclusivetherapists.com/",
    "email": null,
    "description": "A directory of therapists committed to serving marginalized communities — BIPOC, LGBTQ+, disabled, and more. Find someone who truly sees you. Good fit: You want a therapist who won't make you explain your identity before they can help you.",
    "operatingHours": "24/7 (Online Directory)",
    "license_credentials": "Therapy & Counseling",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": false,
    "virtual": true,
    "locations": [
      "Online"
    ],
    "specialty": {
      "race": true,
      "gender": false,
      "lgbtq": true,
      "youth": true,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": false
    }
  },
  {
    "name": "Open Path Collective",
    "phoneNumber": null,
    "URL": "https://openpathcollective.org/",
    "email": null,
    "description": "An affordable therapy network where sessions cost between $30-$80. No insurance needed — just real support at a price that works. Good fit: You want quality therapy but traditional costs are out of reach.",
    "operatingHours": "Call for hours",
    "license_credentials": "Therapy & Counseling",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": true,
    "virtual": false,
    "locations": [
      "Dallas, TX"
    ],
    "specialty": {
      "race": false,
      "gender": false,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": false
    }
  },
  {
    "name": "Melanin & Mental Health",
    "phoneNumber": null,
    "URL": "https://www.melaninandmentalhealth.com/",
    "email": null,
    "description": "Connecting the Black community with culturally competent therapists. A directory built to make finding a Black therapist easier. Good fit: You want to find a therapist who looks like you and understands your cultural experience.",
    "operatingHours": "24/7 (Online Directory)",
    "license_credentials": "Therapy & Counseling",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": false,
    "virtual": true,
    "locations": [
      "Online"
    ],
    "specialty": {
      "race": true,
      "gender": true,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": false
    }
  },
  {
    "name": "Ayana Therapy",
    "phoneNumber": null,
    "URL": "https://www.ayanatherapy.com/",
    "email": null,
    "description": "Matching BIPOC individuals with therapists of color who understand their lived experience. Culturally responsive therapy made accessible. Good fit: You want a therapist of color who gets your experience without you having to explain it.",
    "operatingHours": "Call for hours",
    "license_credentials": "Therapy & Counseling",
    "availability": "yes",
    "insuranceAccepted": true,
    "lowCost": false,
    "virtual": false,
    "locations": [
      "Dallas, TX"
    ],
    "specialty": {
      "race": true,
      "gender": true,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": false
    }
  },
  {
    "name": "Latinx Therapy Directory",
    "phoneNumber": null,
    "URL": "https://latinxtherapy.com/",
    "email": null,
    "description": "A bilingual directory helping Latinx individuals find culturally responsive therapists. Porque tu salud mental importa. Good fit: You want a therapist who speaks your language — literally and culturally.",
    "operatingHours": "Call for hours",
    "license_credentials": "Therapy & Counseling",
    "availability": "yes",
    "insuranceAccepted": true,
    "lowCost": false,
    "virtual": true,
    "locations": [
      "Online"
    ],
    "specialty": {
      "race": true,
      "gender": false,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": true
    }
  },
  {
    "name": "Hurdle Health",
    "phoneNumber": null,
    "URL": "https://www.hurdlehealth.com/",
    "email": null,
    "description": "Culturally intentional teletherapy for BIPOC communities. Therapists trained in cultural humility who understand systemic barriers to care. Good fit: You want therapy from home with someone who understands racism, microaggressions, and cultural stress.",
    "operatingHours": "Call for hours",
    "license_credentials": "Therapy & Counseling",
    "availability": "yes",
    "insuranceAccepted": true,
    "lowCost": false,
    "virtual": true,
    "locations": [
      "Online"
    ],
    "specialty": {
      "race": true,
      "gender": true,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": true,
      "trauma": false,
      "couplesCounseling": false
    }
  },
  {
    "name": "Sista Afya Community Mental Wellness",
    "phoneNumber": null,
    "URL": "https://www.sistaafya.com/",
    "email": null,
    "description": "Mental wellness programming designed by and for Black women. Group sessions, workshops, and community healing spaces. Good fit: You're a Black woman who wants to heal in community with other sisters who get it.",
    "operatingHours": "Call for hours",
    "license_credentials": "Therapy & Counseling",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": true,
    "virtual": false,
    "locations": [
      "Dallas, TX"
    ],
    "specialty": {
      "race": true,
      "gender": true,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": false
    }
  },
  {
    "name": "Therapy for Black Girls",
    "phoneNumber": null,
    "URL": "https://therapyforblackgirls.com/",
    "email": null,
    "description": "An online space dedicated to encouraging the mental wellness of Black women and girls. Therapist directory, podcast, and community resources. Good fit: You're a Black woman or girl looking for a therapist who celebrates your identity.",
    "operatingHours": "24/7 (Online Directory)",
    "license_credentials": "Therapy & Counseling",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": false,
    "virtual": true,
    "locations": [
      "Online"
    ],
    "specialty": {
      "race": true,
      "gender": true,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": false
    }
  },
  {
    "name": "Real Dallas",
    "phoneNumber": "4699304583",
    "URL": "https://www.realdallas.org/",
    "email": null,
    "description": "Dallas-based mental health and wellness services with a focus on culturally responsive care for diverse communities. Individual, couples, and family therapy. Good fit: You want a local Dallas therapist who provides culturally responsive care for you or your family.",
    "operatingHours": "Call for hours",
    "license_credentials": "Therapy & Counseling",
    "availability": "yes",
    "insuranceAccepted": true,
    "lowCost": true,
    "virtual": false,
    "locations": [
      "Dallas, TX"
    ],
    "specialty": {
      "race": true,
      "gender": false,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": true
    }
  },
  {
    "name": "NAMI North Texas",
    "phoneNumber": "2143417133",
    "URL": "https://naminorthtexas.org/",
    "email": null,
    "description": "The local chapter of the National Alliance on Mental Illness. Offers free support groups, education, and advocacy for individuals and families affected by mental illness. Good fit: You want to connect with others who understand what you're going through — no judgment, just support.",
    "operatingHours": "Call for hours",
    "license_credentials": "Therapy & Counseling",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": true,
    "virtual": false,
    "locations": [
      "Dallas, TX"
    ],
    "specialty": {
      "race": false,
      "gender": false,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": true
    }
  },
  {
    "name": "BEAM (Black Emotional and Mental Health Collective)",
    "phoneNumber": null,
    "URL": "https://beam.community/",
    "email": null,
    "description": "A training, movement-building, and grant-making organization dedicated to the healing, wellness, and liberation of Black communities. Good fit: You want to connect with a movement that centers Black healing and community wellness.",
    "operatingHours": "Call for hours",
    "license_credentials": "Community Resource",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": true,
    "virtual": false,
    "locations": [
      "Dallas, TX"
    ],
    "specialty": {
      "race": true,
      "gender": true,
      "lgbtq": false,
      "youth": true,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": false
    }
  },
  {
    "name": "Loveland Foundation",
    "phoneNumber": null,
    "URL": "https://thelovelandfoundation.org/",
    "email": null,
    "description": "Provides financial assistance to Black women and girls seeking therapy. Because healing shouldn't depend on your bank account. Good fit: You're a Black woman or girl who wants therapy but needs financial help to get started.",
    "operatingHours": "Call for hours",
    "license_credentials": "Therapy & Counseling",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": true,
    "virtual": false,
    "locations": [
      "Dallas, TX"
    ],
    "specialty": {
      "race": true,
      "gender": true,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": false
    }
  },
  {
    "name": "Boris Lawrence Henson Foundation",
    "phoneNumber": null,
    "URL": "https://borislhensonfoundation.org/",
    "email": null,
    "description": "Founded by Taraji P. Henson to change the perception of mental health in the African American community. Provides free virtual therapy sessions. Good fit: You want to try therapy in a safe, judgment-free space that understands Black culture.",
    "operatingHours": "24/7 (Online Directory)",
    "license_credentials": "Therapy & Counseling",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": true,
    "virtual": true,
    "locations": [
      "Online"
    ],
    "specialty": {
      "race": true,
      "gender": true,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": false
    }
  },
  {
    "name": "Ethel's Club / Somewhere Good",
    "phoneNumber": null,
    "URL": "https://www.somewheregood.com/",
    "email": null,
    "description": "A social wellness club and app centering people of color. Digital community, events, and wellness programming designed for BIPOC joy and healing. Good fit: You want to connect with a community of color focused on joy, healing, and belonging.",
    "operatingHours": "Call for hours",
    "license_credentials": "Community Resource",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": true,
    "virtual": true,
    "locations": [
      "Online"
    ],
    "specialty": {
      "race": true,
      "gender": false,
      "lgbtq": false,
      "youth": true,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": false
    }
  },
  {
    "name": "The Dinner Table (Dallas)",
    "phoneNumber": null,
    "URL": "https://www.thedinnertable.org/",
    "email": null,
    "description": "Creating safe spaces for honest conversations about mental health over shared meals. Community dinners that break stigma one plate at a time. Good fit: You want to talk about mental health in a relaxed, community setting — no therapy office needed.",
    "operatingHours": "Call for hours",
    "license_credentials": "Community Resource",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": true,
    "virtual": false,
    "locations": [
      "Dallas, TX"
    ],
    "specialty": {
      "race": true,
      "gender": true,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": false
    }
  },
  {
    "name": "Healing Collectively",
    "phoneNumber": null,
    "URL": "https://www.healingcollectively.org/",
    "email": null,
    "description": "Community-based mental health support for Black and Brown communities. Workshops, healing circles, and peer support that centers collective wellness. Good fit: You believe healing happens in community and want to be part of a collective wellness movement.",
    "operatingHours": "Call for hours",
    "license_credentials": "Community Resource",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": true,
    "virtual": true,
    "locations": [
      "Online"
    ],
    "specialty": {
      "race": true,
      "gender": true,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": false
    }
  },
  {
    "name": "DFW Black Therapists Collective",
    "phoneNumber": null,
    "URL": "https://www.dfwblacktherapists.com/",
    "email": null,
    "description": "A collective of Black mental health professionals in the Dallas-Fort Worth area. Community events, workshops, and therapist referrals. Good fit: You want to find a Black therapist in DFW or attend community wellness events.",
    "operatingHours": "Call for hours",
    "license_credentials": "Therapy & Counseling",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": true,
    "virtual": false,
    "locations": [
      "Dallas, TX"
    ],
    "specialty": {
      "race": true,
      "gender": true,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": false
    }
  },
  {
    "name": "Homeward Bound (Dallas)",
    "phoneNumber": "2149410218",
    "URL": "https://www.homewardboundinc.org/",
    "email": null,
    "description": "Substance abuse treatment and recovery support for men in Dallas. Residential and outpatient programs that address the whole person. Good fit: You're ready to address substance use and want a program that treats you with dignity.",
    "operatingHours": "Call for hours",
    "license_credentials": "Therapy & Counseling",
    "availability": "yes",
    "insuranceAccepted": true,
    "lowCost": true,
    "virtual": false,
    "locations": [
      "Dallas, TX"
    ],
    "specialty": {
      "race": true,
      "gender": true,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": true,
      "couplesCounseling": false
    }
  },
  {
    "name": "Nexus Recovery Center",
    "phoneNumber": "2143210156",
    "URL": "https://www.nexusrecovery.org/",
    "email": null,
    "description": "Women-focused substance use treatment in Dallas. Residential, outpatient, and family programs. Children can stay with mothers during treatment. Good fit: You're a woman or mother who needs substance use treatment and doesn't want to be separated from your children.",
    "operatingHours": "Call for hours",
    "license_credentials": "Therapy & Counseling",
    "availability": "yes",
    "insuranceAccepted": true,
    "lowCost": true,
    "virtual": false,
    "locations": [
      "Dallas, TX"
    ],
    "specialty": {
      "race": false,
      "gender": true,
      "lgbtq": false,
      "youth": true,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": true
    }
  },
  {
    "name": "A Mindful Resource Inc. (AMRI)",
    "phoneNumber": "2145060691",
    "URL": "https://amindfulresourceinc.org/",
    "email": null,
    "description": "Your community's front door to mental wellness. AMRI connects you with culturally aligned resources, support circles, and care navigation — because everyone deserves support that feels like home. Good fit: You want a trusted guide who will walk with you on your wellness journey — not just hand you a list.",
    "operatingHours": "Call for hours",
    "license_credentials": "Therapy & Counseling",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": true,
    "virtual": false,
    "locations": [
      "Dallas, TX"
    ],
    "specialty": {
      "race": true,
      "gender": true,
      "lgbtq": false,
      "youth": true,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": true
    }
  },
  {
    "name": "Care Connections (AMRI)",
    "phoneNumber": "2145060691",
    "URL": "https://amindfulresourceinc.org/care-connections",
    "email": null,
    "description": "Trust-first navigation to real, culturally aligned care. We don't just refer — we walk with you. We build relationships before we build care plans. Good fit: You don't know where to start and want someone to walk with you through the process.",
    "operatingHours": "Call for hours",
    "license_credentials": "Therapy & Counseling",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": true,
    "virtual": false,
    "locations": [
      "Dallas, TX"
    ],
    "specialty": {
      "race": true,
      "gender": false,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": true
    }
  },
  {
    "name": "Wellness on Wheels (AMRI)",
    "phoneNumber": "2145060691",
    "URL": "https://amindfulresourceinc.org/programs/wellness-on-wheels",
    "email": null,
    "description": "The Mindful Mobile Wellness Unit. A mobile mental health hub bringing emotional wellness, resources, and support directly to your block. Good fit: You want mental health support to come to your neighborhood — not the other way around.",
    "operatingHours": "Call for hours",
    "license_credentials": "Community Resource",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": true,
    "virtual": false,
    "locations": [
      "Dallas, TX"
    ],
    "specialty": {
      "race": true,
      "gender": true,
      "lgbtq": false,
      "youth": true,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": true
    }
  },
  {
    "name": "Black Girls Smile",
    "phoneNumber": null,
    "URL": "https://www.blackgirlssmile.org/",
    "email": null,
    "description": "Dedicated to promoting positive mental health among Black women and girls through education, resources, and community support. Good fit: You're a Black woman or girl who wants to learn about mental health in a space that celebrates you.",
    "operatingHours": "Call for hours",
    "license_credentials": "Community Resource",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": true,
    "virtual": false,
    "locations": [
      "Dallas, TX"
    ],
    "specialty": {
      "race": true,
      "gender": true,
      "lgbtq": false,
      "youth": true,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": false
    }
  },
  {
    "name": "National Queer & Trans Therapists of Color Network",
    "phoneNumber": null,
    "URL": "https://www.nqttcn.com/",
    "email": null,
    "description": "Connecting queer and trans people of color with affirming therapists. Because your identity should never be a barrier to care. Good fit: You're queer or trans and want a therapist of color who affirms all of who you are.",
    "operatingHours": "24/7 (Online Directory)",
    "license_credentials": "Therapy & Counseling",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": false,
    "virtual": true,
    "locations": [
      "Online"
    ],
    "specialty": {
      "race": true,
      "gender": false,
      "lgbtq": true,
      "youth": true,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": false
    }
  },
  {
    "name": "Ourselves Black",
    "phoneNumber": null,
    "URL": "https://www.ourselvesblack.com/",
    "email": null,
    "description": "A mental health and wellness platform centering Black experiences. Workshops, resources, and community programming for collective healing. Good fit: You want mental health resources that center Blackness as a source of strength, not a problem to fix.",
    "operatingHours": "Call for hours",
    "license_credentials": "Community Resource",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": true,
    "virtual": false,
    "locations": [
      "Dallas, TX"
    ],
    "specialty": {
      "race": true,
      "gender": true,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": false
    }
  },
  {
    "name": "Silence the Shame",
    "phoneNumber": null,
    "URL": "https://www.silencetheshame.com/",
    "email": null,
    "description": "A movement to normalize mental health conversations in communities of color. Events, resources, and advocacy to break the stigma. Good fit: You want to be part of a movement that makes it okay to talk about mental health in your community.",
    "operatingHours": "Call for hours",
    "license_credentials": "Community Resource",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": true,
    "virtual": false,
    "locations": [
      "Dallas, TX"
    ],
    "specialty": {
      "race": true,
      "gender": true,
      "lgbtq": false,
      "youth": true,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": false
    }
  },
  {
    "name": "Dallas CASA",
    "phoneNumber": "2148278961",
    "URL": "https://www.dallascasa.org/",
    "email": null,
    "description": "Court Appointed Special Advocates for children in the foster care system. Trained volunteers who speak up for children's best interests. Good fit: You want to support a child in foster care or know a child who needs an advocate.",
    "operatingHours": "Call for hours",
    "license_credentials": "Community Resource",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": true,
    "virtual": true,
    "locations": [
      "Online"
    ],
    "specialty": {
      "race": false,
      "gender": false,
      "lgbtq": false,
      "youth": true,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": true
    }
  },
  {
    "name": "Grant Halliburton Foundation",
    "phoneNumber": "9727447892",
    "URL": "https://www.granthalliburton.org/",
    "email": null,
    "description": "Dedicated to the mental health of young Texans. Training, resources, and support for youth mental health and suicide prevention. Good fit: You're a young person — or care about one — and want evidence-based mental health resources.",
    "operatingHours": "Call for hours",
    "license_credentials": "Community Resource",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": true,
    "virtual": false,
    "locations": [
      "Dallas, TX"
    ],
    "specialty": {
      "race": false,
      "gender": false,
      "lgbtq": false,
      "youth": true,
      "adult": true,
      "anxiety": false,
      "trauma": true,
      "couplesCounseling": false
    }
  },
  {
    "name": "Prism Health North Texas",
    "phoneNumber": "2145215191",
    "URL": "https://www.prismhealthntx.org/",
    "email": null,
    "description": "Comprehensive health services including mental health for LGBTQ+ and underserved communities in North Texas. Affirming care for all. Good fit: You want affirming healthcare — including mental health — in a space that celebrates diversity.",
    "operatingHours": "Call for hours",
    "license_credentials": "Therapy & Counseling",
    "availability": "yes",
    "insuranceAccepted": true,
    "lowCost": true,
    "virtual": false,
    "locations": [
      "North Texas, TX"
    ],
    "specialty": {
      "race": false,
      "gender": false,
      "lgbtq": true,
      "youth": true,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": false
    }
  },
  {
    "name": "Cedar Crest Wellness Center",
    "phoneNumber": "2146707200",
    "URL": "https://www.dallascityhall.com/",
    "email": null,
    "description": "Community wellness center in South Dallas providing mental health services, wellness programs, and community resources in an underserved area. Good fit: You live in South Dallas and want mental health support close to home.",
    "operatingHours": "Call for hours",
    "license_credentials": "Therapy & Counseling",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": true,
    "virtual": false,
    "locations": [
      "South Dallas, TX"
    ],
    "specialty": {
      "race": false,
      "gender": false,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": true
    }
  },
  {
    "name": "988 Suicide & Crisis Lifeline",
    "phoneNumber": null,
    "URL": "https://988lifeline.org/",
    "email": null,
    "description": "24/7 free and confidential support for people in distress. Call or text 988 from anywhere in the US for immediate help. Good fit: You or someone you love needs to talk to a real person right now.",
    "operatingHours": "24/7",
    "license_credentials": "Crisis Support",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": true,
    "virtual": true,
    "locations": [
      "Online"
    ],
    "specialty": {
      "race": false,
      "gender": false,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": true,
      "couplesCounseling": false
    }
  },
  {
    "name": "Crisis Text Line — BLACK",
    "phoneNumber": null,
    "URL": "https://www.crisistextline.org/",
    "email": null,
    "description": "Text BLACK to 741741 to connect with a trained crisis counselor who understands the experiences of Black communities. Good fit: You're in crisis and texting feels safer than talking on the phone.",
    "operatingHours": "Call for hours",
    "license_credentials": "Crisis Support",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": true,
    "virtual": true,
    "locations": [
      "Online"
    ],
    "specialty": {
      "race": true,
      "gender": true,
      "lgbtq": false,
      "youth": true,
      "adult": true,
      "anxiety": false,
      "trauma": true,
      "couplesCounseling": false
    }
  },
  {
    "name": "Dallas Metrocare Crisis (MCOT)",
    "phoneNumber": "8662608000",
    "URL": "https://www.metrocareservices.org/services/crisis/",
    "email": null,
    "description": "Mobile Crisis Outreach Team — trained clinicians who come to you for psychiatric crises in Dallas County. 24/7 response. Good fit: You or a loved one is in mental health crisis and needs someone to come to you instead of going to an ER.",
    "operatingHours": "24/7",
    "license_credentials": "Crisis Support",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": true,
    "virtual": false,
    "locations": [
      "Dallas, TX"
    ],
    "specialty": {
      "race": false,
      "gender": false,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": true,
      "couplesCounseling": false
    }
  },
  {
    "name": "Suicide Prevention Lifeline — Spanish",
    "phoneNumber": "8886289454",
    "URL": "https://988lineadeprevencion.org/",
    "email": null,
    "description": "Línea de Prevención del Suicidio — 24/7 confidential support in Spanish for those in distress. Good fit: Necesitas hablar con alguien en español que entienda lo que estás viviendo.",
    "operatingHours": "24/7",
    "license_credentials": "Crisis Support",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": true,
    "virtual": true,
    "locations": [
      "Online"
    ],
    "specialty": {
      "race": false,
      "gender": false,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": true,
      "couplesCounseling": true
    }
  },
  {
    "name": "Trans Lifeline",
    "phoneNumber": "8775658860",
    "URL": "https://translifeline.org/",
    "email": null,
    "description": "Peer support hotline run by and for trans people. No nonconsensual active rescue. Real support from people who get it. Good fit: You're trans and want to talk to another trans person who understands your experience.",
    "operatingHours": "Call for hours",
    "license_credentials": "Crisis Support",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": true,
    "virtual": true,
    "locations": [
      "Online"
    ],
    "specialty": {
      "race": false,
      "gender": false,
      "lgbtq": true,
      "youth": true,
      "adult": true,
      "anxiety": false,
      "trauma": true,
      "couplesCounseling": false
    }
  },
  {
    "name": "Trevor Project (LGBTQ+ Youth)",
    "phoneNumber": "8664887386",
    "URL": "https://www.thetrevorproject.org/",
    "email": null,
    "description": "24/7 crisis support for LGBTQ+ young people under 25. Call, text, or chat with trained counselors. Good fit: You're a young LGBTQ+ person who needs to talk to someone who affirms who you are.",
    "operatingHours": "24/7",
    "license_credentials": "Crisis Support",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": true,
    "virtual": true,
    "locations": [
      "Online"
    ],
    "specialty": {
      "race": false,
      "gender": false,
      "lgbtq": true,
      "youth": true,
      "adult": true,
      "anxiety": false,
      "trauma": true,
      "couplesCounseling": false
    }
  },
  {
    "name": "StrongHearts Native Helpline",
    "phoneNumber": "8447628483",
    "URL": "https://strongheartshelpline.org/",
    "email": null,
    "description": "Culturally appropriate crisis intervention for Native Americans experiencing domestic, dating, or sexual violence. Good fit: You're Native and need support from advocates who understand tribal communities.",
    "operatingHours": "Call for hours",
    "license_credentials": "Crisis Support",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": true,
    "virtual": true,
    "locations": [
      "Online"
    ],
    "specialty": {
      "race": true,
      "gender": false,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": true,
      "couplesCounseling": true
    }
  },
  {
    "name": "Veterans Crisis Line",
    "phoneNumber": null,
    "URL": "https://www.veteranscrisisline.net/",
    "email": null,
    "description": "Confidential crisis support for veterans and their loved ones, 24/7. Dial 988 then press 1. Good fit: You served and you need someone who understands what you're carrying.",
    "operatingHours": "24/7",
    "license_credentials": "Crisis Support",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": true,
    "virtual": false,
    "locations": [
      "Dallas, TX"
    ],
    "specialty": {
      "race": true,
      "gender": true,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": true,
      "couplesCounseling": true
    }
  },
  {
    "name": "SAMHSA National Helpline",
    "phoneNumber": "8006624357",
    "URL": "https://www.samhsa.gov/find-help/national-helpline",
    "email": null,
    "description": "24/7 free, confidential treatment referral and information service for individuals and families facing mental health or substance use disorders. Good fit: You need a starting point for getting help with mental health or addiction.",
    "operatingHours": "24/7",
    "license_credentials": "Crisis Support",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": true,
    "virtual": true,
    "locations": [
      "Online"
    ],
    "specialty": {
      "race": false,
      "gender": false,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": true,
      "couplesCounseling": true
    }
  },
  {
    "name": "RAINN National Sexual Assault Hotline",
    "phoneNumber": "8006564673",
    "URL": "https://www.rainn.org/",
    "email": null,
    "description": "24/7 confidential support for survivors of sexual assault and their loved ones. Connects you to local services. Good fit: You or someone you love has experienced sexual violence and needs someone to talk to.",
    "operatingHours": "24/7",
    "license_credentials": "Crisis Support",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": true,
    "virtual": true,
    "locations": [
      "Online"
    ],
    "specialty": {
      "race": false,
      "gender": false,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": true,
      "couplesCounseling": false
    }
  },
  {
    "name": "National Domestic Violence Hotline",
    "phoneNumber": "8007997233",
    "URL": "https://www.thehotline.org/",
    "email": null,
    "description": "24/7 confidential support for survivors of domestic violence. Safety planning, referrals, and crisis intervention. Good fit: You need help understanding your options and creating a safety plan.",
    "operatingHours": "24/7",
    "license_credentials": "Crisis Support",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": true,
    "virtual": true,
    "locations": [
      "Online"
    ],
    "specialty": {
      "race": false,
      "gender": false,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": true,
      "couplesCounseling": true
    }
  },
  {
    "name": "Genesis Women's Shelter (Dallas)",
    "phoneNumber": "2149464357",
    "URL": "https://www.genesisshelter.org/",
    "email": null,
    "description": "Emergency shelter, counseling, and long-term support for women and children fleeing domestic violence in Dallas. Good fit: You need a safe place tonight and a path forward.",
    "operatingHours": "Call for hours",
    "license_credentials": "Crisis Support",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": true,
    "virtual": false,
    "locations": [
      "Dallas, TX"
    ],
    "specialty": {
      "race": false,
      "gender": true,
      "lgbtq": false,
      "youth": true,
      "adult": true,
      "anxiety": false,
      "trauma": true,
      "couplesCounseling": true
    }
  },
  {
    "name": "Mosaic Family Services (Dallas)",
    "phoneNumber": "2148215393",
    "URL": "https://www.mosaicservices.org/",
    "email": null,
    "description": "Multilingual support for survivors of human rights abuses, domestic violence, and human trafficking. Serves immigrants and refugees in Dallas. Good fit: You're an immigrant or refugee survivor and need culturally competent, multilingual support.",
    "operatingHours": "Call for hours",
    "license_credentials": "Crisis Support",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": true,
    "virtual": false,
    "locations": [
      "Dallas, TX"
    ],
    "specialty": {
      "race": true,
      "gender": false,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": true,
      "couplesCounseling": true
    }
  },
  {
    "name": "Dive in Well",
    "phoneNumber": null,
    "URL": "https://www.diveinwell.com/",
    "email": null,
    "description": "Resources, retreats, and community programming centered on wellness equity for BIPOC and underrepresented communities. Good fit: You want wellness without the whitewashing.",
    "operatingHours": "Call for hours",
    "license_credentials": "Community Resource",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": true,
    "virtual": false,
    "locations": [
      "Dallas, TX"
    ],
    "specialty": {
      "race": true,
      "gender": true,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": false
    }
  },
  {
    "name": "Therapy for Black Men Dallas Network",
    "phoneNumber": null,
    "URL": "https://therapyforblackmen.org/find-a-therapist/",
    "email": null,
    "description": "Local Dallas providers within the national Therapy for Black Men directory. Filter by city to find a culturally aligned therapist nearby. Good fit: You're ready to start therapy and want a Black male therapist in Dallas.",
    "operatingHours": "Call for hours",
    "license_credentials": "Therapy & Counseling",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": false,
    "virtual": true,
    "locations": [
      "Dallas, TX"
    ],
    "specialty": {
      "race": true,
      "gender": true,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": false
    }
  },
  {
    "name": "Brothers in Blue (DFW)",
    "phoneNumber": null,
    "URL": "https://amindfulresourceinc.org/",
    "email": null,
    "description": "Mentorship and emotional wellness collective for Black men working in service professions and ministry across DFW. Good fit: You serve others all day and need a place where someone serves you.",
    "operatingHours": "Call for hours",
    "license_credentials": "Community Resource",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": true,
    "virtual": false,
    "locations": [
      "DFW, TX"
    ],
    "specialty": {
      "race": true,
      "gender": true,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": false
    }
  },
  {
    "name": "Real Men Real Talk",
    "phoneNumber": null,
    "URL": "https://www.realmenrealtalk.org/",
    "email": null,
    "description": "Brotherhood circles and emotional intelligence workshops for Black men. Conversations that move men forward. Good fit: You're done bottling things up and want a brotherhood that holds you accountable.",
    "operatingHours": "Call for hours",
    "license_credentials": "Community Resource",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": true,
    "virtual": false,
    "locations": [
      "Dallas, TX"
    ],
    "specialty": {
      "race": true,
      "gender": true,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": false
    }
  },
  {
    "name": "Black Mental Wellness",
    "phoneNumber": null,
    "URL": "https://www.blackmentalwellness.com/",
    "email": null,
    "description": "Founded by Black mental health professionals — provides culturally informed resources, training, and a directory. Good fit: You want to learn about mental health from people who look like you.",
    "operatingHours": "Call for hours",
    "license_credentials": "Therapy & Counseling",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": true,
    "virtual": true,
    "locations": [
      "Online"
    ],
    "specialty": {
      "race": true,
      "gender": true,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": false
    }
  },
  {
    "name": "100 Black Men of Greater Dallas",
    "phoneNumber": "2146701383",
    "URL": "https://www.100blackmendallas.org/",
    "email": null,
    "description": "Mentorship, education, and economic empowerment programming led by Black men for Black youth and families in Dallas. Good fit: You want mentorship rooted in legacy and Black excellence.",
    "operatingHours": "Call for hours",
    "license_credentials": "Community Resource",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": true,
    "virtual": false,
    "locations": [
      "Dallas, TX"
    ],
    "specialty": {
      "race": true,
      "gender": true,
      "lgbtq": false,
      "youth": true,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": true
    }
  },
  {
    "name": "Sigma Pi Phi / Boulé — Dallas",
    "phoneNumber": null,
    "URL": "https://www.sigmapiphi.org/",
    "email": null,
    "description": "Civic and social enrichment fellowship for Black men in Dallas, with mental wellness and community giveback programming. Good fit: You want community among accomplished Black men committed to service.",
    "operatingHours": "Call for hours",
    "license_credentials": "Community Resource",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": false,
    "virtual": false,
    "locations": [
      "Dallas, TX"
    ],
    "specialty": {
      "race": true,
      "gender": true,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": false
    }
  },
  {
    "name": "Black Women's Health Imperative",
    "phoneNumber": null,
    "URL": "https://bwhi.org/",
    "email": null,
    "description": "National nonprofit advancing the health and wellness of Black women and girls through advocacy, research, and resources. Good fit: You want wellness resources that center your full humanity as a Black woman.",
    "operatingHours": "Call for hours",
    "license_credentials": "Therapy & Counseling",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": true,
    "virtual": false,
    "locations": [
      "Dallas, TX"
    ],
    "specialty": {
      "race": true,
      "gender": true,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": false
    }
  },
  {
    "name": "Sad Girls Club",
    "phoneNumber": null,
    "URL": "https://www.sadgirlsclub.org/",
    "email": null,
    "description": "A digital community destigmatizing mental health for women and femmes of color through events, support groups, and content. Good fit: You want a community of women of color who say it's okay to not be okay.",
    "operatingHours": "Call for hours",
    "license_credentials": "Community Resource",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": true,
    "virtual": false,
    "locations": [
      "Dallas, TX"
    ],
    "specialty": {
      "race": false,
      "gender": true,
      "lgbtq": false,
      "youth": true,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": false
    }
  },
  {
    "name": "Shades of You, Shades of Me",
    "phoneNumber": null,
    "URL": "https://shadesofyoushadesofme.org/",
    "email": null,
    "description": "Mental wellness programming and storytelling for Black women and girls. Builds emotional resilience through art and dialogue. Good fit: You heal best when you can tell your story.",
    "operatingHours": "Call for hours",
    "license_credentials": "Community Resource",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": true,
    "virtual": false,
    "locations": [
      "Dallas, TX"
    ],
    "specialty": {
      "race": true,
      "gender": true,
      "lgbtq": false,
      "youth": true,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": false
    }
  },
  {
    "name": "Sister Friends Detroit/Dallas Network",
    "phoneNumber": null,
    "URL": "https://sisterfriends.org/",
    "email": null,
    "description": "Peer mentor support for Black mothers — including those navigating perinatal mood disorders. Sisters supporting sisters. Good fit: You're a Black mother and want a sister-friend in your corner.",
    "operatingHours": "Call for hours",
    "license_credentials": "Community Resource",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": true,
    "virtual": false,
    "locations": [
      "Dallas, TX"
    ],
    "specialty": {
      "race": true,
      "gender": true,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": true,
      "trauma": false,
      "couplesCounseling": true
    }
  },
  {
    "name": "Postpartum Support International — Black Mamas",
    "phoneNumber": "8009444773",
    "URL": "https://www.postpartum.net/",
    "email": null,
    "description": "Specialized support for Black mothers experiencing perinatal mood and anxiety disorders. Helpline + provider directory. Good fit: You're a new Black mom struggling and need support that understands your experience.",
    "operatingHours": "Call for hours",
    "license_credentials": "Therapy & Counseling",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": true,
    "virtual": true,
    "locations": [
      "Online"
    ],
    "specialty": {
      "race": true,
      "gender": true,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": true,
      "trauma": false,
      "couplesCounseling": true
    }
  },
  {
    "name": "Abide Women's Health Services (Dallas)",
    "phoneNumber": "4697299255",
    "URL": "https://www.abidewomen.org/",
    "email": null,
    "description": "Black-led birth and reproductive wellness organization in Dallas. Doula support, perinatal mental health, and education. Good fit: You want birth and postpartum support rooted in Black women's wisdom.",
    "operatingHours": "Call for hours",
    "license_credentials": "Community Resource",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": true,
    "virtual": false,
    "locations": [
      "Dallas, TX"
    ],
    "specialty": {
      "race": true,
      "gender": true,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": true
    }
  },
  {
    "name": "Latino Behavioral Health Services",
    "phoneNumber": null,
    "URL": "https://www.latinobehavioral.org/",
    "email": null,
    "description": "Culturally and linguistically responsive mental health care for Latino communities. Bilingual therapists and support groups. Good fit: You want a therapist who can switch between English and Spanish without missing a beat.",
    "operatingHours": "Call for hours",
    "license_credentials": "Therapy & Counseling",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": true,
    "virtual": false,
    "locations": [
      "Dallas, TX"
    ],
    "specialty": {
      "race": true,
      "gender": false,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": true
    }
  },
  {
    "name": "National Latino Behavioral Health Association",
    "phoneNumber": null,
    "URL": "https://www.nlbha.org/",
    "email": null,
    "description": "Advocacy and resources for Latino mental health workforce development and equitable access to care. Good fit: You want resources that center the Latino experience in mental health.",
    "operatingHours": "Call for hours",
    "license_credentials": "Therapy & Counseling",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": true,
    "virtual": false,
    "locations": [
      "Dallas, TX"
    ],
    "specialty": {
      "race": true,
      "gender": false,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": false
    }
  },
  {
    "name": "Concilio (Dallas)",
    "phoneNumber": "2148180481",
    "URL": "https://theconcilio.org/",
    "email": null,
    "description": "Empowering Latino families in Dallas through parent leadership, education, and health navigation. Bilingual support. Good fit: You're a Latino parent who wants to be a stronger advocate for your kids.",
    "operatingHours": "Call for hours",
    "license_credentials": "Community Resource",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": true,
    "virtual": false,
    "locations": [
      "Dallas, TX"
    ],
    "specialty": {
      "race": true,
      "gender": false,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": true
    }
  },
  {
    "name": "Proyecto Inmigrante (DFW)",
    "phoneNumber": "9724879100",
    "URL": "https://www.proyectoinmigrantedfw.org/",
    "email": null,
    "description": "Legal and emotional support for immigrant families in DFW. Helps reduce the mental load of navigating the immigration system. Good fit: You're an immigrant carrying legal stress and need support for the whole family.",
    "operatingHours": "Call for hours",
    "license_credentials": "Community Resource",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": true,
    "virtual": false,
    "locations": [
      "DFW, TX"
    ],
    "specialty": {
      "race": true,
      "gender": false,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": true,
      "trauma": false,
      "couplesCounseling": true
    }
  },
  {
    "name": "Vivir Mejor — Telemundo + AMRI",
    "phoneNumber": null,
    "URL": "https://amindfulresourceinc.org/",
    "email": null,
    "description": "Spanish-language wellness content and community campaigns making mental health conversations accessible to Latino families. Good fit: Quieres recursos de salud mental en español que respeten tu cultura.",
    "operatingHours": "Call for hours",
    "license_credentials": "Community Resource",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": true,
    "virtual": false,
    "locations": [
      "Dallas, TX"
    ],
    "specialty": {
      "race": true,
      "gender": false,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": true
    }
  },
  {
    "name": "Faith and Mental Wellness Collaborative (Dallas)",
    "phoneNumber": null,
    "URL": "https://amindfulresourceinc.org/",
    "email": null,
    "description": "Equips Black faith leaders in Dallas to talk about mental health from the pulpit and provide referrals to clinical care. Good fit: Your church is your village and you want it to be a wellness village too.",
    "operatingHours": "Call for hours",
    "license_credentials": "Community Resource",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": true,
    "virtual": false,
    "locations": [
      "Dallas, TX"
    ],
    "specialty": {
      "race": true,
      "gender": true,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": true
    }
  },
  {
    "name": "Pathways to Promise",
    "phoneNumber": null,
    "URL": "https://www.pathways2promise.org/",
    "email": null,
    "description": "Interfaith resources for ministry to people with mental illness and their families. Toolkits, training, and outreach. Good fit: Your faith community wants to support members navigating mental illness.",
    "operatingHours": "Call for hours",
    "license_credentials": "Community Resource",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": true,
    "virtual": false,
    "locations": [
      "Dallas, TX"
    ],
    "specialty": {
      "race": false,
      "gender": false,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": true
    }
  },
  {
    "name": "Mental Health & the Black Church (Project)",
    "phoneNumber": null,
    "URL": "https://nbcm.faith/",
    "email": null,
    "description": "Resource hub for Black congregations integrating mental wellness into ministry. Sermons, small group guides, and referrals. Good fit: You want mental wellness that honors both your faith and your psychology.",
    "operatingHours": "Call for hours",
    "license_credentials": "Community Resource",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": true,
    "virtual": false,
    "locations": [
      "Dallas, TX"
    ],
    "specialty": {
      "race": true,
      "gender": true,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": false
    }
  },
  {
    "name": "Recovery Resource Council (Dallas)",
    "phoneNumber": "8173326329",
    "URL": "https://www.recoverycouncil.org/",
    "email": null,
    "description": "Substance use prevention, intervention, and recovery support across DFW. Outpatient counseling and family programs. Good fit: You or someone in your family needs help with substance use and you want a non-judgmental place to start.",
    "operatingHours": "Call for hours",
    "license_credentials": "Therapy & Counseling",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": true,
    "virtual": false,
    "locations": [
      "DFW, TX"
    ],
    "specialty": {
      "race": false,
      "gender": false,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": true
    }
  },
  {
    "name": "Wellness Pointe (Dallas)",
    "phoneNumber": "9032342092",
    "URL": "https://www.wellnesspointe.org/",
    "email": null,
    "description": "Integrated behavioral health and addiction services across North Texas. Sliding scale and Medicaid accepted. Good fit: You're navigating both mental health and substance use and want one place that handles both.",
    "operatingHours": "Call for hours",
    "license_credentials": "Therapy & Counseling",
    "availability": "yes",
    "insuranceAccepted": true,
    "lowCost": true,
    "virtual": false,
    "locations": [
      "North Texas, TX"
    ],
    "specialty": {
      "race": false,
      "gender": false,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": false
    }
  },
  {
    "name": "AA — Dallas Intergroup",
    "phoneNumber": "2148876699",
    "URL": "https://aadallas.org/",
    "email": null,
    "description": "Local AA meetings across Dallas, including BIPOC-affirming and Spanish-language groups. Free peer support. Good fit: You want a free peer community committed to sobriety.",
    "operatingHours": "Call for hours",
    "license_credentials": "Community Resource",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": true,
    "virtual": false,
    "locations": [
      "Dallas, TX"
    ],
    "specialty": {
      "race": true,
      "gender": true,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": false
    }
  },
  {
    "name": "SMART Recovery",
    "phoneNumber": null,
    "URL": "https://www.smartrecovery.org/",
    "email": null,
    "description": "Self-Management And Recovery Training — secular, science-based recovery support meetings (in-person + online). Good fit: You want recovery support that's evidence-based and not faith-required.",
    "operatingHours": "Call for hours",
    "license_credentials": "Therapy & Counseling",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": true,
    "virtual": true,
    "locations": [
      "Online"
    ],
    "specialty": {
      "race": false,
      "gender": false,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": false
    }
  },
  {
    "name": "Phoenix House Texas",
    "phoneNumber": "9723862772",
    "URL": "https://www.phoenixhouse.org/",
    "email": null,
    "description": "Residential and outpatient substance use treatment for adults and youth across Texas. Insurance-accepting. Good fit: You're ready for structured treatment and need a program that meets you where you are.",
    "operatingHours": "Call for hours",
    "license_credentials": "Therapy & Counseling",
    "availability": "yes",
    "insuranceAccepted": true,
    "lowCost": true,
    "virtual": false,
    "locations": [
      "Texas, TX"
    ],
    "specialty": {
      "race": false,
      "gender": false,
      "lgbtq": false,
      "youth": true,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": true
    }
  },
  {
    "name": "Alma",
    "phoneNumber": null,
    "URL": "https://helloalma.com/",
    "email": null,
    "description": "Insurance-friendly therapist directory with strong filters for BIPOC, LGBTQ+, and culturally responsive providers. Good fit: You want therapy covered by insurance without endless searching.",
    "operatingHours": "Call for hours",
    "license_credentials": "Therapy & Counseling",
    "availability": "yes",
    "insuranceAccepted": true,
    "lowCost": false,
    "virtual": true,
    "locations": [
      "Online"
    ],
    "specialty": {
      "race": true,
      "gender": false,
      "lgbtq": true,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": false
    }
  },
  {
    "name": "Headway",
    "phoneNumber": null,
    "URL": "https://headway.co/",
    "email": null,
    "description": "Find therapists who take your insurance — and book in minutes. Includes BIPOC and LGBTQ+ filters. Good fit: You want fast, simple booking with a therapist who takes your insurance.",
    "operatingHours": "Call for hours",
    "license_credentials": "Therapy & Counseling",
    "availability": "yes",
    "insuranceAccepted": true,
    "lowCost": false,
    "virtual": false,
    "locations": [
      "Dallas, TX"
    ],
    "specialty": {
      "race": true,
      "gender": false,
      "lgbtq": true,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": false
    }
  },
  {
    "name": "Cerebral",
    "phoneNumber": null,
    "URL": "https://cerebral.com/",
    "email": null,
    "description": "Online therapy and psychiatric medication management. Affordable monthly subscription model. Good fit: You want therapy and meds managed virtually in one place.",
    "operatingHours": "Call for hours",
    "license_credentials": "Therapy & Counseling",
    "availability": "yes",
    "insuranceAccepted": true,
    "lowCost": false,
    "virtual": true,
    "locations": [
      "Online"
    ],
    "specialty": {
      "race": false,
      "gender": false,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": false
    }
  },
  {
    "name": "Talkspace",
    "phoneNumber": null,
    "URL": "https://www.talkspace.com/",
    "email": null,
    "description": "Text-based and video therapy with licensed providers. Insurance accepted by many large carriers. Good fit: You'd rather text your therapist between sessions than wait for the next appointment.",
    "operatingHours": "Call for hours",
    "license_credentials": "Therapy & Counseling",
    "availability": "yes",
    "insuranceAccepted": true,
    "lowCost": false,
    "virtual": true,
    "locations": [
      "Online"
    ],
    "specialty": {
      "race": false,
      "gender": false,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": false
    }
  },
  {
    "name": "BetterHelp",
    "phoneNumber": null,
    "URL": "https://www.betterhelp.com/",
    "email": null,
    "description": "Largest online therapy platform — match with a licensed therapist within 24-48 hours. Good fit: You want to start therapy this week without insurance hassles.",
    "operatingHours": "Call for hours",
    "license_credentials": "Therapy & Counseling",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": true,
    "virtual": true,
    "locations": [
      "Online"
    ],
    "specialty": {
      "race": false,
      "gender": false,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": false
    }
  },
  {
    "name": "Two Chairs",
    "phoneNumber": null,
    "URL": "https://www.twochairs.com/",
    "email": null,
    "description": "Premium matching with culturally responsive therapists. Strong intake assessment ensures fit. Good fit: You're tired of starting over with new therapists and want the match to stick.",
    "operatingHours": "Call for hours",
    "license_credentials": "Therapy & Counseling",
    "availability": "yes",
    "insuranceAccepted": true,
    "lowCost": false,
    "virtual": false,
    "locations": [
      "Dallas, TX"
    ],
    "specialty": {
      "race": true,
      "gender": false,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": false
    }
  },
  {
    "name": "Big Thought (Dallas)",
    "phoneNumber": "2145202787",
    "URL": "https://bigthought.org/",
    "email": null,
    "description": "Out-of-school programs in arts, social-emotional learning, and workforce readiness for Dallas youth. Good fit: You want enrichment that develops your child's whole self.",
    "operatingHours": "Call for hours",
    "license_credentials": "Community Resource",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": true,
    "virtual": false,
    "locations": [
      "Dallas, TX"
    ],
    "specialty": {
      "race": false,
      "gender": false,
      "lgbtq": false,
      "youth": true,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": true
    }
  },
  {
    "name": "City Square (Dallas)",
    "phoneNumber": "2148238710",
    "URL": "https://citysquare.org/",
    "email": null,
    "description": "Wraparound services in housing, hunger, healthcare, and youth empowerment in South Dallas. Good fit: Your family needs help on multiple fronts and you want one organization that gets it.",
    "operatingHours": "Call for hours",
    "license_credentials": "Community Resource",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": true,
    "virtual": false,
    "locations": [
      "South Dallas, TX"
    ],
    "specialty": {
      "race": false,
      "gender": false,
      "lgbtq": false,
      "youth": true,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": true
    }
  },
  {
    "name": "After-School All-Stars North Texas",
    "phoneNumber": null,
    "URL": "https://asasdallas.org/",
    "email": null,
    "description": "Free after-school programs for under-resourced Dallas youth. Academic support, mentorship, and SEL. Good fit: You want your middle schooler in a safe, enriching after-school environment.",
    "operatingHours": "Call for hours",
    "license_credentials": "Community Resource",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": true,
    "virtual": false,
    "locations": [
      "Dallas, TX"
    ],
    "specialty": {
      "race": false,
      "gender": false,
      "lgbtq": false,
      "youth": true,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": false
    }
  },
  {
    "name": "Boys & Girls Clubs of Greater Dallas",
    "phoneNumber": "2148212950",
    "URL": "https://bgcdallas.org/",
    "email": null,
    "description": "Safe, affordable after-school programming with mentoring, academics, and emotional wellness across Dallas. Good fit: You want a trusted village for your child after school.",
    "operatingHours": "Call for hours",
    "license_credentials": "Community Resource",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": true,
    "virtual": false,
    "locations": [
      "Dallas, TX"
    ],
    "specialty": {
      "race": false,
      "gender": false,
      "lgbtq": false,
      "youth": true,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": true
    }
  },
  {
    "name": "Big Brothers Big Sisters Lone Star",
    "phoneNumber": "2148716060",
    "URL": "https://www.bbbstx.org/",
    "email": null,
    "description": "One-to-one mentoring matches for Dallas youth — including same-race and culturally aligned matches when possible. Good fit: You want your child to have a consistent adult in their corner.",
    "operatingHours": "Call for hours",
    "license_credentials": "Community Resource",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": true,
    "virtual": false,
    "locations": [
      "Dallas, TX"
    ],
    "specialty": {
      "race": true,
      "gender": false,
      "lgbtq": false,
      "youth": true,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": false
    }
  },
  {
    "name": "JOY (Just Older Youth) Dallas",
    "phoneNumber": null,
    "URL": "https://amindfulresourceinc.org/",
    "email": null,
    "description": "Mental wellness peer support for transition-aged youth (16-24) of color in Dallas. Good fit: You're 'too old for kid stuff and too young to figure it out alone.'",
    "operatingHours": "Call for hours",
    "license_credentials": "Community Resource",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": true,
    "virtual": false,
    "locations": [
      "Dallas, TX"
    ],
    "specialty": {
      "race": false,
      "gender": false,
      "lgbtq": false,
      "youth": true,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": false
    }
  },
  {
    "name": "On The Road Lending (Dallas)",
    "phoneNumber": "2144217300",
    "URL": "https://www.ontheroadlending.org/",
    "email": null,
    "description": "Reduces transportation as a barrier to wellness, work, and care for low-income Dallas families. Good fit: You can't get to therapy or work because you don't have a reliable car.",
    "operatingHours": "Call for hours",
    "license_credentials": "Community Resource",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": false,
    "virtual": false,
    "locations": [
      "Dallas, TX"
    ],
    "specialty": {
      "race": false,
      "gender": false,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": true
    }
  },
  {
    "name": "Communities In Schools of Dallas Region",
    "phoneNumber": "2148270955",
    "URL": "https://www.cisdallasregion.org/",
    "email": null,
    "description": "School-based mental health and wraparound support for Dallas ISD students. Counselors embedded in schools. Good fit: Your child needs support at school and home and you want one team coordinating it.",
    "operatingHours": "Call for hours",
    "license_credentials": "Community Resource",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": true,
    "virtual": false,
    "locations": [
      "Dallas, TX"
    ],
    "specialty": {
      "race": false,
      "gender": false,
      "lgbtq": false,
      "youth": true,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": true
    }
  },
  {
    "name": "Dallas ISD Counseling Services",
    "phoneNumber": "9729253170",
    "URL": "https://www.dallasisd.org/",
    "email": null,
    "description": "School counselors and Mental Health Services Department supporting Dallas ISD students with crisis and ongoing care. Good fit: Your child attends Dallas ISD and you want to access in-school mental health support.",
    "operatingHours": "Call for hours",
    "license_credentials": "Community Resource",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": true,
    "virtual": false,
    "locations": [
      "Dallas, TX"
    ],
    "specialty": {
      "race": false,
      "gender": false,
      "lgbtq": false,
      "youth": true,
      "adult": true,
      "anxiety": false,
      "trauma": true,
      "couplesCounseling": true
    }
  },
  {
    "name": "Resource Center Dallas",
    "phoneNumber": "2145404458",
    "URL": "https://www.myresourcecenter.org/",
    "email": null,
    "description": "LGBTQ+ community center offering counseling, youth programs, HIV services, and BIPOC-affirming wellness in Dallas. Good fit: You want a place where being LGBTQ+ and a person of color is centered, not tolerated.",
    "operatingHours": "Call for hours",
    "license_credentials": "Therapy & Counseling",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": true,
    "virtual": false,
    "locations": [
      "Dallas, TX"
    ],
    "specialty": {
      "race": true,
      "gender": false,
      "lgbtq": true,
      "youth": true,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": false
    }
  },
  {
    "name": "BTAC (Black Trans Advocacy Coalition)",
    "phoneNumber": "8553918024",
    "URL": "https://blacktrans.org/",
    "email": null,
    "description": "Headquartered in Dallas — advocacy, peer support, and emergency assistance for Black trans communities nationwide. Good fit: You're Black and trans and need support from people who share both experiences.",
    "operatingHours": "Call for hours",
    "license_credentials": "Crisis Support",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": true,
    "virtual": false,
    "locations": [
      "Dallas, TX"
    ],
    "specialty": {
      "race": true,
      "gender": false,
      "lgbtq": true,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": true,
      "couplesCounseling": false
    }
  },
  {
    "name": "House of Rebirth",
    "phoneNumber": null,
    "URL": "https://www.houseofrebirth.org/",
    "email": null,
    "description": "Black-led perinatal and reproductive wellness collective with mental wellness programming for queer and trans Black families. Good fit: You want family-building support that affirms every part of you.",
    "operatingHours": "Call for hours",
    "license_credentials": "Community Resource",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": true,
    "virtual": false,
    "locations": [
      "Dallas, TX"
    ],
    "specialty": {
      "race": true,
      "gender": false,
      "lgbtq": true,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": true
    }
  },
  {
    "name": "Asians for Mental Health",
    "phoneNumber": null,
    "URL": "https://www.asiansformentalhealth.com/",
    "email": null,
    "description": "Directory of Asian-American mental health providers and resources to combat stigma in API communities. Good fit: You want a therapist who understands the API experience without you explaining it.",
    "operatingHours": "Call for hours",
    "license_credentials": "Therapy & Counseling",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": false,
    "virtual": true,
    "locations": [
      "Online"
    ],
    "specialty": {
      "race": true,
      "gender": false,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": false
    }
  },
  {
    "name": "South Asian Therapists",
    "phoneNumber": null,
    "URL": "https://www.southasiantherapists.org/",
    "email": null,
    "description": "Global directory of South Asian mental health professionals — for clients who want shared cultural context. Good fit: You want a therapist who knows what 'log kya kahenge' really means.",
    "operatingHours": "Call for hours",
    "license_credentials": "Therapy & Counseling",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": false,
    "virtual": true,
    "locations": [
      "Online"
    ],
    "specialty": {
      "race": true,
      "gender": false,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": false
    }
  },
  {
    "name": "BraveHeart for Veterans",
    "phoneNumber": null,
    "URL": "https://braveheartforveterans.org/",
    "email": null,
    "description": "Peer-led mental wellness for veterans of color — addresses race, service, and reintegration trauma. Good fit: You served and you want peers who understand both the uniform and the skin you're in.",
    "operatingHours": "Call for hours",
    "license_credentials": "Therapy & Counseling",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": true,
    "virtual": false,
    "locations": [
      "Dallas, TX"
    ],
    "specialty": {
      "race": true,
      "gender": true,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": true,
      "couplesCounseling": false
    }
  },
  {
    "name": "Cohen Veterans Network — Dallas",
    "phoneNumber": "2142175152",
    "URL": "https://www.cohenveteransnetwork.org/",
    "email": null,
    "description": "Free, high-quality mental health care for post-9/11 veterans and their families. Dallas clinic at Endeavors. Good fit: You're a veteran or military family member who needs care that gets military life.",
    "operatingHours": "Call for hours",
    "license_credentials": "Therapy & Counseling",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": true,
    "virtual": false,
    "locations": [
      "Dallas, TX"
    ],
    "specialty": {
      "race": false,
      "gender": false,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": true
    }
  },
  {
    "name": "Let's Talk Foundation",
    "phoneNumber": null,
    "URL": "https://www.letstalkfoundation.org/",
    "email": null,
    "description": "Provides therapy scholarships for BIPOC clients facing financial barriers. Good fit: Cost has been the only thing standing between you and therapy.",
    "operatingHours": "Call for hours",
    "license_credentials": "Therapy & Counseling",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": true,
    "virtual": false,
    "locations": [
      "Dallas, TX"
    ],
    "specialty": {
      "race": true,
      "gender": false,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": false
    }
  },
  {
    "name": "BEAM Therapy Fund",
    "phoneNumber": null,
    "URL": "https://beam.community/financial-fund/",
    "email": null,
    "description": "Direct financial assistance for Black mental health practitioners and Black community members seeking care. Good fit: You need help paying for therapy and don't want a complicated process.",
    "operatingHours": "Call for hours",
    "license_credentials": "Therapy & Counseling",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": true,
    "virtual": false,
    "locations": [
      "Dallas, TX"
    ],
    "specialty": {
      "race": true,
      "gender": true,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": false
    }
  },
  {
    "name": "Asian Mental Health Collective Lotus Fund",
    "phoneNumber": null,
    "URL": "https://www.asianmhc.org/",
    "email": null,
    "description": "Free therapy sessions for Asian and Pacific Islander Americans through partnered providers. Good fit: You want to try therapy in your cultural context without the cost barrier.",
    "operatingHours": "Call for hours",
    "license_credentials": "Therapy & Counseling",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": true,
    "virtual": true,
    "locations": [
      "Online"
    ],
    "specialty": {
      "race": true,
      "gender": false,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": false
    }
  },
  {
    "name": "Liberate Meditation App",
    "phoneNumber": null,
    "URL": "https://liberatemeditation.com/",
    "email": null,
    "description": "Meditation app by and for the Black community. Talks, meditations, and practices grounded in Black wellness traditions. Good fit: You want to meditate without bypassing race and identity.",
    "operatingHours": "Call for hours",
    "license_credentials": "Community Resource",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": true,
    "virtual": true,
    "locations": [
      "Online"
    ],
    "specialty": {
      "race": true,
      "gender": false,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": false
    }
  },
  {
    "name": "Shine App",
    "phoneNumber": null,
    "URL": "https://www.theshineapp.com/",
    "email": null,
    "description": "Daily mental wellness app co-created by women of color. Affirmations, meditations, and self-care articles. Good fit: You want a daily check-in app that speaks your language and represents you.",
    "operatingHours": "Call for hours",
    "license_credentials": "Community Resource",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": true,
    "virtual": true,
    "locations": [
      "Online"
    ],
    "specialty": {
      "race": true,
      "gender": true,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": false
    }
  },
  {
    "name": "Real (Mental Wellness)",
    "phoneNumber": null,
    "URL": "https://www.join-real.com/",
    "email": null,
    "description": "Identity-affirming mental wellness through 'Pathways' — guided programs for identity, relationships, work, and more. Good fit: You want guided mental wellness programs designed for who you are.",
    "operatingHours": "Call for hours",
    "license_credentials": "Therapy & Counseling",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": false,
    "virtual": false,
    "locations": [
      "Dallas, TX"
    ],
    "specialty": {
      "race": true,
      "gender": false,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": false
    }
  },
  {
    "name": "Black Girl In Om",
    "phoneNumber": null,
    "URL": "https://www.blackgirlinom.com/",
    "email": null,
    "description": "Wellness platform centered on Black women and women of color — yoga, meditation, and self-care content. Good fit: You want a wellness space made for you, not adapted for you.",
    "operatingHours": "Call for hours",
    "license_credentials": "Community Resource",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": true,
    "virtual": false,
    "locations": [
      "Dallas, TX"
    ],
    "specialty": {
      "race": true,
      "gender": true,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": false
    }
  },
  {
    "name": "Trap Yoga Bae",
    "phoneNumber": null,
    "URL": "https://www.trapyogabae.com/",
    "email": null,
    "description": "Yoga and mindfulness rooted in hip-hop culture. Online classes and community for the culture. Good fit: You want yoga that feels like home — soundtrack included.",
    "operatingHours": "Call for hours",
    "license_credentials": "Community Resource",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": true,
    "virtual": true,
    "locations": [
      "Online"
    ],
    "specialty": {
      "race": true,
      "gender": false,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": false
    }
  },
  {
    "name": "OMNoire",
    "phoneNumber": null,
    "URL": "https://omnoire.com/",
    "email": null,
    "description": "Wellness travel and digital community for women of color. Retreats focused on rest, healing, and sisterhood. Good fit: Rest is your revolution and you want to do it in community.",
    "operatingHours": "Call for hours",
    "license_credentials": "Community Resource",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": true,
    "virtual": false,
    "locations": [
      "Dallas, TX"
    ],
    "specialty": {
      "race": false,
      "gender": true,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": false
    }
  },
  {
    "name": "United Way of Metropolitan Dallas — 211",
    "phoneNumber": null,
    "URL": "https://www.unitedwaydallas.org/211/",
    "email": null,
    "description": "Dial 211 for free, 24/7 connection to local social services — housing, food, mental health, utility help. Good fit: You don't know where to start and need a person to point you to local help.",
    "operatingHours": "24/7",
    "license_credentials": "Crisis Support",
    "availability": "yes",
    "insuranceAccepted": true,
    "lowCost": true,
    "virtual": false,
    "locations": [
      "Dallas, TX"
    ],
    "specialty": {
      "race": false,
      "gender": false,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": true,
      "couplesCounseling": true
    }
  },
  {
    "name": "Dallas County Health & Human Services",
    "phoneNumber": "2148192000",
    "URL": "https://www.dallascounty.org/departments/dchhs/",
    "email": null,
    "description": "Behavioral health, public health, and family support services for Dallas County residents. Good fit: You need public health support and want a county-backed entry point.",
    "operatingHours": "Call for hours",
    "license_credentials": "Community Resource",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": true,
    "virtual": false,
    "locations": [
      "Dallas, TX"
    ],
    "specialty": {
      "race": false,
      "gender": false,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": true
    }
  },
  {
    "name": "CitySquare Mental Health Counseling",
    "phoneNumber": "2148238710",
    "URL": "https://citysquare.org/",
    "email": null,
    "description": "Free trauma-informed counseling for South Dallas residents experiencing poverty and chronic stress. Good fit: You're navigating poverty and trauma and need free, dignified counseling.",
    "operatingHours": "Call for hours",
    "license_credentials": "Therapy & Counseling",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": true,
    "virtual": false,
    "locations": [
      "South Dallas, TX"
    ],
    "specialty": {
      "race": false,
      "gender": false,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": true,
      "trauma": true,
      "couplesCounseling": true
    }
  },
  {
    "name": "Brother Bill's Helping Hand (West Dallas)",
    "phoneNumber": "2146382196",
    "URL": "https://brotherbills.org/",
    "email": null,
    "description": "Wraparound services in West Dallas — food, health, education, and family wellness. Good fit: You're in West Dallas and want neighborhood-rooted family support.",
    "operatingHours": "Call for hours",
    "license_credentials": "Community Resource",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": true,
    "virtual": false,
    "locations": [
      "West Dallas, TX"
    ],
    "specialty": {
      "race": false,
      "gender": true,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": true
    }
  },
  {
    "name": "Vickery Meadow Youth Development Foundation",
    "phoneNumber": null,
    "URL": "https://www.vmydf.org/",
    "email": null,
    "description": "Mentoring and academic support for refugee and immigrant youth in Vickery Meadow, Dallas. Good fit: Your child is new to this country and needs a caring after-school community.",
    "operatingHours": "Call for hours",
    "license_credentials": "Community Resource",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": true,
    "virtual": false,
    "locations": [
      "Dallas, TX"
    ],
    "specialty": {
      "race": true,
      "gender": false,
      "lgbtq": false,
      "youth": true,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": true
    }
  },
  {
    "name": "Refugee Services of Texas — Dallas",
    "phoneNumber": "2148212330",
    "URL": "https://www.rstx.org/",
    "email": null,
    "description": "Resettlement, mental health, and case management for refugees in Dallas. Good fit: You're rebuilding life in Dallas and need someone in your corner.",
    "operatingHours": "Call for hours",
    "license_credentials": "Therapy & Counseling",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": true,
    "virtual": false,
    "locations": [
      "Dallas, TX"
    ],
    "specialty": {
      "race": true,
      "gender": false,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": true
    }
  },
  {
    "name": "DASH Network (Dallas Area Sexual Assault Help)",
    "phoneNumber": "2145900430",
    "URL": "https://www.dallasareasexualassault.org/",
    "email": null,
    "description": "Coordinated services for sexual assault survivors in Dallas — counseling, advocacy, forensic exams. Good fit: You're a survivor and you want one place that handles everything.",
    "operatingHours": "Call for hours",
    "license_credentials": "Crisis Support",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": true,
    "virtual": false,
    "locations": [
      "Dallas, TX"
    ],
    "specialty": {
      "race": false,
      "gender": false,
      "lgbtq": false,
      "youth": true,
      "adult": true,
      "anxiety": false,
      "trauma": true,
      "couplesCounseling": false
    }
  },
  {
    "name": "Dallas Hope Center",
    "phoneNumber": "2146713380",
    "URL": "https://dallashopecenter.org/",
    "email": null,
    "description": "Drop-in center and housing support for LGBTQ+ youth experiencing homelessness in Dallas. Good fit: You're young, LGBTQ+, and don't have a safe place tonight.",
    "operatingHours": "Call for hours",
    "license_credentials": "Crisis Support",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": true,
    "virtual": false,
    "locations": [
      "Dallas, TX"
    ],
    "specialty": {
      "race": false,
      "gender": false,
      "lgbtq": true,
      "youth": true,
      "adult": true,
      "anxiety": false,
      "trauma": true,
      "couplesCounseling": false
    }
  },
  {
    "name": "Promise House (Dallas)",
    "phoneNumber": "2149418578",
    "URL": "https://www.promisehouse.org/",
    "email": null,
    "description": "Emergency shelter, transitional living, and counseling for youth in crisis in Dallas. Good fit: You're a young person who needs a safe place tonight and a plan tomorrow.",
    "operatingHours": "Call for hours",
    "license_credentials": "Crisis Support",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": true,
    "virtual": false,
    "locations": [
      "Dallas, TX"
    ],
    "specialty": {
      "race": false,
      "gender": false,
      "lgbtq": false,
      "youth": true,
      "adult": true,
      "anxiety": false,
      "trauma": true,
      "couplesCounseling": false
    }
  },
  {
    "name": "Catholic Charities of Dallas — Counseling",
    "phoneNumber": "8662237500",
    "URL": "https://www.ccdallas.org/",
    "email": null,
    "description": "Bilingual mental health and family counseling for all faiths and backgrounds across Dallas. Good fit: You want affordable counseling that works with your schedule and language.",
    "operatingHours": "Call for hours",
    "license_credentials": "Therapy & Counseling",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": true,
    "virtual": false,
    "locations": [
      "Dallas, TX"
    ],
    "specialty": {
      "race": false,
      "gender": false,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": true
    }
  },
  {
    "name": "ICNA Relief — Dallas",
    "phoneNumber": "4697785495",
    "URL": "https://icnareliefusa.org/",
    "email": null,
    "description": "Muslim-led social services and family counseling in Dallas — open to all communities. Good fit: You want family support rooted in faith and cultural humility.",
    "operatingHours": "Call for hours",
    "license_credentials": "Community Resource",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": true,
    "virtual": false,
    "locations": [
      "Dallas, TX"
    ],
    "specialty": {
      "race": true,
      "gender": false,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": true
    }
  },
  {
    "name": "Holocaust & Human Rights Survivor Counseling (JFS Dallas)",
    "phoneNumber": "9724379950",
    "URL": "https://www.jfsdallas.org/",
    "email": null,
    "description": "Trauma-informed counseling for survivors of identity-based violence and their families. Good fit: You're carrying generational or identity-based trauma and want a specialist.",
    "operatingHours": "Call for hours",
    "license_credentials": "Therapy & Counseling",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": true,
    "virtual": false,
    "locations": [
      "Dallas, TX"
    ],
    "specialty": {
      "race": false,
      "gender": false,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": true,
      "couplesCounseling": true
    }
  },
  {
    "name": "Unlocking DOORS (Dallas)",
    "phoneNumber": "2142962275",
    "URL": "https://www.unlockingdoors.org/",
    "email": null,
    "description": "Re-entry network connecting formerly incarcerated Dallas residents to housing, employment, and mental wellness. Good fit: You're rebuilding after incarceration and need a coordinated team in your corner.",
    "operatingHours": "Call for hours",
    "license_credentials": "Community Resource",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": true,
    "virtual": false,
    "locations": [
      "Dallas, TX"
    ],
    "specialty": {
      "race": true,
      "gender": true,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": true
    }
  },
  {
    "name": "Texas Offenders Reentry Initiative (T.O.R.I.)",
    "phoneNumber": null,
    "URL": "https://tdjm.org/tori/",
    "email": null,
    "description": "Faith-based re-entry support across Texas — mentoring, employment, and family reunification. Good fit: You want re-entry support that addresses spirit, mind, and money.",
    "operatingHours": "Call for hours",
    "license_credentials": "Community Resource",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": true,
    "virtual": false,
    "locations": [
      "Texas, TX"
    ],
    "specialty": {
      "race": true,
      "gender": true,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": true
    }
  },
  {
    "name": "BlackHer Dallas Doulas",
    "phoneNumber": null,
    "URL": "https://amindfulresourceinc.org/",
    "email": null,
    "description": "Network of Black doulas in Dallas providing perinatal advocacy and emotional support. Good fit: You want a doula who looks like you and will advocate for you in the birthing room.",
    "operatingHours": "Call for hours",
    "license_credentials": "Community Resource",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": true,
    "virtual": false,
    "locations": [
      "Dallas, TX"
    ],
    "specialty": {
      "race": true,
      "gender": true,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": true
    }
  },
  {
    "name": "March of Dimes — Mom & Baby Mobile Health",
    "phoneNumber": null,
    "URL": "https://www.marchofdimes.org/",
    "email": null,
    "description": "Mobile prenatal care and maternal mental health services for underserved Dallas neighborhoods. Good fit: You need prenatal care brought to you, not a long bus ride away.",
    "operatingHours": "Call for hours",
    "license_credentials": "Community Resource",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": true,
    "virtual": false,
    "locations": [
      "Dallas, TX"
    ],
    "specialty": {
      "race": false,
      "gender": true,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": true
    }
  },
  {
    "name": "Healthy Start Dallas (Parkland)",
    "phoneNumber": "2145902229",
    "URL": "https://www.parklandhospital.com/",
    "email": null,
    "description": "Free maternal and infant health support — including mental health screening — for Black families in Dallas. Good fit: You want comprehensive maternal support designed with Black families in mind.",
    "operatingHours": "Call for hours",
    "license_credentials": "Community Resource",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": true,
    "virtual": false,
    "locations": [
      "Dallas, TX"
    ],
    "specialty": {
      "race": true,
      "gender": true,
      "lgbtq": false,
      "youth": true,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": true
    }
  },
  {
    "name": "Psychology Today — Dallas BIPOC Filter",
    "phoneNumber": null,
    "URL": "https://www.psychologytoday.com/us/therapists/dallas-tx",
    "email": null,
    "description": "Largest therapist directory — filter by ethnicity, faith, language, and insurance to find a Dallas therapist. Good fit: You want to compare many local therapists in one place.",
    "operatingHours": "Call for hours",
    "license_credentials": "Therapy & Counseling",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": false,
    "virtual": true,
    "locations": [
      "Dallas, TX"
    ],
    "specialty": {
      "race": true,
      "gender": false,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": false
    }
  },
  {
    "name": "Mental Health Match",
    "phoneNumber": null,
    "URL": "https://mentalhealthmatch.com/",
    "email": null,
    "description": "Personalized therapist matching based on your needs, identity, and preferences. Good fit: You don't want to scroll through 200 profiles to find the right fit.",
    "operatingHours": "Call for hours",
    "license_credentials": "Therapy & Counseling",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": true,
    "virtual": false,
    "locations": [
      "Dallas, TX"
    ],
    "specialty": {
      "race": false,
      "gender": false,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": false
    }
  },
  {
    "name": "Zencare",
    "phoneNumber": null,
    "URL": "https://zencare.co/",
    "email": null,
    "description": "Therapist directory with intro videos, detailed profiles, and free phone consultations. Good fit: You want to see and hear a therapist before booking.",
    "operatingHours": "Call for hours",
    "license_credentials": "Therapy & Counseling",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": false,
    "virtual": true,
    "locations": [
      "Online"
    ],
    "specialty": {
      "race": false,
      "gender": false,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": false
    }
  },
  {
    "name": "Clinicians of Color",
    "phoneNumber": null,
    "URL": "https://cliniciansofcolor.com/",
    "email": null,
    "description": "Directory and community for clinicians of color and the clients they serve. Good fit: Representation in the therapy room matters to you.",
    "operatingHours": "Call for hours",
    "license_credentials": "Therapy & Counseling",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": false,
    "virtual": true,
    "locations": [
      "Online"
    ],
    "specialty": {
      "race": true,
      "gender": false,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": false
    }
  },
  {
    "name": "Innopsych",
    "phoneNumber": null,
    "URL": "https://www.innopsych.com/",
    "email": null,
    "description": "Therapist of color directory and BIPOC mental wellness retreats. Good fit: You want both a therapist and a community of healing peers.",
    "operatingHours": "Call for hours",
    "license_credentials": "Therapy & Counseling",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": false,
    "virtual": true,
    "locations": [
      "Online"
    ],
    "specialty": {
      "race": true,
      "gender": false,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": false
    }
  },
  {
    "name": "Mental Health America — Workplace Wellness",
    "phoneNumber": null,
    "URL": "https://mhanational.org/",
    "email": null,
    "description": "Free toolkits and screenings for workplace mental health — including resources for BIPOC employees. Good fit: Work is part of your stress and you want resources that name that.",
    "operatingHours": "Call for hours",
    "license_credentials": "Therapy & Counseling",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": true,
    "virtual": false,
    "locations": [
      "Dallas, TX"
    ],
    "specialty": {
      "race": true,
      "gender": false,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": true,
      "trauma": false,
      "couplesCounseling": false
    }
  },
  {
    "name": "Hue (Black mental health at work)",
    "phoneNumber": null,
    "URL": "https://www.hue.work/",
    "email": null,
    "description": "Workplace mental health platform centering the experiences of Black employees. Good fit: Your job is taking a toll and you need support that gets workplace racism.",
    "operatingHours": "Call for hours",
    "license_credentials": "Therapy & Counseling",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": false,
    "virtual": false,
    "locations": [
      "Dallas, TX"
    ],
    "specialty": {
      "race": true,
      "gender": false,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": true,
      "trauma": false,
      "couplesCounseling": false
    }
  },
  {
    "name": "Latinx Therapy",
    "phoneNumber": null,
    "URL": "https://latinxtherapy.com/",
    "email": null,
    "description": "Bilingual therapist directory serving the Latinx community.",
    "operatingHours": "24/7 (Online Directory)",
    "license_credentials": "Online Directory",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": false,
    "virtual": true,
    "locations": [
      "Online"
    ],
    "specialty": {
      "race": true,
      "gender": false,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": false
    }
  },
  {
    "name": "African American Therapists Directory",
    "phoneNumber": null,
    "URL": "https://africanamericantherapists.com/",
    "email": null,
    "description": "Comprehensive directory of African American mental health professionals.",
    "operatingHours": "24/7 (Online Directory)",
    "license_credentials": "Online Directory",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": false,
    "virtual": true,
    "locations": [
      "Online"
    ],
    "specialty": {
      "race": true,
      "gender": false,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": false
    }
  },
  {
    "name": "Psychology Today (Black Therapists in Dallas)",
    "phoneNumber": null,
    "URL": "https://www.psychologytoday.com/us/therapists/tx/dallas?category=african-american",
    "email": null,
    "description": "365+ verified Black therapists in Dallas. Filter by specialty, insurance, and more.",
    "operatingHours": "24/7 (Online Directory)",
    "license_credentials": "Online Directory",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": false,
    "virtual": true,
    "locations": [
      "Online"
    ],
    "specialty": {
      "race": true,
      "gender": false,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": false
    }
  },
  {
    "name": "Grow Therapy (Black Therapists)",
    "phoneNumber": null,
    "URL": "https://growtherapy.com/therapists/texas/dallas/black-african-american",
    "email": null,
    "description": "368 verified Black therapists in Dallas with real-time availability.",
    "operatingHours": "24/7 (Online Directory)",
    "license_credentials": "Online Directory",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": false,
    "virtual": true,
    "locations": [
      "Online"
    ],
    "specialty": {
      "race": true,
      "gender": false,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": false,
      "trauma": false,
      "couplesCounseling": false
    }
  },
  {
    "name": "Charles Gee (Cardinal Collective, PLLC)",
    "phoneNumber": "4692371291",
    "URL": "https://cardinalcollective.org/",
    "email": null,
    "description": "Dual-licensed therapist offering trauma-informed, identity-affirming care for men and queer clients navigating anxiety, life transitions, and family dynamics and relationships.",
    "operatingHours": "Call for hours",
    "license_credentials": "LPC, LPCC, NCC, Founder, Therapist",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": true,
    "virtual": true,
    "locations": [
      "Online"
    ],
    "specialty": {
      "race": true,
      "gender": true,
      "lgbtq": true,
      "youth": false,
      "adult": true,
      "anxiety": true,
      "trauma": true,
      "couplesCounseling": true
    }
  },
  {
    "name": "Keith Clark (Revivify Massage Therapy)",
    "phoneNumber": "2143152959",
    "URL": "https://revivify.booksy.com",
    "email": null,
    "description": "My name is Keith Clark, founder of Revivify Massage Therapy in Dallas, TX and Keith Clark Collection, an aromatherapy wellness brand specializing in  skincare, bodycare and home fragrances. At Revivify, my massage therapy focuses on therapeutic massage, pain relief/management, and emotional restoration — especially for clients navigating stress, burnout, and the physical manifestations of long‑term tension. Through Keith Clark Collection, I extend that healing into daily life with aromatherapy products designed to support nervous‑system regulation.",
    "operatingHours": "Call for hours",
    "license_credentials": "LMT 111749, Licensed Massage Therapist",
    "availability": "yes",
    "insuranceAccepted": false,
    "lowCost": false,
    "virtual": false,
    "locations": [
      "Dallas Metroplex"
    ],
    "specialty": {
      "race": false,
      "gender": false,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": true,
      "trauma": false,
      "couplesCounseling": false
    }
  },
  {
    "name": "Portia L. Hopkins (Portia On Purpose,LLC)",
    "phoneNumber": "4693403151",
    "URL": "https://www.portiaonpurpose.com",
    "email": null,
    "description": "I am the therapist I wish I had, relatable, real, skilled, nonjudgemental and tuned in. I have 25 years of experience as a social worker and 8 years as a psychotherapist. My goal is to collaborate with clients doing there best to navigate this human experience.",
    "operatingHours": "Call for hours",
    "license_credentials": "LCSW-S, Owner, Lead Therapist",
    "availability": "limited avail",
    "insuranceAccepted": false,
    "lowCost": false,
    "virtual": true,
    "locations": [
      "Online all of Texas"
    ],
    "specialty": {
      "race": false,
      "gender": false,
      "lgbtq": false,
      "youth": false,
      "adult": true,
      "anxiety": true,
      "trauma": true,
      "couplesCounseling": false
    }
  }
]
