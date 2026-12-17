/* German manual. Block types: see manualEn.js — structure, ids and media names
   must stay identical. Interface labels follow the app's locales/de.json. */

export default [
  {
    id: "getting-started",
    title: "Erste Schritte",
    description: "Katsumii installieren, aktivieren, einrichten und dich zurechtfinden.",
    articles: [
      {
        id: "installation",
        title: "Installation und Systemanforderungen",
        body: [
          "Katsumii ist eine Desktop-App für Windows. Dein Journal wird auf deinem eigenen Computer gespeichert, und du brauchst weder ein Konto noch einen Cloud-Dienst, um es zu nutzen.",
          { note: "Den Windows-Installer bekommst du mit deiner Lizenz: Nach dem Kauf mailt dir Dodo Payments den Download-Link und deinen Lizenzschlüssel. Beides bekommst du auch erneut im Kundenportal von Dodo Payments." },
          { h: "Systemanforderungen" },
          { ul: [
            "Windows 10 oder 11, 64-Bit",
            "8 GB Arbeitsspeicher",
            "1 GB freier Speicherplatz, dazu Platz für deine Screenshots und Backups",
            "Ein Bildschirm mit mindestens 1440 × 900",
            "Internet für den Demo-Start, die Lizenzaktivierung, die Update-Suche, den API Sync und Live-Wechselkurse",
          ] },
          { h: "Wo deine Daten liegen" },
          "Datenbank, Screenshots, Backups und Protokolle liegen unter **%APPDATA%\\Katsumii** in deinem Windows-Benutzerordner. Um auf einen anderen Computer umzuziehen, exportierst du auf dem alten ein Backup und importierst es auf dem neuen (siehe **Backup und Wiederherstellung**).",
          "Katsumii installiert nie etwas von selbst. Die Update-Suche ist standardmäßig ausgeschaltet; wenn du sie einschaltest, wird eine neue Version nur angekündigt, und der Download öffnet sich in deinem Browser.",
        ],
      },
      {
        id: "license",
        title: "Demo, Lizenzen und Editionen",
        body: [
          "Beim ersten Start wählst du, wie du Katsumii nutzt: Du startest die 21-tägige Demo oder gibst einen Lizenzschlüssel für Lite oder Professional ein, den du bereits besitzt. Beide Lizenzen sind ein Einmalkauf.",
          { img: "onboarding-license", alt: "Einrichtungsschritt zur Wahl zwischen Demo, Lite und Pro" },
          { h: "Was jede Edition enthält" },
          { ul: [
            "**Demo** — alle Professional-Funktionen für 21 Tage, begrenzt auf 1 Konto, 20 Trades, 1 Backtest-Session mit 20 Trades, 3 Strategien, 10 Screenshots und 2 Reports",
            "**Lite** — unbegrenzt Trades und CSV-Importe, 3 aktive Konten, 3 Backtest-Sessions, 6 Strategien, 10 Tags, Kernstatistiken und Kalender, Regelverfolgung und Warnungen",
            "**Professional** — keine Mengenbegrenzungen, dazu API Sync, HTML-Reports, erweiterte Auswertungen, Deep Chart und automatische Backups",
          ] },
          "In Lite belegen archivierte Elemente und inaktive Tags keinen deiner Plätze.",
          { h: "Online-Prüfung und Offline-Nutzung" },
          "Für den Demo-Start und die Aktivierung eines Schlüssels brauchst du eine Internetverbindung. Eine bezahlte Lizenz wird alle paar Tage erneut geprüft und funktioniert bis zu 7 Tage offline weiter. Danach bleibt die App gesperrt, bis eine Online-Prüfung gelingt. Deine vorhandenen Daten kannst du immer ansehen und exportieren, unabhängig vom Lizenzstatus.",
          "Die Lizenz verwaltest du unter **Einstellungen → Lizenz**: Dort siehst du die letzte Online-Prüfung, kannst sie erneut ausführen oder die Lizenz auf diesem Computer deaktivieren. Der Schlüssel wird ausschließlich im Schlüsselbund von Windows gespeichert.",
          { img: "settings-license", alt: "Lizenzeinstellungen mit Status und freigeschalteten Funktionen" },
          { note: "Bei Lizenzprüfungen werden keine Trading-Daten, Journalinhalte oder Screenshots übertragen. Die Datenschutzerklärung listet auf, was übermittelt wird." },
        ],
      },
      {
        id: "setup",
        title: "Der Einrichtungsassistent",
        body: [
          "Beim ersten Start öffnet sich eine kurze geführte Einrichtung. Nichts wird übernommen, bevor du im Prüfschritt **Abschließen** wählst, und mit **Einrichtung überspringen** gelangst du direkt in die App.",
          { img: "onboarding-welcome", alt: "Willkommensschritt mit Sprachauswahl" },
          { ol: [
            "**Sprache** — Englisch, Deutsch oder traditionelles Chinesisch",
            "**Lizenz und Rechtliches** — Demo oder Lizenz wählen, dann die rechtlichen Dokumente bestätigen",
            "**Modi** — welche Arten von Trading du betreibst; nur diese Tabs werden angezeigt",
            "**Instrumente und Erfahrung** — die vorab geladenen Symbole, wie viel die App zeigen soll und ob Verlustlimits verfolgt werden",
            "**Präferenzen und Darstellung** — Währung, Zahlen-, Datums- und Zeitformat, hell oder dunkel und eine Farbe je Modus",
            "**Deine Daten** — ein erstes Konto, Strategie, Tags und Assets; optional Ziele und automatisches Backup",
            "**Prüfen** — alles kontrollieren und abschließen",
          ] },
          { img: "onboarding-modes", alt: "Einrichtungsschritt zur Wahl der Trading-Modi" },
          "Unter **Wie viele Details sollen sichtbar sein?** stehen **Max**, **Standard** und **Kompakt** zur Wahl. Du kannst das später unter **Einstellungen → Darstellung** ändern oder in jeder Ansicht einzelne Elemente ein- und ausschalten.",
          { img: "onboarding-experience", alt: "Einrichtungsschritt für Anzeigedichte und Verlustlimit-Verfolgung" },
          "Nach der Einrichtung führt ein kurzer Rundgang durch die App. Du kannst ihn jederzeit unter **Einstellungen → Allgemein** neu starten.",
        ],
      },
      {
        id: "interface",
        title: "Die Oberfläche",
        body: [
          "Jeder Bildschirm besteht aus denselben Teilen.",
          { img: "today", alt: "Die Heute-Ansicht mit Topbar, Seitenleisten, Statistikleiste und Statusleiste" },
          { ul: [
            "**Topbar** — die Modus-Tabs, Datum, Uhrzeit und Marktsession, eine Schaltfläche, die dieses Handbuch öffnet, Ansichtsschalter, Vollbild und hell/dunkel",
            "**Linke Seitenleiste** — **Neuer Trade**, **Schnelleingabe**, **CSV** und alle Ansichten, gruppiert in Arbeitsbereich, Tools und Verwaltung",
            "**Statistikleiste** — Netto-P&L, Trades, Win Rate, R, Profit Factor, Durchschnittswerte und Expectancy des ganzen Modus",
            "**Filterleiste** — Konto, Marktsession, Strategie, Farbmarkierung und Zeitraum",
            "**Rechte Seitenleiste** — diese Woche und dieser Monat, Konto- und Strategie-Panels",
            "**Statusleiste** — API-Verbindung, letzter Trade, Backup-Zeitplan, Befehlspalette, Aktivität und deine Edition",
          ] },
          { note: "Die Filterleiste grenzt die Ansichten darunter ein. Die Statistikleiste und die rechte Seitenleiste ignorieren sie absichtlich, damit du immer einen festen Bezugspunkt behältst." },
          "Mit dem Ansichtsschalter in der Topbar blendest du Statistikleiste, Seitenleisten oder Uhr aus. **Ctrl + B** klappt die linke Seitenleiste ein.",
        ],
      },
      {
        id: "modes",
        title: "Die vier Trading-Modi",
        body: [
          "Katsumii hält vier Arten von Trading strikt getrennt. Jeder Modus hat eigene Konten, Trades und Statistiken — nichts wird vermischt.",
          { video: "modes", alt: "Wechsel zwischen Funded, Challenge, Personal und Backtest" },
          { ul: [
            "**Funded** — live geschaltete Prop-Firm-Konten, deren Prüfung du bereits bestanden hast, mit Verlustlimits und Payouts",
            "**Challenge** — Evaluierungskonten, die du noch bestehen willst, mit Zielen und Fortschritt",
            "**Personal** — dein eigenes Geld, mit Tageszielen und Entnahmen",
            "**Backtest** — Übungssessions und Replays ohne echtes Kapital",
          ] },
          "Die Ansichten sind in jedem Modus dieselben, du lernst sie also nur einmal. Backtest hat **Sessions** statt Konten. Modi, die du nicht nutzt, kannst du unter **Einstellungen → Trading** ausblenden.",
        ],
      },
      {
        id: "shortcuts",
        title: "Befehlspalette und Tastenkürzel",
        body: [
          "Mit **Ctrl + K** öffnest du die Befehlspalette. Tippe, um nach einer Ansicht oder Aktion zu suchen, bewege dich mit den Pfeiltasten und drücke die Eingabetaste.",
          { img: "command-palette", alt: "Die Befehlspalette" },
          { ul: [
            "**Ctrl + K** — Befehlspalette",
            "**Ctrl + N** — neuer Trade",
            "**Ctrl + Enter** — das offene Formular speichern",
            "**Ctrl + B** — linke Seitenleiste ein- oder ausklappen",
            "**/** — zum Suchfeld der aktuellen Ansicht springen",
            "**Esc** — einen Dialog schließen",
            "**?** — Liste der Tastenkürzel",
          ] },
        ],
      },
    ],
  },

  {
    id: "accounts",
    title: "Konten",
    description: "Funded-, Challenge- und persönliche Konten, ihre Regeln, Payouts und Copy-Gruppen.",
    articles: [
      {
        id: "add-account",
        title: "Ein Konto hinzufügen",
        body: [
          "Konten verwaltest du unter **Verwaltung → Konten**. Wähle zuerst den Modus-Tab — ein Konto gehört zu genau einem Modus.",
          { img: "account-manager", alt: "Die Kontoverwaltung mit einer Liste von Funded-Konten" },
          "**Konto hinzufügen** startet einen Assistenten. **Neues Konto** ist für ein Konto ohne frühere Trades. **Bestehendes Konto** ist für eines, das du schon anderswo gehandelt hast: Du gibst den aktuellen Kontostand, den Abstand zum Verlustlimit und die Gewinntage ein, damit das Journal vom ersten Tag an zu deinem Broker passt.",
          { img: "account-wizard", alt: "Wahl zwischen einem neuen und einem bestehenden Konto" },
          { video: "add-account", alt: "Ein Konto mit dem Assistenten anlegen" },
          { ol: [
            "**Grunddaten** — Name, Broker, Firma, Plattform, Konto-ID und Farbmarkierung",
            "**Risiko** — Startkapital, Verlustlimits und wie sie nachziehen, Ziele und Konsistenz",
            "**Aktivität** — Inaktivitätsregel und, wo relevant, Payout-Regeln und Copy-Gruppe",
            "**Fertig** — prüfen und anlegen",
          ] },
          "Wiederkehrende Einrichtungen kannst du als **Vorlagen** speichern und im Assistenten anwenden. **Schnelleingabe** öffnet direkt das vollständige Formular, ohne die Schritte.",
        ],
      },
      {
        id: "prop-rules",
        title: "Verlustlimits und Kontoregeln",
        body: [
          "Katsumii folgt den Regeln, die du für jedes Konto einträgst, und zeigt auf der Kontokarte, wie viel Spielraum noch bleibt.",
          { img: "accounts-funded", alt: "Funded-Kontokarten mit Überwachung der Verlustlimits" },
          { h: "Max Loss Limit (MLL)" },
          "Der **Trailing-Typ** legt fest, wie sich das Limit bewegt: **Tagesende**, **Realisiertes P&L**, **Statisch** oder **Kein Trailing**. Ein Trailing auf unrealisiertem P&L kann ein Journal nicht verfolgen — für solche Konten wird kein Limit angezeigt.",
          { h: "Tagesverlustlimit (DLL)" },
          "Der Abstand zum Tageslimit wird mit jedem neuen Handelstag zurückgesetzt.",
          { h: "Gewinntage, Konsistenz und Gewinnziel" },
          "Gewinntage sind Tage mit einem Gewinn über der Schwelle der Firma. Die Konsistenzregel begrenzt, wie viel ein einzelner Tag zum Gesamtgewinn beitragen darf; übersteigt dein bester Tag diesen Anteil, wird das erforderliche Gewinnziel entsprechend angehoben.",
          { h: "Inaktivität" },
          "Hat ein Konto eine Inaktivitätsfrist, warnt dich Katsumii, sobald höchstens zwei Tage bis zum nächsten fälligen Trade bleiben.",
          { note: "Die Verfolgung der Verlustlimits ist als Beta gekennzeichnet. Abstände und Status werden aus deinen eigenen Einträgen berechnet und können von der Zählung deiner Firma abweichen — verlass dich bei Regelentscheidungen nicht allein darauf. Du kannst sie unter Einstellungen → Trading ausschalten." },
        ],
      },
      {
        id: "progress",
        title: "Challenges: Fortschritt und Bestehen",
        body: [
          "Im Modus **Challenge** zeigt jede Karte Kontostand, Trading-P&L, Verlustlimits und den Fortschritt zum Gewinnziel.",
          { img: "accounts-challenge", alt: "Challenge-Karten, eine davon bestanden" },
          "**Challenge-Fortschritt** öffnet eine Übersicht über Ziel, Max Loss, Tagesverlust und Konsistenz, einschließlich der Mindestzahl an Handelstagen.",
          { img: "challenge-progress", alt: "Dialog zum Challenge-Fortschritt" },
          "Erreicht eine Challenge ihr Ziel, wird die Karte als **Bestanden** markiert. Von dort aus kannst du sie in ein Funded-Konto umwandeln: Die Handelsbeschränkungen werden übernommen und lassen sich bearbeiten, und die Challenge wird archiviert, wobei ihre Trades für die Statistik erhalten bleiben. Ein gerissenes Limit markiert das Konto als nicht bestanden; das kannst du auch von Hand setzen und später zurücknehmen.",
        ],
      },
      {
        id: "payouts",
        title: "Payouts und Entnahmen",
        body: [
          "Auf einem Funded-Konto hält **Payout** fest, was tatsächlich passiert ist: Datum und Uhrzeit, den Betrag, den du nach dem Profit-Split erhalten hast, und den Betrag, der vom Konto abgezogen wurde.",
          { img: "payout", alt: "Payout-Dialog eines Funded-Kontos" },
          "Optional trägst du das Max Loss Limit ein, wie es nach dem Payout gilt. Katsumii kann vor dem Speichern auch eine Regelprüfung anzeigen; sie ist eine unverbindliche Schätzung, und du entscheidest, ob du den Payout erfasst.",
          "Der letzte Payout lässt sich rückgängig machen; Kontostand, Gewinntage und Limit-Korrektur werden dabei auf den Stand davor gesetzt.",
          { h: "Entnahmen von persönlichen Konten" },
          "Persönliche Konten haben stattdessen **Entnahme**. Sie verringert den verfolgten Kontostand und beginnt einen neuen Zyklus für dein persönliches Ziel; Trading-P&L und Verlustlimits bleiben unverändert.",
          "Erfasste Payouts erscheinen im Dashboard, zusammen mit dem, was du für Challenges und Konten ausgegeben hast.",
        ],
      },
      {
        id: "details",
        title: "Kontodetails und Korrekturen",
        body: [
          "**Kontodetails** zeigt Kontostand, Gebühren, Payouts, verfügbaren Gewinn und ein Kontostands-Diagramm mit Verlustlimit und Gewinnziel.",
          { img: "account-details", alt: "Kontodetails mit Kontostands-Diagramm" },
          "Zeigt dein Broker einen anderen Wert, korrigiere ihn, statt Trades zu erfinden:",
          { ul: [
            "**Equity festlegen** — gib den Kontostand ein, den dein Broker anzeigt; die Differenz wird als Korrektur gebucht",
            "**MLL festlegen** — das Verlustlimit anpassen, etwa nachdem die Firma es geändert hat",
            "**Max Loss / Gewinntage bearbeiten** — den Abstand und die Zahl der Gewinntage korrigieren",
          ] },
          "Das Trading-P&L bleibt immer dein reines Handelsergebnis, sodass Payouts und Korrekturen nie verzerren, wie gut du handelst.",
        ],
      },
      {
        id: "personal",
        title: "Persönliche Konten",
        body: [
          "Persönliche Konten haben keine Prop-Firm-Regeln. Eigene Limits und Ziele kannst du trotzdem setzen.",
          { img: "accounts-personal", alt: "Karten persönlicher Konten" },
          "Jedes Konto kann eigene Verlustlimits und ein eigenes Ziel haben. Ein **Tagesziel** und ein **maximaler Tagesverlust** für den Modus Personal werden unter **Einstellungen → Trading** festgelegt; ein leeres Feld schaltet den Wert aus.",
        ],
      },
      {
        id: "archive",
        title: "Archivieren, Löschen und Copy-Gruppen",
        body: [
          { h: "Archivieren oder löschen" },
          "**Archivieren** nimmt ein Konto aus deinen täglichen Ansichten und behält alle seine Trades. Ob archivierte Konten in Statistiken mitzählen, legst du unter **Einstellungen → Trading** fest.",
          { note: "Wenn du ein Konto löschst, werden auch alle seine Trades dauerhaft gelöscht. Das lässt sich nicht rückgängig machen — archiviere es lieber, wenn du unsicher bist, und erstelle vorher ein Backup." },
          { h: "Copy-Gruppen" },
          "Konten mit demselben Copy-Gruppennamen bilden eine Gruppe mit einem **Leader**, dem Konto, das du tatsächlich handelst, und beliebig vielen **Followern**. Wenn du einen Trade auf dem Leader erfasst, kannst du ihn auf alle Follower übertragen; in einem Prüfschritt passt du vorher Größe und P&L je Konto an. Follower-Konten sind in der Kontenansicht standardmäßig ausgeblendet und über die Karte des Leaders erreichbar.",
        ],
      },
    ],
  },

  {
    id: "journal",
    title: "Trades erfassen",
    description: "Trade-Formular, Schnelleingabe, offene Positionen, Screenshots und Notizen.",
    articles: [
      {
        id: "logging",
        title: "Einen Trade erfassen",
        body: [
          "Das Formular öffnest du mit **Neuer Trade** oder **Ctrl + N**. Pflicht sind nur Konto, P&L und Strategie; das Eröffnungsdatum ist vorausgefüllt. Alles andere ist optional und macht spätere Auswertungen schärfer.",
          { img: "trade-entry", alt: "Das Formular zur Trade-Erfassung" },
          { ul: [
            "**P&L** — das realisierte Ergebnis. Ob die Gebühren schon enthalten sind, hängt von der P&L-Einstellung des Brokers ab (siehe **Referenzen**)",
            "**Eröffnung und Schließung** — das Datum bestimmt, zu welchem Tag, welcher Woche und welcher Session der Trade zählt; die Dauer wird berechnet",
            "**Asset, Zeiteinheit, Richtung, Größe** — Asset und Broker zusammen steuern die automatische Gebührenberechnung",
            "**Initiales Risiko** — der riskierte Betrag, als negative Zahl eingegeben; er ist die Grundlage für R-Multiples",
            "**Geschlossen durch** und **Wäre gewesen** — wie du ausgestiegen bist und wo der Trade ohne deinen Ausstieg geendet hätte",
            "**Planwerte** — geplantes Chance-Risiko-Verhältnis, Stop Loss, Take Profit und Pips",
          ] },
          "Mit **Ansicht bearbeiten** legst du fest, welche Felder das Formular zeigt, getrennt für jeden Modus.",
        ],
      },
      {
        id: "quick-entry",
        title: "Schnelleingabe",
        body: [
          "Mit der **Schnelleingabe** erfasst du einen Trade, ohne die aktuelle Ansicht zu verlassen: Konto, P&L, Strategie, Zeiten und ein Screenshot.",
          { video: "quick-entry", alt: "Einen Trade mit der Schnelleingabe erfassen" },
          { img: "quick-entry", alt: "Der Dialog der Schnelleingabe" },
          "**Als Standard speichern** merkt sich Konto und Strategie für den nächsten Eintrag. Ohne Schließzeit gilt der Eröffnungstag als Schließungstag.",
        ],
      },
      {
        id: "open-positions",
        title: "Offene Positionen",
        body: [
          "Eine noch laufende Position erfasst du im Tab **Position eröffnen** des Eingabeformulars. Sie hat noch kein Ergebnis und zählt in keiner Statistik, bis du sie schließt.",
          "Laufende Positionen erscheinen über der Trade-Liste. **Trade aktualisieren** ergänzt den Verlauf der Position, verschiebt Stop oder Target oder schließt sie.",
          { img: "open-positions", alt: "Offene Position über der Trade-Liste" },
          "Katsumii kann dich warnen, wenn eine laufende Position seit einigen Tagen keinen Eintrag mehr hatte; das stellst du unter **Einstellungen → Allgemein** ein.",
        ],
      },
      {
        id: "tags",
        title: "Tags, Fehler, Emotionen und Notizen",
        body: [
          "Im unteren Teil des Formulars steht der Kontext eines Trades.",
          { img: "trade-entry-notes", alt: "Felder für Tags, Farbmarkierung, Fehler, Emotion und Kommentar" },
          { ul: [
            "**Tags** — bis zu sechs freie Stichwörter für Setups oder Marktbedingungen",
            "**Farbmarkierung** — eine Markierung, die in Tabelle und Kalender erscheint und sich filtern lässt",
            "**Fehler** — bis zu drei je Trade",
            "**Emotion** — eine je Trade",
            "**Kommentar** — freier Text",
          ] },
          "Die Listen für Tags, Fehler und Emotionen pflegst du selbst unter **Verwaltung → Referenzen**. Die Analyse zeigt, welche davon helfen und welche dich Geld kosten.",
        ],
      },
      {
        id: "screenshots",
        title: "Screenshots und Trade-Details",
        body: [
          "Jeder Trade fasst bis zu vier Chart-Screenshots. Wähle eine Datei aus oder füge direkt aus der Zwischenablage ein; der nächste Platz erscheint, sobald der vorherige belegt ist.",
          "Öffne einen Trade, um alle seine Daten an einem Ort zu sehen: Zeitpunkte, Ausführung, Risiko, Notizen und Screenshots. In der Screenshot-Ansicht blätterst du mit den Pfeiltasten und schließt mit Esc.",
          { img: "trade-details", alt: "Detaildialog eines Trades" },
        ],
      },
      {
        id: "editing",
        title: "Bearbeiten, Duplizieren und Vorlagen",
        body: [
          "Trades bearbeitest du in der Trade-Liste. **Duplizieren** erstellt eine Kopie, in der du Konto, P&L und Zeiten änderst; nutzt das neue Konto einen anderen Broker, werden die Gebühren dort neu berechnet, wo Sätze hinterlegt sind.",
          { h: "Vorlagen und Standardwerte" },
          { ul: [
            "**Vorlagen** füllen wiederkehrende Werte wie Asset, Strategie, Größe und Risiko mit einem Klick aus",
            "**Als Standard speichern** behält die aktuellen Formularwerte und füllt sie nach jedem gespeicherten Trade wieder ein, getrennt für jeden Modus",
          ] },
        ],
      },
    ],
  },

  {
    id: "import",
    title: "Import und Sync",
    description: "Trades aus Broker-Exporten, einer direkten API-Verbindung oder FXReplay übernehmen.",
    articles: [
      {
        id: "csv",
        title: "CSV- und Excel-Import",
        body: [
          "Öffne **CSV** in der linken Seitenleiste. Exporte von TopstepX, Tradovate, Capital.com und XTB werden automatisch erkannt; andere Dateien im Format CSV, TXT oder XLSX lassen sich von Hand zuordnen. Die Datei wird auf deinem Computer gelesen, nichts wird hochgeladen.",
          { video: "csv-import", alt: "Einen Broker-Export importieren" },
          { h: "1. Upload" },
          "Wähle das Zielkonto — es lässt sich später nicht je Zeile ändern — und lege die Datei ab.",
          { img: "csv-upload", alt: "Upload-Schritt des CSV-Imports" },
          { h: "2. Probleme lösen" },
          "Ordne unbekannte Broker-Symbole deinen Assets zu. Die Paare werden für künftige Importe gemerkt. Mit **Erweiterte Zuordnung** legst du Spalten, Datumsformate und den Zeilenmodus fest — ein Trade je Zeile oder einzelne Ausführungen, die nach First In, First Out oder nach Order-ID gepaart werden — und speicherst das Ergebnis als Vorlage.",
          { img: "csv-review", alt: "Symbole vor der Prüfung zuordnen" },
          { h: "3. Prüfen und importieren" },
          "Kontrolliere jeden eingelesenen Trade, setze Strategie oder Tags für alle ausgewählten Zeilen und füge Screenshots hinzu. Duplikate von Trades, die schon im Journal stehen, und Zeilen mit Problemen sind abgewählt. Importiert werden nur ausgewählte Zeilen.",
          { note: "Prüfe vor dem Import die P&L-Einstellung des Brokers: Meldet er das P&L brutto, zieht Katsumii die zugeordneten Gebühren in allen Statistiken ab." },
        ],
      },
      {
        id: "api-sync",
        title: "API Sync",
        body: [
          "API Sync ist eine Professional-Funktion. Sie verbindet ein Broker- oder Plattformkonto und importiert geschlossene Trades. Katsumii liest nur — es platziert, ändert oder storniert nie Orders.",
          { img: "api-sync", alt: "Verfügbare API-Anbindungen" },
          { ul: [
            "**MetaTrader 5** — liest das Konto, das in deinem laufenden Terminal geöffnet ist; kein Passwort nötig",
            "**ProjectX / TopstepX**, **Capital.com**, **OANDA** — Verbindung mit einem API-Schlüssel",
            "**Bybit**, **Binance**, **Coinbase**, **NinjaTrader** (Beta) — Schlüssel mit reinem Lesezugriff oder ein Add-on für NinjaTrader; jede Anbindung hat eigene Einschränkungen, die der Verbindungsdialog nennt",
          ] },
          "Öffne einen Anbieter, folge den Anweisungen im Dialog und ordne jedes Broker-Konto einmal einem Katsumii-Konto zu. Danach synchronisiert ein Klick; bereits importierte Trades werden übersprungen. Wo der Anbieter es zulässt, holt **Auto-Sync** neue Trades beim Start der App und nach einer längeren Pause.",
          { img: "api-sync-connect", alt: "Verbindungseinstellungen einer API-Anbindung" },
          "Schlüssel werden ausschließlich im Schlüsselbund von Windows gespeichert, nie in der Datenbank. Manche Anbieter bieten keine reinen Leseschlüssel an — der Dialog weist darauf hin, und einen solchen Schlüssel solltest du wie ein Passwort behandeln.",
          { note: "Eine falsche Broker-Zeitzone verschiebt Trades auf den falschen Handelstag. Prüfe sie beim Einrichten der Verbindung." },
        ],
      },
      {
        id: "fxreplay",
        title: "FXReplay-Import",
        body: [
          "Im Modus **Backtest** liest **FXReplay importieren** einen Analytics-Export aus FXReplay (CSV) ein.",
          "Lege aus der Datei eine neue Session an oder füge die Trades einer bestehenden hinzu, setze Strategie, Startkapital und Zeitraum und notiere die Hypothese, die du testest.",
        ],
      },
    ],
  },

  {
    id: "review",
    title: "Rückblick",
    description: "Heute, die Trade-Liste, der Kalender und das geschriebene Journal.",
    articles: [
      {
        id: "today",
        title: "Heute",
        body: [
          "**Heute** ist die Übersicht des laufenden Handelstags: Netto-P&L, Trades, Win Rate, durchschnittliches R:R, die P&L-Kurve des Tages und eine Karte je gehandeltem Konto mit dessen Abstand zu den Limits.",
          { img: "today", alt: "Die Heute-Ansicht" },
          "**Anpassen** schaltet einzelne Kacheln ein und aus. Welche Ansicht beim Start erscheint, wählst du unter **Einstellungen → Allgemein**.",
        ],
      },
      {
        id: "trade-log",
        title: "Trade-Liste und Filter",
        body: [
          "**Trades** listet jeden Trade des aktuellen Modus auf, nach Zeitraum gruppiert, als Tabelle oder als Screenshot-Raster. **Spalten** bestimmt, was die Tabelle zeigt.",
          { img: "trades", alt: "Die Trade-Liste" },
          "Die Filterleiste kombiniert Konto, Marktsession, Strategie, Farbmarkierung und Zeitraum. Was du dort auswählst, grenzt auch Dashboard, Analyse und Reports ein.",
        ],
      },
      {
        id: "calendar",
        title: "Kalender",
        body: [
          "Der Kalender färbt jeden Tag nach seinem Nettoergebnis ein und summiert jede Woche. Kleine Ringe zeigen die Disziplin-Bewertung der Tage, zu denen du ein Journal geschrieben hast.",
          { img: "calendar", alt: "Monatskalender mit Tages- und Wochenergebnissen" },
          "Klicke auf einen Tag, um seine Trades und Screenshots zu sehen und den Journaleintrag dazu zu lesen oder zu schreiben.",
          { img: "calendar-day", alt: "Tagesprotokoll mit den Trades eines Tages" },
        ],
      },
      {
        id: "writing",
        title: "Das Journal",
        body: [
          "Das Journal hat Einträge je **Tag**, **Woche** und **Monat**, freie **Notizen** und Notizen zu laufenden **Positionen**.",
          { video: "journal", alt: "Einen Tageseintrag schreiben" },
          "Neben dem Text siehst du die Trades dieses Zeitraums mit ihren Screenshots und kannst sie in den Eintrag einfügen. Bewerte Disziplin und Fokus, halte fest, ob du deine Regeln befolgt hast, wähle eine Stimmung und vergib Tags.",
          { img: "journal-entry", alt: "Ein Tageseintrag neben seinen Trades" },
          "**Vorlage** speichert den Aufbau eines Eintrags zur Wiederverwendung; die Platzhalter {{date}}, {{pnl}} und {{trades}} werden beim Einfügen ausgefüllt.",
          { h: "Was dein Journal zeigt" },
          "Die Übersicht zeigt, wie regelmäßig du schreibst, und vergleicht deine Ergebnisse mit deinen Bewertungen, Regeln, Tags und Stimmungen. Das sind Muster aus deinen eigenen Tagen, keine Beweise — kleine Stichproben schwanken stark.",
          { img: "journal", alt: "Auswertungen zum Journal" },
        ],
      },
    ],
  },

  {
    id: "analytics",
    title: "Auswertung",
    description: "Dashboard, Analyse, Deep Chart und Reports.",
    articles: [
      {
        id: "dashboard",
        title: "Dashboard",
        body: [
          "Das Dashboard fasst den aktuellen Modus und Filter zusammen: Netto-P&L, Equity-Kurve, ein Mini-Kalender, Aufteilung der Trades, Ausführungsqualität, dein stärkster Tag, deine stärkste Session und Strategie sowie das, was der Betrieb gekostet hat im Vergleich zu dem, was er ausgezahlt hat.",
          { img: "dashboard", alt: "Das Dashboard" },
          { ul: [
            "**BE-Schwelle** — Trades bis zu diesem Betrag gelten als Breakeven und zählen nicht für Win Rate und Serien",
            "**BE-Trades ausschließen** — entfernt sie ganz aus dem Dashboard",
            "**Anpassen** — bestimmt, welche Blöcke angezeigt werden",
          ] },
          "Halte den Mauszeiger über eine Kennzahl, um zu sehen, wie sie berechnet wird.",
        ],
      },
      {
        id: "analysis",
        title: "Analyse",
        body: [
          "Die **Analyse** sucht danach, woher dein Edge kommt. Sie braucht ein paar Dutzend Trades, bevor sie viel zu sagen hat.",
          { img: "analysis", alt: "Edge-Zusammenfassung und zentrale Kennzahlen" },
          { ul: [
            "**Edge-Zusammenfassung** — beste Tags, bestes Asset und beste Zeiteinheit sowie der schädlichste Fehler",
            "**Zentrale Kennzahlen** — Extremwerte, Profit Factor, effektives und geplantes R:R, Expectancy, Serien, Haltedauer und Durchschnittswerte",
            "**Aufschlüsselungen** — nach Asset, Zeiteinheit, Richtung, Fehler und Stimmung, dazu Diagramme nach Strategie und Zeitfenster",
            "**Diagnostik** — rollierender Edge, Ergebniskonzentration, Drawdown, Sharpe und Sortino",
            "**Positionsgröße** — Kelly-Vorschlag und Positionsgrößen je Asset-Klasse",
          ] },
          { img: "analysis-charts", alt: "Haltedauer, Positionsgrößen und detaillierte Aufschlüsselungen" },
          "Die erweiterten Abschnitte gehören zu Professional. Ein Konfidenzhinweis und die Zahl der Trades zeigen, wie belastbar eine Kennzahl ist — kleine Stichproben solltest du mit Vorsicht lesen.",
        ],
      },
      {
        id: "deep-chart",
        title: "Deep Chart",
        body: [
          "Deep Chart (Professional) ist ein großes, frei einstellbares Diagramm deiner Ergebnisse.",
          { img: "deep-chart", alt: "Deep Chart im Vergleich zweier Konten" },
          { ul: [
            "**Equity** — eine kumulierte Kurve über alle Konten im Filter",
            "**Vergleich** — eine Kurve je Konto oder Strategie",
            "**Drawdown** — Abstand zum vorherigen Hoch",
            "**Rollierend** — Win Rate der letzten Trades, fortlaufend verschoben",
            "**Expectancy** — deine Kurve gegen die durchschnittliche Erwartung je Trade",
          ] },
          "Wähle die Trade-Nummer oder das Datum als x-Achse und zeige die Werte in deiner Währung, in Prozent der Kontogröße, in R oder in Prozent des Max Loss Limits (Reales Kapital). Der Korrekturschalter bezieht Payouts und manuelle Anpassungen ein oder lässt sie weg.",
        ],
      },
      {
        id: "reports",
        title: "Reports",
        body: [
          "**Reports** (Professional) erstellt einen eigenständigen HTML-Performance-Report mit Equity-Kurve, Drawdown und Risikokennzahlen, P&L-Verteilung, Zeitfenstern, einer Kalender-Heatmap und Aufschlüsselungen nach Wochentag, Session und Strategie.",
          { img: "reports", alt: "Ansicht für Export und Reports" },
          "Die aktiven Filter gelten auch für den Report. Wähle einen hellen oder dunklen Report; die Datei funktioniert offline und lässt sich aus deinem Browser als PDF drucken.",
        ],
      },
    ],
  },

  {
    id: "backtesting",
    title: "Backtesting",
    description: "Eine Strategie in getrennten Sessions testen, bevor du Geld riskierst.",
    articles: [
      {
        id: "sessions",
        title: "Backtest-Sessions",
        body: [
          "Im Modus **Backtest** gehören Trades zu Sessions statt zu Konten. Lege unter **Sessions** eine Session mit Strategie, Startkapital und Zeitraum an oder importiere eine aus FXReplay oder CSV.",
          { img: "backtest-sessions", alt: "Liste der Backtest-Sessions" },
          "Jede Session zeigt ihre eigene Win Rate, Anzahl der Trades und ihr Ergebnis, sodass du Durchläufe vergleichen kannst, statt eine lange Liste zu lesen.",
          { note: "Wenn du eine Session löschst, werden auch alle ihre Trades gelöscht. Das lässt sich nicht rückgängig machen." },
        ],
      },
      {
        id: "results",
        title: "Die Ergebnisse lesen",
        body: [
          "Dashboard, Kalender, Analyse und Deep Chart funktionieren wie in den anderen Modi. Mit dem **Session**-Filter betrachtest du einen Durchlauf oder mehrere.",
          { img: "backtest-dashboard", alt: "Backtest-Dashboard" },
          "Backtest-Ergebnisse fließen nie in deine Funded-, Challenge- oder persönlichen Statistiken ein.",
        ],
      },
    ],
  },

  {
    id: "research",
    title: "Asset-Recherche",
    description: "Thesis, Key Levels und Notizen direkt beim jeweiligen Instrument ablegen.",
    articles: [
      {
        id: "workspace",
        title: "Der Asset-Arbeitsbereich",
        body: [
          "**Asset Analysis** sammelt deine Recherche je Instrument. Wähle oben das Asset; die Tabs enthalten:",
          { ul: [
            "**News** — Schlagzeilen mit Quelle, Relevanz und deiner Kernaussage",
            "**Catalysts** — Ereignisse, die den Kurs bewegen könnten, und danach, was passiert ist",
            "**Risks** — was schiefgehen kann, der Auslöser und deine Reaktion, geordnet nach Wahrscheinlichkeit und Schwere",
            "**Notes** — Beobachtungen mit Tags und Bias",
            "**Trades** — deine Ausführungshistorie und Performance bei diesem Asset",
          ] },
          "Das sind deine eigenen Notizen. Katsumii ruft weder Nachrichten noch Kurse für dich ab und gibt keine Empfehlungen.",
        ],
      },
      {
        id: "thesis",
        title: "Thesis und Key Levels",
        body: [
          "Eine **Thesis** hält fest, was du glaubst, was eintreten muss und was dich widerlegt, mit Bull, Base und Bear Case. Jedes Speichern erzeugt eine neue Version, sodass du nachlesen kannst, was du damals gedacht hast.",
          { img: "asset-thesis", alt: "Eine Trade-Thesis mit Revisionsverlauf" },
          "**Key Levels** sammelt Support, Resistance, Einstiegs-, Ziel- und Invalidation-Preise oder -Zonen in einer Preiskarte. Markiere die entscheidenden mit hoher Priorität.",
          { img: "asset-levels", alt: "Key Levels als Preiskarte" },
        ],
      },
    ],
  },

  {
    id: "tools",
    title: "Trading-Tools",
    description: "Positionsgröße, Chance-Risiko-Verhältnis, Equity-Simulation und mehr.",
    articles: [
      {
        id: "sizing",
        title: "Positionsgröße und R:R",
        body: [
          "Unter **Tools** findest du Rechner, die nie etwas in deine Konten schreiben.",
          { img: "tools", alt: "R:R-Visualisierung und Positionsgrößenrechner" },
          "Der **Positionsgrößenrechner** macht aus Kontostand, Risiko je Trade und Stop-Abstand in Ticks eine Anzahl von Kontrakten, immer abgerundet. Die **R:R-Visualisierung** zeigt Verhältnis, maximalen Verlust und maximalen Gewinn von Einstieg, Stop und Target. Gebühren sind nicht enthalten.",
          "Mit **Ansicht bearbeiten** blendest du die Tools aus, die du nicht brauchst.",
        ],
      },
      {
        id: "simulator",
        title: "Equity-Simulator",
        body: [
          "Der Simulator spielt viele mögliche Abfolgen derselben Statistik durch. Gib Kapital, Win Rate, Chance-Risiko-Verhältnis, Anzahl der Trades und Risiko je Trade ein oder übernimm Win Rate und Chance-Risiko-Verhältnis mit **Aktuelle Statistiken anwenden** aus deinen eigenen Trades.",
          { img: "tools-projector", alt: "Simulierte Equity-Kurven" },
          "Unter dem Diagramm findest du den besten und den schlechtesten Durchlauf, die längste Verlustserie und die Drawdowns. Nutze den schlechtesten Durchlauf, um dein Risiko zu bemessen.",
          { note: "Eine Simulation zeigt Möglichkeiten, keine Prognosen oder Garantien." },
        ],
      },
      {
        id: "converters",
        title: "Zeit, Währung und Kontraktdaten",
        body: [
          { ul: [
            "**Zeitzonenumrechner** — rechnet Session-Zeiten zwischen Zeitzonen um, einschließlich Sommerzeit am gewählten Datum",
            "**Währungsrechner** — tägliche Referenzkurse; er sendet keine Anfrage, bis du Live-Kurse aktivierst, ruft sie dann von api.frankfurter.dev ab und speichert sie zwischen",
            "**Futures-Kontraktdaten** — Tick-Größe, Tick-Wert, Punktwert und Handelszeiten gängiger Kontrakte als schnelle Referenz",
          ] },
        ],
      },
    ],
  },

  {
    id: "management",
    title: "Strategien, Assets und Referenzen",
    description: "Die Listen hinter deinem Trade-Formular und deinen Filtern.",
    articles: [
      {
        id: "strategies",
        title: "Strategien",
        body: [
          "Eine Strategie dokumentiert ein Setup: Regeln und Einstiegskriterien, Planwerte wie Asset, Session, Tier, erwartete Win Rate, Chance-Risiko-Verhältnis und Risiko, bis zu vier Beispiel-Screenshots und Notizen. Pflicht ist nur der Name.",
          { img: "strategies", alt: "Eine Strategie mit ihren Regeln und der erzielten Performance" },
          "Der Performance-Block vergleicht deine Erwartung mit dem, was die Strategie über alle Modi und die gesamte Historie tatsächlich geliefert hat. Die Standardstrategie ist bei neuen Trades vorausgewählt. **Archivieren** blendet eine Strategie aus den Listen aus, behält sie aber an ihren Trades.",
        ],
      },
      {
        id: "assets",
        title: "Assets",
        body: [
          "Katsumii bringt eine Liste von Instrumenten mit. Schalte die ein, die du handelst; nur diese erscheinen im Trade-Formular. Eigene kannst du hinzufügen.",
          { img: "assets", alt: "Die Asset-Verwaltung" },
          "Bei Futures werden **Tick-Größe** und **Tick-Wert** gebraucht, wenn ein CSV-Import das P&L aus Preisen berechnen muss. Mit dem **Symbol** gleicht der Import die Kontraktnamen ab.",
        ],
      },
      {
        id: "references",
        title: "Tags, Broker, Emotionen und Zeitfenster",
        body: [
          "Unter **Referenzen** liegen die übrigen Listen. Wenn du einen Eintrag ausschaltest, verschwindet er aus den Auswahllisten, bleibt aber an vorhandenen Trades erhalten.",
          { img: "references", alt: "Die Referenzverwaltung" },
          { ul: [
            "**Tags**, **Emotionen** und **Fehler** — dein eigenes Vokabular",
            "**Broker** — ob das gemeldete P&L **netto** (Gebühren enthalten) oder **brutto** (Gebühren werden zusätzlich abgezogen) ist, sowie Futures-Gebühren je Kontrakt",
            "**Zeitfenster** — benannte Zeitabschnitte wie die London-Eröffnung, nutzbar in Filtern und Analyse",
          ] },
          { note: "Eine falsche Netto-/Brutto-Einstellung verschiebt jedes P&L dieses Brokers um die Gebühren." },
        ],
      },
    ],
  },

  {
    id: "settings",
    title: "Einstellungen und Daten",
    description: "Formate, Darstellung, Regeln, Backups und Fehlerbehebung.",
    articles: [
      {
        id: "general",
        title: "Allgemein",
        body: [
          "Sprache, Startansicht, Zahlen-, Datums- und Zeitformat, Währung, abgekürzte Beträge, Inaktivitätswarnungen, die Warnung bei veralteten offenen Positionen und der Rundgang.",
          { img: "settings-general", alt: "Allgemeine Einstellungen" },
        ],
      },
      {
        id: "appearance",
        title: "Darstellung",
        body: [
          "Wähle die Anzeigedichte, was neben P&L-Werten steht (Prozent oder R), Statistikleiste und rechte Seitenleiste, Hintergründe, Grundtöne, Farben der Trading-Modi und ob hell und dunkel nach Zeitplan wechseln.",
          { img: "settings-appearance", alt: "Einstellungen zur Darstellung" },
        ],
      },
      {
        id: "trading",
        title: "Trading",
        body: [
          "Schalte Modi ein und aus, entscheide, ob archivierte Konten und Copy-Follower-Konten angezeigt und mitgezählt werden, schalte die Verlustlimit-Verfolgung ein oder aus und lege das persönliche Tagesziel und den maximalen Tagesverlust fest.",
          { img: "settings-trading", alt: "Trading-Einstellungen" },
        ],
      },
      {
        id: "backup",
        title: "Backup und Wiederherstellung",
        body: [
          "Alle deine Daten liegen auf deinem Computer, deshalb bist du selbst für das Backup verantwortlich. Alles dazu findest du unter **Einstellungen → Daten & Backup**.",
          { img: "settings-backup", alt: "Einstellungen für Backup und Wiederherstellung" },
          { ul: [
            "**Jetzt exportieren** — ein ZIP mit Datenbank und Screenshots, in jeder Edition",
            "**ZIP importieren** — stellt ein solches Backup wieder her; es ersetzt die aktuellen Daten, also vorher exportieren",
            "**CSV exportieren** — alle Trades als Tabelle",
            "**Automatisches Backup** (Professional) — nach Zeitplan in einen Ordner deiner Wahl, wobei die letzten Kopien aufbewahrt werden",
            "**Letztes wiederherstellen** — holt das neueste automatische Backup zurück",
          ] },
          "Bewahre mindestens ein Backup außerhalb dieses Computers auf, zum Beispiel auf einer externen Festplatte.",
          { note: "Beim Zurücksetzen von Katsumii werden alle Trades, Konten, Screenshots und Einstellungen gelöscht. Automatische Backups werden nicht gelöscht, alles andere lässt sich aber nicht wiederherstellen." },
        ],
      },
      {
        id: "privacy",
        title: "Datenschutz und Updates",
        body: [
          "Deine Trades, dein Journal und deine Screenshots bleiben auf deinem Computer. Die App verbindet sich nur für Folgendes mit dem Internet:",
          { ul: [
            "Demo starten sowie eine Lizenz aktivieren oder prüfen (license.yunamii.com)",
            "API Sync, mit dem Broker, den du verbindest",
            "Live-Wechselkurse, wenn du sie aktivierst",
            "Die Update-Suche, wenn du sie aktivierst",
          ] },
          "Die Handbuch-Schaltfläche öffnet diese Website in deinem Browser. Unter **Einstellungen → Über** findest du die Version, die Update-Suche und ein lokales Fehlerprotokoll, das du für den Support kopieren oder speichern kannst.",
        ],
      },
      {
        id: "troubleshooting",
        title: "Fehlerbehebung",
        body: [
          { h: "Zwei Kennzahlen passen nicht zusammen" },
          { ul: [
            "Statistikleiste und rechte Seitenleiste ignorieren die Filterleiste; die Ansichten darunter folgen ihr",
            "Manche Kennzahlen behandeln Breakeven-Trades anders — der Tooltip der jeweiligen Kennzahl sagt, wie",
            "Prüfe die Netto-/Brutto-Einstellung des Brokers, wenn jeder Trade um die Gebühren abweicht",
          ] },
          { h: "Ein Verlustlimit sieht falsch aus" },
          "Prüfe Trailing-Typ und Startkapital des Kontos und korrigiere dann mit **Equity festlegen** oder **MLL festlegen**. Fehlende oder verspätet erfasste Trades verändern das Ergebnis.",
          { h: "Eine CSV-Datei wird nicht erkannt" },
          "Nutze **Erweiterte Zuordnung** und prüfe das Datumsformat. Alte .xls- oder HTML-Exporte musst du zuerst als .xlsx oder CSV speichern.",
          { h: "Die Lizenzprüfung schlägt fehl" },
          "Prüfe deine Internetverbindung und die Uhr des Computers und wähle dann unter **Einstellungen → Lizenz** die Schaltfläche **Erneut prüfen**.",
          { h: "Kommst du nicht weiter?" },
          "Schreib an info@katsumii.com. Hänge das Fehlerprotokoll aus **Einstellungen → Über** an, wenn die App einen Fehler gemeldet hat.",
        ],
      },
    ],
  },
]
