import { createContext, useContext, useState } from 'react';

const translations = {
  en: {
    loading: 'Loading...',
    // Navigation
    navHome: 'Home', navAbout: 'About', navServices: 'Services', navContact: 'Contact',
    dashboard: 'Dashboard', newScan: 'New Scan', history: 'History',
    userManagement: 'User Management',
    settings: 'Settings', profile: 'Profile', logout: 'Logout', reports: 'Reports',
    myScans: 'My Scans', myReports: 'My Reports',

    // Auth
    signIn: 'Sign In', signUp: 'Sign Up', authEmail: 'Email', authPassword: 'Password',
    fullName: 'Full Name', company: 'Company', confirmPassword: 'Confirm Password',
    dontHaveAccount: "Don't have an account?", alreadyHaveAccount: 'Already have an account?',
    login: 'Login', register: 'Register', getStarted: 'Get Started',

    // Dashboard
    totalScans: 'Total Scans', criticalFindings: 'Critical Findings', highFindings: 'High Findings',
    mediumFindings: 'Medium Findings', lowFindings: 'Low Findings',
    totalUsers: 'Total Users', activeUsers: 'Active Users', pendingStatus: 'Pending',
    recentScans: 'Recent Scans', noScansYet: 'No scans yet. Start a new scan to get started.',
    target: 'Target', tools: 'Tools', scanStatus: 'Status', date: 'Date', actions: 'Actions',
    viewReport: 'View Report', view: 'View', overview: 'Overview', trends: 'Trends',
    templates: 'Templates', scheduled: 'Scheduled', adminDashboard: 'Admin Dashboard',

    // Quick Actions
    allScans: 'All Scans', compare: 'Compare', schedule: 'Schedule', downloadPdf: 'PDF Reports',
    scanType: 'Scan Type', severity: 'Severity', findingsFound: 'Findings Found',

    // New Scan
    enterRepoUrl: 'Enter GitHub Repository URL', or: 'OR',
    acceptedFormats: 'Accepted formats: .zip, .apk, .ipa, .tar.gz',
    selectTools: 'Select Security Tools', startScan: 'Start Scan', creating: 'Creating...',
    selectAtLeastOneTool: 'Select at least one security engine',
    enterGithubUrl: 'Enter a GitHub repository URL',
    selectFile: 'Select a file to upload',
    scanCreateFailed: 'Failed to create scan',
    githubRepo: 'GitHub Repository URL',
    fileUpload: 'File Upload',
    repositoryUrl: 'Repository URL',
    uploadFile: 'Upload File',
    selectScanType: 'Select Scan Type',

    // History
    scanHistory: 'Scan History', allScansTitle: 'All Scans', myScansTitle: 'My Scans',
    noScansFound: 'No scans found', viewDetails: 'View Details', filter: 'Filter', search: 'Search',
    sortBy: 'Sort By', clearFilters: 'Clear Filters', foundScans: 'Found scans',

    // Scan Detail
    scanDetails: 'Scan Details', scanInfo: 'Scan Info', detailedFindings: 'Detailed Findings',
    startedAt: 'Started at', completedAt: 'Completed at', submitted: 'Submitted',
    viewFullReport: 'View Full Report', scanInProgress: 'Scan in progress...',
    rerunScan: 'Re-run Scan', tryAgain: 'Try Again', compareWithPrevious: 'Compare with Previous',
    noVulnerabilities: 'No vulnerabilities found', vulnerabilityDetails: 'Vulnerability Details',
    recommendation: 'Recommendation', fix: 'Fix', file: 'File', line: 'Line', cve: 'CVE',

    // Reports
    vulnerabilityReports: 'Vulnerability Reports', platformReports: 'Platform Reports',
    platformOverview: 'Platform Overview', companies: 'Companies', companyReports: 'Company Reports',
    exportCsv: 'Export CSV', exportJson: 'Export JSON', exportPdf: 'Export PDF',
    totalCriticalFindings: 'Total Critical', platformHealth: 'Platform Health',
    healthGood: 'Good', needsAttention: 'Needs Attention',

    // Contact
    getInTouch: 'Get in Touch', haveQuestions: 'Have questions? We\'d love to hear from you.',
    sendMessage: 'Send us a Message', messageSent: 'Message Sent Successfully!',
    thankYouContact: 'Thank you for contacting us. We\'ll get back to you within 24 hours.',
    backToHome: 'Back to Home', contactUs: 'Contact Us',
    name: 'Name', email: 'Email', subject: 'Subject', message: 'Message', office: 'Office',
    send: 'Send', sending: 'Sending...', yourName: 'Your name', yourEmail: 'your@email.com',
    howCanWeHelp: 'How can we help?', yourMessage: 'Your message...',

    // Home Page
    securityAuditPlatform: 'Security Audit Platform',
    comprehensiveSecurity: 'Comprehensive Security Auditing for Modern Applications',
    zoddDescription: 'Zodd is a professional security orchestration platform that runs your code through multiple security engines. Identify vulnerabilities before the attackers do.',
    startFreeScan: 'Start Free Audit',
    viewServices: 'View Services',
    securityEngines: 'Security Engines',
    accuracy: 'Accuracy',
    monitoring: 'Monitoring',
    securityEnginesDesc: 'Advanced engines for comprehensive vulnerability detection',
    whyChooseZodd: 'Why Choose Zodd?',
    enterpriseGradeSecurity: 'Enterprise-grade security scanning made simple',
    sastDast: 'SAST & DAST',
    sastDastDesc: 'Combined Static and Dynamic analysis for comprehensive coverage',
    lightningFast: 'Lightning Fast',
    lightningFastDesc: 'Parallel scanning using distributed workers for maximum speed',
    detailedReports: 'Detailed Reports',
    detailedReportsDesc: 'Actionable findings with severity levels and remediation steps',
    enterpriseSecurity: 'Enterprise Security',
    enterpriseSecurityDesc: 'Bank-grade security with role-based access control',
    readyToSecure: 'Ready to Secure Your Application?',
    startFirstScan: 'Start your first security scan in minutes. No credit card required.',
    containerScan: 'Container Scan',
    dependencyCheck: 'Dependency Check',
    apiSecurity: 'API Security',
    configAudit: 'Config Audit',
    infrastructure: 'Infrastructure',
    static: 'Static',
    dynamic: 'Dynamic',
    container: 'Container',
    package: 'Package',
    api: 'API',
    runtime: 'Runtime',
    scanningRepository: 'Scanning repository...',
    codeAnalysisComplete: 'Code Analysis',
    dependencyScanComplete: 'Dependency Scan',
    securityAuditComplete: 'Security Audit',
    containerScanRunning: 'Container Scan',
    apiSecurityPending: 'API Security',
    configurationPending: 'Configuration',
    infrastructurePending: 'Infrastructure',

    // About Page
    aboutZodd: 'About Zodd',
    aboutIntro: 'Professional security orchestration platform designed to protect applications from vulnerabilities through comprehensive automated security auditing.',
    ourMission: 'Our Mission',
    missionDesc: 'We believe that security should be accessible to every organization. Our mission is to democratize enterprise-grade security auditing by providing a powerful, easy-to-use platform that identifies vulnerabilities before attackers can exploit them. Zodd orchestrates multiple security engines to provide comprehensive coverage across SAST (Static Application Security Testing) and DAST (Dynamic Application Security Testing).',
    ourValues: 'Our Values',
    precision: 'Precision',
    precisionDesc: 'Accurate results with minimal false positives.',
    speed: 'Speed',
    speedDesc: 'Fast scanning through parallel processing.',
    security: 'Security',
    securityDesc: 'Enterprise-grade security with access control.',
    transparency: 'Transparency',
    transparencyDesc: 'Clear reports with remediation guidance.',
    platformHistory: 'Platform History',
    platformLaunch: 'Platform Launch',
    platformLaunchDesc: 'Zodd launches with SAST and DAST integration.',
    development: 'Development',
    developmentDesc: 'Building security orchestration engine.',
    research: 'Research',
    researchDesc: 'Security research and planning.',
    platformStatistics: 'Platform Statistics',
    companiesProtected: 'Companies Protected',
    securityScans: 'Security Scans',
    trustedByCompanies: 'Trusted by Companies',
    trustedIntro: 'Security teams around the world trust Zodd',
    joinUs: 'Join Us in Securing the Future',
    startSecurityJourney: 'Start your security journey today.',

    // Services Page
    ourServices: 'Our Services',
    freeSecurityScanning: 'Free security scanning for your applications. Choose a service to learn more.',
    chooseYourService: 'Choose Your Service',
    selectServiceToLearnMore: 'Select a service to learn more about our security testing solutions',
    howItWorks: 'How It Works',
    whatItFinds: 'What It Finds',
    benefits: 'Benefits',
    readyToStartScanning: 'Ready to Start Scanning?',
    createAccountScan: 'Create an account and start your first security scan in minutes.',
    startSastScanFree: 'Start SAST Scan Free',
    startDastScanFree: 'Start DAST Scan Free',
    sastDescription: 'Find security issues in your code before it reaches production. SAST analyzes your source code without executing it.',
    dastDescription: 'Test your live applications for security vulnerabilities. DAST simulates real-world attacks to find exploitable issues.',

    // SAST & DAST Details
    sast: 'SAST',
    dast: 'DAST',
    staticApplicationSecurityTesting: 'Static Application Security Testing',
    analyzeSourceCode: 'Analyze source code for vulnerabilities before deployment',
    uploadCodeConnect: 'Upload your code or connect a GitHub repository. The scanner analyzes your source code without executing it, checking for known vulnerability patterns. Get a detailed report of all findings.',
    sqlInjection: 'SQL Injection',
    databaseAttackPrevention: 'Database attack prevention',
    xss: 'XSS',
    crossSiteScripting: 'Cross-Site Scripting',
    dataExposure: 'Data Exposure',
    insecureDataHandling: 'Insecure data handling',
    secrets: 'Secrets',
    hardcodedCredentials: 'Hardcoded credentials',
    dependencies: 'Dependencies',
    vulnerableLibraries: 'Vulnerable libraries',
    codeQuality: 'Code Quality',
    codeIssues: 'Code issues',
    earlyDetection: 'Early Detection',
    findsIssuesBeforeDeployment: 'Finds issues before deployment',
    fast: 'Fast',
    quickAnalysis: 'Quick analysis',
    coverage: 'Coverage',
    fullCodeCoverage: 'Full code coverage',
    safe: 'Safe',
    noCodeExecution: 'No code execution needed',
    dynamicApplicationSecurityTesting: 'Dynamic Application Security Testing',
    testRunningApplications: 'Test running applications for runtime vulnerabilities',
    enterWebApplication: 'Enter your web application URL. The scanner crawls your website and sends requests to find exploitable vulnerabilities. Get a detailed report of security issues.',
    csrf: 'CSRF',
    crossSiteRequestForgery: 'Cross-Site Request Forgery',
    auth: 'Auth',
    authenticationIssues: 'Authentication issues',
    securityMisconfig: 'Security misconfig',
    redirects: 'Redirects',
    openRedirects: 'Open redirects',
    realTest: 'Real Test',
    testsRunningApp: 'Tests running app',
    exploitable: 'Exploitable',
    findsRealVulnerabilities: 'Finds real vulnerabilities',
    noCode: 'No Code',
    noSourceNeeded: 'No source needed',
    owasp: 'OWASP',
    owaspTop10Coverage: 'OWASP Top 10 coverage',

    // Use Cases
    whenToUse: 'When to Use',
    developmentPhase: 'Development Phase',
    developmentPhaseDesc: 'Integrate into your development workflow to catch vulnerabilities as you code, before they reach production.',
    codeReview: 'Code Review',
    codeReviewDesc: 'Use during code reviews to ensure security standards are met and identify potential issues early.',
    cicdIntegration: 'CI/CD Integration',
    cicdIntegrationDesc: 'Automate security testing in your CI/CD pipeline to prevent vulnerable code from being deployed.',
    preProduction: 'Pre-Production Testing',
    preProductionDesc: 'Test your staging environment before going live to catch runtime vulnerabilities and configuration issues.',
    apiTesting: 'API Testing',
    apiTestingDesc: 'Validate API security by testing authentication, authorization, and input validation in real-time.',
    complianceAudit: 'Compliance Audit',
    complianceAuditDesc: 'Meet regulatory requirements by demonstrating thorough security testing and vulnerability management.',

    // Stats
    vulnerabilitiesFound: 'Vulnerabilities Found',
    averageScanTime: 'Average Scan Time',
    supportedLanguages: 'Supported Languages',
    runtimeVulnerabilities: 'Runtime Vulnerabilities',
    owaspCoverage: 'OWASP Coverage',

    notifications: 'Notifications', noNotifications: 'No notifications',
    markAllRead: 'Mark all read', notificationSettings: 'Notification Settings',
    emailScanComplete: 'Email when scan completes', emailCritical: 'Email for critical vulnerabilities',

    // Templates
    scanTemplates: 'Scan Templates', saveTemplate: 'Save Template', noTemplates: 'No templates saved yet',
    runNow: 'Run Now', templateName: 'Template Name', scheduleScan: 'Schedule Scan',

    // Scheduled Scans
    scheduledScans: 'Scheduled Scans', frequency: 'Frequency', time: 'Time', dayOfMonth: 'Day of Month',
    runNowBtn: 'Run Now', cancel: 'Cancel', scheduleNewScan: 'Schedule New Scan',

    // Compare
    compareScans: 'Compare Scans', firstScan: 'First Scan', secondScan: 'Second Scan',
    scanVs: 'VS', newCritical: 'New Critical', newHigh: 'New High',
    fixed: 'Fixed', same: 'Same', comparing: 'Comparing...',

    // Profile
    changePassword: 'Change Password', currentPassword: 'Current Password',
    newPassword: 'New Password', save: 'Save', accountCreated: 'Account Created',
    scanCountLabel: 'Scan Count', role: 'Role', superAdmin: 'Super Admin', tester: 'Tester',
    phone: 'Phone', memberSince: 'Member Since', editProfile: 'Edit Profile',
    accountInfo: 'Account Info', telegramBot: 'Telegram Bot Notifications',
    dangerZone: 'Danger Zone', clearMyData: 'Clear My Data',

    // Messages
    loginSuccess: 'Login successful', loginFailed: 'Invalid email or password',
    accountPending: 'Your account is pending approval',
    accountDeactivated: 'Your account has been deactivated. Contact your administrator.',
    registrationSuccess: 'Registration successful. Your account is pending approval.',
    scanStarted: 'Scan started successfully', passwordChanged: 'Password changed successfully',
    userApproved: 'User approved successfully', userRejected: 'User rejected successfully',
    userDeleted: 'User deleted successfully', passwordReset: 'Password reset successfully',
    confirmDelete: 'Are you sure you want to delete this user?',
    nameRequired: 'Name is required', nameMinLength: 'Name must be at least 2 characters',
    emailRequired: 'Email is required', emailInvalid: 'Please enter a valid email address',
    subjectRequired: 'Subject is required', subjectMinLength: 'Subject must be at least 3 characters',
    messageRequired: 'Message is required', messageMaxLength: 'Message must be less than 5000 characters',
    passwordMinLength: 'Password must be at least 8 characters',
    passwordMismatch: 'Passwords do not match',

    // Tool Names
    zap: 'ZAP', mobsf: 'MobSF', trivy: 'Trivy', semgrep: 'Semgrep',
    npmAudit: 'NPM Audit', dockerBench: 'Docker Bench', hadolint: 'Hadolint',

    // Tools
    webScanner: 'Web Scanner', mobileAnalyzer: 'Mobile Analyzer', containerScanner: 'Container Scanner',
    codeAnalyzer: 'Code Analyzer', dependencyChecker: 'Dependency Checker', configAuditor: 'Config Auditor',
    infrastructureScan: 'Infrastructure Scan',

    // Status
    queued: 'Queued', running: 'Running', completed: 'Completed', failed: 'Failed',
    passed: 'Passed', findings: 'Findings', error: 'Error',

    // User Management
    searchUsers: 'Search users...', userName: 'Name', userEmail: 'Email', userStatus: 'Status',
    scanCount: 'Scan Count', activeStatus: 'Active', inactiveStatus: 'Inactive', pendingStatus2: 'Pending',
    resetPassword: 'Reset Password', activate: 'Activate', deactivate: 'Deactivate', delete: 'Delete',
    manageUsers: 'Manage Users',

    // Pending Approvals
    registrationDate: 'Registration Date', approve: 'Approve', reject: 'Reject',
    rejectReason: 'Reject Reason', reasonPlaceholder: 'Enter reason for rejection...',
  },
  am: {
    loading: 'በመጫት...',
    // Navigation
    navHome: 'ቤት', navAbout: 'ስለ', navServices: 'አገልግሎቶች', navContact: 'አግንባቦ',
    dashboard: 'ዳሽቦርድ', newScan: 'አዲስ ስካን', history: 'ታሪክ',
    userManagement: 'ተጠቃሚ አስተዳደር',
    settings: 'ቅንብሮች', profile: 'ፕሮፋይል', logout: 'መውጫ', reports: 'ሪፖርቶች',
    myScans: 'የእኔ ስካኖች', myReports: 'የእኔ ሪፖርቶች',

    // Auth
    signIn: 'ግባ', signUp: 'ምዝገባ', authEmail: 'ኢሜይል', authPassword: 'ይልፍ ቃል',
    fullName: 'ሙሉ ስም', company: 'ኩባንያ', confirmPassword: 'ይልፍ ቃል አረጋግጥ',
    dontHaveAccount: 'ሂሳብ የለምን?', alreadyHaveAccount: 'ሂሳብ አለህ?',
    login: 'ግባ', register: 'ምዝገባ', getStarted: 'ጀምር',

    // Dashboard
    totalScans: 'ጠቅላላ ስካኖች', criticalFindings: 'አስፈላጭ ግኝቶች', highFindings: 'ከፍተኛ ግኝቶች',
    mediumFindings: 'መካኒ ግኝቶች', lowFindings: 'ዝቅተኛ ግኝቶች',
    totalUsers: 'ጠቅላላ ተጠቃሚዎች', activeUsers: 'ይምር ተጠቃሚዎች', pendingStatus: 'በመጠበቅ',
    recentScans: 'ቅርብ ስካኖች', noScansYet: 'አሁን ስካን የለም። አዲስ ስካን ይጀምሩ።',
    target: 'ዒላማ', tools: 'መሳሪያዎች', scanStatus: 'ሁኔታ', date: 'ቀን', actions: 'እርምጦች',
    viewReport: 'ሪፖርት እይ', view: 'እይ', overview: 'አጠቃሚ', trends: 'አዝርዎች',
    templates: 'ቅጂዎች', scheduled: 'በተያዘ ሰዓት', adminDashboard: 'አድሚን ዳሽቦርድ',

    // Quick Actions
    allScans: 'ሁሉም ስካኖች', compare: 'ነጻነት', schedule: 'በተያዘ ሰዓት', downloadPdf: 'PDF ሪፖርቶች',
    scanType: 'ስካን አይነት', severity: 'ቁርስ', findingsFound: 'ግኝቶች ተገኝተዋል',

    // New Scan
    enterRepoUrl: 'GitHub Repository URL አስገባ', or: 'ወይም',
    acceptedFormats: 'ተቀባይ ፎርምቶች: .zip, .apk, .ipa, .tar.gz',
    selectTools: 'የደህንነት መሳሪያዎችን ምረጥ', startScan: 'ስካን ጀምር',
    selectAtLeastOneTool: 'ቢያንስ አንድ የደህንነት መሳሪያ ይምረጡ',
    enterGithubUrl: 'GitHub Repository URL አስገባ',
    selectFile: 'ለማስገባን ፋይል ይምረጡ',
    scanCreateFailed: 'ስካን መፍጠር አልተሳካም',
    githubRepo: 'GitHub Repository URL',
    fileUpload: 'ፋይል ማስገባን',
    repositoryUrl: 'Repository URL',
    uploadFile: 'ፋይል ስቀል',
    selectScanType: 'ስካን አይነት ይምረጡ',

    // History
    scanHistory: 'ስካን ታሪክ', allScansTitle: 'ሁሉም ስካኖች', myScansTitle: 'የእኔ ስካኖች',
    noScansFound: 'ስካን አልተገኘም', viewDetails: 'ዝርዝር እይ', filter: 'አፍር', search: 'ፈልግ',
    sortBy: 'በሚስማሙ መርስ', clearFilters: 'አፍሮች አስወግድ', foundScans: 'ስካኖች ተገኝተዋል',

    // Scan Detail
    scanDetails: 'ስካን ዝርዝር', scanInfo: 'ስካን መረጃ', detailedFindings: 'ዝርዝር ግኝቶች',
    startedAt: 'ጀምሮበት', completedAt: 'ተጠናቅቋል', submitted: 'ተላከ',
    viewFullReport: 'ሙሉ ሪፖርት እይ', scanInProgress: 'ስካን በማስኬድ ላይ...',
    rerunScan: 'ስካን ደገስ', tryAgain: 'እንደገና ሞክር',
    compareWithPrevious: 'ከቀድሞው ነጻነት', noVulnerabilities: 'ምንም ስንታውሽ አልተገኘም',
    vulnerabilityDetails: 'ስንታውሽ ዝርዝር', recommendation: 'ምክር ተሠጥ',
    fix: 'ፈውስ', file: 'ፋይል', line: 'መስመር', cve: 'CVE',

    // Reports
    vulnerabilityReports: 'የስንታውሽ ሪፖርቶች', platformReports: 'የፕላትፎርም ሪፖርቶች',
    platformOverview: 'ፕላትፎርም አጠቃሚ', companies: 'ኩባንያዎች', companyReports: 'የኩባንያ ሪፖርቶች',
    exportCsv: 'CSV ላክ', exportJson: 'JSON ላክ', exportPdf: 'PDF ላክ',
    totalCriticalFindings: 'ጠቅላላ አስፈላጭ', platformHealth: 'ፕላትፎርም ጤንነት',
    healthGood: 'ጤን', needsAttention: 'ትኩረን ያስፈልጥ',

    // Contact
    getInTouch: 'በዋናነት ያግኙ', haveQuestions: 'ጥያቄዎች አለዎት? ብትሰሙልን እንወያን።',
    sendMessage: 'መልዓክ ላክዱ', messageSent: 'መልዓክ ተላክቷል!',
    thankYouContact: 'ስለሚያግኑን አመሰግናለሁ። በ24 ሰዓት ውስጥ እንመልስልን።',
    backToHome: 'ወደ ቤት', contactUs: 'ያግንን',
    name: 'ስም', email: 'ኢሜይል', subject: 'ይዞር', message: 'መልዓክ', office: 'ቢሮ',
    send: 'ላክ', sending: 'የሚላክ...', yourName: 'ስምህ', yourEmail: 'ኢሜይልህ',
    howCanWeHelp: 'እንዴታስገዝሙ', yourMessage: 'መልዓክህ...',

    // Home Page
    securityAuditPlatform: 'የደህንነት ግምገማ ፕላትፎርም',
    comprehensiveSecurity: 'ሙሉ የደህንነት ግምገማ ለዘመናዊ መተግበሪያዎች',
    zoddDescription: 'Zodd ሙሉ የደህንነት ማስተባበር ፕላትፎርም ነው ኮድህን በብዙ የደህንነት ሞተሮች ያሄዳል። ስንታውሽ ከወንጀለኞች በፊት ይለዩ።',
    startFreeScan: 'ነጻ ስካን ጀምር',
    viewServices: 'አገልግሎቶች ይመልከቱ',
    securityEngines: 'የደህንነት ሞተሮች',
    accuracy: 'ትክክለኛነት',
    monitoring: 'ክትትል',
    securityEnginesDesc: 'ሙሉ የደህንነት ስንታውሽ ለመለየት የላቀ ሞተሮች',
    whyChooseZodd: 'ለምን Zodd ይምረጡ?',
    enterpriseGradeSecurity: 'ኢንተርፕራይዝ-ደረጃ የደህንነት ስካን ቀላል ተደርጓል',
    sastDast: 'SAST & DAST',
    sastDastDesc: 'ሙሉ ሽፋን ለማግኘት የተቀናጀ ስታቲክ እና ዳይናሚክ ትንተና',
    lightningFast: 'ብርሃን ፍጥነት',
    lightningFastDesc: 'ከፍተኛ ፍጥነት ለማግኘት ተከፋፍሎ ሰራተኞችን በመጠቀም ፍጥነት ያለው ስካን',
    detailedReports: 'ዝርዝር ሪፖርቶች',
    detailedReportsDesc: 'ከአስፈላጭነት ደረጃዎች እና ማስተካከያ ደረጃዎች ጋር ተግባራዊ ግኝቶች',
    enterpriseSecurity: 'ኢንተርፕራይዝ ደህንነት',
    enterpriseSecurityDesc: 'ባንክ-ደረጃ ደህንነት ከሚና-ተኮር መዳረሻ ቁጥጥር ጋር',
    readyToSecure: 'ለመተግበሪያህ ደህንነት ዝግጁ?',
    startFirstScan: 'ሙሉ የደህንነት ስካንህን በደቂቃዎች ውስጥ ጀምር። ምንም ክሬዲት ካርድ አያስፈልግም።',
    containerScan: 'ኮንተይነር ስካን',
    dependencyCheck: 'ድፔንዴንሲ ቼክ',
    apiSecurity: 'API ደህንነት',
    configAudit: 'ኮንፊግ ግምገማ',
    infrastructure: 'ኢንፍራስትራክቸር',
    static: 'ስታቲክ',
    dynamic: 'ዳይናሚክ',
    container: 'ኮንተይነር',
    package: 'ፓኬጅ',
    api: 'API',
    runtime: 'ሩንታይም',
    scanningRepository: 'ማከማቻ በመስካን ላይ...',
    codeAnalysisComplete: 'ኮድ ትንተና',
    dependencyScanComplete: 'ድፔንዴንሲ ስካን',
    securityAuditComplete: 'ደህንነት ግምገማ',
    containerScanRunning: 'ኮንተይነር ስካን',
    apiSecurityPending: 'API ደህንነት',
    configurationPending: 'ውቅር',
    infrastructurePending: 'ኢንፍራስትራክቸር',

    // About Page
    aboutZodd: 'Zodd ስለ',
    aboutIntro: 'ሙሉ የደህንነት ማስተባበር ፕላትፎርም ተግባራዊ ስንታውሽ ለመከላከል ተዘጋጅቷል።',
    ourMission: 'ሚሳዮናችን',
    missionDesc: 'ደህንነት ለእያንዳንዱ ድርጅት ተደራሽ መሆን አለበት ብለን እንናገራለን። ሚሳዮናችን ኢንተርፕራይዝ-ደረጃ የደህንነት ግምገማ ለሁሉም ተደራሽ ለማድረግ ነው።',
    ourValues: 'ዋጋዎቻችን',
    precision: 'ትክክለኛነት',
    precisionDesc: 'ትክክለኛ ውጤቶች ከዝቅተኛ ውሸት አወንታዊ ጋር።',
    speed: 'ፍጥነት',
    speedDesc: 'ተከፋፍሎ ሂደት በኩል ፍጥነት ያለው ስካን።',
    security: 'ደህንነት',
    securityDesc: 'ኢንተርፕራይዝ-ደረጃ ደህንነት ከመዳረሻ ቁጥጥር ጋር።',
    transparency: 'ግልጽነት',
    transparencyDesc: 'ግልጽ ሪፖርቶች ከማስተካከያ መመሪያ ጋር።',
    platformHistory: 'ፕላትፎርም ታሪክ',
    platformLaunch: 'ፕላትፎርም ጀምር',
    platformLaunchDesc: 'Zodd ከ SAST እና DAST ውህደት ጋር ይጀምራል።',
    development: 'ልማት',
    developmentDesc: 'የደህንነት ማስተባበር ሞተር በመገንባት ላይ።',
    research: 'ምርምር',
    researchDesc: 'የደህንነት ምርምር እና ታቅዶ።',
    platformStatistics: 'ፕላትፎርም ስታቲስቲክስ',
    companiesProtected: 'ኩባንያዎች የተጠበቁ',
    securityScans: 'የደህንነት ስካኖች',
    trustedByCompanies: 'ኩባንያዎች ያምናሉ',
    trustedIntro: 'ሁሉም ዓለም ደህንነት ቡድን Zodd ያምናሉ',
    joinUs: 'ወደ ወደፊት ደህንነት ይቀላቀሉ',
    startSecurityJourney: 'ዛሬ ደህንነት ጉዞህን ጀምር።',

    // Services Page
    ourServices: 'አገልግሎቶቻችን',
    freeSecurityScanning: 'ነጻ የደህንነት ስካን ለመተግበሪያዎች። ተጨማሪ ለመማር አገልግሎት ይምረጡ።',
    chooseYourService: 'አገልግሎትዎን ይምረጡ',
    selectServiceToLearnMore: 'ስለ ደህንነት ሙከራ መፍትሄዎቻችን ተጨማሪ ለመማር አገልግሎት ይምረጡ',
    howItWorks: 'እንዴት ይሰራል',
    whatItFinds: 'ምን ያገኛል',
    benefits: 'ጥቅሞች',
    readyToStartScanning: 'ስካን ለመጀመር ዝግጁ?',
    createAccountScan: 'ሂሳብ ፍጠር እና ሙሉ የደህንነት ስካንህን በደቂቃዎች ውስጥ ጀምር።',
    startSastScanFree: 'SAST ስካን ነጻ ጀምር',
    startDastScanFree: 'DAST ስካን ነጻ ጀምር',
    sastDescription: 'ኮድህ ወደ ምርት ከመድረሱ በፊት ደህንነት ጉዳዮች ያግኙ። SAST ኮድህን ያሄዳል ምንም ማስኬድ ሳይሆን።',
    dastDescription: 'ሩንታይም ደህንነት ስንታውሽ ለሚሰሩ መተግበሪያዎች ሙከራ። DAST ትክክለኛ-ዓለም ጥቃቶችን ይመስላል ሊጠቀም ይችላል ስንታውሽ ለመፈለግ።',

    // SAST & DAST Details
    sast: 'SAST',
    dast: 'DAST',
    staticApplicationSecurityTesting: 'ስታቲክ መተግበሪያ ደህንነት ሙከራ',
    analyzeSourceCode: 'ከመስተካከያ በፊት ኮድ ስንታውሽ ይተንትኑ',
    uploadCodeConnect: 'ኮድህን ስቀል ወይም GitHub ማከማቻ ያገናኙ። ስካንር ኮድህን ያሄዳል ምንም ማስኬድ ሳይሆን፣ የታወቁ ስንታውሽ ንድፎችን ይፈትሻል። ሁሉም ግኝቶች ዝርዝር ሪፖርት ያግኙ።',
    sqlInjection: 'SQL ውርደት',
    databaseAttackPrevention: 'ዳታቤዝ ጥቃት መከላከል',
    xss: 'XSS',
    crossSiteScripting: 'ወደ-ሳይት ስክሪፕቲንግ',
    dataExposure: 'ውሂብ 노출',
    insecureDataHandling: 'ደህንነት ያልሆነ ውሂብ አያያዝ',
    secrets: 'ሚስጥሮች',
    hardcodedCredentials: 'ከተጠቀሰ ምስክር ወረቀቶች',
    dependencies: 'ጥገኛዎች',
    vulnerableLibraries: 'ስንታውሽ ቤተ-መጻሕፍት',
    codeQuality: 'ኮድ ጥራት',
    codeIssues: 'ኮድ ጉዳዮች',
    earlyDetection: 'ቅድመ-ግኝት',
    findsIssuesBeforeDeployment: 'ከመስተካከያ በፊት ጉዳዮች ያገኛል',
    fast: 'ፍጥነት',
    quickAnalysis: 'ፍጥነት ያለው ትንተና',
    coverage: 'ሽፋን',
    fullCodeCoverage: 'ሙሉ ኮድ ሽፋን',
    safe: 'ደህንነት',
    noCodeExecution: 'ምንም ኮድ ማስኬድ አያስፈልግም',
    dynamicApplicationSecurityTesting: 'ዳይናሚክ መተግበሪያ ደህንነት ሙከራ',
    testRunningApplications: 'ሩንታይም ስንታውሽ ለሚሰሩ መተግበሪያዎች ሙከራ',
    enterWebApplication: 'ድር መተግበሪያ URL አስገባ። ስካንር ድር ጣቢያህን ያሄዳል እና ጥቃት ሊሆኑ የሚችሉ ስንታውሽ ለመፈለግ ጥያቄዎችን ይላካል። ደህንነት ጉዳዮች ዝርዝር ሪፖርት ያግኙ።',
    csrf: 'CSRF',
    crossSiteRequestForgery: 'ወደ-ሳይት ጥያቄ ሐሰት',
    auth: 'ምስክር',
    authenticationIssues: 'ምስክር ጉዳዮች',
    securityMisconfig: 'ደህንነት ስህተት ውቅር',
    redirects: 'ዳግም-ምሪት',
    openRedirects: 'ክፍት ዳግም-ምሪት',
    realTest: 'ትክክለኛ ሙከራ',
    testsRunningApp: 'ሚሰራ መተግበሪያ ይሞክራል',
    exploitable: 'ሊጠቀም የሚችል',
    findsRealVulnerabilities: 'ትክክለኛ ስንታውሽ ያገኛል',
    noCode: 'ምንም ኮድ',
    noSourceNeeded: 'ምንም ምንጭ አያስፈልግም',
    owasp: 'OWASP',
    owaspTop10Coverage: 'OWASP ከፍተኛ 10 ሽፋን',

    // Use Cases
    whenToUse: 'መቼ መጠቀም',
    developmentPhase: 'የልማት ደረጃ',
    developmentPhaseDesc: 'ወደ ምርት ከመድረሱ በፊት ስንታውሽ ለመያዝ በልማት ስራ ፍሰትዎ ውስጥ ያዋህዱ።',
    codeReview: 'ኮድ ግምገማ',
    codeReviewDesc: 'የደህንነት ደረጃዎች መሟላታቸውን ለማረጋገጥ እና ሊሆኑ የሚችሉ ጉዳዮችን ቀድመው ለመለየት በኮድ ግምገማ ጊዜ ይጠቀሙ።',
    cicdIntegration: 'CI/CD ውህደት',
    cicdIntegrationDesc: 'ስንታውሽ ኮድ እንዳይሰራ ለመከላከል በ CI/CD ቧንቧዎ ውስጥ የደህንነት ሙከራን ያውቶማቲክ ያድርጉ።',
    preProduction: 'ቅድመ-ምርት ሙከራ',
    preProductionDesc: 'ከመስራት በፊት የስቴጂንግ አካባቢዎን ይሞክሩ ሩንታይም ስንታውሽ እና ውቅር ጉዳዮችን ለመያዝ።',
    apiTesting: 'API ሙከራ',
    apiTestingDesc: 'በእውነተኛ ጊዜ ማረጋገጫ፣ ፈቃድ እና ግቤት ማረጋገጫን በመሞከር API ደህንነትን ያረጋግጡ።',
    complianceAudit: 'ተገዢነት ኦዲት',
    complianceAuditDesc: 'ሙሉ የደህንነት ሙከራ እና ስንታውሽ አስተዳደር በማሳየት የቁጥጥር መስፈርቶችን ያሟሉ።',

    // Stats
    vulnerabilitiesFound: 'የተገኙ ስንታውሽ',
    averageScanTime: 'አማካይ ስካን ጊዜ',
    supportedLanguages: 'የሚደገፉ ቋንቋዎች',
    runtimeVulnerabilities: 'ሩንታይም ስንታውሽ',
    owaspCoverage: 'OWASP ሽፋን',

    notifications: 'ማሳወቂያዎች', noNotifications: 'ምንም ማሳወቂያዎች � nሉ',
    markAllRead: 'ሁሉንም እንደተነበሩ ስቀምጥ', notificationSettings: 'ማሳወቂያ ቅንብሮች',
    emailScanComplete: 'ስካን ሲጠናቅቅ ኢሜይል ላክ',
    emailCritical: 'አስፈላጭ ስንታውሽ ለሚያግን ኢሜይል',

    // Templates
    scanTemplates: 'ስካን ቅጂዎች', saveTemplate: 'ቅጂ አስቀምጥ', noTemplates: 'ምንም ቅጂ አልተቀምጥንም',
    runNow: 'አሁን ያስኬድ', templateName: 'ቅጂ ስም', scheduleScan: 'ስካን በተያዘ ሰዓት',

    // Scheduled Scans
    scheduledScans: 'በተያዘ ሰዓት ስካኖች', frequency: 'ድግስ', time: 'ሰዓት', dayOfMonth: 'ወር ቀን',
    runNowBtn: 'አሁን ያስኬድ', cancel: 'ሰርዝ', scheduleNewScan: 'አዲስ ስካን በተያዘ ሰዓት',

    // Compare
    compareScans: 'ስካኖች ነጻነት', firstScan: 'ቀድሞው ስካን', secondScan: 'የሁለተኛው ስካን',
    scanVs: 'VS', newCritical: 'አዲስ አስፈላጭ', newHigh: 'አዲስ ከፍተኛ',
    fixed: 'ተፈውሰ', same: 'ተመሳስቦ', comparing: 'ነጻንሩ...',

    // Profile
    changePassword: 'ይልፍ ቃል ቀይር', currentPassword: 'አሁን ያለው ይልፍ ቃል',
    newPassword: 'አዲስ ይልፍ ቃል', save: 'አስቀምጥ', accountCreated: 'ሂሳብ ተፈጥሯል',
    scanCountLabel: 'ስካን ብዛት', role: 'ደረጃ', superAdmin: 'ሱፐር አድሚን', tester: 'ተስተካካይ',
    phone: 'ስልክ', memberSince: 'አባስ ጀምሮ', editProfile: 'ፕሮፋይል አስተካክል',
    accountInfo: 'ሂሳብ መረጃ', telegramBot: 'ቤት አስተካክል',
    dangerZone: 'አስጋሚ ክልል', clearMyData: 'መረጃዬ አጥፋ',

    // Messages
    loginSuccess: 'ግባብተናል', loginFailed: 'ኢሜይል ወይም ይልፍ ቃል ይልካል',
    accountPending: 'ሂሳብህ በመጠበቅ ላይ ነው',
    accountDeactivated: 'ሂሳብህ ተሰርዟል። አስተዳደርን ያግኝ',
    registrationSuccess: 'ምዝገባው ተሳክቷል። ሂሳብህ በመጠበቅ ላይ ነው።',
    scanStarted: 'ስካንው ጀምሯል', passwordChanged: 'ይልፍ ቃሉ ተቀይሯል',
    userApproved: 'ተጠቃሚው ተስማምቋል', userRejected: 'ተጠቃሚው ተቅፋዋል',
    userDeleted: 'ተጠቃሚው ተሰርዟል', passwordReset: 'ይልፍ ቃሉ እንደገና ተሰም዗ል',
    confirmDelete: 'ይህን ተጠቃሚ ለማሰር፣ እርግጠኛ ነህ?',
    nameRequired: 'ስም ያስፈልጥ', nameMinLength: 'ስም ቢያንስ 2 ፊደላት አለው',
    emailRequired: 'ኢሜይል ያስፈልጥ', emailInvalid: 'ነፍጥ ኢሜይል አስገባ',
    subjectRequired: 'ይዞር ያስፈልጥ', subjectMinLength: 'ይዞር ቢያንስ 3 ፊደላት አለው',
    messageRequired: 'መልዓክ ያስፈልጥ', messageMaxLength: 'መልዓክ ከ5000 ፊደላት በታች ነው',
    passwordMinLength: 'ይልፍ ቃል ቢያንስ 8 ፊደላት አለው',
    passwordMismatch: 'ይልፎች አይመሳስሩም',

    // Tool Names
    zap: 'ZAP', mobsf: 'MobSF', trivy: 'Trivy', semgrep: 'Semgrep',
    npmAudit: 'NPM Audit', dockerBench: 'Docker Bench', hadolint: 'Hadolint',

    // Tools
    webScanner: 'ድር ስካንር', mobileAnalyzer: 'ሞባይል አናላይዘር', containerScanner: 'ኮንተይነር ስካንር',
    codeAnalyzer: 'ኮድ አናላይዘር', dependencyChecker: 'ድፔንዴንሲ ቼኪር', configAuditor: 'ኮንፊግ ኦዲተር',
    infrastructureScan: 'ኢንፍራስትራክቸር ስካን',

    // Status
    queued: 'በጥራዝ', running: 'በማስኬድ', completed: 'ተጠናቅቋል', failed: 'ተሳትፏል',
    passed: 'ወደቋል', findings: 'ግኝቶች', error: 'ስህተት',

    // User Management
    searchUsers: 'ተጠቃሚዎችን ፈልግ...', userName: 'ስም', userEmail: 'ኢሜይል', userStatus: 'ሁኔታ',
    scanCount: 'ስካን ብዛት', activeStatus: 'ርዕስ', inactiveStatus: 'አልርዕስ', pendingStatus2: 'በመጠበቅ',
    resetPassword: 'ይልፍ ቃል እንደገና አስቀምጥ', activate: 'አንቃ', deactivate: 'አጥፋ', delete: 'አሰርዝ',
    manageUsers: 'ተጠቃሚዎች አስተዳደር',

    // Pending Approvals
    registrationDate: 'ምዝገባ ቀን', approve: 'ተስማምፍ', reject: 'አቅፍ',
    rejectReason: 'አቅፍ ምክንያት', reasonPlaceholder: 'አቅፍ ምክንያት አስገባ...',
  }
};

const LanguageContext = createContext(null);

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState(() => {
    const saved = localStorage.getItem('zodd_language');
    return saved || 'en';
  });

  const t = (key) => translations[language]?.[key] || translations.en[key] || key;

  const changeLanguage = (lang) => {
    setLanguage(lang);
    localStorage.setItem('zodd_language', lang);
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage: changeLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
};