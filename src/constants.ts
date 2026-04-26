import { Service, Doctor, Testimonial, FAQ } from './types';

export const SERVICES: Service[] = [
  {
    id: 'general',
    title: 'General Consultation',
    description: 'Personalized primary care focused on preventative health, expert diagnosis, and long-term wellness planning for patients of all ages.',
    icon: 'Stethoscope',
    features: ['Routine Wellness Exams', 'Chronic Disease Management', 'Acute Illness Treatment'],
    color: 'blue-600',
    bgColor: 'bg-blue-100',
    textColor: 'text-blue-600',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCCQWUtku_ACkXslGeUCDFEfFA2pMDjcVM4VuzIaqro4SbQDca3RbZUSEwO3oYDEsUMBILhvPBiHG_l2w6ztWuNDDEkrJ8iVFrqCUBRkyI60Ur_znpdkr52o4F8eAN04f4pmjJVS1e5dqHTtdw32SsWuah06lmHoSUjrSD9b1gdG-i26g3yUpsvnFanOxaTldHuabzMy5B71qDu3q653-g_dRxa1czwB0UcFzS3_Pf0wt17Iux2-IEEsQ_FzUuqAQCYQ9PbRK_kzVC8'
  },
  {
    id: 'pharmacy',
    title: 'Pharmacy',
    description: 'Full-service on-site pharmacy providing authentic medications, professional counseling, and automated refill reminders.',
    icon: 'Pill',
    color: 'green-600',
    bgColor: 'bg-green-100',
    textColor: 'text-green-600',
    footerText: 'Open 24/7 for Registered Patients'
  },
  {
    id: 'laboratory',
    title: 'Laboratory Services',
    description: 'State-of-the-art diagnostic testing with rapid results and digital integration for seamless patient monitoring.',
    icon: 'FlaskConical',
    color: 'purple-600',
    bgColor: 'bg-purple-100',
    textColor: 'text-purple-600'
  },
  {
    id: 'emergency',
    title: 'Emergency Care',
    description: 'Immediate medical attention for critical conditions with a dedicated triage team available around the clock.',
    icon: 'Flame',
    color: 'red-600',
    bgColor: 'bg-red-50',
    textColor: 'text-red-700',
  },
  {
    id: 'checkups',
    title: 'Health Checkups',
    description: 'Comprehensive screening packages tailored to gender, age, and lifestyle to detect potential risks early.',
    icon: 'ShieldCheck',
    color: 'amber-600',
    bgColor: 'bg-amber-100',
    textColor: 'text-amber-600'
  }
];

export const DOCTORS: Doctor[] = [
  {
    id: '1',
    name: 'Dr. James Sterling',
    specialty: 'Senior Cardiologist',
    specialtyShort: 'Cardiology',
    rating: 4.9,
    experience: 15,
    location: 'Medix Main',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCrgLZR30sauSXI3SGZr3ITu--maS-Qf4Y33tigEydIKTc_9-08qfhrhGcCVBfFH1_94LK8ZghzcCPAsjfTVoOzw7ffI8EgSupWOOx88PT0QnoPwEXns_sGtVJyRmcECgPNkDJ3K_dLSka5AxT9biIJQdIyYseEnAN0t-1BZXh718VHgFx0DuhHERCD6hZvOruGMJJr0d9x_Iwgey6k_H7BNbhvxaAsBTWUDngyUFSXOl1PhT5Ta2_BjbQ4ivB5g-8_zmVuN5ZftC0r',
    availableToday: true
  },
  {
    id: '2',
    name: 'Dr. Elena Rodriguez',
    specialty: 'Pediatric Specialist',
    specialtyShort: 'Pediatrics',
    rating: 4.8,
    experience: 12,
    location: 'West Wing',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDnfYgqmNfxlg2CVfcczFchdNHQlZ3PsrpBvgh7j9VlRrJzqGgNkLmEcSzf_nhSkwUGjvH4GBx5mBuVDg_c7bnY3z3YKbw7jT4OA1ixh1FO1YXnn_Ws3CBPMwZ0TQKEZ4_dlQGIIdReyavKzHJMLNDNkZaB5gcQhRVkxC83RS0i7nZgqCTJ-uJp54toAf1fYEHFEyOCCaraGlrJYPGtCuxyI1g7XuWs6o0mK7cOMRHx8iW_LtENKZcKrn7qmAPR2C3vt9uYRXXap6V2'
  },
  {
    id: '3',
    name: 'Dr. Michael Chen',
    specialty: 'Neurosurgeon',
    specialtyShort: 'Neurology',
    rating: 5.0,
    experience: 18,
    location: 'Surgical Ctr',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAtNXGK3PMnCPha1k2V9j800LE0UackCsOwsF9-iWzUmHS32GWw8noap8y5-r4Gj0NQjXTN_xGijwFg2ZIhHPG29x6bSFPM8PMcdf5ZOx_IeyMzln77z_kK5ENvbq-xH4dxtdAm5Ck8Kf0AXI82CVfiim-J8zB1nnYAktk6uzvb4A9gunYZYfUOmwLPoBzIuEMRV1qY262TcyFqS6FaiD4AmvczeAZMxOBzmfHabxvDsYygh1mcjGNtn5Ylt7UG61x8fCvdulmCnUyy'
  },
  {
    id: '4',
    name: 'Dr. Sarah Jenkins',
    specialty: 'Dermatologist',
    specialtyShort: 'Dermatology',
    rating: 4.7,
    experience: 9,
    location: 'Skin Care Div',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDVzrXG_BXW8Q6UJ77Ijby0Z8wTN7WghqlLtLNPhB26uTl-KsrX4WIUu-MCmAszBspjss-JnS3Qtmbe9GgnjGPZCiKBO3YRnrYj8RRk9h1RcRf44UK5en05IdThN4H8jkIkpGEeDvoMLr9GIuvnku4mdP8sqDFdCwdXKKyBDlzCC3XyydYMIzcFGezanbXLHzzBU-okq1f2IvDRnhNvU7uQBRqE256ZfZO9wjhip17WAlSMPFwnHnVRdGNoz-EIJ6rUDwXMhCqNc-xu',
    onCall: true
  },
  {
    id: '5',
    name: 'Dr. Robert Vance',
    specialty: 'Internal Medicine',
    specialtyShort: 'Internal Medicine',
    rating: 4.9,
    experience: 20,
    location: 'Medix Main',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBAsDJgjqRnVOpCmIp7jfd-XNRfsj7XfjoLDJyZBOLz4enHr3krD5USGsXr6Fd_sIuExyGrHY4Q36GBl4JrdZAocEAXcovbUdMWijE2OkYTWFUSiPoSkgxiW2OUSD9rf19TdQ3_XNxX_arJ83dSJghHYP6exmxM93h59ZjfbUms9Ac-KuDYW__fQRR0M05lOCQtZ2ROOAW4g_SnOnKKoxmMHpkxQpLzVfSKxM_1ixwa1ywLRTco2M2ktcOvbHlxxmTXOXuGiRn4vixA'
  },
  {
    id: '6',
    name: 'Dr. Amara Okoro',
    specialty: 'Psychiatrist',
    specialtyShort: 'Psychiatry',
    rating: 4.6,
    experience: 11,
    location: 'Mental Health Wing',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCh-ULni98EDy6TM0QMDrm1d69YOXntGVQRw6lnG_GAah6o3zb-4CuX1Twev0Awe0xS2dWUnhP2rnK8exxO19NmM381Hp27td59m-Ezw9I0uzB2LWSvN5aidU5UW8Yq5FtSYPK5uGVLhlq8m4QX0eNbesc0mzLdIY3yeOG84yJfVhnS1xONngAOCsl9_Ww8ZFxNyNt0XZ6mA1WeMX6VqtmeRPeh79Gh5BRvns3Jrq7ZO9hV0D8rVvZBtRa5d6TvXZx4qyjOsjrpz9KX'
  },
  {
    id: '7',
    name: 'Dr. Kevin Patel',
    specialty: 'Gastroenterologist',
    specialtyShort: 'Gastroenterology',
    rating: 4.8,
    experience: 7,
    location: 'West Wing',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAcnV-atV1IoSbXWjek5SPuOrmxGyOivN9FGEufji3baLdtOfPUdi4_HqKgfin03elgd4oKYSkLmgGGkGhqlec9am-XEi664YGGiMOH_zxm0qqB2YYeSwP-b6C0PLrUo9m5IDIa0vufbSu13qRl7ScKInafU2PcOXlq2a6Y_frMCpmSq-nrZJXLpgK4mbV3lRS1-z4s5WKmjfAwBi0ZcxOKenzFtW5VZO1HHCxBEpyWGM44BhGHT1RIFIYNcnK-5lYCfkOfblfDxN-R'
  },
  {
    id: '8',
    name: 'Dr. Lisa Thompson',
    specialty: 'Ophthalmologist',
    specialtyShort: 'Ophthalmology',
    rating: 4.9,
    experience: 14,
    location: 'Vision Center',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCJoA_WuSXsg3N9a8jF2D5XfUw-MZ9ayYwPGybPiBvmGlLqs-gq29Nc4cVm85SbkwupI5q9KEyPuU1Jbh6qCiMq140LOJxpmWiTVP5rQ2aTwyKfac6Msun1BsA9X2bZEgFXvgnfQhMtj5-Zqyda1pX5Ekb3l3zfhRJVgpzoKRp9loeDq3RSW_0J0AGgujqYn2B8xHf2GHvfNffcur8dZ2FWdPTkY_nZgdOoeNRDNgezsMVcqxQMGyVL5xH6QJm8cZi3nlwI_jgFegoa'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    text: "The level of care I received at MedixPro was exceptional. The doctors actually listen and explain everything clearly. Highly recommended.",
    author: 'Sarah Johnson',
    role: 'Cardiology Patient',
    rating: 5,
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB-koEyDfHPXwXVNNWflU772-zzL3Up5Ps3rDK2b0ygA3sWvwaOhJ61ls-e4BlPY04IPEZipmv5m2BsPkz9wTe8M1nhU3W4ncZyUWIzhXl1GtgbEZlqJ05wz8i7fe0xyFsb04fw4_igDjWPbS2H2fPHu3m92Y6khQkiUM8Dd3_biRzduXrTEHYgflZCFwW_2OVOBCigWeu1hx2ZqdFLsJzEsgMFkQyU2bhgct-FptpsDpaU08sYraQJ58J_CCxf0Une2bvpw_LZKb3q'
  },
  {
    id: '2',
    text: "Scheduling an appointment was seamless. The facility is modern and very clean. I felt safe and well-cared for from the moment I walked in.",
    author: 'Michael Chen',
    role: 'General Wellness',
    rating: 5,
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDM1R2CLjWID6otP4PlOarUHIYXZrjnbD4lret1zE2799Br1GDUNEbFtDUzd3Kvtybw40dccEVHJSwsvcpmLb9uvYQWzP_m4ZT65YqAZVWep8q2cCx9Qhl8nZ_ECEbUVsczOGbfY95PCf3C45b5z2At5euuNZWCTuguVsl9E-SxKo2kfZ8kO8yUWKlEj7gcldKrMWU3Bgo_9jwWevXhNB7YX4yn_zi5h7DQwS3gQhYyjDXo8jjsl39q-jndsWlsO5xWVSm8z_vzgBsK'
  },
  {
    id: '3',
    text: "Best pediatric care in the city. They were so patient with my toddler. It's clear they truly care about their patients.",
    author: 'David Rivera',
    role: 'Family Care',
    rating: 5,
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAf6RK7fZH2AHAo6hb3l5sRQZREcxiq3qaEQKRyLlaufpxci05Vw5D9lz6SZLdR_ajLBwMmNnDb2dXgNK5U4uUtq2kCrluPeQR7qzWV4ZEuOJzcCYxCzp7Q_XhRJwO648QRhiC7--FvD3zuJuc-70Lt8FhgTKejaWCs95ENSeKcQqFv6tZaohKLUGcZM0a4rkMtR3ZHFOGrUI1ljUDF-0PJomYW66PYcqxT_BEnfM7X7ZR2qHUwxOhf4oUO_gkIcb2mGHCNYiqEC8Ug'
  }
];

export const FAQS: FAQ[] = [
  {
    id: '1',
    question: 'How do I book an appointment online?',
    answer: 'You can book by clicking the "Book Appointment" button in the header. Simply select your specialty, doctor, and preferred time slot.'
  },
  {
    id: '2',
    question: 'What insurance plans do you accept?',
    answer: 'We accept most major insurance providers including Blue Cross, Aetna, Cigna, and UnitedHealthcare. Please contact our billing office for specific plan verification.'
  },
  {
    id: '3',
    question: 'Are virtual consultations available?',
    answer: 'Yes, we offer secure video consultations for many types of appointments, including follow-ups, results reviews, and initial screenings.'
  },
  {
    id: '4',
    question: 'How can I access my medical records?',
    answer: 'You can access your results and history through our secure Patient Portal. Registration is available at any of our clinic locations.'
  }
];
