export const configuration = {
  language: {
    default: 'en'
  },
  api: {
    refreshTokenEndpoint: '/auth/refresh'
  },
  cookies: {
    keys: {
      isAuthenticated: 'is_authenticated'
    }
  },
  map: {
    defaultCoords: {
      latitude: 54.4771522,
      longitude: -3.4253712
    },
    defaultZoom: 14,
    initialZoom: 5
  },
  filters: {
    minPossiblePrice: 0,
    maxPossiblePrice: 900
  }
};
