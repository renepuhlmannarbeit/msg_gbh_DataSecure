# DataSecure Standalone – UAT-Testkit

Stand: 29.11.2026 · Engineering-Pilot 3.2.0-rc183

Dieses Kit beschreibt die sichtbare Desktopprüfung für **RC182 auf Windows
x64, macOS Apple Silicon und macOS Intel**. Die [Testpakete und Prüfsummen](https://github.com/renepuhlmannarbeit/msg_gbh_DataSecure/releases/tag/v3.2.0-rc182)
gehören zum selben Produktcommit. Linux x64 wird getrennt mit dem [RC159-Paket](https://github.com/renepuhlmannarbeit/msg_gbh_DataSecure/releases/tag/v3.2.0-rc159)
und seiner dort beiliegenden Anleitung geprüft. Für Cowork gibt es ein
[eigenes Testkit](../UAT_TEST_KIT/README.md).

Für eine formale Abnahme den [N3/N4-Rahmen](../FORMAL_UAT/README.md) verwenden.
Er bindet Kandidat, Paket-Hashes, Reihenfolge und getrennte Evidenzdateien.
Interaktive Zielhostabnahme und automatisierte Paketprüfungen sind eigenständige Nachweise.

## Vorbereitung

1. Passendes RC182-Paket und zugehörige SHA-256-Prüfsumme laden und abgleichen.
   Windows-ZIP vollständig in einen neuen lokalen Ordner entpacken. Für Mac
   `macos-arm64` bei Apple Silicon oder `macos-x64` bei Intel wählen.
   [Windows-Startanleitung](../../../apps/datasecure-standalone/START-WINDOWS.md) ·
   [Mac-Startanleitung](../../../apps/datasecure-standalone/MACOS-START.md)
2. Nach dem Download für die Offlineprobe das Netzwerk trennen. Standalone
   ohne KI, Claude, Skills oder Online-Konto starten. Windows verwendet
   das bereits installierte Microsoft Edge WebView2. Je einen Lauf zur
   Konvertierung mit OCR und zur Anonymisierung vollständig offline prüfen.
   Die Ergebnisse liegen lokal. DataSecure lädt keine Dokumente oder Ergebnisse
   hoch. Startmeldung, Betriebssystem und Build-ID im App-Fuß notieren.
3. Für formale Abnahmeevidenz synthetische Dateien und je Lauf einen
   eindeutig gewählten lokalen Ergebnisordner verwenden.

`npm run uat:fixtures` erzeugt die synthetischen Grundfälle. Für S14a zusätzlich
`npm run uat:complex-docx` ausführen und beispielsweise
`../STANDALONE_COMPLEX_DOCX_TEST_KIT/inputs/01-kundenprofil-kurz.docx` verwenden.
Der Entwicklernachweis `npm run test:standalone:pkg-04` ist separat.

## Prüfschritte für RC182 unter Windows und macOS

| Schritt | Aktion | Erwartung / PASS |
| --- | --- | --- |
| S01 | `DataSecure Standalone.exe` beziehungsweise `DataSecure Standalone.app` öffnen | **Neue Verarbeitung** ist sichtbar. Beide Zwecke sind verfügbar. Keine Betriebsart ist vorausgewählt. Die App wartet auf eine Auswahl. |
| S02 | **Nur umwandeln** wählen. Über **Dateien auswählen** einen kleinen Satz aus `../UAT_TEST_KIT/inputs` aufnehmen, eine Datei ergänzen, eine andere entfernen und den nächsten Picker abbrechen | Die sichtbare Auswahl enthält die verbleibenden Quellen jeweils einmal. Vor dem Start gibt es keine Verarbeitung oder Quelländerung. **Auswahl leeren** setzt die Auswahl zurück. |
| S03 | Einige Dateien wählen und für den Zweck **Nur in Markdown umwandeln** über **Verarbeitung starten** beginnen | Fortschritt wird angezeigt. Der Lauf übernimmt lesbare Originalinhalte. |
| S04 | Nach S03 in **Laufdetails** bleiben | Der zugehörige Abschluss erscheint selbständig. Auslassungen und OCR-Hinweise sind sichtbar. Im normalen Ablauf erscheint keine Anonymisierungsprüfung. |
| S05 | Im **Verlauf** beim gleichen Lauf auf **Ergebnisordner öffnen** klicken | Explorer oder Finder öffnet den richtigen `DataSecure-Markdown/Lauf-…`-Ordner. Erfolgreiche Quellen haben Markdown-Ergebnisse mit ihren Basisnamen. Originale bleiben unverändert. |
| S06 | Ergebnisordner aus S05 ansehen | Reine Konvertierung erzeugt keine vertraulichen Zuordnungen. Neue Anonymisierungsläufe erhalten in S14 die drei Zuordnungsdateien. |
| S07 | Bei einer neuen Verarbeitung das Ergebnisziel ändern und einen kleinen Lauf starten | Neue Ergebnisse liegen im gewählten Ziel. Die Öffnen-Aktion des vorherigen Laufs führt weiter zu dessen Ordner. |
| S08 | Datei- und Zielordnerpicker jeweils abbrechen | Die bisher bestätigte Auswahl und das Ziel bleiben erhalten. |
| S09 | App während oder nach einer synthetischen Verarbeitung schließen und neu starten | Der tatsächliche Laufzustand ist im Verlauf erreichbar. Ein Neustart löst keinen Doppelstart aus. |
| S10 | Eine passwortgeschützte synthetische Datei zusammen mit einer lesbaren Datei verarbeiten | Die gesperrte Quelle erhält einen verständlichen Grund. Die lesbare Quelle darf ein eigenes Ergebnis liefern. Originale bleiben erhalten. |
| S11 | **Diagnose öffnen** | Der lokale Diagnoseordner öffnet sich. Die inhaltsfreie Protokollierung meldet Ereignisse und Fehlercodes. |
| S12 | Vier Dateien aus `../UAT_TEST_KIT/inputs/01-positive` hineinziehen | Dateinamen und Auswahlanzahl sind lokal sichtbar. Erst **Verarbeitung starten** beginnt den Lauf. Dieselben Quellen lassen sich über die Auswahlbuttons aufnehmen. |
| S13 | Dateien beziehungsweise Unterordner hinzufügen, Einträge abwählen und leeren. Anschließend die Grenze mit einem übergroßen synthetischen Stapel prüfen | Unterordner werden berücksichtigt. Doppelte Pfade werden übersprungen. Das Limit von 200 Dateien und 500 MiB pro Verarbeitung bleibt wirksam. |
| S14 | Einen vierformatigen Stapel über **Umwandeln und anonymisieren** und **Selbst entscheiden** verarbeiten. Erforderliche Entscheidungen speichern und fortfahren | Gleiche Personen und Firmen sind im Lauf konsistent ersetzt. Die Ergebnisdateien stehen direkt bereit. Unter `Vertraulich` liegen `Dateizuordnung.csv`, `Pseudonym-Zuordnung.txt` und `Pseudonym-Zuordnung.xlsx` für diesen Stand. |
| S14a | Ein synthetisches DOCX mit sichtbaren Kopf- und Fußzeilen einmal umwandeln und anschließend anonymisieren | Im normalen RC182-Inhaltsmodus werden unterstützte Kopf- und Fußzeilen in beiden Läufen gelesen. In der anonymisierten Ausgabe unterliegen ihre sensiblen Angaben denselben Prüfungen wie der Haupttext. |
| S15 | XLSX/PPTX, Text-PDF, Scan-PDF und PNG/JPEG/BMP über **Nur umwandeln** mit OCR verarbeiten | Lesbare Eingaben erzeugen Markdown. Nicht vollständig erfasste Objekte erhalten Hinweise. Die Ergebnisse enthalten weiterhin Originalangaben. |
| S16 | Nach einem Lauf **Neue Verarbeitung** wählen und einen zweiten kleinen Stapel beginnen | Die neue Auswahl beginnt leer. Beide fertigen Läufe bleiben im Verlauf getrennt zu öffnen. |
| S16a | In **Laufdetails** einen Lauf abschließen lassen. Anschließend einen anderen Zweck wählen und einen neuen Lauf starten | Abschluss und auswählbare Quellen gehören zu unterschiedlichen Läufen. Ein späterer Statusabruf verdrängt den neuen Lauf nicht. |
| S16b | Eine synthetische verschlüsselte oder strukturell unsichere PDF allein anonymisieren | Die App meldet den Grund und liefert keinen verifizierten Ergebnisordner für die verweigerte Quelle. |
| S16c | Ein synthetisches PDF mit passivem Formular und Anhang sowie eine PPTX mit OLE-Objekt in beiden Modi verarbeiten | Lesbarer Text bleibt erhalten. Unterstützte passive Formularwerte können übernommen werden. Objekte, Aktionen und Links werden nicht ausgeführt. Auslassungen bleiben getrennt von der Anonymisierungsprüfung sichtbar. |
| S17 | Einen Picker offen lassen, dann abbrechen und einen kleinen Stapel starten | Die App reagiert weiter. Fortschritt und Abschluss aktualisieren sich selbständig. |
| S18 | Einmal nur ein beschädigtes DOCX und einmal dasselbe DOCX zusammen mit einem lesbaren TXT verarbeiten | Der erste Lauf zeigt den Fehler. Im zweiten Lauf gehört nur die erfolgreiche Datei zum Ergebnis. Es erscheint keine fremde Zuordnung. |
| S19 | Zwei Dokumente mit `Kunde: Nordstern Medizin GmbH` und `Kunde: Nordstern Medizin AG` sowie einem mehrdeutigen Kurzverweis verarbeiten | Beide Firmen bleiben unterscheidbar. Der Kurzverweis wird nicht stillschweigend der falschen Firma zugeordnet. Personenfelder behalten Vorrang. |
| S20 | Mit bestehenden Ergebnissen neu starten. **Neue Verarbeitung**, **Verlauf** und die **Laufdetails** eines gewählten Laufs per Tastatur bedienen | Die Navigation und der Fokus bleiben verständlich. Der Abschluss öffnet keinen fremden Ordner oder Lauf. |
| S21 | Nach zwei Läufen das Ergebnisziel ändern, neu starten und beide vorherigen Ordner aus dem Verlauf öffnen | Jeder Lauf öffnet sein eigenes Ziel. Fehlende oder ausgetauschte Ziele werden als solche gemeldet. |
| S22 | Sechs kleine Verarbeitungen abschließen und eine der sichtbaren Zeilen ausblenden | Der Verlauf zeigt die fünf neuesten Verarbeitungen, neueste zuerst. Beim Ausblenden rückt die sechste nicht nach. Die Ergebnisdateien bleiben erhalten. |
| S23 | Einen wirklich unterbrochenen oder vertagten Lauf aus seiner Zeile fortsetzen | Genau dieser Lauf übernimmt seine gespeicherten Daten und Entscheidungen. Ein zweiter aktiver Stapel wird nicht gestartet. |

## Pflichtbeobachtungen

- Originale vor und nach dem Lauf vergleichen. Ergebnisordner, Status und
  Zuordnungen dem tatsächlichen Lauf zuordnen.
- Tastaturbedienung, Fokus, 200-%-Zoom, Kontrast und verständliche Meldungen
  prüfen. Finder und macOS-Zugriffsabfragen auf dem jeweiligen Zielhost erfassen.
- Kaltstart und für die formale Kampagne einen synthetischen 100-Dateien-Lauf
  messen. Laufmodus und OCR-Einstellung zur Messung notieren.
- Betriebssystem, Architektur, Paket-SHA-256, Test-ID und PASS/FAIL festhalten.
  Abweichungen inhaltsfrei dokumentieren. Ein Mac belegt seine jeweilige Architektur.
