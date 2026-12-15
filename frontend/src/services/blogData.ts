import { BlogPost } from '../types';

export type { BlogPost };

export const BLOG_CATEGORIES = [
  'All Articles',
  'Human Anatomy',
  'Physiology',
  'Muscular System',
  'Skeletal System',
  'Nervous System',
  'Cardiovascular System',
  'Clinical Anatomy',
  'Medical Education',
  'Study Tips',
  'Anatomy Technology',
];

export const INITIAL_BLOG_POSTS: BlogPost[] = [
  {
    id: 'post-1',
    slug: 'understanding-the-brachial-plexus',
    title: 'Understanding the Brachial Plexus: Roots, Trunks, Divisions, and Terminal Branches',
    excerpt: 'A high-yield anatomical breakdown of the brachial plexus network (C5-T1), clinical palsies, and memory mnemonics for medical students.',
    content: `The brachial plexus is a complex somatic nerve network originating from the anterior rami of spinal nerves C5 through T1. It provides sensory and motor innervation to the upper extremity.

### Anatomical Subdivisions
1. **Roots**: C5, C6, C7, C8, T1.
2. **Trunks**: Superior (C5-C6), Middle (C7), Inferior (C8-T1).
3. **Divisions**: Anterior and Posterior divisions behind the clavicle.
4. **Cords**: Lateral, Posterior, Medial.
5. **Terminal Branches**: Musculocutaneous, Axillary, Radial, Median, Ulnar.

### Clinical Correlations
- **Erb Palsy (C5-C6)**: Damage to superior trunk resulting in "Waiter's Tip" posture.
- **Klumpke Palsy (C8-T1)**: Lower trunk traction resulting in "Claw Hand" deformity.`,
    category: 'Nervous System',
    author: 'Anatomy Lab AI Editorial Team',
    authorRole: 'Medical Content Specialist',
    publishedAt: '2025-01-10',
    readTime: '6 min read',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/2/21/Vagus_nerve.svg',
    tags: ['Nervous System', 'Brachial Plexus', 'Upper Limb', 'Clinical Anatomy'],
    references: [
      { title: "Gray's Anatomy for Students, 4th Edition", authors: 'Drake, Vogl, Mitchell', year: 2020 },
      { title: 'OpenStax Anatomy and Physiology 2e', authors: 'Betts et al.', year: 2022 },
    ],
    status: 'Published',
  },
  {
    id: 'post-2',
    slug: 'sinoatrial-node-and-cardiac-conduction',
    title: 'The Sinoatrial Node: Electrophysiology of the Primary Cardiac Pacemaker',
    excerpt: 'Explore how spontaneous Funny current (I_f) channels in the SA node initiate rhythmic heart contractions and how ischemia affects nodal function.',
    content: `The Sinoatrial (SA) node is the primary physiological pacemaker of the human heart, located in the posterolateral wall of the right atrium near the superior vena cava orifice.

### Electrophysiological Properties
SA nodal cells exhibit phase 4 spontaneous diastolic depolarization driven by Funny Current (I_f) channels.

### Blood Supply & Innervation
Blood supply arises from the Sinoatrial Nodal Artery (originating from the RCA in ~60% of individuals and LCx in ~40%).`,
    category: 'Cardiovascular System',
    author: 'Anatomy Lab AI Editorial Team',
    authorRole: 'Cardiovascular Physiologist',
    publishedAt: '2025-01-12',
    readTime: '5 min read',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/7/7b/Coronary_arteries.svg',
    tags: ['Cardiovascular', 'SA Node', 'Electrophysiology', 'Heart'],
    references: [
      { title: 'Guyton and Hall Textbook of Medical Physiology, 14th Edition', authors: 'Hall & Hall', year: 2021 },
    ],
    status: 'Published',
  },
  {
    id: 'post-3',
    slug: 'rotator-cuff-anatomy-and-impingement',
    title: 'Rotator Cuff Functional Anatomy: The SITS Muscle Group',
    excerpt: 'Detailed anatomical analysis of Supraspinatus, Infraspinatus, Teres Minor, and Subscapularis attachment sites, actions, and impingement syndrome.',
    content: `The rotator cuff surrounds the glenohumeral joint, providing dynamic stabilization to the shoulder girdle.

### The SITS Muscle Group
1. **Supraspinatus**: Initiates shoulder abduction (0°-15°).
2. **Infraspinatus**: Primary external rotator.
3. **Teres Minor**: External rotation and adduction.
4. **Subscapularis**: Primary internal rotator.`,
    category: 'Muscular System',
    author: 'Anatomy Lab AI Editorial Team',
    authorRole: 'Orthopedic Anatomy Specialist',
    publishedAt: '2025-01-14',
    readTime: '7 min read',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/3/3a/Supraspinatus_muscle_posterior.png',
    tags: ['Muscular System', 'Rotator Cuff', 'Shoulder', 'Kinesiology'],
    references: [
      { title: 'Clinically Oriented Anatomy, 8th Edition', authors: 'Moore, Dalley, Agur', year: 2018 },
    ],
    status: 'Published',
  },
];

export const initialBlogPosts = INITIAL_BLOG_POSTS;
