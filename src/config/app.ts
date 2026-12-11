interface AppConfig {
  name: string;
  version: string;
  description: string;
  author: string;
  repository: string;
}

export const APP_CONFIG: AppConfig = {
  name: import.meta.env.VITE_APP_NAME || 'one-piece',
  version: '1.0.0',
  description: 'A scalable React frontend template with TypeScript and Tailwind CSS',
  author: 'Your Name',
  repository: 'https://github.com/acheevo/one-piece',
};

export default APP_CONFIG;
