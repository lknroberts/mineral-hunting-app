import type { ConfigContext, ExpoConfig } from 'expo/config';

/** Every value sign-in needs (see .env.example and docs/SIGN_IN_SETUP.md). */
const REQUIRED_FOR_RELEASE = [
  'EXPO_PUBLIC_FIREBASE_API_KEY',
  'EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN',
  'EXPO_PUBLIC_FIREBASE_PROJECT_ID',
  'EXPO_PUBLIC_FIREBASE_APP_ID',
  'EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID',
  'EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID',
];

/**
 * Builds on app.json. The Google Sign-In build plugin needs your iOS client ID's URL scheme,
 * so it's only added once EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID is set (see .env.example).
 */
export default ({ config }: ConfigContext): ExpoConfig => {
  // An App Store build without these would show "Sign-in isn't set up yet", which App Review
  // rejects. Stop the EAS production build early instead of shipping that.
  if (process.env.EAS_BUILD === 'true' && process.env.EAS_BUILD_PROFILE === 'production') {
    const missing = REQUIRED_FOR_RELEASE.filter((key) => !process.env[key]);
    if (missing.length > 0) {
      throw new Error(
        `Production build is missing ${missing.join(', ')}. ` +
          'Add them to the EAS "production" environment (see docs/APP_STORE.md, step 2).'
      );
    }
  }

  const iosClientId = process.env.EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID;
  const plugins = [...(config.plugins ?? [])];

  if (iosClientId) {
    // "1234-abc.apps.googleusercontent.com" → "com.googleusercontent.apps.1234-abc"
    const iosUrlScheme = `com.googleusercontent.apps.${iosClientId.replace(/\.apps\.googleusercontent\.com$/, '')}`;
    plugins.push(['@react-native-google-signin/google-signin', { iosUrlScheme }]);
  }

  return { ...config, name: config.name ?? 'Mineral Hunter', slug: config.slug ?? 'mineral-hunting-app', plugins };
};
