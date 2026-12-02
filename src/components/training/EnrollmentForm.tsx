import React, { useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, Building2, GraduationCap, Briefcase, MessageCircle, User } from 'lucide-react';
import { Training } from '../../types/training';

interface EnrollmentFormProps {
  training: Training;
  onEnroll: (data: {
    candidateName: string;
    email: string;
    mobile: string;
    qualification: string;
    organization: string;
    message: string;
  }) => Promise<void>;
  busy?: boolean;
}

const inputBase =
  'w-full min-h-[48px] px-4 py-3 text-base border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500';
const inputIcon = 'w-full min-h-[48px] px-4 py-3 pl-11 text-base border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500';
const textareaClass = 'w-full min-h-[120px] px-4 py-3 pl-11 text-base border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500 resize-y';
const iconClass =
  'absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none';
const labelClass =
  'block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1.5';
const errorTextClass = 'mt-1.5 text-xs text-red-600 dark:text-red-400';
const normalBorder = 'border-gray-300 dark:border-gray-600';
const errorBorder = 'border-red-500 dark:border-red-500';

export function EnrollmentForm({ training, onEnroll, busy = false }: EnrollmentFormProps) {
  const [formData, setFormData] = useState({
    candidateName: '',
    email: '',
    mobile: '',
    qualification: '',
    organization: '',
    message: ''
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  const validate = useCallback(() => {
    const e: Record<string, string> = {};
    if (!formData.candidateName.trim()) e.candidateName = 'Full name is required';
    else if (formData.candidateName.length > 160) e.candidateName = 'Name must be at most 160 characters';
    if (!formData.email.trim()) e.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) e.email = 'Please enter a valid email';
    if (!formData.mobile.trim()) e.mobile = 'Mobile number is required';
    else if (!/^\+?[\d\s\-()]{7,20}$/.test(formData.mobile.trim())) e.mobile = 'Please enter a valid mobile number';
    if (formData.qualification.length > 200) e.qualification = 'Qualification must be at most 200 characters';
    if (formData.organization.length > 200) e.organization = 'Organization must be at most 200 characters';
    if (formData.message.length > 1000) e.message = 'Message must be at most 1000 characters';
    setErrors(e);
    return Object.keys(e).length === 0;
  }, [formData]);

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: '' }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    setStatus(null);
    try {
      await onEnroll({
        candidateName: formData.candidateName.trim(),
        email: formData.email.trim(),
        mobile: formData.mobile.trim(),
        qualification: formData.qualification.trim(),
        organization: formData.organization.trim(),
        message: formData.message.trim()
      });
    } catch (err: any) {
      setStatus({
        type: 'error',
        message: err?.message || 'Enrollment failed. Please try again.'
      });
    } finally {
      setSubmitting(false);
    }
  };

  const amountLabel = training.paymentType === 'Paid' ? `₹${training.amount.toLocaleString()}` : 'Free';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="rounded-2xl p-5 sm:p-6 border border-gray-100 dark:border-gray-700 bg-white dark:bg-gray-900 shadow-lg"
    >
      <div className="mb-6">
        <span className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold mb-3 ${
          training.paymentType === 'Paid'
            ? 'bg-amber-50 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300'
            : 'bg-green-50 text-green-700 dark:bg-green-900/30 dark:text-green-300'
        }`}>
          {training.paymentType === 'Paid' ? 'Paid Course' : 'Free Course'}
        </span>
        <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-2">
          Enroll in {training.title}
        </h2>
        <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300">
          Complete the form below to secure your spot.{' '}
          {training.paymentType === 'Paid' ? `Course fee: ${amountLabel}` : 'This is a free course.'}
        </p>
      </div>

      {status && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className={`mb-6 p-4 rounded-lg flex items-center gap-3 ${
            status.type === 'success'
              ? 'bg-green-50 dark:bg-green-900/30 border border-green-200 dark:border-green-800'
              : 'bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800'
          }`}
        >
          {status.type === 'success' ? (
            <svg className="w-5 h-5 shrink-0 text-green-600 dark:text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
            </svg>
          ) : (
            <svg className="w-5 h-5 shrink-0 text-red-600 dark:text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          )}
          <span className={status.type === 'success' ? 'text-green-700 dark:text-green-300' : 'text-red-700 dark:text-red-300'}>
            {status.message}
          </span>
        </motion.div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className={labelClass}>
            Full Name *
          </label>
          <div className="relative">
            <User className={iconClass} />
            <input
              type="text"
              required
              value={formData.candidateName}
              onChange={(e) => handleChange('candidateName', e.target.value)}
              placeholder="e.g. Rahul Sharma"
              className={`${inputIcon} ${errors.candidateName ? errorBorder : normalBorder}`}
            />
          </div>
          {errors.candidateName && <p className={errorTextClass}>{errors.candidateName}</p>}
        </div>

        <div>
          <label className={labelClass}>
            Email Address *
          </label>
          <div className="relative">
            <Mail className={iconClass} />
            <input
              type="email"
              required
              value={formData.email}
              onChange={(e) => handleChange('email', e.target.value)}
              placeholder="you@example.com"
              className={`${inputIcon} ${errors.email ? errorBorder : normalBorder}`}
            />
          </div>
          {errors.email && <p className={errorTextClass}>{errors.email}</p>}
        </div>

        <div>
          <label className={labelClass}>
            Mobile Number *
          </label>
          <div className="relative">
            <Phone className={iconClass} />
            <input
              type="tel"
              required
              value={formData.mobile}
              onChange={(e) => handleChange('mobile', e.target.value)}
              placeholder="+91 99999 99999"
              className={`${inputIcon} ${errors.mobile ? errorBorder : normalBorder}`}
            />
          </div>
          {errors.mobile && <p className={errorTextClass}>{errors.mobile}</p>}
        </div>

        <div>
          <label className={labelClass}>
            Current Qualification
          </label>
          <input
            type="text"
            value={formData.qualification}
            onChange={(e) => handleChange('qualification', e.target.value)}
            placeholder="e.g. B.Tech Computer Science"
            className={`${inputBase} ${errors.qualification ? errorBorder : normalBorder}`}
          />
          {errors.qualification && <p className={errorTextClass}>{errors.qualification}</p>}
        </div>

        <div>
          <label className={labelClass}>
            Current Company (Optional)
          </label>
          <div className="relative">
            <Building2 className={iconClass} />
            <input
              type="text"
              value={formData.organization}
              onChange={(e) => handleChange('organization', e.target.value)}
              placeholder="e.g. Infosys"
              className={`${inputIcon} ${errors.organization ? errorBorder : normalBorder}`}
            />
          </div>
          {errors.organization && <p className={errorTextClass}>{errors.organization}</p>}
        </div>

        <div>
          <label className={labelClass}>
            Course Name
          </label>
          <div className="relative">
            <GraduationCap className={iconClass} />
            <input
              type="text"
              value={training.title}
              readOnly
              className={`${inputIcon} border-gray-300 dark:border-gray-600 !bg-gray-50 dark:!bg-gray-700 cursor-not-allowed`}
            />
          </div>
        </div>

        <div>
          <label className={labelClass}>
            Additional Message (Optional)
          </label>
          <div className="relative">
            <MessageCircle className="absolute left-4 top-3.5 w-5 h-5 text-gray-400 pointer-events-none" />
            <textarea
              rows={4}
              value={formData.message}
              onChange={(e) => handleChange('message', e.target.value)}
              placeholder="Any questions or special requirements..."
              className={`${textareaClass} ${errors.message ? errorBorder : normalBorder}`}
            />
          </div>
          {errors.message && <p className={errorTextClass}>{errors.message}</p>}
        </div>

        <div className="pt-2">
          <motion.button
            type="submit"
            disabled={busy || submitting}
            whileHover={{ scale: submitting ? 1 : 1.02 }}
            whileTap={{ scale: submitting ? 1 : 0.98 }}
            className="w-full py-3.5 text-base bg-gradient-to-r from-primary-500 to-secondary-500 text-white rounded-lg font-semibold hover:shadow-lg transition-all duration-200 flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {submitting ? (
              <>
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                <span>Processing enrollment...</span>
              </>
            ) : (
              <>
                <Briefcase className="w-5 h-5" />
                <span>{training.paymentType === 'Paid' ? 'Proceed to Payment' : 'Enroll Now'}</span>
              </>
            )}
          </motion.button>
        </div>
      </form>
    </motion.div>
  );
}
