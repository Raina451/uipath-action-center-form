import { UiPath } from 'uipath-sdk';

let sdk = new UiPath({
  baseUrl: 'https://alpha.uipath.com',
  orgName: 'popoc',
  tenantName: 'ao',
  secret: 'rt_33422F1B06982CAD229E6871C3BBD3FE6461AB45499D41DBB732A2451D224C28-1'
});

/**
 * Initialize or reinitialize the SDK with runtime configuration
 */
export const initializeSdk = (config: {
  baseUrl: string;
  orgName: string;
  tenantName: string;
  token: string;
}): void => {
  sdk = new UiPath({
    baseUrl: config.baseUrl,
    orgName: config.orgName,
    tenantName: config.tenantName,
    secret: config.token
  });
  console.log('UiPath SDK initialized with runtime config');
};

export default sdk;