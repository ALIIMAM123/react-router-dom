    // store.js or a separate persistConfig.js
    import storage from 'redux-persist/lib/storage'; // defaults to localStorage for web

    export const persistConfig = {
      key: 'root', // unique key for your persisted state
      storage,
      // whitelist: ['user', 'settings'], // only persist these slices
      // blacklist: ['ephemeralData'], // do not persist these slices
    };