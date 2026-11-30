
import React from 'react';
import { ShieldAlert, RefreshCw, ArrowLeft, LockKeyhole } from 'lucide-react';
import {
  ContentCard,
  PrimaryButton,
  SecondaryButton,
} from './ui';

interface AccessDeniedProps {
  sectionName: string;
  onBack: () => void;
}

const AccessDenied: React.FC<AccessDeniedProps> = ({
  sectionName,
  onBack,
}) => {
  const handleRefresh = () => {
    window.location.reload();
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-gradient-to-br from-slate-50 via-white to-red-50/40 dark:from-gray-950 dark:via-gray-900 dark:to-red-950/10 px-4 py-10 sm:px-6 lg:px-8">

      <div className="w-full max-w-3xl mx-auto">
        <ContentCard className="w-full overflow-hidden rounded-2xl border border-gray-200/80 bg-white p-6 shadow-xl shadow-gray-200/40 dark:border-gray-700 dark:bg-gray-900 dark:shadow-black/20 sm:p-10 lg:p-14">

          <div className="flex flex-col items-center text-center">

            {/* Error Icon */}
            <div className="relative mb-8">
              <div className="absolute inset-0 rounded-full bg-red-200/40 blur-2xl dark:bg-red-500/10" />

              <div className="relative flex h-24 w-24 items-center justify-center rounded-full border border-red-100 bg-red-50 text-red-500 dark:border-red-900/50 dark:bg-red-950/50 dark:text-red-400 sm:h-28 sm:w-28">
                <ShieldAlert className="h-12 w-12 sm:h-14 sm:w-14" />
              </div>

              <div className="absolute -bottom-1 -right-1 flex h-9 w-9 items-center justify-center rounded-full border-4 border-white bg-red-500 text-white dark:border-gray-900">
                <LockKeyhole className="h-4 w-4" />
              </div>
            </div>

            {/* Error Content */}
            <div className="mb-8 max-w-xl">
              <span className="mb-4 inline-flex items-center rounded-full border border-red-200 bg-red-50 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-red-600 dark:border-red-900/50 dark:bg-red-950/40 dark:text-red-400">
                Error 403 · Forbidden
              </span>

              <h1 className="mb-4 text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl lg:text-5xl">
                Access Denied
              </h1>

              <p className="text-sm leading-7 text-gray-600 dark:text-gray-400 sm:text-base">
                Sorry, you don't have permission to access this{' '}
                <span className="font-semibold text-gray-900 dark:text-gray-200">
                  {sectionName}
                </span>.
                Please contact your administrator to request access.
              </p>
            </div>

            {/* Divider */}
            <div className="mb-8 h-px w-full max-w-md bg-gray-200 dark:bg-gray-700" />

            {/* Action Buttons */}
            <div className="flex w-full max-w-md flex-col gap-3 sm:flex-row sm:justify-center">
              <SecondaryButton
                onClick={onBack}
                className="flex w-full items-center justify-center gap-2 sm:w-auto"
              >
                <ArrowLeft className="h-4 w-4" />
                Back to Dashboard
              </SecondaryButton>

              <PrimaryButton
                onClick={handleRefresh}
                className="flex w-full items-center justify-center gap-2 sm:w-auto"
              >
                <RefreshCw className="h-4 w-4" />
                Refresh Page
              </PrimaryButton>
            </div>

            {/* Footer Message */}
            <p className="mt-8 text-xs text-gray-400 dark:text-gray-500">
              If you believe this is a mistake, please contact your system administrator.
            </p>

          </div>
        </ContentCard>

        {/* Bottom Branding */}
        <p className="mt-6 text-center text-xs text-gray-400 dark:text-gray-600">
          Protected Area · Secure Access Control
        </p>
      </div>
    </div>
  );
};

export default AccessDenied;
