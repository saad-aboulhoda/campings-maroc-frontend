// API configuration
export const config = {
  app: {
    name: 'Campings Maroc',
    version: '1.0.0',
    author: 'Saad Aboulhoda',
    authorUrl: 'https://github.com/saad-aboulhoda',
  },
  api: {
    baseUrl: 'http://localhost:8080/v1',
  },
  auth: {
    keycloak: {
      url: 'http://localhost:8180',
      realm: 'campings-maroc',
      clientId: 'campings-web',
    },
    // Refresh the access token when it has less than this many seconds left.
    minValiditySeconds: 30,
  },
  notification: {
    toastDuration: 5000,
  },
  reservation: {
    maxGuests: 20,
    maxNights: 30,
  },
};
