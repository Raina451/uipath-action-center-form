// UiPath SDK configuration for Action Center integration
// This file provides the SDK client setup and initialization utilities
interface UiPathConfig {
  baseUrl: string;
  orgName: string;
  tenantName: string;
  token: string;
}
// Default configuration - will be overridden by runtime config from Action Center
const defaultConfig: UiPathConfig = {
  baseUrl: 'https://alpha.uipath.com',
  orgName: 'popoc',
  tenantName: 'ao',
  token: 'rt_33422F1B06982CAD229E6871C3BBD3FE6461AB45499D41DBB732A2451D224C28-1'
};
let currentConfig = { ...defaultConfig };
/**
 * Initialize or reinitialize the SDK with runtime configuration
 * This is called when the Action Center provides runtime configuration
 */
export const initializeSdk = (config: UiPathConfig): void => {
  currentConfig = { ...config };
  console.log('UiPath SDK initialized with runtime config:', {
    baseUrl: config.baseUrl,
    orgName: config.orgName,
    tenantName: config.tenantName,
    token: config.token.substring(0, 10) + '...'
  });
};
/**
 * Get current SDK configuration
 */
export const getConfig = (): UiPathConfig => {
  return { ...currentConfig };
};
/**
 * Update authentication token
 */
export const updateToken = (token: string): void => {
  currentConfig.token = token;
  console.log('UiPath SDK token updated');
};
// SDK interface for Action Center integration
const sdk = {
  taskEvents: {
    getTaskDetailsFromActionCenter: (callback: (data: any) => void) => {
      // This will be implemented in the component that uses it
      // The actual implementation is in LoanApplicationForm.tsx
      console.log('getTaskDetailsFromActionCenter called');
      return callback;
    },
    initializeInActionCenter: () => {
      console.log('Initializing in Action Center');
    },
    dataChanged: (data: any) => {
      console.log('Data changed:', data);
    },
    completeTask: (outcome: string, data: any) => {
      console.log('Task completed:', outcome, data);
    }
  },
  updateToken
};
export default sdk;