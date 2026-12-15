export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  author: string;
  authorRole: string;
  publishedAt: string;
  readTime: string;
  imageUrl: string;
  tags: string[];
  references: string[];
  topicToGenerate: string;
  status: 'Draft' | 'Under Review' | 'Approved' | 'Published';
}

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
];

export const INITIAL_BLOG_POSTS: BlogPost[] = [
  {
    id: 'post-1',
    slug: 'understanding-the-brachial-plexus',
    title: 'Understanding the Brachial Plexus: Roots, Trunks, Divisions, and Terminal Branches',
    excerpt: 'A high-yield anatomical breakdown of the brachial plexus network (C5-T1), clinical palsies, and memory mnemonics for medical students.',
    content: `The brachial plexus is a complex somatic nerve network originating from the anterior (ventral) rami of spinal nerves C5 through T1. It provides sensory and motor innervation to the upper extremity.

### Anatomical Subdivisions
1. **Roots**: C5, C6, C7, C8, T1 anterior rami.
2. **Trunks**: Superior (C5-C6), Middle (C7), Inferior (C8-T1).
3. **Divisions**: Each trunk splits into Anterior (flexor) and Posterior (extensor) divisions.
4. **Cords**: Lateral, Posterior, and Medial cords named according to their relationship to the axillary artery.
5. **Terminal Branches**: Musculocutaneous, Axillary, Radial, Median, and Ulnar nerves.

### Clinical Relevance & Palsies
- **Erb-Duchenne Palsy**: Upper trunk lesion (C5-C6) resulting from traction on child's neck during delivery. Classic presentation is the "Waiter's Tip" posture (arm adducted, internally rotated, elbow extended).
- **Klumpke Palsy**: Lower trunk lesion (C8-T1) caused by sudden upward pull on upper limb. Results in "Claw Hand" deformity due to loss of intrinsic hand muscles.

### Memory Mnemonic Aid
Remember the progression: **R**emember **T**o **D**rink **C**old **B**eer (**R**oots, **T**runks, **D**ivisions, **C**ords, **B**ranches).`,
    category: 'Nervous System',
    author: 'Anatomy Lab AI Editorial Team',
    authorRole: 'Medical Content Specialist',
    publishedAt: 'January 12, 2025',
    readTime: '6 min read',
    imageUrl: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?auto=format&fit=crop&q=80&w=800',
    tags: ['Brachial Plexus', 'Neuroanatomy', 'Cranial Nerves', 'Medical Exam'],
    references: ['Gray\'s Anatomy for Students 4th Ed.', 'OpenStax Anatomy and Physiology 2e'],
    topicToGenerate: 'Brachial Plexus',
    status: 'Published',
  },
  {
    id: 'post-2',
    slug: 'sinoatrial-node-and-cardiac-conduction',
    title: 'The Sinoatrial Node: Electrophysiology of the Primary Cardiac Pacemaker',
    excerpt: 'Explore how spontaneous Funny current (I_f) channels in the SA node initiate rhythmic heart contractions and how ischemia affects nodal function.',
    content: `The Sinoatrial (SA) node is the primary physiological pacemaker of the human heart. Located in the posterolateral wall of the right atrium near the superior vena cava orifice, it spontaneously generates electrical action potentials.

### Electrophysiological Properties
Unlike ventricular myocytes, SA nodal cells exhibit **phase 4 spontaneous diastolic depolarization**. This automaticity is driven by:
- **Funny Current (I_f)**: Slow inward Na+ current activated during hyperpolarization.
- **T-type and L-type Ca2+ channels**: Responsible for reaching threshold and generating the upstroke (phase 0).

### Vascular Supply & Clinical Pathology
In approximately 60% of individuals, the SA node is supplied by the Sinoatrial nodal branch arising from the Right Coronary Artery (RCA). In the remaining 40%, it originates from the Circumflex branch of the Left Coronary Artery. Ischemia to these vessels leads to Sick Sinus Syndrome and bradyarrhythmias.`,
    category: 'Cardiovascular System',
    author: 'Anatomy Lab AI Editorial Team',
    authorRole: 'Cardiovascular Physiologist',
    publishedAt: 'January 10, 2025',
    readTime: '5 min read',
    imageUrl: 'https://images.unsplash.com/photo-1559757175-5700dde675bc?auto=format&fit=crop&q=80&w=800',
    tags: ['Heart', 'Cardiology', 'ECG', 'Physiology'],
    references: ['Boron & Boulpaep Medical Physiology 3rd Ed.'],
    topicToGenerate: 'Coronary Circulation & SA Node',
    status: 'Published',
  },
  {
    id: 'post-3',
    slug: 'rotator-cuff-anatomy-and-impingement',
    title: 'Rotator Cuff Functional Anatomy: The SITS Muscle Group',
    excerpt: 'Detailed anatomical analysis of Supraspinatus, Infraspinatus, Teres Minor, and Subscapularis attachment sites, actions, and impingement syndrome.',
    content: `The rotator cuff is a muscular and tendinous cuff that surrounds the glenohumeral joint, providing dynamic stability while allowing a wide range of motion.

### The SITS Muscles
1. **Supraspinatus**: Initiates shoulder abduction (0°-15°). Innervated by Suprascapular nerve (C5, C6).
2. **Infraspinatus**: Primary external rotator. Innervated by Suprascapular nerve.
3. **Teres Minor**: External rotation and adduction. Innervated by Axillary nerve (C5, C6).
4. **Subscapularis**: Internal rotation. Innervated by Upper and Lower Subscapular nerves (C5, C6).

### Subacromial Impingement Syndrome
The supraspinatus tendon passes beneath the coracoacromial arch. Repetitive overhead activity causes compression between the humeral head and acromion, leading to tendinopathy and tears.`,
    category: 'Muscular System',
    author: 'Anatomy Lab AI Editorial Team',
    authorRole: 'Orthopedic Anatomy Specialist',
    publishedAt: 'January 08, 2025',
    readTime: '7 min read',
    imageUrl: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=800',
    tags: ['Shoulder', 'Rotator Cuff', 'Muscles', 'Kinesiology'],
    references: ['Netter\'s Atlas of Human Anatomy 7th Ed.'],
    topicToGenerate: 'Rotator Cuff Muscles',
    status: 'Published',
  },
];
