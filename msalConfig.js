export const msalConfig = {
  auth: {
    clientId: 'c5ef4fec-a4aa-48d9-a652-050720e5d61d', // Application (client) ID from Azure AD
    authority:
      'https://login.microsoftonline.com/bfa3dfb0-91d5-4bf7-9a0c-fbf6ff337187', // For single-tenant use /common for multi-tenant
    redirectUri:
      'msauth://com.godrejproperties.quality/VzSiQcXRmi2kyjzcA%2BmYLEtbGVs%3D', // Replace with your redirect URI
  },
  cache: {
    cacheLocation: 'localStorage', // To store tokens in the local storage
    storeAuthStateInCookie: true, // Recommended for cross-browser compatibility
  },
};
