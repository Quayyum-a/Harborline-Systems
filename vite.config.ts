import { resolve } from 'node:path';
import { defineConfig, type Plugin } from 'vite';

const root = process.cwd();
const prerenderedRoutes: Record<string, string> = {
  '/agencies': '/agencies/index.html',
  '/businesses': '/businesses/index.html',
  '/services': '/services/index.html',
  '/services/custom-software-development': '/services/custom-software-development/index.html',
  '/services/web-mobile-applications': '/services/web-mobile-applications/index.html',
  '/services/backend-engineering-apis': '/services/backend-engineering-apis/index.html',
  '/services/ai-engineering': '/services/ai-engineering/index.html',
  '/services/business-automation-integrations': '/services/business-automation-integrations/index.html',
  '/services/cloud-infrastructure-devops': '/services/cloud-infrastructure-devops/index.html',
  '/services/engineering-support': '/services/engineering-support/index.html',
  '/services/white-label-development': '/services/white-label-development/index.html',
  '/how-it-works': '/how-it-works/index.html',
  '/about': '/about/index.html',
  '/work': '/work/index.html',
  '/work/papyr': '/work/papyr/index.html',
  '/work/splitcore': '/work/splitcore/index.html',
  '/checkout': '/checkout/index.html',
  '/guides/white-label-software-development': '/guides/white-label-software-development/index.html',
  '/guides/choosing-a-software-development-partner': '/guides/choosing-a-software-development-partner/index.html',
  '/careers': '/careers/index.html',
  '/careers/business-development-intern': '/careers/business-development-intern/index.html',
  '/careers/lead-research-market-intelligence-intern': '/careers/lead-research-market-intelligence-intern/index.html',
  '/careers/digital-marketing-intern': '/careers/digital-marketing-intern/index.html',
  '/careers/content-writer-communications-intern': '/careers/content-writer-communications-intern/index.html',
  '/careers/graphic-designer-visual-communications-intern': '/careers/graphic-designer-visual-communications-intern/index.html',
  '/careers/frontend-developer-intern': '/careers/frontend-developer-intern/index.html',
  '/careers/backend-developer-intern': '/careers/backend-developer-intern/index.html',
  '/careers/qa-software-testing-intern': '/careers/qa-software-testing-intern/index.html',
  '/careers/ai-automation-intern': '/careers/ai-automation-intern/index.html',
  '/careers/ui-ux-designer-intern': '/careers/ui-ux-designer-intern/index.html',
  '/careers/hr-operations-intern': '/careers/hr-operations-intern/index.html',
  '/careers/finance-administration-intern': '/careers/finance-administration-intern/index.html',
};

const exactPageRoutes: Plugin = {
  name: 'harborline-exact-prerendered-pages',
  configureServer(server) {
    server.middlewares.use((request, _response, next) => {
      if (request.url) {
        const url = new URL(request.url, 'http://vite.local');
        const htmlFile = prerenderedRoutes[url.pathname];
        if (htmlFile) request.url = `${htmlFile}${url.search}`;
      }
      next();
    });
  },
  configurePreviewServer(server) {
    server.middlewares.use((request, _response, next) => {
      if (request.url) {
        const url = new URL(request.url, 'http://vite.local');
        const htmlFile = prerenderedRoutes[url.pathname];
        if (htmlFile) request.url = `${htmlFile}${url.search}`;
      }
      next();
    });
  },
};

export default defineConfig({
  plugins: [exactPageRoutes],
  build: {
    rollupOptions: {
      input: {
        home: resolve(root, 'index.html'),
        agencies: resolve(root, 'agencies/index.html'),
        businesses: resolve(root, 'businesses/index.html'),
        services: resolve(root, 'services/index.html'),
        serviceCustomSoftware: resolve(root, 'services/custom-software-development/index.html'),
        serviceWebMobile: resolve(root, 'services/web-mobile-applications/index.html'),
        serviceBackendApis: resolve(root, 'services/backend-engineering-apis/index.html'),
        serviceAiEngineering: resolve(root, 'services/ai-engineering/index.html'),
        serviceAutomationIntegrations: resolve(root, 'services/business-automation-integrations/index.html'),
        serviceCloudDevops: resolve(root, 'services/cloud-infrastructure-devops/index.html'),
        serviceEngineeringSupport: resolve(root, 'services/engineering-support/index.html'),
        serviceWhiteLabel: resolve(root, 'services/white-label-development/index.html'),
        howItWorks: resolve(root, 'how-it-works/index.html'),
        about: resolve(root, 'about/index.html'),
        work: resolve(root, 'work/index.html'),
        workPapyr: resolve(root, 'work/papyr/index.html'),
        workSplitcore: resolve(root, 'work/splitcore/index.html'),
        checkout: resolve(root, 'checkout/index.html'),
        guideWhiteLabel: resolve(root, 'guides/white-label-software-development/index.html'),
        guidePartner: resolve(root, 'guides/choosing-a-software-development-partner/index.html'),
        careers: resolve(root, 'careers/index.html'),
        careersBusinessDevelopmentIntern: resolve(root, 'careers/business-development-intern/index.html'),
        careersLeadResearchMarketIntelligenceIntern: resolve(root, 'careers/lead-research-market-intelligence-intern/index.html'),
        careersDigitalMarketingIntern: resolve(root, 'careers/digital-marketing-intern/index.html'),
        careersContentWriterCommunicationsIntern: resolve(root, 'careers/content-writer-communications-intern/index.html'),
        careersGraphicDesignerVisualCommunicationsIntern: resolve(root, 'careers/graphic-designer-visual-communications-intern/index.html'),
        careersFrontendDeveloperIntern: resolve(root, 'careers/frontend-developer-intern/index.html'),
        careersBackendDeveloperIntern: resolve(root, 'careers/backend-developer-intern/index.html'),
        careersQaSoftwareTestingIntern: resolve(root, 'careers/qa-software-testing-intern/index.html'),
        careersAiAutomationIntern: resolve(root, 'careers/ai-automation-intern/index.html'),
        careersUiUxDesignerIntern: resolve(root, 'careers/ui-ux-designer-intern/index.html'),
        careersHrOperationsIntern: resolve(root, 'careers/hr-operations-intern/index.html'),
        careersFinanceAdministrationIntern: resolve(root, 'careers/finance-administration-intern/index.html'),
      },
    },
  },
});
