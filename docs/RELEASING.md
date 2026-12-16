# Releasing

## One-time setup

Add these repository secrets (Settings, Secrets and variables, Actions):
`SIGNING_KEYSTORE_BASE64`, `SIGNING_STORE_PASSWORD`, `SIGNING_KEY_ALIAS`, `SIGNING_KEY_PASSWORD`.

## Each release

1. Raise `versionCode` and `versionName` in `android/app/build.gradle.kts`.
2. Add a `## [1.2]` section to `CHANGELOG.md` with Added, Changed and Fixed.
3. Commit, then run `git tag v1.2 && git push origin main v1.2`.

GitHub builds the signed APK and publishes it with those notes.
