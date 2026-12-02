import React, { useState, useCallback } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { PageHeader, ContentCard } from '../../components/admin/ui';
import { TrainingForm } from '../../components/training/TrainingForm';
import { authFetch } from '../../utils/api';

const TrainingEditPage: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [busy, setBusy] = useState(false);

  const { data: training, isLoading, error } = useQuery({
    queryKey: ['training', id],
    queryFn: async () => {
      const res = await authFetch(`${import.meta.env.VITE_BASE_URL}/api/trainings/${id}`);
      const data = await res.json();
      if (!data.success) throw new Error(data.message || 'Training not found');
      return data.data;
    },
    enabled: Boolean(id),
  });

  const handleSave = useCallback(async (values: any) => {
    setBusy(true);
    try {
      const payload = {
        title: values.title,
        slug: values.slug || undefined,
        shortDescription: values.shortDescription,
        description: values.description,
        featuredImage: values.featuredImage || undefined,
        category: values.category,
        duration: values.duration,
        trainingMode: values.trainingMode,
        level: values.level,
        technologies: values.technologiesCsv.split(',').map((s: string) => s.trim()).filter(Boolean),
        paymentType: values.paymentType,
        amount: values.paymentType === 'Paid' ? Number(values.amount) : 0,
        price: values.paymentType === 'Paid' ? Number(values.amount) : 0,
        currency: values.currency || 'INR',
        isFree: values.paymentType === 'Free',
        startDate: values.startDate || undefined,
        endDate: values.endDate || undefined,
        curriculum: (values.curriculum || [])
          .filter((m: any) => m.title.trim())
          .map((m: any) => ({ title: m.title.trim(), description: m.description.trim(), hours: Number(m.hours) || 0 })),
        faqs: (values.faqs || [])
          .filter((f: any) => f.question.trim() && f.answer.trim())
          .map((f: any) => ({ question: f.question.trim(), answer: f.answer.trim() })),
        prerequisites: values.prerequisitesCsv.split(',').map((s: string) => s.trim()).filter(Boolean),
        targetAudience: values.targetAudienceCsv.split(',').map((s: string) => s.trim()).filter(Boolean),
        learningOutcomes: values.learningOutcomesCsv.split(',').map((s: string) => s.trim()).filter(Boolean),
        status: values.status,
        isFeatured: values.isFeatured,
        displayOrder: Number(values.displayOrder),
        trainer: {
          name: values.trainerName,
          designation: values.trainerDesignation,
          image: values.trainerImage || undefined,
          bio: values.trainerBio
        },
        certification: {
          provided: values.certProvided,
          name: values.certName,
          description: values.certDescription
        },
        seo: {
          metaTitle: values.seoTitle,
          metaDescription: values.seoDescription,
          metaKeywords: values.seoKeywords
        }
      };
      const res = await authFetch(`${import.meta.env.VITE_BASE_URL}/api/trainings/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (!data.success) throw new Error(data.message || 'Failed to update training');
      await queryClient.invalidateQueries({ queryKey: ['trainings'] });
      await queryClient.invalidateQueries({ queryKey: ['training', id] });
      navigate(`/admin/trainings/${id}`);
    } catch (err) {
      alert(err instanceof Error ? err.message : 'Failed to update training');
    } finally {
      setBusy(false);
    }
  }, [id, navigate, queryClient]);

  if (isLoading && !training) {
    return (
      <div>
        <PageHeader title="Edit Training" subtitle="Update training program" />
        <ContentCard className="p-4"><div className="py-16 text-center text-gray-500 dark:text-gray-400">Loading…</div></ContentCard>
      </div>
    );
  }
  if (error || !training) {
    return (
      <div>
        <PageHeader title="Edit Training" subtitle="Update training program" />
        <ContentCard className="p-4">
          <div className="py-16 text-center text-red-600 dark:text-red-400">{error?.message || 'Training not found'}</div>
          <div className="text-center mt-4">
            <Link to="/admin/trainings" className="text-primary-600 hover:underline">Back to list</Link>
          </div>
        </ContentCard>
      </div>
    );
  }

  const initialValues = {
    title: training.title,
    slug: training.slug,
    slugCustomized: true,
    shortDescription: training.shortDescription,
    description: training.description,
    featuredImage: training.featuredImage || '',
    category: training.category,
    duration: training.duration,
    trainingMode: training.trainingMode,
    level: training.level,
    technologiesCsv: (training.technologies || []).join(', '),
    paymentType: training.paymentType || (training.isFree ? 'Free' : 'Paid'),
    amount: String(training.amount ?? training.price ?? 0),
    currency: training.currency || 'INR',
    startDate: training.startDate ? String(training.startDate).slice(0, 10) : '',
    endDate: training.endDate ? String(training.endDate).slice(0, 10) : '',
    curriculum: (training.curriculum || []).map((m) => ({
      title: m.title || '',
      description: m.description || '',
      hours: String(m.hours ?? 0)
    })),
    faqs: (training.faqs || []).map((f) => ({ question: f.question || '', answer: f.answer || '' })),
    prerequisitesCsv: (training.prerequisites || []).join(', '),
    targetAudienceCsv: (training.targetAudience || []).join(', '),
    learningOutcomesCsv: (training.learningOutcomes || []).join(', '),
    status: training.status,
    isFeatured: training.isFeatured,
    displayOrder: String(training.displayOrder),
    trainerName: training.trainer?.name || '',
    trainerDesignation: training.trainer?.designation || '',
    trainerImage: training.trainer?.image || '',
    trainerBio: training.trainer?.bio || '',
    certProvided: training.certification?.provided || false,
    certName: training.certification?.name || '',
    certDescription: training.certification?.description || '',
    seoTitle: training.seo?.metaTitle || '',
    seoDescription: training.seo?.metaDescription || '',
    seoKeywords: training.seo?.metaKeywords || ''
  };

  return (
    <div>
      <PageHeader
        title="Edit Training"
        subtitle="Update training program"
        actions={
          <>
            <Link
              to={`/admin/trainings/${id}`}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-gray-300 dark:border-gray-600 px-4 py-2 text-sm font-semibold text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800"
            >
              View
            </Link>
            <Link
              to="/admin/trainings"
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-gray-300 dark:border-gray-600 px-4 py-2 text-sm font-semibold text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800"
            >
              Back to list
            </Link>
          </>
        }
      />
      <ContentCard className="p-0">
        <TrainingForm onSave={handleSave} initialValues={initialValues} busy={busy} />
      </ContentCard>
    </div>
  );
};

export default TrainingEditPage;
