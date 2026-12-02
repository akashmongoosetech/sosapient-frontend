import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Eye, Pencil, Trash2, Plus, Search, RefreshCw, Users } from 'lucide-react';
import { authFetch } from '../../utils/api';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useAuth } from '../../contexts/AuthContext';
import { canEditContent, canDeleteContent } from '../../utils/permissions';
import {
  ContentCard, PageHeader, SecondaryButton,
  AdminInput, AdminSelect, AdminTableShell, TableHead, Th,
  StatusBadge, LoadingState, EmptyState, ErrorState, ConfirmDialog
} from '../../components/admin/ui';
import { Training, TrainingListResponse } from '../../types/training';

type AdminTrainingListResponse = {
  success: boolean;
  data: Training[];
  pagination?: TrainingListResponse['pagination'];
  message?: string;
};

const LIMIT = 20;

const TrainingPage: React.FC = () => {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const [search, setSearch] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [category, setCategory] = useState<string>('all');
  const [status, setStatus] = useState<'all' | 'draft' | 'published' | 'inactive'>('all');
  const [page, setPage] = useState(1);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => {
      setDebouncedSearch(search.trim());
      setPage(1);
    }, 350);
    return () => clearTimeout(t);
  }, [search]);

  const TRAININGS_QUERY_KEY = (params: Record<string, string>) => ['trainings', params];

  const fetchTrainings = async () => {
    const params = new URLSearchParams({
      page: String(page),
      limit: String(LIMIT)
    });
    if (debouncedSearch) params.set('search', debouncedSearch);
    if (category !== 'all') params.set('category', category);
    if (status !== 'all') params.set('status', status);
    const res = await authFetch(`${import.meta.env.VITE_BASE_URL}/api/trainings?${params.toString()}`);
    const data = (await res.json()) as AdminTrainingListResponse;
    if (data.success) return data;
    throw new Error(data.message || 'Failed to load trainings');
  };

  const { data: trainingsData, isLoading: trainingsLoading, error: trainingsError, refetch: refetchTrainings } = useQuery<AdminTrainingListResponse>({
    queryKey: TRAININGS_QUERY_KEY({ page: String(page), limit: String(LIMIT), search: debouncedSearch, category, status }),
    queryFn: fetchTrainings,
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
  });

  const { data: categoriesData } = useQuery<string[]>({
    queryKey: ['trainings', 'categories'],
    queryFn: async () => {
      const res = await authFetch(`${import.meta.env.VITE_BASE_URL}/api/trainings/public/categories`);
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data.data)) return data.data;
      }
      return [];
    },
    staleTime: 10 * 60 * 1000,
    gcTime: 20 * 60 * 1000,
  });

  const items = trainingsData?.data || [];
  const totalPages = trainingsData?.pagination?.totalPages || 1;
  const totalItems = trainingsData?.pagination?.totalItems || 0;
  const loading = trainingsLoading;

  const toggleStatus = async (item: Training) => {
    const order: Record<string, string> = { draft: 'published', published: 'inactive', inactive: 'draft' };
    const nextStatus = order[item.status] || 'published';
    try {
      const res = await authFetch(`${import.meta.env.VITE_BASE_URL}/api/trainings/${item._id}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: nextStatus })
      });
      const data = await res.json();
      if (data.success) {
        // Optimistic update via query cache.
        queryClient.setQueryData<AdminTrainingListResponse>(
          TRAININGS_QUERY_KEY({ page: String(page), limit: String(LIMIT), search: debouncedSearch, category, status }),
          (old) => {
            if (!old) return old;
            return { ...old, data: old.data.map((p) => (p._id === item._id ? { ...p, status: nextStatus as Training['status'] } : p)) };
          }
        );
      }
    } catch {
      // silent; row keeps old state
    }
  };

  const confirmDelete = async () => {
    const target = items.find((i) => i._id === deleteId);
    if (!target) {
      setDeleteId(null);
      return;
    }
    try {
      setDeleting(true);
      const res = await authFetch(`${import.meta.env.VITE_BASE_URL}/api/trainings/${target._id}`, { method: 'DELETE' });
      const data = await res.json();
      if (!data.success) throw new Error(data.message || 'Delete failed');
      refetchTrainings();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete training');
    } finally {
      setDeleting(false);
      setDeleteId(null);
    }
  };

  const statusTone = (s: string) => {
    switch (s) {
      case 'published': return 'green';
      case 'draft': return 'yellow';
      case 'inactive': return 'red';
      default: return 'gray';
    }
  };

  if (loading && items.length === 0) {
    return (
      <div>
        <PageHeader title="Trainings" subtitle="Manage training programs" />
        <ContentCard><LoadingState message="Loading trainings…" /></ContentCard>
      </div>
    );
  }

  if (error && items.length === 0) {
    return (
      <div>
        <PageHeader title="Trainings" subtitle="Manage training programs" />
        <ContentCard><ErrorState title="Unable to load trainings" body={error} onRetry={refetchTrainings} /></ContentCard>
      </div>
    );
  }

  return (
    <div>
      <PageHeader
        title="Trainings"
        subtitle="Manage training programs"
        actions={
          <>
            <SecondaryButton onClick={() => { refetchTrainings(); }} aria-label="Refresh trainings">
              <RefreshCw className="h-4 w-4" /> Refresh
            </SecondaryButton>
            <Link
              to="/admin/trainings/enrollments"
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-gray-300 dark:border-gray-600 px-4 py-2 text-sm font-semibold text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800"
            >
              <Users className="h-4 w-4" /> Enrollments
            </Link>
            <Link
              to="/admin/trainings/new"
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-primary-600 px-4 py-2 text-sm font-semibold text-white hover:bg-primary-700"
            >
              <Plus className="h-4 w-4" /> New training
            </Link>
          </>
        }
      />

      <ContentCard>
        <div className="flex flex-col gap-3 border-b border-gray-200 p-4 dark:border-gray-700 lg:flex-row">
          <div className="relative flex-1 lg:max-w-xs">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <AdminInput value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search title, category, slug…" aria-label="Search trainings" className="pl-9" />
          </div>
          <AdminSelect value={category} onChange={(e) => { setCategory(e.target.value); setPage(1); }} aria-label="Filter by category" className="lg:w-52">
            <option value="all">All categories</option>
            {categoriesData?.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </AdminSelect>
          <AdminSelect value={status} onChange={(e) => { setStatus(e.target.value as typeof status); setPage(1); }} aria-label="Filter by status" className="lg:w-44">
            <option value="all">All states</option>
            <option value="published">Published</option>
            <option value="draft">Draft</option>
            <option value="inactive">Inactive</option>
          </AdminSelect>
          {(search || category !== 'all' || status !== 'all') && (
            <SecondaryButton onClick={() => { setSearch(''); setCategory('all'); setStatus('all'); setPage(1); }}>
              Clear filters
            </SecondaryButton>
          )}
        </div>

        <div className="space-y-3 p-4 sm:hidden">
          {items.map((item) => (
            <div key={item._id} className="rounded-xl border border-gray-200 p-4 dark:border-gray-700">
              <div className="flex items-start gap-3">
                <div className="mt-0.5">
                  <StatusBadge label={item.trainingMode} tone="blue" />
                  <StatusBadge label={item.level} tone={statusTone(item.level)} />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium text-gray-900 dark:text-white">{item.title}</p>
                  <p className="truncate text-sm text-gray-500">{item.category} · {item.duration}</p>
                  <p className="truncate text-sm text-gray-500">{item.paymentType === 'Paid' ? `₹${item.price}` : 'Free'}</p>
                </div>
                <StatusBadge label={item.status} tone={statusTone(item.status)} />
              </div>
                <div className="mt-3 flex items-center justify-between border-t border-gray-100 pt-3 dark:border-gray-800">
                <button onClick={() => toggleStatus(item)} className="text-xs font-semibold text-primary-600 hover:underline">
                  {item.status === 'published' ? 'Unpublish' : item.status === 'draft' ? 'Publish' : 'Activate'}
                </button>
                <div className="flex gap-1">
                  <Link to={`/admin/trainings/${item._id}`} aria-label={`View ${item.title}`} className="rounded-lg p-2 text-gray-500 hover:bg-gray-100">
                    <Eye className="h-4 w-4" />
                  </Link>
                  {canEditContent(item as unknown as { _id?: string; createdBy?: string | null }, user) && (
                    <Link to={`/admin/trainings/${item._id}/edit`} aria-label={`Edit ${item.title}`} className="rounded-lg p-2 text-gray-500 hover:bg-gray-100">
                      <Pencil className="h-4 w-4" />
                    </Link>
                  )}
                  {canDeleteContent(item as unknown as { _id?: string; createdBy?: string | null }, user) && (
                    <button onClick={() => setDeleteId(item._id)} aria-label={`Delete ${item.title}`} className="rounded-lg p-2 text-red-600 hover:bg-red-50">
                      <Trash2 className="h-4 w-4" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
          {items.length === 0 && (
            <EmptyState
              title="No trainings found"
              body={search || category !== 'all' || status !== 'all' ? 'No trainings match your filters.' : 'Create your first training program to get started.'}
              action={<Link to="/admin/trainings/new" className="rounded-lg bg-primary-600 px-4 py-2 text-sm font-semibold text-white hover:bg-primary-700 min-h-[40px] inline-flex items-center">New training</Link>}
            />
          )}
        </div>

        <div className="hidden sm:block">
          <AdminTableShell>
            <TableHead>
              <Th>Training</Th>
              <Th>Category</Th>
              <Th>Mode / Level</Th>
              <Th>Price</Th>
              <Th>Status</Th>
              <Th>Updated</Th>
              <Th className="text-right">Actions</Th>
            </TableHead>
            <tbody className="divide-y divide-gray-200 bg-white dark:divide-gray-700 dark:bg-gray-900">
              {items.map((item) => (
                <tr key={item._id} className="hover:bg-gray-50 dark:hover:bg-gray-800/50">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      {item.featuredImage && (
                        <img src={item.featuredImage} alt="" onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }} className="h-10 w-10 shrink-0 rounded-lg object-cover" />
                      )}
                      <div className="min-w-0">
                        <Link to={`/admin/trainings/${item._id}`} className="block max-w-[240px] truncate text-sm font-medium text-gray-900 hover:text-primary-600 dark:text-white">
                          {item.title}
                        </Link>
                        <span className="text-xs text-gray-400">/{item.slug}</span>
                      </div>
                    </div>
                  </td>
                  <td className="max-w-[160px] truncate px-4 py-3 text-sm text-gray-600 dark:text-gray-300">{item.category}</td>
                  <td className="whitespace-nowrap px-4 py-3 text-sm text-gray-600 dark:text-gray-300">
                    {item.trainingMode} / {item.level}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 text-sm text-gray-600 dark:text-gray-300">
                    {item.paymentType === 'Paid' ? `₹${item.price}` : 'Free'}
                  </td>
                  <td className="px-4 py-3">
                    <button onClick={() => toggleStatus(item)} title={item.status === 'published' ? 'Unpublish' : item.status === 'draft' ? 'Publish' : 'Activate'}>
                      <StatusBadge label={item.status} tone={statusTone(item.status)} />
                    </button>
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 text-sm text-gray-500 dark:text-gray-400">
                    {item.updatedAt ? new Date(item.updatedAt).toLocaleDateString() : '—'}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex justify-end gap-1">
                      <Link to={`/admin/trainings/${item._id}`} aria-label={`View ${item.title}`} className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800">
                        <Eye className="h-4 w-4" />
                      </Link>
                      {canEditContent(item as unknown as { _id?: string; createdBy?: string | null }, user) && (
                        <Link to={`/admin/trainings/${item._id}/edit`} aria-label={`Edit ${item.title}`} className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800">
                          <Pencil className="h-4 w-4" />
                        </Link>
                      )}
                      {canDeleteContent(item as unknown as { _id?: string; createdBy?: string | null }, user) && (
                        <button onClick={() => setDeleteId(item._id)} aria-label={`Delete ${item.title}`} className="rounded-lg p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20">
                          <Trash2 className="h-4 w-4" />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </AdminTableShell>
          {items.length === 0 && (
            <EmptyState
              title="No trainings found"
              body={search || category !== 'all' || status !== 'all' ? 'No trainings match your filters.' : 'Create your first training program to get started.'}
              action={<Link to="/admin/trainings/new" className="rounded-lg bg-primary-600 px-4 py-2 text-sm font-semibold text-white hover:bg-primary-700 min-h-[40px] inline-flex items-center">New training</Link>}
            />
          )}
          {totalPages > 1 && (
            <div className="flex items-center justify-between border-t border-gray-200 px-4 py-3 text-sm text-gray-600 dark:border-gray-700 dark:text-gray-400">
              <span>Showing {(page - 1) * LIMIT + 1}–{Math.min(page * LIMIT, totalItems)} of {totalItems}</span>
              <span>{page} / {totalPages}</span>
              <div className="flex gap-2">
                <SecondaryButton onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page === 1}>Previous</SecondaryButton>
                <SecondaryButton onClick={() => setPage((p) => Math.min(totalPages, p + 1))} disabled={page === totalPages}>Next</SecondaryButton>
              </div>
            </div>
          )}
        </div>
      </ContentCard>

      <ConfirmDialog
        open={deleteId !== null}
        title="Delete training?"
        body={`Are you sure you want to delete “${items.find((i) => i._id === deleteId)?.title || 'this training'}”?`}
        busy={deleting}
        onCancel={() => setDeleteId(null)}
        onConfirm={confirmDelete}
      />
    </div>
  );
};

export default TrainingPage;
