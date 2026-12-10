/**
 * Extended HRMS page content (added on top of the base product entry in
 * products.ts). Kept in its own data file so the HRMS-only sections can be
 * updated without touching the shared product template or the other seven
 * product pages — every section here renders only when a product has an
 * extension registered (currently: hrms-software).
 *
 * Image placeholders: each visual block carries a stable `id` (hrms-*)
 * rendered by <ProductImagePlaceholder />. To drop in a real screenshot
 * later, replace that placeholder element with an <img> of the same size —
 * no layout changes required.
 */

export interface HrmsFeatureGroup {
  label: string;
  items: string[];
}

export interface HrmsCategory {
  /** Stable image identifier, e.g. hrms-dashboard */
  id: string;
  /** Module name (shown as the small label above the heading) */
  name: string;
  /** Short marketing tag shown as a pill on a few categories */
  badge?: string;
  /** Category heading */
  lead: string;
  /** Short professional description */
  description: string;
  /** Flat feature list (used when there are no sub-groups) */
  features?: string[];
  /** Sub-grouped lists (LMS: admin/employee, Chat: chat/calling) */
  groups?: HrmsFeatureGroup[];
  /** Closing note under the list */
  note?: string;
}

export interface HrmsRole {
  id: string;
  name: string;
  description: string;
  items: string[];
}

export interface HrmsExtension {
  /** Sub-heading inside the Overview section */
  leadTitle: string;
  /** Product introduction paragraphs appended after the existing overview */
  intro: string[];
  /** Key highlights (hero-level highlights, rendered in Overview) */
  highlights: string[];
  /** The 13 complete HRMS feature categories */
  categories: HrmsCategory[];
  /** Role-based access: administrator / management / employee */
  roles: HrmsRole[];
  /** Why choose SoSapient HRMS — six benefits */
  why: { title: string; text: string }[];
  /** Business benefits comparison (area → key benefit) */
  businessBenefits: { area: string; benefit: string }[];
  /** Six-step workflow */
  workflow: { title: string; text: string }[];
  /** Target audience */
  audience: { title: string; text: string }[];
  /** Final CTA extras (existing CTA heading/description/buttons are kept) */
  cta: {
    description: string;
    highlights: string[];
    tagline: string;
    note: string;
  };
}

const HRMS: HrmsExtension = {
  leadTitle: 'Complete Workforce Management, Simplified',
  intro: [
    'SoSapient HRMS is an all-in-one Human Resource Management System designed to help businesses manage their entire workforce and streamline everyday operations from a single platform.',
    'From employee onboarding and department management to attendance tracking, payroll, leave management, performance monitoring, and employee development, SoSapient HRMS provides everything organizations need to manage their people effectively.',
    'The platform goes beyond traditional HR management by combining employee location tracking, project and client management, ticket management, task management, an integrated learning management system, and real-time team communication.',
    'Administrators can manage organizational operations, assign responsibilities, publish learning courses, monitor employee activities, and access detailed reports. Employees can manage their attendance, view assigned tasks, communicate with colleagues, access learning materials, and track their professional development.',
    'Whether you are managing a small team or a growing organization, SoSapient HRMS helps bring your workforce, processes, and productivity together.'
  ],
  highlights: [
    'Complete Employee & HR Management',
    'Live Employee Tracking & Attendance',
    'Payroll, Leave & Performance Management',
    'Project, Client & Task Management',
    'Employee Learning & Development',
    'Real-Time Chat, Audio & Video Calling'
  ],

  categories: [
    {
      id: 'hrms-dashboard',
      name: 'Dashboard & Workforce Overview',
      lead: 'A Centralized Dashboard for Complete Business Visibility',
      description:
        "Get a real-time overview of your organization's workforce, attendance, employee activities, payroll information, and operational performance.",
      features: [
        'Centralized HR dashboard',
        'Employee statistics and workforce overview',
        'Attendance and leave summaries',
        'Department and team statistics',
        'Payroll overview',
        'Employee activity insights',
        'Project and task progress',
        'Performance analytics',
        'Important notifications and updates'
      ]
    },
    {
      id: 'hrms-employee-management',
      name: 'Employee & User Management',
      lead: 'Manage Your Entire Workforce in One Place',
      description:
        'Maintain employee records, manage user accounts, organize teams, and control access to different areas of the platform.',
      features: [
        'Employee profile management',
        'User account management',
        'Employee onboarding and records',
        'Department assignment',
        'Team management',
        'Role-based access management',
        'Employee information and documents',
        'Employee status management',
        'Centralized employee directory'
      ]
    },
    {
      id: 'hrms-department-management',
      name: 'Department, Team & Account Management',
      lead: 'Organize Your Organization Efficiently',
      description:
        'Create a structured organizational environment where administrators can manage departments, teams, accounts, and employee responsibilities.',
      features: [
        'Department creation and management',
        'Team creation and assignment',
        'Employee allocation',
        'Account management',
        'Team responsibilities',
        'Organizational structure',
        'Department-wise employee overview'
      ]
    },
    {
      id: 'hrms-attendance-tracking',
      name: 'Attendance & Live Employee Tracking',
      badge: 'Key differentiating feature',
      lead: 'Smart Attendance with Real-Time Workforce Visibility',
      description:
        'Monitor employee attendance with selfie-based verification and location tracking. Allow employees to punch in and punch out while recording attendance details and their location.',
      features: [
        'Employee punch-in and punch-out',
        'Live selfie/photo capture',
        'GPS-based location verification',
        'Employee live location tracking',
        'Google Maps integration',
        'Attendance history',
        'Employee attendance records',
        'Location-based attendance monitoring',
        'Attendance reports',
        'Workforce movement visibility'
      ],
      note: 'Keep a clear picture of employee attendance and workforce activity with centralized tracking.'
    },
    {
      id: 'hrms-payroll',
      name: 'Payroll & Holiday Management',
      lead: 'Simplify Payroll and Holiday Administration',
      description:
        'Manage employee payroll information and organizational holidays through a centralized management system.',
      features: [
        'Payroll management',
        'Employee salary records',
        'Payroll information overview',
        'Holiday calendar management',
        'Holiday creation and updates',
        'Employee holiday visibility',
        'Payroll-related reports'
      ]
    },
    {
      id: 'hrms-leave-management',
      name: 'Leave Management',
      lead: 'Make Employee Leave Management Easier',
      description:
        'Simplify the leave process with organized leave records, employee leave requests, and centralized administration.',
      features: [
        'Employee leave management',
        'Leave request submission',
        'Leave approval and rejection',
        'Leave history',
        'Leave status tracking',
        'Leave records and reporting',
        'Centralized leave administration'
      ]
    },
    {
      id: 'hrms-employee-activities',
      name: 'Employee Activities, Events & Reports',
      lead: 'Stay Informed About Workforce Activities',
      description:
        'Monitor employee activities, organize company events, and generate reports to understand workforce engagement and operational performance.',
      features: [
        'Employee activity management',
        'Employee activity records',
        'Company events management',
        'Employee event participation',
        'Employee reports',
        'Activity history',
        'Workforce statistics',
        'Centralized reporting'
      ]
    },
    {
      id: 'hrms-performance',
      name: 'Performance Management',
      lead: 'Measure Performance and Encourage Growth',
      description:
        'Track employee performance, understand progress, and help teams improve their productivity through structured performance management.',
      features: [
        'Employee performance management',
        'Performance records',
        'Employee progress tracking',
        'Performance monitoring',
        'Employee growth insights',
        'Performance-related reporting'
      ]
    },
    {
      id: 'hrms-project-management',
      name: 'Client & Project Management',
      lead: 'Connect Employee Operations with Business Projects',
      description:
        'Manage clients, organize projects, assign responsibilities, and monitor project progress without switching between multiple platforms.',
      features: [
        'Client management',
        'Client information and records',
        'Project creation and management',
        'Project assignments',
        'Employee project allocation',
        'Project progress tracking',
        'Project-related activities',
        'Centralized project overview'
      ]
    },
    {
      id: 'hrms-ticket-management',
      name: 'Ticket & To-Do Management',
      lead: 'Organize Work and Improve Team Productivity',
      description:
        'Keep daily work organized with structured ticket and task management. Assign responsibilities, monitor progress, and maintain visibility across teams.',
      features: [
        'Ticket creation and management',
        'Ticket assignment',
        'To-do list management',
        'Task allocation',
        'Task status tracking',
        'Employee task visibility',
        'Work progress monitoring',
        'Centralized task organization'
      ]
    },
    {
      id: 'hrms-learning-management',
      name: 'Learning Management System (LMS)',
      badge: 'Employee development',
      lead: 'Empower Employees Through Continuous Learning',
      description:
        'Build a learning-focused organization with an integrated Learning Management System. Administrators can create and publish courses, while employees can access learning materials and improve their professional skills directly from the HRMS platform.',
      groups: [
        {
          label: 'Admin Features',
          items: [
            'Create and manage courses',
            'Add learning materials',
            'Upload course content',
            'Publish and update courses',
            'Manage employee learning resources',
            'Organize training content'
          ]
        },
        {
          label: 'Employee Features',
          items: [
            'Access available courses',
            'View learning materials',
            'Learn at their own pace',
            'Access assigned training resources',
            'Improve professional knowledge',
            'Support continuous skill development'
          ]
        }
      ]
    },
    {
      id: 'hrms-chat-communication',
      name: 'Real-Time Chat & Communication',
      lead: 'Connect Your Entire Team Through One Communication Platform',
      description:
        'Enable seamless communication between administrators, management, and employees with an integrated real-time messaging and calling system.',
      groups: [
        {
          label: 'Chat Features',
          items: [
            'One-to-one employee messaging',
            'Management-to-employee communication',
            'Group conversations',
            'Real-time messaging',
            'Image sharing',
            'File and document sharing',
            'Audio message sharing',
            'Video sharing',
            'Online status visibility',
            'Communication history'
          ]
        },
        {
          label: 'Audio & Video Calling',
          items: [
            'Real-time audio calls',
            'Video calling',
            'Direct employee-to-employee calls',
            'Management and employee calling',
            'Live communication',
            'Integrated calling experience'
          ]
        }
      ],
      note: 'Bring conversations, collaboration, and communication together inside your HRMS.'
    },
    {
      id: 'hrms-blog',
      name: 'Company Blog & Knowledge Sharing',
      lead: 'Share Company Updates, Insights & Knowledge',
      description:
        'Provide a dedicated blog section where organizations can publish company news, announcements, professional insights, and useful knowledge resources.',
      features: [
        'Blog creation and management',
        'Article publishing',
        'Content updates',
        'Company announcements',
        'Knowledge sharing',
        'Centralized blog management'
      ]
    }
  ],

  roles: [
    {
      id: 'hrms-role-administrator',
      name: 'Administrator',
      description: 'Manage organizational operations and control platform settings.',
      items: [
        'Manage users, employees, and departments.',
        'Manage payroll, holidays, and leave.',
        'Monitor attendance and employee activities.',
        'Manage clients, projects, tickets, and tasks.',
        'Create and publish learning courses.',
        'Manage communication and blog content.'
      ]
    },
    {
      id: 'hrms-role-management',
      name: 'Management',
      description: 'Coordinate teams and monitor assigned organizational responsibilities.',
      items: [
        'Manage assigned teams and employees.',
        'Monitor team attendance and activities.',
        'Coordinate projects and tasks.',
        'Review employee progress.',
        'Communicate with employees.'
      ]
    },
    {
      id: 'hrms-role-employee',
      name: 'Employee',
      description: 'Access daily work, attendance, communication, and development tools.',
      items: [
        'View personal dashboard and profile.',
        'Punch in and punch out with selfie and location.',
        'Access attendance and leave records.',
        'Manage assigned projects and tasks.',
        'Communicate through chat and calls.',
        'Access learning courses and materials.',
        'View company events and blogs.'
      ]
    }
  ],

  why: [
    {
      title: 'One Unified Platform',
      text: 'Manage HR, attendance, payroll, projects, communication, and employee learning from one centralized system.'
    },
    {
      title: 'Improved Workforce Visibility',
      text: 'Get insights into employee attendance, activities, locations, and performance.'
    },
    {
      title: 'Simplified HR Operations',
      text: 'Reduce repetitive administrative work through organized and centralized HR processes.'
    },
    {
      title: 'Better Team Collaboration',
      text: 'Connect employees and management through real-time messaging, file sharing, audio calls, and video calls.'
    },
    {
      title: 'Employee Development',
      text: 'Encourage continuous learning through an integrated learning management system.'
    },
    {
      title: 'Better Business Organization',
      text: 'Manage clients, projects, tickets, and tasks while keeping your teams aligned with business objectives.'
    }
  ],

  businessBenefits: [
    { area: 'HR Operations', benefit: 'Centralized employee administration' },
    { area: 'Attendance', benefit: 'Verified attendance and location visibility' },
    { area: 'Payroll', benefit: 'Organized salary management' },
    { area: 'Productivity', benefit: 'Better task and project coordination' },
    { area: 'Communication', benefit: 'Faster team collaboration' },
    { area: 'Learning', benefit: 'Continuous employee development' },
    { area: 'Performance', benefit: 'Improved workforce visibility' },
    { area: 'Management', benefit: 'Centralized business insights' }
  ],

  workflow: [
    { title: 'Set Up Your Organization', text: 'Create users, departments, teams, and employee accounts.' },
    { title: 'Manage Your Workforce', text: 'Organize employee information, attendance, holidays, payroll, and leaves.' },
    { title: 'Track Daily Operations', text: 'Monitor activities, projects, tasks, and employee performance.' },
    { title: 'Connect Your Teams', text: 'Communicate through chat, file sharing, audio calls, and video calls.' },
    { title: 'Develop Employee Skills', text: 'Create learning courses and provide employees with learning resources.' },
    { title: 'Monitor Progress', text: 'Use statistics, reports, and dashboards to understand organizational performance.' }
  ],

  audience: [
    { title: 'IT & Software Companies', text: 'Manage developers, projects, teams, and employee productivity.' },
    { title: 'Corporate Organizations', text: 'Organize HR operations, payroll, attendance, and departments.' },
    { title: 'Startups & Growing Businesses', text: 'Build structured workforce management as your business grows.' },
    { title: 'Field & Distributed Teams', text: 'Manage attendance and workforce location visibility.' }
  ],

  cta: {
    description:
      'Bring HR management, employee tracking, attendance, payroll, projects, communication, and employee learning together with SoSapient HRMS.',
    highlights: ['HR Management', 'Live Tracking', 'Team Collaboration', 'Employee Learning'],
    tagline: 'Manage Smarter. Work Better. Grow Together.',
    note: 'Request a Personalized Demo Today.'
  }
};

const EXTENSIONS: Record<string, HrmsExtension> = {
  'hrms-software': HRMS
};

/** Returns the page extension for a product slug, if one exists. */
export const productExtension = (slug?: string): HrmsExtension | undefined =>
  slug ? EXTENSIONS[slug] : undefined;

export default EXTENSIONS;
