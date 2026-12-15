import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { BookOpen, Clock, Award, Star, Sparkles, Check } from 'lucide-react';
import { SEO } from '../components/common/SEO';

export const CoursesPage: React.FC = () => {
  const navigate = useNavigate();

  const courses = [
    {
      id: 'course-1',
      title: 'Gross Anatomy Mastery: Musculoskeletal & Upper Limb',
      description: 'Complete breakdown of shoulder girdle, brachial plexus, elbow, arm, wrist, and hand myology with 3D model walkthroughs.',
      level: 'Intermediate',
      duration: '8 Hours',
      instructor: 'Dr. Sarah Lin, MD',
      rating: 4.9,
      price: '$49',
      image: 'https://upload.wikimedia.org/wikipedia/commons/3/3a/Supraspinatus_muscle_posterior.png',
    },
    {
      id: 'course-2',
      title: 'Neuroanatomy & Cranial Nerve Lesions',
      description: 'Master brainstem cross-sections, all 12 cranial nerves, skull exit foramina, and physical exam stroke localization.',
      level: 'Advanced',
      duration: '10 Hours',
      instructor: 'Dr. Elena Rostova',
      rating: 5.0,
      price: '$59',
      image: 'https://upload.wikimedia.org/wikipedia/commons/e/e0/Brain_human_normal_inferior_view_with_labels_en.svg',
    },
    {
      id: 'course-3',
      title: 'Cardiovascular Physiology & Coronary Circulation',
      description: 'Electrophysiology of SA/AV nodes, ECG interpretation, coronary arterial supply, and myocardial infarction pathology.',
      level: 'Intermediate',
      duration: '6 Hours',
      instructor: 'Prof. Marcus Vance',
      rating: 4.8,
      price: '$39',
      image: 'https://upload.wikimedia.org/wikipedia/commons/7/7b/Coronary_arteries.svg',
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      <SEO
        title="Anatomy Courses & Masterclasses"
        description="Comprehensive anatomy masterclasses and study packs taught by medical faculty, featuring 3D models and interactive flashcard integration."
      />

      {/* Header */}
      <div className="max-w-3xl mx-auto text-center space-y-3">
        <div className="inline-flex items-center space-x-2 bg-softTeal border border-brandTeal/30 text-brandTeal px-3.5 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider">
          <Award className="w-3.5 h-3.5" />
          <span>Medical Masterclasses</span>
        </div>
        <h1 className="text-4xl font-extrabold text-textPrimary tracking-tight">Anatomy & Physiology Courses</h1>
        <p className="text-sm text-textSecondary leading-relaxed">
          In-depth video lessons, 3D anatomical walkthroughs, and integrated AI flashcard study packs.
        </p>
      </div>

      {/* Course Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {courses.map((c) => (
          <div key={c.id} className="bg-white border border-borderLight rounded-3xl overflow-hidden hover:shadow-card-hover transition flex flex-col justify-between">
            <div>
              <div className="h-48 overflow-hidden relative bg-pageBg border-b border-borderLight">
                <img src={c.image} alt={c.title} className="w-full h-full object-cover" />
                <span className="absolute top-3 right-3 bg-white/90 text-brandTeal text-[10px] font-extrabold px-2.5 py-1 rounded-md border border-borderLight">
                  {c.level}
                </span>
              </div>

              <div className="p-6 space-y-3">
                <div className="flex items-center justify-between text-xs text-textSecondary">
                  <span className="flex items-center space-x-1"><Clock className="w-3.5 h-3.5" /><span>{c.duration}</span></span>
                  <span className="flex items-center space-x-1 text-amber-500 font-bold"><Star className="w-3.5 h-3.5 fill-amber-500" /><span>{c.rating}</span></span>
                </div>

                <h3 className="text-base font-bold text-textPrimary leading-snug line-clamp-2">{c.title}</h3>
                <p className="text-xs text-textSecondary leading-relaxed line-clamp-3">{c.description}</p>
              </div>
            </div>

            <div className="p-6 pt-0 border-t border-borderLight/60 mt-4 flex items-center justify-between">
              <div>
                <span className="text-[10px] uppercase font-bold text-textSecondary block">Instructor: {c.instructor}</span>
                <span className="text-lg font-extrabold text-brandTeal">{c.price}</span>
              </div>
              <button
                onClick={() => navigate(`/generate?topic=${encodeURIComponent(c.title)}`)}
                className="bg-brandTeal hover:bg-brandTeal-600 text-white font-bold text-xs px-4 py-2.5 rounded-xl transition shadow-md"
              >
                Enroll Course
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
