import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Helmet } from "react-helmet-async";
import { trackFormSubmit } from '../utils/analytics';
import PremiumHero from '../components/heroes/PremiumHero';
import ImageCarousel from '../components/ImageCarousel';
import HiringJourney from '../components/HiringJourney';
import RecaptchaCheckbox, { type RecaptchaHandle } from '../components/RecaptchaCheckbox';
import SEOSchema from '../components/seo/SEOSchema';
import ResumeSubmissionModal from '../components/ResumeSubmissionModal';
import {
  MapPin,
  Clock,
  IndianRupee,
  Heart,
  Coffee,
  Laptop,
  Award,
  ArrowRight,
  X,
  Send,
  AlertCircle,
  CheckCircle,
  GraduationCap,
  HeartHandshake,
  Lightbulb,
  Rocket,
  TrendingUp,
  Users,
} from 'lucide-react';

/**
 * FAQ section shown above the bottom CTA. Single source of truth: the
 * visible cards and the FAQPage JSON-LD in <Helmet> are both built from
 * this array. Every answer mirrors facts already stated elsewhere on this
 * page (application form behaviour, benefits list, job-card fields) or a
 * published contact channel — do not add claims here that the page does
 * not make.
 */
const CAREERS_FAQS: { question: string; answer: string }[] = [
  {
    question: 'How do I apply for a role at SoSapient?',
    answer:
      'Pick any role in the Current Openings section and click Apply Now. The application form opens with the role pre-selected — fill in your details, attach your resume and submit. The same form is used for every listed position.',
  },
  {
    question: 'What resume formats can I upload?',
    answer:
      'The application form accepts PDF, Microsoft Word (.doc) and Word documents (.docx). Files of any other type are rejected before submission.',
  },
  {
    question: 'How do I see which roles are currently open?',
    answer:
      'The Current Openings section on this page lists every active role with its department, employment type and posting date. If nothing is open right now, the section says so — check back later for new listings.',
  },
  {
    question: 'What benefits does SoSapient offer?',
    answer:
      'Health, dental and vision insurance for you and your family; flexible working hours with remote-work options and time off; up-to-date equipment and development tools; and a professional development budget covering conferences and career growth.',
  },
  {
    question: 'Who can I contact about careers?',
    answer:
      'Email hrd@sosapient.in with your resume and the role you are interested in. Our HR team reviews every application.',
  },
];

const Careers: React.FC = () => {
  const navigate = useNavigate();
  const [selectedJob] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);
  // const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [notification, setNotification] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);
  const [applicationData, setApplicationData] = useState({
    name: '',
    email: '',
    phone: '',
    resume: null as File | null,
    coverLetter: '',
    position: '',
    experience: '',
    currentCompany: '',
    expectedSalary: '',
    noticePeriod: '',
    currentAddress: '',
    city: '',
    state: '',
    country: '',
    linkedinUrl: '',
    website: ''
  });
  const recaptchaRef = useRef<RecaptchaHandle>(null);
  const [recaptchaToken, setRecaptchaToken] = useState('');
  const [captchaError, setCaptchaError] = useState('');
  const recaptchaSiteKey = (import.meta.env.VITE_RECAPTCHA_SITE_KEY as string) || '';
  const [jobs, setJobs] = useState<any[]>([]);
  const [loadingJobs, setLoadingJobs] = useState<boolean>(false);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  // Plain-text excerpt for cards: strips rich HTML so tags never leak into listings.
  const stripTags = (html?: string) => {
    if (typeof html !== 'string') return '';
    return html
      .replace(/<[^>]*>/g, ' ')
      .replace(/&nbsp;|&#160;/gi, ' ')
      .replace(/&amp;/gi, '&')
      .replace(/&lt;/gi, '<')
      .replace(/&gt;/gi, '>')
      .replace(/\s+/g, ' ')
      .trim();
  };

  const formatRelative = (iso?: string) => {
    if (!iso) return '';
    const date = new Date(iso);
    const diff = Date.now() - date.getTime();
    const rtf = new Intl.RelativeTimeFormat(undefined, { numeric: 'auto' });
    const sec = Math.round(diff / 1000);
    const min = Math.round(sec / 60);
    const hr = Math.round(min / 60);
    const day = Math.round(hr / 24);
    const week = Math.round(day / 7);
    const month = Math.round(day / 30);
    const year = Math.round(day / 365);
    if (Math.abs(sec) < 60) return rtf.format(-sec, 'second');
    if (Math.abs(min) < 60) return rtf.format(-min, 'minute');
    if (Math.abs(hr) < 24) return rtf.format(-hr, 'hour');
    if (Math.abs(day) < 7) return rtf.format(-day, 'day');
    if (Math.abs(week) < 5) return rtf.format(-week, 'week');
    if (Math.abs(month) < 12) return rtf.format(-month, 'month');
    return rtf.format(-year, 'year');
  };

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        setLoadingJobs(true);
        const res = await fetch(`${import.meta.env.VITE_BASE_URL}/api/jobs?status=open`);
        const data = await res.json();
        if (data?.success) {
          setJobs(Array.isArray(data.data) ? data.data : []);
        } else {
          setJobs([]);
        }
      } catch {
        setJobs([]);
      } finally {
        setLoadingJobs(false);
      }
    };
    fetchJobs();
  }, []);

  const benefits = [
    {
      icon: Heart,
      title: 'Health & Wellness',
      description: 'Comprehensive health, dental, and vision insurance for you and your family.'
    },
    {
      icon: Coffee,
      title: 'Work-Life Balance',
      description: 'Flexible working hours, unlimited PTO, and remote work options.'
    },
    {
      icon: Laptop,
      title: 'Latest Technology',
      description: 'Top-of-the-line equipment and access to the latest development tools.'
    },
    {
      icon: Award,
      title: 'Growth Opportunities',
      description: 'Professional development budget, conference attendance, and career advancement.'
    }
  ];

  const workplaceImages = [
    {
      src: '/images/careers/c1.webp',
      alt: 'collaborative team environment'
    },
    {
      src: '/images/careers/c2.webp',
      alt: 'modern office space'
    },
    {
      src: '/images/careers/c3.webp',
      alt: 'people working together'
    },
    {
      src: '/images/careers/c4.webp',
      alt: 'creative workspace'
    },
    {
      src: '/images/careers/c5.webp',
      alt: 'team collaboration'
    },
    {
      src: '/images/careers/c6.webp',
      alt: 'open work environment'
    }
  ];

  const workplaceBenefits = [
    {
      icon: HeartHandshake,
      title: 'Work-Life Harmony',
      description: 'Balance your professional and personal goals with a people-first environment that values flexibility, well-being, and productivity.'
    },
    {
      icon: Lightbulb,
      title: 'Innovation at Every Step',
      description: 'Explore modern technologies, AI-powered solutions, and emerging tools while building applications that solve real business challenges.'
    },
    {
      icon: GraduationCap,
      title: 'Continuous Skill Development',
      description: 'Strengthen your expertise through hands-on projects, constructive feedback, team discussions, and opportunities to explore new skills.'
    },
    {
      icon: TrendingUp,
      title: 'Opportunities to Grow',
      description: 'Take ownership of meaningful responsibilities, showcase your strengths, and develop professionally as you progress in your career.'
    },
    {
      icon: Users,
      title: 'People-First Environment',
      description: 'Collaborate with passionate professionals who exchange ideas, support one another, and work together to achieve shared goals.'
    },
    {
      icon: Rocket,
      title: 'Create Work That Matters',
      description: 'Contribute to real-world digital products, work across diverse projects, and turn creative ideas into solutions with meaningful impact.'
    }
  ];

  const handleSubmitApplication = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setNotification(null);
    setCaptchaError('');

    // Clear previous field errors
    setFieldErrors({});

    // Per-field validation
    try {
      const errors: Record<string, string> = {};

    if (!applicationData.name.trim()) {
      errors.name = 'Full name is required';
    }
    if (!applicationData.email.trim()) {
      errors.email = 'Email address is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(applicationData.email.trim())) {
      errors.email = 'Please enter a valid email address';
    }
    if (!applicationData.experience.trim()) {
      errors.experience = 'Experience is required';
    }
    if (!applicationData.resume) {
      errors.resume = 'Resume is required';
    } else if (applicationData.resume instanceof File) {
      const allowed = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
      if (!allowed.includes(applicationData.resume.type)) {
        errors.resume = 'Resume must be PDF or Word document';
      } else if (applicationData.resume.size > 5 * 1024 * 1024) {
        errors.resume = 'Resume must be smaller than 5MB';
      }
    }
    if (!applicationData.currentAddress.trim()) {
      errors.currentAddress = 'Address is required';
    }
    if (!applicationData.city.trim()) {
      errors.city = 'City is required';
    }
    if (!applicationData.state.trim()) {
      errors.state = 'State is required';
    }
    if (!applicationData.country.trim()) {
      errors.country = 'Country is required';
    }
    if (!applicationData.linkedinUrl.trim()) {
      errors.linkedinUrl = 'LinkedIn URL is required';
    } else if (!/^https?:\/\//i.test(applicationData.linkedinUrl.trim())) {
      errors.linkedinUrl = 'LinkedIn URL must start with https://';
    }

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    const captchaToken = recaptchaRef.current?.getToken() || recaptchaToken;
    if (!captchaToken) {
      setCaptchaError('Please complete the reCAPTCHA challenge.');
      return;
    }

    const formData = new FormData();

    // Append all form fields
    Object.entries(applicationData).forEach(([key, value]) => {
      if (value !== null && value !== undefined) {
        if (key === 'resume' && value instanceof File) {
          formData.append('resume', value, value.name);
        } else {
          formData.append(key, value.toString());
        }
      }
    });
    formData.append('recaptchaToken', captchaToken);

    const response = await fetch(`${import.meta.env.VITE_BASE_URL}/api/career`, {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        if (data?.captchaExpired) {
          recaptchaRef.current?.reset();
          setRecaptchaToken('');
          setCaptchaError(data.message || 'Your CAPTCHA expired. Please complete it again.');
          return;
        }
        throw new Error(data.message || 'Failed to submit application');
      }

      setIsModalOpen(false);
      trackFormSubmit('career_application');
      navigate('/thank-you');

    } catch (error) {
      console.error('Application submission error:', error);
      // Tokens are single-use; reset so a retry gets a fresh challenge.
      recaptchaRef.current?.reset();
      setRecaptchaToken('');
      setNotification({
        type: 'error',
        message: error instanceof Error ? error.message : 'Failed to submit application'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
    <Helmet>
        <title>Careers at SoSapient | Join Our Team in Ujjain, India</title>
        <meta name="description" content="Join SoSapient — explore open roles in web development, AI and design with a growing software company headquartered in Ujjain, India." />

        <meta property="og:locale" content="en_US" />
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Careers at SoSapient" />
        <meta property="og:description" content="Join SoSapient — explore open roles in web development, AI and design with a growing software company headquartered in Ujjain, India." />
        <meta property="og:url" content="https://sosapient.in/careers" />
        <meta property="og:site_name" content="SoSapient" />
        <meta property="og:image" content="https://sosapient.in/og/og-cover-1200x630.png" />
        <meta property="og:image:alt" content="SoSapient — Careers" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Careers at SoSapient" />
        <meta name="twitter:description" content="Join SoSapient — explore open roles in web development, AI and design with a growing software company headquartered in Ujjain, India." />
        <meta name="twitter:image" content="https://sosapient.in/og/og-cover-1200x630.png" />
        <meta name="twitter:image:alt" content="SoSapient — Careers" />

        <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />

        <link rel="canonical" href="https://sosapient.in/careers" />

        <script type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: CAREERS_FAQS.map((f) => ({
              '@type': 'Question',
              name: f.question,
              acceptedAnswer: { '@type': 'Answer', text: f.answer },
            })),
          })}
        </script>
      </Helmet>
      <SEOSchema
        pageType="careers"
        pageUrl="https://sosapient.in/careers"
        pageTitle="Careers at SoSapient | Join Our Team in Ujjain, India"
        pageDescription="Join SoSapient — explore open roles in web development, AI and design with a growing software company headquartered in Ujjain, India."
        breadcrumbItems={[
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://sosapient.in/' },
          { '@type': 'ListItem', position: 2, name: 'Careers', item: 'https://sosapient.in/careers' }
        ]}
      />
    <div className="bg-white dark:bg-gray-900">
      <PremiumHero
        badgeIcon="Users"
        badgeLabel="Careers at SoSapient"
        gradient="from-primary-500 to-secondary-500"
        headline={
          <>
            Join Our{' '}
            <span className="bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent">
              Team
            </span>
          </>
        }
        description="Be part of a dynamic team that's shaping the future of technology. We're looking for passionate individuals who want to make a difference."
        primaryCta={{ label: 'Explore Open Positions', href: '#open-positions' }}
        secondaryCta={{ label: 'Why Work With Us', href: '#why-us' }}
        trust={['Modern Stacks & AI Tools', 'Mentorship & Growth', 'Meaningful Products']}
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Careers' }]}
        hero={{
          headline: 'Join Our Team',
          description: '',
          trust: [],
          visual: {
            variant: 'jobs',
            panelTitle: 'Teams Hiring · Live',
            stats: [
              { label: 'Engineering', value: 'View roles', sub: 'React · Node · AI' },
              { label: 'Design', value: 'View roles', sub: 'UI/UX · Brand' },
              { label: 'Growth', value: 'View roles', sub: 'Marketing · Content' },
            ],
            floats: [
              { title: 'New Role Posted', subtitle: 'AI Engineer · Ujjain', icon: 'Briefcase' },
              { title: 'Applications Open', subtitle: 'we reply to every one', icon: 'Send' },
            ],
          },
        }}
      />

      {/* Why Work With Us */}
      <section id="why-us" className="py-20 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Why Work With Us?
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              We believe in creating an environment where our team members can thrive, 
              grow, and make meaningful contributions to innovative projects.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="inline-flex p-4 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-2xl mb-6">
                  <benefit.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                  {benefit.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  {benefit.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Job Openings */}
      <section id="open-positions" className="py-20 bg-gray-50 dark:bg-gray-800 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Current Openings
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Explore our current job opportunities and find the perfect role to advance your career.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {loadingJobs && (
              <div className="col-span-full text-center text-gray-500 dark:text-gray-400">Loading jobs...</div>
            )}
            {!loadingJobs && jobs.length === 0 && (
              <div className="col-span-full text-center text-gray-500 dark:text-gray-400">No open positions right now. Please check back later.</div>
            )}
            {!loadingJobs && jobs.map((job, index) => (
              <motion.div
                key={job._id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white dark:bg-gray-900 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 dark:border-gray-700"
              >
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                      {job.title}
                    </h3>
                    <p className="text-primary-600 dark:text-primary-400 font-medium">
                      {job.department}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                      Posted {formatRelative(job.createdAt)}
                    </p>
                  </div>
                  <span className="px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 text-sm font-medium rounded-full">
                    {job.type}
                  </span>
                </div>

                <p className="text-gray-600 dark:text-gray-300 mb-4 line-clamp-3">
                  {stripTags(job.description)}
                </p>

                <div className="grid grid-cols-2 gap-4 mb-6 text-sm text-gray-500 dark:text-gray-400">
                  <div className="flex items-center space-x-2">
                    <MapPin className="w-4 h-4" />
                    <span>{job.location}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Clock className="w-4 h-4" />
                    <span>{job.experience}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <IndianRupee className="w-4 h-4" />
                    <span>{job.salary}</span>
                  </div>
                </div>

                  <a
                  href={`/careers/${job.slug || job._id}`}
                  className="block w-full"
                >
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full py-3 bg-gradient-to-r from-primary-500 to-secondary-500 text-white rounded-lg font-semibold hover:shadow-lg transition-all duration-200 flex items-center justify-center space-x-2"
                  >
                    <span>Apply Now</span>
                    <ArrowRight className="w-4 h-4" />
                  </motion.div>
                </a>
              </motion.div>
            ))}
          </div>
        </div>
        </section>

        {/* More Than Just a Workplace */}
        <section id="more-than-workplace" className="py-16 lg:py-20 bg-gray-50 dark:bg-gray-800 scroll-mt-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* items-stretch: both columns share the same height on desktop */}
            <div className="grid items-stretch gap-8 lg:grid-cols-2 lg:gap-14">
              {/* Left: carousel (image + dots) fills the whole column height */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="min-w-0 lg:h-full"
              >
                <ImageCarousel
                  images={workplaceImages}
                  ariaLabel="SoSapient workplace"
                  fillHeight
                  fit="contain"
                />
              </motion.div>

              {/* Right: heading, intro, benefits */}
              <div className="flex min-w-0 flex-col gap-6 lg:gap-7">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  viewport={{ once: true }}
                >
                  <span className="mb-3 block h-1 w-12 rounded-full bg-brand-600" aria-hidden="true" />
                  <h2 className="mb-3 text-2xl font-bold leading-tight tracking-tight text-gray-900 dark:text-white sm:text-3xl xl:text-4xl">
                    More Than Just a Workplace
                  </h2>
                  <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-300 sm:text-[15px]">
                    At SoSapient, we believe great work happens when talented people get the freedom to explore, learn, and create. We provide an environment where your ideas matter, your skills grow, and your contributions make a real impact.
                  </p>
                </motion.div>

                {/* Open (borderless) 2-column grid, rows share the leftover height */}
                <div className="grid flex-1 auto-rows-fr grid-cols-1 gap-x-8 gap-y-5 sm:grid-cols-2">
                  {workplaceBenefits.map((benefit, index) => {
                    const BenefitIcon = benefit.icon;
                    return (
                      <motion.div
                        key={benefit.title}
                        initial={{ opacity: 0, y: 14 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: index * 0.06 }}
                        viewport={{ once: true }}
                        className="flex items-start gap-3.5"
                      >
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600 ring-1 ring-brand-600/10 dark:bg-brand-900/40 dark:text-brand-300 dark:ring-brand-400/20">
                          <BenefitIcon className="h-5 w-5" aria-hidden="true" />
                        </div>
                        <div className="min-w-0">
                          <h3 className="text-[15px] font-semibold leading-snug text-gray-900 dark:text-white">
                            {benefit.title}
                          </h3>
                          <p className="mt-1 text-[13px] leading-relaxed text-gray-600 dark:text-gray-300">
                            {benefit.description}
                          </p>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* How Your Journey Begins */}
        <HiringJourney />

        {/* Application Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="bg-white dark:bg-gray-800 rounded-2xl p-4 sm:p-6 w-full max-w-2xl mx-4 max-h-[90vh] overflow-y-auto"
          >
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                Apply for {selectedJob?.title}
              </h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>

            {notification && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`mb-6 p-4 rounded-lg flex items-center space-x-3 ${
                  notification.type === 'success'
                    ? 'bg-green-50 dark:bg-green-900/30 border border-green-200 dark:border-green-800'
                    : 'bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800'
                }`}
              >
                {notification.type === 'success' ? (
                  <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400" />
                ) : (
                  <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400" />
                )}
                <p className={
                  notification.type === 'success'
                    ? 'text-green-700 dark:text-green-300'
                    : 'text-red-700 dark:text-red-300'
                }>
                  {notification.message}
                </p>
              </motion.div>
            )}
            
            <form onSubmit={handleSubmitApplication} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={applicationData.name}
                    onChange={(e) => {
                      setApplicationData({...applicationData, name: e.target.value});
                      if (fieldErrors.name) setFieldErrors({...fieldErrors, name: ''});
                    }}
                    className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  />
                  {fieldErrors.name && (
                    <p id="career-name-error" role="alert" className="mt-1 text-sm text-red-600 dark:text-red-400">
                      {fieldErrors.name}
                    </p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={applicationData.email}
                    onChange={(e) => {
                      setApplicationData({...applicationData, email: e.target.value});
                      if (fieldErrors.email) setFieldErrors({...fieldErrors, email: ''});
                    }}
                    className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  />
                  {fieldErrors.email && (
                    <p id="career-email-error" role="alert" className="mt-1 text-sm text-red-600 dark:text-red-400">
                      {fieldErrors.email}
                    </p>
                  )}
              </div>
            </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    value={applicationData.phone}
                    onChange={(e) => setApplicationData({...applicationData, phone: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Experience *
                  </label>
                  <input
                    type="text"
                    required
                    value={applicationData.experience}
                    onChange={(e) => {
                      setApplicationData({...applicationData, experience: e.target.value});
                      if (fieldErrors.experience) setFieldErrors({...fieldErrors, experience: ''});
                    }}
                    placeholder="e.g., 5 years"
                    className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  />
                  {fieldErrors.experience && (
                    <p id="career-experience-error" role="alert" className="mt-1 text-sm text-red-600 dark:text-red-400">
                      {fieldErrors.experience}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Current Company
                  </label>
                  <input
                    type="text"
                    value={applicationData.currentCompany}
                    onChange={(e) => setApplicationData({...applicationData, currentCompany: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Expected Salary
                  </label>
                  <input
                    type="text"
                    value={applicationData.expectedSalary}
                    onChange={(e) => setApplicationData({...applicationData, expectedSalary: e.target.value})}
                    // placeholder="e.g., $100,000 - $120,000"
                    className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Notice Period
                </label>
                <input
                  type="text"
                  value={applicationData.noticePeriod}
                  onChange={(e) => setApplicationData({...applicationData, noticePeriod: e.target.value})}
                  placeholder="e.g., 30 days"
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                />
              </div>

              <div>
                <p className="text-sm font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400">
                  Current Address *
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Address *
                </label>
                  <input
                    type="text"
                    required
                    autoComplete="address-line1"
                    value={applicationData.currentAddress}
                    onChange={(e) => {
                      setApplicationData({...applicationData, currentAddress: e.target.value});
                      if (fieldErrors.currentAddress) setFieldErrors({...fieldErrors, currentAddress: ''});
                    }}
                    placeholder="House / street / area"
                    className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  />
                  {fieldErrors.currentAddress && (
                    <p id="career-address-error" role="alert" className="mt-1 text-sm text-red-600 dark:text-red-400">
                      {fieldErrors.currentAddress}
                    </p>
                  )}
                </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    City *
                  </label>
                  <input
                    type="text"
                    required
                    autoComplete="address-level2"
                    value={applicationData.city}
                    onChange={(e) => {
                      setApplicationData({...applicationData, city: e.target.value});
                      if (fieldErrors.city) setFieldErrors({...fieldErrors, city: ''});
                    }}
                    className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  />
                  {fieldErrors.city && (
                    <p id="career-city-error" role="alert" className="mt-1 text-sm text-red-600 dark:text-red-400">
                      {fieldErrors.city}
                    </p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    State *
                  </label>
                  <input
                    type="text"
                    required
                    autoComplete="address-level1"
                    value={applicationData.state}
                    onChange={(e) => {
                      setApplicationData({...applicationData, state: e.target.value});
                      if (fieldErrors.state) setFieldErrors({...fieldErrors, state: ''});
                    }}
                    className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  />
                  {fieldErrors.state && (
                    <p id="career-state-error" role="alert" className="mt-1 text-sm text-red-600 dark:text-red-400">
                      {fieldErrors.state}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Country *
                </label>
                <input
                  type="text"
                  required
                  autoComplete="country-name"
                  value={applicationData.country}
                  onChange={(e) => {
                    setApplicationData({...applicationData, country: e.target.value});
                    if (fieldErrors.country) setFieldErrors({...fieldErrors, country: ''});
                  }}
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                />
                {fieldErrors.country && (
                  <p id="career-country-error" role="alert" className="mt-1 text-sm text-red-600 dark:text-red-400">
                    {fieldErrors.country}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  LinkedIn Profile URL
                </label>
                <input
                  type="url"
                  autoComplete="url"
                  value={applicationData.linkedinUrl}
                  onChange={(e) => {
                    setApplicationData({...applicationData, linkedinUrl: e.target.value});
                    if (fieldErrors.linkedinUrl) setFieldErrors({...fieldErrors, linkedinUrl: ''});
                  }}
                  placeholder="https://www.linkedin.com/in/your-profile"
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                />
                {fieldErrors.linkedinUrl && (
                  <p id="career-linkedin-error" role="alert" className="mt-1 text-sm text-red-600 dark:text-red-400">
                    {fieldErrors.linkedinUrl}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Resume *
                </label>
                <input
                  type="file"
                  required
                  accept=".pdf,.doc,.docx"
                  onChange={(e) => {
                    setApplicationData({...applicationData, resume: e.target.files?.[0] || null});
                    if (fieldErrors.resume) setFieldErrors({...fieldErrors, resume: ''});
                  }}
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                />
                {fieldErrors.resume && (
                  <p id="career-resume-error" role="alert" className="mt-1 text-sm text-red-600 dark:text-red-400">
                    {fieldErrors.resume}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Cover Letter
                </label>
                <textarea
                  rows={4}
                  value={applicationData.coverLetter}
                  onChange={(e) => setApplicationData({...applicationData, coverLetter: e.target.value})}
                  placeholder="Tell us why you're interested in this position..."
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                />
                {/* Honeypot: hidden from humans, traps bots */}
                <input
                  type="text"
                  value={applicationData.website}
                  onChange={(e) => setApplicationData({...applicationData, website: e.target.value})}
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="hidden"
                />
              </div>

              <div>
                <RecaptchaCheckbox
                  ref={recaptchaRef}
                  siteKey={recaptchaSiteKey}
                  theme="light"
                  onChange={(t) => { setRecaptchaToken(t || ''); if (t) setCaptchaError(''); }}
                  onExpired={() => setCaptchaError('CAPTCHA expired. Please complete it again.')}
                  onError={() => setCaptchaError('CAPTCHA error: the site key is invalid or not enabled for this domain. Contact support if this persists.')}
                />
                {captchaError && (
                  <p className="mt-2 text-xs text-red-600 dark:text-red-400" role="alert">{captchaError}</p>
                )}
              </div>

              <div className="flex flex-col-reverse sm:flex-row gap-3 sm:gap-4">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  disabled={isSubmitting}
                  className="flex-1 py-3 px-6 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors disabled:opacity-50"
                >
                  Cancel
                </button>
                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
                  whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
                  className="flex-1 py-3 px-6 bg-gradient-to-r from-primary-500 to-secondary-500 text-white rounded-lg font-semibold hover:shadow-lg transition-all duration-200 flex items-center justify-center space-x-2 disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span>Submitting...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Submit Application</span>
                    </>
                  )}
                </motion.button>
              </div>
            </form>
          </motion.div>
        </div>
      )}

      {/* FAQ Section — text mirrors CAREERS_FAQS / FAQPage JSON-LD */}
      <section id="faq" className="py-20 scroll-mt-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300">
              Quick answers about applying to SoSapient.
            </p>
          </motion.div>

          <div className="space-y-6">
            {CAREERS_FAQS.map((faq, index) => (
              <motion.div
                key={faq.question}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.06 }}
                viewport={{ once: true }}
                className="rounded-2xl border border-gray-100 bg-white p-6 shadow-lg dark:border-gray-700 dark:bg-gray-900"
              >
                <h3 className="mb-3 text-lg font-semibold text-gray-900 dark:text-white">
                  {faq.question}
                </h3>
                <p className="text-gray-600 dark:text-gray-300">{faq.answer}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary-600 to-secondary-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
              Don't See the Right Role?
            </h2>
            <p className="text-lg text-blue-100 max-w-2xl mx-auto mb-8">
              We're always looking for talented individuals. Send us your resume 
              and we'll keep you in mind for future opportunities.
            </p>
            <motion.button
              type="button"
              onClick={() => setIsResumeModalOpen(true)}
              aria-haspopup="dialog"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-white text-primary-600 rounded-lg font-semibold hover:bg-gray-50 transition-all duration-200"
            >
              Send Your Resume
            </motion.button>
          </motion.div>
        </div>
      </section>

      <ResumeSubmissionModal
        open={isResumeModalOpen}
        onClose={() => setIsResumeModalOpen(false)}
      />
    </div>
    </>
  );
};

export default Careers;