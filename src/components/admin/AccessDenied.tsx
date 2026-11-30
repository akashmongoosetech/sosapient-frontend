import React from 'react';
import { Shield, RefreshCw } from 'lucide-react';
import { ContentCard, PageHeader, PrimaryButton, SecondaryButton } from './ui';

interface AccessDeniedProps {
  sectionName: string;
  onBack: () => void;
}

const AccessDenied: React.FC<AccessDeniedProps> = ({ sectionName, onBack }) => (
  <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4 sm:px-6 lg:px-8">
    <ContentCard className="max-w-sm w-full p-8 sm:p-10">
      <div className="text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-red-50 text-red-500 dark:bg-red-900/30 dark:text-red-400 mx-auto mb-4">
          <Shield className="h-8 w-8" />
        </div>
        <PageHeader
          title="Access Denied"
          subtitle={`You are not access to this ${sectionName}. Please contact Admin`}
          actions={
            <>
              <SecondaryButton onClick={onBack}>Back to Dashboard</SecondaryButton>
              <PrimaryButton onClick={() => window.location.reload()}>
                <RefreshCw className="h-4 w-4" /> Refresh
              </PrimaryButton>
            </>
          }
        />
      </div>
    </ContentCard>
  </div>
);

export default AccessDenied;
