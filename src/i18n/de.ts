// Deutsche Texte. Strings dürfen Inline-HTML enthalten (set:html). Form muss en.ts entsprechen.
import type { en } from './en';

const mail = 'knxplorer@freiwald.dev';
const ph = (s: string) => `<mark class="ph" data-placeholder>[${s}]</mark>`;

export const de: typeof en = {
  meta: {
    ogLocale: 'de_DE',
    homeTitle: 'KNXplorer — KNX-Busmonitor für iPhone, iPad & Mac',
    homeDescription:
      'Dein KNX-Bus live und lesbar. Gruppenmonitor, ETS-Projektimport, Filter, Telegramme senden und roher Busmonitor. Für iPhone, iPad und Mac.',
    supportTitle: 'Support — KNXplorer',
    supportDescription: 'Hilfe zu Gateways, ETS-Projektimport, Abos und dem Wiederherstellen von Käufen in KNXplorer.',
    privacyTitle: 'Datenschutzerklärung — KNXplorer',
    privacyDescription: 'KNXplorer trackt dich nicht. Keine Analytics, keine Datenerhebung durch den Entwickler.',
    legalTitle: 'Impressum — KNXplorer',
    legalDescription: 'Impressum von KNXplorer und knxplorer.app.',
  },
  nav: {
    features: 'Funktionen',
    plans: 'Pläne',
    faq: 'FAQ',
    support: 'Support',
    beta: 'Beta testen',
    menu: 'Menü',
    langLabel: 'Sprache',
    skip: 'Zum Inhalt springen',
  },
  hero: {
    eyebrow: 'Beta · iPhone, iPad &amp; Mac',
    title: 'Dein <span class="nowrap">KNX-Bus.</span><br /><em>Live</em> und lesbar.',
    sub: 'KNXplorer zeigt jedes Telegramm deiner KNX-Anlage mit Name, Raum und Wert. ETS-Projekt importieren, in Sekunden filtern, direkt vor Ort schalten und dimmen.',
    ctaBeta: 'Beta testen',
    ctaPlans: 'Pläne ansehen',
    storeSoon: 'Bald im App Store',
    storeBadge: 'Laden im App Store',
    shotAlt: 'KNXplorer-Übersicht auf dem iPhone: Gateway, Busaktivität und wichtigste Gruppenadressen',
    mockLabel: 'Illustration des KNXplorer-Gruppenmonitors',
  },
  features: {
    eyebrow: 'Am Bus',
    title: 'Alles, was deine Anlage sagt. In Klartext.',
    items: [
      {
        key: 'monitor',
        addr: '1.1.1',
        tag: 'Gruppenmonitor',
        title: 'Jedes Telegramm, <em>lesbar</em>.',
        text: 'Quelle, Gruppenadresse, Name, Raum und dekodierter Wert — in Echtzeit. Nie wieder rätseln, was 3/1/12 ist.',
      },
      {
        key: 'project-rooms',
        addr: '1.1.2',
        tag: 'ETS-Projekt',
        title: 'Projekt importieren. <em>Gebäude</em> da.',
        text: 'Räume, Geräte und Gruppenadressen direkt aus deiner <code>.knxproj</code>. Auch passwortgeschützte Projekte.',
      },
      {
        key: 'monitor-filter',
        addr: '1.1.3',
        tag: 'Filter',
        title: 'Jedes Telegramm in <em>Sekunden</em>.',
        text: 'Nach Raum, Funktion oder Sender filtern. Filter speichern und beim nächsten Einsatz wiederverwenden.',
      },
      {
        key: 'ga-detail',
        addr: '1.1.4',
        tag: 'Gruppenadressen',
        title: 'Jede Adresse <em>im Blick</em>.',
        text: 'Aktueller Wert, Verlauf und Datenpunkttyp jeder Gruppenadresse. Die wichtigsten anheften.',
      },
      {
        key: 'send',
        addr: '1.1.5',
        tag: 'Telegramme senden',
        title: 'Testen ohne <em>Laptop</em>.',
        text: 'Schalten, dimmen und Werte schreiben — vom iPhone aus. Leseanfragen inklusive, direkt am Aktor.',
      },
      {
        key: 'busmonitor',
        addr: '1.1.6',
        tag: 'Busmonitor · Premium',
        title: 'Rohe Telegramme für <em>Profis</em>.',
        text: 'Quelle, Ziel, APCI und Nutzdaten, ungefiltert. Export als CSV oder JSON für die Dokumentation.',
      },
    ],
    extrasTitle: 'Außerdem an Bord',
    extras: [
      { label: 'iPhone, iPad, Mac', text: 'Eine App, ein Abo, alle Geräte.' },
      { label: 'iCloud-Sync', text: 'Projekte und Gateways auf allen Geräten — in deinem privaten iCloud.' },
      { label: 'Siri &amp; Kurzbefehle', text: 'Gruppenadressen per Kurzbefehl lesen und schalten.' },
      { label: 'Widgets', text: 'Die wichtigsten Adressen auf dem Home-Bildschirm.' },
      { label: 'Kein Tracking', text: 'Keine Analytics, keine Werbung, kein Account.' },
    ],
    shotPending: 'Screenshot folgt',
  },
  plans: {
    eyebrow: 'Pläne',
    title: 'Kostenlos starten. Upgraden, wenn der Job es braucht.',
    intro: 'Abos laufen über den App Store und sind jederzeit kündbar.',
    tiers: [
      { name: 'Free', price: '0 €', period: '', note: 'Zum Reinschauen' },
      { name: 'Pro', price: '4,99 €', period: '/ Monat · 39,99 € / Jahr', note: 'Fürs eigene Haus' },
      { name: 'Premium', price: '9,99 €', period: '/ Monat · 79,99 € / Jahr', note: 'Für Integratoren' },
    ],
    rows: [
      { label: 'Live-Gruppenmonitor', values: ['30 Min. / Monat', 'Unbegrenzt', 'Unbegrenzt'] },
      { label: 'Gateways', values: ['1', '2', 'Unbegrenzt'] },
      { label: 'ETS-Projektimport', values: ['—', '2 Projekte', 'Unbegrenzt'] },
      { label: 'Gespeicherte Filter', values: ['3', 'Unbegrenzt', 'Unbegrenzt'] },
      { label: 'Volle Datenpunkt-Dekodierung', values: ['Basis', 'yes', 'yes'] },
      { label: 'Telegramme senden', values: ['—', 'yes', 'yes'] },
      { label: 'Roher Busmonitor', values: ['—', '—', 'yes'] },
      { label: 'Export CSV / JSON', values: ['—', '—', 'yes'] },
      { label: 'iPhone, iPad &amp; Mac, iCloud-Sync', values: ['yes', 'yes', 'yes'] },
    ],
    yes: 'Enthalten',
    no: 'Nicht enthalten',
    footnote:
      'Preise für Deutschland inkl. MwSt. Maßgeblich ist der Preis in deinem App Store. Ein Downgrade löscht nie Daten — sie sind nur pausiert, bis du wieder upgradest.',
  },
  faq: {
    eyebrow: 'FAQ',
    title: 'Kurze Antworten.',
    items: [
      {
        q: 'Welches Gateway brauche ich?',
        a: 'Eine KNX-IP-Schnittstelle oder einen IP-Router mit <strong>KNXnet/IP Tunneling</strong>. KNXplorer findet Gateways im Netzwerk automatisch, oder du gibst die IP-Adresse selbst ein.',
      },
      {
        q: 'Brauche ich ETS oder eine Projektdatei?',
        a: 'Nein. Der Monitor funktioniert sofort und zeigt Gruppenadressen und Werte. Mit deiner <code>.knxproj</code> (Pro) kommen Namen, Räume und Datenpunkttypen dazu.',
      },
      {
        q: 'Werden meine Daten irgendwohin geschickt?',
        a: 'Nein. KNXplorer spricht nur mit deinem Gateway im lokalen Netzwerk. Projekte synchronisieren über dein eigenes privates iCloud, falls du es nutzt. Keine Analytics, kein eigener Server.',
      },
      {
        q: 'Gilt ein Abo für iPhone und Mac?',
        a: 'Ja. Mit derselben Apple-ID steht dein Plan auf iPhone, iPad und Mac zur Verfügung.',
      },
      {
        q: 'Wann kommt die App in den App Store?',
        a: `Bald. KNXplorer ist gerade in der Beta. Lust, es an deiner Anlage zu testen? Schreib an <a href="mailto:${mail}">${mail}</a>.`,
      },
    ],
    more: 'Mehr Antworten auf der Support-Seite',
  },
  beta: {
    eyebrow: 'Beta',
    title: 'KNX-Anlage zur Hand? Teste KNXplorer vor dem Launch.',
    text: 'Ich suche Beta-Tester — Hausbesitzer genauso wie Integratoren. Du bekommst frühen Zugang über TestFlight, ich ehrliches Feedback. Einfach kurze Mail mit deinem Gateway-Modell.',
    cta: 'Beta-Tester werden',
    subject: 'KNXplorer Beta',
    or: 'oder schreib an',
  },
  footer: {
    tagline: 'KNX-Busmonitor &amp; Projekt-Explorer für iPhone, iPad und Mac.',
    product: 'App',
    legal: 'Rechtliches',
    support: 'Support',
    privacy: 'Datenschutz',
    legalNotice: 'Impressum',
    terms: 'Nutzungsbedingungen (Apple-EULA)',
    contact: 'Kontakt',
    made: 'Gebaut in Deutschland von',
    trademark:
      'KNX ist eine eingetragene Marke der KNX Association. KNXplorer ist eine unabhängige App und steht in keiner Verbindung zur KNX Association. Apple, iPhone, iPad, Mac, iCloud und App Store sind Marken der Apple Inc.',
  },
  support: {
    eyebrow: 'Support',
    title: 'Wie kann ich helfen?',
    intro: 'Antworten auf die häufigsten Fragen. Fehlt deine, schreib mir — ich lese jede Mail.',
    groups: [
      {
        id: 'verbindung',
        title: 'Gateway &amp; Verbindung',
        items: [
          {
            q: 'Welche Gateways werden unterstützt?',
            a: 'Alle KNX-IP-Schnittstellen und IP-Router mit <strong>KNXnet/IP Tunneling</strong> (IP-Schnittstellen und die meisten IP-Router). KNXplorer baut eine Tunneling-Verbindung zum Gateway auf UDP-Port 3671 auf.',
          },
          {
            q: 'Tunneling oder Routing — was ist der Unterschied?',
            a: '<strong>Tunneling</strong> ist eine Punkt-zu-Punkt-Verbindung zwischen App und einem Gateway. Zuverlässig, funktioniert mit Schnittstellen und Routern — und genau das nutzt KNXplorer. <strong>Routing</strong> verteilt Telegramme per IP-Multicast zwischen KNX-IP-Routern. Reine Routing-Verbindungen (ohne Tunneling) werden noch nicht unterstützt — die meisten IP-Router bieten zusätzlich Tunneling an, nimm das.',
          },
          {
            q: 'KNXplorer findet mein Gateway nicht.',
            a: 'Prüfe, ob iPhone oder Mac im selben Netzwerk wie das Gateway sind (kein Gast-WLAN) und ob KNXplorer das lokale Netzwerk nutzen darf: <em>Einstellungen → Datenschutz &amp; Sicherheit → Lokales Netzwerk → KNXplorer</em>. Blockiert dein Netzwerk die Suche, leg das Gateway manuell mit IP-Adresse und Port 3671 an.',
          },
          {
            q: 'Die Verbindung wird abgelehnt oder bricht ab.',
            a: 'Viele Schnittstellen bieten nur wenige Tunneling-Verbindungen. Schließ ETS oder andere Visualisierungen, die denselben Tunnel nutzen, oder gib im Gateway einen freien Tunnel frei. KNX IP Secure wird noch nicht unterstützt.',
          },
        ],
      },
      {
        id: 'projekt',
        title: 'ETS-Projekt',
        items: [
          {
            q: 'Wie importiere ich mein Projekt?',
            a: 'Exportiere das Projekt in ETS als <code>.knxproj</code> und öffne es in KNXplorer — aus der Dateien-App oder über den Import-Knopf in der App. Der Import ist Teil von Pro und Premium.',
          },
          {
            q: 'Mein Projekt ist passwortgeschützt.',
            a: 'Kein Problem. KNXplorer fragt beim Import nach dem Projektpasswort. Das Passwort wird nur auf deinem Gerät zum Öffnen der Datei verwendet und nie übertragen.',
          },
          {
            q: 'Was bringt mir der Import?',
            a: 'Gebäudestruktur, Räume, Geräte und Gruppenadressen mit Namen und Datenpunkttypen. Der Monitor zeigt dann Namen und dekodierte Werte statt nackter Adressen.',
          },
        ],
      },
      {
        id: 'abo',
        title: 'Abo &amp; Käufe',
        items: [
          {
            q: 'Wie verwalte oder kündige ich mein Abo?',
            a: 'Abos laufen über Apple. Auf iPhone oder iPad: <em>Einstellungen → [dein Name] → Abonnements → KNXplorer</em>. Auf dem Mac: <em>App Store → dein Account → Accounteinstellungen → Abonnements → Verwalten</em>. Oder direkt in KNXplorer: <em>Einstellungen → Abonnement → Abo verwalten</em>. Kündige spätestens 24 Stunden vor der Verlängerung.',
          },
          {
            q: 'Wie stelle ich meine Käufe wieder her?',
            a: 'Öffne KNXplorer → <em>Einstellungen → Abonnement → Käufe wiederherstellen</em>. Achte darauf, mit der Apple-ID angemeldet zu sein, mit der du das Abo abgeschlossen hast.',
          },
          {
            q: 'Bekomme ich mein Geld zurück?',
            a: 'Erstattungen wickelt Apple ab, nicht ich. Anfrage unter <a href="https://reportaproblem.apple.com">reportaproblem.apple.com</a>.',
          },
          {
            q: 'Was passiert bei einem Downgrade?',
            a: 'Nichts wird gelöscht. Projekte und Gateways über dem Limit deines Plans werden pausiert und sind sofort wieder da, sobald du wieder upgradest.',
          },
        ],
      },
      {
        id: 'daten',
        title: 'Daten &amp; Geräte',
        items: [
          {
            q: 'Welche Geräte werden unterstützt?',
            a: 'iPhone, iPad und Mac mit iOS, iPadOS bzw. macOS 27.2 oder neuer. Ein Abo gilt für alle Geräte mit derselben Apple-ID.',
          },
          {
            q: 'Wie funktioniert die Synchronisation?',
            a: 'Bist du bei iCloud angemeldet, synchronisieren Projekte und Gateways über dein privates iCloud. Ich habe darauf keinen Zugriff. Ohne iCloud bleibt alles auf dem Gerät.',
          },
        ],
      },
    ],
    contact: {
      title: 'Immer noch hängen geblieben?',
      text: 'Schreib mir eine Mail. Hilfreich sind:',
      checklist: [
        'Gerät und OS-Version (z. B. iPhone 16, iOS 27.2)',
        'KNXplorer-Version (Einstellungen → Über)',
        'Hersteller und Modell des Gateways',
        'Was du gemacht hast und was passiert ist — gern mit Screenshots',
      ],
      cta: 'Support anschreiben',
      subject: 'KNXplorer Support',
      response: 'KNXplorer wird von einem einzelnen Entwickler gebaut. Antwort meist innerhalb weniger Tage.',
    },
  },
  privacy: {
    eyebrow: 'Datenschutz',
    title: 'Datenschutzerklärung',
    updated: 'Stand: 28. November 2026',
    summary:
      '<strong>Kurz gesagt:</strong> KNXplorer trackt dich nicht. Keine Analytics, keine Werbung, keine Dritt-SDKs, kein Account. Der Entwickler erhebt über die App keine Daten. Deine Projekte bleiben auf deinem Gerät und, wenn du iCloud nutzt, in deinem privaten iCloud.',
    sections: [
      {
        h: 'Verantwortlicher',
        body: [
          `Michael Freiwald, ${ph('Straße und Hausnummer')}, ${ph('PLZ und Ort')}, Deutschland. E-Mail: <a href="mailto:${mail}">${mail}</a>. Siehe auch das <a href="/de/impressum">Impressum</a>.`,
        ],
      },
      {
        h: 'Daten in der App',
        body: [
          'KNXplorer speichert die Daten, mit denen du arbeitest, auf deinem Gerät: importierte ETS-Projekte (Gebäudestruktur, Räume, Geräte, Gruppenadressen), Gateway-Einstellungen (Name, IP-Adresse, Port), gespeicherte Filter, angeheftete Adressen und App-Einstellungen. Telegramme im Monitor bleiben ausschließlich auf deinem Gerät. Exporte (CSV, JSON) entstehen auf deinem Gerät und werden nur geteilt, wenn du das willst.',
          'Importierst du ein passwortgeschütztes Projekt, wird das Passwort nur auf deinem Gerät zum Öffnen der Datei verwendet. Es wird nie übertragen.',
          'Keine dieser Daten gelangt an den Entwickler oder an Dritte.',
        ],
      },
      {
        h: 'iCloud-Synchronisation',
        body: [
          'Bist du bei iCloud angemeldet, synchronisiert KNXplorer Projekte und Gateways über Apple CloudKit in die <strong>private Datenbank deines iCloud-Accounts</strong>. Diese Daten speichert und verarbeitet Apple für dich; der Entwickler hat keinen Zugriff darauf. Es gilt die Datenschutzrichtlinie von Apple: <a href="https://www.apple.com/de/legal/privacy/">apple.com/de/legal/privacy</a>.',
          'Du kannst iCloud für KNXplorer in den Geräteeinstellungen abschalten und die gespeicherten Daten unter <em>Einstellungen → [dein Name] → iCloud → Speicher verwalten</em> löschen.',
        ],
      },
      {
        h: 'Lokales Netzwerk',
        body: [
          'Um Telegramme anzuzeigen und zu senden, kommuniziert KNXplorer über dein lokales Netzwerk mit deinem KNX-IP-Gateway (KNXnet/IP über UDP) und sucht im lokalen Netzwerk nach Gateways. Dein Gerät fragt dafür nach der Berechtigung für das lokale Netzwerk. Diese Kommunikation verlässt dein Netzwerk nicht.',
          'Abgesehen von Apple-Diensten (App Store, StoreKit, iCloud) verbindet sich KNXplorer mit keinem Server. Einen Server des Entwicklers gibt es nicht.',
        ],
      },
      {
        h: 'Abonnements und Käufe',
        body: [
          'Abos werden von Apple über den App Store (StoreKit) verkauft und abgewickelt. Der Entwickler erhält keine Zahlungsdaten und keine personenbezogenen Daten über dich. Die App fragt bei Apple nur ab, welcher Plan aktiv ist, um Funktionen freizuschalten. Es gelten die Bedingungen und die Datenschutzrichtlinie von Apple.',
        ],
      },
      {
        h: 'Absturzberichte und Statistiken von Apple',
        body: [
          'Hast du in den Geräteeinstellungen das Teilen mit App-Entwicklern erlaubt (<em>Einstellungen → Datenschutz &amp; Sicherheit → Analyse &amp; Verbesserungen</em>), kann Apple dem Entwickler anonymisierte Absturzberichte und zusammengefasste Nutzungsstatistiken bereitstellen. Daraus kann der Entwickler dich nicht identifizieren.',
        ],
      },
      {
        h: 'Beta-Test über TestFlight',
        body: [
          'Nimmst du an der Beta teil, übermittelt Apples TestFlight dem Entwickler den Namen und die E-Mail-Adresse, mit der du eingeladen wurdest, sowie Absturzberichte, dein gesendetes Feedback und technische Angaben wie Gerätemodell, OS-Version und Installationsdatum. Diese Daten dienen nur der Durchführung der Beta und der Verbesserung der App (Art. 6 Abs. 1 lit. b und f DSGVO) und werden mit Ende der Beta oder auf Wunsch gelöscht. Es gelten die TestFlight-Bedingungen von Apple.',
        ],
      },
      {
        h: 'Kontakt per E-Mail',
        body: [
          'Schreibst du mir, verarbeite ich deine E-Mail-Adresse und Nachricht, um dir zu antworten (Art. 6 Abs. 1 lit. b und f DSGVO). Nachrichten werden gelöscht, sobald sie nicht mehr benötigt werden, sofern keine gesetzlichen Aufbewahrungspflichten bestehen.',
        ],
      },
      {
        h: 'Diese Website',
        body: [
          'knxplorer.app wird bei Cloudflare, Inc. (Cloudflare Workers) gehostet. Beim Aufruf verarbeitet Cloudflare technisch notwendige Daten — IP-Adresse, Datum und Uhrzeit, aufgerufene Seite, Browser und Betriebssystem —, um die Seite auszuliefern und vor Angriffen zu schützen (Art. 6 Abs. 1 lit. f DSGVO). Cloudflare ist unter dem EU-US Data Privacy Framework zertifiziert.',
          'Die Website nutzt keine Analytics und kein Tracking. Schriften werden von dieser Domain ausgeliefert; es werden keine Inhalte Dritter geladen.',
          'Um dir die passende Sprache zu zeigen, liest die Website die Spracheinstellung, die dein Browser mitschickt (Accept-Language), und leitet dich bei bevorzugtem Deutsch auf die deutsche Fassung. Gespeichert wird dabei nichts. Wählst du die Sprache selbst über den Sprachumschalter, setzt die Website ein funktionales Cookie <code>lang</code> mit dem Wert <code>en</code> oder <code>de</code>, damit deine Wahl bestehen bleibt. Es läuft nach einem Jahr ab und dient keinem anderen Zweck (§ 25 Abs. 2 TDDDG).',
        ],
      },
      {
        h: 'Deine Rechte',
        body: [
          'Nach der DSGVO hast du das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit und Widerspruch. Außerdem kannst du dich bei einer Datenschutz-Aufsichtsbehörde beschweren.',
          'Da der Entwickler keine App-Daten speichert, hast du sie selbst in der Hand: Das Löschen der App entfernt die lokalen Daten; iCloud-Daten löschst du in deinen iCloud-Einstellungen.',
        ],
      },
      {
        h: 'Änderungen',
        body: ['Ändern sich App oder Erklärung, wird die aktuelle Fassung hier veröffentlicht.'],
      },
    ],
  },
  legal: {
    eyebrow: 'Rechtliches',
    title: 'Impressum',
    note: 'Angaben gemäß § 5 DDG.',
    sections: [
      {
        h: 'Anbieter',
        body: [`Michael Freiwald<br />${ph('Straße und Hausnummer')}<br />${ph('PLZ und Ort')}<br />Deutschland`],
      },
      {
        h: 'Kontakt',
        body: [`E-Mail: <a href="mailto:${mail}">${mail}</a><br />Telefon: ${ph('Telefonnummer')}`],
      },
      {
        h: 'Umsatzsteuer-ID',
        body: [`Umsatzsteuer-Identifikationsnummer gemäß § 27a UStG: ${ph('USt-IdNr., falls vorhanden — sonst Abschnitt entfernen')}`],
      },
      {
        h: 'Verbraucherstreitbeilegung',
        body: ['Ich bin nicht bereit und nicht verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.'],
      },
      {
        h: 'Nutzungsbedingungen',
        body: [
          'Für KNXplorer gilt die <a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/">Standard-Lizenzvereinbarung für Endnutzer (EULA) von Apple</a>.',
        ],
      },
      {
        h: 'Marken',
        body: [
          'KNX ist eine eingetragene Marke der KNX Association. KNXplorer ist eine unabhängige App und steht in keiner Verbindung zur KNX Association. Apple, iPhone, iPad, Mac, iCloud und App Store sind Marken der Apple Inc.',
        ],
      },
    ],
  },
  common: {
    placeholderBanner: 'Entwurf: Markierte Felder sind Platzhalter und werden vor dem Launch ausgefüllt.',
    backHome: 'Zur Startseite',
    onThisPage: 'Auf dieser Seite',
  },
};
