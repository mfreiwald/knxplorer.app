// English copy. Strings may contain inline HTML (rendered via set:html). Shape is the source of truth for `Dict`.
const mail = 'knxplorer@freiwald.dev';
const ph = (s: string) => `<mark class="ph" data-placeholder>[${s}]</mark>`;

export const en = {
  meta: {
    ogLocale: 'en_US',
    homeTitle: 'KNXplorer — KNX bus monitor for iPhone, iPad & Mac',
    homeDescription:
      'See your KNX bus live and decoded. Group monitor, ETS project import, filters, sending telegrams and a raw bus monitor. For iPhone, iPad and Mac.',
    supportTitle: 'Support — KNXplorer',
    supportDescription: 'Help with gateways, ETS project import, subscriptions and restoring purchases in KNXplorer.',
    privacyTitle: 'Privacy Policy — KNXplorer',
    privacyDescription: 'KNXplorer does not track you. No analytics, no data collected by the developer.',
    legalTitle: 'Legal notice — KNXplorer',
    legalDescription: 'Legal notice (Impressum) for KNXplorer and knxplorer.app.',
  },
  nav: {
    features: 'Features',
    plans: 'Plans',
    faq: 'FAQ',
    support: 'Support',
    beta: 'Join the beta',
    menu: 'Menu',
    langLabel: 'Language',
    skip: 'Skip to content',
  },
  hero: {
    eyebrow: 'Beta · iPhone, iPad &amp; Mac',
    title: 'Your KNX bus.<br /><em>Live</em> and decoded.',
    sub: 'KNXplorer shows every telegram on your KNX installation with name, room and value. Import your ETS project, filter in seconds, switch and dim right on site.',
    ctaBeta: 'Join the beta',
    ctaPlans: 'See plans',
    storeSoon: 'Coming soon to the App Store',
    storeBadge: 'Download on the App Store',
    shotAlt: 'KNXplorer overview on iPhone: gateway, bus activity and key group addresses',
    mockLabel: 'Illustration of the KNXplorer group monitor',
  },
  features: {
    eyebrow: 'On the bus',
    title: 'Everything your installation says. In plain words.',
    items: [
      {
        key: 'monitor',
        addr: '1.1.1',
        tag: 'Group monitor',
        title: 'Every telegram, <em>readable</em>.',
        text: 'Source, group address, name, room and decoded value — as it happens. No more guessing what 3/1/12 means.',
      },
      {
        key: 'project-rooms',
        addr: '1.1.2',
        tag: 'ETS project',
        title: 'Import your project. See your <em>building</em>.',
        text: 'Rooms, devices and group addresses straight from your <code>.knxproj</code>. Password-protected projects work too.',
      },
      {
        key: 'monitor-filter',
        addr: '1.1.3',
        tag: 'Filters',
        title: 'Any telegram in <em>seconds</em>.',
        text: 'Filter by room, function or sender. Save filters and pick them up on the next service call.',
      },
      {
        key: 'ga-detail',
        addr: '1.1.4',
        tag: 'Group addresses',
        title: 'Every address <em>at a glance</em>.',
        text: 'Current value, history and datapoint type for each group address. Pin the ones you check most.',
      },
      {
        key: 'send',
        addr: '1.1.5',
        tag: 'Send telegrams',
        title: 'Test without a <em>laptop</em>.',
        text: 'Switch, dim and write values from your phone. Read requests included — right where the actuator is.',
      },
      {
        key: 'busmonitor',
        addr: '1.1.6',
        tag: 'Bus monitor · Premium',
        title: 'Raw telegrams for <em>pros</em>.',
        text: 'Source, destination, APCI and payload, unfiltered. Export to CSV or JSON for your records.',
      },
    ],
    extrasTitle: 'Also on board',
    extras: [
      { label: 'iPhone, iPad, Mac', text: 'One app, one subscription, all your devices.' },
      { label: 'iCloud sync', text: 'Projects and gateways follow you — in your private iCloud.' },
      { label: 'Siri &amp; Shortcuts', text: 'Read and switch group addresses from Shortcuts.' },
      { label: 'Widgets', text: 'Your key addresses on the Home Screen.' },
      { label: 'No tracking', text: 'No analytics, no ads, no account.' },
    ],
    shotPending: 'Screenshot follows',
  },
  plans: {
    eyebrow: 'Plans',
    title: 'Start free. Upgrade when the job needs it.',
    intro: 'Subscriptions run through the App Store and can be cancelled anytime.',
    tiers: [
      { name: 'Free', price: '€0', period: '', note: 'Look around' },
      { name: 'Pro', price: '€4.99', period: '/ month · €39.99 / year', note: 'For your own home' },
      { name: 'Premium', price: '€9.99', period: '/ month · €79.99 / year', note: 'For integrators' },
    ],
    rows: [
      { label: 'Live group monitor', values: ['30 min / month', 'Unlimited', 'Unlimited'] },
      { label: 'Gateways', values: ['1', '2', 'Unlimited'] },
      { label: 'ETS project import', values: ['—', '2 projects', 'Unlimited'] },
      { label: 'Saved filters', values: ['3', 'Unlimited', 'Unlimited'] },
      { label: 'Full datapoint decoding', values: ['Basic', 'yes', 'yes'] },
      { label: 'Send telegrams', values: ['—', 'yes', 'yes'] },
      { label: 'Raw bus monitor', values: ['—', '—', 'yes'] },
      { label: 'Export CSV / JSON', values: ['—', '—', 'yes'] },
      { label: 'iPhone, iPad &amp; Mac, iCloud sync', values: ['yes', 'yes', 'yes'] },
    ],
    yes: 'Included',
    no: 'Not included',
    footnote:
      'Prices shown for Germany incl. VAT. The price in your App Store applies. Downgrading never deletes data — it is just paused until you upgrade again.',
  },
  faq: {
    eyebrow: 'FAQ',
    title: 'Short answers.',
    items: [
      {
        q: 'Which gateway do I need?',
        a: 'A KNX IP interface or IP router that supports <strong>KNXnet/IP tunneling</strong>. KNXplorer finds gateways on your network automatically, or you enter the IP address yourself.',
      },
      {
        q: 'Do I need ETS or a project file?',
        a: 'No. The monitor works right away and shows group addresses and values. With your <code>.knxproj</code> (Pro) you also get names, rooms and datapoint types.',
      },
      {
        q: 'Is my data sent anywhere?',
        a: 'No. KNXplorer only talks to your gateway on your local network. Projects sync through your own private iCloud, if you use it. There is no analytics and no server of ours.',
      },
      {
        q: 'Does one subscription cover iPhone and Mac?',
        a: 'Yes. Sign in with the same Apple ID and your plan is available on iPhone, iPad and Mac.',
      },
      {
        q: 'When will it be in the App Store?',
        a: `Soon. KNXplorer is in beta right now. Want to test it on your installation? Write to <a href="mailto:${mail}">${mail}</a>.`,
      },
    ],
    more: 'More answers on the support page',
  },
  beta: {
    eyebrow: 'Beta',
    title: 'Got a KNX installation? Test KNXplorer before launch.',
    text: 'I am looking for beta testers — home owners and integrators alike. You get early access via TestFlight, I get honest feedback. Just send a short mail with your gateway model.',
    cta: 'Become a beta tester',
    subject: 'KNXplorer beta',
    or: 'or write to',
  },
  footer: {
    tagline: 'KNX bus monitor &amp; project explorer for iPhone, iPad and Mac.',
    product: 'App',
    legal: 'Legal',
    support: 'Support',
    privacy: 'Privacy',
    legalNotice: 'Legal notice',
    terms: 'Terms of use (Apple EULA)',
    contact: 'Contact',
    made: 'Made in Germany by',
    trademark:
      'KNX is a registered trademark of the KNX Association. KNXplorer is an independent app and not affiliated with the KNX Association. Apple, iPhone, iPad, Mac, iCloud and App Store are trademarks of Apple Inc.',
  },
  support: {
    eyebrow: 'Support',
    title: 'How can I help?',
    intro: 'Answers to the most common questions. If yours is missing, write me — I read every mail.',
    groups: [
      {
        id: 'connection',
        title: 'Gateway &amp; connection',
        items: [
          {
            q: 'Which gateways are supported?',
            a: 'Any KNX IP interface or IP router that supports <strong>KNXnet/IP tunneling</strong> (KNX IP interfaces and most IP routers). KNXplorer opens a tunneling connection to the gateway on UDP port 3671.',
          },
          {
            q: 'Tunneling or routing — what is the difference?',
            a: '<strong>Tunneling</strong> is a point-to-point connection between the app and one gateway. It is reliable, works with interfaces and routers, and is what KNXplorer uses. <strong>Routing</strong> sends telegrams as IP multicast between KNX IP routers. Pure routing connections (without tunneling) are not supported yet — most IP routers offer tunneling in addition, so use that.',
          },
          {
            q: 'KNXplorer does not find my gateway.',
            a: 'Make sure your iPhone or Mac is on the same network as the gateway (not a guest Wi-Fi), and that KNXplorer may use the local network: <em>Settings → Privacy &amp; Security → Local Network → KNXplorer</em>. If discovery is blocked in your network, add the gateway manually with its IP address and port 3671.',
          },
          {
            q: 'The connection is refused or drops.',
            a: 'Many interfaces only offer a limited number of tunneling connections. Close ETS or other visualisations that use the same tunnel, or assign a free tunnel in the gateway. KNX IP Secure is not supported yet.',
          },
        ],
      },
      {
        id: 'project',
        title: 'ETS project',
        items: [
          {
            q: 'How do I import my project?',
            a: 'Export the project in ETS as <code>.knxproj</code> and open it in KNXplorer — from the Files app or with the import button in the app. Import is part of Pro and Premium.',
          },
          {
            q: 'My project is password-protected.',
            a: 'No problem. KNXplorer asks for the project password during import. The password is used only on your device to open the file and is never sent anywhere.',
          },
          {
            q: 'What do I get from the import?',
            a: 'Building structure, rooms, devices and group addresses with names and datapoint types. The monitor then shows names and decoded values instead of bare addresses.',
          },
        ],
      },
      {
        id: 'subscription',
        title: 'Subscription &amp; purchases',
        items: [
          {
            q: 'How do I manage or cancel my subscription?',
            a: 'Subscriptions are handled by Apple. On iPhone or iPad: <em>Settings → [your name] → Subscriptions → KNXplorer</em>. On Mac: <em>App Store → your account → Account Settings → Subscriptions → Manage</em>. Or directly in KNXplorer: <em>Settings → Subscription → Manage Subscription</em>. Cancel at least 24 hours before the renewal date.',
          },
          {
            q: 'How do I restore my purchases?',
            a: 'Open KNXplorer → <em>Settings → Subscription → Restore Purchases</em>. Make sure you are signed in with the Apple ID you used to subscribe.',
          },
          {
            q: 'Can I get a refund?',
            a: 'Refunds are handled by Apple, not by me. Request one at <a href="https://reportaproblem.apple.com">reportaproblem.apple.com</a>.',
          },
          {
            q: 'What happens if I downgrade?',
            a: 'Nothing is deleted. Projects and gateways above your plan’s limit are paused and come back as soon as you upgrade again.',
          },
        ],
      },
      {
        id: 'data',
        title: 'Data &amp; devices',
        items: [
          {
            q: 'Which devices are supported?',
            a: 'iPhone, iPad and Mac with iOS, iPadOS or macOS 27.2 or later. One subscription covers all devices with the same Apple ID.',
          },
          {
            q: 'How does sync work?',
            a: 'If you are signed in to iCloud, projects and gateways sync through your private iCloud. I have no access to that data. Without iCloud, everything stays on the device.',
          },
        ],
      },
    ],
    contact: {
      title: 'Still stuck?',
      text: 'Send me a mail. It helps if you include:',
      checklist: [
        'Device and OS version (e.g. iPhone 16, iOS 27.2)',
        'KNXplorer version (Settings → About)',
        'Gateway make and model',
        'What you did and what happened — screenshots welcome',
      ],
      cta: 'Write to support',
      subject: 'KNXplorer support',
      response: 'KNXplorer is built by one developer. I usually answer within a few days.',
    },
  },
  privacy: {
    eyebrow: 'Privacy',
    title: 'Privacy Policy',
    updated: 'Last updated: November 28, 2026',
    summary:
      '<strong>Short version:</strong> KNXplorer does not track you. No analytics, no advertising, no third-party SDKs, no account. The developer does not collect any data through the app. Your projects stay on your device and, if you use iCloud, in your private iCloud.',
    sections: [
      {
        h: 'Controller',
        body: [
          `Michael Freiwald, ${ph('street and number')}, ${ph('postcode and city')}, Germany. Email: <a href="mailto:${mail}">${mail}</a>. See also the <a href="/legal">legal notice</a>.`,
        ],
      },
      {
        h: 'Data in the app',
        body: [
          'KNXplorer stores the data you work with on your device: imported ETS projects (building structure, rooms, devices, group addresses), gateway settings (name, IP address, port), saved filters, pinned addresses and app settings. Telegrams shown in the monitor are kept on your device only. Exports (CSV, JSON) are created on your device and shared only when you choose to.',
          'If you import a password-protected project, the password is used only on your device to open the file. It is never transmitted.',
          'None of this data is sent to the developer or to third parties.',
        ],
      },
      {
        h: 'iCloud sync',
        body: [
          'If you are signed in to iCloud, KNXplorer syncs projects and gateways via Apple CloudKit to the <strong>private database of your iCloud account</strong>. This data is stored and processed by Apple on your behalf; the developer has no access to it. Apple’s privacy policy applies: <a href="https://www.apple.com/legal/privacy/">apple.com/legal/privacy</a>.',
          'You can turn off iCloud for KNXplorer in your device settings and delete the stored data under <em>Settings → [your name] → iCloud → Manage Storage</em>.',
        ],
      },
      {
        h: 'Local network',
        body: [
          'To show and send telegrams, KNXplorer communicates over your local network with your KNX IP gateway (KNXnet/IP over UDP) and searches the local network for gateways. Your device asks for permission to access the local network. This communication stays within your network.',
          'Apart from Apple services (App Store, StoreKit, iCloud), KNXplorer does not connect to any server. There is no server operated by the developer.',
        ],
      },
      {
        h: 'Subscriptions and purchases',
        body: [
          'Subscriptions are sold and processed by Apple through the App Store (StoreKit). The developer receives no payment data and no personal data about you. The app only checks with Apple which plan is active, to unlock features. Apple’s terms and privacy policy apply.',
        ],
      },
      {
        h: 'Crash reports and statistics from Apple',
        body: [
          'If you have allowed sharing with app developers in your device settings (<em>Settings → Privacy &amp; Security → Analytics &amp; Improvements</em>), Apple may provide the developer with anonymised crash reports and aggregated usage statistics. The developer cannot identify you from them.',
        ],
      },
      {
        h: 'Beta testing via TestFlight',
        body: [
          'If you take part in the beta, Apple’s TestFlight shares with the developer the name and email address you were invited with, as well as crash reports, the feedback you send, and technical information such as device model, OS version and install date. This data is used only to run the beta and improve the app (Art. 6(1)(b) and (f) GDPR) and is deleted when the beta ends or on request. Apple’s TestFlight terms apply.',
        ],
      },
      {
        h: 'Contact by email',
        body: [
          'If you write to me, I process your email address and message to answer you (Art. 6(1)(b) and (f) GDPR). Messages are deleted once they are no longer needed, unless legal retention periods apply.',
        ],
      },
      {
        h: 'This website',
        body: [
          'knxplorer.app is hosted by Cloudflare, Inc. (Cloudflare Workers). When you visit the site, Cloudflare processes technically necessary data — IP address, date and time, requested page, browser and operating system — to deliver the site and protect it against attacks (Art. 6(1)(f) GDPR). Cloudflare is certified under the EU–US Data Privacy Framework.',
          'The website uses no analytics and no tracking. Fonts are served from this domain; no third-party content is loaded.',
          'To show you the right language, the site reads the language setting your browser sends (Accept-Language) and, if you prefer German, forwards you to the German version. This is not stored. If you pick a language with the language switch, the site sets one functional cookie, <code>lang</code>, containing only <code>en</code> or <code>de</code>, so your choice sticks. It expires after one year and is not used for anything else (§ 25(2) TDDDG).',
        ],
      },
      {
        h: 'Your rights',
        body: [
          'Under the GDPR you have the right to access, rectification, erasure, restriction of processing, data portability and to object. You can also lodge a complaint with a data protection supervisory authority.',
          'Because the developer does not store any app data, you control it yourself: deleting the app removes local data; iCloud data can be deleted in your iCloud settings.',
        ],
      },
      {
        h: 'Changes',
        body: ['If the app or this policy changes, the updated version will be published here.'],
      },
    ],
  },
  legal: {
    eyebrow: 'Legal',
    title: 'Legal notice',
    note: 'Information pursuant to § 5 DDG (German Digital Services Act). The <a href="/de/impressum">German version</a> is authoritative.',
    sections: [
      {
        h: 'Provider',
        body: [`Michael Freiwald<br />${ph('street and number')}<br />${ph('postcode and city')}<br />Germany`],
      },
      {
        h: 'Contact',
        body: [`Email: <a href="mailto:${mail}">${mail}</a><br />Phone: ${ph('phone number')}`],
      },
      {
        h: 'VAT ID',
        body: [`VAT identification number pursuant to § 27a UStG: ${ph('VAT ID, if any — otherwise remove this section')}`],
      },
      {
        h: 'Consumer dispute resolution',
        body: ['I am neither willing nor obliged to take part in dispute resolution proceedings before a consumer arbitration board.'],
      },
      {
        h: 'Terms of use',
        body: [
          'KNXplorer is provided under Apple’s <a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/">Licensed Application End User License Agreement (EULA)</a>.',
        ],
      },
      {
        h: 'Trademarks',
        body: [
          'KNX is a registered trademark of the KNX Association. KNXplorer is an independent app and not affiliated with the KNX Association. Apple, iPhone, iPad, Mac, iCloud and App Store are trademarks of Apple Inc.',
        ],
      },
    ],
  },
  common: {
    placeholderBanner: 'Draft: highlighted fields are placeholders and will be filled before launch.',
    backHome: 'Back to home',
    onThisPage: 'On this page',
  },
};
