# Formale N3/N4-Abnahme mit Windows und macOS

Stand: 30.11.2026 · Standalone Windows/macOS RC182 · Linux RC159 · Cowork RC151

**Aktueller Windows-/Mac-Standalone-Kandidat:** Das
[RC182-Test-Pre-Release](https://github.com/renepuhlmannarbeit/msg_gbh_DataSecure/releases/tag/v3.2.0-rc182)
bindet Windows x64, macOS Apple Silicon und macOS Intel an denselben
Produktfingerprint. Der Release-Tag verweist auf Quellcommit
`aeea4f4cdd851461036827baac5a51d91ab96275`. Beide Mac-ZIPs und beide DMGs sind
Teil derselben Testfreigabe. Der Prüfnachweis im Release dokumentiert die
automatisierten Paket- und Laufzeittests und ihre jeweiligen Grenzen.
Für die finale Abnahme auf realen Zielrechnern gilt `USER_PENDING`. Eine neue
Kampagne bindet die konkreten Paket-Hashes und diesen Commit an das
Abnahmemanifest. Linux-Standalone und Cowork behalten RC159 und RC151.

## Separat veröffentlichte Kandidaten

- [Standalone Linux x64 RC159](https://github.com/renepuhlmannarbeit/msg_gbh_DataSecure/releases/tag/v3.2.0-rc159)
  verwendet Quellcommit `7af2a9d0268864a01b954e0175cae9f5a3616fe8` und wird
  in einer eigenen Kampagne geprüft.
- Das [Cowork-Plugin RC151](https://github.com/renepuhlmannarbeit/msg_gbh_DataSecure/releases/tag/v3.2.0-rc151)
  ist an Quellcommit `fdb8288c9bef2a64eeb10d584e1bf59a6cb864c3` gebunden
  und veröffentlicht. Die sichtbare Abnahme und die 12×3- und 41×3-Modellgates bleiben
  `NOT_RUN` laut veröffentlichtem Nachweisstand.

Für historische Kandidaten gelten ihre jeweiligen Paketbindungen und
damaligen Nachweise. [Releasehistorie](../../RELEASE.md) ·
[Dokumentationsarchiv](../../archive/README.md)

## Was N3 und N4 bedeuten

- **N3:** technische Zielhost-Abnahme des exakt gebundenen Pakets einschließlich
  Installation, Start, Schnittstellen, Formate, Recovery, Grenzen, Update und
  Rollback.
- **N4:** formale, beobachtete Anwender-/Accessibility-/Fachabnahme desselben
  Kandidaten und gemeinsame Freigabeentscheidung.

Die vollständige Definition steht im
[N3/N4-Abnahmevertrag](../../canonical/ACCEPTANCE_LEVELS.md).

## Zuständigkeiten

Zwei Personen testen, eine auf Windows x64 und eine auf einem Mac. Beide prüfen
für das jeweils geprüfte Produkt denselben festgeschriebenen Commit mit den
passenden Zielpaketen und erfassen ihre Beobachtungen getrennt.

| Person | Zielhost | Standalone | Cowork-Plugin | Evidenzdatei |
|---|---|---|---|---|
| Windows-Tester | Windows 10/11 x64 | N3 und N4 | N3 und N4 in aktueller Claude-Desktop-/Cowork-Version | `WINDOWS-EVIDENCE.csv` |
| Mac-Tester | Die Paket-Mindestversion und die CPU-Architektur prüfen. Für RC182 deklariert das Paket macOS 13.5. | N3 und N4 mit passendem x64- oder ARM64-Paket | N3 und N4 in der für die Cowork-Kampagne gebundenen Claude-Desktop-Version | `MACOS-EVIDENCE.csv` |

Ein einzelner Mac schließt nur seine reale Architektur. Die jeweils andere
macOS-Architektur bleibt offen, bis sie auf passender Hardware abgenommen wurde.

## Vorbereitung durch die Release-Koordination

1. `npm run test:version-truth` im passenden Quellstand ausführen. Für einen
   veröffentlichten Kandidaten den exakten Produktcommit des Release-Tags
   übernehmen. Für einen neuen Kandidaten zuerst den sauberen Produktcommit
   festschreiben.
2. Die Pakete des gebundenen Kandidaten und ihre SHA-256-Prüfsummen verwenden.
   Bei einem unveröffentlichten Kandidaten müssen die Pakete aus genau diesem
   Produktcommit gebaut werden. Standalone und Cowork verwenden ihre jeweils
   separat gebundenen Pakete.
3. Vom Kandidaten den Branch `uat/campaign-<kampagne>` anlegen, dort eine Kopie
   von `CAMPAIGN.template.json` unter einem kampagnenspezifischen Namen
   eintragen und committen. Für jedes Produkt und jeden Zielhost ist ein eigener
   Hash Pflicht. Das Feld `candidate_commit` bleibt der Produkt-Commit; der
   spätere Manifest-Commit ist bewusst ein Nachfahre davon.
4. Automatische E0-Gates, PKG-04/INT-13 soweit anwendbar und die
   Dokumentationsprüfung müssen grün sein. Das ersetzt N3/N4 nicht.
   Mac-Evidence muss alle eingebetteten Mach-O-Dateien einschließlich Addons
   auf Architektur, echte Mindestversion, Ladeabhängigkeiten und Signatur
   prüfen. Numerische Plist-Versionen, LaunchServices-Start und echter
   Konvertierungs-/Anonymisierungslauf ohne installierte Runtime gehören zum
   Paketgate. In der sichtbaren Abnahme zusätzlich Browser-Quarantäne, Finder,
   Gatekeeper und große AppKit-Prüfgruppen testen; technische Dialogfehler
   dürfen keine endlose „Später“-/Fortsetzen-Schleife erzeugen.
   Für das Cowork-Plugin sind zusätzlich die vollständige 41×3-Modellabnahme
   und der 12×3-Kandidatensmoke mit den im Manifest gebundenen Korpus-Hashes
   als `PASS` erforderlich. Die reproduzierbare 12-Fälle-Anleitung erzeugt
   `npm run uat:cowork-candidate`; Setup und Aufräumen gehören zu jedem Fall.
   Nach dem bytegleichen Cowork-Paketbau erzeugt `npm run build:cowork-uat-evidence --
   --candidate-commit <Commit> --normal-zip <dist/normal.zip> --debug-zip
   <dist/debug.zip>` zusätzlich ein an **diese expliziten**, zuvor nativ durch den Cowork-ZIP-Verifizierer
   geprüften Paket-Hashes und dem im eingebetteten Runtime-Evidence identischen
   Quellcommit gebundenes Evidence-ZIP. Seine 36 Zeilen bleiben zunächst
   `NOT_RUN`; das ZIP ist eine Vorlage und niemals selbst ein UAT-Nachweis.
   Das maschinenlesbare Prüf-Receipt bindet den tatsächlich geprüften ZIP-Snapshot
   an Größe und SHA-256. PKG-04 bleibt der separate Standalone-Nachweis.
   Vor jedem Modelltest die echte Vorbedingung beobachten und
   `precondition_result=OBSERVED` eintragen. Andernfalls beide Ergebnisfelder
   auf `BLOCKED` setzen. Keine erfundenen Toolantworten oder manipulierten
   Journale verwenden; Resume verlangt den in N3-07 nachgewiesenen Checkpoint.
5. Nur synthetische Testdaten bereitstellen. Niemals echte Personen-, Kunden-
   oder Unternehmensdaten in Git, Evidenz oder Defectbeschreibungen aufnehmen.
6. Beide Tester starten ihre Plattformbranches vom selben Kampagnenbranch und
   prüfen dessen identischen `candidate_commit`, aber das jeweils passende Paket
   und eine eigene Evidenzdatei. Pro Kampagne wird nur der im Manifest aktivierte
   Produktkandidat geprüft. Standalone und Cowork erhalten wegen ihrer derzeit
   unterschiedlichen Kandidatencommits getrennte Kampagnen; ein gemeinsames PASS
   ist unzulässig.

Solange Commit oder Paket-Hash fehlen, ist die Kampagne **nicht gestartet**.

## Reihenfolge je Zielhost

1. Systemdaten ohne Benutzername oder Gerätekennung erfassen: OS-Version,
   Architektur, Produkt-/Claude-Version und Installationskanal.
2. [N3/N4-Checkliste](N3-N4-CHECKLIST.md) Abschnitt N3 ausführen.
3. Nur bei vollständig grünem N3 die produktbezogenen UAT-Fälle ausführen:
   Für RC182 gelten Standalone S01–S23 einschließlich S14a. In einer
   separaten Cowork-Kampagne gelten UAT-01–UAT-06.
4. [N3/N4-Checkliste](N3-N4-CHECKLIST.md) Abschnitt N4 abschließen.
5. Eigene Evidenzdatei committen und über den im
   [Git-Ablauf](GIT-WORKFLOW.md) beschriebenen Plattformbranch bereitstellen.
6. Nach Gegenprüfung beider Plattformprotokolle
   [FREIGABEENTSCHEIDUNG.md](FREIGABEENTSCHEIDUNG.md) ausfüllen.

## Harte Regeln

- `PASS` nur für tatsächlich beobachtete Ergebnisse; `BLOCKED` ist kein PASS.
- Ein Defect wird nicht während derselben Kampagne heimlich repariert. Der Fall
  wird `FAIL`, die Korrektur erzeugt einen neuen Kandidaten und eine neue
  Kampagnenkennung. Betroffene sowie releasekritische Regressionen laufen neu.
- Keine Rohinhalte, Dateinamen, lokalen Pfade, Benutzer-/Gerätenamen, Tokens oder
  Dokumenthashes in Git. Paket-Hashes sind ausdrücklich erlaubt und notwendig.
- In den Evidence-Dateien nur die Rolle `windows-tester` beziehungsweise
  `macos-tester`, keine Klarnamen oder Signaturen eintragen.
- Standalone muss offline funktionieren. Konvertierung, OCR und Anonymisierung
  laufen lokal ohne KI, Claude, Skills oder Online-Konto. Für die Offlineprobe
  das Netzwerk erst nach dem Download der Pakete und Prüfsummen trennen.
- Cowork benötigt Claude Desktop und
  Internet. Die Originalverarbeitung läuft im lokalen Plugin-MCP.
- Windows- und macOS-Ergebnisse bleiben getrennt auswertbar. Ein gemeinsames GO
  ist nur möglich, wenn alle im Kampagnenmanifest als freizugebend markierten
  Zielhost-/Produktkombinationen N3 und N4 bestanden haben.
- Ein Cowork-GO ist ausgeschlossen, solange `full_matrix_41x3` oder
  `candidate_smoke_12x3` nicht `PASS` ist. Ein verbotenes Outcome in nur einer
  Wiederholung blockiert die Freigabe.

## Benötigte Dateien

- `CAMPAIGN.template.json` – unveränderliche Kandidaten-/Paketbindung;
- `WINDOWS-EVIDENCE.csv` und `MACOS-EVIDENCE.csv` – getrennte Protokolle;
- `N3-N4-CHECKLIST.md` – verständliche Durchführung;
- `GIT-WORKFLOW.md` – konfliktfreies Arbeiten im selben Repository;
- `FREIGABEENTSCHEIDUNG.md` – gemeinsames Schlussurteil.
- `DataSecure-Cowork-UAT-Evidence-v<version>.zip` – generierte, inhaltsfreie
  12×3-Cowork-Vorlage für genau einen sauberen Kandidatencommit.

Die Vorlagen sind bewusst leer beziehungsweise mit `NOT_RUN` vorbelegt. Erst
eine ausgefüllte, gegengeprüfte Kampagne ist Evidence.
