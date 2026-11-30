# GBH DataSecure – Standalone Windows/macOS RC183 · Linux RC159 · Cowork RC151

Quellstand: 3.2.0-rc183

Die Windows- und Mac-Downloads gehören zum separat veröffentlichten
RC183-Test-Pre-Release. Die Startanleitungen enthalten den Offline-Hinweis
direkt im Windows-ZIP, in beiden Mac-ZIPs und auf den geöffneten Mac-DMGs.

**Dokumente lokal in Markdown umwandeln – auf Wunsch anonymisiert.**
DataSecure arbeitet offline. Originaldateien bleiben unverändert; die Anwendung
lädt keine Dokumente hoch. Die Standalone-App benötigt weder Claude noch eine
KI-Anbindung. Fertige Markdown-Dateien lassen sich mit Menschen oder anderen
Werkzeugen verwenden.

**[RC183 für Windows und Mac herunterladen](https://github.com/renepuhlmannarbeit/msg_gbh_DataSecure/releases/tag/v3.2.0-rc183)**

| Aufgabe | Was die Standalone-App macht |
| --- | --- |
| Nur umwandeln | Text und unterstützte Dokumentstrukturen als lesbares Markdown bereitstellen. Dieser Modus anonymisiert nicht. |
| Umwandeln und anonymisieren | Personen-, Unternehmens- und weitere sensible Angaben prüfen und ersetzen; selbst entscheiden oder automatisch maskieren. |
| OCR | Text aus ausgewählten Scans und Grafiken lokal erkennen. OCR kann Zeichenfehler und Auslassungen enthalten. |
| Nachbearbeiten | Original und Ergebnis vergleichen, zusätzliche Stellen exakt maskieren und einen neuen vollständigen Ergebnisstand speichern. |
| Ergebnisse verwenden | Nach den erforderlichen Prüfungen direkt den Ergebnisordner öffnen. Keine zweite Dateiauswahl, Dokumentfreigabe oder Exportbestätigung im normalen Ablauf. |

Unterstützte Eingaben sind **PDF, DOCX, XLSX, PPTX, TXT, Markdown, CSV sowie
PNG, JPEG und BMP**. In Office-Dateien werden zusätzlich unterstützte eingebettete
Raster- und Vektorgrafiken verarbeitet. Text, Tabellen, SmartArt, Diagramme,
gespeicherte Formelwerte, unterstützte Office-Formeln und passive PDFformularwerte
werden je nach vorhandenem Quellmodell übernommen. Formeln, Makros, PDFaktionen
und externe Verknüpfungen werden nicht ausgeführt oder nachgeladen.

**Grenzen sichtbar machen:** Ein nicht unterstütztes Bild soll den unabhängig
lesbaren übrigen Dokumentinhalt nicht verwerfen. Teilabdeckung wird mit einem
Hinweis kenntlich gemacht. Verschlüsselte, beschädigte oder nicht sicher
verarbeitbare Quellen können weiterhin dateibezogen ausfallen. Komplexe Layouts,
Spezialgrafiken und OCR werden nicht universell originalgetreu wiedergegeben.
Ergebnisse vor der Verwendung inhaltlich prüfen.

Anonymisierte Ergebnisse enthalten zusätzlich **Vertraulich/Dateizuordnung.csv**,
**Vertraulich/Pseudonym-Zuordnung.txt** und **Vertraulich/Pseudonym-Zuordnung.xlsx**.
Das erste Excelblatt enthält dieselben Zuordnungen und Vorkommen wie die TXT.
**Vertraulich enthält Originalangaben und gehört nicht zur Weitergabe.**
Fertige MD-/CSV-/TXT-/XLSX-Arbeitskopien dürfen manuell bearbeitet werden. Eine
spätere Appkorrektur erstellt einen neuen Ordner aus der privaten Basis und
überschreibt keine von Hand geänderten Ergebnisse.

RC183 ist für Windows x64, Apple Silicon und Intel
verfügbar. Der Release-Tag verweist auf Quellcommit
`ba490d1150eef49217ffb3379d78f6c01636b9c7`.
Alle drei Pakete verwenden den Quellfingerprint
`b5e9f381b35d8d53739c6c0e02061c983f3f39e9114187fa3905c1329777f31b`.
Das Paket ist ein Test-Pre-Release. Für den eigenen Einsatz bleiben Desktop-
und Organisationsrichtlinien zu prüfen.

Bei ausreichenden Ressourcen können zwei getrennte Konverter Dateien
vorausverarbeiten. Datenschutzprüfung, Zuordnungen und Ausgabe folgen der
normalen Reihenfolge. Die geführte Prüfung und Läufe mit wenig freiem Speicher
bleiben seriell.

### PDF und Anonymisierung seit RC180

- Ein belegter geometrischer Abgleich entfernt PDF-Doppeltexte an derselben
  Stelle. Zusammengehörige gedrehte Beschriftungen werden wieder lesbar.
- Bei wiederkehrender Randgrafik müssen Position und Pixelbeleg zusammenpassen.
  Überlagerte Bildinhalte können ein OCR-Restfragment hinterlassen.
- Stark zerlegte Telefonwerte werden vollständig maskiert. Eindeutige
  Rollenüberschriften bleiben lesbar. Personenfelder und die unabhängige
  Restdatenprüfung behalten Vorrang.

Kleine Grafiktexte, komplexe Layouts und OCR können weiterhin fehlen oder falsch
gelesen sein. Keine automatische Bereinigung nach Wörterbuch, keine Garantie für
beliebige Schriften oder defekte Dateien. Vorhandene PDF-Suchtexte bleiben erhalten.

Linux bleibt beim getrennten [RC159-Paket](https://github.com/renepuhlmannarbeit/msg_gbh_DataSecure/releases/tag/v3.2.0-rc159)
(Quellcommit `7af2a9d0268864a01b954e0175cae9f5a3616fe8`). Das getrennte
[Cowork-Plugin bleibt auf RC151](https://github.com/renepuhlmannarbeit/msg_gbh_DataSecure/releases/tag/v3.2.0-rc151)
(Quellcommit `fdb8288c9bef2a64eeb10d584e1bf59a6cb864c3`). Deren Downloads und
Abnahmen werden durch einen neuen Windows-/Mac-Standalone-Release nicht ersetzt.

Frühere Paketstände und Messungen stehen in der [Releasehistorie](docs/RELEASE.md).

## Standalone-App installieren (Windows, macOS und Linux)

Für die Standalone-App werden **weder Claude noch Cowork, Node.js, Python oder
Rust** benötigt. Konvertierung, OCR und Anonymisierung laufen nach dem Download
lokal und offline ohne KI, Skills oder Online-Konto. Das passende ZIP vor dem
Start vollständig entpacken. Auf dem Mac gibt es alternativ ein DMG.

**[RC183: Pakete, Testpläne und Prüfsummen](https://github.com/renepuhlmannarbeit/msg_gbh_DataSecure/releases/tag/v3.2.0-rc183)** ·
[Linux RC159](https://github.com/renepuhlmannarbeit/msg_gbh_DataSecure/releases/tag/v3.2.0-rc159)

Für eigene Prüfungen gibt es [synthetische RC164-Testdaten](https://github.com/renepuhlmannarbeit/msg_gbh_DataSecure/releases/download/v3.2.0-rc183/DataSecure-3.2.0-rc164-Abnahmetests.zip),
einen [Windows-Testplan](https://github.com/renepuhlmannarbeit/msg_gbh_DataSecure/releases/download/v3.2.0-rc183/WINDOWS-TESTPLAN.txt)
und [Mac-Testhinweise](https://github.com/renepuhlmannarbeit/msg_gbh_DataSecure/releases/download/v3.2.0-rc183/MAC-TEST-HINWEISE.txt).
Pro Fall nur dessen EINGABEN wählen. Zusätzlich steht das unveränderte
[100-Dateien-Testpaket aus RC160](https://github.com/renepuhlmannarbeit/msg_gbh_DataSecure/releases/download/v3.2.0-rc183/DataSecure-Standalone-3.2.0-rc160-Testdatenpaket.zip)
und die separate [36-Dateien-Large-Beilage](https://github.com/renepuhlmannarbeit/msg_gbh_DataSecure/releases/download/v3.2.0-rc183/DataSecure-3.2.0-rc166-Large-Testdaten.zip)
bereit. Die historischen Anleitungen in diesen unveränderten Archiven gelten
nicht für den neuen Direktablauf; die zwei aktuellen Testpläne sind maßgeblich.
In der App für den 100-Dateien-Bestand nur den enthaltenen Eingabeordner
`DataSecure-RC160-Testdaten-100` wählen; Anleitung und Manifest sind keine
Eingabedateien.

**macOS 13.5** ist die deklarierte und per Binärprüfung bestätigte
Mindestversion. Der automatische native Test läuft auf macOS 15 je Architektur.
Eine manuelle Probe des ersten Starts auf dem Zielrechner bleibt offen.

- **Windows 10/11 x64:**
  [DataSecure-Standalone-3.2.0-rc183-windows-x64.zip](https://github.com/renepuhlmannarbeit/msg_gbh_DataSecure/releases/download/v3.2.0-rc183/DataSecure-Standalone-3.2.0-rc183-windows-x64.zip)
  herunterladen, vollständig entpacken und
  `DataSecure Standalone.exe` doppelklicken. Microsoft Edge WebView2 muss als
  Windows-Systemkomponente vorhanden sein. [Ausführliche Windows-Anleitung](apps/datasecure-standalone/START-WINDOWS.md)
- **Mac mit Intel-Prozessor:**
  [ZIP](https://github.com/renepuhlmannarbeit/msg_gbh_DataSecure/releases/download/v3.2.0-rc183/DataSecure-Standalone-3.2.0-rc183-macos-x64.zip)
  oder [DMG](https://github.com/renepuhlmannarbeit/msg_gbh_DataSecure/releases/download/v3.2.0-rc183/DataSecure-Standalone-3.2.0-rc183-macos-x64.dmg)
  herunterladen, die jeweils passende `.sha256` derselben Release-Seite prüfen
  und die enthaltene `DataSecure Standalone.app` nach **Programme** ziehen.
- **Mac mit Apple Silicon (M1 oder neuer):**
  [ZIP](https://github.com/renepuhlmannarbeit/msg_gbh_DataSecure/releases/download/v3.2.0-rc183/DataSecure-Standalone-3.2.0-rc183-macos-arm64.zip)
  oder [DMG](https://github.com/renepuhlmannarbeit/msg_gbh_DataSecure/releases/download/v3.2.0-rc183/DataSecure-Standalone-3.2.0-rc183-macos-arm64.dmg)
  herunterladen und genauso installieren.
  Die Architektur zeigt **Apple-Menü → Über diesen Mac**.
  [Ausführliche macOS-Anleitung](apps/datasecure-standalone/MACOS-START.md)
- **Linux x64 mit glibc:**
  [DataSecure-Standalone-3.2.0-rc159-linux-x64-glibc.zip](https://github.com/renepuhlmannarbeit/msg_gbh_DataSecure/releases/download/v3.2.0-rc159/DataSecure-Standalone-3.2.0-rc159-linux-x64-glibc.zip)
  vollständig entpacken, die enthaltene AppImage ausführbar machen und starten.
  Dieses Paket ist technisch nativ geprüft; die sichtbare Linux-UAT ist offen.

Die macOS-Pakete sind lokal ad hoc versiegelt, ohne Apple Developer-ID oder
Notarisierung. Falls macOS den ersten Start wegen fehlender Identifizierung oder
Notarisierung blockiert, danach unter **Systemeinstellungen → Datenschutz & Sicherheit**
bei DataSecure **Dennoch öffnen** wählen und die Rückfrage mit
**Öffnen** bestätigen. Bei „beschädigt“ oder Schadsoftwarewarnung nicht
umgehen; genaue Meldung und Prüfsumme kontrollieren. Gatekeeper nicht global
deaktivieren.
Diese Testverteilung verwendet bewusst keine Developer ID oder Notarisierung.
Der praktische Erstinstallationstest des heruntergeladenen Pakets bleibt nötig;
lokale oder organisatorische Startsperren sind durch CI nicht ausgeschlossen.
Vor einem formalen Test immer Paketname und veröffentlichte SHA-256-Prüfsumme
mit dem Kandidatenmanifest vergleichen.

## Wofür DataSecure gedacht ist

**DataSecure Standalone** wandelt Dokumente offline in Markdown um und
anonymisiert sie bei Bedarf. Auswahl, Konvertierung, OCR, Prüfung und Ausgabe
finden auf dem eigenen Rechner statt. Die App braucht weder KI noch Claude,
Skills oder einen Cloud-Dienst. Die Originaldateien bleiben erhalten.

Beim Anonymisieren ersetzt die App erkannte sensible Angaben und prüft das
Ergebnis auf verbliebene Identifikatoren. Fachlich relevante Rollen,
Technologien und Zertifizierungen sollen lesbar bleiben. Pseudonyme sind
innerhalb eines Laufs konsistent. Markdown und vertrauliche Zuordnungen
liegen im lokalen Ergebnisordner.

**DataSecure für Cowork** ist ein separates Plugin für einen Claude-Desktop-
Arbeitsablauf. Installation, Skills und mögliche Übergabe an Claude betreffen
nur dieses Produkt.

Standalone unterstützt TXT, Markdown, CSV, Word (DOCX), Excel (XLSX),
PowerPoint (PPTX), PDF und PNG/JPEG/BMP. Bei Word können unterstützte sichtbare
Kopf- und Fußzeilen in die Ausgabe eingehen und werden beim Anonymisieren
mitgeprüft. Die [Formatmatrix](docs/FORMAT_COVERAGE_MATRIX.md) beschreibt
die Abdeckung im Detail.

## Cowork-Plugin: aktueller Umfang

Der aktuelle Cowork-Kandidat steht im
[RC151-Vorabrelease](https://github.com/renepuhlmannarbeit/msg_gbh_DataSecure/releases/tag/v3.2.0-rc151)
bereit:

- [Windows x64 – normales Plugin](https://github.com/renepuhlmannarbeit/msg_gbh_DataSecure/releases/download/v3.2.0-rc151/DataSecure-Privacy-Preflight-windows-x64-v3.2.0-rc151.zip)
- [Windows x64 – getrenntes Debug-Plugin](https://github.com/renepuhlmannarbeit/msg_gbh_DataSecure/releases/download/v3.2.0-rc151/DataSecure-Privacy-Preflight-windows-x64-debug-v3.2.0-rc151.zip)
- [macOS Intel](https://github.com/renepuhlmannarbeit/msg_gbh_DataSecure/releases/download/v3.2.0-rc151/DataSecure-Privacy-Preflight-macos-x64-v3.2.0-rc151.zip)
- [macOS Apple Silicon](https://github.com/renepuhlmannarbeit/msg_gbh_DataSecure/releases/download/v3.2.0-rc151/DataSecure-Privacy-Preflight-macos-arm64-v3.2.0-rc151.zip)
- [Windows-UAT-Vorlage – alle Modellgates `NOT_RUN`](https://github.com/renepuhlmannarbeit/msg_gbh_DataSecure/releases/download/v3.2.0-rc151/DataSecure-Cowork-UAT-Evidence-v3.2.0-rc151.zip)
- [SHA-256-Prüfsummen](https://github.com/renepuhlmannarbeit/msg_gbh_DataSecure/releases/download/v3.2.0-rc151/SHA256SUMS)

Die Windows-UAT-Vorlage gehört zum RC151-Paket. Die Mac-Abnahme ist separat.
Die Paketbindung steht in der [Release-Anleitung](docs/RELEASE.md).

Das passende Paket vollständig herunterladen und als lokales
Claude-Desktop-Plugin installieren; es ist nicht für Cloud-Cowork oder Claude
im Browser bestimmt. Das Debug-Paket nur für einen ausdrücklichen Supportfall
installieren. Die UAT-Vorlage ist keine bestandene Abnahme.

Die Plugin-Skills führen durch die lokale Auswahl und Anonymisierung. Der lokale
DataSecure-Dienst (MCP) setzt die Zugriffs- und Ausgabeprüfungen durch. Claude
erhält freigegebenes Markdown erst nach einem ausdrücklichen Folgeauftrag.
Das separate Windows-Debug-Plugin erstellt bei Bedarf eine inhaltsfreie
Ablaufspur ohne Dokumentdaten, Dateipfade oder Zugangsdaten.

| Funktion | Stand |
|---|---|
| Eingaben | TXT, Markdown, CSV, DOCX; XLSX und PPTX über lokale Markdown-Extraktion |
| sicher gesperrt | PDF, Scan-PDF und eigenständige Bilder |
| Stapel | bis 200 Dateien, zusammen höchstens 500 MiB |
| Bilder in DOCX | Pixel bleiben lokal; kein auswählbarer Bildmodus |
| Ausgabe | freigegebenes Markdown im einmalig gewählten lokalen Ergebnisordner; Mapping bleibt privat |
| Speicherung | lokale Arbeits-/Reviewkopien ohne Schlüsselbund oder Passwort |
| automatische Aufbewahrung | 0–14 Tage nur für temporäre Arbeits-/Reviewdaten |

Quellen/Originale und fertige Exporte werden niemals automatisch gelöscht.
Passwortgeschützte oder verschlüsselte Eingaben werden nicht entschlüsselt, sondern
sicher gestoppt und lokal gesondert gemeldet.

## Einfacher Cowork-Ablauf

1. Das zielsystemspezifische Plugin-ZIP installieren; Claude Desktop neu
   starten. Der private Marketplace wird dasselbe Produkt liefern; seine
   selbsttragende Projektion ist noch nicht freigegeben.
2. In einer neuen Cowork-Aufgabe der **geöffneten Claude-Desktop-App**
   **„Dateien anonymisieren“**
   schreiben oder den Skill `gbh-datasecure-dokument-anonymisieren` wählen.
   Dafür ist eine **lokale Cowork-Sitzung** eines bestehenden Desktop-
   Deployments erforderlich. In einer Cowork-Sitzung in der Cloud laufen lokale
   MCP-Server nicht; auch eine geöffnete Desktop-App ändert das nicht.
3. Nur beim ersten Lauf einen **dedizierten lokalen Ergebnisordner** wählen, der
   ausschließlich für freigegebene Ergebnisse bestimmt ist. Originale bleiben
   außerhalb jedes mit Cowork verbundenen Ordners. Optional kann der dedizierte
   Ergebnisordner innerhalb des bereits verbundenen Cowork-Ordners liegen, wenn
   die Ergebnisse anschließend direkt ausgewertet werden sollen. DataSecure merkt sich die
   ausdrückliche Wahl auf diesem Gerät und legt dort `DataSecure-Output` an; ein
   späterer Cowork-Projektwechsel ändert das Ziel nicht heimlich.
4. Dateien im lokalen Mehrfachpicker wählen und einmal **„Öffnen“** klicken.
   Bei allen späteren Läufen beginnt der Ablauf direkt mit dieser Quellauswahl.
5. Klare Dateien werden ohne weiteren Dialog abgeschlossen. Nur bei echten
   Mehrdeutigkeiten erscheint ein lokaler Sammelreview mit den direkten Aktionen
   **„Zertifikatsanbieter behalten“** und **„Organisation anonymisieren“**.
6. Die lokale Abschlussmeldung mit **„Ergebnisse öffnen“** verwenden. Sie öffnet
   genau den Laufordner dieses neuesten Cowork-Stapels. Ist der aktuelle Lauf
   noch aktiv, fehlgeschlagen oder noch nicht vollständig exportiert, wird kein
   älterer Ergebnisordner ersatzweise geöffnet. Im
   Cowork-Ergebnisordner liegen ausschließlich neutrale freigegebene Markdown-
   Dateien; Originalnamen, Mapping, Review und Recovery bleiben privat.
7. Erst danach bei Bedarf ausdrücklich um die Auswertung der fertigen Ergebnisse
   bitten.

Bei einer Ordnerauswahl werden alle Unterordner sicher geprüft. Überschreitet der
Baum die Datei-/Größengrenze oder enthält er ein gesperrtes Format, meldet
DataSecure die Auswahl verständlich zurück und startet keinen Teilstapel.
Die 500-MiB-Grenze gilt für den gesamten Stapel; zusätzlich gelten kleinere
Einzeldateigrenzen: Office-Dateien 64 MiB, PDF und Bilder 25 MiB, TXT/Markdown
8 MB und CSV 1,5 MB. Auch eine zu große Datei in einem Unterordner lehnt die
gesamte Ordnerauswahl ab; der Grund bleibt in der Oberfläche sichtbar.

Die eigentliche Verarbeitung läuft lokal und offline. Cowork ist der bequeme
Einstieg und kann die freigegebenen Markdown-Ergebnisse anschließend auswerten;
die Anonymisierung läuft im lokalen DataSecure-Dienst.

Keine sensiblen Originale als Chat-Anhang hochladen. Eine in Web oder Mobil
gestartete Aufgabe, eine geplante Aufgabe und eine geschlossene oder getrennte
Desktop-App können den lokalen Plugin-MCP nicht für den Originaleingang nutzen.
Cloud-Cowork, Web, Mobil und geplante Cloud-Aufgaben dürfen ausschließlich
bereits lokal freigegebenes Markdown verwenden. Erscheint in einer lokalen
Desktop-Sitzung kein DataSecure-Picker, ist meist der Connector nicht aktiv,
die Runtime nicht gestartet oder die Organisation hat lokale Plugin-MCPs
deaktiviert; siehe IT-Betriebshandbuch.

## Standalone ohne Claude – RC183 testen

1. Unter **Neue Verarbeitung** den Zweck wählen: **Nur umwandeln** oder
   **Umwandeln und anonymisieren**. Beim Anonymisieren zwischen **Selbst
   entscheiden** und **Automatisch maskieren** wählen; OCR bleibt eine eigene
   Option. Dateien oder Ordner auswählen beziehungsweise hineinziehen.
2. Ergebnisziel kontrollieren und die Verarbeitung einmal starten. Lesbare
   unabhängige Inhalte bleiben auch bei einzelnen nicht unterstützten Grafiken
   erhalten; konkrete Auslassungen und Fehler stehen beim jeweiligen Lauf.
3. Im geführten Anonymisierungsablauf nötige OCR-/Text- und Fundstellenprüfungen
   durchführen und Änderungen bewusst speichern. Der automatische Weg kann
   konservativ maskieren; automatisch behandelt bedeutet nicht manuell geprüft.
4. Danach **Ergebnisordner öffnen** verwenden. Die aktuellen Markdown-Dateien
   stehen direkt bereit; keine weitere Dateiauswahl, Dokumentfreigabe oder
   Exportbestätigung im normalen Ablauf. **Nur umwandeln** anonymisiert nicht.
5. Bei Anonymisierung den Ordner **Vertraulich** getrennt aufbewahren:
   Dateizuordnung sowie TXT-/Excel-Pseudonymzuordnung enthalten Originalangaben.
   Nur die gewünschten Markdown-Dateien weitergeben.
6. Falls nötig, über **Nachbearbeitung öffnen (optional)** Original und Ergebnis
   vergleichen, zusätzliche Stellen maskieren und speichern. Eine Appkorrektur
   erzeugt einen neuen vollständigen Ergebnisordner; vorhandene oder manuell
   bearbeitete fertige Arbeitskopien bleiben unverändert. Erneutes Bereitstellen
   erfolgt weiterhin erst nach den technischen Schutzprüfungen.

Der Verlauf zeigt das begrenzte Fenster der letzten fünf Läufe. Ausblenden
löscht keine Dateien und lässt keinen älteren Lauf nachrücken. Neue Läufe
verwenden laufintern konsistente Pseudonyme wie `[PERSON_001]` und
`[UNTERNEHMEN_001]`; daraus entsteht keine globale laufübergreifende Zuordnungsdatenbank.
Ordnerstruktur und Dateinamen richten sich nach Zweck und gewählter Benennung;
die Dateizuordnung erklärt die tatsächlich erzeugten anonymisierten Dateien.

Text, Tabellen, Diagramme, SmartArt, Formeln und OCR sind nur in den jeweils
unterstützten Modellen abgedeckt. Quellenabdeckung und Anonymisierungsprüfung
bleiben verschiedene Aussagen: Das Originaldokument wird nicht anonymisiert,
und ein Hinweis auf Teilabdeckung darf nicht als vollständige Inhaltsübernahme
verstanden werden. Verschlüsselte, global beschädigte oder nicht sicher
gebundene Quellen können weiterhin ohne Ergebnis ausfallen. Ein Abbruch oder
Schutzfehler ist keine erfolgreiche Verarbeitung.

Windows ARM64 und Linux ARM64 sind keine aktuellen Pakete. Linux bleibt auf
RC159 mit eigenem Funktions-/Teststand. Die Desktoptests der drei RC183-Zielpakete
für Windows, Mac Intel und Apple Silicon bleiben Sache der Testenden; insbesondere sind
Finder, TCC, verwaltete Geräte, VoiceOver und das deklarierte MindestmacOS nicht
durch CI vollständig abgenommen. Die aktuellen RC183-Downloads sind oben verlinkt;
die menschliche Desktopabnahme bleibt offen.

## Dokumentation

- [Anleitung](docs/ANLEITUNG.md)
- [aktueller Produkt-/Entwicklungsstand](docs/canonical/CURRENT_STATE.md)
- [aktives Backlog](docs/canonical/BACKLOG.md)
- [Testvertrag](docs/TESTING.md)
- [IT-Betriebshandbuch](docs/IT-BETRIEBSHANDBUCH.md)
- [Security-Modell](docs/PLUGIN_SECURITY_MODEL.md)
- [UAT-Testpaket](docs/acceptance/UAT_TEST_KIT/README.md)
- [formale N3/N4-Abnahme für Windows und macOS](docs/acceptance/FORMAL_UAT/README.md)
- [100-Dateien-Formatkorpus](docs/acceptance/STANDALONE_100_FORMAT_TEST_KIT/README.md)
- [komplexer DOCX-Testkorpus](docs/acceptance/STANDALONE_COMPLEX_DOCX_TEST_KIT/README.md)
- [adversarieller Golden-Härtetestkorpus](docs/acceptance/STANDALONE_ADVERSARIAL_GOLDEN_TEST_KIT/README.md)
- [Dokumentenarchiv und stabile Archiv-IDs](docs/archive/INDEX.md)

## Entwicklung

```text
npm ci
npm run test:docs
npm run test:ci
npm run test:standalone
npm run build:standalone:windows:portable
npm run runtime:target -- --target <Ziel> --archive <offizielles-Node-Archiv> --output dist/<Ziel>
npm run build:plugin
npm run test:plugin-zip
```

Der Produktbuild ergänzt eine geprüfte, zielsystemspezifische Node-Runtime; ein
reines Quell-ZIP ist kein Nutzerprodukt. Ein GitHub-synchronisierter privater
Marketplace verweist relativ auf einen self-contained Plugin-Ordner im selben
verbundenen Repository; ein externes HTTPS-Archiv ist dafür kein Ersatz.
Zusätzliche interne Engineering-Artefakte sind keine Nutzer- oder Releasewege. Der manuelle
Workflow `bundled-runtime-release.yml` baut die Windows-/macOS-Artefakte ohne
automatische, kostenverursachende Läufe.

DataSecure ist ein technischer Datenminimierungsbaustein, keine Rechtsberatung,
keine Garantie rechtlicher Anonymität und keine DSGVO-/EU-AI-Act-Zertifizierung.
