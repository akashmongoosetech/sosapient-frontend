import React, { useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  CheckCircle,
  Eye,
  Mail,
  Phone,
  Shield,
  Trash2,
  User as UserIcon,
  UserCog,
  Users,
  UserPlus,
  RefreshCw,
  Search,
  X
} from 'lucide-react';
import {
  listUsers, getUser, createUser, updateUser, deleteUser,
  type UserItem, type CreateUserPayload, type UpdateUserPayload
} from '../../utils/api';
import { useAuth } from '../../contexts/AuthContext';
import {
  ContentCard,
  StatCard,
  PageHeader,
  PrimaryButton,
  SecondaryButton,
  IconButton,
  AdminInput,
  AdminSelect,
  AdminTableShell,
  TableHead,
  Th,
  StatusBadge,
  LoadingState,
  EmptyState,
  ErrorState,
  ConfirmDialog,
  FieldLabel
} from '../../components/admin/ui';

const LIMIT = 10;

type Role = 'USER' | 'ADMIN' | 'MANAGER';

const roleLabel = (r: Role): string => {
  switch (r) {
    case 'ADMIN': return 'Admin';
    case 'MANAGER': return 'Manager';
    default: return 'User';
  }
};

const roleTone = (r: Role): 'blue' | 'green' | 'yellow' | 'red' | 'gray' => {
  switch (r) {
    case 'ADMIN': return 'blue';
    case 'MANAGER': return 'purple';
    default: return 'gray';
  }
};

const UserManagementPage: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  // User Management section is Admin-only; redirect Manager to admin dashboard
  if (user && user.role !== 'ADMIN') {
    navigate('/admin', { replace: true });
    return null;
  }
  if (!user) return null;

  const [items, setItems] = useState<UserItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState<Role | 'all'>('all');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalItems, setTotalItems] = useState(0);
  const [refreshKey, setRefreshKey] = useState(0);

  // Modals
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [viewModalOpen, setViewModalOpen] = useState(false);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<UserItem | null>(null);
  const [deleteTargetId, setDeleteTargetId] = useState<string | null>(null);
  const [modalBusy, setModalBusy] = useState(false);

  // Add form
  const [addErrors, setAddErrors] = useState<Record<string, string>>({});
  const [addForm, setAddForm] = useState<CreateUserPayload>({
    firstName: '',
    lastName: '',
    username: '',
    email: '',
    mobile: '',
    password: '',
    confirmPassword: '',
    role: 'USER'
  });

  // Edit form
  const [editErrors, setEditErrors] = useState<Record<string, string>>({});
  const [editForm, setEditForm] = useState<UpdateUserPayload>({});

  // Debounce search
  useEffect(() => {
    const t = setTimeout(() => {
      setDebouncedSearch(search.trim());
      setPage(1);
    }, 350);
    return () => clearTimeout(t);
  }, [search]);

  const fetchUsers = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const params: { page?: number; limit?: number; search?: string; role?: string; status?: string } = {
        page,
        limit: LIMIT
      };
      if (debouncedSearch) params.search = debouncedSearch;
      if (roleFilter !== 'all') params.role = roleFilter;

      const res = await listUsers(params);
      if (res.success) {
        setItems(res.data);
        setTotalPages(res.pagination.totalPages || 1);
        setTotalItems(res.pagination.totalItems || 0);
        setError(null);
      } else {
        throw new Error(res.message || 'Failed to load users');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load users');
    } finally {
      setLoading(false);
    }
  }, [page, debouncedSearch, roleFilter, refreshKey]);

  useEffect(() => {
    void fetchUsers();
  }, [fetchUsers]);

  const counts = {
    total: totalItems,
    admins: items.filter((i) => i.role === 'ADMIN').length,
    managers: items.filter((i) => i.role === 'MANAGER').length,
    regularUsers: items.filter((i) => i.role === 'USER').length
  };

  const handleAddFieldChange = (key: keyof CreateUserPayload, value: string) => {
    setAddForm((prev) => ({ ...prev, [key]: value }));
    setAddErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const validateAdd = (): boolean => {
    const e: Record<string, string> = {};
    if (!addForm.firstName.trim() || addForm.firstName.trim().length < 2 || addForm.firstName.trim().length > 50) {
      e.firstName = 'First name is required (2-50 characters)';
    }
    if (!addForm.lastName.trim() || addForm.lastName.trim().length < 2 || addForm.lastName.trim().length > 50) {
      e.lastName = 'Last name is required (2-50 characters)';
    }
    if (!/^[a-z0-9_.]{3,30}$/.test(addForm.username.trim().toLowerCase())) {
      e.username = 'Username is required (3-30 chars: letters, numbers, dot, underscore)';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(addForm.email.trim()) || addForm.email.trim().length > 160) {
      e.email = 'A valid email address is required';
    }
    const mob = addForm.mobile.trim().replace(/[\s-]/g, '');
    if (!/^\+[1-9]\d{7,14}$/.test(mob) && !/^[6-9]\d{9}$/.test(mob)) {
      e.mobile = 'A valid mobile number is required';
    }
    if (!addForm.password || addForm.password.length < 8 || addForm.password.length > 128) {
      e.password = 'Password must be at least 8 characters';
    }
    if (addForm.password !== addForm.confirmPassword) {
      e.confirmPassword = 'Passwords do not match';
    }
    if (!addForm.role || !['USER', 'ADMIN', 'MANAGER'].includes(addForm.role)) {
      e.role = 'Invalid role';
    }
    setAddErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleAddSubmit = async () => {
    if (!validateAdd()) return;
    setModalBusy(true);
    setError(null);
    setSuccess(null);
    try {
      const payload: CreateUserPayload = {
        firstName: addForm.firstName.trim(),
        lastName: addForm.lastName.trim(),
        username: addForm.username.trim().toLowerCase(),
        email: addForm.email.trim().toLowerCase(),
        mobile: addForm.mobile.trim().replace(/[\s-]/g, ''),
        password: addForm.password,
        confirmPassword: addForm.confirmPassword,
        role: addForm.role
      };
      const res = await createUser(payload);
      if (res.success) {
        setSuccess('User created successfully.');
        setAddForm({
          firstName: '', lastName: '', username: '', email: '', mobile: '',
          password: '', confirmPassword: '', role: 'USER'
        });
        setAddErrors({});
        setAddModalOpen(false);
        setRefreshKey((k) => k + 1);
      } else {
        setError(res.message || 'Failed to create user.');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create user.');
    } finally {
      setModalBusy(false);
    }
  };

  const handleView = async (id: string) => {
    setModalBusy(true);
    setSelectedUser(null);
    setViewModalOpen(true);
    try {
      const res = await getUser(id);
      if (res.success && res.data) {
        setSelectedUser(res.data);
      } else {
        setError(res.message || 'Failed to load user details');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load user details');
    } finally {
      setModalBusy(false);
    }
  };

  const handleEdit = (user: UserItem) => {
    setEditForm({
      firstName: user.firstName,
      lastName: user.lastName,
      username: user.username,
      email: user.email,
      mobile: user.mobile,
      role: user.role
    });
    setEditErrors({});
    setSelectedUser(user);
    setEditModalOpen(true);
  };

  const closeEditModal = () => {
    setEditModalOpen(false);
    setSelectedUser(null);
    setEditErrors({});
    setEditForm({
      firstName: '',
      lastName: '',
      username: '',
      email: '',
      mobile: '',
      role: 'USER'
    });
  };

  const validateEdit = (): boolean => {
    const e: Record<string, string> = {};
    if (!editForm.firstName?.trim() || editForm.firstName.trim().length < 2 || editForm.firstName.trim().length > 50) {
      e.firstName = 'First name is required (2-50 characters)';
    }
    if (!editForm.lastName?.trim() || editForm.lastName.trim().length < 2 || editForm.lastName.trim().length > 50) {
      e.lastName = 'Last name is required (2-50 characters)';
    }
    if (editForm.username && !/^[a-z0-9_.]{3,30}$/.test(editForm.username.trim().toLowerCase())) {
      e.username = 'Username is required (3-30 chars: letters, numbers, dot, underscore)';
    }
    if (editForm.email && (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(editForm.email.trim()) || editForm.email.trim().length > 160)) {
      e.email = 'A valid email address is required';
    }
    if (editForm.mobile) {
      const mob = editForm.mobile.trim().replace(/[\s-]/g, '');
      if (!/^\+[1-9]\d{7,14}$/.test(mob) && !/^[6-9]\d{9}$/.test(mob)) {
        e.mobile = 'A valid mobile number is required';
      }
    }
    if (editForm.role && !['USER', 'ADMIN', 'MANAGER'].includes(editForm.role)) {
      e.role = 'Invalid role';
    }
    setEditErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleEditSubmit = async () => {
    if (!selectedUser) return;
    if (!validateEdit()) return;
    setModalBusy(true);
    setError(null);
    setSuccess(null);
    try {
      const payload: UpdateUserPayload = {};
      if (editForm.firstName !== undefined) payload.firstName = editForm.firstName.trim();
      if (editForm.lastName !== undefined) payload.lastName = editForm.lastName.trim();
      if (editForm.username !== undefined) payload.username = editForm.username.trim().toLowerCase();
      if (editForm.email !== undefined) payload.email = editForm.email.trim().toLowerCase();
      if (editForm.mobile !== undefined) payload.mobile = editForm.mobile.trim().replace(/[\s-]/g, '');
      if (editForm.role !== undefined) payload.role = editForm.role;

      const res = await updateUser(selectedUser.id, payload);
      if (res.success) {
        setSuccess('User updated successfully.');
        closeEditModal();
        setRefreshKey((k) => k + 1);
      } else {
        setError(res.message || 'Failed to update user.');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update user.');
    } finally {
      setModalBusy(false);
    }
  };

  const handleDeleteConfirm = async () => {
    if (!deleteTargetId) return;
    setModalBusy(true);
    try {
      const res = await deleteUser(deleteTargetId);
      if (res.success) {
        setSuccess('User deleted successfully.');
        setDeleteTargetId(null);
        setDeleteModalOpen(false);
        setRefreshKey((k) => k + 1);
      } else {
        setError(res.message || 'Failed to delete user.');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete user.');
    } finally {
      setModalBusy(false);
    }
  };

  const hasFilters = debouncedSearch !== '' || roleFilter !== 'all';

  if (loading && items.length === 0) {
    return (
      <div>
        <PageHeader title="User Management" subtitle="Manage application users, roles, and account information." />
        <ContentCard className="p-4"><LoadingState message="Loading users…" /></ContentCard>
      </div>
    );
  }

  if (error && items.length === 0) {
    return (
      <div>
        <PageHeader title="User Management" subtitle="Manage application users, roles, and account information." />
        <ContentCard className="p-4"><ErrorState title="Unable to load users" body={error} onRetry={() => { setRefreshKey((k) => k + 1); }} /></ContentCard>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="User Management"
        subtitle="Manage application users, roles, and account information."
        actions={
          <>
            <SecondaryButton onClick={() => { setRefreshKey((k) => k + 1); }} aria-label="Refresh users">
              <RefreshCw className="h-4 w-4" /> Refresh
            </SecondaryButton>
            <PrimaryButton onClick={() => setAddModalOpen(true)}>
              <UserPlus className="h-4 w-4" /> Add New User
            </PrimaryButton>
          </>
        }
      />

      {success && (
        <div role="status" className="rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700 dark:border-green-900 dark:bg-green-900/20 dark:text-green-300 flex items-center gap-2">
          <CheckCircle className="h-4 w-4 shrink-0" />
          <span>{success}</span>
          <button
            onClick={() => setSuccess(null)}
            className="ml-auto shrink-0 rounded p-1 text-green-600 hover:bg-green-100 dark:text-green-400 dark:hover:bg-green-800"
            aria-label="Dismiss"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Stats cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard label="Total Users" value={counts.total} loading={loading} icon={<Users className="h-5 w-5" />} sub={`${counts.regularUsers} regular users`} />
        <StatCard label="Admins" value={counts.admins} loading={loading} icon={<Shield className="h-5 w-5" />} sub="Full system access" />
        <StatCard label="Managers" value={counts.managers} loading={loading} icon={<UserCog className="h-5 w-5" />} sub="Manager access" />
        <StatCard label="Regular Users" value={counts.regularUsers} loading={loading} icon={<UserIcon className="h-5 w-5" />} sub="Standard access" />
      </div>

      <ContentCard>
        <div className="flex flex-col gap-3 border-b border-gray-200 p-4 dark:border-gray-700 lg:flex-row">
          <div className="relative flex-1 lg:max-w-xs">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <AdminInput
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by name, email, username, or mobile…"
              aria-label="Search users"
              className="pl-9"
            />
          </div>
          <AdminSelect
            value={roleFilter}
            onChange={(e) => { setRoleFilter(e.target.value as Role | 'all'); setPage(1); }}
            aria-label="Filter by role"
            className="lg:w-52"
          >
            <option value="all">All Roles</option>
            <option value="ADMIN">Admin</option>
            <option value="MANAGER">Manager</option>
            <option value="USER">User</option>
          </AdminSelect>
          {hasFilters && (
            <SecondaryButton onClick={() => { setSearch(''); setDebouncedSearch(''); setRoleFilter('all'); setPage(1); }}>
              Reset filters
            </SecondaryButton>
          )}
        </div>

        <div className="space-y-3 p-4 sm:hidden">
          {items.map((item) => (
            <div key={item.id} className="rounded-xl border border-gray-200 p-4 dark:border-gray-700">
              <div className="flex items-start gap-3">
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <p className="font-medium text-gray-900 dark:text-white">{item.firstName} {item.lastName}</p>
                    <StatusBadge label={roleLabel(item.role)} tone={roleTone(item.role)} />
                  </div>
                  <p className="truncate text-sm text-gray-500">{item.email}</p>
                  <p className="truncate text-sm text-gray-500">{item.mobile}</p>
                  <p className="truncate text-sm text-gray-500">@{item.username}</p>
                  <p className="truncate text-sm text-gray-500">{item.createdAt ? new Date(item.createdAt).toLocaleDateString() : '—'}</p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleView(item.id)}
                    className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 dark:text-gray-400 dark:hover:text-white"
                    aria-label={`View details for ${item.firstName} ${item.lastName}`}
                  >
                    <Eye className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => handleEdit(item)}
                    className="rounded-lg p-2 text-primary-600 hover:bg-primary-50 dark:text-primary-400 dark:hover:bg-primary-900/30"
                    aria-label={`Edit ${item.firstName} ${item.lastName}`}
                  >
                    <UserCog className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => { setDeleteTargetId(item.id); setDeleteModalOpen(true); }}
                    className="rounded-lg p-2 text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-900/20"
                    aria-label={`Delete ${item.firstName} ${item.lastName}`}
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
          {items.length === 0 && (
            <EmptyState
              title="No users found"
              body={hasFilters ? 'No users match your filters.' : 'No users have been registered yet.'}
            />
          )}
        </div>

        <div className="hidden sm:block">
          <AdminTableShell>
            <TableHead>
              <Th>User</Th>
              <Th>Email</Th>
              <Th>Mobile</Th>
              <Th>Role</Th>
              <Th className="text-right">Created At</Th>
              <Th className="text-right">Actions</Th>
            </TableHead>
            <tbody className="divide-y divide-gray-200 bg-white dark:divide-gray-700 dark:bg-gray-900">
              {items.map((item) => (
                <tr key={item.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/50">
                  <td className="px-4 py-3">
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium text-gray-900 dark:text-white truncate max-w-[200px]">{item.firstName} {item.lastName}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">@{item.username}</p>
                      <StatusBadge label={roleLabel(item.role)} tone={roleTone(item.role)} className="mt-1" />
                    </div>
                  </td>
                  <td className="max-w-[200px] truncate px-4 py-3 text-sm text-gray-600 dark:text-gray-300">{item.email}</td>
                  <td className="max-w-[150px] truncate px-4 py-3 text-sm text-gray-600 dark:text-gray-300">{item.mobile}</td>
                  <td className="px-4 py-3">
                    <StatusBadge label={roleLabel(item.role)} tone={roleTone(item.role)} />
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 text-sm text-gray-500 dark:text-gray-400 text-right">
                    {item.createdAt ? new Date(item.createdAt).toLocaleDateString() : '—'}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex gap-1.5 justify-end">
                      <IconButton label="View" onClick={() => handleView(item.id)}>
                        <Eye className="h-4 w-4" />
                      </IconButton>
                      <IconButton label="Edit" onClick={() => handleEdit(item)}>
                        <UserCog className="h-4 w-4" />
                      </IconButton>
                      <IconButton label="Delete" onClick={() => { setDeleteTargetId(item.id); setDeleteModalOpen(true); }}>
                        <Trash2 className="h-4 w-4 text-red-500" />
                      </IconButton>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </AdminTableShell>
          {items.length === 0 && (
            <EmptyState
              title="No users found"
              body={hasFilters ? 'No users match your filters.' : 'No users have been registered yet.'}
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

      {/* Add User Modal */}
      {addModalOpen && (
      <div
        className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/60 backdrop-blur-xs p-0 sm:p-4 md:p-6 transition-opacity"
        role="dialog"
        aria-modal="true"
        aria-label="Add new user"
        onClick={() => setAddModalOpen(false)}
      >
        <div
          className="w-full max-w-md flex flex-col max-h-[92vh] sm:max-h-[90vh] overflow-hidden rounded-t-2xl sm:rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-2xl p-0!"
          onClick={(e: React.MouseEvent) => e.stopPropagation()}
        >
          <div className="shrink-0 flex items-start justify-between gap-4 px-4 py-4 sm:px-6 sm:py-5 border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900">
            <div className="min-w-0 flex-1">
              <h2 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white tracking-tight truncate">Add New User</h2>
              <p className="mt-1 text-xs sm:text-sm text-gray-500 dark:text-gray-400">Create a new user account and assign a role.</p>
            </div>
            <button
              onClick={() => setAddModalOpen(false)}
              className="shrink-0 rounded-xl p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-800 dark:hover:bg-gray-800 dark:hover:text-gray-100 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500"
              aria-label="Close add user"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto px-4 py-5 sm:px-6 sm:py-6 space-y-4">
            <form onSubmit={(e) => { e.preventDefault(); handleAddSubmit(); }} className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <FieldLabel htmlFor="add-firstName">First Name *</FieldLabel>
                  <AdminInput
                    id="add-firstName"
                    value={addForm.firstName}
                    onChange={(e) => handleAddFieldChange('firstName', e.target.value)}
                    placeholder="Akash"
                    maxLength={51}
                  />
                  {addErrors.firstName && <p className="mt-1 text-xs text-red-600">{addErrors.firstName}</p>}
                </div>
                <div>
                  <FieldLabel htmlFor="add-lastName">Last Name *</FieldLabel>
                  <AdminInput
                    id="add-lastName"
                    value={addForm.lastName}
                    onChange={(e) => handleAddFieldChange('lastName', e.target.value)}
                    placeholder="Raikwar"
                    maxLength={51}
                  />
                  {addErrors.lastName && <p className="mt-1 text-xs text-red-600">{addErrors.lastName}</p>}
                </div>
              </div>
              <div>
                <FieldLabel htmlFor="add-username">Username *</FieldLabel>
                <AdminInput
                  id="add-username"
                  value={addForm.username}
                  onChange={(e) => handleAddFieldChange('username', e.target.value)}
                  placeholder="akashraikwar763"
                  maxLength={31}
                />
                {addErrors.username && <p className="mt-1 text-xs text-red-600">{addErrors.username}</p>}
              </div>
              <div>
                <FieldLabel htmlFor="add-email">Email Address *</FieldLabel>
                <AdminInput
                  id="add-email"
                  type="email"
                  value={addForm.email}
                  onChange={(e) => handleAddFieldChange('email', e.target.value)}
                  placeholder="admin@sosapient.in"
                  maxLength={161}
                />
                {addErrors.email && <p className="mt-1 text-xs text-red-600">{addErrors.email}</p>}
              </div>
              <div>
                <FieldLabel htmlFor="add-mobile">Mobile Number *</FieldLabel>
                <AdminInput
                  id="add-mobile"
                  value={addForm.mobile}
                  onChange={(e) => handleAddFieldChange('mobile', e.target.value)}
                  placeholder="+91 9685533878"
                  maxLength={21}
                />
                {addErrors.mobile && <p className="mt-1 text-xs text-red-600">{addErrors.mobile}</p>}
              </div>
              <div>
                <FieldLabel htmlFor="add-role">Role *</FieldLabel>
                <AdminSelect
                  id="add-role"
                  value={addForm.role}
                  onChange={(e) => handleAddFieldChange('role', e.target.value as Role)}
                >
                  <option value="USER">User</option>
                  <option value="MANAGER">Manager</option>
                  <option value="ADMIN">Admin</option>
                </AdminSelect>
                {addErrors.role && <p className="mt-1 text-xs text-red-600">{addErrors.role}</p>}
              </div>
              <div>
                <FieldLabel htmlFor="add-password">Password *</FieldLabel>
                <AdminInput
                  id="add-password"
                  type="password"
                  value={addForm.password}
                  onChange={(e) => handleAddFieldChange('password', e.target.value)}
                  placeholder="••••••••"
                  maxLength={129}
                />
                {addErrors.password && <p className="mt-1 text-xs text-red-600">{addErrors.password}</p>}
              </div>
              <div>
                <FieldLabel htmlFor="add-confirmPassword">Confirm Password *</FieldLabel>
                <AdminInput
                  id="add-confirmPassword"
                  type="password"
                  value={addForm.confirmPassword}
                  onChange={(e) => handleAddFieldChange('confirmPassword', e.target.value)}
                  placeholder="••••••••"
                  maxLength={129}
                />
                {addErrors.confirmPassword && <p className="mt-1 text-xs text-red-600">{addErrors.confirmPassword}</p>}
              </div>
              <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
                <SecondaryButton type="button" onClick={(e) => { e.stopPropagation(); setAddModalOpen(false); }}>Cancel</SecondaryButton>
                <PrimaryButton type="submit" disabled={modalBusy}>
                  {modalBusy ? 'Creating…' : 'Create User'}
                </PrimaryButton>
              </div>
            </form>
          </div>
        </div>
      </div>
      )}

      {/* View User Modal */}
      {viewModalOpen && (
      <div
        className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/60 backdrop-blur-xs p-0 sm:p-4 md:p-6 transition-opacity"
        role="dialog"
        aria-modal="true"
        aria-label="User details"
        onClick={() => setViewModalOpen(false)}
      >
        <div
          className="w-full max-w-4xl flex flex-col max-h-[92vh] sm:max-h-[90vh] overflow-hidden rounded-t-2xl sm:rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-2xl p-0!"
          onClick={(e: React.MouseEvent) => e.stopPropagation()}
        >
          <div className="shrink-0 flex items-start justify-between gap-4 px-4 py-4 sm:px-6 sm:py-5 border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900">
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                {selectedUser && (
                  <>
                    <h2 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white tracking-tight truncate">
                      {selectedUser.firstName} {selectedUser.lastName}
                    </h2>
                    <StatusBadge label={roleLabel(selectedUser.role)} tone={roleTone(selectedUser.role)} />
                  </>
                )}
              </div>
              <p className="mt-1 text-xs sm:text-sm text-gray-500 dark:text-gray-400 flex flex-wrap items-center gap-x-2 gap-y-1">
                <span>User Details</span>
                <span className="hidden sm:inline text-gray-300 dark:text-gray-700">•</span>
                <span className="font-mono text-xs bg-gray-100 dark:bg-gray-800 px-2 py-0.5 rounded text-gray-700 dark:text-gray-300 break-all">
                  ID: {selectedUser?.id}
                </span>
              </p>
            </div>
            <button
              onClick={() => setViewModalOpen(false)}
              className="shrink-0 rounded-xl p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-800 dark:hover:bg-gray-800 dark:hover:text-gray-100 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500"
              aria-label="Close user details"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto px-4 py-5 sm:px-6 sm:py-6 space-y-8">
            {selectedUser && (
              <>
                <section className="space-y-3.5">
                  <div className="flex items-center gap-2.5 pb-2 border-b border-gray-200 dark:border-gray-800">
                    <div className="p-1.5 rounded-lg bg-primary-50 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400">
                      <UserIcon className="w-4 h-4 sm:w-5 sm:h-5" />
                    </div>
                    <h3 className="text-xs sm:text-sm font-bold text-gray-900 dark:text-white uppercase tracking-wider">
                      Profile Information
                    </h3>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
                    <div className="bg-gray-50/80 dark:bg-gray-800/40 border border-gray-200/70 dark:border-gray-800 p-3.5 sm:p-4 rounded-xl">
                      <p className="text-[11px] font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-1">
                        Full Name
                      </p>
                      <p className="text-sm font-medium text-gray-900 dark:text-white break-words">
                        {selectedUser.firstName} {selectedUser.lastName}
                      </p>
                    </div>
                    <div className="bg-gray-50/80 dark:bg-gray-800/40 border border-gray-200/70 dark:border-gray-800 p-3.5 sm:p-4 rounded-xl">
                      <p className="text-[11px] font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-1">
                        Email Address
                      </p>
                      <p className="flex items-center gap-2 text-sm text-gray-900 dark:text-white break-all">
                        <Mail className="w-4 h-4 shrink-0 text-gray-400 dark:text-gray-500" />
                        <span>{selectedUser.email}</span>
                      </p>
                    </div>
                    <div className="bg-gray-50/80 dark:bg-gray-800/40 border border-gray-200/70 dark:border-gray-800 p-3.5 sm:p-4 rounded-xl">
                      <p className="text-[11px] font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-1">
                        Mobile Number
                      </p>
                      <p className="flex items-center gap-2 text-sm text-gray-900 dark:text-white">
                        <Phone className="w-4 h-4 shrink-0 text-gray-400 dark:text-gray-500" />
                        <span>{selectedUser.mobile}</span>
                      </p>
                    </div>
                    <div className="bg-gray-50/80 dark:bg-gray-800/40 border border-gray-200/70 dark:border-gray-800 p-3.5 sm:p-4 rounded-xl">
                      <p className="text-[11px] font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-1">
                        Username
                      </p>
                      <p className="text-sm font-medium text-gray-900 dark:text-white break-all">
                        @{selectedUser.username}
                      </p>
                    </div>
                    <div className="bg-gray-50/80 dark:bg-gray-800/40 border border-gray-200/70 dark:border-gray-800 p-3.5 sm:p-4 rounded-xl sm:col-span-2 lg:col-span-2">
                      <p className="text-[11px] font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-1">
                        Role
                      </p>
                      <p className="flex items-center gap-2 text-sm font-medium">
                        <StatusBadge label={roleLabel(selectedUser.role)} tone={roleTone(selectedUser.role)} />
                      </p>
                    </div>
                    <div className="bg-gray-50/80 dark:bg-gray-800/40 border border-gray-200/70 dark:border-gray-800 p-3.5 sm:p-4 rounded-xl col-span-1 sm:col-span-2 lg:col-span-3">
                      <p className="text-[11px] font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-1">
                        Registered At
                      </p>
                      <p className="text-sm text-gray-900 dark:text-white break-words">
                        {selectedUser.createdAt ? new Date(selectedUser.createdAt).toLocaleString() : 'N/A'}
                      </p>
                    </div>
                    <div className="bg-gray-50/80 dark:bg-gray-800/40 border border-gray-200/70 dark:border-gray-800 p-3.5 sm:p-4 rounded-xl">
                      <p className="text-[11px] font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-1">
                        Last Updated
                      </p>
                      <p className="text-sm text-gray-900 dark:text-white break-words">
                        {selectedUser.updatedAt ? new Date(selectedUser.updatedAt).toLocaleString() : 'N/A'}
                      </p>
                    </div>
                  </div>
                </section>
              </>
            )}
          </div>
          <div className="shrink-0 px-4 py-3.5 sm:px-6 sm:py-4 border-t border-gray-200 dark:border-gray-800 bg-gray-50/90 dark:bg-gray-900/95 flex items-center justify-end">
            <SecondaryButton onClick={(e) => { e.stopPropagation(); setViewModalOpen(false); }}>Close</SecondaryButton>
          </div>
        </div>
      </div>
      )}

      {/* Edit User Modal */}
      {editModalOpen && (
      <div
        className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/60 backdrop-blur-xs p-0 sm:p-4 md:p-6 transition-opacity"
        role="dialog"
        aria-modal="true"
        aria-label="Edit user"
        onClick={closeEditModal}
      >
        <div
          className="w-full max-w-md flex flex-col max-h-[92vh] sm:max-h-[90vh] overflow-hidden rounded-t-2xl sm:rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-2xl p-0!"
          onClick={(e: React.MouseEvent) => e.stopPropagation()}
          key={selectedUser?.id || 'edit-modal'}
        >
          <div className="shrink-0 flex items-start justify-between gap-4 px-4 py-4 sm:px-6 sm:py-5 border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900">
            <div className="min-w-0 flex-1">
              <h2 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white tracking-tight truncate">Edit User</h2>
              <p className="mt-1 text-xs sm:text-sm text-gray-500 dark:text-gray-400">
                Update user details. Leave password blank to keep the current password unchanged.
              </p>
            </div>
            <button
              onClick={(e) => { e.stopPropagation(); closeEditModal(); }}
              className="shrink-0 rounded-xl p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-800 dark:hover:bg-gray-800 dark:hover:text-gray-100 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500"
              aria-label="Close edit user"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto px-4 py-5 sm:px-6 sm:py-6 space-y-4">
            <form onSubmit={(e) => { e.preventDefault(); handleEditSubmit(); }} className="space-y-4">
              {selectedUser && (
                <div className="bg-gray-50/80 dark:bg-gray-800/40 border border-gray-200/70 dark:border-gray-800 p-3.5 sm:p-4 rounded-xl">
                  <p className="text-[11px] font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-1">
                    Editing
                  </p>
                  <p className="text-sm font-medium text-gray-900 dark:text-white break-words">
                    {selectedUser.firstName} {selectedUser.lastName} ({selectedUser.email})
                  </p>
                </div>
              )}
              <div>
                <FieldLabel htmlFor="edit-firstName">First Name *</FieldLabel>
                <AdminInput
                  id="edit-firstName"
                  value={editForm.firstName || ''}
                  onChange={(e) => setEditForm((prev) => ({ ...prev, firstName: e.target.value }))}
                  maxLength={51}
                />
                {editErrors.firstName && <p className="mt-1 text-xs text-red-600">{editErrors.firstName}</p>}
              </div>
              <div>
                <FieldLabel htmlFor="edit-lastName">Last Name *</FieldLabel>
                <AdminInput
                  id="edit-lastName"
                  value={editForm.lastName || ''}
                  onChange={(e) => setEditForm((prev) => ({ ...prev, lastName: e.target.value }))}
                  maxLength={51}
                />
                {editErrors.lastName && <p className="mt-1 text-xs text-red-600">{editErrors.lastName}</p>}
              </div>
              <div>
                <FieldLabel htmlFor="edit-username">Username</FieldLabel>
                <AdminInput
                  id="edit-username"
                  value={editForm.username || ''}
                  onChange={(e) => setEditForm((prev) => ({ ...prev, username: e.target.value }))}
                  maxLength={31}
                />
                {editErrors.username && <p className="mt-1 text-xs text-red-600">{editErrors.username}</p>}
              </div>
              <div>
                <FieldLabel htmlFor="edit-email">Email Address</FieldLabel>
                <AdminInput
                  id="edit-email"
                  type="email"
                  value={editForm.email || ''}
                  onChange={(e) => setEditForm((prev) => ({ ...prev, email: e.target.value }))}
                  maxLength={161}
                />
                {editErrors.email && <p className="mt-1 text-xs text-red-600">{editErrors.email}</p>}
              </div>
              <div>
                <FieldLabel htmlFor="edit-mobile">Mobile Number</FieldLabel>
                <AdminInput
                  id="edit-mobile"
                  value={editForm.mobile || ''}
                  onChange={(e) => setEditForm((prev) => ({ ...prev, mobile: e.target.value }))}
                  maxLength={21}
                />
                {editErrors.mobile && <p className="mt-1 text-xs text-red-600">{editErrors.mobile}</p>}
              </div>
              <div>
                <FieldLabel htmlFor="edit-role">Role</FieldLabel>
                <AdminSelect
                  id="edit-role"
                  value={editForm.role || 'USER'}
                  onChange={(e) => setEditForm((prev) => ({ ...prev, role: e.target.value as Role }))}
                >
                  <option value="USER">User</option>
                  <option value="MANAGER">Manager</option>
                  <option value="ADMIN">Admin</option>
                </AdminSelect>
                {editErrors.role && <p className="mt-1 text-xs text-red-600">{editErrors.role}</p>}
              </div>
              <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
                <SecondaryButton type="button" onClick={(e) => { e.stopPropagation(); closeEditModal(); }}>Cancel</SecondaryButton>
                <PrimaryButton type="submit" disabled={modalBusy}>
                  {modalBusy ? 'Saving…' : 'Save Changes'}
                </PrimaryButton>
              </div>
            </form>
          </div>
        </div>
      </div>
      )}

      {/* Delete Confirm Dialog */}
      <ConfirmDialog
        open={deleteModalOpen}
        title="Delete User"
        body={deleteTargetId ? `Are you sure you want to delete this user? This action cannot be undone.` : 'Select a user to delete.'}
        confirmLabel="Delete User"
        busy={modalBusy}
        onCancel={() => { setDeleteTargetId(null); setDeleteModalOpen(false); }}
        onConfirm={handleDeleteConfirm}
      />
    </div>
  );
};

export default UserManagementPage;
