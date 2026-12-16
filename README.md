<p align="center">
  <img src="docs/app-icon-512.png" alt="Nivora logo" width="120" />
</p>

<h1 align="center">Nivora</h1>

<p align="center">
  <strong>One platform. A healthier tomorrow.</strong><br/>
  A private, open-source Android app for managing everyday money and medicines.
</p>

<p align="center">
  <a href="LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-blue.svg"></a>
  <img alt="Platform: Android 7.0+" src="https://img.shields.io/badge/platform-Android%207.0%2B-3DDC84.svg">
  <img alt="Min SDK 24" src="https://img.shields.io/badge/minSdk-24-informational.svg">
  <img alt="Target SDK 35" src="https://img.shields.io/badge/targetSdk-35-informational.svg">
  <img alt="Data stays on device" src="https://img.shields.io/badge/data-on--device%20only-success.svg">
</p>

Nivora helps you keep track of two daily things: **your money** and **your
medicines**. No sign-up is needed, and your data stays on your phone.

## What you can do

**Money**

- Add and search expenses. Type `250 swiggy` or paste a bank SMS to fill one in quickly.
- Scan a bill with your camera to read the amount.
- Set a monthly budget for each category.
- Split bills with flatmates and see who owes whom.
- Track upcoming bills and see how much is safe to spend.
- See where your money went each month.

**Medicines**

- Set dose times and mark each dose taken or skipped.
- Get a warning when stock is low, or when two medicines share an ingredient.
- Prepare a WhatsApp message to a caregiver if a dose is missed (you tap send).
- Share a report of taken and missed doses with your doctor.

There is also a large-text mode.

## Install

1. Open the [Releases](../../releases) page and download the latest `.apk`.
2. Open the file on your phone. If asked, allow **Install unknown apps**.
3. Open Nivora and set up your profile.

You need Android 7.0 or newer. To update, install the new APK over the old one;
your data is kept. Each release includes a `.sha256` file to check your download.

## Your privacy

- Your data is stored only on your phone. There is no account, ads or tracking.
- The app works fully offline and has no internet permission.
- The camera is used only when you photograph a bill. Nivora does not ask for SMS, contacts or location.
- Nivora is a reminder tool, not medical advice.

## Backup and restore

Go to **Settings, Backup and Restore**. **Export** saves your data to a file and
**Import** brings it back (this replaces the current data). Export a backup before
changing phones or uninstalling.

## Good to know

- WhatsApp messages and UPI payments open other apps, which need internet.
- Medicine reminders work only while the app is running.
- Always check the amount after scanning a bill.
- Amounts are in Indian rupees, and UPI payments work only in India.
- There are no automated tests yet; testing is manual.

## Contributing

Issues and small PRs are welcome. If Nivora is useful to you, a star helps other
people find it. Developers can start with the [Developer Guide](docs/DEVELOPMENT.md).

## Contributors

- [@BenjaminSk-04](https://github.com/BenjaminSk-04)
- [@deepakraja123official-oss](https://github.com/deepakraja123official-oss)
- [@Chandeesh637](https://github.com/Chandeesh637)
- [@Aadhithiyan-sk](https://github.com/Aadhithiyan-sk)
- [@Dharneesh-v](https://github.com/Dharneesh-v)

## Acknowledgements

- [Tailwind CSS](https://tailwindcss.com/) for styling
- [Inter](https://rsms.me/inter/) typeface
- [Tesseract.js](https://github.com/naptha/tesseract.js) for in-browser OCR

## License

Released under the [MIT License](LICENSE).
