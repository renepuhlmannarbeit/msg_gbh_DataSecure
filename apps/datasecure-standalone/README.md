# DataSecure Standalone Desktop

**Vollständig lokal und offline.** Konvertierung, Texterkennung (OCR) und
optionale Anonymisierung laufen auf deinem Rechner. Dafür brauchst du weder
eine Internetverbindung noch KI, Claude, Skills oder ein Online-Konto.
DataSecure lädt keine Dokumente oder Ergebnisse hoch.

| Plattform | Aktuelles Testpaket | Startanleitung |
| --- | --- | --- |
| Windows x64 | [RC183](https://github.com/renepuhlmannarbeit/msg_gbh_DataSecure/releases/tag/v3.2.0-rc183) | [Windows](START-WINDOWS.md) |
| macOS Apple Silicon und Intel | [RC183](https://github.com/renepuhlmannarbeit/msg_gbh_DataSecure/releases/tag/v3.2.0-rc183) | [macOS](MACOS-START.md) |
| Linux x64 mit glibc | [RC159](https://github.com/renepuhlmannarbeit/msg_gbh_DataSecure/releases/tag/v3.2.0-rc159) | [Linux](LINUX-START.md) |

Windows und beide Macs verwenden in RC183 denselben Quellcommit. Die
automatisierten Paketprüfungen sind grün. Die interaktive Zielhost-Abnahme
bleibt offen. Die Mac-Pakete sind ad hoc versiegelt. Auf Apple Silicon
`macos-arm64` wählen, auf Intel `macos-x64`. ZIP und DMG enthalten
je Architektur dieselbe App. [Release- und Prüfnachweise](../../docs/RELEASE.md)

## RC183 bedienen

**Keine Verarbeitung ist vorausgewählt.** Die drei Hauptansichten sind
**Neue Verarbeitung**, **Verlauf** und die **Laufdetails** des geöffneten
Laufs. Unter **Neue Verarbeitung** den Zweck wählen, Dateien oder Ordner
auswählen beziehungsweise hineinziehen, das Ergebnisziel prüfen und
**Verarbeitung starten**. Der Verlauf zeigt die fünf neuesten Verarbeitungen.
Ausblenden lässt ältere Läufe in diesem Fenster nicht nachrücken.

- **Nur umwandeln** schreibt lesbares Markdown unter `DataSecure-Markdown`.
  Quelldateinamen und relative Unterordner bleiben vorbehaltlich eindeutiger
  Kollisionsnamen erkennbar. Bei Bedarf lässt sich die lokale Prüfung
  erkannter OCR-Kontakte vorab aktivieren.
- **Umwandeln und anonymisieren** bietet **Selbst entscheiden** und
  **Automatisch maskieren**. Im geführten Ablauf werden erforderliche
  OCR-Kontakt- und Fundstellenentscheidungen gespeichert. Danach liegen
  die freigegebenen Ergebnisstände direkt im Ergebnisordner. Bei
  neutralen Dateinamen erklärt die Dateizuordnung den jeweiligen Ausgabepfad.
- Im vollständig bereitgestellten Anonymisierungsstand enthält der Ordner
  **Vertraulich** die `Dateizuordnung.csv`,
  `Pseudonym-Zuordnung.txt` und `Pseudonym-Zuordnung.xlsx`.
  Pseudonyme sind innerhalb des Laufs konsistent. Die Zuordnungen enthalten
  Originalangaben und bleiben lokal.
- Über **Ergebnisordner öffnen** gelangt man zum gewählten Lauf. Eine
  gespeicherte Nachbearbeitung erstellt einen neuen vollständigen
  Ergebnisstand. Originale und frühere Ausgaben bleiben erhalten.

OCR ist eine eigene, zunächst ausgeschaltete Option. TXT, Markdown, CSV,
DOCX, XLSX, PPTX, Text-/Scan-PDF und PNG/JPEG/BMP werden im jeweiligen
unterstützten Umfang lokal verarbeitet. Die Extraktionsabdeckung und der
Anonymisierungsstatus sind getrennt. Auslassungen und sichere Stopps werden
im Lauf angezeigt. Seit RC180 werden belegte PDF-Doppeltexte und wiederkehrende
Randartefakte reduziert. Mehrdeutig überlagerte Bildinhalte können weiter
ein OCR-Restfragment ergeben. [Formatmatrix](../../docs/FORMAT_COVERAGE_MATRIX.md)

## Entwickeln und prüfen

Die Tauri-Hülle stellt Fenster, native Auswahl und gebundene IPC bereit.
Der Standalone-Core verwendet die lokale Konvertierung und gemeinsame
Schutzregeln. Der Produktbuild projiziert seinen eigenen Laufzeitbaum.
Bei ausreichenden Ressourcen sind bis zu zwei getrennte Konverter möglich.
Datenschutzprüfung, Zuordnungen und Ausgabe bleiben in Stapelreihenfolge.

```powershell
npm run test:standalone
npm run build:standalone:windows:portable
```

Die nativen macOS- und Linux-Engineeringworkflows werden manuell ausgelöst
und haben eigene Paket- und Laufzeitprüfungen. Die produktiven Pakete
enthalten die für sie gebundene Laufzeit. Windows nutzt das vorhandene
Microsoft Edge WebView2. Eine lokale Vorschau für die Oberfläche startet
mit `npm run preview:standalone:review -- --workspace` und verwendet
synthetische Daten ohne echte Verarbeitung.

- [Aktueller Iststand](../../docs/canonical/CURRENT_STATE.md)
- [Standalone-Architektur](../../docs/canonical/STANDALONE_ARCHITECTURE.md)
- [Prüffälle für den Desktop](../../docs/acceptance/STANDALONE_UAT_TEST_KIT/README.md)
- [Formale Zielhostabnahme](../../docs/acceptance/FORMAL_UAT/README.md)
- [Frühere Entwicklungs- und Teststände](../../docs/archive/README.md)
