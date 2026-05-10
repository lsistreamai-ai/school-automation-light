export interface WorkflowNode {
  id: string;
  type: 'trigger' | 'action' | 'logic';
  label: string;
  icon: string;
}

export interface WorkflowConnection {
  from: string;
  to: string;
}

export interface Workflow {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: 'teaching' | 'admin' | 'student' | 'parent' | 'assessment';
  nodes: WorkflowNode[];
  connections: WorkflowConnection[];
  demoSteps: string[];
  demoOutput: string[];
  trigger: string;
}

export const workflows: Workflow[] = [
  // === TEACHING WORKFLOWS ===
  {
    id: '1',
    slug: 'instant-grading',
    title: 'Instant Paper Grading',
    description: 'Snap a photo of student work → AI grades it → Record in gradebook',
    category: 'teaching',
    trigger: 'Photo',
    nodes: [
      { id: 'photo', type: 'trigger', label: 'Photo Upload', icon: 'Camera' },
      { id: 'ocr', type: 'action', label: 'OCR Extract', icon: 'FileText' },
      { id: 'ai', type: 'action', label: 'AI Grading', icon: 'Sparkles' },
      { id: 'record', type: 'action', label: 'Update Gradebook', icon: 'Table' },
      { id: 'feedback', type: 'action', label: 'Generate Feedback', icon: 'MessageCircle' },
    ],
    connections: [
      { from: 'photo', to: 'ocr' },
      { from: 'ocr', to: 'ai' },
      { from: 'ai', to: 'record' },
      { from: 'ai', to: 'feedback' },
    ],
    demoSteps: [
      'Photo received: 30 student worksheets',
      'Extracting answers with OCR...',
      'AI grading against answer key...',
      'Scoring: 28/30 correct average',
      'Recording to gradebook...',
    ],
    demoOutput: [
      '✅ Graded: 30 papers in 45 seconds',
      '📊 Class average: 87%',
      '📝 Individual feedback generated',
      '📈 Gradebook updated automatically',
    ],
  },
  {
    id: '2',
    slug: 'lesson-plan-generator',
    title: 'Lesson Plan Generator',
    description: 'Enter topic → Generate complete lesson plan with materials',
    category: 'teaching',
    trigger: 'Form',
    nodes: [
      { id: 'form', type: 'trigger', label: 'Topic Input', icon: 'FileInput' },
      { id: 'curriculum', type: 'action', label: 'Check Curriculum', icon: 'Book' },
      { id: 'ai', type: 'action', label: 'Generate Plan', icon: 'Sparkles' },
      { id: 'materials', type: 'action', label: 'Create Materials', icon: 'Folder' },
      { id: 'share', type: 'action', label: 'Share to Drive', icon: 'Cloud' },
    ],
    connections: [
      { from: 'form', to: 'curriculum' },
      { from: 'curriculum', to: 'ai' },
      { from: 'ai', to: 'materials' },
      { from: 'materials', to: 'share' },
    ],
    demoSteps: [
      'Topic: Photosynthesis (S3 Biology)',
      'Checking EDB curriculum alignment...',
      'Generating 45-minute lesson plan...',
      'Creating worksheets, slides, quiz...',
    ],
    demoOutput: [
      '📋 Lesson plan: 45 mins, 3 activities',
      '📄 Worksheet: 10 questions (PDF)',
      '📊 Slides: 12 slides (PPTX)',
      '✅ All saved to lesson library',
    ],
  },

  // === ADMIN WORKFLOWS ===
  {
    id: '3',
    slug: 'attendance-automation',
    title: 'Smart Attendance Tracker',
    description: 'Check-in via app → Auto-mark attendance → Alert parents of absence',
    category: 'admin',
    trigger: 'App',
    nodes: [
      { id: 'app', type: 'trigger', label: 'Student Check-in', icon: 'Smartphone' },
      { id: 'record', type: 'action', label: 'Mark Present', icon: 'CheckCircle' },
      { id: 'check', type: 'logic', label: 'Check Absence', icon: 'AlertTriangle' },
      { id: 'parent', type: 'action', label: 'Alert Parent', icon: 'Mail' },
      { id: 'report', type: 'action', label: 'Daily Report', icon: 'FileText' },
    ],
    connections: [
      { from: 'app', to: 'record' },
      { from: 'record', to: 'check' },
      { from: 'check', to: 'parent' },
      { from: 'check', to: 'report' },
    ],
    demoSteps: [
      '8:00 AM: Students checking in...',
      '28 of 30 students marked present',
      '2 students absent detected',
      'Sending alerts to parents...',
    ],
    demoOutput: [
      '✅ 28 present, 2 absent',
      '✉️ SMS sent to 2 parents',
      '📊 Attendance: 93.3%',
      '📋 Report saved to admin portal',
    ],
  },
  {
    id: '4',
    slug: 'auto-report-cards',
    title: 'Auto Report Card Generation',
    description: 'Pull grades → Generate personalized report cards → Email parents',
    category: 'admin',
    trigger: 'Schedule',
    nodes: [
      { id: 'schedule', type: 'trigger', label: 'End of Term', icon: 'Calendar' },
      { id: 'fetch', type: 'action', label: 'Pull Grades', icon: 'Table' },
      { id: 'ai', type: 'action', label: 'Generate Comments', icon: 'Sparkles' },
      { id: 'pdf', type: 'action', label: 'Create PDF', icon: 'FileText' },
      { id: 'email', type: 'action', label: 'Email Parents', icon: 'Mail' },
    ],
    connections: [
      { from: 'schedule', to: 'fetch' },
      { from: 'fetch', to: 'ai' },
      { from: 'ai', to: 'pdf' },
      { from: 'pdf', to: 'email' },
    ],
    demoSteps: [
      'Trigger: End of Term 2',
      'Fetching grades for 450 students...',
      'AI generating personalized comments...',
      'Creating PDF report cards...',
      'Emailing to parents...',
    ],
    demoOutput: [
      '📊 Processed: 450 students',
      '✍️ 450 unique comments generated',
      '📄 450 PDFs created',
      '✉️ 450 emails sent to parents',
    ],
  },

  // === STUDENT WORKFLOWS ===
  {
    id: '5',
    slug: 'homework-distribution',
    title: 'Homework Auto-Distribution',
    description: 'Teacher uploads homework → Auto-distribute to students → Track submission',
    category: 'student',
    trigger: 'Upload',
    nodes: [
      { id: 'upload', type: 'trigger', label: 'Homework Upload', icon: 'Upload' },
      { id: 'assign', type: 'action', label: 'Assign to Class', icon: 'Users' },
      { id: 'notify', type: 'action', label: 'Notify Students', icon: 'Bell' },
      { id: 'track', type: 'action', label: 'Track Submission', icon: 'Inbox' },
      { id: 'remind', type: 'action', label: 'Send Reminder', icon: 'Clock' },
    ],
    connections: [
      { from: 'upload', to: 'assign' },
      { from: 'assign', to: 'notify' },
      { from: 'notify', to: 'track' },
      { from: 'track', to: 'remind' },
    ],
    demoSteps: [
      'Homework uploaded: Math Ch 5 Exercises',
      'Assigning to 3B (30 students)...',
      'Sending notifications...',
      'Due date: Friday 5 PM',
      'Tracking submissions...',
    ],
    demoOutput: [
      '📚 Assigned to: 3B (30 students)',
      '🔔 30 notifications sent',
      '📝 Submitted: 18/30 (60%)',
      '⏰ Reminders scheduled for Thursday',
    ],
  },
  {
    id: '6',
    slug: 'dse-practice-generator',
    title: 'DSE Practice Paper Creator',
    description: 'Select topic → Generate DSE-style questions → Auto-answer key',
    category: 'assessment',
    trigger: 'Form',
    nodes: [
      { id: 'form', type: 'trigger', label: 'Topic Selection', icon: 'FileInput' },
      { id: 'db', type: 'action', label: 'Query Database', icon: 'Database' },
      { id: 'ai', type: 'action', label: 'Generate Questions', icon: 'Sparkles' },
      { id: 'answers', type: 'action', label: 'Create Answer Key', icon: 'CheckCircle' },
      { id: 'distribute', type: 'action', label: 'Send to Class', icon: 'Send' },
    ],
    connections: [
      { from: 'form', to: 'db' },
      { from: 'db', to: 'ai' },
      { from: 'ai', to: 'answers' },
      { from: 'answers', to: 'distribute' },
    ],
    demoSteps: [
      'Topic: DSE Chemistry - Electrolysis',
      'Querying question database...',
      'Generating 20 DSE-style questions...',
      'Creating answer key with explanations...',
      'Preparing for distribution...',
    ],
    demoOutput: [
      '📝 Generated: 20 MCQ + 5 structured',
      '✅ Answer key: Complete with explanations',
      '📊 Difficulty: Mixed (40% easy, 40% medium, 20% hard)',
      '📤 Ready for class distribution',
    ],
  },

  // === PARENT WORKFLOWS ===
  {
    id: '7',
    slug: 'parent-updates',
    title: 'Weekly Parent Updates',
    description: 'Auto-generate weekly summary → Email parents with student progress',
    category: 'parent',
    trigger: 'Schedule',
    nodes: [
      { id: 'schedule', type: 'trigger', label: 'Friday 4 PM', icon: 'Calendar' },
      { id: 'fetch', type: 'action', label: 'Fetch Progress', icon: 'Table' },
      { id: 'ai', type: 'action', label: 'Generate Summary', icon: 'Sparkles' },
      { id: 'email', type: 'action', label: 'Email Parents', icon: 'Mail' },
      { id: 'log', type: 'action', label: 'Log Sent', icon: 'Inbox' },
    ],
    connections: [
      { from: 'schedule', to: 'fetch' },
      { from: 'fetch', to: 'ai' },
      { from: 'ai', to: 'email' },
      { from: 'email', to: 'log' },
    ],
    demoSteps: [
      'Friday 4 PM trigger...',
      'Fetching this week\'s progress...',
      'Generating personalized summaries...',
      'Emailing to 450 parents...',
    ],
    demoOutput: [
      '📊 Processed: 450 students',
      '✉️ 450 personalized emails sent',
      '📈 Open rate: 78% (avg)',
      '✅ Logged to communication tracker',
    ],
  },
  {
    id: '8',
    slug: 'behaviour-alerts',
    title: 'Behaviour Alert System',
    description: 'Log behaviour → Auto-notify parents if threshold reached → Track patterns',
    category: 'student',
    trigger: 'Form',
    nodes: [
      { id: 'form', type: 'trigger', label: 'Behaviour Log', icon: 'FileInput' },
      { id: 'check', type: 'logic', label: 'Check Threshold', icon: 'AlertTriangle' },
      { id: 'parent', type: 'action', label: 'Notify Parent', icon: 'Mail' },
      { id: 'counselor', type: 'action', label: 'Alert Counselor', icon: 'User' },
      { id: 'pattern', type: 'action', label: 'Track Pattern', icon: 'TrendingUp' },
    ],
    connections: [
      { from: 'form', to: 'check' },
      { from: 'check', to: 'parent' },
      { from: 'check', to: 'counselor' },
      { from: 'form', to: 'pattern' },
    ],
    demoSteps: [
      'Behaviour logged: Student #1234 - Late',
      'Checking threshold (3 this week)...',
      'Threshold reached (3rd incident)',
      'Notifying parent and counselor...',
    ],
    demoOutput: [
      '⚠️ Alert: 3rd late this week',
      '✉️ Email sent to parent',
      '👨‍🏫 Counselor notified',
      '📊 Pattern tracked: Improvement needed',
    ],
  },

  // === ASSESSMENT WORKFLOWS ===
  {
    id: '9',
    slug: 'exam-scheduling',
    title: 'Exam Schedule Generator',
    description: 'Input subjects → Auto-generate conflict-free exam schedule → Notify all',
    category: 'admin',
    trigger: 'Form',
    nodes: [
      { id: 'form', type: 'trigger', label: 'Exam Parameters', icon: 'FileInput' },
      { id: 'optimize', type: 'action', label: 'Optimize Schedule', icon: 'Calendar' },
      { id: 'check', type: 'logic', label: 'Check Conflicts', icon: 'AlertTriangle' },
      { id: 'publish', type: 'action', label: 'Publish Schedule', icon: 'FileText' },
      { id: 'notify', type: 'action', label: 'Email All', icon: 'Mail' },
    ],
    connections: [
      { from: 'form', to: 'optimize' },
      { from: 'optimize', to: 'check' },
      { from: 'check', to: 'publish' },
      { from: 'publish', to: 'notify' },
    ],
    demoSteps: [
      'Input: 12 subjects, 5 days, 450 students',
      'Optimizing for no conflicts...',
      'Checking room availability...',
      'Generating final schedule...',
      'Publishing and notifying...',
    ],
    demoOutput: [
      '📅 Schedule: 5 days, 3 exam slots/day',
      '✅ No conflicts detected',
      '🏫 Rooms assigned: Hall + 6 classrooms',
      '✉️ Email sent to 450 students + parents',
    ],
  },
  {
    id: '10',
    slug: 'ptc-scheduler',
    title: 'Parent-Teacher Conference Scheduler',
    description: 'Send time slots → Parents book → Auto-schedule → Reminder emails',
    category: 'parent',
    trigger: 'Schedule',
    nodes: [
      { id: 'trigger', type: 'trigger', label: 'PTC Announcement', icon: 'Calendar' },
      { id: 'slots', type: 'action', label: 'Generate Slots', icon: 'Clock' },
      { id: 'booking', type: 'action', label: 'Open Booking', icon: 'FileInput' },
      { id: 'confirm', type: 'action', label: 'Send Confirmations', icon: 'Mail' },
      { id: 'remind', type: 'action', label: 'Day-before Reminder', icon: 'Bell' },
    ],
    connections: [
      { from: 'trigger', to: 'slots' },
      { from: 'slots', to: 'booking' },
      { from: 'booking', to: 'confirm' },
      { from: 'confirm', to: 'remind' },
    ],
    demoSteps: [
      'PTC: March 15-16, 3-6 PM',
      'Generating 96 time slots (15 min each)...',
      'Opening booking portal...',
      'Parents booking...',
      'Sending confirmations...',
    ],
    demoOutput: [
      '📅 Slots: 96 available',
      '✅ Booked: 78 slots (81%)',
      '✉️ Confirmations sent to 78 parents',
      '⏰ Reminders scheduled for March 14',
    ],
  },
];

export const categories = [
  { id: 'all', label: 'All' },
  { id: 'teaching', label: 'Teaching' },
  { id: 'admin', label: 'Admin' },
  { id: 'student', label: 'Students' },
  { id: 'parent', label: 'Parents' },
  { id: 'assessment', label: 'Assessment' },
];
