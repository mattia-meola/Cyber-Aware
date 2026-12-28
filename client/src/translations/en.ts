// English translations
const translations: Record<string, string> = {
  // Navigation
  'navigation': 'Navigation',
  'home': 'Home',
  'threats': 'Threats',
  'security': 'Security',
  'resources': 'Educational Resources',
  'news': 'News',
  
  // Account
  'account': 'Account',
  'login': 'Login',
  'signup': 'Sign Up',
  'profile': 'Profile',
  'contacts': 'Contacts',
  'logout': 'Logout',
  
  // Home page
  'welcome': 'Welcome to Cyber Aware',
  'hero.title': 'Protect your digital presence',
  'hero.subtitle': 'Learn to defend yourself from cyber threats and keep your data safe',
  'hero.cta': 'Learn more',
  
  // Threats
  'threats.title': 'Security Threats',
  'threats.subtitle': 'Understanding threats is the first step to protection',
  'threats.phishing': 'Phishing',
  'threats.malware': 'Malware',
  'threats.ransomware': 'Ransomware',
  'threats.social': 'Social Engineering',
  'threats.ddos': 'DDoS Attacks',
  
  // Security
  'security.title': 'Security Measures',
  'security.subtitle': 'Strategies and tools to protect yourself online',
  'security.passwords': 'Password Management',
  'security.2fa': 'Two-Factor Authentication',
  'security.updates': 'Software Updates',
  'security.backup': 'Regular Backups',
  'security.vpn': 'Using VPNs',
  
  // Resources
  'resources.title': 'Educational Resources',
  'resources.subtitle': 'Learning materials to improve your cybersecurity',
  'resources.articles': 'Articles',
  'resources.videos': 'Video Tutorials',
  'resources.courses': 'Online Courses',
  'resources.tools': 'Recommended Tools',
  'resources.read_more': 'Read More',
  
  // News
  'news.title': 'Latest News',
  'news.subtitle': 'Stay updated on the latest security developments',
  'news.read_more': 'Read Full Story',
  
  // Contacts
  'contact.title': 'Contact Us',
  'contact.subtitle': 'Have questions or suggestions? Write to us!',
  'contact.name': 'Name',
  'contact.email': 'Email',
  'contact.message': 'Message',
  'contact.submit': 'Submit',
  'contact.success': 'Message sent successfully!',
  'contact.error': 'An error occurred. Please try again later.',
  
  // Form validation
  'form.required': 'Required field',
  'form.email': 'Enter a valid email address',
  'form.min': 'Too short',
  'form.max': 'Too long',
  
  // Login and Signup
  'login.title': 'Log in to your account',
  'login.email': 'Email',
  'login.password': 'Password',
  'login.remember': 'Remember me',
  'login.forgot': 'Forgot password?',
  'login.submit': 'Log in',
  'login.signup': 'Don\'t have an account? Sign up',
  
  'signup.title': 'Create an account',
  'signup.name': 'Full name',
  'signup.email': 'Email',
  'signup.password': 'Password',
  'signup.confirm': 'Confirm password',
  'signup.terms': 'I accept the terms and conditions',
  'signup.submit': 'Sign up',
  'signup.login': 'Already have an account? Log in',
  
  // Profile
  'profile.title': 'Your Profile',
  'profile.personal': 'Personal Information',
  'profile.name': 'Name',
  'profile.email': 'Email',
  'profile.save': 'Save changes',
  'profile.password': 'Change password',
  'profile.old_password': 'Current password',
  'profile.new_password': 'New password',
  'profile.confirm_password': 'Confirm new password',
  'profile.update_password': 'Update password',
  
  // Footer
  'footer.rights': 'All rights reserved',
  'footer.privacy': 'Privacy',
  'footer.terms': 'Terms',
  'footer.contact': 'Contact',
  
  // Language
  'language': 'Language',
  'language.italian': 'Italian',
  'language.english': 'English',
  'language.french': 'French',
  'language.german': 'German',
  
  // Generic messages
  'loading': 'Loading...',
  'error': 'An error occurred',
  'success': 'Operation completed successfully',
  'save': 'Save',
  'cancel': 'Cancel',
  'close': 'Close',
  'menu': 'Menu',

  // Institutional interface
  'nav.project': 'The project', 'nav.divisions': 'Divisions', 'nav.press': 'Press Center',
  'nav.all_divisions': 'All divisions', 'nav.home': 'Home',
  'footer.explore': 'Explore', 'footer.learn_more': 'Learn more',
  'footer.divisions': 'Our divisions', 'footer.homepage': 'Homepage',
  'footer.project': 'The project', 'footer.accessibility': 'Accessibility',
  'footer.description': 'A group of projects with different identities and audiences, united by a shared vision.',
  'footer.privacy_policy': 'Privacy Policy', 'footer.cookie_policy': 'Cookie Policy',
  'footer.legal_notes': 'Legal notices', 'footer.copyright': 'All rights reserved.',
  'language.label': 'Select language',

  // Pagine istituzionali e ricerca
  "search.open": "Open site search",
  "search.label": "Search institutional pages",
  "search.placeholder": "E.g. project, resources, contacts…",
  "search.empty": "No institutional pages found. Try another term.",
  "search.note": "Search covers the site's general information pages.",
  "nav.contacts": "Contact",
  "home.about": "About us",
  "home.about.title": "A shared vision for digital awareness.",
  "home.about.body": "Cyber Aware develops initiatives that make digital knowledge more accessible through information, guidance and education.",
  "home.project.link": "Discover the project",
  "home.ecosystem": "Ecosystem",
  "home.ecosystem.title": "Four divisions, one shared vision",
  "home.ecosystem.body": "Explore the projects and discover their respective areas of focus.",
  "home.division.explore": "Explore",
  "home.divisions.all": "Discover all divisions",
  "home.audience": "Audience",
  "home.audience.title": "Who Cyber Aware is for",
  "home.audience.citizens": "Citizens",
  "home.audience.citizens.body": "Guidance and knowledge to navigate digital challenges.",
  "home.audience.organizations": "Organizations",
  "home.audience.organizations.body": "Insights and projects addressing organizational needs.",
  "home.audience.youth": "Young people and educators",
  "home.audience.youth.body": "Educational pathways that build awareness from the outset.",
  "home.resources": "Resource centre",
  "home.resources.title": "Knowledge to explore",
  "home.resources.library": "Resource library",
  "home.resources.library.body": "Browse the project's in-depth content.",
  "home.resources.identity": "Identity and approach",
  "home.resources.identity.body": "Discover Cyber Aware's vision and areas of focus.",
  "home.resources.press": "Press Center",
  "home.resources.press.body": "Visit the information page for the press and project presentation.",
  "home.updates": "Insights",
  "home.updates.title": "News and updates",
  "home.updates.body": "Visit the section dedicated to project updates.",
  "home.news.link": "View news",
  "home.cta.title": "Explore Cyber Aware",
  "home.cta.body": "Learn more about the project or visit the contact page.",
  "home.cta.project": "The project",
  "home.cta.contacts": "Contact",
};

export default translations;
