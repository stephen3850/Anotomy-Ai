-- =====================================================================
-- ANATOMY LAB AI — PRODUCTION SEED DATA & FOUNDATIONAL CONTENT
-- Version: 1.0.0
-- Compatible with Hostinger phpMyAdmin & MySQL 8.0+ / MariaDB 10.3+
-- Uses INSERT IGNORE / ON DUPLICATE KEY UPDATE for safe re-execution
-- =====================================================================

SET FOREIGN_KEY_CHECKS = 0;

-- ---------------------------------------------------------------------
-- 1. USER ROLES
-- ---------------------------------------------------------------------
INSERT INTO roles (id, name, description) VALUES
(1, 'Student', 'Standard student account with flashcard study and 3D exploration access'),
(2, 'Educator', 'Faculty member account with deck assignment and printable PDF export access'),
(3, 'Content Reviewer', 'Medical reviewer account authorized to audit and approve AI content'),
(4, 'Administrator', 'System administrator with full platform control and gateway configuration')
ON DUPLICATE KEY UPDATE description=VALUES(description);

-- ---------------------------------------------------------------------
-- 2. 11 MAJOR HUMAN BODY SYSTEMS
-- ---------------------------------------------------------------------
INSERT INTO anatomy_systems (id, name, latin_name, description, icon) VALUES
(1, 'Skeletal', 'Systema skeletale', 'Osteology, bone structures, articulations, and axial/appendicular skeleton.', '🦴'),
(2, 'Muscular', 'Systema musculare', 'Myology, muscle origin, insertion, action, and innervation pathways.', '💪'),
(3, 'Nervous', 'Systema nervosum', 'Neuroanatomy, brainstem, cranial nerves, spinal cord, and sensory receptors.', '🧠'),
(4, 'Cardiovascular', 'Systema cardiovasculare', 'Heart conduction, SA node, coronary circulation, and systemic arteries.', '❤️'),
(5, 'Respiratory', 'Systema respiratorium', 'Tracheobronchial tree, alveolar gas exchange, and lung lobar anatomy.', '🫁'),
(6, 'Digestive', 'Systema alimentarium', 'Gastrointestinal tract, hepatic lobules, pancreas, and mesenteric supply.', '🧬'),
(7, 'Endocrine', 'Systema endocrinum', 'Pituitary gland, thyroid, adrenal cortex, and endocrine regulatory axes.', '⚕️'),
(8, 'Urinary', 'Systema urinarium', 'Renal nephron, glomerular filtration, ureters, and bladder anatomy.', '🧪'),
(9, 'Reproductive', 'Systema genitalium', 'Male and female pelvic anatomy, reproductive organs, and embryology.', '🔬'),
(10, 'Integumentary', 'Systema cutaneum', 'Dermal layers, epidermis, mechanoreceptors, and cutaneous innervation.', '🛡️'),
(11, 'Lymphatic & Immune', 'Systema lymphoideum', 'Lymph nodes, thoracic duct, spleen, and lymphatic drainage pathways.', '🩸')
ON DUPLICATE KEY UPDATE description=VALUES(description);

-- ---------------------------------------------------------------------
-- 3. ANATOMICAL REGIONS
-- ---------------------------------------------------------------------
INSERT INTO anatomy_regions (id, name, description) VALUES
(1, 'Head', 'Cranial cavity, facial muscles, skull exit foramina, and orbits'),
(2, 'Neck', 'Anterior and posterior triangles, carotid sheath, and larynx'),
(3, 'Thorax', 'Mediastinum, heart, pericardium, lungs, and pleural cavities'),
(4, 'Abdomen', 'Peritoneal cavity, stomach, liver, pancreas, and mesentery'),
(5, 'Pelvis', 'Pelvic cavity, perineum, urogenital triangle, and iliac vessels'),
(6, 'Back', 'Vertebral column, spinal cord, meninges, and deep intrinsic dorsal muscles'),
(7, 'Upper limb', 'Shoulder girdle, axilla, brachial plexus, arm, forearm, and hand'),
(8, 'Lower limb', 'Gluteal region, femoral triangle, hip, thigh, leg, and foot'),
(9, 'Whole body', 'Systemic regulatory and circulatory structures')
ON DUPLICATE KEY UPDATE description=VALUES(description);

-- ---------------------------------------------------------------------
-- 4. 12 FLASHCARD DESIGN TEMPLATES
-- ---------------------------------------------------------------------
INSERT INTO flashcard_templates (id, name, category, background_color, border_color, text_color, accent_color, badge_bg, badge_text, font_family, layout_ratio) VALUES
('dark-anatomy', 'Dark Anatomy', 'General', '#0B1120', '#14B8A6', '#FFFFFF', '#14B8A6', 'rgba(20, 184, 166, 0.15)', '#2DD4BF', 'Inter', '3:4'),
('medical-textbook', 'Medical Textbook', 'Textbook', '#0F172A', '#3B82F6', '#F8FAFC', '#3B82F6', 'rgba(59, 130, 246, 0.15)', '#60A5FA', 'Inter', '3:4'),
('minimalist-white', 'Minimalist White', 'Minimalist', '#F8FAFC', '#CBD5E1', '#0F172A', '#0D9488', '#CCFBF1', '#0F766E', 'Manrope', '3:4'),
('clinical-anatomy', 'Clinical Anatomy', 'Clinical', '#064E3B', '#10B981', '#ECFDF5', '#34D399', 'rgba(16, 185, 129, 0.2)', '#6EE7B7', 'Inter', '3:4'),
('muscle-identification', 'Muscle Identification', 'Muscular', '#451A03', '#F97316', '#FFF7ED', '#FB923C', 'rgba(249, 115, 22, 0.2)', '#FDBA74', 'Inter', '3:4'),
('bone-identification', 'Bone Identification', 'Skeletal', '#1C1917', '#F59E0B', '#FAFAF9', '#FBBF24', 'rgba(245, 158, 11, 0.2)', '#FDE68A', 'Inter', '3:4'),
('nerve-identification', 'Nerve Identification', 'Nervous', '#2E1065', '#8B5CF6', '#F5F3FF', '#A78BFA', 'rgba(139, 92, 246, 0.2)', '#DDD6FE', 'Inter', '3:4'),
('organ-identification', 'Organ Identification', 'Visceral', '#4C0519', '#F43F5E', '#FFF1F2', '#FB7185', 'rgba(244, 63, 94, 0.2)', '#FECDD3', 'Inter', '3:4'),
('cross-section', 'Anatomical Cross-section', 'Cross-section', '#111827', '#06B6D4', '#F9FAFB', '#22D3EE', 'rgba(6, 182, 212, 0.2)', '#67E8F9', 'Inter', '3:4'),
('physiology', 'Physiology', 'Physiology', '#022C22', '#14B8A6', '#F0FDFA', '#2DD4BF', 'rgba(20, 184, 166, 0.2)', '#99F6E4', 'Inter', '3:4'),
('social-media-quiz', 'Social Media Quiz', 'Social', '#1E1B4B', '#EC4899', '#EEF2FF', '#F472B6', 'rgba(236, 72, 153, 0.2)', '#FBCFE8', 'Inter', '9:16'),
('premium-revision', 'Premium Medical Revision', 'Exam Prep', '#0F172A', '#EAB308', '#FFFFFF', '#FACC15', 'rgba(234, 179, 8, 0.2)', '#FEF08A', 'Inter', '3:4')
ON DUPLICATE KEY UPDATE name=VALUES(name);

-- ---------------------------------------------------------------------
-- 5. BLOG CATEGORIES
-- ---------------------------------------------------------------------
INSERT INTO blog_categories (id, name, slug) VALUES
(1, 'Human Anatomy', 'human-anatomy'),
(2, 'Physiology', 'physiology'),
(3, 'Muscular System', 'muscular-system'),
(4, 'Skeletal System', 'skeletal-system'),
(5, 'Nervous System', 'nervous-system'),
(6, 'Cardiovascular System', 'cardiovascular-system'),
(7, 'Clinical Anatomy', 'clinical-anatomy'),
(8, 'Medical Education', 'medical-education'),
(9, 'Study Tips', 'study-tips'),
(10, 'Anatomy Technology', 'anatomy-technology')
ON DUPLICATE KEY UPDATE name=VALUES(name);

-- ---------------------------------------------------------------------
-- 6. PUBLISHED SEED BLOG POSTS
-- ---------------------------------------------------------------------
INSERT INTO blog_posts (id, slug, title, excerpt, content, category, author, author_role, read_time, image_url, status) VALUES
('post-1', 'understanding-the-brachial-plexus', 'Understanding the Brachial Plexus: Roots, Trunks, Divisions, and Terminal Branches', 'A high-yield anatomical breakdown of the brachial plexus network (C5-T1), clinical palsies, and memory mnemonics for medical students.', 'The brachial plexus is a complex somatic nerve network originating from the anterior rami of spinal nerves C5 through T1. It provides sensory and motor innervation to the upper extremity.\n\n### Anatomical Subdivisions\n1. Roots: C5, C6, C7, C8, T1.\n2. Trunks: Superior (C5-C6), Middle (C7), Inferior (C8-T1).\n3. Divisions: Anterior and Posterior divisions.\n4. Cords: Lateral, Posterior, Medial.\n5. Terminal Branches: Musculocutaneous, Axillary, Radial, Median, Ulnar.\n\n### Clinical Palsies\n- Erb Palsy (C5-C6): Waiters Tip position.\n- Klumpke Palsy (C8-T1): Claw Hand deformity.', 'Nervous System', 'Anatomy Lab AI Editorial Team', 'Medical Content Specialist', '6 min read', 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?auto=format&fit=crop&q=80&w=800', 'Published'),

('post-2', 'sinoatrial-node-and-cardiac-conduction', 'The Sinoatrial Node: Electrophysiology of the Primary Cardiac Pacemaker', 'Explore how spontaneous Funny current (I_f) channels in the SA node initiate rhythmic heart contractions and how ischemia affects nodal function.', 'The Sinoatrial (SA) node is the primary physiological pacemaker of the human heart. Located in the posterolateral wall of the right atrium near the superior vena cava orifice.\n\n### Electrophysiological Properties\nSA nodal cells exhibit phase 4 spontaneous diastolic depolarization driven by Funny Current (I_f) channels.', 'Cardiovascular System', 'Anatomy Lab AI Editorial Team', 'Cardiovascular Physiologist', '5 min read', 'https://images.unsplash.com/photo-1559757175-5700dde675bc?auto=format&fit=crop&q=80&w=800', 'Published'),

('post-3', 'rotator-cuff-anatomy-and-impingement', 'Rotator Cuff Functional Anatomy: The SITS Muscle Group', 'Detailed anatomical analysis of Supraspinatus, Infraspinatus, Teres Minor, and Subscapularis attachment sites, actions, and impingement syndrome.', 'The rotator cuff surrounds the glenohumeral joint providing dynamic stability.\n\n### The SITS Muscles\n1. Supraspinatus: Abduction (0-15°).\n2. Infraspinatus: External rotation.\n3. Teres Minor: External rotation.\n4. Subscapularis: Internal rotation.', 'Muscular System', 'Anatomy Lab AI Editorial Team', 'Orthopedic Anatomy Specialist', '7 min read', 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=800', 'Published')
ON DUPLICATE KEY UPDATE title=VALUES(title);

-- ---------------------------------------------------------------------
-- 7. CATEGORIZED FAQS
-- ---------------------------------------------------------------------
INSERT INTO faqs (id, question, answer, category, display_order) VALUES
(1, 'How does the AI Anatomy Flashcard Generator work?', 'Enter any human anatomy or physiology topic (such as Brachial plexus or Coronary arteries). Our AI engine references OpenStax Anatomy and Gray\'s Anatomy to generate structured flashcards with origins, insertions, innervations, clinical relevance, and mnemonics.', 'AI Flashcards', 1),
(2, 'Are anatomical facts, muscle attachments, and innervations medically accurate?', 'Yes. The system uses strict prompt validation referencing accredited medical textbooks. All generated cards display an AI review badge and can be edited in our Flashcard Studio before export.', 'Accuracy', 2),
(3, 'How does the FSRS Spaced Repetition study mode work?', 'FSRS (Free Spaced Repetition Scheduler) calculates future review dates based on your personal recall performance (Again, Hard, Good, Easy ratings) to optimize memory retention.', 'Study Mode', 3),
(4, 'Can I export flashcard decks to Anki, Quizlet, or printable PDFs?', 'Yes! You can export entire flashcard collections as Anki-compatible CSV files (.csv), Quizlet TSVs (.tsv), high-resolution PNG images, and printable multi-card A4 PDF sheets.', 'Exports', 4)
ON DUPLICATE KEY UPDATE question=VALUES(question);

-- ---------------------------------------------------------------------
-- 8. DEFAULT WEBSITE SETTINGS
-- ---------------------------------------------------------------------
INSERT INTO website_settings (setting_key, setting_value) VALUES
('site_name', 'Anatomy Lab AI'),
('support_email', 'support@anatomylab.ai'),
('medical_review_policy', 'All AI-generated educational content undergoes prompt validation referencing OpenStax Anatomy and Gray\'s Anatomy standards.'),
('enable_ai_gateway', 'true'),
('default_card_limit', '10')
ON DUPLICATE KEY UPDATE setting_value=VALUES(setting_value);

SET FOREIGN_KEY_CHECKS = 1;
