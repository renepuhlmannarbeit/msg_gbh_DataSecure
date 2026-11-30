# Aktueller Iststand

Stand: 30.11.2026 · 3.2.0-rc183 · Testversion veröffentlicht

RC183 öffnet die freiwillige Markdown-Nachkorrektur mit allen verfügbaren
Dateien, wenn keine bearbeitbare Datei einen Inhaltshinweis hat. Beim
Schließen des Fensters warnt die geführte Prüfung vor dem Verlust
vorgemerkter Eingaben.

RC182 korrigiert die Ergebnisprüfung im Verlauf, die Anzeige unbestätigter
Ergebnisstände und den Fensterschluss während der Nachbearbeitung. Die
geführte Prüfung behält vorgemerkte Entscheidungen bei einem fehlgeschlagenen
Schließversuch für dieselbe erneut bestätigte Prüfgruppe.

## RC183-Testpakete vom 30.11.2026

[Windows x64, Apple Silicon und Intel](https://github.com/renepuhlmannarbeit/msg_gbh_DataSecure/releases/tag/v3.2.0-rc183)
verwenden denselben Quellcommit `ba490d1150eef49217ffb3379d78f6c01636b9c7` und Produktfingerprint.
Die automatisierten Paketprüfungen sind bestanden. Die interaktive
Zielrechner-Abnahme steht aus. [Prüfumfang und Downloadbindungen](../RELEASE.md)

## RC182-Testpakete vom 30.11.2026

[Windows x64, Apple Silicon und Intel](https://github.com/renepuhlmannarbeit/msg_gbh_DataSecure/releases/tag/v3.2.0-rc182)
verwenden denselben Quellcommit `aeea4f4cdd851461036827baac5a51d91ab96275` und Produktfingerprint.
Die automatisierten Paketprüfungen sind bestanden. Die interaktive
Zielrechner-Abnahme steht aus. [Prüfumfang und Downloadbindungen](../RELEASE.md)

## RC181-Testpakete vom 29.11.2026

[Windows x64, Apple Silicon und Intel](https://github.com/renepuhlmannarbeit/msg_gbh_DataSecure/releases/tag/v3.2.0-rc181)
verwenden Commit `295052ffee3df3073ee4b90910101239ef44c863` und denselben Produktfingerprint.
Die Startanleitungen erklären den Offlinebetrieb direkt am Anfang. Auf Macs
liegt die Anleitung im ZIP und im DMG. Die automatisierten Paketprüfungen sind
bestanden. Die interaktive Zielrechner-Abnahme steht aus.
[Prüfumfang und Downloadbindungen](../RELEASE.md).

## RC180-Testpakete vom 29.11.2026

[Windows x64, Apple Silicon und Intel](https://github.com/renepuhlmannarbeit/msg_gbh_DataSecure/releases/tag/v3.2.0-rc180)
verwenden den Quellcommit `87afecae95c69c7e6110e7950d23bd4bc6ab009a` und
denselben Produktfingerprint. Automatisierte Paketprüfungen auf allen drei
Zielen sind bestanden. Die interaktive Zielrechner-Abnahme steht aus.
[Prüfumfang und Downloadbindungen](../RELEASE.md).

RC180 präzisiert den PDF-Abgleich für OCR-Wörter mit äußeren Leerzeichen.
Die Deckung durch wiederkehrende Randgrafik bleibt an Position und Pixel
gebunden. Unabhängige Grafiksignale bleiben erhalten. In der Anonymisierung
werden begrenzte, stark zerlegte Plus-Telefonnummern auch ohne OCR-Beleg
vollständig maskiert. Die unabhängige Restdatenprüfung bleibt aktiv.

## RC179-Testpakete vom 28.11.2026

[Windows x64, Apple Silicon und Intel](https://github.com/renepuhlmannarbeit/msg_gbh_DataSecure/releases/tag/v3.2.0-rc179)
verwenden den Quellcommit `e6ea6159264529516aa404ca6ddc56dd9095e85c` und den Produktfingerprint `629e89f8b3cfc87eeb5e7c3cf7a93381fe700be00971e1fc274bd6c0d6e4be28`.
R-043 und die drei nachgewiesenen Anonymisierungslücken sind korrigiert.
Der vollständige Ergebnisabgleich wartet auf das Worker-Ende. Die vorhandenen
Schutz- und Freigabeprüfungen gelten weiter. Automatisierte Paketprüfungen
sind bestanden. Die interaktive Desktopabnahme steht aus.
[Prüfumfang und Downloadbindungen](../RELEASE.md).

## RC178-Testpakete vom 20.11.2026

[Windows x64, Apple Silicon und Intel](https://github.com/renepuhlmannarbeit/msg_gbh_DataSecure/releases/tag/v3.2.0-rc178)
verwenden den Quellcommit `13ed39ff979a5f5d9bb076d35021164de380b9dd` und den Produktfingerprint `b18ce3565265ad0a7d5fff7cb6112ea050cb853c3c62f5a9b6512ca01c824655`.
Automatisierte Paketprüfungen sind bestanden. Die interaktive Desktopabnahme
steht aus. [Prüfumfang und Downloadbindungen](../RELEASE.md).

## RC177-Testpakete vom 20.11.2026

Der [RC177-Parallelbuild](https://github.com/renepuhlmannarbeit/msg_gbh_DataSecure/releases/tag/v3.2.0-rc177-parallel.1)
enthält Windows x64 und macOS für Apple Silicon und Intel. Der Release-Tag
verweist auf `93deac4e8ba18ec1479ddfbae18ef95b024f7673`. Der gemeinsame
Produktfingerprint lautet
`18d01465aa7542d034a35e254ee5bac58adb58695256e39163a97cf95d613e80`.
Die automatisierten Paketprüfungen und die nativen Mac-Runner-Prüfungen
sind abgeschlossen. Die interaktive Zielgeräteabnahme dieser Pakete bleibt offen.
[Pakete, Testumfang und Buildzuordnung](../RELEASE.md).

## Frühere Test- und Entwicklungsstände

**29.10., echter Nutzer-Startblocker nach13:41UTC:** Das lokal übergebene
Methodenreview-ZIP2b227eab… ist für Bestandsprofile noch nicht geeignet.
Die tatsächlich gestartete EXE fefad9e8… und alle1198 entpackten Dateien
entsprechen diesem ZIP. Keine unvollständige Entpackung. Frühere QA27-PASS
bleiben Teilbelege ihres Scopes, widerlegen den nativen Fehler aber nicht.

Read-only Diagnose: neun Journale/Anker bytegleich und lesbar; echte
Metadatenleser sowie isolierte native verschachtelte Kontrollprobe akzeptieren
die Bestandsmetadaten. Ursache ist die aktuelle VERSION-Gleichheit im privaten
/4-Artefaktleser:115 gespeicherte Anonymisierungsartefakte ausRC169/176 werden
bei identischen unterstützten Policies verweigert. Bei zwei abgelaufenen Läufen
wird Evidence=false zur Recovery-Failure und damit STARTUP_RECOVERY_FAILED.
Version-only-Gegenprobe im read-only Modulgraphen bestätigt diese Kette.
Keine Wiederherstellung, Löschung oder Reparatur am Nutzerprofil ausgeführt.

Enger Fix: historische Producer-Version nur im unabhängig erwartungs- und
manifestbytegebundenen Leser; kanonische nicht zukünftige Versionsmetadaten,
exakte Schema-/Policy-/Zweck-/Quell-/Options-/Dokumentbindungen bleiben nötig.
Aktuelle Konstruktion und Runtime-/Paketintegrität bleiben current-only.
38 tatsächliche gezielte Regressionen PASS; alter kausaler Rotbeleg und eine
separat korrigierte unvollständige eigene Journalfixture bleiben erhalten.
Beide unabhängigen Quellreviews liegen unter
dist/rc177-startup-user-profile-review-20261029. Neue Paket-/Gesamtbelege und
separate lokale Übergabe noch offen. Keine Desktopübernahme, Mainintegration,
Mac-Jobs, Veröffentlichung oder neue Automation. Unfertige vorbereitete
Publikationen über Versionswechsel sind eine getrennte dokumentierte Grenze,
kein belegter weiterer Auslöser dieses terminalen Bestandsprofilfehlers.

Die folgenden QA27-/26-Stände sind die unveränderten Vorgängerbelege.

**29.10., QA27-Vorbereitung nach11:41UTC:** Nachtabschluss bleibt PAUSED,
Arbeit im aktuellen Chat. Alle fünf QA26-Jobs beendet: vier Bereiche PASS,
Headless FAIL/Exit1/stabile1784Inputs, Ende11:35:03.551UTC. Der frühere
Mac95–97-Zeitbudgetabschnitt wurde tatsächlich erfolgreich durchlaufen;
neuer Stopp in Datei149/357, Maclayout63-Fälle mit62PASS/1FAIL. Der alte
statische Probe-String end('g') übersah denselben Aufruf mit Fehlercallback.
Kein App-/nativer Macfehler daraus abgeleitet, roter26-Nachweis bleibt erhalten.

Nur zwei QAquellen korrigiert: Layout-Markerprüfung akzeptiert den gültigen
Callbackanschluss und behält alle Rollen-/Outside-/C-Assertions. Der tatsächliche
Parent-VM-Counter prüft jetzt auch das gesendete g sowie Callbackfehler trotz
Close65. Layout63/0 und Parent10/0 tatsächlich Exit0/stabile1784Inputs;
fünf kausale Oraclezeilen bestätigen Healthy, alten Injektionsblindpunkt,
primären Callbackfehler, verlorenen Callback und falschen Marker. Kein MacEXEC.
Unabhängige aktuelle Gegenlektüre GO6043044a… und enger statischer
Konsumentenscan bb78b8ca… ohne weiteren bestätigten Anschlussfehler liegen vor;
anschließend neuer eingefrorener QA27-Endlauf unter
dist/rc177-method-integration27-20261029. Keine alten FINALs umschreiben.

App395/FP3b658e1f… und Build23ZIP2b227eab… unverändert. Noch kein geeigneter
aktueller Gesamt-PASS oder lokale Übergabe. Aktuelles eigenes Appregister26
bindet12765JS-/4666Rustobjekte, nicht alle Repository-/Legacy-/Optionalquellen.
Keine Mainintegration/Actions/Veröffentlichung; Desktop-/NativeMac-UAT offen.

Die folgenden QA26-/25-Stände bleiben historische Vorläufe.

**29.10., QA26-Abschlussvorbereitung nach10:37UTC:** Nacht-Automation bleibt
PAUSED, Arbeit im aktuellen Chat. QA25/Capture72a8a929… ist beendet:
Docs, NativeQA, Konverter8 und Paketszenarien4 PASS/stabileInputs;
Headless FAIL/stabileInputs wegen gemeinsamem120s-Budget des Mac95–97-Modells.
Keine alte FINAL wird überschrieben oder zum aktuellen Gesamt-PASS erklärt.

Unveränderte beobachtete Modellprobe: alle7 Fälle ohne Assertfehler beendet,
129855ms gesamt, davon95bis103608ms. Danach nur zwei QAquellen korrigiert:
Aufteilung build5/verify2 mit je ursprünglichen120000ms, striktem vollständigem
Partreceipt/Helperhash/NOT_RUN und sieben disjunkten Fällen. Alle7 alten
Callbackkörper und7 ursprünglichen Fixture-/VM-Funktionen bytegleich.
Tatsächlicher ganzer Parent18/0/Exit0,1784Inputs stabil; unabhängig GO06facfaf….
Produkt-, Workflow- und Appzeitlimits bleiben unverändert.

Register-Postprocessingfehler separat behoben: die einzige generierte Policy
hat absichtlich keinen physischen Pin. Neuer typisierter Helperzweig bindet
Memberhash/Capturekind/source:null;394 übrige Pins und Rustloop bleiben strikt.
395 wirkliche Rollen und10negative Fälle grün, unabhängiges V3-GO2e064719….
Eigene misslungene Vorentwürfe bleiben erhalten und ausgeschlossen.

AppFP3b658e1f…/395 und Build23-WindowsZIP2b227eab… unverändert.
Noch kein aktueller vollständiger Endlauf/Übergabe: neue QA26-Capture-/
Gesamtgates samt eigenem Inventar/Register werden vorbereitet. Spätere echte
Belege unter dist/rc177-method-integration26-20261029 entscheiden. Keine
Mainintegration/Actions/Veröffentlichung; Desktop-/NativeMac-UAT weiter offen.

Die folgenden QA25-Stände bleiben historische Vorläufe.

**29.10., Abschlussvorbereitung25 nach09:14UTC:** Nacht-Automation auf
Nutzerwunsch PAUSED; die Arbeit läuft im aktuellen Chat weiter. AppFP3b658e1f…
und WindowsZIP2b227eab… sind weiterhin bytegleich zum geprüften Build23.
Alle388 physischen Appinputs sind gebunden:328 eigene Whole-Quellkörper,
22 Rustquellen/4666 Registerobjekte und38 getrennte Nichtmethodenrollen.
Das ist kein vollständiger Audit aller Legacy-/Cowork-/optionalen QAquellen.

Die zusätzlichen aktuellen Windows6-/Mac3-/Workflowalias5-Wholeleselücken
sind geschlossen. Neue enge QAfehler sind korrigiert: Macrefusal braucht
echtes Close65 statt beliebigem Prozessfehler; Windows-Paketeltern beobachten
Spawn-/Streamfehler vor Pipezugriff und behalten den ersten Fehler dauerhaft.
Ein fremdes/dupliziertes Idleframe darf keinen späteren Paket-PASS ermöglichen.
Macmodelle8/0; Windows16/0 plus16 kausale Before-/Afterzeilen und4 tatsächliche
Shutdown-Successtailfälle grün/stabil. Dies ist keine native Macausführung.

Windows-Launcher hält Body-ErrorRecord vor sekundären Teardownfehlern fest:
vorher9/5 mit gültigen Kontrollen, korrigiert PS7 und PS5.1 jeweils9/0.
Getterthrow im gewählten PSObject-Modell ausdrücklich NOT_COVERED; ursprüngliche
V2-Setup-RED erhalten. Zwei nicht blockierende WA5-Oraclegaps bleiben benannt
(OCR-Kill-/Closezählung im Modell, Lizenzsektionbytehash des deaktivierten
anderen Produkts). Kein bestätigter neuer normaler Appfehler daraus.

Vor Übergabe noch tatsächliche Endprüfung: endgültige Gegenreview-/Register-
bindung und finite Allowlistv2, dann fünf neue eingefrorene QA25-Gates mit
Headless357. Spätere gebundene FINALs unter dist/rc177-method-integration25-20261029
entscheiden über den Endlauf; dieser Absatz ist der dokumentierte Vorlaufstand.
Keine Mainintegration/Actions/Veröffentlichung. GUIwerkzeug vor Init blockiert,
aktuelle native Mac-/Desktop-/Finder-/TCC-/Anwenderabnahme bleibt offen.

Der folgende07:35-Abschnitt bleibt historischer Zwischenstand.

**29.10., nach07:35UTC · Neuer Vorrangstand:** AppFP3b658e1f…/395 und
WindowsZIP2b227eab… bleiben unverändert. Die eigentlichen Standalonequellen
einschließlich Rust22/4666, C/C++, Adapter und Konfig-/Workflowrollen sind
quellengebunden gegengelesen; daraus folgt keine aktuelle native Macabnahme.
Working24 ist vollständig grün; neue QA25-Endbelege sind noch zu erzeugen.

Neue QA-Korrekturen: eigene Daten-/Ergebnisnamespaces statt geerbter Defaults,
echte Childclosebeobachtung und endliche Fehlerteardowns, OS-Primärfehler auch
bei nextTick-Zustellung, unabhängige Getter-/Pixel-/Variantenoracles. Das alte
Concurrencyoracle setzte noch Quellenverbrauch voraus; zwei ausdrücklich
gestartete interne Requests prüfen jetzt getrennte Pakete und unveränderte
Originalbytes. Ein bekannter Node-parent.disconnect-Fehler wird im eigenen
Testaufbau vermieden; kein Close wird erfunden und Exit ersetzt kein Close.
Erwartete Test-only-Rust-DTOverweigerungen sind von echten Parserfehlern getrennt.

Echter korrigierter Sechserlauf Ende07:23:50.374UTC PASS/Exit0/stabile1781Inputs,
einschließlich vollständigem Node/Rust-Publisher. Session18/0, Root202/0,
Direct-Failure-/Sendcut10/0 sowie vorher native Launcher12/0, Purpose15/0,
Pause8/0 und MCP67/0. Unabhängiges aktuelles Siebenquellen-GO liegt vor.
Frühere rote und ungültige eigene Proben bleiben unverändert erhalten.

Das enge permanente B3-Callercounterset ist nun13/0 grün und einmal registriert.
Offen vor Übergabe: Reviewregister-Nachbindung,
abschließende aktive Rollenprüfung und neuer eingefrorener QA25-Gesamtlauf.
Aktuelle Belege unter dist/rc177-qa-final-corrections25-20261029; spätere
QA25-FINALs bleiben eigene Ergebnisse und schreiben alte Receipts nicht um.
Desktopwerkzeug scheitert vor Initialisierung; keine GUIaktionen oder native
Mac-UAT. Keine Mainintegration, Actions oder Veröffentlichung beauftragt.

Der folgende06:11-Abschnitt bleibt historischer Zwischenstand.

**29.10., nach06:11UTC · Vorrangstand:** Working24 ist tatsächlich vollständig
PASS: DOCS, zusätzliche native QA, Konverter, Paketszenarien und Headless349.
Alle fünf FINALs Exit0/inputs_unchanged=true, Headlessende05:52:52.750UTC;
Session18701 geschlossen. Die ursprüngliche Modellrename-EPERM-Ursache bleibt
unbewiesen; alte rote Evidenz bleibt erhalten, aktueller strenger Lauf grün.
AppFP3b658e1f…/395 und WindowsZIP2b227eab… unverändert.

Das zusätzliche ganze QA-Quellenreview brachte eng zu korrigierende Root-,
Prozessabschluss- und Oraclebefunde, keinen bestätigten neuen normalen Appbug.
Main las A4, B4 alle24 und C alle49 Dateien vollständig; B1/B2-Expertreads
fertig, B3 noch offen. Kein globaler Jede-Methode-Abschluss behauptet.
Nach Ende24 übernommene Format5/Nullstdio/UAT-Scopes: sieben echte Tests grün,
stabil. Vier weitere B2-Eltern ebenfalls grün/stabil. Kontrollierte alte
Oracleblindstellen und neue Verweigerung kausal belegt; eine zuerst zu breit
injizierende eigene Gegenprobe separat rot erhalten und eng korrigiert.

Noch: transversale Testrootisolation, Session-/MCP-/Pickerabschluss,
Gegenreviews der neuen QA-Deltas, Reviewregisterkonsolidierung und frischer
QA25-Endlauf vor Windowskandidat. Einzelne neue Elternänderungen sind noch
nicht endgeprüft. Kein neues Appkompilat/Release/Main/Actions. Desktopwerkzeug
weiter vor Initialisierung BLOCKED; keine aktuelle GUI- oder native Macabnahme.

**Abschlussvorbereitung24 · nach04:53UTC:** Kontrollierte Writer-Modell-
Diagnose Long31/0 undShort31/0/stabil, vor beiden tatsächlichen Renames jeweils
Ledger0. Frühere EPERM-Ursache nicht bewiesen; roter Lauf erhalten, kein
spekulativer Produkt-/Testfix. Strenges Modell bleibt im349er-Endlauf.
Genauer QA-only-Stand24 übernimmt unveränderte23-App-/Buildbelege ausdrücklich;
frische Ergebnisse unter dist/rc177-method-integration24-20261029. Breiter
Registerrest separat zu klären; keine Globalvollständigkeit aus Dateizahlen.
Desktop technisch BLOCKED vor Init, aktuelle native Macabnahme nicht erfolgt.

**29.10., nach04:42UTC:** SMALL-Lifecyclekorrektur übernommen, Gegenfälle11/0,
reale Fast-/Intakeeltern und Pfadtrennung0/stabil. Zusatzintegrität77/1:
synthetische alte Writer-Modellrename-Probe EPERM, genaue Ursache offen;
rote Evidenz erhalten, keine Appursache behauptet. Diagnose vor Endlauf.
Headlessplan349, Working24/Kandidat noch nicht erzeugt. AppFP unverändert.

**29.10., nach04:30UTC:** Aktueller QA-Lifecyclestand tatsächlich geprüft:
6Unit-/Quellgruppen,4IPC-/Artefakt-/Isolationgruppen,8native Wiederanläufe,
261Besitzassertions und76Konvertergruppen jeweils0/stabil. Erster eigener
Nativeaufruf ohne notwendige Guardenv blieb rot; korrekter explizit gebundener
Aufruf separat grün, kein Appdelta. Eigene Tests beendet. SMALL-Fixture und
Reviewkonsolidierung noch offen; Working24/Kandidat noch nicht erzeugt.

**29.10., nach04:19UTC:** Vier QA-Lifecyclepatches nach unabhängigem Gegenreview
übernommen;17 tatsächliche Quellen bytegleich zum geprüften Staging-v2.
Dort17Syntaxprüfungen und drei Unit-/CLI-Gruppen0/stabil; aktuelle Tests des
übernommenen Stands folgen. QRF16 echte Negative0/stabil. Alte rote
Receiptprobe erhalten, kein Appfehler oder erfundener Writerjoin daraus.
AppFP3b658e1f…/WindowsZIP2b227eab… unverändert. FastIPC-/Intake-Fixture,
Reviewkonsolidierung, genaue24-Belegbindung und Testkandidat noch offen.

**29.10., nach03:48UTC:** Endlauf23/AppFP3b…/ZIP2b227… weiterhin unverändert.
Zusätzliche QA-Korrekturen tatsächlich geprüft: SCB-Diagnoseconcurrency mit
bestätigtem Close aller acht Writer, unveränderten200+200/50-Zählern und
permanentem Lebensdauergegenfall grün/stabil. Probe hat eigene8s-Frist;
Negativprobe endet real8050ms mit reserviertem78, kein normaler PASS.
Getter-/Proxy-/Sink-Zähler verhindern verschluckte Oraclefehler (echte5/0;
absichtlich nur im Speicher fehlerhafter Zugriff wird jetzt erkannt).
Netzwerk-Quellorakel verlangt beide Bootstrapstellen und verpflichtende
Quellconfig; optionale generierte Config ausdrücklich getrennt. Echte5/0.

Die größere Testprozesskorrektur ist noch NICHT in getrackten Quellen:
drei Vorschlagspatches nur in eigenem ignoriertem Staging angewendet,
17Syntaxprüfungen grün, Helper-/Nullstdio-Modelle0/0; neue echte CLI-Gegenprobe
rot. Sie verlangt einen Kindbeleg nach Elternende, der auf Windows durch
die dokumentierte libuv-Joblebensdauer ausbleiben kann. Eigener Root/alle
Belege erhalten, präziser Rootprozesszensus danach0. Das ist ein offener
Testfixture-Portabilitätspunkt, keine Appdiagnose oder bestätigte Writerquieszenz.
Keine Job-/OS-Schutzänderung oder Detachumgehung. Session55874 beendet1.

FastIPC-/IntakeReservation-/QueueRefusal-Testfehlerpfade werden weiter eng
korrigiert. Weitere vollständige R6-Kohorten und Mainurteile liegen vor,
noch nicht zum aktuellen Gesamtledger zusammengeführt. Working24-Bridge
braucht genaue QA-Pins/Belegbindung, Capture/Endlauf noch nicht gestartet.
Lokaler finaler Testkandidat und Desktop-/Mac-Abnahmen bleiben offen.

**29.10., nach02:52UTC:** Alle sieben Endlauf23-Gates abgeschlossen,
PASS/Exit0/inputs_unchanged=true; Headless343 Ende02:15:45.936UTC.
Native321Rust/3reineChildentrypoints ignoriert, Clippy, Windowsbuild,
acht Konverter, Qualität72jeZweck, Paket8/100MD0Fehler und Docs bestanden.
Zwei bytegleiche ZIPmaterialisierungen113582194Bytes/SHA2b227eaba26232168904c32a598d54bd3e2fec1be89f2a2ab0f916a2a503fa4e;
kein Vergleich unabhängig kompilierter Rustbinärdateien. Produkt395/
FP3b658e1f395a9e666a328e0c7e3e5f01d8b02ee41020355a5568d9e07805dbac.

Nach Ende23 nur QA geändert: unabhängiges sichtbares Markdown-OCR-Orakel
gegen bekannte synthetische Identitäten und fehlende Fakten; echter
non-Windows-Skip; Cleanup versucht alle eigenen Isolationsclients und
behält die Runtime. Kausal OCR1/3→4/0, Cleanup1/6→7/0, anschließend echte
Package17/Path18/Integrity78/Isolation4 PASS/stabil. Vier erhaltene reale
23-OCR-Ergebnisse bestehen das stärkere Orakel unverändert; kein neuer Lauf.
Unabhängiger Actualcounter1ecb4219… akzeptiert diesen engen Umfang.
Ältere FINALs bleiben auf ihren eigenen Inputs; kein aktuelles Vollgrün
für den danach veränderten gesamten Testbaum behauptet.

Working23 bindet478 vollständig gelesene Dateien/24057JS-Prüfobjekte vor
diesen QA-Deltas; Gesamtregister weiterhin offen. Weitere16 Eltern wurden
vollständig gelesen. Bestätigt sind noch Testprozess-Fehlerpfade inklusive
SCB-H1 (frühe Beendigung mit noch aktiven Diagnostic-Writern), kein zusätzlicher
nachgewiesener Appdefekt. Lifecyclevorschlag noch nicht angewendet:
Nullstdio bei fehlgeschlagenem Spawn und endgültige Test-CLI-Beendigung
werden vorher eng gegengeprüft. Desktopwerkzeug technisch BLOCKED vor Init,
keine UI-/Mac-Abnahme, Mainintegration, Actions, Version oder Veröffentlichung.

**29.10., nach01:15UTC:** Endlauf22 vollständig grün/stabil: sieben echte
FINALs, Headless342 abgeschlossen01:06:44.013UTC, Native321Rust/3Childentry-
points ignoriert, acht Konverter, Windowsrelease, Qualität72 je Zweck und
Paket8/100MD0Fehler. Zwei bytegleiche ZIPs SHA10f5ed89…; keine zwei separaten
Rustkompilate. Neun rohe OCR-Kontaktabweichungen bleiben Qualitätswarnungen.
Working21 historisch425 volle Dateieurteile/20189JSobjekte, globalfalse.

Nach Ende22 vier ältere Testoracles präzisiert und OfficeMath-Profilname
berichtigt: sechs gezielte Suiten stabil/0, unabhängiger Actual80d5e7b0….
Zusätzlich begrenzter Office-Testclose mit ursprünglichen/falsy Fehlern,
Runtimebelege immer erhalten, nur eigener erfolgreicher PDF-Derivativescratch
mit Rootidentität entfernt; direktes Gegenoracle inklusive same-path-Tausch.
Vier gezielte Suiten stabil/0 samt echterPDFvisibility/57Office-Nativgruppen,
Actual32050d55… geschlossen. Kein Produktlogikdelta; nur Closekommentar ändert
FP auf3b658e1f395a9e666a328e0c7e3e5f01d8b02ee41020355a5568d9e07805dbac/395.
Frische23-Gates/Bindungen erforderlich,22nichtalsneuetikettieren.

R2/R4/R5-Übergänge konsolidiert; weitere materielle R6-Elternreviews laufen.
Keine pauschale Gesamtmethodenfreigabe. Desktop freigegeben, Werkzeug jedoch
weiter vor Init BLOCKED/OSerror3. Keine Appbedienung, Macausführung, Actions,
Mainintegration, neue Version/Release oder finale lokale Übergabe erfolgt.

**Nachtfortsetzung 29.10.2026:** Nutzer beauftragt eigenständigen Abschluss bis
zum Testkandidaten, Desktop jetzt ausdrücklich freigegeben. Heartbeat
`datasecure-standalone-nachtabschluss` aktiv, alle30Minuten im selben Chat.
Computer-Use-Skill und guidance/api/confirmations vollständig gelesen;
node_repl scheitert schon beim Anlegen seiner kernel assets mit OSerror3,
auch nach einmaligem Reset. Kein Desktopzustand beobachtet, keine App bedient;
GUI bleibt technisch BLOCKED, nicht als fehlende Nutzerfreigabe bezeichnen.

QBD und PRMD unabhängig eng geschlossen. PRMD gültig72/3 ->75/0, erste
Buffer-VMvorprobe ungültig erhalten. Zusätzliche volle Elternlektüren:
NativeSmokeIntegrity1777Zeilen und Sidecar948Zeilen sowie beide Qualitäts-
Elternsuiten. NSI-F1/P3: Windows-Finallymodell auf Mac/Linux ausdrücklich
nicht mehr als Pass zählen; Registrierungsgegenprobe und Windows75/0,
unabhängig geschlossen. SCP-F1/P2: vier positive Dokumentstartfälle fordern
nun zusätzlich gejointen Workerexit0; allgemeiner Fehlercleanup-Join0..255
unverändert. Kausales77/1 ->78/0/stabil, Actualgegenreview läuft.
Alle letzten Änderungen nur QA, ProduktFPdae947ff…/395 unverändert.
Aktueller Registermerge, restliche R6-Fixture-/Oracleabdeckung und frischer
Endlauf22 folgen. Keine Main-/Versions-/Release-/Macnativefreigabe daraus.

**Fortsetzung 28.10., nach 19:02 UTC:** Die ausdrücklich autorisierte
Bereinigung ist abgeschlossen: 537 alte App-ZIPs RC98–176 (59,4 GB) entfernt;
der Rust-Incrementalcache ist mit vollständigem Datei-/Hashvergleich auf E:
gesichert. Rund 91 GB auf C: frei, RC177-Pakete, Testarchive, Quellen, Profile,
Diagnosen und Nutzerergebnisse erhalten. Beleg:
`dist/rc177-method-integration21-20261028/LOCAL-CLEANUP-SUMMARY.json`.

Weitere enge QA-Abschlüsse: CVD-F1 unabhängig geschlossen; Q-F1
Vorzeichen-/Sachankergate kausal 28/2+13/1 -> 30/0+14/0, unabhängiger
Actualreview vorhanden. NDE-F1 korrigiert den Testleser für echte Rust-
Diagnoserotationen 2–8, nicht den Produktlogger: kausal 1/5 -> 6/0 plus
71 Integrity, unabhängig geschlossen. QBD-F1/F2 bindet den tatsächlich
verwendeten Reader und erhält Benchmark-Runtimebelege auch bei Fehlern;
gültige Modellbaseline, 1/9 -> 10/0 im vollständigen Quellmodell, Report15/0
und Benchmark30/0 stabil; unabhängiger Actualabschluss läuft.

Neu bestätigt: PRMD-F1/P2 ist eine Inhaltstreue-Testlücke für bekannte
Firmen-/IBAN-/Tabellenfakten, kein gemessener Konverterverlust. Enger
Tests-zuerst-Vorschlag in Arbeit. R6-Rollen/Register und frischer Endlauf22
noch offen. Produkt-Fingerprint dae947ff…/395 unverändert. Keine Desktop-
oder Mac-Ausführung, Actions, neue Version, Mainintegration oder Übergabe.

**Fortsetzung28.10., nach18:19UTC:**Endlauf21 beendet/stabileInputs:
Docs/Native321Rust3ignored/8Konverter/WinreleasePASS; Headless und letzter
Paketkorpus realENOSPC/FAIL beiC:0frei, keine vollständige Endabnahme.
Zuvor2echtefrische113582215ByteZIPs/beideVerifier/FC/IPC+FastoraclePASS,
SHA10f5ed89…; Produkt395/FPdae947ff… bleibt unverändert. Neue QAfixes
ReadinessR1/2 (68/3→71/0+12) undPKG04-Frischziele(16/1→17/0+71)
gezieltgrün/stabil/unabhängiggeschlossen; kein ausgeführter Clean-main-/UIgate.
DocindexCVD-F1 engkorrigiert/3Dateiengrün, Actualcounterreviewnochlaufend.
QualityOracleQ-F1/P2 Vorzeichenblindheit42→-42 wirdengbearbeitet, kein
entsprechender beobachteter Produktkonvertierungsfehler behauptet.
R6/Rollen-/Testoraclematrix/Registerabschluss und neuer vollerEndlauf offen.

Neu ausdrücklich autorisierte lokaleBereinigung:537alteRC98–176-AppZIPs/
59,4GBentfernt; Rustincrementalcache8084Dateien/6,8GB vollhashgeprüft nachE:
verschoben. RC177/Testdaten/Quellen/Diagnosen/Profile/Ergebnisse/Prüfsummen
erhalten. Rund91GB aufC:frei; vorheriger Delete warautomatischblockiert,
nichts ohne folgende Nutzerfreigabeverschoben. Ausführliche neue lokale
Receipts/LOCAL-CLEANUP-SUMMARY unterIntegration21, alteFehlerbelegeerhalten.
Keine Desktoptests/Actions/Automation/Mainintegration/Commit/Push/Release.

**Fortsetzung28.10., nach17:30UTC:**95–97/NGB-F1–F3/CI-F1–F2 tatsächlich
umgesetzt, gezielt grün/stabil und unabhängig gegengelesen. PTO-F1
Pakettesthelper jetzt exakter Heldread/Größe vorRead/kleineBytefehler:
Before61/5, After66/0/stabil17:18:45.140UTC, Gegenreview7c1a3cc3….
Windowsbuild-Quellharness9Gruppen/Buildvertrag16/Artefakt12/Launcher12
grün, kein daraus behaupteter neuer Guard-/Macbuild. Echte frische lokale
Offlinegraphicsinstallation+5WinWorkflowbodySyntaxproben V3PASS; frühere
eigene Setupfehler erhalten, aktuellePS7.6.9-Bytes separat gebunden.

Endlauf21 mit neuem unabhängig geprüftem Driver vorbereitet:342Headless,
Docs, Native,8Konverter; NativePASS vor Winbuild, BuildPASS vor8Paketstufen
inklusive2echterneuerZIPs/beiderVerifier/echtemFC+Hashvergleich/3Smokes.
Eigener alterGuard ausschließlich bereits zulässig explizit geladen,
aktuellerC/ABI/Input-/Binärhash validiert; kein Relabeln alter Proofs.
Freeze/volleEndbelege und Register/R6-Oraclematrix müssen tatsächlich folgen.
Keine Desktoptests/Actions/Automation/Mainintegration/Commit/Push/Release.

**Fortsetzung28.10., nach17:05UTC:**92V2 gezielt grün/stabil und unabhängig
gegengelesen: Workspace515/Dokument307/Review72/Legacy52/Workflow53/
Desktopvertrag39. Echte Epoch-/Ownerbindung, keine automatische Domainreplay.
98 tatsächliches TARcallermaximum/MinMaxvalidierung geschlossen;
Runtime17+Integrity17 grün; zusätzlicher eigener SmokeohnePflichtarchiv bleibt
ehrlich Exit1 vor Temp/Spawn, keinSmokePASS.95–97 Macpaketfix angewandt:
create-only Stage/ZIP/SHA, archivierter Sourcefingerprint, zwei echte
CI-Builds/getrennteZiele/beideVerifier/cmp/portableERE. Gültiger Before rot;
After Paket16/FP15/Integrity17/Runtime17 grün, veralteter Testcloseanchor
separat korrigiert samt6Null-/Signalnegativen; Workflow danach Exit0/stabil.
Kein nativer Mac-/DesktopPASS.

Runtime-/Lizenzen/nativeC/C++-/MacCoreTransport/Producer-/42Config-/13CI-
Rollenreviews ergänzt. Neue offene NGB-F1/2/P3 undF3/P2 (Buildcleanup/
cmdPfad/FreshGuardstage) sowie CI-F1/2/P2 (graphicsInstallation/Windows-
Reproziel) werden eng korrigiert. LinuxPS-F1/P3 separat außerhalb Win/Mac.
Register/R6-Oraclematrix und neue Gesamtläufe/aktuelles Paket offen;
Integration21 noch nicht gestartet. Replayworker im tatsächlichen historischen
ZIP20 entfernt, keine rückwirkende Bindung diesesZIP an neue Quellen.
Keine Desktoptests/Actions/Automationen/Mainintegration/Commit/Push/Release.

**Fortsetzung28.10., nach16:04UTC:**93/94/Legacy89 Actualcounter geschlossen,
Autorrollennachtrag separat/Original erhalten.92 neuer Entwurf noch offen.
Zusätzliche komplette Mainlektüre CSS/Textposition/Macpaketierung/Relocation/
596Zeilenworkflow.95/96 unabhängig bestätigte Macbuild-/Verifierlücken:
alteStage/ZIP/SHA werden ersetzt, archivierter Desktop-Sourcefingerprint nicht
mit Manifest verglichen. CI-Doppelbuild muss beim Fix create-only getrennte
Ziele mit unverändertem Archivroot/Bytevergleich verwenden.97 ERE-Gruppe im
zusätzlichen Shellpfadgate korrigieren; finaleJS-Paketprüfung schützt weiterhin.
Korrekturen95–97 noch unangewendet, keine aktuelleMac-/Desktopabnahme behauptet.
Neue Gesamtprüfung erst nach diesen geschlossenen Quellenänderungen.

**Fortsetzung28.10., nach15:51UTC:**20alle fünf Nichtheadlessgates PASS/stabil,
Headless durch Main wegen bestätigter neuer Quellbefunde gezielt beendet:
FINAL FAIL/Exit1/stabil15:47:27.496UTC, kein Assertionfehler/kein Gesamtgrün.
ZIP20 SHA56bc35172a2964175573183d7a734ea25a3c928b76d8150533fd2a66e7b7dfad
enthält tatsächlich keinen Replayworker/altenReview/MCPexport; predatiert neue
Fixes und bleibt historisch.81–88 unabhängig geschlossen,82/83-Rollenangabe
separat korrigiert.89/90/91/93/94 tatsächlich eingebaut: Before vier Dateien
rot, After sieben Exit0/stabil15:51:11.101UTC; ehrliche Teilinventur/Undo-
Sichtbarkeit/Legacyrequestowner/Fünferfenster.89–91 unabhängig geschlossen,
93/94/Legacy89-Gegenreview offen.92P2 direkter Epochwechsel noch offen;
erster unangewendeter Entwurf wird wegen konkreter Designlücken ersetzt.
Native Schutzgrenzen unverändert, kein unberechtigter Commit nachgewiesen.
Working19Core/Worker-JS11059erfassteObjekte voll gelesen; Vollregister einschließlich
Frontend/Tests/Build/R0–R9 und neuer Gesamtfreeze weiter offen. Alle20Jobs und
gezielten89–94Jobs beendet. Keine Desktoptests/Actions/Automation/Mainintegration/
Commit/Push/neueVersion/Release.

**Fortsetzung 28.10., nach 15:00 UTC:**19 vollständig beendet: Docs/Native321+
3ignoriert/Windowsbuild/8Konverter/Paket5+100MD PASS/stabil; Headless ROT/stabil
14:40:57.105UTC an unvollständig verankerter Testregex für Pseudonym-Endziffern.
88 nur Testvertrag eng korrigiert;41Registry/28Statefälle grün. Replayworker,
alter Review-/MCPexport fehlen tatsächlich imZIP19/2a219ecc…; dieses enthält
noch nicht die nachfolgenden Produktfixes, kein finaler Kandidat.

81Audit-Tempcleanup Before15PASS6FAIL, After21PASS;86/87Evidence-Tempcleanup/
Close Before9PASS11FAIL, After fünf Dateien Exit0/stabil. Keine ungebundene
Fehltemp-Löschung, Closeversuch vor syscall konsumiert, FD0/falsy/alte Belege
erhalten.84/85OPC-Arbeitsbudget/Namespacekopien und chartEx-Achsen-Set:
Before zwei echte Gegenfälle rot, After sechs Dateien grün/stabil.82/83SmartArt:
gültige Geschwister/Diagrammanker erhalten, gemeinsame Arbeitsgrenzen vor
Decode/Append/Escaping, auf tatsächliche Paket-/Ownerbytes gebundener Cache;
Before zwei Suiten kausal rot, After-v2 zehn Dateien grün/stabil (49Diagram,
65Hierarchy). Erster After enthielt einen durch Main falsch benannten, nicht
existierenden Zusatztest; dessen MODULE_NOT_FOUND bleibt eigener Prüffehler,
kein Produktfehler. Keine Quellenlockerung dafür. Unabhängige tatsächliche
Abschlussreviews81–88 laufen;79 inzwischen abgeschlossen. Weitere Vollmethoden-
berichte vorhanden, aktuelle Registerbindung/Gesamtintegration noch offen.
Keine Desktoptests/Actions/Automation/Mainintegration/Commit/Push/Release.

**Fortsetzung 28.10., nach 13:43 UTC:**77Anzeige-only-Fix tatsächlich eingebaut,
fünf Dateien After Exit0/stabil13:43:25.104UTC, unabhängig01a28e24… geschlossen;
Originalquellen/IDs/Autorisierung unverändert.78Kommentarleaf unabhängig
2625077e… geschlossen, sechs Dateien Afterv4 stabil.80 tatsächlicher enger
Gegenreview gelesen/geschlossen.79Observeradapter Tests-zuerst rot, danach
vier Dateien Exit0/stabil; wirkliche SnapshotAttempt-/Store→Window-Verbindung
beobachtet, Produktreader unverändert. Zwei unabhängige79Abschlüsse noch offen;
Kapazitätsfehler keinPASS. Neuer enger ignorierter CJSrunner nach Vorabrefusal
des alten Runners, keine Prüfung umetikettiert. ZIP18/Replayausschluss historisch,
nicht aktuelle77/78/80Bytes. Vollregister/R0–R9/Endintegration/Build/Paket offen.
Keine Desktoptests/Actions/Automation/Main/Commit/Push/neueVersion/Release.

**Fortsetzung 28.10., nach 13:39 UTC:**18Docs/Native321+3ignoriert/Build/
8Konverter/Paket5+100MD PASS/stabil; tatsächlichesZIP18 SHA62aad7c2… ohne
Replayworker/alten Review-/MCPexport bestätigt, noch kein finaler Kandidat.
Headless18 ROT22Historycases0Attempts;79nur Harness auf tatsächliche Snapshot-
API korrigiert, danach21PASS/1Windows-NOT_RUN/0FAIL plusBoundIO/History grün,
Gegenreview läuft.80PNGOfficeomission eng typ-/rollen-/codegebunden repariert,
native3Format-Before rot,57/30/25/64AfterPASS/stabil13:29:36.035UTC/unabhängig
geschlossen.78ThreadedComment-Leaf ergänzt, alte Limits/Guards erhalten;
neue3Roleoracles nach genauer6CaseAPI-Diagnose eng korrigiert, alteRots bewahrt,
Afterv4 sechsDateienPASS/stabil/217Counterfälle; Gegenreview läuft.77Anzeige-
label in Fundstellen/OCR noch Tests-zuerst/offen, Originalnamen bleiben.
Working17voll237Dateien/8802JSobjekte,Standalone8292/11014; weitere echte
Volllektüren separat, Restregister/R0–R9/Endintegration offen. Kein Desktop/
Actions/Automation/Main/Commit/Push/neueMacarchive/Release.

**Fortsetzung 28.10., nach 13:04 UTC:**17Docs/Native321Rust3ignoriert/
Windowsbuild/8Konverterdateien PASS mit stabilen Eingängen. Headless17 ROT
12:56:12.300 durch veralteten ganzen Kommentarmodul-Teststub, kein fehlender
Produktcreator.75nur Testeinbindung korrigiert, alte7Fehlerassertions unverändert;
22Officecontext/29Kommentare PASS/stabil13:02:32.775UTC, unabhängiger Abschluss
läuft. Paket17 nicht gestartet. Working16:227vollgelesene Dateien/8618JSobjekte,
Standalone8108/11014;22Rust/4666 separat. Restregister/R0–R9 offen.
TP-F1/P3 Piecearray-Skalierung: gültige synthetische76Probe2Schritte/8000Fälle
252–264ms/exakte Daten, kein Engine-/Maximal-/Appbenchmark; keine Codeänderung.
Frische18Gesamtgates/Working17/Paket und Restreview folgen, alte Belege erhalten.
Kein Desktop/Actions/Automation/Main/Commit/Push/Macarchive/Release.

**Fortsetzung 28.10., nach 12:47 UTC:**72/73/74 unabhängig tatsächlich
geschlossen (31f43f45…/07a9eaae…/b6dc8e98…).74 eigene Producer-FDidentität vor
Remove-Capability mit Namedbinding verglichen; Primärfehler und einmaliges Close
geschützt, keine zusätzlichen Löschrechte. Identischer Testsatz vorher55/41,
danach96/8/35/121 PASS/stabil12:47:03.691UTC. Zwei kontrollierte echte FS-
Ersatzdeletionen vorher rot, danach Createverweigerung mit Objekterhalt; kein
nativer Fremdprozessrace-/Macnachweis. Integration17/Working16/neues Paket/
100MD und verbleibender Vollreview folgen. Kein Desktop/Actions/Automation/
Mainintegration/Commit/Push/Release; alte Pakete und Belege bleiben erhalten.

**Fortsetzung 28.10., nach 12:44 UTC:**72MCPexport getrennt, sechs aktuelle
DateienPASS/stabil12:38:21.806UTC; unabhängiger Abschluss läuft. Neues zunächst
falsches MCP-Test-DTOnach vorhandener Statusanreicherung eng korrigiert, keine
Produktlockerung.73Legacy-Bufferlebensdauer korrigiert:20/39/40/30 GruppenPASS/
stabil12:43:44.872UTC, unabhängiger Abschluss läuft.74P2frische Postclose-
Intentbindung ohne Producerobjektvergleich neu bestätigt, Fix/Testentwurf
vorbereitet. Rootreservierungen ohne weiteren bestätigten Defekt voll gelesen.
Gezielte Jobs beendet,17Endintegration/Working16/Build/Paket und Restreview
offen. Kein Desktop/Macarchive/Actions/Main/Commit/Push/Release/Automation.

**Fortsetzung 28.10., nach 12:28 UTC:** 69 und70/71 unabhängig tatsächlich
geschlossen;70/71 sechs gezielte Dateien PASS/stabil bis12:19:43.158UTC.
Vier ungebundene Tempnamens-Unlinks entfernt, /1 nur deny-only-Quellenausschluss;
Settings-/Nativebinding-/Receiptprüfungen unverändert.72P3 ungenutzter
MCP-Diagnoseexport im neutralen Logger wird noch ausgelagert; native Desktop-
diagnose bleibt Rust. Vollständiger Guard-C-/Header-/Adapterreview ohne neuen
bestätigten Defekt, kein neuer nativer Macbeleg. Weitere Volllektüren separat.
Working16/Integration17/Build/Paket/100Dateien und Restreview noch offen.
Keine Desktoptests, neue Actions, Main/Commit/Push/Release oder Automation.

**Fortsetzung 28.10., nach 12:10 UTC:** 65 gezielt/unabhängig geschlossen,
vier Dateien PASS/stabil 12:02:49.672 UTC einschließlich 29 Kommentargruppen.
69 enger Regexliteralfix: echte Discovery/prepare-Probe und vorher roter neuer
Gegenfall; danach 51/9/164 Gruppen PASS/stabil 12:09:21.546 UTC, unabhängiger
Abschluss offen. Neue Volllektüre result-folder-config fand70P2 ungebundene
Tempnamensbereinigung und71P3 fehlenden /1 deny-only-Quelleausschluss; enge
Korrekturen/Gegenfälle in Vorbereitung. Keine native Löschung behauptet.
Aktuelle Produktänderungen sind nicht im alten ZIP16 enthalten. Neue Register/
Integration17/Build/Paket und restliche Vollreviews offen. Kein Desktop/Release.

**Fortsetzung 28.10., nach 11:51 UTC:** 67/68 unabhängig tatsächlich geschlossen;
68 voller Driver auf identischem ZIP grün/stabil bis Neustart/Export/ACK/History.
66 UTC-/konservative Mac-Altjournal-Regel umgesetzt, sechs Dateien 269/0 und
separater echter Windows-Guard-/Leasefinish grün, unabhängig gegengelesen.
Kein nativer Mac-/Desktop-PASS. 65 Kostenbudget umgesetzt; erste sieben Gruppen
grün, Embedded-Test verlangt derzeit absichtlich nicht zugelassenes PPTX-in-PPTX
und ist rot. Original OPC-Ursache gezielt erhalten, Test wird korrigiert ohne
Format-/Schutzfreigabe. Neue Register/Endintegration/Build/Paket und Restreview
bleiben offen; alte rote Integration16 unverändert. Keine Desktoptests/Release.

**Fortsetzung 28.10., nach 11:35 UTC:** Integration16 unverändert beendet:
Docs/Native (321 Rust/3 ignoriert)/Konverter/Releasebuild PASS, Headless und
Paketgate FAIL. Neues ZIP SHA2c373e45… tatsächlich ohne Replay-/Altproduktreview
und geprüfte Cowork-/MCP-Begleitpfade; Struktur und kompletter Sidecar-Smoke PASS.
Kein Desktop-/Mac-PASS. Headlessfehler67 war eine kausal belegte alte
Test-Tempnamensprämisse; eng korrigiert, zwei Racefälle und 34 Snapshotgegenfälle
PASS/stabil 11:35:02.324 UTC, Gegenreview offen. Paket-CSV-Oracle68 wird geprüft.
Neu offen65 Kommentar-Projektionskosten und66 Mac-Birth-Zeitzonencompat.
Working15:196 vollständig gelesene Dateien, im tatsächlichen Runtimegraph
7088/11024 JS-Objekte beurteilt; keine Gesamtabschlussquote. Restreview und neue
Endgates bleiben offen. Keine Desktoptests/Veröffentlichung/Main/Commit/Push.

**Fortsetzung 28.10., nach 11:08 UTC:** 63/64 gezielt und unabhängig geschlossen,
drei Testdateien Exit0/stabil bis 11:01:55.189 UTC. 62 in zwei lokalen Schreib-
und Schließblöcken korrigiert; alte API-Gegenfälle vorher rot, danach vier
Dateien Exit0/stabil bis 11:08:31.969 UTC. Unabhängiger 62-Abschluss noch offen.
Keine Schutzfreigaben, Retry- oder Cleanuprechte hinzugefügt. Weitere ganze
Quellen für Diagnose, Markdown-Literale und relative Namen gelesen. Neue
Gesamtintegration16/Releasebuild/echtes ZIP und verbleibender Methodenreview
stehen noch aus. Keine Desktoptests oder Veröffentlichung.

**Fortsetzung28.10.nach10:48UTC:**58/59und60 unabhängig final geschlossen;
61 kleiner Produktadapter entfernt ungenutzten Altproduktreview aus Standalone-
Quell-/Paketgraph, sechs gezielte Dateien PASS/stabil10:48:07.689UTC und
unabhängiger Gegenreview16ebca3d…. Kein neuer ZIP-/Mac-/GUI-Nachweis daraus.
Offen62Store-Closepriorität,63/64Pickerkurzread/Closepriorität, Restmethoden/
Register/R0–R9/Gesamtintegration/Build/Paket. Vorschläge werden vor nächstem
Freeze eng geprüft. Kein Desktop/Main/Commit/Push/Actions/Release/Automation.

**Fortsetzung28.10.nach10:30UTC:**52/53–56independentreviews+Zieltests grün.
58/59Before22/6; echteWindowsEPERM-Erklärungder3Afterfehlerbelegt, keine
erfolgreichePublicationerfunden. Eng getrennteHeldrefusal/Postclosekontrolle+
neuePreopenpositives:Migration31/Bound32PASSstabil10:28:44.697UTC.60Firsterror/
beideFDsCloseonce korrigiert, Before9/3danach6DateienPASSstabil10:30:50.813UTC.
58/59-/60Abschlussgegenreviews offen;61P3Workerrollentrennung inVorbereitung.
Restreview/Register/R0–R9/Gesamtintegration/Build/Paketoffen, keinDesktop/Release.

**Fortsetzung28.10.nach10:03UTC:**52Planbudget symmetrisch4MiB+vorherige
Progressreserve/SafeWriter/enge Tempgrammatik umgesetzt. Echter gültiger großer
Unicodeplan vorher nur am Historyread rot, danach History/Capture/Visibility
grün/Bytes unverändert/kein Publicroot. Alte unvollständige direkte Testfixtures
eng ergänzt, keine Produktgateänderung; alle betroffenen gezielten Dateien
abschließend grün/stabil, letzterReceipt10:03:20.542UTC/Logfd4f84b9….52Expert-
Deltaabschluss,53–56/58–59/Restreview/Gesamtintegration/Build/Paket offen.
Kein Desktop/Main/Push/Actions/Release/Automation.

**Fortsetzung28.10., nach09:42UTC:**47–50 unabhängig tatsächlich abgeschlossen.
51 Cachegesamttiefe eng repariert, Unit-/OPC-Before rot, fünfdateienAfter
55/39/36/50/15Gruppen PASS/stabil09:42:28.112UTC.57 Testoracle kausal korrigiert
nach tatsächlicher Widerlegung des ersten Ersatzvorschlags; keine Produkt- oder
Keepgateänderung. Unabhängiger51/57-Abschluss liegt vor.52–56/58–59, übrige
Methoden/R0–R9, frische Gesamtintegration/Windowsbuild/Paket noch offen.
Keine Desktop-/Main-/Push-/Actions-/Versions-/Release-/Automationsaktion.
[Exakte Bindungen](../acceptance/RC177_FULL_CODE_AND_DOMAIN_REVIEW_20261026.md).

**Fortsetzung28.10., nach09:28UTC:** Integration15 drei Gates PASS/stabil,
Headless FAIL/stabil09:18:25.070UTC im Residualpersonentabellenoracle57; dessen
Literal-/Kanonisierungsannahmen werden kausal revalidiert. Danach47–50 eng
implementiert: gemeinsame Diagnosebudgets, Profil vor Diagnose-CLI, Smoke-
Fehlerbelege behalten, MacOS-Parent exakt.19Bundle/4Smoke/Clippy und danach
39Desktopcontract/60Integrity PASS/stabil09:28:07.583UTC. Kein Desktop/Appstart.
Neue vollständige Rustlektüren22Dateien, übrige Methodenschnitte erweitert,
keine pauschale R0–R9-Abnahme.51–56/58–59, Oracle57, Restreview/frische
Register/Gesamtintegration/Windowsbuild/neues Paket offen. Keine Main-/Push-/
Actions-/Versions-/Release-/Automation. Replay46 Source-/Paketvertrag fertig,
frisches Archiv noch nicht erzeugt.
[Details](../acceptance/RC177_FULL_CODE_AND_DOMAIN_REVIEW_20261026.md).

**Fortsetzung28.10., nach08:26UTC:**46 ungenutzten nur-MCP-Replayworker aus
gemeinsamer Standaloneprojektion entfernt; Scheduler/Worker gegen spätere
Abhängigkeit und vollständig neu inventarisierte Zusatzpayloads gesperrt.
Neutraler synchroner Exportcore/MCPquellen erhalten. Sechs gezielte Dateien
PASS/stabil, zusätzliche echte require-Reintroduktionsfälle PASS/stabil.
44 native Parent-Syncbestätigung und45 späte Batch-/Intakenachrichten eng
korrigiert/gezielt grün/unabhängig am tatsächlichen Code gegengelesen.
Weitere vollständige Rust- und JSmethodenreviews dokumentiert. Restreview/
aktuelle Register/neue Gesamtintegration/Topiccommits/Windowsbuild/Paket offen.
Nutzer erneut ausdrücklich keine Desktoptests; keine Desktop-/Main-/Push-/
Actions-/Versions-/Release-/Automationsaktion.
[Details](../acceptance/RC177_FULL_CODE_AND_DOMAIN_REVIEW_20261026.md).

**Fortsetzung28.10., nach06:45UTC:** Integration14 beendet: drei Gates PASS,
Headless ROT/stabil06:32:38.252 im alten positiven Wordtest ohne OPCnamespace.
Reale Vierfachgegenprobe bestätigt gültigen Default-/Präfixnamespace und
Verweigerung fehlender/fremder Namenräume. Nur Fixture korrigiert, Assertions
erhalten/negative Gruppe ergänzt.40 Unicode-Rohpositionen und41 vollständige
Headeraufbereitung eng korrigiert; neun tatsächliche Testdateien PASS/stabil
06:37:43.924UTC.43 Metadaten-Tempbesitz/einmaliger Close/Primärfehler korrigiert,
sieben Dateien PASS/stabil. Keine native IOfehler- oder Desktopbehauptung.
Weitere Vollmethodenreviews liegen vor;44 native Parent-Syncbestätigung noch
offen. Restreview/R0–R9/frische Register/Gesamtintegration/Commits/Build/Paket
offen, keine Desktop-/Main-/Push-/Actions-/Versions-/Release-/Automationsaktion.
[Exakte Bindungen](../acceptance/RC177_FULL_CODE_AND_DOMAIN_REVIEW_20261026.md).

**Fortsetzung28.10., nach05:56UTC:** Integration13 drei Gates PASS/stabil,
Headless ROT im zweiten isolierten VMtest mit fehlenden neuen Helperimporten.
Nach vollständigem Jobende nur echte Imports nachgeführt/Assertions erhalten.
UI38 veraltete Reloadfehlermeldung und39 tatsächlich unterbrochene Draftrecovery
eng korrigiert: keine alte Status-/Draftfortsetzung über neue Connection oder
bewusstes Verwerfen hinweg. Tatsächliche Beforefälle rot; After vier Dateien
307Renderer/489Workspace/367Prose/148Feldgruppen PASS/stabil05:56:32.889UTC.
Restreview/R0–R9/frische Register/Integration14/Commits/Windowsbuild/Paket offen.
Keine Desktop-/Main-/Push-/Actions-/Versions-/Release-/Automationsaktion.
[Exakte Grenzen](../acceptance/RC177_FULL_CODE_AND_DOMAIN_REVIEW_20261026.md).

**Fortsetzung28.10., nach05:40UTC:** Integration12 drei Gates PASS/stabil,
Headless ROT:34-Regression in tatsächlich einspaltigen sensiblen Datenzeilen.
Nach vollständigem Jobende eng korrigiert, bekannte Tabellenbody-/Ambiguitäts-
kontexte reichen nun echte sole cells an unveränderte Owner-/Breitengates.
Keine globale Prose-/Headerzulassung. Reiner VMtest nur echte Helperimporte
nachgeführt, Assertions erhalten. Sechsdateienlauf148Feld-/7Geometriegruppen
plus Line/Credential/PII/Trace PASS/stabil05:40:42.054UTC. Altes ROT erhalten.
Neue Integration13/aktuelle Register/Restmethoden/R0–R9/Commits/Windowsbuild/
Paket offen; keine Desktop-/Main-/Push-/Versions-/Actions-/Release-/Automation.
[Bindungen](../acceptance/RC177_FULL_CODE_AND_DOMAIN_REVIEW_20261026.md).

**Fortsetzung28.10., nach05:32UTC:**34 zusammenhängende Tabellengeometrie/
ASCIIescapes tatsächlich korrigiert, acht aktuelle Dateien exakt zu V3-Kandidat,
neue Policy-/Testbindung. Sechs gezielte Dateien PASS/stabil05:32:00.141UTC.
37 ursprüngliche Fehleridentität plus separate native Cleanupunsicherheit
korrigiert, unabhängig an echtem Code/Testbelegen revalidiert; vier Dateien
PASS/stabil. OS-/NAPI-Doppelfehler nur explizites Modell, kein Mac-/GUI-PASS.
35/36 zielgerichtet grün; Integration11 bleibt historisch ROT. Frische
Integration12/aktuelle Register/übrige Methoden/R0–R9/Commits/Windowsbuild/Paket
offen. Keine Desktop-/Main-/Push-/Versions-/Actions-/Release-/Automationsaktion.
[Details](../acceptance/RC177_FULL_CODE_AND_DOMAIN_REVIEW_20261026.md).

**Fortsetzung28.10., nach05:24UTC:**35 tatsächliche Raw-Telefon-URIkorrektur
und36 identifiergebundene Word-Telefonklammererkennung implementiert und
unabhängig revalidiert. Gezielte Dreidateien35-/Fünfdateien36-Läufe PASS mit
unveränderten Inputs;36 endet05:24:18.458UTC/LogSHA7f4a33d9…. Originale,
Sourcepositions-, Character-, Transform- und Restprüfungen bleiben bestehen.
33-Commitcleanup zusätzlich unabhängig an tatsächlichen Code/Belegen geprüft.
34 Tabellenlexer und37 sekundäre Cleanupunsicherheit offen; Integration11
bleibt historisch ROT. Restreview/R0–R9, frische Gesamtintegration/Register,
Commits und aktueller Windowsbuild/Paket offen. Keine Desktop-/Main-/Push-/
Versions-/Actions-/Release-/Automationsaktion.
[Details](../acceptance/RC177_FULL_CODE_AND_DOMAIN_REVIEW_20261026.md).

**Fortsetzung28.10., nach04:50UTC:** Integration11 drei Gates PASS/stabil,
Headless ROT im echten Runentity-Commit-Gegenfall.33 nach Jobende eng behoben;
Dreidateienlauf27Store/12Runentity/79Documentreview PASS/stabil04:44:55.812UTC.
32 verschachtelte Credentialgeometrie tatsächlich korrigiert, unabhängig
gegengeprüft, Fünfdateienlauf/Policy-Goldens/Contentoperation/Buildfingerprint
PASS/stabil04:50:27.935UTC. Kein neues vollständiges Gesamt-/Paket-PASS.

34 fehlerhafte GFM-Endpipe-/Backslashprojektion an echten APIs bestätigt,
zusammenhängender Lexerfix offen.35 ContactURI-Quellverdacht in echter
Consumergegenprüfung, C1/PDFannotation unbestätigt. Weitere vollständige
Methodenreviews vorhanden; Working10/Rustinventar bleiben genau gebunden,
keine R0–R9-Gesamtabnahme. Restreview/aktuelle Register/Integration12/Commits/
Windowsbuild/Paket offen. Keine Version/Main/Push/Actions/Release/Automation/UI.
[Exakte Belege und Grenzen](../acceptance/RC177_FULL_CODE_AND_DOMAIN_REVIEW_20261026.md).

**Fortsetzung28.10., nach04:27UTC:** Integration10 Docs/Native316Rust+3ignoriert/
Clippy/acht Konverterdateien PASS/stabil; Headless ROT im alten Mac-Spawnmodell,
kein Gesamterfolg. Reiner Testfix31 nach Ende aller Jobs, zwei gezielte Dateien
PASS/stabil. Produktfingerprint weiteracc14c1e…/388, kein neues Produktdelta.
Offiziellen Node22.23.2-Vertrag gegengeprüft, keine Produktdeadline gelockert.
Zusatz-Agentenreview31 automatisch abgewiesen/nicht als PASS gezählt. Neue
vollständige Integration11 und Working10-Bindung folgen; Restreview/R0–R9 und
Windows-Build/Paket offen. Keine Version/Main/Push/Actions/Automation/Release/UI.
[Genaue Grenzen](../acceptance/RC177_FULL_CODE_AND_DOMAIN_REVIEW_20261026.md).

**Fortsetzung28.10., nach04:18UTC:** Befunde23–30 tatsächlich korrigiert;
gezielte Läufe23/24/25/28 (sechs Dateien),26/27/29 (sieben Dateien) und30
(sechs Dateien) jeweils PASS/Exit0/inputs_unchanged=true. Timergegenprobe23
zusätzlich grün und unabhängig gegengelesen. Neue reale ZIP-/OPC- und eigene
FSfälle prüfen MC-/Namespace-/Ownerautorität und Parentbindung vor erstem
privaten Byte. Vollständiger Officechart-Quellreview ohne neuen Blocker.
Zusätzlicher Agentenkandidatenreview30 automatisch abgewiesen, ausdrücklich
kein AgentenPASS; unabhängiger ursprünglicher Vollreview/Design und Main-
Deltaprüfung/tatsächliche Tests separat vorhanden.

Integration9/Working9 bleiben historische Bytebindungen. Frische Working10-
Inventur und Gesamtintegration sowie Restreview/R0–R9/Topiccommits/aktueller
Windowsbuild/Paket offen. Keine neue Version, Main, Push, Actions, Automation,
Release oder Desktopbedienung. Native Mac-/Desktopnachweise separat.
[Detaillierte Bindungen](../acceptance/RC177_FULL_CODE_AND_DOMAIN_REVIEW_20261026.md).

**Fortsetzung28.10., nach03:34UTC:** Integration9 vollständig PASS/stabil,
333Headlessdateien, Docs,316Rust+3ignoriert/Clippy, vier echte Windows-Waitfälle,
acht Konverterdateien/75Workerfälle. Headlessende03:34:04.760UTC; alle Jobs
beendet. Diese Belege binden ausschließlich den damaligen Fingerprint0b0c96d8….

Erweitertes echtes Einzelreview77Voll-/3Teilmodule,3853ASTobjekte; kein R0–R9-
Abschluss. Neue Befunde23–28 bestätigt: Legacyparser-Startaufnahme, finales
CSVrecord, private Mappingintent-Parentbindung, stale quarantänisierter
PPTowner, Word-Relationshipnamespace und unnötige Reviewbodyretention.
23v2/24/25/28 erst nach Jobende tatsächlich übernommen/zu unabhängig
gegengelesenen Kandidaten bytegleich. Neue gezielte Gegenfälle in Arbeit,
**noch kein Test-/Paket-PASS der neuen Bytes**. OOXML26/27 noch Kandidat;
geerbte MC-Headerbranchauswahl zusätzlich in Gegenprüfung. Unbestätigter
später PDFannotation-Diagnoseverdacht separat, keine erfundene Ursache.

Frisches Endmanifest/Restreview/Topiccommits/Windowsbuild und Paket offen.
Keine Mainintegration, Push, Actions, Version, Release, Automation oder
Desktopübernahme; native Mac-/Desktopnachweise getrennt.
[Genauer Fortschritt](../acceptance/RC177_FULL_CODE_AND_DOMAIN_REVIEW_20261026.md).

**Fortsetzung 28.10.2026, nach 02:45 UTC:** Integration8 vollständig PASS/stabil
(331Headlessdateien, Docs, Native/Clippy/316Rust+3ignoriert, vier Windows-Waitfälle,
acht Konverterdateien/75Workerfälle). Danach bestätigte Befunde18–22 tatsächlich
behoben und Produktionsdeltas unabhängig gegengelesen: unsichere Legacy-Paketlinks
bleiben pending statt Intentverlust; gebundenes Workparent-/Leafcleanup lässt
umgeleitete Dateien unberührt und fertige Ergebnisse weiterhin bereit; fehlende
Node-Childstreams erhalten echte Startfehler; eigene Inputkopie erst nach tatsächlichem
Pipeabschluss nullen. Childclose allein genügt ausdrücklich nicht. Ein enger
Reihenfolgetestoracle korrigiert, keine fachlichen Schutzprüfungen gelockert.

Fingerprint `0b0c96d8ce8daad77b7352098e60f2e3f6c8faf728a564c2f71c3a8ad2869980`
/388 Inputs, weiter uncommittet auf7a59a091. Letzter gezielter Elfdateienlauf
PASS/Exit0/stabil02:45:47.480UTC; erste rote RAM-Importanbindung und verworfener
Childclose-Wipe-Kandidat bewahrt. 33 KonverterSource-Modellfälle sind kein nativer
Mac-PASS; tatsächliche eigene Windowsjunction-/Store-/Journal-/Finalizerproben
getrennt belegt. Nächster Gesamtschnitt Integration9 mit333Headlessdateien.
R0–R9, frische Register-/Commit-/Windows-Build-/Paketbindung offen, native Mac-/
Desktopgates separat. Keine Version/Main/Push/Actions/Automation/Veröffentlichung/UI.
[Reviewfortschritt](../acceptance/RC177_FULL_CODE_AND_DOMAIN_REVIEW_20261026.md).

**Fortsetzung 28.10.2026, nach 01:48 UTC:** Integration7 vollständig PASS:
331 Headlessdateien, Docs, Native/Clippy/313 Rust (3 ignoriert), vier echte
Windows-CLI-Waitfälle und acht Konverterdateien/75 Workerfälle, Inputs unverändert.
Danach tatsächliche Reviewbefunde11–17 eng korrigiert und unabhängig gegengelesen:
private Bufferlebensdauer, konservative Retentionsinventur bei reserviertem
Nichtdateitoken, echte Rust-Optionsform/Auswahlpresence sowie ursprüngliche
Ownershipfehler über Deferredmapping, Contentauthority und Registry-finally.
Normale/falsy Fehlerpriorität und alle fachlichen Bindungsprüfungen bleiben.
Die echte neue rote Registryprobe war kausal richtig; ihr finally-Anschlussfehler
ist separat vorher/nachher belegt und bleibt als ursprüngliches Rot erhalten.

Aktueller uncommitteter Fingerprint
`c4d0ddb7ecca2fa0233b1a48be953486d70fc17e8dcf97e66c1be4baeee9c7ee` / 388 Inputs,
Base `7a59a091`. Zweiter gezielter Elfdateienlauf PASS/Exit0/stabil am
28.10.01:48:02.552 UTC, zehn tatsächliche Rustdecoderfälle PASS. Integration8
bindet als Nächstes diesen neuen Stand; Integration7 gilt nicht rückwirkend.
R0–R9, aktuelle Registerbindung, Topiccommits und neuer Windows-Build/Paket offen;
native Mac-/Desktopgates getrennt. Keine neue Version, Main, Push, Actions,
Veröffentlichung, Automation oder Desktopsteuerung.
[Reviewfortschritt](../acceptance/RC177_FULL_CODE_AND_DOMAIN_REVIEW_20261026.md).

**Fortsetzung 28.10.2026, nach 00:44 UTC:** Aktueller uncommitteter Fingerprint
`ac623ea6dcd30429b22276464d460481cc6b5c1ee74ad46ae8080037722afec7` / 388 Inputs,
Base `7a59a091`. Zwei tatsächliche Reviewbefunde09/10 korrigiert und unabhängig
gegengelesen: private Ownershipursache über Markdowncommit/Mappingcatches erhalten,
selektive Cleanuppriorität; ältere menschliche Zuordnungshilfe rendert/zählt in
einem Durchlauf und bewahrt den Altstand bei null gültigen Snapshots. Keine neue
Authority, Rawcauseausgabe oder Änderung der modernen Zuordnungsbeilagen.
Zweiter gezielter Achtdateienlauf PASS/Exit0/stabile Inputs.

Integration6 beendet: Docs/Native/Clippy/313 Rust (3 ignoriert)/acht Konverterdateien
mit 75 Workerfällen PASS/stabil. Headless331 tatsächlich FAIL bei unveränderten
Inputs am 28.10.00:33:45.993 UTC: expliziter Import im strikten RAM-Testloader
fehlte. Eng korrigiert; nach Storedelta dessen neue Importanbindung ebenfalls
ergänzt, rote Originale erhalten. Kein Produktcrash daraus behauptet. Nächster
Gesamtschnitt Integration7. R0–R9, Topiccommits und neue Windows-Build-/Paketbelege
bleiben offen; native Mac-/Desktopgates separat. Keine neue Version, Main, Push,
Actions, Veröffentlichung, Automation oder Desktopsteuerung.
[Aktueller Reviewfortschritt](../acceptance/RC177_FULL_CODE_AND_DOMAIN_REVIEW_20261026.md).

**Fortsetzung 28.10.2026, nach 23:47 UTC am 27.10.:** Uncommitteter Fingerprint
`66aef5fa5f5370acab5a531028f592b7e5463185794934837cef01ac70f8c860` / 388 Inputs,
Base `7a59a091`. Neuer Sidecarbefund08/P2 eng korrigiert: optionale Fehlernamen
erfüllen denselben UTF8-/Unicode-Control-Vertrag wie der native Empfänger;
ungeeignete Details entfallen, der tatsächliche Auswahlfehler bleibt erhalten.
Realer synthetischer Officeowner vorher/nachher bestätigt, Folgeanfrage gesund,
Host regulär geschlossen. Zwei gezielte JS-Dateien stabil grün und ein echter
Rust-Validatortest grün; native Produktionsprüfung unverändert. Kein Desktop-
oder nativer RPC-PASS behauptet.

Integration5 Docs/Native/Clippy/312 Rust (3 ignoriert)/acht Konverterdateien
PASS/stabil; Headless vor Fix gezielt beendet, Original-FAIL und unveränderte
Inputs erhalten. Integration6 bindet jetzt den neuen Stand vollständig. R0–R9,
Topiccommits, Windows-Build/Paket sowie native Mac-/Desktopgates bleiben offen.
Kein Main/Push, Actions, neue Version, Release, Automation oder Desktopbedienung.
[Reviewplan und Belege](../acceptance/RC177_FULL_CODE_AND_DOMAIN_REVIEW_20261026.md).

**Fortsetzung 28.10.2026, nach 23:39 UTC am 27.10.:** Weiter uncommittet auf
`7a59a091`; Produktfingerprint
`00e5ce2e75ecaf253a6cee35ca0ac6ef03ef90ae9af9a660eddbd9e50b9e8cae` / 388 Inputs.
Der bestätigte Broker-Lifecyclefehler ist eng korrigiert: kein erneuter Draftbesitz
nach Fehler/Exit, Originalclaim einmalig nach Ende, präziser erster No-PID-Fehler
weiter möglich. Drei Guards verhindern Startsendungen nach bekanntem Pre-Abort;
lebende Worker behalten ihre Ownership. 97 Startup-/15 Broker-/91 Standalone- und
weitere Boundary-/Executorfälle PASS/stabil. Vorherige echte Review-/Fast-OCR-/
Sidecarläufe ebenfalls PASS/stabil; nach den zusätzlichen Guards folgt die
unveränderte Gesamtintegration5.

Integration4: Docs/Native/Clippy/312 Rust (3 ignoriert)/acht Konverterdateien
PASS/stabil; Headless vor Brokerfix gezielt beendet, tatsächliches FAIL und
unveränderte Inputs dokumentiert. Kein Gesamt-PASS. Weitere vollständig gelesene
Module und unabhängige tatsächliche Gegensichten sind protokolliert. R0–R9,
Topiccommits, neue Windows-Build-/Paketbindung und native Mac-/Desktopgates bleiben
offen. Kein Main/Push, neue Version, Actions, Release, Automation oder Desktop.
[Aktueller Reviewplan](../acceptance/RC177_FULL_CODE_AND_DOMAIN_REVIEW_20261026.md).

**Aktuell27.10.2026 nach22:54UTC:** Weiter uncommittet auf`7a59a091`;
Produktfingerprint`ba0d19c5f609205ba6a7de025975a39b0d2d6f55444c89a1c8c7423431d24567`/388Inputs.
Neu: gemessene quadratische OCR-Kontaktsuchen durch semantisch gleiche lineare
Checks ersetzt;38197 Vergleichsfälle sowie gezielte OCR-/Bild-/Flow-/CSVtests
PASS/stabil. Private PNG-Chunkrollen byteexakt gehärtet, keine normale Original-
datei-Schwachstelle behauptet. Tatsächlicher unabhängiger Deltagegenreview
abgeschlossen. Mehrere weitere vollständige Methodenmodule samt Callern und
separaten Expertenberichten gelesen; R0–R9 bleibt offen.

Integration3: Docs/Native/Clippy/312Rust(3ignoriert) PASS/stabil. Konverter ROT an
alter CSV-Headerassertion, eng korrigiert. Headless vor Quellenänderung gezielt
beendet, Original-FAIL/Exit4294967295/inputs_unchanged=true erhalten; vorher125
Generationsfälle grün. Kein Gesamt-PASS. Neue Integration4 mit331Dateien plus
Native/Konverter/Docs folgt; Commit-/Build-/Paket-/nativeMac-/Desktopbelege offen.
Keine neue Version, Mainintegration, Actions, Automation oder Desktopbedienung.
Details im [Reviewplan](../acceptance/RC177_FULL_CODE_AND_DOMAIN_REVIEW_20261026.md).

**Aktuell27.10.2026 nach22:24UTC:** CSV-Deltareviews abgeschlossen, zusätzlicher
im Arbeitsdelta gefundener P1-Qualifier-Rollenverlust eng behoben und tatsächlich
vorher/nachher gegengeprüft. Fester geschützter Spaltenbesitzer erhält die Pflicht
trotz privatem Qualifier;16CSV-/22Extraktions-/148Feld-/12Reviewgruppen und echter
Windowskonverter mit aktuellem Privatpfad grün/stabil. Zwei finale unabhängige
Quellgegenreviews ohne weiteren bestätigten Deltablocker. Fingerprint
`a9181c6ffb64b11b07eab241371bad19cfa65b9a391244fa86eba2c8174aef45`/388Inputs,
weiter dirty auf`7a59a091`. Frische Gesamtintegration331/Native/Konverter/Docs
folgt unter`dist/rc177-method-integration3-20261027`; noch kein Gesamt-PASS,
neuer Commit oder Paket. R0–R9 und native Mac-/Desktopbelege bleiben offen.

**Aktuell27.10.2026 nach22:19UTC:** Weiter uncommittet auf`7a59a091`;
Produktfingerprint`fd3b6d1532733005be7c8306bdc0fc3b30da933f928fdbafbd610607faf460f3`/388Inputs.
Neu sind kontrollierte Pipe-/Parserstreamfehler mit unverändert hartem Budget
und die CSV-Korrektur für führende Leerrecords und unbekannte Erstzeilendaten.
Gezielte Gegenfälle sowie fünf echte isolierte Windowskonverter-/Projektions-/
Review-/Tracereplayfälle PASS/stabil. Drei unabhängige CSV-Quellenreviews laufen.

Full330 des vorherigen Schnitts bleibt ROT an der veralteten Testexportliste;
enger Testanschluss15/15 grün. Docs/Native/Clippy/312Rust(3ignoriert)/acht
Konverterdateien waren dort PASS/stabil. Keine alte FINAL auf neue Bytes binden.
Frischer Full331 und weitere Build-/Paket-/Mac-/Desktopbelege sowie der gesamte
R0–R9-Abschluss stehen aus. Keine neue Version, Mainintegration, Mac-Actions,
Automatisierung oder Desktopübernahme. [Reviewplan](../acceptance/RC177_FULL_CODE_AND_DOMAIN_REVIEW_20261026.md).

**Aktuell27.10.2026 nach21:40UTC:** Uncommitteter Review-Arbeitsbaum auf`7a59a091`,
Produktfingerprint`1b37e41ec0baff3b905303fb315a11d45024573c987eaa4a555bfe147fcd0cba`/387Inputs.
Zusätzlich zu neuen gebundenen`/8`-Quellsnapshots sind echte CR-Namenskontext-/
Kopfzeilenlücken und unbestätigte native Endpfade korrigiert. Bestehender Tabellen-
besitz/UTF16 bleibt; unbekanntes Prozessende blockiert Teilergebnis und Folgedatei.
Feste Ursache bleibt intern im SafeError, nicht dauerhaft im Journal. Gezielte
Fach-/Fehler-/Dispatchtests und echter Windows-Vierfall-Waitvergleich grün;
Windowshelfer gebaut und reproduziert. Unabhängige tatsächliche Deltagegenreviews
ohne weiteren bestätigten Blocker. Native Macprüfung des geänderten Supervisors
bleibt offen; keine Desktop- oder Vollprozessbaumzusage.

Der vorherige Full329 ist tatsächlich ROT bei einem unvollständigen VM-Testimport,
Inputs unverändert. Enger Harnessfix14/14grün, alter roter Beleg bleibt erhalten.
**Noch kein neuer Gesamt-PASS:** aktuelle330er-Integration, Native/Konverter/Docs,
Build/Paket und Commitbindung stehen aus; R0–R9 wird weiter abgearbeitet. Keine
neue Version, Mainintegration, Actions, Automatisierung oder Desktopübernahme.
Bindungen und Gegenfälle im [Reviewplan](../acceptance/RC177_FULL_CODE_AND_DOMAIN_REVIEW_20261026.md).

**Fortsetzung27.10.2026 nach20:55UTC, noch uncommittet:** Auf Basis`7a59a091`
ist SOURCE-PREFIX-01 korrigiert: neue Standalone-Contentläufe nutzen explizites
Batch-/8 mit gebundener Klartexthülle; der Nutztext darf dadurch regulär mit
`DSARTF01`beginnen. Alte Arbeitskopien werden nicht migriert, generischer
Verschlüsselungs-/Pfad-/Eigentumsschutz bleibt aktiv. Status liest keine
Quellkörper; schreibende Verlaufsaktionen lesen separat. Maintenance bestätigt
Headerklassifikation, Inhaltsleser beide vollständigen Hashes. Teilreadfehler
leeren den eigenen Buffer und erhalten den Primärfehler.
Aktueller Produktfingerprint`8e84b5245b0cfa8db172340457e8c43920263fbf6de77e8325449f9f3acfb88e`/387Inputs.
Gezielte reale Aufnahme-/Restart-/Negativfälle, Legacy-/I/O-/Lifecycleprüfungen,
Isolations4/4 und projizierte Fach-/Policy9/9 grün; unabhängige tatsächliche
Gegenreviews abgeschlossen. Der frische329er-Gesamtlauf und neue Build-/Paketbelege
stehen noch aus. Originale/Profile unverändert; kein neuer Testdownload oder Mainpush.
Detailstand im [Reviewplan](../acceptance/RC177_FULL_CODE_AND_DOMAIN_REVIEW_20261026.md).

Die folgenden Schnitte bleiben historische Belege; insbesondere ist das Paket
auf`7a59a091`kein Paket dieser noch uncommitteten Storagekorrektur.

**Unveröffentlichter Reviewstand 27.10.2026:** Produktcommit `6265f46e1bbec00b6307044d9f39c42e2e60fa08`, Fingerprint
`4bb2b2fe40ece368de4affd2ab7c0183372828d62616fe7e29f0246e2ffe1331` /386 Inputs.
`e1a8cea9`/`301428bb`/`6265f46e` korrigieren vier begrenzte P3s aus dem
Methodenreview: Textkontrollkonsistenz, echte ZIP-Lesefehler, Primärfehlererhalt
beim Quellschließen und wiederholte PDF-Wortzerlegung. Die neuen Gegenfälle waren
zuerst rot;20 Format-/74 Extraktions-/16 Snapshotgruppen und die tatsächliche
PDF-/Paint-/OCR-Datei danach PASS, jeweils unveränderte Testeingaben. Unabhängige
tatsächliche Deltareviews ohne bestätigten weiteren Einwand. Frische vollständige
Gesamt-/Build-/Paketbelege dieses gemeinsamen Standes sind noch ausstehend.

Der vorige gemeinsame Schnitt`28189b27`/Produkt`1b089367` hat dagegen bereits
alle sieben lokalen Gates PASS, einschließlich328/328 Headlessdateien,
312Rustfällen/3ignoriert, Clippy, Konvertern, Windows-Build/Paket/Sidecar und
Plugin-Erhaltung.1728 Inputs blieben unverändert. Sein Engineering-ZIP
SHA`82465af87af03f473f4950dae63f0d4613bdcc996c812b43780e44ffb7e4ab2b`
enthält271 exakt quellgleiche Runtime-Dateien/fünf Appadapter. Es ist **nicht**
das Paket der anschließenden P3-Korrekturen. Beide Schnitte bleiben getrennt belegt.

Standalone nutzt eigene Adapter ohne Cowork-Hostpayload, Companion-Laufzeit,
MCP-Einstieg, Paketstore oder Runtime-Cache im geprüften Archiv. Der neutrale
Fachkern bleibt eine gepflegte Quellimplementierung. R0–R9 ist nicht abgeschlossen:
839 begrenzte JS-/249 Rust-Urteile ersetzen kein vollständiges Einzelreview.
Aktuelle Raw-Policyhashes ändern sich legitim; ältere Adapter-Kompatibilitätsbelege
sind keine automatische Freigabe alter Profile unter späteren Geschäftsänderungen.
Kein Nutzerzustand wird umgeschrieben. Aktuelle Arbeit/Bindungen im
[Reviewplan](../acceptance/RC177_FULL_CODE_AND_DOMAIN_REVIEW_20261026.md).

Keine Desktopbedienung, Mac-Actions, Mainintegration, Tag-/Releaseänderung oder
neue Automatisierung. Die veröffentlichten RC177-Pakete bleiben unverändert.
Mac bleibt ohne Developer-ID/Notarisierung; neue native Mac- und Nutzer-UAT-Belege
sind offen. Keine Schutzabschaltung oder allgemeine Verarbeitungszusage.

Die folgenden Schnitte belegen frühere Stände und ersetzen die aktuelle Endprüfung nicht.

**Unveröffentlichter Adapter-Reviewschnitt 27.10.2026:** Commit
`4186fcb07ff0640616bd8815a99261d49b0b6113` trennt drei zuvor
gemischte Gatewayadapter als Standalone-Appquellen. Das neue, unveröffentlichte
Windows-Engineering-ZIP bindet sie unter den bisherigen Modulnamen an
Quellfingerprint `9d1c54a7185dd1144472d02f346954be0fb9e5d8cd47ec1aa7ca6105fd29cec1`;
ZIP-SHA-256 `d6406771b9e6177326e1672935eba70e38473fe371cc6f9e1fbbc6fd6a354829`.
Gezielte Projektions-, Policy- und Isolationsfälle sowie 328/328 Headlessdateien,
Rust-Releasebuild, Paketverifikation und paketierter Sidecar-Smoke bestanden.
Das neue AST-Arbeitsregister v9 bindet den Codecommit mit 1722 Gitdateien,
44028 JavaScript-Prüfobjekten und null Parserfehlern; die manuelle
Gesamtprüfung bleibt offen.
Die drei Adapter enthalten keine Cowork-Zweige, das Archiv keine
`companion/`-Dateien und keinen Cowork-Paketstore. Andere gemeinsame
Produktkanalzweige und zwei historische Cowork-Buildinputs bleiben als
Quellkopplung offen. Das vollständige Einzelmethodenreview, neue Mac-Pakete
und native Desktoptests sind nicht abgeschlossen. Veröffentlichter RC177,
`main` und dessen Assets sind unverändert; Details stehen im
[Reviewplan](../acceptance/RC177_FULL_CODE_AND_DOMAIN_REVIEW_20261026.md).

**Unveröffentlichter Review-Schnitt 27.10.2026:** Auf
`codex/standalone-export-usability` ist `d2a054c236caf1d4467032fe2a539590a06a7a22`
der neue gebundene Appstand. Drei eng belegte Rasterressourcen-Fixes begrenzen
den Canvas-Kontrastleseaufruf, geben dekodierte Bildpuffer auch bei einem
nativen Transferfehler frei und verweigern unvollständige große BMP-Daten vor
der RGBA-Allokation. Der letzte Gegenfall war erst rot, danach grün. Die
Konverterkette und der vollständige Headlessplan (328/328, Exit 0) bestanden;
ein frisches Windows-Engineering-ZIP (SHA-256
`fa56819f280027ec668c2354a68f311ff6ab2a663cc571fce6b1b2b73b1268bc`)
bestand Strukturprüfung und paketierten Sidecar-Smoke. Es wurde nicht
veröffentlicht und nicht nativ am Desktop abgenommen. Das aktuelle
AST-Arbeitsregister v8 hat 44016 JavaScript-Prüfobjekte ohne Parsefehler,
aber weiterhin keine vollständige manuelle Einzelmethodenabdeckung.
Im konkreten ZIP fehlen Cowork-`companion`-Module und `package-store`; drei
Gateway-Adapterdateien enthalten noch gesperrte Cowork-Zweige. Die strenge
Quellentflechtung ist offen. Der neutrale Datenschutzkern wurde nicht
dupliziert. Mac-Pakete und Zielhost-/Nutzer-Desktoptests sind auf diesem
Reviewcommit nicht neu geprüft. Der veröffentlichte RC177-Tag und `main`
bleiben unverändert. Exakte Logs, Hashes und Grenzen stehen im
[Reviewplan](../acceptance/RC177_FULL_CODE_AND_DOMAIN_REVIEW_20261026.md).

**Review-Zwischenstand 27.10.2026:** Der unveröffentlichte Standalone-Branch
`codex/standalone-export-usability` hat auf Commit `47d4a717a2fff2a597567e1251028eb5abf8d491`
einen vollständigen Headlesslauf mit 328/328 Testdateien und Exit 0 bestanden.
Die jüngsten, eng überprüften Korrekturen betreffen die nach dem Speichern
fehlgeschlagene native Ergebnisvorbereitung und die harte Behandlung unbekannter
codierter PDF-/OCR-/Bildressourcenfehler. Ein zunächst roter Sidecar-Test
erwartete noch den alten äußeren IPC-Fehler; nach Anpassung an den tatsächlichen
inneren Pending-Vertrag waren der gezielte Sidecar-Test und der neue Gesamtlauf
grün. Dokumentation, 302 Rusttests (drei ignoriert), Clippy und die separate
Konverterkette bestanden ebenfalls. Ein Paketgate wurde mangels neuem ZIP
nicht absolviert. Das gebundene AST-Inventar `dist/rc177-current-code-review-v7-20261027`
ist eine Arbeitsliste mit 43963 JavaScript-Prüfobjekten, kein abgeschlossenes
Einzelmethodenreview. Native Windows-/Mac-Zielhostprüfungen, Anwender-Desktop-
tests und große Teile des Code-/Fachreviews bleiben offen. RC177, `main` und
die veröffentlichten Pakete sind unverändert. Details und Originallog stehen
im [aktuellen Reviewplan](../acceptance/RC177_FULL_CODE_AND_DOMAIN_REVIEW_20261026.md).

**Unveröffentlichter Review-Branch, 27.10.2026:** Das vollständige
Einzelmethoden-/Architekturreview ist weiterhin in Durchführung, siehe
`docs/acceptance/RC177_FULL_CODE_AND_DOMAIN_REVIEW_20261026.md`. Zwei eng
belegte Quellbefunde zum macOS-Mehrfachdateipicker und zur Erkennung
beschädigter UTF-16-Ordner-Metadaten wurden auf
`codex/standalone-export-usability` getrennt committed. Der neue 328er-
Headlesslauf sowie ein neues Windows-Engineering-ZIP mit paketiertem Smoke
bestanden; ein getrenntes Cowork-Engineering-ZIP bestand seine
Paketverifikation. Die umfassenden Registerurteile, Mac-/Desktop-Gates und
ein ungeklärter älterer Stagingfehler bleiben offen. Der veröffentlichte
RC177-Tag und `main` wurden dadurch nicht geändert.

**Abschluss 26.10.2026:** RC177 ist als Test-Pre-Release mit Windows x64 und
macOS ARM64/Intel aus Appcommit `fc39f820bd6e3c9528ffad911eada5aee20c56cb`
und Produktfingerprint `1df160c305aa7b2740e6261075ce7fa5a09ade3f3ee75f48debe65db3c82b5a4`
veröffentlicht: [v3.2.0-rc177](https://github.com/renepuhlmannarbeit/msg_gbh_DataSecure/releases/tag/v3.2.0-rc177).
Alle vier lokalen Endgates und beide Mac-Jobs PASS; unabhängige Log- und
Artefaktreviews ohne bestätigten Blocker. 20 veröffentlichte Assets wurden
nachgeladen und gehasht. Das Windows-ZIP mit Testplan liegt unter
`C:\Users\arkud\Documents\Software DataSecure\RC177`. README und
`docs/RELEASE.md` sind als reiner Docs-Commit `76d0626777a2b3cc34754e69114d628a09203d8c`
auf Main; CI `40327933564` SUCCESS. Der Main-Produktcode bleibt RC165.
**Offen sind die Nutzer-Desktoptests**; Mac weiterhin ohne Developer-ID und
Notarisierung. Alle folgenden Source01–05-Abschnitte sind historische
Zwischenbelege, keine erneut offenen RC177-Freigabegates.

Source05-Vorprüfung26.10.: bestätigter reiner VM-Testclosuremangel mit genau
zwei zusätzlichen Testzeilen behoben. Echte Produktionsfactory über bestehende
structuredClone-DTO-Grenze eingebunden; keine Produkt-/Budget-/Schutzänderung
oder geänderte Assertion. Vollständiger nativer Visualtest58/58PASS/stabile
10Inputs, tatsächlicher Bericht be48dd05…fc55c von Main gelesen und Diff geprüft.
Unabhängiger begrenzter Quellaudit der sieben übrigen Konverterharnesses ohne
weiteren bestätigten Closurefehler. Main führt zusätzlich die übrigen vier
Konvertersuiten erfolgreich aus:16TIFF/10EMF+/33PDF-Struktur/21passivePDF.
ProduktFP weiterhin1df160c3…82b5a4/382; neuer gemeinsamer Source05-Endlauf nötig.

Source04-Endlauf4a94e521/FP1df160c3…82b5a4 ist noch nicht freigabefähig:
Native300Rust/3ignoriert und alle5Paketgates/100MD0Fehler PASS/stabil.
76reale Workergruppen einschließlich aller fünf Umlautgegenfälle sowie die
Office-Bildsuite PASS. Vierte Konvertersuite nach52Gruppen ROT: isolierte VM-
Testumgebung bindet createOfficeOcrWorkLedger nicht ein und erreicht dadurch
die erwartete Runtime-Policyverweigerung nicht. Ursache/Fix am Testaufbau in
Revalidierung; kein nachgewiesener Produktcrash aus diesem ReferenceError.
Headless nach Start75/328 gezielt gestoppt/kein FINAL; Mac40315874344 beide
Jobs gezielt cancelled, alle Jobs beendet, sämtliche Inputs unverändert.
Nächster Stand Source05 mit engem Testfix und frischen gemeinsamen Endgates;
kein aktueller Release oder lokaler RC177, alte Belege/ZIP bleiben erhalten.

Neuer verbindlicher Source04-Vorprüfstand26.10.2026: Die begrenzte originale
Wortpixelaufteilung ist implementiert, wenn unbrauchbare OCR-Zeichenboxen die
primäre Umlautprobe verweigern. Gemeinsames Pixelbudget, vollständige Literal-/
Besitzerbindung, Kontakte und fehlende neue Freigabeautorität bleiben erhalten.
Bewusste Kontrastheuristik:32 aufeinanderfolgende Intensitätswerte (Spanne31),
alle zulässigen Fenster mit gemeinsamem Separator; kein physischer Glyphbeweis.
Unveränderte fünf native Bildgegenproben jetzt5/5PASS, einschließlich Härtetest
und beträgt42Prozent. Unabhängiger tatsächlicher Deltareview:239 eigene sowie
68Wort-/41Pixel-/32Flow-/34Refinerfälle PASS; kein bestätigter Zusatzblocker.
Frischer privater Acht-Quellenlauf11:29:03.439UTC:8/8CONVERTED, sämtliche MDs
bytegleich zum inhaltlich gegengeprüften Source03-Achtlauf;352Original-/Kopie-/
AltMD-Bindungen unverändert. ProduktFP1df160c3…82b5a4/382, kanonisch328+11;
noch WIP auf96391e34, kein gemeinsamer Source04-Endcommit oder Endgate-PASS.
Nächster Schritt neuer gemeinsamer Freeze und frische Windows-/beideMac-Gates.
Alle älteren roten/grünen Belege bleiben historisch; Desktoptests beim Nutzer.

25.10.2026, nachfolgender Umsetzungsauftrag: RC177 für Windows und beide Macs
ist ausdrücklich beauftragt, einschließlich unabhängiger Reviews, automatischer
Prüfungen, GitHub-Test-Pre-Release und lokaler Windows-ZIP mit Testplan. Die
Desktoptests übernimmt weiterhin der Nutzer. Keine neue Automation oder
Main-Produktintegration. README-Startseite ist ebenfalls zur Aktualisierung
beauftragt und auf Main mit ausschließlich zwei Dokumentdateien umgesetzt:
4170c683bded197201377ebd4985b7930aa5c973, CI40242216266SUCCESS.
Main-Produktcode bleibt RC165; Startseite unterscheidet aktuelle RC176-Downloads
und noch nicht veröffentlichtes RC177.

Neuerer verbindlicher Endstand26.10.: Source03/96391e3425c41f8797ef2cee238e79dd2896c01c
ist **nicht freigabefähig**. Windows-Native300Rust/3ignoriert/Clippy/Node-Rust/
Release und Paket5/100MD0Fehler PASS/stabil; tatsächliche Konverterkampagne ROT
an unveränderter schwacher JPEG-Gegenprobe: Härtetest wird Hartetest. ARM im
Macrun40303228659 reproduziert denselben Fehler, Intel gezielt danach abgebrochen.
Headless nach beobachtetem Start79/327 gezielt gestoppt, kein FINAL/kein Gesamt-PASS.
Alle Jobs beendet; Belege und unveröffentlichtes Source03-ZIP bleiben erhalten.
Frische8Originalquellen mit13korrekten Umlautkorrekturen und Inhaltserhalt sind
separat gegengeprüft; sie widerlegen die JPEG-Regression nicht. Kausal: originale
und Crop-Zeichenboxen überlappen Nachbarn und verpassen einen Umlautpunkt; keine
nachgewiesene Modell-/Signatur-/Lastursache. Source04-Helfer nur vorbereitet,
noch kein Fix/Freeze/Paket/Release. Nächster Schritt geschlossene begrenzte
Wortpixelaufteilung prüfen; ursprüngliche fünf positiven Bildtests beibehalten.
Desktop bleibt Nutzeraufgabe, keine neue Automation oder Main-Produktintegration.

26.10.2026: RC177-Source01/d967838a gepusht und alle Jobs beendet, kein Release.
HeadlessROT37/322 am alten Bildcaptionorakel; WindowsNative300Rust/3ignoriert/
Clippy/Node-Rust/Release und alle acht Konvertersuiten PASS/stabil. Beide Macs
40245585007 ROT in derselben synthetischen Diagnose-Spool-Testprobe. Sechs
Testintegrationen eng nachgeführt, ProduktFP1e0a2c57…641e52/376 unverändert.
Alte Mac-Aliasursache mangels nativer Tempfakten nicht rückwirkend bewiesen;
kanonischer eigener Testroot ist gegen tatsächlichen Guard modelliert.
Beide unabhängigen engen Testgegenreviews abgeschlossen: fünf Suites
3/6/17/22/24 sowie92Timingfälle PASS, Envrestaurierung tatsächlich geprüft;
Produktbytes unverändert, keine Schutzassertion abgeschwächt.
Source02/724b72e6 danach geprüft: Native/8Konverter/5Paketgates und beide
Macs40247356580 samt Byteverifikation PASS/stabil. Gesamtregression ROT141/322,
weitere191Dateien-Diagnose mit einer zweiten veralteten Fixture-Erwartung.
Beide eng korrigiert; kein kumulierter Gesamt-PASS. Tatsächlicher privater
Acht-Quellen-Vergleich beweist zusätzlich OCR-Regression trotz erhaltener
nativer Texte. Source03 in Umsetzung: Primärtextretention, ehrlicher
Lesungskonflikthinweis und geometrisch/budgetär begrenzter Bitmapzusatz.
Kontakt-/Ownership-/Anonymisierungsprüfungen bleiben. Enger Metadaten-P2 nach
privater Vorprobe behoben und unabhängig21Flow/43Planer/92Timing gegengeprüft.
Tatsächlicher Originalvergleich bestätigt native Inhalte und vier reparierte
PPTX-Zahlen. Sieben verlorene zuvor richtige Umlaute sind jetzt durch eine enge
glyphgebundene Kandidatenprüfung adressiert: gespeicherte echte32Cropantworten
liefern wieder genau die sieben richtigen Vorkommen, beide falschen französischen
Akzentänderungen werden verweigert; alle übrigen Zeichen/Geometrien/Scores gleich.
Das ist ein Wiederholungstest, noch kein frischer gemeinsamer Endnachweis.
41Pixel-/Textgegenfälle,26Refinerflussgruppen,34Refiner-,21Office- und92Timingfälle
PASS. Unabhängiger Implementierungs- und Fixgegenreview abgeschlossen; neue
gemeinsame Endgates offen.
Kontaktwerte, Wörter/Ziffern und Privacyautorität bleiben unverändert; ein
Kandidat bleibt unsicher/reading_disagreement, keine neue ACK. Zwei im tatsächlichen
Gegenreview gefundene Textabdeckungs-/zeilenübergreifende Glyphbindungsfehler eng
behoben: vollständige Container samt Rest und begrenzter globaler Glyphpool vor
Übernahme. Neue Gegenfälle und gespeicherte32Antworten erneut PASS. Unabhängiger
Fixgegenreview9deb0f8c…1423: fünf ursprüngliche rote Fälle nun verweigert,
20Beobachtungen/101Fokusgruppen/44Textaggregate konsistent, kein weiterer
bestätigter Deltablocker. Kein RC177-Release,
keine lokale Übergabe/GUI-Abnahme; alte Pakete und rote Belege erhalten.

Excel-/SmartArt-/SVG-/PDF-Implementierung und Quellordnerlabels integriert,
unabhängig am tatsächlichen Code und begrenzten realen Quellen gegengeprüft.
Bestätigte Zellschutz-/Zusatztext-/Pixel-/Kontextgegenfälle eng korrigiert;
alle früheren roten Belege erhalten. Erste echte Windows-Konvertersuite
PASS/stabil, noch kein finaler Endnachweis. Letzter Diagnose-Framingrand bei
unterminiertem Vendorstderr eng behoben und unabhängig mit ursprünglichen
Gegenfällen,92Fokus-/15Core-/44zusätzlichen Proben revalidiert. Keine neuen
Budgets/Deadlines/Autorisierungen. Noch kein finaler RC177-Commit, Endgate
oder Paket freigegeben; nächster Schritt Source03 nach Abschluss der neuen
Qualitätskorrektur und Gegenreviews. Ein zusätzlich erprobtes offizielles
best-German-Modell behebt die sieben Vorkommen nicht und wird nicht übernommen.
Die alte Actions-Coretransporthülle ist nicht mehr verfügbar. Ein separater
bytegebundener Buildinput-PreRelease423996893 erhält Originalproducer39167676290/
7d0ee31, genehmigte Corebytes und Policy unverändert; kein neuer Corebuild oder
neue Coreapproval. Eigene GET-Downloads beider Original-TARs mit strengen
Mitglieds-/Hash-/Tag-/Provenienzprüfungen PASS; zukünftige Consumer liefern und
verifizieren den getrennten Transportreceipt zusätzlich. PDF/OCR-Grenzen und neue Randzeichen
bleiben ausdrücklich dokumentiert; kein neuer vollständiger119Dateienlauf.
[Aktueller RC177-Umsetzungs- und Abnahmeplan](../acceptance/RC177_SHARED_RELEASE_20261025.md).

25.10.2026, nachfolgende Nutzerabnahme: tatsächlicher Nur-Markdown-Lauf77008b67
mit119Eingaben/114MD/fünfStopps unabhängig gegen Originale, Abschlussbelege und
aktuelle Interaktionslogs gelesen. Drei geschützte Eingaben plausibel, zwei
unverschlüsselte XLSX mit lesbaren Zellen fälschlich OCR-leer verworfen
(typisierte ST_Xstring-Steuerzeichen gegen rohe XML-Prüfung). Native geprüfte
Word-/Excel-/Folien-/PDFtexte weitgehend erhalten; konkrete SmartArt-Gruppierungs-,
PDF-Dopplungs-/Spalten- und Bildtextmängel bleiben. Keine Anonymisierungsabnahme
aus diesem Markdownlauf. BL-049.3 und BL-047.2–.7 mit Lösungen und Gegenfällen
neu offen; Punkt1 nach Messung präzisiert: neun exakte Zusatzduplikate nur7,7s/
0,38%desKonverterblocks, zunächst getrennte Prozesse erhalten.
Details: [Laufvergleich und Performance-Folgearbeit](../acceptance/RC176_RUN_COMPARISON_AND_PERFORMANCE_BACKLOG_20261025.md).
Nur Analyse/Dokumentation, kein Produkt-/Test-/Appcommit-/Tag-/Assetdelta, keine
neue Version/Automation/Mainintegration/OS-Rechteänderung. Desktoptests Nutzer;
private Original-/MD-/Protokollbelege nicht nach Git/CI hochladen.

25.10.2026: RC176-Source13 als Test-Pre-Release423600091 veröffentlicht19:07:07UTC.
App/Tag706c1fad6fbf26bf6745768c0d6a5bd4fc48040b,
FP407cb28589025f276d8c0139d7f0e8c0d402fc8211c63ec5c62a4d3ce01683d3/369.
318+11Headless/300Rust3ignoriert/Clippy/Node-Rust/Release/achtKonvertersuiten/
5Paketgates+100MD0Fehler PASS/stabil; beideMacs40219039035SUCCESS, tatsächliche
Log-/Archivgegenreviews gelesen. Alle20GitHubassets vor und nach Publikation
frisch heruntergeladen/gehasht; IDs/Inventar/Tagquelle/exakterNotesbody bestätigt.
Windows-ZIP lokal `Software DataSecure/RC176` mit Testplan/Proofs/Prüfsummen und
drei unveränderten synthetischen Testarchiven. Source13-Checkpoint und aktuelles
RC176-Abnahmedokument enthalten genaue Bindungen und historische REDs.
Für diesen Testkandidaten sind Implementierung/Reviews/automatische Endgates
abgeschlossen. Menschliche19Desktopfälle/Fachproben/Office-/Mac-Zielhostabnahme
USER_PENDING; Agent-GUI NOT_RUN. Keine Desktopübernahme/Automation/Mainintegration,
Developer-ID oder Notarisierung. Bekannte Formatgrenzen bleiben dokumentiert.
Nachfolgende reine Abschlussdokumentation ändert App-/Paket-/Tagbindung nicht.

25.10.2026 nach17:53UTC: Source12/3c0b69a NICHT freigabefähig. Headless66/318
und beide Macs40217722084 rot am gleichen veralteten Alttext-Testorakel. Native,
Konverter8 undPaket5 tatsächlich grün/stabil; alle Jobs regulär beendet, Belege
erhalten. Kein Source12-Release. Nach unabhängiger Kausalanalyse nur ein Test
angepasst: historische U+FFFD-Bytes privat lesbar, weiterhin unapproved;
Preview/ausdrückliche Freigabe exakt RESIDUAL_PII, Export exakt UNAPPROVED,
keine privaten Beleg-/Revisionsänderungen oder öffentlichen Dateien.
Main gezielt50/50 PASS/Exit0/stabil17:56:46.392UTC, vollständiger unabhängiger
Testgegenreviewe382bf1f…f1d73 ohne bestätigten Blocker gelesen. Keine Produktänderung;
FP407cb28589025f276d8c0139d7f0e8c0d402fc8211c63ec5c62a4d3ce01683d3/369 bleibt.
621 Test-/Scriptinputs958d9f3a7c6ca9793e1e996cf75602cac9698066c939bce80270767e6eb02f4e.
Jetzt neuer gemeinsamer Source13-Commit, frische vollständige Endgates/Macs/
Archive, Windows-ZIP lokal mit Plan und RC176-Pre-Release. Desktoptests Nutzer,
AgentNOT_RUN/USER_PENDING; keine Automation/Mainintegration/Apple-Signierung.

25.10.2026 nach17:31UTC: Source12-Produktdelta stabil und von Main sowie zwei
unabhängigen tatsächlichen Fachreviews gelesen; kein bestätigter neuer
Deltablocker. Quellgebundene starke Wertreste bleiben nach Labelmaskierung,
Keep, Replay und Teilmaskierung geschützt. Echte schwache Annotationen und
unabhängige Sachwerte bleiben selektiv; historische Reparatur nur bei gültiger
sicherer Basis. Kein pauschales Rehabilitieren unsicherer Altprofile.
Main367/148/9/30 gezielt PASS/stabil, ursprüngliche13 Angriffsketten verweigert;
R4 regulär17:37:58.670UTC mit31Context/77Document/112Generations PASS und allen
sechs Inputs unverändert beendet, eigene Prozesse geschlossen. R4-Testhunks
separat ohne bestätigte Abschwächung gegengelesen. Noch kein neuer Commit/Freeze.
Nach R4 nur genau eine zusätzliche Helper-EOF-Leerzeile entfernt, Original und
exakter Bytevergleich erhalten; keine semantische Änderung, frische Endgates nötig.
Kandidat 407cb28589025f276d8c0139d7f0e8c0d402fc8211c63ec5c62a4d3ce01683d3/369;
621 Tests/Scripts c4233d4f676e2b7539540ad17edb023bd22306cdf7fcd7ce3e672c7658f6c2ff.
Nach Abschluss frische vollständige gemeinsame Windows-/Mac-/Paketbelege und
RC176-Testübergabe erforderlich. Desktop ausschließlich beim Nutzer, Agent
NOT_RUN/USER_PENDING; keine Automation, Mainintegration oder Apple-Signierung.

25.10.2026 manuell erneut fortgesetzt: Nutzer beauftragt Abschluss bis zum
Testkandidaten mit Implementierung, Gegenreviews und automatischen Prüfungen.
Desktoptests macht ausschließlich der Nutzer; keine Desktopsteuerung, GUI-
Starts/Neustarts oder neue Automation. Source12 ist ungecommitted, noch nicht
eingefroren und nicht freigabefähig. Enger Source-Restoration-Fix in Arbeit;
Context31 grün, aber ROUND2 Dokument-/Generationsfälle noch rot. Die neue frühe
Basisprüfung verändert gehaltene Recovery-/Fehlergrenzen und wird kausal
korrigiert; bestehende Swap-/I/O-/Ownership-Negative bleiben verbindlich.
Keine neue ZIP/Commit-/Mac-/Releasefreigabe aus den Vorabtests ableiten.

Der getrennte Source11-Altstand wurde nur zur synthetischen Reproduktion
gestartet; physisches Escape stoppte den ersten Auswahlklick. Keine Verarbeitung,
Maskierung oder native Reparatur beobachtet. Fenster/Profil beim Nutzer belassen,
ausdrücklich kein neuer Testkandidat. Source12 Desktopstatus bleibt NOT_RUN/
USER_PENDING. Alle alten Pakete, Belege und Nutzerläufe erhalten.

25.10.2026 nach 13:37 UTC: Source11/0b930f167411cc6aadda3d46696776fdeefb31d2
ist trotz vier grüner/stabiler lokaler Endgates und beider erfolgreicher Macs
NICHT freigabefähig. Neue tatsächliche Store-API-Ketten bestätigen einen
geerbten P1: Zusätzliche Maskierung einer Feldbeschriftung kann die ursprüngliche
Schutzpflicht ihres Werts verlieren; anschließendes Keep schreibt Qvx/Qvy roh.
13 aktuelle synthetische Ketten, 11 reale rohe Commits/Exporte, zwei korrekte
Verweigerungen, keine Harnessfehler. Keine native GUI-/Initial-ACK-Ausführung
behauptet. Report 7640b74f3eda07a782e65a6235861bb11a7af7344c9a773af6b48f927c90fe58
von Main vollständig gelesen. Design zur unveränderlichen quellgebundenen
Vorkommenspflicht in Arbeit; noch keine Produktkorrektur oder neue Freigabe.

Alle Source11-Jobs regulär beendet; keine Reruns nötig. Main las außerdem den
vollständigen Intel-Log-/beidseitigen Artefaktgegenreview 28af21ca…8973: keine
bestätigte CI-/Artefaktbindungsabweichung, kein Gegenbeweis gegen diesen P1.
Kein Source11-Snapshot/GUI-Start/lokale RC176-Übergabe/Tag/Release. Alte Belege
und Pakete unverändert erhalten. Keine Automation/Mainintegration.

25.10.2026 nach 12:20 UTC: Beide unabhängigen Source11-Schlussreviews vollständig
von Main gelesen (Privacy 3ac674ba…edd24; Architektur a683703e…7c9aa). Kein
weiterer bestätigter Deltablocker auf den fünf finalen Pins. Main 367/148/30
gezielt PASS/stabil; tatsächliche unabhängige Publikations-/Keep-/Trace-/Owner-
und Laufzeitgegenproben bestanden. Geeignet für neuen gemeinsamen Appcommit,
Freeze und frische vollständige Windows-/Mac-/Paket-/Desktopbelege. Diese neuen
Endgates und RC176-Übergabe stehen noch aus; keine alte Source10-Abnahme
übernehmen. Keine Automation/Mainintegration/Developer-ID oder Notarisierung.

25.10.2026 12:03 UTC: Source11 gezielt stabil, noch nicht eingefroren. Autor und
Main 367/367 Prosa + 148/148 Tabellen PASS; Main 30/30 Dokumentation PASS,
alle fünf Produkt-/Testinputs unverändert. Main hat alle Deltas und Bericht
e825093216843028dd879ab505c860c2304ef3fccd53ecbcde25765096852a1d gelesen.
Die alten 72/84 API-Ketten beim Autor: 156 echte Publikationen ohne gemessene
Offenlegung, alle 156 Wert-Keeps verweigert und 36 benigne Kontrollen erhalten.
Ganzes belegtes Callee-Masking korrigiert Mixed-Reste und echte reversible
Titel-/Entity-Teilgrenzen; konservativ FIELD_REDACTED, keine neue Identität.
Klammern bleiben im normalen Detektor-/Reviewmodell. Marker verstärken nur
Wertschutz; Rohbindung, Imported-Marker- und unabhängige Keepprüfung bleiben.

Gemessener Kandidat 589b4015c8ad68277859df3bc63668a85b45ab65787b9f5895c3e506266b25b2/368;
621 Test-/Scriptinputs 51c20b51f993097fc317fce16a959e4af9b47ac67e221b83331b1de8b4ef2b88.
Zwei unabhängige Schlussreviews laufen auf den fünf finalen Pins. Neuer gemeinsamer
Commit, Freeze, vollständige Endgates/Macs/Pakete/neue Desktopbelege und RC176-
Übergabe stehen noch aus. Source10 bleibt gesperrt und unverändert erhalten.
Keine Automation/Mainintegration, keine Developer-ID/Notarisierung. Zielhost-UAT
bleibt USER_PENDING. Details im aktuellen RC176-Abnahmedokument und Source11-Kit.

25.10.2026 nach11:03UTC: Source10/239640f07c115cbd46f329e11be2a943511bf714
ist trotz vier tatsächlich grüner/stabiler lokaler Endgates NICHT freigabefähig.
Zusätzliche echte API-Gegenproben belegen Call-/Klammer-Metadatenlecks und einen
neuen Verlust der Wertpflicht nach Callee-Maskierung. Keine ZIP-Übergabe/GUI/Tag/
Release. Mac40183705137 gezielt abgebrochen, tatsächlich CANCELLED. Alle lokalen
Sessions51209/16907/20768/76561 regulär beendet. Keine Belege umgeschrieben.

Main las vollständige unabhängige Reports2702d471…/6a51e838…:72Call-Konfigurationen
mit32 geerbten Namenslecks und8 neuen Inline-Qvx/Qvy-Wertlecks (Altmodul0), sowie
84Klammerfälle mit40 Namenslecks/alle84Werte geschützt/36benigneKontrollenlesbar.
Der geprüfte enge Plan454a5b20… plus Gegenreview8fed80b5… trennt statische
Labelsyntax, dynamische Slots und volle Wertpflicht. Implementierung nach
Jobabschluss in base/FVC/engine+zweiFeldtests freigegeben; noch kein Fix-PASS.
Source11-Helferkit nur vorbereitet/PENDING, keine neuen Endgates. Neue gemeinsame
Bindungen, Gesamt-/Mac-/Paket-/Desktopbelege erforderlich. Keine Automation/Mainintegration.

25.10.2026 nach10:09UTC: finale Privacy-/Architekturquellenreviews0680aed0…/
b58347db… vollständig von Main gelesen, kein bestätigter Deltablocker auf den
finalen vier Pins. 247Prosa/141Tabellen/30Docs gezielt grün; geeignet für neuen
gemeinsamen Commit/Freeze und echte Gesamtgates. Noch keine neue Endabnahme,
neue Pakete/GUI oder RC176-Veröffentlichung. Keine neue Automation/Mainintegration.

25.10.2026 nach10:02UTC: Source10 stabiler finaler Kandidat, Autor und Main
247/247 Prosa+141/141 Tabellen PASS/Inputs unverändert; Main30/30 Docs PASS.
FP ece2b8ac667eab363f6a9d2a7057f39f9f0252398055481cd8ce79353f909b84/368,
621 Test-/Scriptinputs e8e6f06bf912b3eeeb2014b8f9c2ca5bb00f865813e0d7779a74af327a249ff0.
Zwei letzte tatsächliche Quellen-/Deltagegenreviews laufen. Gemeinsamer neuer
Commit/Freeze, vier vollständige Endgates/beide Macs/neue GUI/Release noch offen.
Keine neue automatische Aufgabe, keine Mainintegration.

Zusätzlich zu beiden P2 wurden16 bestehende neutrale Tabellen-Qualifier-Leaks,
vier tatsächliche führende Emoji-Qualifier-Leaks und ein Unicode-NoBind-Keep-
Kontextverlust in Prosa/Header/Datenzellen eng geschlossen. Reale technische
Feldsuffixe bleiben rohbelegt erhalten; fehlende Bindung verweigert statt eine
Feldrolle zu löschen. Führende vom gepinnten Node unterstützte RGI-Emojicluster
liefern nur eine zusätzliche lokale Entdeckungsansicht an bisherige Detektoren.
Keine Wortheuristik/Identitätsautorität/Globalkanonsierung oder Outputänderung
allein aus dieser Ansicht. Alte ZWJ-Normalisierung bleibt eine getrennte Grenze.
Acht bekannte unseeded-FHIR-Headerfälle verweigern weiter schützend; kein
universeller Personen-/Qualifier-/Legacy- oder Konvertierungsnachweis.

25.10.2026 nach09:23UTC: gezielte P2-Korrektur stabil, Autor und Main163/163
Prosa- und137/137 Tabellenfälle auf identischen Produkt-/Testpins bestanden.
Finale unabhängige Quellenreviews laufen; noch kein neuer gemeinsamer Commit,
Freeze, Gesamt-/Native-/Paket-/Mac-/Desktop-Endbeleg oder RC176-Release.
Der ursprüngliche2077-UTF16-Gegenfall bleibt innerhalb beider300ms-Readerproben;
keine globale Laufzeitgarantie. Vergleichs-Whitespace ist rohpositionsgebunden,
Originalausgabe unverändert. Technische Labels erhalten keinen pauschalen
PII-Qualifierwaiver. Unklare Zusätze bleiben Auto-konservativ/geführt überprüfbar.
Base-/Policy-/Deadline-/Schutzschwellen unverändert; keine neue Automation.

25.10.2026 manuell fortgesetzt: ausdrücklicher neuer Nutzerauftrag, die zwei
offenen P2 zu beheben, fachlich revalidieren/testen und RC176 für alle drei
Targets veröffentlichen/lokal liefern. KEINE neue automatische Aufgabe; die
alte bleibt gelöscht. Enger Autorfix läuft, keine abgeschlossene neue Prüfung,
kein Source10-Commit/Freeze/Build/Dispatch. Vorheriger Stop bleibt historisch.

Nachtlauf am25.10.2026 auf Nutzerwunsch beendet; automatische Aufgabe
datasecure-rc171-nachtabschluss tatsächlich gelöscht. Keine weitere Arbeit
automatisch starten. Source10 bleibt ungecommitted/nicht eingefroren und
nicht freigabefähig: finaler Architekturreview f443b8e4… bestätigt teure
Regex-Candidatesuche und Verlust einer qualifizierten CR-Feldbeschriftung.
Keine reale App-Zeitüberschreitung oder neue Wertoffenlegung daraus behaupten.
Der andere Gegenreview bestand40/40 enge API-Ketten; kein Gegenbeweis für
diese Befunde. Beides von Main vollständig gelesen, noch nicht korrigiert.
Neue vollständige Endgates/Macs/GUI und RC176-Veröffentlichung bleiben offen.
Stand: dist/rc176-content-context-source10-20261025/NIGHT-STOP-20261025.md.

Source10 nach 08:12 UTC: beide Prose-Reader erhalten nun auch vollständige alte
Labelpräfixe vor dem Separator; nur bestätigte Quellfelder eröffnen CR-Grenzen.
Autor101Prosa/135Tabellen PASS/stabil; Main auf denselben Produktbytes
99Prosa/135Tabellen/30Docs PASS/stabil, zwei spätere neue Literal-TXT-Kontrollen
nicht als Mainfälle umdeuten. Echte MD-Escapes und literalTXT bleiben getrennt,
kein globales Unescape. Altmodul-Gegenkontrolle präzisiert den vorherigen RED:
nicht alle12Survivals waren neueRegressionen. Alle Vorbelege unverändert.
Gemessener Kandidaten-FP3c3b8a1ee9b51d658817c34ebd581419be8b2308d711767a0b71de71b0b4e3ee/368,
621Test-/Scriptinputs/8974f3a0bad3018fc085c6144253fa15ae4e0be874a766673b5505ecf1d74c23.
Zwei neue unabhängige finale Quellenreviews laufen. Noch kein neuer Appcommit,
Freeze, Gesamt-/Native-/Paket-/Mac-/GUI-Endbeleg oder Release/Mainintegration.

Neuer Source10-Gegenreviewblocker: Beide neuen CR-Prose-Reader verlieren ein
bisher gültiges, vor dem Separator über CR umgebrochenes Label wie
`Name \r(1): Qvx / Qvy`. Nach dem statischen Befund bestätigt der echte
ROUND4-RED auf stabilen ROUND3-Pins 12/20 synthetische Veröffentlichungen mit
verbliebenen Qvx/Qvy und leerem Dictionary/fehlendem SENSITIVE_FIELD-Gate.
Nur unveröffentlichter Fixstand, keine Source09-Offenlegung behauptet.
Main las vollständige reale Endpfadbelege und den unabhängigen Report
35dc0b7a… unter dist/rc176-source10-cr-field-source-counterreview-20261025.
Autor erhält jetzt eng vollständige alte Labelgrammatik
beibehalten; unabhängige Reader/Tabellen-/Fortsetzungsschutz/RohUTF16 erhalten.
Neue stabile Quellengegenreviews nötig. Kein Source10-Freeze/Build/Release.

Source10-Korrekturstand 25.10.2026 nach 07:43 UTC: Der enge CR-Prosefeldfix
ist in der Feldabdeckung und im unabhängig implementierten abschließenden
Prosewert-Reader umgesetzt. Autor und Main: 55/55 Prosa + 133/133 Tabellen,
Exit0/Inputs unverändert; Main zusätzlich 30/30 Dokumentationsfälle PASS.
Der echte 121-Byte-Fall erhält beide Überschriften und Fachtext bei geschützten
Identitäten und gültigem Trace-/Veröffentlichungsnachweis. Roh-UTF16, echte
Tabellenzellen, unbekannte Fortsetzungen und Keep-Negativen bleiben streng.
Bericht812d277f… unter dist/rc176-source10-cr-field-fix-20261025, Mainbeleg
unter dist/rc176-source10-main-targeted-20261025. Zwei unabhängige finale
Produktionsgegenreviews laufen; noch kein neuer gemeinsamer Commit/Freeze,
Gesamt-/Native-/Paket-/Mac-/GUI-Endbeleg. Source09 nicht veröffentlichen.
Menschliche Zielhostabnahme USER_PENDING; keine Mainintegration.

Neuester Stand 25.10.2026 nach 07:24 UTC: Source09 ist noch nicht freigabefähig.
Gemeinsamer Commit 2799a6c4d88719a96bd1c1f78341e77891c34364,
Produktfingerprint dccad717d3e3ae4dbcd00c882b11fc5d8d476a90bd3f4808b34fa1ca456e8ab0
(368 Produktdateien), 621 Test-/Scriptinputs mit Manifest a5a0d5c6…:
318/318 Headless plus 11/11 Zusatzgates, 300 Rusttests/3 ignoriert, Clippy,
echte Node-/Rust-Integration, Release, acht Konvertersuiten und fünf Paketgates
einschließlich 100 MD ohne Fehler sind tatsächlich PASS mit unveränderten Inputs.
Beide Mac-Jobs im Run40164924332 sind SUCCESS. Beide tatsächlichen Artefakte,
vollständigen Logs und zusätzlichen Byte-/Seal-Gegenreviews wurden geprüft;
beide VERIFY.json sind ok:true. SourceSnapshot e5bc19af… ist vorhanden.
Diese abgeschlossenen Belege bleiben historisch an Source09 gebunden.

Die nach dem Codex-Update wieder funktionierende native Windows-Bedienung
bestätigte Defaultordneranlage, OCR-Vertagen mit zwei normalen Neustarts,
gespeicherte Kontaktentscheidungen, exakte Markdown-Korrektur nach Emoji und
gemischten Zeilenenden, vollständige vertrauliche Beilagen und echte Excel-Anzeige.
Die Ein-Klick-Maskierung trifft exakt ihre elf Zeichen; frühere Dateien bleiben
bytegleich. Eine explizite unsichere Namens-Wiederherstellung wurde vor Commit
verweigert, alle 80 dafür gesicherten Dateien unverändert. Das ist keine
vollständige 19-Fall-Abnahme und keine menschliche Mac-/Office-Zielhostabnahme.

Dabei wurde ein zusätzlicher P2-Inhaltsfehler tatsächlich gefunden: Bei einer
alleinigen CR-Zeilengrenze zwischen zwei beschrifteten Prosefeldern behandelt
field-value-coverage.js die zweite Überschrift als Restwert des ersten Felds.
Die echte Trace maskiert „Unternehmen:“ unnötig als FIELD_REDACTED; Personen-
und Firmenwerte bleiben ersetzt. Kein Positionsdrift oder PII-Leck beobachtet.
Unabhängiger Produktionsquellen-/Tracegegenreview c89ebcb3… bestätigt die
LF-only-Ursache. Enger gemeinsamer Fix und Source10-Frischbelege sind erforderlich;
Tabellenzellen, unbekannte Fortsetzungen und technische Schutzprüfungen bleiben
streng. Noch kein Source10-Freeze, keine neue lokale RC176-Übergabe, Tag,
GitHub-Veröffentlichung oder Mainintegration. Source09-App normal geschlossen,
eigener Profilroot 471516… prozessfrei; alle Profile/Belege/Archive bleiben erhalten.

Der erste gezielte Fixgegenlauf zeigte zusätzlich denselben LF-only-Fehler in
der unabhängig implementierten abschließenden Prose-Wertprüfung der Engine.
Nur die Redaktorgrenzen zu korrigieren würde deshalb die vollständige
Bereitstellung weiter zu Recht stoppen. Auch dieser unabhängige Reader erhält
eine eigene enge Grenzkorrektur; keine Wiederverwendung der Redaktorspans,
Dictionary-/Keep-Ausnahmen oder Entfernung des Finalgates. Der rote Vorabbeleg
bleibt erhalten; noch keine abgeschlossene Korrekturfreigabe behauptet.

NeuesterStand25.10.nach05:08UTC: Source08/dbd10a617d5277f0d2681cbf1b0ad12866a5a8b4
hat Native300Rust/3ignoriert/Clippy/Integration/Release, achtKonvertersuiten
(75Worker-/55Officegruppen) und fünfPaketgates/100MD0Fehler PASS/stabil.
Gemeinsamer FPdccad717d3e3ae4dbcd00c882b11fc5d8d476a90bd3f4808b34fa1ca456e8ab0/368,
621Test-/Scriptinputs/a5a0d5c6…. WindowsZIP44401271…/EXEa13ee3e9… bleibt
unveröffentlichter Zwischenstand, keine neue Desktopbedienung gestartet.

Headless05:03:30.434UTC tatsächlichROT187/318+0/11/inputs_unchanged=true:
Dokumentationsvertrag188 verlangt die Paketversion in den ersten8Kopfzeilen.
Main hatte durch vorgeschobene Statusabsätze die vorhandene Versionszeile
versehentlich nach unten verschoben. Enger Fix: Versionsangabe direkt im Titel,
keine Test-/Produkt-/Guard-/Timeoutänderung. Alte roteFINAL73a0a83b… und Log
b1b2484a… bleiben erhalten. Vor neuer Gesamtprüfung zunächst gezielten echten
Dokumentationsvertrag prüfen; neuer gemeinsamer Source09-Commit/Frischbelege nötig.

Source08ARM121075886326 SUCCESS04:52:48UTC, tatsächlicher vollständiger
unabhängiger Logreview345425e1…/c5f5b1fe… von Main gelesen, keine bestätigten
ARM-Logblocker. Intel121075886367 im alten Run40162182828 nach dem bestätigten
lokalenDokumentationsfehler gezielt cancelled, Run vollständig beendet.
Keine neue Source08GUI/SourceSnapshot/lokaleÜbergabe/Tag/Release/Mainintegration.
Historische Source07-Staging-/Installationsverlustursachen weiter unbewiesen;
Diagnostik bleibt eng und Schutzprüfungen unverändert. Menschliche UAT offen.

NeuesterStand25.10.nach04:18UTC: Source07/6ebe37fe5e8de5f2e110448455212efbfbe8cd4e
ist NICHT freigabefähig. FPbcaefae9…/368,621Test-/Scriptinputs/2c2f47bf…;
Native300Rust/3ignoriert/Clippy/Integration/Release, achtKonvertersuiten und
fünfPaketgates sowie beideMac40157987238 PASS/stabil. Headless jedoch tatsächlich
ROT256/318+0/11/inputs_unchanged=true04:03:02.098UTC: zweiteBodydatei der
zweiten nativen Markdown-Korrektur verweigert vorPublish, erwarteter absichtlich
verlorener Publishbeleg daher nicht erreicht. Ursprünglicher genauer native/OS-
Fehlerzweig UNBEWIESEN, roteFINAL und134Originalbelege unverändert erhalten.

Nur cfg(test)-Phasendiagnostik und geschlossener Testsammler ergänzt, keine
Produktlogik-/Schutz-/Retry-/Deadline-/Assertionänderung. Genau eine frische
isolierte Probe GREEN,41Records/4erreichteLostReceiptHooks/0ungültigeRecords;
das diagnostiziert oder behebt den altenFehler NICHT. Main vollständige Berichte
und Quellen gelesen, unabhängiger Gegenreview87da3c9a… abgeschlossen:131alte
Assertions/9Frist-/Retryzeilen unverändert,1119Pins stabil, kein bestätigter
Diagnostikregressionsbefund. Main-Clippy alleTargets Exit0. Ein neuer gemeinsamer
Source08-Stand mit frischen Endgates ist erforderlich, keine altenFINALs umbenennen.

ComputerUse funktioniert wieder. Echte Source07GUI01/19Guided+Auto und05präzise
Maske/Keepverweigerung/sichererPersonenfolgecommit mit nativen ACKs und3Beilagen
unabhängig bytegeprüft. Kein19Fall-GesamtPASS. App normal geschlossen/Census0;
originale candidate+results im Temp-Root427ed… später fehlend, Entferner unbekannt.
Einziger Restart verweigert vorReservierung; unabhängige genauePreflightdiagnose
und28Quellen-Cleanup-Audit1b1338c3… ohne belegten Root-Löschaufruf,
keinRetry/Restore/Profilreset/Ordneridentitätsersatz. GUI05-Neustart NOT_RUN.
Kein Source07Snapshot, lokalerRC176Ordner, Tag, Release oder Mainintegration.
Folgende Source06-/ältere Abschnitte sind historische Belege, keine neue Aufgabenliste.

Stand: 25.10.2026 · 3.2.0-rc177 · Source06 vier lokale Endgates grün; tatsächliche Guided-/Auto-GUI-Deltaproben grün. Neuer ARM-Pakettestbefund erfordert engen Testfix und frischen Source07-Gemeinschaftslauf.
Desktop-/Office-/physischeMac-Abnahme weiterhin USER_PENDING.

## Neuester tatsächlicher Abschluss03:03UTC: Source06

0964b42dbfc00c297551b6b485f6447f07a4a923/FPbcaefae9…/368Produktdateien:
318+11Headless,300Rust/3ignoriert/Clippy/Integration/Release, achtKonvertersuiten
und fünfPaketgates PASS/Exit0/Inputs unverändert. Headless03:00:59.033UTC,
alle lokalen Jobs beendet; SourceSnapshot1025Dateien/9138021Bytes/SHA1a2210a5…
vorhanden. Alter Source05-Keepfehler bleibt historisch; Source06Guided tatsächlich
2MD+3Beilagen/1erwarteterEMF-Stopp ohne falschen PAGE-Alias, drei exakteKeeps.
Main und unabhängiger tatsächlicher Artefaktreview2727f9f9… prüfen Bindungen,
UTF16Traces/ACKs/TXT-XLSX4Zeilen8Vorkommen. Neuer Auto-Gegenlauf ebenfalls
2MD+3Beilagen; fehlender Default-Zielordner wird ohne Repick angelegt.
Unicode-Quelldaten bleiben erhalten, OCR-Zeichenfehler/Doppelungen ehrlich offen.
Source06-App normal geschlossen, eigene Rootprozesse0; Profile/Belege bewahrt.

Mac40153613480/ARM121050151509 tatsächlich ROT in Distributionstep26:
Terminale kompakte Historysumme enthält hier kein optionales aktuelles
conversion_feedback, das der Pakettest ohne Bereitschaftsvoraussetzung verlangt.
Tatsächlicher unabhängiger Quellen-/Logreviewfa88eddb… bestätigt diesen
Testvertragsfehler; genaue ursprüngliche ARM-Journalursache UNBEWIESEN.
Kein Produktcrash-/Transient-PASS. Intel danach gezielt im alten Run abgebrochen,
keine Wiederholung desselben Commits. Enger Testfix mit echtem Kompositions-
gegenfall, gleicher180sDeadline/unveränderten Assertions und geschlossener
Diagnostik in Arbeit. Danach neuer gemeinsamer Source07-Commit und frische
Endbelege für alle drei Plattformen, keine Übernahme alter FINALs/GUI-Identität.
Kein lokalerRC176Ordner/Tag/Release/Mainintegration. Folgende Source05-/frühe
Source06-Abschnitte sind historische Entwicklung, keine erneute Aufgabenliste.

Zwei-Testfolgefix inzwischen tatsächlich RED→GREEN am realen Historykompositor;
Main unabhängig Exit0/stabil, echter Windows-Paketsmoke auf Source06Bytes Exit0
mitOCRaus8/4 undOCRan12/0. Produktbytes unverändert,180sBudget und fachliche
Assertions/hartenFehler beibehalten. Finaler unabhängiger Quellenreview6f2bd381…
abgeschlossen: kein bestätigter Deltablocker,34RAMgegenproben PASS, alte50Assertions
byteidentisch. Jetzt gemeinsamer Source07-Commit und neue Endbelege, keine
Umbenennung alter Belege oder neue Produktänderung für diesen Testfix.
GUI14-Einwortkorrektur unabhängig bytegenau mitRevision1/ACK/neuerGeneration
bestätigt. OCR-Dopplungen sind eine konkrete Qualitätsgrenze; mangels gespeicherter
Wortrechtecke kein bewiesener gebundener Deduplikationsfehler. Textfreie
Geometriediagnostik als Folgearbeit, keine Suchtextlöschung/Schutzlockerung.

## Neuer Source05-Desktopbefund: genaue Sachtextentscheidung und Nachnamenalias

5394adeba256f60b8bff6be81f5e98f853862643/0e7918832ec2a016874edb2505d20ccf34f4f81d79723a4bd2b81280d905ea34:
318+11 Headless,300Rust/3ignoriert, acht Konvertersuiten, fünf Paketgates und
beide Mac40140094387 PASS; Inputs unverändert, Jobs beendet, Snapshot vorhanden.
Die tatsächlichen Source05-Windowsproben schließen unter anderem den Modusfix
in beiden Richtungen, gezielte Unicodekorrektur, Maskierung/Keep-Verweigerung,
318s OCR-Denkpause/zwei Vertagungen/Neustarts/Zielwechsel und extern bearbeitete
Arbeitskopien einschließlich Excel-Lock und fehlendem Zielordner begrenzt ab.
Keine19Fall-Gesamtabnahme und kein Release.

Neue geführte Teiltextprobe c496fd7e: trotz gespeicherter, authentifizierter
Keep-Entscheidungen zu sachlichen PDF-Überschriften hält RESIDUAL_PII die PDF
zurück. Tatsächlicher Registryzustand bindet IMAGE PAGE sowie page an PERSON_002;
die unabhängige finale Aliasprüfung kollidiert mit dem genauen initialen Keep.
Ein ausreichender Ursachenpfad ist belegt, die unpersistierte finale Findingliste
bleibt unbekannt. Enger Quellen-/Hypothesenfix mit Gegenfällen und unabhängiger
Revalidierung läuft; neue gemeinsame Source06-Belege erforderlich. Source05-
FINALs, Pakete und alle roten/grünen GUI-Belege bleiben historisch unverändert.
App normal geschlossen, eigenes Profil erhalten. Keine Mainintegration.

Source06-Folgefix: vollständiger begrenzter Großbuchstabenlauf statt erfundener
Nachnamenautorität; tatsächlich gebundene schwache Child-Hypothesen verwenden
den bestehenden privaten Keep-Nachweis und das gemeinsame5000er-Budget.
Bekannte Mehrwortidentitäten bleiben außerhalb größerer Reservierungen. Ein
neuer tatsächlicher İpek-Müller-Gegenfall fand im ersten Entwicklungsdelta einen
Unicodevergleichsfehler; enger Registry-Vergleichsview korrigiert ihn ohne Text-/
Positionsänderung. Autor270gezielte Fälle und Main11aktuelle Shared-Gegenfälle
PASS/stabil. Finaler Deltareview und neue Gesamt-/Native-/Paket-/Mac-/Desktop-
Belege stehen noch aus; alte Belege nicht umschreiben.

Zusätzlicher unabhängiger J+U030C-Gegenfall bestätigte in der Entwicklungsfassung
eine bekannte sichtbare Identität trotz Proof: erneutes Kanonisieren eines
Registry-Rückgabewerts war falsch. Enger einmaliger Vergleich schließt dieselbe
unveränderte tatsächliche Gegenprobe in beiden Profilen; Autorv4 erneut270PASS/
stabil. Keine Schlüssel-/Quelltext-/Positions-/Gateänderung. Vorversionen bleiben
unveröffentlicht erhalten; finaler Review und neue Gesamtbelege folgen.

Letzter unabhängiger Unicode-Deltareview b70eca55… ohne bestätigten Blocker,
Endpins Main abgeglichen,11Shared-Gruppen nach letztem Fix erneutPASS/stabil.
Quellfix bereit für neuen gemeinsamen Freeze; neue vollständige Plattform-/
Paket-/Desktopbelege und Veröffentlichung weiterhin ausstehend.

## RC176 – tatsächliche Desktoptests nach wiederhergestellter Steuerung

Source04-App b3e7997c9257a2b6f68203e93162a42ac8901ed0 / Produktfingerprint
ad1cf80465b8045f0090f702fd6e768b21ccdb36def32d388a6d52de3a0eb59f:
vier lokale Endgates und beide Mac40133457284 erfolgreich, Inputs unverändert.
Der ursprüngliche Headlessversuch blieb ohne Abschluss-/Exitbeleg erhalten;
separater vollständiger318+11-Versuch endete24.10.22:29:47.680UTC mit Exit0.
Native300Rust/3ignoriert, acht Konvertersuiten und5Paketgates/100MD0Fehler
sowie tatsächliche Mac-Logs/ZIP-/DMGbytes unabhängig gegengeprüft. Kein Release.

Nach Nutzer-Appupdate funktioniert der vorgeschriebene Computer-Use-Skill.
Main führt echte Windows-Tests auf einem neuen isolierten synthetischen Profil
aus: fehlender Defaultordner ohne erneute Auswahl, OCR-Vertagen mit311Sekunden
Denkpause, zwei normale Neustarts, ungespeicherte Auswahl verworfen/gespeicherte
OCR erhalten, Zielwechsel und1MD+3vertrauliche Zuordnungen tatsächlich geprüft.
Ein36Dateien-Automatiklauf wurde pausiert, ein anderer Markdownlauf abgeschlossen
und der alte Lauf unter derselben Kennung fortgesetzt. Keine19Fall-Gesamtabnahme.

Dabei neuer bestätigter Fehler: adoptRun übernimmt den Bestandslaufzweck in die
Modusvariable des neuen Entwurfs. Die sichtbaren Radiobuttons bleiben unverändert;
ein späterer Start könnte dadurch einen anderen Modus übertragen als ausgewählt.
Produktcode und tatsächliche GUI wurden unabhängig gegengelesen. Source04 bleibt
trotz technischer Grüns gesperrt. Minimalfix trennt Bestandslaufübernahme und
Entwurfsmodus; Gegenfälle in beiden Richtungen, neue gemeinsame Pakete/Endgates
und gebundene Desktopproben folgen als Source05. Alte Belege bleiben unverändert.

Source05-Modusfix plus rein erklärender Pendingtext fertig: acht kausale
Renderer-/Start-DTO-Gegenfälle vorher478/8ROT, nachher486/0, unabhängiges
Modusgegenlesen ohne bestätigten Blocker. Main kombinierte486/0 erneutPASS.
Der36Dateien-Lauf publizierte selbst vor dem späteren Statusabruf;39Dateien
hashgebunden vollständig, kein bestätigter Publikationsfehler. Pendingtext rät
zunächst zum Warten, ohne neuen Status/Retry/Schutzdelta. Frische technische
und native Desktopbelege auf neuem Source05-Commit nötig, kein alter Paketpass.

Eine gesonderte Wortkorrekturprobe änderte auch Zeilenenden/Endleerraum. Die
tatsächliche ganze Accessibility-SetValue-Eingabe hatte diese Zeichen bereits
verloren; privater Journalbereich erklärt die Ausgabe exakt. Ursprüngliches
Artefaktorakel bleibt FAIL, kein bewiesener Produktverlust daraus. Frische echte
Tastatur-Wortprobe noch offen. Menschliche Windows-/Mac-/Officeabnahme bleibt offen.

## Historischer Source04-Vorbereitungsstand nach schwierigem Dateivergleich

Source03-Appcommit0cd07ffb54d59863bcf23f1f852c372781143673 hatte alle vier
lokalen Endgates sowie beide Mac40124421536SUCCESS. Der zuerst rote Headless-
Dokumentationskopf wurde als genau eine dokumentierte Zeile korrigiert;
anschließend frische unveränderte318+11PASS/stabil20:58:32.209UTC, alterRED
erhalten. Native300Rust/3ignored/Clippy/Node-Rust/Release, acht Konvertersuiten
und5Paketgates/100MD0Fehler ebensoPASS. Keine Publikation aus diesen Bytes.

Zusätzlich vom Nutzer autorisierter lokaler schwieriger Dateivergleich fand
eine echte Supportlücke: zwei modernComment-Parts mit großgeschriebenen Hex-
Namensanteilen wurden vom lowercase-only Muster als optional beschädigt
ausgelassen. Die tatsächlichen Beziehungen, MIME und Inhalte passen; die enge
Korrektur akzeptiert A–F, ohne Ziel-/MIME-Namen zu falten oder Teile zu erraten.
20gezielte Kommentar-/OPC-/Privacy-/Trace-/PublicationgruppenPASS; unabhängiges
Delta-Gegenlesen und neuer gemeinsamer Source04-Endlauf vor Release nötig.
Die sechs Word-/Excel-/PPTX-Tabellenquellen enthalten775/775gemessene Texte in
Quellfolge und Mindesthäufigkeit; das ist keine visuelle/Anonymisierungsabnahme.
Der eigene erste PDF-Harness hatte den tatsächlichen Desktopflag passiveObjects
nicht übergeben; separat korrigierter Prüfaufruf erzeugt PDF mit/ohneOCR,
kein Produktfix oder rückwirkendes Grün der falschen Aufrufe. Originale erhalten.

Nutzer hat jetzt auch Desktoptests freigegeben. Der vorgeschriebene Computer-
Use-NodeREPL scheitert jedoch schon beim Initialisieren mit Kernel-Assets/
Dateipfadfehler, auch nach begrenzter Recovery. Kein Fenster gelesen, keine
Desktopaktion oder GUI-PASS, kein Lock-/Sicherheitsbypass. Desktopzustand
unbekannt; Windows-GUI NOT_RUN wegen Toolinfrastruktur. Physische Mac-/Office-
Abnahme bleibt offen. Private Nutzerdokumente und neue Vergleiche nie hochladen.

### Historischer Entwicklungsstand vor Source03

Auftrag: PDFstruktur/Lesereihenfolge, häufige TIFFvarianten, begrenztes EMF+,
Word-Feld-/Revisions-/Nummerierungs-/Kommentarkontext, weitere Excelkontexte und
ehrliche Office-Vorkommensgeometrie; [Plan und laufende Gegenbefunde](../acceptance/RC176_SHARED_RELEASE_20261024.md).
Keine neue universelle Rendererzusage, Cloud, OSrechte oder Appleidentität.
Unabhängige Quellen-/Pixelgegenreviews laufen; konkrete neue Entwicklungsfehler
werden vor dem Freeze behoben oder eng als nicht unterstützt abgegrenzt.
Erster gemeinsamer Source01-Appcommit452270b5c6f7ed8dd7644f2b99b99aaf2dad6faf,
FPfea58e5d…b878e/368,621Test-/Scriptinputs. Alle eigenen Endjobs beendet, Inputs
unverändert: Headless29/318+0/11ROT an unterdeklarierter synthetischer XLSX-
Worksheet-MIME; Native300Rust/3ignored grün, danach Exportintegration477ROT
(AI_EXPORT_CONFLICT statt simuliertem IPCtimeout), Ursache separat prüfen.
Konverter74Worker grün, danach gleiche XLSX-Fixture ROT. Beide Mac40114508384
ROT im alten PDF-Funktions-VM-Test: fehlendes getStructTree-Testdouble, kein
belegter nativer PDF-Corecrash. Belege unverändert erhalten; enge Korrekturen
erst nach Prozess-/Jobende, neuer gemeinsamer Source02-Endlauf erforderlich.
Source02 d39497abd61bbc07489e2bac9b5592f05b81183e/gleicher Produkt-FP hat
Native300Rust/3ignored/Node-Rust/Release,8Konvertersuiten und5Paketgates/100MD
PASS/stabil. Headless endet18:08:35UTC116/318+0/11ROT: kopierte künstliche
Builder-Fixture ohne neue statische TIFF-/CCITT-Importe. Enger Zweizeilen-
Testfix unabhängig gegengelesen, unveränderte7Fingerprintgruppen danachPASS.
Mac40116281775 ARM120938146426SUCCESS17:51:16UTC; verbleibender Inteljob
gezielt CANCELLED18:10:26UTC, weil ein neuer gemeinsamer Stand nötig ist.
Alle Originalbelege/Archive erhalten, kein alter Pass wird neu etikettiert.

Diagnostische Restläufe sind kein Endnachweis:117..216PASS, dann ältere
Parserlexicalprobe90PASS1FAIL;218..318PASS+Extra1PASS, Extra2scheitert am
gleichen freistehenden instrText. Unabhängige Matrixdiagnose trennt defekte
Kommentar-Positivfixture von echter neuer Word-Supportlücke: instrText
außerhalb komplexer Feldcodes ist laut ISO-Modell regulärer Text. Gezielte
Produktkorrektur samt echten Privacy-/Trace-/Keep-Gegenproben implementiert;
kein bloßer Testumbau zum Verdecken der Supportlücke. Zusätzlich echte GFM-
Blockgrenzen nur im Inhaltsadapter erhalten: vorher wurden Math-/Wordtabellen
fälschlich verbunden und sicher hart verweigert, kein belegter Publicationleak.
Unabhängiger finaler Produktionsreview16volle Ketten/140Keepverweigerungen/
22Owner-/Feldgegenfälle und separater Testmodellreview ohne Deltablocker.
Main22Content/54Context/38Integration/36ParentScope/91Parser/7Fingerprint und
75echte Windowskonvertergruppen PASS/stabil. Alle11Zusatzproben diagnostisch
erreicht (eigener Lognamehelperfehler getrennt erhalten,4Suffixproben stabil);
kein vollständiger Endlauf daraus. Neue Endgates noch offen. Entwicklungs-FP4a6d63c9…a0ecf/368,
621Testinputs/Manifest11e84207…bb209. Source03 noch NICHT eingefroren.
Kein SourceSnapshot, lokalerRC176-Übergabeordner, Tag oder Release.
RC175 bleibt unverändert
veröffentlicht; nachfolgende RC175-Bindungen gelten nur für diese alten Bytes.

## Technischer Abschluss RC175

chartEx für Windows und beide Macs umgesetzt: eigener semantischer Cacheleser
mit exakten Owner-/MIME-/Daten-ID-/Punktbezügen, unveränderten Source-/Privacy-/
Residual-/Trace-/Keep-/I/O-/Prozess-/Ressourcenschutzregeln. Keine Formel-/
Workbook-/Geodatenauflösung oder universelle Diagramm-/Renderingtreue.
Gemeinsamer App-/Tagcommit223a04f54bc4fcfb2a95f12807685ed764ec6f0c,
Produktfingerprint5eaddabb199b075e9133d5561f5055989db952ae329269dbb3f9675a2cc4bc3e/358.

Vier frische Source02-Endgates PASS/stabil:307+11Headless (Ende12:47:51.885UTC),
300Rust/3ignored/Clippy/Node-Rust/Release, fünf native Konvertersuiten
(38PDF/71Worker/55Office/43Grafik/21passivePDF), fünf Paketgates/100MD0Fehler.
Mac40090612106 beideSUCCESS; je133chartEx/116Classic/58Math/55MathSource/
20MathIntegration/21passivePDF,69Worker+2Windows-SKIPs/55Office/43Grafik,
283Rust+3ignored. Zwei finale Produktionsquellenreviews sowie tatsächliche
Windowsarchiv-, ganze ARM-/Intellog- und beide Macbytegegenreviews gelesen.
Source01-RED, diagnostischer Tail-RED und eigene falsche Harnessproben bleiben
erhalten. Enge AllCandidateOwners-/NoCT-Legacykorrektur ersetzt deren fehlenden
Endnachweis erst durch diesen neuen vollständigen Freeze, nicht rückwirkend.

[RC175-Test-Pre-Release](https://github.com/renepuhlmannarbeit/msg_gbh_DataSecure/releases/tag/v3.2.0-rc175)
Release422730420 am24.10.2026 12:55:05UTC veröffentlicht, PreRelease=true/
Draft=false. Alle20Assets vor und nach Publikation frisch heruntergeladen und
gehasht; IDs, Inventar, Tagquelle und Notesbody passend. Windows lokal create-only
Software DataSecure/RC175 mit Testplan/Proofs/Prüfsummen/3Testarchiven.
SourceSnapshot995Dateien/8936873Bytes/SHAe70f5548…91661.
[Exakte Bindungen und Grenzen](../acceptance/RC175_SHARED_RELEASE_20261024.md).
Desktoptests Nutzer, keine agentische UI, Mainintegration oder neue Appleautorität.
Mac nur vorhandenes Adhoc-Sealing, keine Developer-ID/Notarisierung oder
Schutzabschaltung. NativeEpoch/Pause/Lease/GUI dort NOT_RUN, ACL PARTIAL,
LaunchServicesexit unbekannt, SmokeWriterjoin UNCONFIRMED/Extraktion erhalten;
kein Finder/TCC/M2/Enterprise/VoiceOver/macOS26-/Office-PASS.

Zusätzlicher beauftragter [Ziel-/Rendererreview](../acceptance/GOAL_COVERAGE_REVIEW_20261024.md)
mit Internet-/GitHub-Primärquellen, unabhängigem Office-Gapreview und Gegencheck
des Main-PDF-/Grafikteils abgeschlossen. Priorität: PDFstruktur/Lesereihenfolge,
häufige TIFFvarianten, Word-Feld-/Nummerierungs-/Kommentarmodelle und weitere
Office-Vorkommensgeometrie. Größere Renderer nur separate Prototypen; keine neue
ungeprüfte Runtime, Apple-/OSrechte oder Universalformatzusage. RC174 und alle
älteren Pakete, Profile, Nutzerläufe und Belege bleiben unverändert.

## Technischer Abschluss RC174 – semantische Inhaltsmodelle

Klassische Diagramme/Chartsheets und passive PDFformularwerte in beiden Modi,
neue OfficeMath-Projektion content-v1 plus begrenztes Robustheitsdelta umgesetzt,
unabhängig am tatsächlichen Code revalidiert. Gemeinsamer App-/Tagcommit
444b14e0020ebb8cf7f7de08fb36d6e71234da91, Produkt-FP
465a463a7e14da35bd88551dcad91264e25c5ed7ce49c72f7c7911449d5c1393/357.
Neue Source02-Belege PASS/stabil:306+11Headless,300Rust/3ignored/Clippy/
Node-Rust/Release,5nativeKonvertersuiten und5Paketgates/100MD0Fehler.
Mac40041545630 beideSUCCESS; ganze Logs und tatsächliche beide Archive/Module/
Rollen/Seals/Architekturen/Hashbindungen unabhängig gegengeprüft. Alle früheren
roten Source01-/Entwicklungs- und Eigenprüfbelege bleiben erhalten.
Release422424877 am24.10.2026 00:43:28UTC veröffentlicht, PreRelease=true/
Draft=false,20Assets vor/nach Publikation frisch gehasht/IDs/Inventar/Tagquelle
erneut gelesen. Windows zusätzlich lokal create-only Software DataSecure/RC174
mit Testplan/Proofs/Prüfsummen/3Testarchiven. [Journal und Grenzen](../acceptance/RC174_SHARED_RELEASE_20261023.md).
Desktoptests Nutzer, keine eigene UI/Mainintegration oder neue Appleberechtigung.
Nur bestehendes Adhoc-Sealing, keine Developer-ID/Notarisierung/Schutzabschaltung.
NativeEpoch/Pause/Lease/GUI NOT_RUN, ACL PARTIAL, LaunchServicesexit unbekannt,
SmokeWriterjoin UNCONFIRMED/Extraktion erhalten. Kein universeller Renderer;
chartEx/weitere Legacy-/Spezialmodelle bleiben konkrete Restabdeckung.

## Neuer Auftrag nach RC173 – Konvertierungsrobustheit / BL-049.4

23.10.2026: Word-w:hMerge ergänzen, zusätzlich alle unterstützten Dateitypen
auf fehlende Renderer/Inhaltsmodelle und unnötige Stopps prüfen, aktuelle
Internet-/GitHubmethoden am tatsächlichen Code revalidieren und geeignete
Verbesserungen umsetzen. [Arbeitsplan und Befunde](../acceptance/CONVERSION_RESILIENCE_REVIEW_20261023.md).
Erstes begrenztes Delta inzwischen in RC174 veröffentlicht; RC173-Tag/Pakete
und alte Nutzerläufe unverändert. Historische Vorabbelege darunter sind kein
Ersatz für den tatsächlichen Source02-Abschluss oben.
Kein Universalformatversprechen, keine Schutz-/Rechte-/OSänderung. Separate
Reviews für Word, XLSX/PPTX, Text und PDF/Grafiken sind für das erste begrenzte
Delta abgeschlossen; Desktoptests beim Nutzer. hMerge, BOM-UTF16,
ST_Xstring/x:v, PowerPoint-Namespaces, optionale PDFmetadatenauslassung und
statische PNGvarianten implementiert. Zusätzlich reale Zellfeld-/Header-/
Formelcache-Privacybefunde behoben und mit unveränderten Gegenfällen nachgeprüft.
Native Konverterregression unter `dist/rc174-conversion-followup-v2-20261023`
PASS/stabil (PDF/70Worker/49Office/43Grafik).45Quellsuiten dort Exit0, Original-
FINAL wegen schwankender rg-Ignore-Liste FAIL erhalten;590gebundene Bytes direkt
identisch. Frischer45er mit591Gitinputs unter
`dist/rc174-conversion-followup-v3-20261023` vollständig PASS/Exit0/stabil,
21:19:39.353UTC.353Produktinputs FP
`0830f92ce05aa4073f778936784e55b02698bc7230e761479c9e23b99be8cc66`,
591Git-Test-/Scriptinputs Manifest
`a662626b31ad32119f995b5d3860e116c1b328692024439fc1ba73b0e6315c32`.
Erstes Delta und Quellenrecherche abgeschlossen, keine Build-/Mac-/Desktopabnahme.
Charts/Chartsheets/OMML/passive PDFformulare sind im oberen RC174-Abschluss
begrenzt umgesetzt; größere Rendererergänzungen und weitere Spezialmodelle
bleiben getrennte im Arbeitsplan konkretisierte Umsetzungspakete.

## Technischer Abschluss – RC173 Tabellenaufbereitung (23.10.2026)

BL-049.3 ausdrücklich beauftragt: keine pauschale Anonymisierungsverweigerung
allein durch gültige komplexe Tabellenlayouts. Echte Zell-/Feldbindungen,
Schutzprüfungen und konservative Behandlung unklarer Bezüge erhalten. Windows
und beide Macs mit frischen Tests/Fachreviews/Test-Pre-Release; Desktoptests
Nutzer. [Aktueller Plan und Journal](../acceptance/RC173_SHARED_RELEASE_20261023.md).
RC173 am23.10.2026 um18:17:26UTC veröffentlicht, Release422165357,
PreRelease=true/Draft=false. App-/Tagcommit
`e253380e708de4c347e1aaad7ba836763aabec56`, Fingerprint
`8b1644e102d65f40985825300693dee901f0e21c08cb924a201d42b94c5479bc`/351.
Alle vier frischen lokalen Endgates PASS/stabil:302/302+11/11Headless,
300Rust/3ignored/Clippy/Node-Rust/Release,38PDF/67Worker/49Office/41Grafik,
5Paketgates/100MD0Fehler. Beide Macconsumer39992799112 SUCCESS,
je38PDF/65Worker+2Windows-SKIPs/49Office/41Grafik/283Rust+3ignored.
Unabhängige tatsächliche Produktionsquellen-/Ganzlog-/Paketbytegegenreviews
gelesen; neue Header-/Merge-/Bindungs-/SourceMarker-/Keep-Befunde geschlossen.
Alle20Assets vor und nach Veröffentlichung frisch heruntergeladen/gehasht;
Inventar/IDs/Tagquelle/Quellcommit/PreReleaseflag/Notesbody erneut bestätigt.
Windows zusätzlich create-only lokal unter `Software DataSecure/RC173`,
aktueller19Fallplan+FachprobenA–F+RC173Tabellenproben und3synthetische Archive.

Unterstützte Word-gridSpan/vMerge-/Nested-, XLSX- und DrawingML-Modelle werden
quellbezogen normalisiert statt allein wegen des Layouts ausgeschlossen.
Neutrale Koordinaten, jedes Zelltextvorkommen einmal und echte Feldbezüge;
unerkannte geschützte Restwerte erhalten FIELD_REDACTED, keine erfundene
Identität. Altes Word-w:hMerge bleibt unmodelliert; Schutz-/Quell-/Struktur-/
Guard-/Protokoll-/Ressourcen-/Residualfehler bleiben hart. Internet-/GitHub-
Lösungsansätze dauerhaft dokumentiert; kein Fremdcodeimport oder neuer Renderer.
Menschliche Desktop-/Office-/Finder/TCC/M2/Enterprise/VoiceOver/macOS26-Abnahme
USER_PENDING. NativeEpoch/Pause/Lease NOT_RUN, ACLadversarialPARTIAL,
LaunchServicesexit unbekannt, innerer Smoke-Writerjoin unbestätigt.
Keine Mainintegration, UI-Aktion, Nutzerprofiländerung, Developer-ID oder
Notarisierung. Reiner Dokumentationsnachtrag ändert App-/Paket-/Tagbindung nicht.

## Aktueller Nutzerauftrag 23.10.2026 – BL-049.2 implementieren und RC172 bereitstellen

Windows und beide Macs ausdrücklich beauftragt, inklusive unabhängiger Reviews,
Tests und neuer Testversion; Desktoptests beim Nutzer. Technischer Abschluss:
[RC172_SHARED_RELEASE_20261023.md](../acceptance/RC172_SHARED_RELEASE_20261023.md).
RC172 am 23.10.2026 um 14:25:11UTC als GitHub-Test-Pre-Release veröffentlicht:
Windows-x64-ZIP sowie ARM64-/Intel-Mac jeweils ZIP/DMG aus Appcommit
`2d4a5fe2ef67ffa10e4015e34827853e08dfa0da`, Fingerprint
`9f18d7932883665efd64e94e7a79c6d8f701ffca639aac0f143442b2838cfc3a`/348.
298/298+11/11Headless, 300Rust/3ignored/Clippy/Node-Rust/Release,
38PDF/67Worker/49Office/41Grafik und Paket5/100MD0Fehler tatsächlich PASS/stabil.
Beide Macjobs39958898162 SUCCESS, je38PDF/65Worker+2Windows-skips/49Office/
41Grafik/283Rust+3ignored; echte Ganzlog- und Artefaktbytegegenreviews gelesen.
Alle20Assets vor und nach Veröffentlichung frisch heruntergeladen/gehasht,
Inventar/IDs/Tag/Quellcommit/PreReleaseflag/Notesbody erneut bestätigt.
Windows zusätzlich create-only lokal unter `Software DataSecure/RC172`, mit
aktuellem19Fallplan, RC172FachprobenA–F, drei synthetischen Archiven und Belegen.
Keine Mainintegration, Desktopaktion oder Nutzerprofiländerung. Dokumentations-
nachtrag ändert App-/Paket-/Tagcommit nicht. Alte Pakete/Profile/Evidenzen erhalten.

RC172: SmartArt/Owner-Bildtexte, XLSX-Kommentare/Anzeige und sparse
Projektion, Word-Grid, konkrete Schutzdiagnose und begrenzte lokale Grafikdecoder
integriert. Bestätigte PDF-OCR-/Grafikbudget-/Policy-/Office-Tabellenrandfälle
eng korrigiert und unabhängig gegengeprüft; gemeinsame Endgates bestanden.
Nicht sicher feldgebundene komplexe Word-Tabellen, sehr sparse XLSX-Listen und
geerbte PPTX-Tabellen bleiben konvertierbar; Anonymisierung dort mit typisiertem
OFFICE_TABLE_CONTEXT_UNVERIFIED-Grund hart verweigert. Details im RC172-Journal.
Kein Universalversprechen für OCR-/Lesereihenfolge-/Artefaktfreiheit. Eigene Mac-
App/Core nur ad hoc, keine Developer-ID/Notarisierung oder OS-Schutzabschaltung.
Menschliche19Desktopfälle, Excel/Numbers/Finder/TCC/M2/Enterprise/VoiceOver/
macOS26 bleiben USER_PENDING; nativeEpoch/Pause/Lease NOT_RUN, ACLadversarial
PARTIAL, LaunchServicesexit unbekannt, innerer Smoke-Writerjoin unbestätigt.

### Abgeschlossene vorausgehende Analysephase

Die damalige Analyse ließ `00c328dedeb097bf4abc50815773e2e7ae5da320` unverändert.
Die neue Nachbereitung erfasst nachgewiesene Kontextauslassungen und OCR-/
Lesbarkeitsprobleme als **BL-049.2**, einschließlich Renderer- und Ressourcen-
entscheidungen für Windows x64/macOS ARM64/Intel. Verbindliche Zusammenfassung:
[CONTENT_COVERAGE_BACKLOG_20261023.md](../acceptance/CONTENT_COVERAGE_BACKLOG_20261023.md).
Zusätzlicher ausgewählter Mehrformat-Nutzerlauf rein lokal gegen Originale,
MD und gespeicherte Laufbelege abgegrenzt analysiert: 117 Quellen, 107 gebundene
MDs, zehn dokumentierte Stopps. Bestätigte neue Fehlerklassen/Umsetzungsaufträge
A–F im verlinkten Dokument, Detailbericht und 117-Dateiindex ausschließlich unter
ignoriertem `dist/rc171-user-bulk-comparison-20261023/`. Alle Originale/MD unverändert;
keine vollständige visuelle oder semantische Inhaltsfreigabe. Keine Nutzerdaten in Git/CI/Release,
keine Produkt-/Teständerungen, neuen Pakete oder Mainintegration. Ältere Stand-
und Übergabeabschnitte darunter nicht als neue offene Gesamtaufgabe übernehmen.

Historischer RC173-Stand:23.10.2026 als Test-Pre-Release; RC172 und ältere Releases unverändert.

## Historischer RC171-Quellenabschluss22.10.2026 10:49UTC vor Source12

Nested-/Alias-pending-Fix in drei Privacyproduktmodulen fertig, unabhängig am
tatsächlichen finalen Delta gegengelesen. Vollständige einzelne Quellbindungen,
Standalone-only private Kind-Capabilities und finale harte Restprüfung erhalten.
Zwei tatsächliche Budgetgegenbefunde eng korrigiert: globale max5000Details und
Bindinggewicht einschließlich privater Kinder; Contextgrenze unverändert.
FPb494f315aea0ab6945e7ce9a7b8b346d742735b6a111443e8b1fd40898f66c8b/340;
578Tests/Scriptmanifest08827fe6208fad78a3892c6fa67bba3114dc6c6b1a552c840e02f730728acf1f.
Main finale7Gruppen120Fälle PASS/Exit0/stabil10:48:17.596; davor8Gruppen230
inklusive111Generationen aufvorherigembabFP grün, nicht umgeschrieben. Neue volle
Endgates folgen. Tatsächlich gebundene aktuelle PDF-Gegenprobe10:47PASS, separate
Keep-Lane final RESIDUAL_PII/Originalrecords unverändert. Keine Altbatchmigration/
Policylockerung aus diagnostischen Archivlesern. Source12Helfer23purePASS,
noch kein gemeinsamer neuer Freeze/Build-/GUI-/Mac-PASS. Neuer gemeinsamer Commit/
Push/frische4Endgates/beideMacpakete/WindowsGUI dann geeignete Übergabe. Alte
Source11GUIrot und allePakete/Profiles/Evidenzen erhalten. KeineMainintegration;
menschliche Zielhost-/Office-UAT USER_PENDING. DetailsRC171Shared.

## Historischer Prüfstand22.10.2026 10:26UTC – zusätzlicher Privacy-GUI-Befund

Source11e4d61ea/FP1f0fa47f…0b8a7 alle vier lokalen Endgates PASS/stabil:
289+11Headless,300Rust/3ignored/Clippy/Release,30PDF67Worker37Office,
5Paketgates100MD. Snapshot vorhanden. BeideMac39754454908SUCCESS samt echten
ArtefaktVERIFYs und unabhängigen ganzen Log-/Quellenreviews. Native neue
Pause→Neulauf→alterRun36/36 bestanden/13alte privateMD bytegleich.
Trotzdem keine Freigabe: neue19AutoPDF stoppt in der Privacy-Aufbereitung.
Gebundene aktuelle Gegenprobe/Main+zwei unabhängige Quellenreviews bestätigen
behebbare nested-Hypothesen-/PERSON_ALIAS-pending-Engstellen. Kein OS-/Macrechte-
oder Konverterfehler daraus. Früheres Mainetikett „fehlendes retained“ korrigiert:
Frame77 ist Overlap, retained wäre80; kein zweiter bewiesener Produktionspfad.
Enger dreimoduliger Fix/gezielte Tests/actualDeltareview in Arbeit; finale harte
Restprüfung bleibt, Keep eines Aliasrests verweigert. Neuer gemeinsamer Source12
Commit/FP/frische volle Windows-/Mac-Belege erforderlich. Source11App normal
geschlossen/Census0, alle Ergebnisse/Profile erhalten. Kein Tag/Release/Mainmerge;
menschliche UAT USER_PENDING. Details RC171_SHARED_RELEASE+Source11GUIjournal.

## Neuester Quellenabschluss22.10.2026 09:17UTC vor Source11

Bestätigter nativer Pause-Aufnahmefehler eng behoben: main.rs allein,7Produktions-
zeilen+2Tests; paused nur bei explizit processing:false/preparing:false.
Main tatsächlichen Produktionspfad gegengelesen, unabhängiger Deltagegenreview
ohne bestätigten Blocker. Main300RustPASS/3ignored und sechs volle Pause-/
Continuation-/Intake-/Smoke-/Nativepausegruppen PASS/Exit0/Inputs unverändert
09:15:33.476UTC. NeuerFP1f0fa47f2b97bb3ed2fa0dbecd2b7e9a516e2d90cfa524234acde62138f0b8a7/340,
578Test-/Scriptmanifest310ab9c…2e99 unverändert. Alle echten Schutzprüfungen
erhalten. Source11 normale23Helfer create-only/pure31negative+645BindingPASS;
Plan ehrlich zur fehlenden finalen UI-Abbruchfunktion und neuen Pausekonkurrenz-
probe. Neuer gemeinsamer Commit/Freeze/frische4Endgates/beideMacs/Paket/GUIfolgen;
noch keine Freigabe oder Mainintegration. Menschliche UAT USER_PENDING.

## Historischer nativer Aufnahmebefund22.10.2026 09:10UTC

Source10bb73441 nicht freigabefähig trotz grüner vier lokaler Endgates und beider
Mac39727354777/Artefaktgegenreviews. Tatsächliche Windowsprobe: nach23/36 Pause
bietet UI Neue Verarbeitung an, native Aufnahme verweigert `paused` mit BUSY.
Main+unabhängiger tatsächlicher Rust/Frontend/DS-043-Gegenreview bestätigen P2:
paused fehlt in nativer Allowlist. Kein Datenverlust oder Corecrash; explizites
Fortsetzen desselben111022e7 endete36/36. App normal geschlossen/Census0,
19Entwurf ungestartet erhalten, alte Ergebnisse/Profile/FINALs unverändert.
Minimalfix nur mit explizit processing:false/preparing:false bei paused;
aktive/fehlende/ungültige Flags weiterhin ablehnen, frische Backend-/Worker-/
Ownershipprüfungen unverändert. Nach Tests/Gegenreview Source11 gemeinsamer
Commit/FP und neue Windows-/Mac-Endbelege, keine Source10-Umetikettierung.
Zusätzliche Source10-GUI Large36/36, PDFohneOCR, GanzeAbschnittsgrenze,
Öffnen editierter Arbeitskopien, sichere Altprofilreparatur und Pause/Neustarts
tatsächlich dokumentiert; nicht auf neue Bytes übertragen. Finale UI-Abbruch-
funktion nicht vorhanden, kein solcher GUI-PASS. Menschliche UAT USER_PENDING.
Details RC171_SHARED_RELEASE und Source10 GUI-OBSERVATIONS/CHECKPOINT.

## Neuester Quellenabschluss22.10.2026 05:17UTC vor Source10

Pending-Metadatenkompatibilität eng im Store korrigiert, kein Frontend-/Policy-/
Deadline-/Core-/Rechtedelta. approve/revoke Single/Batch nur für sicheren vollständigen
Privatvektor mit vollständigen ACKs/ohne Native-/Legacyintents und erneuter identischer
Privatobjektbindung direkt vor Commit; öffentlich pending/Content/Open/Publishsperre
und gebundene Residualreparatur unverändert. Autor10neueGruppen PASS/stabil;
unabhängige tatsächliche Produkt-/Testgegenreviews ohne bestätigten Deltablocker.
Main las finale Deltas und bestand unveränderte volle Sidecarintegration plus
Ergebnisgenerationen111/Dokumentreview68/Context28/Entities9/Run12/Companions20:
alle7Gruppen Exit0/inputs_unchangedtrue,05:17:56.481UTC. Keine Reparatur des Tests
durch zusätzlichen Publish oder gelockerte Frist. BelegRC171Shared/Maincountercheck.
NeuerFPbcf6ef2084b4256987dc7c81586b8d14bc219cd603fcd32887f23a3a61e4ab87/340,
578Tests/310ab9c44015353155fa53ccd4b7b711321e2ca78527f76d78cd6e4840442e99.
Source10helperMainexaktePort-/PuregegenprüfungenPASS, kein Profil/Appstart.
Neuer gemeinsamer Commit/Freeze/frische vier lokale Gates/beideMacs/WindowsGUI19
folgen; keine alten Pakete/Belege umetikettieren. Menschliche UAT USER_PENDING.

### Historischer tatsächlicher Prüfstand22.10.2026 04:47UTC

Source09/61d8347 ist NICHT freigabefähig. WindowsNative298Rust/3ignored,
Konverter30/67/37 und Paket5/100MD bestanden/stabileInputs. Headless endet ROT
61/289+0/11, beide Mac39723196230 ebenfalls ROT in derselben unveränderten
Sidecarintegration: sichere gespeicherte Privatkorrektur ohne neuen Nativeintent
wird durch zu breite pending-Sperre auch von Legacy-approve/revoke ausgeschlossen.
Main+zwei unabhängige tatsächliche Gegenreviews bestätigen Backendkompatibilitäts-
fehler, keinen Macrechte-/Corecrash. Alle09Jobs regulär beendet, kein Cancel/Kill;
roter Primärfehler samt Writerteardown erhalten, keine Cleanup-/Quieszenzbehauptung.
Enger Store-/ResultGenerations-Fix jetzt in Arbeit, öffentlich pending und alle
Content-/Open-/Publish-/echten Intent-/Residualschutzgrenzen bleiben. Frische volle
Sidecar-/Ergebnisgenerationengegenprüfung vor neuem Commit/Freeze zwingend.
Source10helper nur vorbereitet. Kein09GUI/Snapshot/Release; neue vier lokale
Gates/beideMacs/WindowsGUI19 folgen, menschliche UAT USER_PENDING. DetailsRC171Shared.

### Historischer Quellenabschluss22.10.2026 04:34UTC

Reiner Zwei-Testfix fertig:9/9Einzel-/12/12RunfällePASS,unabhängig am echten Code
gegengelesen. Main las Delta und bestand sechs vollständige Nachbarsuiten mit
unveränderten Inputs/Exit0 am04:34:05UTC. Kein Produkt-/Policy-/Scannerdelta;
FPd73e5ee1e73b79b6d21432b4d3d1c4d4c68e8bb7a1b1f97cb2d56ee7f69e6a76/340 bleibt,
578Testinputs jetztdd1e1b721e4646c3ef05ce4264af171644ab262c6a20acd69524a94a1f441b78.
Source09normale+Altprofilhelper nur vorbereitet/gegengelesen/pureNegativePASS.
Neuer gemeinsamer Commit und frische Endgates folgen, keine09Paket-/GUI-/Releaseabnahme.

### Historischer tatsächlicher Source08-Prüfstand04:24UTC

Source08/06bbeb5820f4ef0f2685bfc59c8c9a4a9a8225c4 ist NICHT freigabefähig.
Windows Native298Rust/3ignored/Clippy/Release,Konverter30/67/37 und Paket5/100MD
PASS/stabileInputs. HeadlessROT39/289+0/11 und beideMac39721379901ROT am selben
veralteten Entity-Keep-Test. Main+zwei Gegenreviews bestätigen ignorierte neue
Precommit-Ablehnung, kein zusätzlicher Produkt-/Macrechtefehler. Genau2Tests eng
korrigieren und historische Unsafe-Approval-/Exportgegenproben erhalten; keine
Produktlockerung. Alle08Jobs beendet,keineGUI/Snapshot/Release. Source09Helfer
nur vorbereitet, neuer gemeinsamer Commit/Belege nach Testfix. DetailsRC171Shared.

### Historischer Quellenprüfstand04:05UTC

Precommit-Entityprüfung und frisch gebundene private Reparatur sind implementiert
und unabhängig am tatsächlichen Produktionsdelta gegengelesen. Autorenprüfungen:
68 Dokumentreview +101 Ergebnisgenerationen +819 Frontend/Presentation/Workspace
PASS. Hauptagent las Produkt-/Testdeltas selbst; eigener unveränderter
10-Gruppen-Gegenlauf vollständig PASS/Exit0/inputs_unchangedtrue am04:14:56UTC.
Neuer Produktfingerprint d73e5ee1e73b79b6d21432b4d3d1c4d4c68e8bb7a1b1f97cb2d56ee7f69e6a76,
340 Produktdateien,578 Testinputs/Manifest9dbef57f81f3404cccb43ebb8310f9aaab4c5703df605c6fc7a6958af4b5fd58.
Kein neuer Gesamt-/Paket-/GUI-Recovery-PASS daraus; frische gemeinsame Endläufe folgen.
Nur residualverweigerte private Stände mit gültiger abgeschlossener Belegkette
sind bewusst reparierbar; keine Policy-/Guardlockerung, kein Rollback, keine
öffentlichen Arbeitsdateihashes. Source08-Helfer vorbereitet, noch keine neuen
Endbelege. Source07 bleibt wegen des tatsächlichen GUI05-Fehlers historisch rot.

### Historischer Prüfstand 03:23 UTC vor Source08

Source07 ist NICHT freigabefähig: alle lokalen Endgates (289+11 Headless,
298 Rust/3 ignoriert, Konverter/Paket) und beide Macconsumer39710736315 grün,
aber echte Windows-GUI05 reproduziert einen Nachbearbeitungsfehler. Entity-Keep
für ein explizites Namensfeld wird vor Residualprüfung gespeichert; danach
scheitert die Bereitstellung. Spannen/Hashes sind korrekt. Zusätzlich sperrt
pending die bewusste Reparatur dieses bereits gespeicherten privaten Stands.
Enger Precommit-Kandidatencheck und autoritativ gebundene Legacy-Reparatur werden
vor dem neuen gemeinsamen Freeze unabhängig korrigiert/geprüft; keine Policy-
oder Guardlockerung, kein Rollback, keine Überschreibung öffentlicher Dateien.

GUI01/06 wirklich PASS (317,829 s Pause, zwei Neustarts, gespeicherte OCR erhalten),
04 Korrektur/Unicode/Zeilenenden/Neugeneration positiv, Restartunterfall offen;
05 FAIL, übrige Source07-Fälle NOT_RUN. App normal geschlossen, Rootprozesse null,
89 Originalinputs bytegleich. Source07-Commit3a2693a6e5fa94df5aea219b0c5946f9c512d6bf
und seine FINALs/ZIPs/GUI-Belege bleiben historische, nicht umetikettierbare Evidenz.
Keine finale lokale RC171-Übergabe/Tag/Pre-Release. Zielhost-UAT USER_PENDING.
Details: RC171_SHARED_RELEASE_20261022.md und Source07-CHECKPOINT/GUI-OBSERVATIONS.

### Historischer Quellenabschluss 02:18 UTC vor Source07

Zwei reine Zusatztestkorrekturen fertig und unabhängig am tatsächlichen Delta
gegen Produktionsparser/Worker/CheckpointStream gegengelesen, kein bestätigter
Deltablocker. Main las beide Testdeltas und relevante Produktionsgrenzen selbst.
Lexical80Checks/10Protokollnegative/33echte isolierteWorker und Character492/
21Protokollnegative/157echteWorker PASS. Legacy bleibt strikt; ungültiger Hauptpart
bleibt konkreter Fehler, beschädigter Nebenpart nur ganz ausgelassen mit Hinweis
und erhaltenem unabhängigen Text. Nulltext kein Erfolg. Vollständiger /2-Stream,
kein recover()/Lastline, keine beliebigen zulässigen Codes. Umlaute/ß/Emoji/literale
Entitäten durch Positive geschützt. Keine Produkt-/Guard-/ACK-/Deadlineänderung.

Mainvorprüfung aller11Zusatzgates tatsächlich PASS/Inputs unverändert,
02:16:07.769–02:18:00.154UTC, einschließlich beider echter Workerrollen, vier
nativer Guard-/Integrations-/Epoch-/Pausegates, beider nativer Lease-/Admission-
Profile sowie drei Headless-Browserorakel. Dies ist gezielte Vorprüfung, keine
finale Gesamt-/Paket-/GUI-/Releaseabnahme. Beleg
 dist/rc171-supplemental-preflight-20261022/attempt-IdfAkg/RESULT.json.
Dateipins a0acece3e2a1967414aecd621ff627ad5714c2e2240ac93191c96ca841b685f7
und022846a8019ff63569be884628541e99860a68c7d32f2596f63e44acf1606629.
578Test-/Scriptinputs jetzt Manifestfdf1916a48578ac9864eff37cb27a52e030f733c6ec823b3db6a00842d762c2c;
Produktfingerprint unverändert1320d938f4976b0647b5db970252edf48d792793860bad956acf59dee5a6c29b/340.

Source07-Helfer allein create-only vorbereitet/Maingegenlesen: sieben Driver-
Deltas nur neuer Prefix/Zeilenenden, keine Schutz-/Nachweislockerung. Main31Proof-
negative/78Pin-/9Konverter-/33GUI-/2FAIL-Sperrnegative und629statischeChecks PASS.
Noch kein Source07-Freeze/Build/GUI-/Endgatenachweis. Jetzt gemeinsamer neuer
Commit/Push, beide frischen Macjobs, Freeze und sämtliche frischen lokalen Gates
an diesem Commit; neue Windowsbytes wirklich nativ prüfen. Source06roteFINALs
und alle alten Belege/Profile bleiben unverändert, kein Umetikettieren.


## Neuer Endstand22.10.2026 nach02:10UTC

Source06 bd5d255eb7bbe565b863f029a172d98505fd94d3 ist NICHT freigabefähig:
HEADLESS-FINAL tatsächlich ROT/inputs_unchanged:true,289/289 Haupttests und0/11
Zusatztests, Ende02:03:43.009UTC. EXTRA1 erwartet den alten DOCX-Strukturcode,
der neue Content-Options-Partialpfad verweigert ungültiges Haupt-XML bereits
präzise mit OOXML_XML_CHARACTER_INVALID. Tatsächlicher Read-only-Gegenreview
belegt zudem veraltete Nebenpart-/Nulltext- und /2-Transporterwartungen in genau
zwei Zusatztests. Enger reiner Testfix nach Ende aller Freezejobs beauftragt;
Legacy/Hauptteil-/Protokoll-/Isolationsschutz nicht lockern. Vor neuem gemeinsamen
Freeze alle elf Zusatzgates gezielt prüfen und tatsächliches Delta unabhängig
gegenlesen. Neue Source07-Helfer vorbereitet, noch kein Source07-Commit/Freeze.

Native298Rusttests(3ignoriert)/Clippy/Node-Rust/Release,Konverter30PDF/67Worker/
37Office und alle5Windows-Paketgates einschließlich100/100Markdown tatsächlich
PASS mit unveränderten Inputs. Macconsumer39705544455 auf genau bd5d255:
ARM119584646755 und Intel119584646742 beide SUCCESS. Noch keine finale unabhängige
Artefakt-/Releasefreigabe; rote Headless-Evidenz bleibt erhalten.

Echte gebundene Source06-GUI01 PASS und06 PASS:323.527s ungespeicherte Denkpause,
zwei normale Neustarts/gleiches Profil, unsaved verworfen/saved OCR erhalten,
neues Ergebnisziel, derselbe Lauf dcdfc612, Personenentscheidung und165BMD plus
alle3Vertraulich-Beilagen. Unabhängiger tatsächlicher Ordner-/Workbookgegenreview
bestätigt CSV-Dateinamen, TXT/XLSX-Zuordnungen/Vorkommen/Revision0/MD-Hash und
89/89Originalinputs bytegleich. Badge nach Abschluss korrekt leer.03nur Auto-
OCR-AUS-Teilfall bestanden(2MD+OCR-Auslassung,keine manuelle Freigabe,Ordnerlabels
auch zugeklappt);02/04/05/07–19 NOT_RUN. App normal geschlossen,Rootprozess0.
Keine alte GUI auf neue Commit-/Paketbytes übertragen. Historischer Source05-
Primärfehler weiterhin UNPROVEN; neuer GUI-PASS ist keine rückwirkende Ursache.

Gemeinsamer Produktfingerprint1320d938f4976b0647b5db970252edf48d792793860bad956acf59dee5a6c29b,
340Dateien; alte Source06-Testinputs578/Manifestc845ece7300cc5b047542fa456509e0fb61416d3cd2d7490deee637282e2155f.
Source06-ZIPcae5053dbf9dfb799776462ee37cbf1f981b9ed018765ddc617d28be387c808e,
EXE53027c4e8f514afe635da16f1951a024d921d5566c760210119f34c712cd6dd9.
Belege dist/rc171-partial-extraction-source06-20261022; nicht veröffentlichen.
Kein Tag/Pre-Release/lokaleRC171-Übergabe. Menschliche Windows-/Mac-/Excel-/
Numbers-/Finder-/TCC-/M2-/Enterprise-/VoiceOver-Abnahme USER_PENDING.

Ältere folgende Aktiv-/Vorbereitungsmeldungen sind historische Fortschritte;
dieser neue Endstand ersetzt widersprechende Angaben, keine alten FINALs ändern.


Neuester Quellenabschluss22.10.01:23UTC: enger Mapping-Metadatengegenfix und
Navigationsbadgefix fertig. Unabhängige tatsächliche Gegenreviews beider Deltas
ohne bestätigten Deltablocker; Main las alle sechs Produktionsdateien. Autor
62Mapping-/26Item-/17Review-/15Reconciliation-/37Contentfälle und66Worker-
Exportchecks PASS, ausdrücklich Sourceadapter/nichtNative. Main469Workspace
frisch PASS; gezielter Mainlauf zehn Gruppen PASS/Inputs unverändert bis01:24:30.627UTC.
578Test-/Scriptinputs mit Manifestc845ece7300cc5b047542fa456509e0fb61416d3cd2d7490deee637282e2155f.
Neue Produktbindung
1320d938f4976b0647b5db970252edf48d792793860bad956acf59dee5a6c29b/340.
Nur bestehende Metadatenadmission wird begrenzt abgewartet; Intent/CSV/Finish
einmal, beide Worker awaiten vor Release. Sync-History/Recovery und sämtliche
Guard-/ACK-/Schreib-/Retrykatalogpflichten bleiben. Noch kein neuer Commit/
Freeze/Paket/Release; frische gemeinsame Endgates und19Windows-GUI nötig.

Neuester Nachtcheckpoint22.10.01:12UTC: Diagnosepaket525e9df tatsächlich gebaut
und nativ geprüft. Der gleiche Wiederaufnahmeablauf mit zwei Normalneustarts,
gespeicherter OCR, Zielwechsel und Personenentscheidung stellte165ByteMD und
drei vertrauliche Zuordnungsdateien bereit. Keine neue Fünfminutenpause in dieser
Diagnose, kein voller GUI06-/Release-PASS. App normal geschlossen,89Originale
bytegleich. Historische Source05-Ursache bleibt ausdrücklich unbewiesen.
Separater kausaler echter Windows-Native-Nachweis: fremder logischer Controller
verhindert den synchronen Mapping-Metadatenread mit STANDALONE_BUSY; CSV fehlt,
Intent unverändert. Nach echter Freigabe/Childclose genau ein Commit erfolgreich.
Enger Async-Metadatengegenfix in Umsetzung, keine Wiederholung von CSV/Intent/
Finish und keine Guard-/ACK-/Retrykatalogänderung. Veralteter Navigationszähler
ebenfalls korrigiert (469Workspacefälle/11neue Gegenfälle); unabhängiger tatsächlicher
Gegenreview läuft. Kein Freeze/Release, dirty Quellen zunächst fertig prüfen.
Belege: dist/rc171-mapping-diagnostic01-20261022 und
dist/rc171-native-mapping-contention-20261022-01/attempt02/FINAL.json.

Neuere Diagnosequellen: neun rein beobachtende Mappingphasen bis Rust-Bundle,
keine Verarbeitungs-/Guard-/Retryänderung.26NeueCases/37Content und Altmapping
PASS, Main26/11Bridge/1Rustphase/Pfadtrennung/Macworkflowmodelle/ResultExport PASS;
unabhängiges tatsächliches Quellengegenlesen samt RAW-Vorgrenze abgeschlossen.
Nächster Schritt frischer gebundener Windows-Diagnosebuild und echte Reproduktion;
noch KEIN Gegenfix des ungeklärten GUI06-Primärfehlers, keine Releasefreigabe.

Source05/17d6bc1a995026ea6c9251441228f679ed1a3a24 NICHT freigabefähig.
Native298Rust/3ignored, Konverter30/67/37 und fünf Paketgates
PASS/stabil; beide Macjobs39697486477 SUCCESS. Headless221/288+0/11 ROT/stabil
an einem veralteten argumentlosen Testcaller; enger testseitiger Gegenfix grün.
Echte GUI01Defaultbereitstellung PASS, GUI06 nach gespeicherter OCR/Vertagen/zwei
Neustarts/Zielwechsel/Personenentscheidung FAIL: LOCAL_REVIEW_FAILED, privater
Mappingintent erhalten, keine öffentliche Ausgabe. Zwei unabhängige tatsächliche
Quellen-/Fixturegegenreviews bestätigen verlorenen Primärfehler im Mapping-Catch,
keine bewiesene ACL-/Root-/Hashursache. Alle Freezejobs beendet, eigene App normal
geschlossen,89Originale bytegleich; Quellen-Phasendiagnose und kausaler Fix laufen.
Keine alte GUI-/Mac-/Paketbelege auf neue Bytes übertragen, keine Releasefreigabe.

Neuester Quellenabschluss02:06: zwei reine Testharnessgegenfixes unabhängig am
tatsächlichen Vier-Dateien-Delta gegengelesen, kein Produktionsdelta. Voller
Sidecarlauf einschließlich acht Pipe-Negativen und separater tatsächlicher
Windows-CGuard-/Output-/Reopenloader PASS. Main51Lifecycle und Source05-Helfer-
Gegenfälle PASS. TEST_OWNED_PRECONDITION/TauriNOT_RUN ausdrücklich getrennt;
Nativeflag1/Guard/Schutzpflichten unverändert. ProduktFP weiterhin3c710393…/340;
577Inputs neuerManifest6d6123064f0742fab6abc1037acf15c9e4748352a08ebd1e15d4c8159fe2f4a9.
Neue gemeinsame Source05-Bindung, alle Endgates und echte Windows-GUI folgen;
alte Source04-FINALs bleiben rot, kein Release-PASS/keine Übergabe.

Neuester tatsächlicher Endbefund01:57: Source04/a5d4cec NICHT freigabefähig.
Native298Rust(3ignored)/NodeRust/Clippy/Release und reale30PDF67Worker37Office
PASS/stabil, aber Paketgate zweiteCGuardFixture ohne Initialreceipt ROT;
CoreREADY+Shutdown waren echt grün. Headless61/288+0/11ROT/stabil bei altem
Sidecar-Testcallback, der neueSEQ2 nicht kennt. Beides eng testseitig korrigieren,
keine Produktionspflicht lockern. Alle Jobs beendet; Mac39695475801 und beide
Jobs tatsächlich completed/cancelled. Source05-Neubindung/alle Endgates/GUI offen.

Neuestes Quellen-Gegenreview01:46: Recovery-Folgefix fertig,18nativeInitial/8configured/
Clippy und83JS-Provisionierungsfälle+Altregressionen grün. Unabhängige tatsächliche
Native- und JS-Produktionsgegenreviews ohne bestätigten Deltablocker. Main12/12
Recoverygruppen frisch PASS/Inputs unverändert23:44:21.526UTC, FP3c71039392b0b80c845114cd94d6e672fcc04a84810958077c83acdd5ff300c4/340,
577Tests-/Scripts Manifest57a0455ae62fee9162acdd3f4c42883bcfebf1709e99c7e67aed7575cc17444f.
Keine globale History-/Startup-Provisionierung oder Rebase alter Zielbindungen.
Neuer gemeinsamer Commit/Source04-Freeze und sämtliche Endgates/GUI folgen jetzt;
noch kein Release-PASS, kein geeigneter alter Source03-Kandidat.

Neuester Nachtstand01:37: enger nativer Windows-Initialausgabe-Fix implementiert,
13 echte Windows-Proben einschließlich breitem synthetischem Eltern-DACL und
Clippy PASS; Eltern-Owner/DACL/Settings unverändert, neue Kinder geschützt.
Unabhängiger Rust-Produktionsquellengegenreview ohne bestätigten Deltablocker.
Main15/15gezielte JS-Gruppen PASS/Inputs unverändert, 46Provisionierungsfälle;
kein GUI-/C-Guard-/Release-PASS daraus. Beide26erVokabulare kanonisch sortiert.
Frische Source04-Helfer/288+11Plan/101Macreceipts vorbereitet, MainHelpertests grün.
Gemeinsamer neuer Commit/FP/Endgates/GUI folgen erst nach JS-Gegenreview.
Keine Eltern-/Bestandsrechte reparieren, kein C-/ABI-/MacCorewechsel.
Nachfolgender unabhängiger JS-Gegenreview bestätigte P2 bei Wiederaufnahme alter
offener Läufe/Zielwechsel ohne neue Initialquittung. Main gegengelesen; enger
Recovery-Lifecycle-/Native-Outer-/Completion-Folgefix in Umsetzung, KEIN Freeze.
Readonly-History/Startup und fertige Arbeitskopien bleiben ohne neue Schreibpflicht.

Historischer Source03/8871b4d ist NICHT freigabefähig. WindowsNative,
30PDF/67Konverter/37Office und5Paketgates/Korpus100 grün, aber echte erste Windows-
GUI mit Defaultroot scheitert an OWNERSHIP_STORAGE_UNSAFE beim Bereitstellen.
Zwei unabhängige Reviews bestätigen neue Node-mkdir0700-Container mit unterWindows
breit geerbtem DACL; Guardkorrekt. Enger nativer Erstellungsfix für feste initiale
Ausgabecontainer in Umsetzung, keine Bestands-/Eltern-ACLreparatur und keine
Schutzlockerung. Separat Headless105/287+0/11 ROT/Inputs unverändert wegen
unsortiertem26erVokabular beim vollständigen Vertragsfixture. Beide Konstanten
kanonisch sortieren und Invariante ergänzen, keine Wirevalidatorlockerung.
Mac39688672064 gezielt completed/cancelled (ARMsuccess/Intelcancelled); alle lokalen
Source03-Jobs und eigeneGUI geschlossen. Erst danach Freeze beendet. Neue Quellen-
bindung und alle Endgates/GUI nötig. Profile/rote Belege/89Originale erhalten.
Details im aktuellen RC171-Releaseauftrag; kein RC171-Release/Tag/lokaleÜbergabe.

Veröffentlicht: **3.2.0-rc170**, gemeinsamer Windows-/Mac-Test-Pre-Release.
PPTX-Kommentare eng passiv zugelassen, sichere PDF-/OCR-Zeichenhygiene;
vorhandene PDF-Suchtexte erhalten. TXT-gleiches Excel und bearbeitbare fertige
Arbeitskopien ausRC169 beibehalten.
Technische Endgates und unabhängige tatsächliche Artefaktgegenreviews bestanden;
menschliche Desktop-/Excel-/Numbers-/Mac-Zielhostabnahme bleibt offen.
RC169, RC168, RC167, RC166 und frühere Pakete bleiben unverändert erhalten.

### Unveröffentlichter Quellnachtrag – PARTIAL-EXTRACTION-01

Best-effort-Teilkonvertierung für DOCX/XLSX/PPTX/PDF im gemeinsamen Windows-/Mac-
Code implementiert und mehrfach unabhängig gegengelesen. Nutzbare geprüfte
Abschnitte trotz einzelner Bild-/Part-/Seitenfehler behalten, feste Auslassungs-
hinweise; keine unsicheren Rohtextpräfixe, externen Abrufe oder leeren Erfolge.
Workerende/Eingabeübergabe müssen vor Teilübernahme bestätigt sein; Abbruch,
Isolations-/Protokoll-/Modell-/Policyfehler bleiben hart. Anonymisierung und
technische Veröffentlichungskontrollen weiter unverändert. Ganze Office-
Abschnitte unter unverändert8M einschließlich Ausgabeprojektion/Separatoren.
Source04-FreezeFPdf5dd5a67e74650b7608c42350bc9a60c4224b49cb43898e4081fad37f844bdf/339;
Gesamt-/Windows-Native-Endgates durch Nutzerunterbrechung unvollständig beendet;
kein vollständiger Source04-Endnachweis. Keine alten FINALs umdeuten.
Original-PPTX Source04 bereits PASS:61310 native Zeichen exakt erhalten,
61723 insgesamt, Einschränkungen ausdrücklich ausgewiesen, Original bytegleich.
Am22.10. neuer expliziter Releaseauftrag RC171: Prüfungen abschließen, Windows
und beide Macs aus gleichem abschließendem Appcommit bauen, GitHub-Pre-Release
und Windows-ZIP lokal mit Testplan. Neuer ausdrücklicher Nachtauftrag ergänzt
native Windows-Desktoptests durch den Hauptagenten an eigenem gebundenem Paket,
isoliertem Profil und synthetischen Daten; menschliche Abnahme bleibt USER_PENDING.
Zusätzlicher risikobasierter Funktionsreview ohne ungefragte Featureausweitung;
native Mac-Endgates neuer Bytes noch offen. RC170 unverändert erhalten.
[Releaseauftrag](../acceptance/RC171_SHARED_RELEASE_20261022.md),
[Plan und Grenzen](../acceptance/DOCUMENT_EXTRACTION_ARTIFACTS_20261021.md).

Source01/36eb64e: WindowsNative280Rust/Node-Rust/Clippy/Release grün, tatsächliche
Konverterkampagne rot an frühem Timeout/Input-EOF, Officegruppe nicht gelaufen;
Headless gezielt gestoppt und Macconsumer39684655804 tatsächlich cancelled.
Kein geeignetes Paket oder Gesamt-PASS. Separater echter Windows1MB/1ms-Gegenfall
belegt die Fehlerklasse. Enger EOF/EPIPE/Streamclosed-nach-Timeout-Fix unabhängig
nativ gegengeprüft,42Checkpointfälle grün; harte Eingabe-/Protokoll-/Cancel- und
Terminierungsbindungen unverändert. Neuer Source02-Freeze mit frischen Endgates.

Source02/a418483/FP21efd742…: WindowsNative5/Konverter30+67+37/Paket5+100Korpus
grün, Inputs unverändert. ARM-Mac scheitert an alter Cleanup-Quellregex statt
neuem bestätigtem Teiltextpfad; kein Produktcrash belegt, spätere Macgates fehlen.
Übrige Freezejobs vor Testfix gezielt gestoppt/cancelled und Endstatus bestätigt.
Neue Source03-Tests/Pakete nötig, keine ältere ZIP umetikettieren.19GUIbereiche
mit89synthetischen Eingaben vorbereitet, noch kein App-/Desktop-PASS.

### Veröffentlicht – RC170 gemeinsamer Test-Pre-Release (21.10.2026)

Windows-x64 und macOS ARM64/Intel ausAppcommitab05612443ccf2914f4170b56d88f636c39c742f,
FP94c392156dc1d21094d1bd0c6e1b7653756eefcd7cb94b745fc0e9cb603358db/338.
285/285+11/11,Windows280Rust(3ignoriert)/Node-Rust/5Paketgates und beide nativen
Macjobs39636489410 sowie unabhängige tatsächliche Archivgegenreviews bestanden.
20Remoteassets vor/nach Publikation frisch gehasht,Tagquelle/PreReleaseflag geprüft.
Windows lokalRC170 mit14Fall-Testplan und Testdaten. Keine Main-Integration,
Desktopsteuerung oder Apple-Zertifizierung; menschliche Abnahme USER_PENDING.
[Aktueller gemeinsamer Auftrag](../acceptance/RC170_SHARED_RELEASE_20261021.md).

### Historischer Quellvorabstand – Dokumentextraktion nach RC169 (21.10.2026)

Moderne interne PPTX-Folienkommentare eng passiv zugelassen; nicht-textuelle
PDF-/OCR-Extraktionszeichen vor Kontaktpositionen/Hashes bereinigt. Nutzerwahl
„Suchtexte erhalten“: sämtliche vorhandenen PDF-TextItems bleiben Grundlage,
auch unsichtbare Such-/Barrierefreiheitstexte. Renderbelege berechtigen nur zur
exakten positionsbezogenen OCR-Dopplungsentfernung, nicht zum Löschen nativer
Texte. Ohne OCR kein zusätzlicher Rasterprüflauf. Kein Sprachzeichenfilter,
keine Änderung bestehender Ergebnisse. Windows-Konverter67/67 und Office/OCR31/31
mit unveränderten Inputs sowie originale PPTX/PDF mit/ohne OCR bestanden;
mehrdeutige Artefakte bewusst behalten, keine vollständige Artefaktfreiheit.
FP1a09bf04d7cc198e004437847df90cf157ecddd7f7890331f6e5ccfe4a6e7be6/338.
Unabhängiger abschließender Quellengegenreview ohne bestätigten Deltablocker.
Keine Gesamtregression, native Mac- oder GUI-Abnahme dieser Änderungen behauptet.
RC169 blieb unverändert; zu diesem historischen Vorabstand noch keine neue
Version gebaut oder veröffentlicht. Aktueller RC170-Abschluss steht darüber.
[Arbeitsauftrag/Nachweise](../acceptance/DOCUMENT_EXTRACTION_ARTIFACTS_20261021.md).

### Abschluss – RC169 TXT-gleiche Excel-Zuordnung und bearbeitbare Ergebnisse

Nutzer bestätigt am20.10.: erstes Blatt Zuordnungen mit Pseudonym/Typ/
Originalwert(e)/Vorkommen/Datei. Genau eine Zeile pro belegtem TXT-Eintrag,
Häufigkeit nicht je Schreibvariante vervielfachen oder über Dokumente hinweg
aus gleichlautenden Markern herleiten. Beide Formate verwenden dieselbe
validierte strukturierte Overview, kein TXT-Neuparsen. Bestehende technische
Übersicht/Detailblätter dahinter, alte gebundene Workbooks unverändert. Neue
bewusste Stände erhalten die neue Darstellung; keine Reparatur beim Lesen.
Unabhängige Quellen-/Workbook-/Kompatibilitätsgegenreviews und neue technische
Windows-/ARM64-/Intel-Endgates vor neuer Testübergabe. Desktoptests ausschließlich
bei Nutzer/Kollegen. Keine Automation, neue Coreproducer oder Apple-Zertifizierung.
[Auftrag und Nachweisplan](../acceptance/RC169_WORKBOOK_MAPPING_20261020.md).
Zusatzauftrag: fertig bereitgestellte Ergebnisdateien sind bearbeitbare öffentliche
Arbeitskopien. Konkreter RC168-Lauf14c09da8: alle7Hashesgleich, Zielordnergleich,
keineExtras, nurTXT/XLSXctimeabweichend. Ordneröffner künftig Abschluss-/Ordner-
bindung ohne öffentliche Blatt-I/O; private Belege/Pending/ACK weiter streng.
Neue App-Korrektur aus privater Basis in neuen Ordner, keine externe Adoption/
Überschreibung. Fehlender/ersetzter Ordner neutral statt Produktabbruch.
Gezielte Workbook-/TXT-/JS-/UI-/Rust- und reale Node/Rust-Pipe-Gegenfälle grün;
unabhängige Gegenreviews fanden vor Freeze drei Anschlusslücken, eng behoben und
erneut gegengelesen. Die nachstehenden Vorabstände bleiben historische Belege;
kein menschlicher Desktop-PASS daraus.
Source01/e2b9e665 lokal285/285+11/11, Windows280Rust(3ignoriert)/Node-Rust/
Clippy/Release/Paket5/Korpus100 grün mit unveränderten Inputs. ARMconsumer
grün. Intelverbrauchte nachweislich das45Minuten-CI-Jobbudget während weiter
erfolgreicher Paketgates; kein belegter Produktabsturz. Nur äußeres CI-Budget
auf75Minuten, Produktions-/Testdeadlines unverändert. Neuer gemeinsamer
Source02-Quellenfreeze und neue vollständige Endgates/Pakete deshalb erforderlich.
Source02 jetzt tatsächlich abgeschlossen: App-/Tagcommit8f21b55a41fb63ab62f92d198ec8f108ab8164ad,
FP77937b239fd35cbc80b7c2037d5d597be007625997815b44e35876fc1d4bd11c/336.
285/285+11/11, Windows280Rust(3ignoriert)/Clippy/Node-Rust/Release/Paket5/
Korpus100 und beide Macjobs39461104366 grün, Inputs unverändert. Je271MacRust/
3ignoriert/89Generationen/20Companion/47Workbook/15TXT und Core/App/ZIP/DMG.
Release418691555 veröffentlicht mit20vor/nach Publikation frisch gehashten
Assets, gleicher Tagquelle/IDs; Windows lokalRC169 mit18Dateien/Testplan und
drei unveränderten Testdaten-ZIPs. Keine Desktopautomation, neue Automation,
Main-Integration oder Apple-Zertifizierung. Erstes XLSX-Blatt und manuelle
Arbeitskopien samt Neustart ausdrücklich in der offenen Nutzerabnahme.
[Abschluss und genaue Grenzen](../acceptance/RC169_SHARED_RELEASE_20261020.md).

### Historischer Abschluss – RC168 exakte Nachbearbeitung und echte XLSX-Zuordnung

Der Nutzer hat den vollständigen Plan zur Umsetzung und neuen Windows-/Mac-
Testübergabe freigegeben. Zuerst TEXT-POSITIONS-01 (CRLF/UTF16), danach klare
Nachbearbeitungszustände und drei feste vertrauliche Begleitdateien einschließlich
neutral benannter TXT und echter XLSX. Alte /1-/2-Ergebnisse und unterbrochene
Aufträge unverändert erhalten. Desktoptests führen ausschließlich die Nutzer
aus; keine neue Automation. Vorhandene statische Mac-Cores bleiben gepinnt,
keine Developer-ID/Notarisierung und keine Abschaltung von OS-Schutzfunktionen.
Positions-/UI-/Workbook-/Kompatibilitätsgegenfälle grün, einschließlich eines
neu bestätigten und vor dem Freeze behobenen alten Fundstellenseiten-Callbacks.
Source01: Native275Rust/3ignoriert/Clippy/Release und Paket5/Korpus100 grün,
Headless nach148/285 rot wegen fehlendem Workbookeintrag in exakter Testliste.
Enger unabhängig geprüfter Testfix gezielt grün, kein Produktdelta. ARMconsumer
grün, Intel gezielt abgebrochen; keine Freigabe. Neue gemeinsame Source02-
Endgates und neue Pakete erforderlich, keine alten Belege umetikettieren.
Source02:285/285 regulär+8/11Extras, insgesamt rot am veralteten Browserorakel
für den alten Zwei-Klick-Maskierflow. Zwei unabhängige Reviews bestätigen den
Testwiderspruch; kein neues Produktdelta nötig. Native/Paket und ARM grün,
Intel gezielt abgebrochen. Strikter Browsertestersatz durch Autor und Main
vollständig grün, final unabhängig gegengelesen; Produktionsfingerprint unverändert.
Source03 neu vollständig bestanden:285/285+11/11, Windows275Rust/3ignoriert/
Clippy/Release/Paket5/Korpus100 ohne Fehler; sämtliche336Produkt-/572Testinputs
unverändert. App-/Tagcommit `0049513a9ba661bee4190a6677bb3ddffef461a9`, FP
`48ba2fa729f2ac59cc4d47bc57bf6633c580b8316fe330fadeccf9a6064224e3`.
Macrun39401647855 beide erfolgreich, je266Rust/3ignoriert/70Generationen/
20Companion/34Workbookfälle und native Core-/App-/ZIP-/DMG-Gates. Tatsächliche
Windows-/ARM-/Intel-Artefakte und Übergabe unabhängig gegengelesen. Release
418271744 mit20Assets vor und nach Veröffentlichung frisch heruntergeladen/
gehasht; gleicheIDs und Tagquelle bestätigt. Windows create-only lokal unter
`Software DataSecure/RC168`, Testplan und drei unveränderte Testdatenbeilagen.
Keine Desktopautomation, neue Automation, Main-Integration oder Apple-
Zertifizierung. Workbook-Anzeige in Excel/Numbers bleibt Nutzerabnahme;
isolierte Readergrenzen sind dokumentiert, keine native Gleichheit behauptet.
Zuordnungen nur ansehen, Office vor erneutem Abgleich schließen; bearbeitete
Kopien außerhalb des ganzen Ergebnisordners weiterhin vertraulich behandeln.
[Abschluss und genaue Grenzen](../acceptance/RC168_SHARED_RELEASE_20261020.md).
[Plan, revalidierte Quellen und Ablaufverträge](../acceptance/RC168_REVIEW_CORRECTION_AND_WORKBOOK_20261020.md).

### Historischer Abschluss – RC167 / RESULT-COMPANIONS-01

Beide Zuordnungen des gemeldeten Windowslaufs sind intern vorhanden, fehlen
aber im geöffneten Ergebnisordner. Der Nutzer verlangt jetzt ausdrücklich
zwei Dateien unter `Vertraulich` im jeweiligen Ergebnisstand. Gemeinsamer
Windows-/Mac-Quellfix umgesetzt und unabhängig gegengelesen; gezielte16Companion-,
65Generationen-/65Async-Prüfungen,265Rust/3ignoriert/Clippy und echter
Node→Rust-Pfad beider Betriebsarten bestanden. Neue native ACL-/Nullgrößen-
und Async-Admission-Deltas kausal revalidiert. Neue Pakete veröffentlicht aus
App-/Tagcommit `84df81c3c935cca6447ad05686c3f43416aabdb6`, Build `84df81c3`,
Fingerprint `71aa639ee12adc28980d27f3ff311e59ea23549148293a2488d215fde9fe5418`/334.
Source04:284/284+10/10, Windows265Rust/3ignoriert/Clippy/Release/Paket5,
100/100Dateien/0Fehler, alle570Test-/Scriptinputs unverändert. Beide nativen
Macjobs39335666200 erfolgreich: je256Rust/3ignoriert,68Generationen-/16Companion-
Fälle, Node→Rust/Core/Guard/Worker/App/Konverter/ZIP/DMG. Tatsächliche Archive
und finale Übergabe unabhängig gegengelesen. Release417844567 als
[RC167](https://github.com/renepuhlmannarbeit/msg_gbh_DataSecure/releases/tag/v3.2.0-rc167)
veröffentlicht;20Assets vor/nach Veröffentlichung frisch gehasht, gleicheIDs
und Tagquelle bestätigt. Windows lokal `Software DataSecure/RC167` mit Testplan,
offenen zehn Nutzerfällen und drei unveränderten Testdatenbeilagen.
Desktopabnahme bleibt ausdrücklich beim Nutzer. Keine neue Automation.
Die frühere Markdown-only-Inventarentscheidung wird für neue Anonymisierungsläufe
versioniert erweitert, nicht durch ungeprüfte nachträgliche Kopien umgangen.
Alte `/1`-Ordner bleiben unverändert lesbar. Neue Korrekturgenerationen müssen
die Zuordnungen an ihre eigenen aktuellen Inhalte und Dateinamen binden.
Vertraulich enthält Originalangaben: nicht weitergeben oder hochladen. Physische
Mac-/Finder-/TCC-/M2-/Enterprise-/VoiceOver-/macOS13.5/26-Abnahme offen. Kein
Developer-ID-/Notarisierungs- oder pauschaler Lauffähigkeitsnachweis. Branch/Tag
gepusht, keine Main-Integration. [Exakter Abschluss](../acceptance/RC167_SHARED_RELEASE_20261020.md).
Nachfolgende reine Dokumentation ändert keine App-/Test-/Paket-/Tagbindung.

### Historischer Abschluss – RC166 direkt bereitgestellte Ergebnisse

[RC166](https://github.com/renepuhlmannarbeit/msg_gbh_DataSecure/releases/tag/v3.2.0-rc166)
bindet Windows x64 und macOS ARM64/Intel an App-/Tagcommit
`e04d32cff603597ce3d8c982e94154bb00f534fb`, Build `e04d32cf`, Fingerprint
`741e69e3f76981431f96408a7b19338820b722f11533fc234151aff2f786a9a7`/333.
Nach notwendigen OCR-/Fundstellenprüfungen direkt Ergebnisordner öffnen, keine
zweite Dokumentauswahl/Freigabe/Exportbestätigung. Optionale Korrekturen werden
als vollständiger neuer Stand bereitgestellt; Zuordnungen getrennt privat,
technische Schutzprüfungen erhalten. Alle gesammelten RC166-UX-Punkte und die
separate Large-Beilage umgesetzt; keine bestätigten weiteren Implementierungs-
blocker aus den begrenzten Quellen-/Artefaktgegenreviews.

283/283+10/10 Headless, Windows Prepare/Clippy/253Rusttests (3ignoriert)/Release,
5Paketgates/100Dateienkorpus bestanden, sämtliche Inputs unverändert. Beide
Macjobs39317346697 erfolgreich, je243Rusttests (3ignoriert),8echte Racefälle,
Default/5→/6 ohne Picker, direkte Ergebnisse/Generationen/Guard/Worker/IPC/
App/Konverter/ZIP/DMG. Tatsächliche Pakete unabhängig bytegebunden gegengelesen.
20Assets im Draft und veröffentlicht frisch heruntergeladen/gehasht, gleiche
AssetIDs und Tagquelle bestätigt. Windows lokal mit aktuellem Testplan/Testdaten
unter `Software DataSecure/RC166-R2`; alter `RC166`-Ordner nicht umetikettiert.
Nachweise/Primärfehler bleiben unter `dist/rc166-direct-results-source10-20261019`.

Offen: alle10menschlichen Desktopfälle, tatsächliche Mac-/Finder-/TCC-/M2-/
Enterprise-/VoiceOver-/macOS26-Abnahme. Historische Source07-Default-/Manifest-
Ursachen und genaue Source09-native Schedulingfolge nicht rückwirkend bewiesen.
Keine Desktopbedienung, Automation, DeveloperID/Notarisierung oder Abschaltung
von OS-Schutzfunktionen. Diese nachfolgende reine Dokumentation ändert keine
eingefrorenen Paket-/Test-/Tagbindungen. Main-Integration nicht Teil dieser
RC166-Übergabe; Branch/Tag sind gepusht.

### Historische Entwicklung nach weiterem Nutzertest – RC166

Source09/568ebd31c03a9085826a5f3ee7732a75a40ba431 bleibt ungeeignet:
Windows253Rusttests (3ignoriert)/Clippy/Release und Paket5/100Dateienkorpus
bestanden, Inputs unverändert. Intel118272203714 in39314446190 meldete im
OCR-an-Readinessschritt RESULT_PUBLICATION_CONFLICT. Konkrete native Ursache
nicht aufgezeichnet; der nachfolgende Teardownfehler bleibt ebenfalls erhalten.
Ein separater echter Produktionschild-Gegenfall beweist einen neuen Quellrace:
der strikte Initialreader liest zwischen lstat(A) und atomarer Writerpublikation/
open(B). Daraus wird ein falscher Bereitstellungskonflikt trotz gültigem Owner,
Purpose, Elternordner und exakter Ergebnisbytes. Nur der lesende Initialzugriff
und der private Ledger-Zweitread erhalten den bestehenden gebundenen Snapshot-
Vertrag; Mutationsreader und Schutzprüfungen bleiben strikt. Keine pauschale
Konflikt/Pending-Umdeutung oder äußere Wiederholung. Quelle gegengeprüft; neue
gezielte Gegenfälle und ein gemeinsamer Source10-Endlauf werden benötigt.
Headless nach70Dateien bewusst beendet, ARM gezielt cancelled; alle Source09-
Freezejobs waren vor Liveänderungen geschlossen. Kein Source09-Snapshot/Release.
Der unveränderte echte Quellgegenfall besteht nach dem engen Fix:2Opens/2Closes,
gültige neue Bindung statt Konflikt. Mutierendes readRecord bleibt bytegleich
(LF-Hash62e5ce7e…f36f4c1). Windows34Snapshot-Negativen,2echte Racefälle
(6POSIX-Fälle ausdrücklich nicht ausgeführt),15Initialwriter-,53Generationen-
und51Asyncprüfungen bestanden. Test-only Beobachtung ergänzt den tatsächlichen
synchronen Initialreader, feste neue Phasen/Codes und Fehlerfakten;27Observer-
plus8RAM-Gegenfälle grün, unveränderte128/64Ereignis- und8Ringpunktgrenzen.
Keine neuen Produkt-I/O-Aufrufe oder Friständerungen. Unabhängiger finaler
Produkt-/Negativquellenreview ohne bestätigten Deltablocker; Source10 muss
Windows und beide Macs neu aus demselben Appcommit binden.

Source08/`439b446f3a0dae1270ee6d3a518fae6f8507c4db` ist ebenfalls kein
Freigabestand: Windows252Rusttests (3ignoriert), Clippy/Release und fünf
Paketgates bestanden mit unveränderten Inputs. ARM118264213145 in39312131308
empfing die richtige Antwort, scheiterte aber an einer ungültigen Zeitannahme
im Heartbeattest. Eine bereits verfügbare Antwort braucht keinen Heartbeat;
welche native Schedulingfolge eintrat, ist nicht protokolliert. Der neue
deterministische Test lässt die Antwort erst im echten Progresscallback zu
und verlangt exakt einen Heartbeat; ein separater vorgefüllter Kanal verlangt
null. Produktionsintervall, Deadline und Empfangscode bleiben unverändert.
Zwei gezielte echte Rusttests bestanden. Main und unabhängiger tatsächlicher
Quellengegenreview bestätigen die Testvertragskorrektur, keinen Produktfix.
Headless wurde nach59Dateien gezielt beendet, Intel gezielt abgebrochen;
alle Source08-Jobs waren vor der Änderung beendet. Alte Belege bleiben erhalten.
Der neue gemeinsame Source09 muss alle Endgates erneut durchlaufen. Die zwei
historischen Source07-Verweigerungsursachen bleiben ausdrücklich ungeklärt.

Neuer Source07-Gegenlauf auf `85c0b1c478d751966e8ca1ca5127f7f5ae3038b4`
ist nicht freigabefähig:220/282Headlessdateien bestanden, danach native
Erstordneradmission mit `AI_EXPORT_CONFIGURATION_REQUIRED` verweigert;
Inputs unverändert. Die Ursache bleibt am realen Node/Rustpfad ungeklärt,
nicht als veraltete Fixture erklärt. Zwölf frische Erstinstallationen und
der komplette fokussierte Nativeexportlauf bestanden danach mit unveränderten
Inputs. Neue feste native Fehlerphasen beobachten die ursprünglichen Fehler,
ohne Admission-/ACL-/Identitätslockerung oder Retry. Der Testabschluss ist
jetzt integriert an dieselbe monotone180s-Frist gebunden; fehlendes Exit/Close
bleibt unbestätigt/FAIL, kein erfundener Join. Neue Gegenfälle sind kanonisch
und im Mac-Consumer registriert. Windows250Rust/Clippy/Release,
fünfPaketgates und100Dateienkorpus bestanden. Intel39303497549/118234561581
bestand alle nativen App-/ZIP-/DMG-Gates; ARM118234561544 scheiterte zuvor
beim Manifestvergleich vor dem Schreibzugriff. Das abweichende Statfeld und
die Ursache sind noch unbewiesen. Ein enges geschlossenes Diagnosedelta
erhält beide ursprünglichen Vergleiche ohne Retry/Statadoption;63Layoutfälle
inklusive51Quellenmodelle bestanden. Das ist kein nativer ARM-Fixnachweis.
Vor neuer Übergabe sind ein gemeinsamer neuer Freeze und frische Endgates
erforderlich; keine Übernahme alter ZIPs oder behauptete Desktopabnahme.

Die direkte Ergebnisbereitstellung ist implementiert; neue gemeinsame
Endgates folgen als Source06. Source05 bleibt ungeeignet: Diagnosekatalogtest
überschritt die unveränderte300er-Retention und ARM-ZIP-Smoke erwartete den
alten Fehlercode statt exakt LEDGER_MISSING. Reine Testkorrekturen, kein
Produktcap-/Fallbackwechsel. Zusätzlich P2-Finderkompatibilität eng korrigiert:
nur öffentliche neue macOS-Results tolerieren reguläre begrenzte `.DS_Store`, ohne
deren Inhalt zu prüfen/übernehmen. Private Stage/Legacy und MD-Bindungen bleiben
strikt. Windows verweigert diese zusätzlichen Dateien weiter, da Node dort
nicht alle Reparse-Arten unterscheiden kann; keine automatische Bereinigung.
Windows/Mac-Desktopabnahme weiter ausschließlich durch Nutzer/Kollegen.

Neuer verbindlicher Zusatzauftrag: normale Dokumentauswahl/Freigabe/Export nach
dem Lauf entfällt. Notwendige OCR-/Fundstellenprüfungen bleiben; fertige Dateien
und optionale Korrekturen werden technisch gebunden bereitgestellt. Neue
immutable Ergebnisgenerationen statt generischem Überschreiben; vertrauliche
Zuordnungen getrennt. Source02/76078347 ist vollständig geprüft, aber wegen
dieses neuen Auftrags kein vereinfachter Releasekandidat. Der alte lokale
`RC166`-Ordner und alle Belege bleiben erhalten. Neue vollständige Quellen-/
Paketnachweise folgen. [Vertrag](../acceptance/RC166_DIRECT_RESULTS_20261019.md).

Der Nutzer hat alle gesammelten Nachbesserungen und neue Testversionen für
Windows x64 sowie macOS ARM64/Intel aus gleichem Appstand beauftragt. Keine
Desktopbedienung durch Agenten; Nutzer und Kollege übernehmen die praktische
Abnahme. OCR-Ordnerlabels, gemeinsame Markdown-Laufdetails, verständliche
Entscheidungswahl, stabilere Hintergrundanzeige, separates Large-Testdatenpaket
und Korrektur der formalen Dokumentbindung werden vor frischen Quellen-/
Native-/Paketnachweisen zusammengeführt. Gezielte Workspace419/419 und
Reviewfrontend67/67 sowie die Headless-Designmatrizen sind grün; noch keine
eingefrorenen RC166-Paket-/Release-PASS. Der aktuelle Gesamtauftrag und die
Nachweisgrenzen stehen in [RC166-Umsetzung](../acceptance/RC166_BACKLOG_IMPLEMENTATION_20261019.md).
Die Personenentscheidung ist im Produktionscode weiterhin vorhanden: geführte
erkannte Mehrdeutigkeiten werden lokal vorgelegt, automatisch maskiert wird
nur mit ausdrücklicher gespeicherter Policy. Der anderswo beobachtete Lauf
ist ohne dessen konkrete Daten nicht rückwirkend erklärt.

### Historischer Zwischenstand: OCR-Quelländerung vor RC166-Auftrag,19.10.2026

UX-OCR-FOLDER-01: Gemeinsame Windows-/Mac-Dateiauswahl zeigt bekannte verfügbare
OCR-Dateien zusätzlich neben der Katalog- und jeweiligen Ordneranzahl an,
einschließlich aller Unterordner und bei zugeklapptem Inhalt. Zählung unabhängig
von Auswahl/OCR-Einwilligung, ohne Zusatzscan oder neue Erkennungsbehauptung für
PDF-/Office-Inhalte. Vorhandene Dateilabels und technische Prüfungen unverändert.
Workspace389/389 und vier angrenzende Suiten grün; vollständige Headless-
Designmatrix samt OCR-/Tastatur-/Axe-/320–1280px-Reflowprüfung bestanden,
unabhängiges tatsächliches Quellengegenlesen ohne bestätigten Deltablocker.
Damals kein neuer Build/Release, keine Versionsanhebung oder Desktopbedienung.
Nutzer testet veröffentlichte RC165 weiter; sichtbare Abnahme dieses neuen
Labels benötigt ein neues Paket. Der damals separat bestätigte main-CI-
Dokumentbindungsfehler ist inzwischen quellseitig korrigiert; der nächste
Remote-CI-Nachweis bleibt getrennt zu prüfen. Status und Belege in `BACKLOG.md`.

### Neuester verbindlicher Stand – RC165 veröffentlicht,19.10.2026

[RC165](https://github.com/renepuhlmannarbeit/msg_gbh_DataSecure/releases/tag/v3.2.0-rc165),
App-/Tagcommit `973274f17cda46bb66621d956af2cbc96e2272e3`, Build `973274f1`,
Produktfingerprint `080ce0b2edeadc89e336a361a3e41a9649badf0ca163ec9cf3219e19c9690dfe`/332.
280/280+10/10, Windows Native/Clippy/232Rusttests (3 ignoriert)/Release und fünf
Paketgates grün, sämtliche Inputs unverändert. Beide Mac-Consumer39256845033
und tatsächliche ARM-/Intel-Paket-/Loggegenreviews erfolgreich. 18Releaseassets
remote erneut heruntergeladen/gehasht, gleiche AssetIDs nach Veröffentlichung,
Pre-Release/nichtDraft und genauer Tagcommit bestätigt. Windows lokal mit Testplan
und synthetischen Daten unter `Software DataSecure/RC165`, kein Desktopstart.

Freigabe und Export im normalen Weg gemeinsam bestätigt; Vorschau bleibt lesend,
technische Schutzprüfungen und optionale Freigabeverwaltung bleiben erhalten.
Defaultordner-Erstellung und nativer Erstexport ohne Picker auf Windows und
beiden Mac-Runnern bestanden; gespeicherter Root/ACK in neuer Serviceinstanz,
keine Behauptung tatsächlicher TCC-/Finder-/OS-Neustartabnahme. Ergebnisaktion
und Copy konsistent; Snapshotreload eng klassifiziert, keine generische Retrylockerung.

Offen bleiben die zehn Nutzer-Desktopfälle sowie die tatsächliche Mac-/M2-/
Finder-/TCC-/Enterprise-/VoiceOver-/macOS26-Abnahme. Keine Developer ID oder
Notarisierung, keine globale Schutzabschaltung, keine Automation. Nachweise:
[Releasevertrag](../RELEASE.md), `dist/rc165-usability-source06-20261019`.
Die anschließenden Entwicklungs-/RC164-Nachtstände sind historische Belege;
dieser Dokumentationsnachtrag verändert den eingefrorenen Releasecommit nicht.

### Historische Entwicklung – gemeinsame Bedienvereinfachung nach RC164

19.10.2026, `codex/standalone-export-usability`: gemeinsamer Freigabe-/Exportklick,
lesende Vorschau, sichere Übernahme vorhandener Ergebnisordner und konsistente
primäre Ordneraktion implementiert. Bestätigter Review-ACK bleibt bei kurzzeitig
belegter nachfolgender Statuslesung bestätigt. Gescheiterter Neuabgleich
neutralisiert auch die Verlaufszeile, ohne Ordneraktionen zu verändern.
Mehrere unabhängige KI-Quellenreviews durchgeführt; zwei dabei gefundene
Configwriter-/Parentbindungslücken und ein P3-Anzeigefehler eng korrigiert und
erneut gegengelesen. Kein neuer Mac-/Windows-Paket-PASS aus alten RC164-Belegen.

Keine Developer-ID, Notarisierung oder Apple-Einreichung. Statischer eigener
Mac-Core und lokales Ad-hoc-Sealing bleiben unverändert; keine Gatekeeper-,
Hardened-Runtime- oder Library-Validation-Abschaltung. Ein gespeicherter Pfad
erteilt keine OS-Zugriffsrechte. Neue Mac-Pakete/CI und Nutzer-Desktoptests des
neuen Standes bleiben separat nachzuweisen. Kein Agenten-Desktopzugriff.
Detailvertrag, Diagramme und gezielter Testplan:
[Standalone-Exportvereinfachung](../acceptance/STANDALONE_EXPORT_USABILITY_20261019.md).
Die einzige aktive Arbeitsliste bleibt `BACKLOG.md`.

RC165-Source02/ca587b25: Windows Native/Clippy/232 Rusttests (3 ignoriert) und
fünf Paketgates grün, Inputs unverändert. Headless rot nach59/280 wegen kausal
belegter PID-Wiederverwendung im Testteardown; ARM-Consumer rot wegen eines
falschen Inhaltszählorakels im Unix-Test. Testfixes implementiert/gegengelesen,
59 gezielte Integrityfälle grün. Keine Produktlockerung, kein RC165-Release.
Frischer gemeinsamer Commit und vollständige Windows-/Mac-Endbelege folgen.
Alte rote Nachweise und der fremde Edgeprozess bleiben unangetastet.

Nachfolgend Source03/66f20543: Native und fünf Windows-Paketgates grün,
Headless durch Nutzerneustart ohne FINAL unterbrochen. Neuer ARM-Snapshot-
Lesefehler im echten Mac-Consumer; historisches IO-Timing nicht bewiesen.
Enger read-only Reload für zwei weitere atomare Publikationsfenster implementiert,
26 Bound-/22 Snapshotgegenfälle grün. Standardordnerhypothese am RC164-Code
bestätigt: /2 wurde ohne native Exportbindung gespeichert; RC165 richtet sie
beim expliziten Erstexport sicher ein. Zusätzlicher echter Windows-Node/Rust-
Defaultordnertest ohne Picker bestanden, neue Service-/Storeinstanz geprüft.
Keine RC165-Veröffentlichung vor neuen gemeinsamen Endgates. Nutzer bedient UI.

Source04/02ba2a1: Windows-Native232Rust/3ignored und fünf Paketgates PASS,
Inputs unverändert; Headless158/280 ROT an UML-Absatzreihenfolge, rein
dokumentarisch korrigiert und24Manifestfälle wieder grün. ARM bestand alle drei
echten atomaren Publisherphasen, danach weiterhin Export-Snapshotfehler im
Source-Sidecar; genaue historische IO-Phase unbewiesen. Isolierter testseitiger
ARM-Diagnoselauf39252050991 reproduzierte ihn nicht und wurde nach grünen
Sourceverträgen gezielt beendet. Separater kontrollierter vierter Publisherfall
reproduziert den Postread-fstat/Named-lstat-Fehler auf ARM in39253339590.
Fresh-Held-/Sticky-Failure-Korrektur jetzt produktiv übernommen; Schema-/Owner-/
Purpose-, Parent-, Close- und Drei-Versuchsgrenzen bleiben erhalten. Frische
gemeinsame Gesamt-/Native-/Paketgates folgen; keine neue Freigabe, kein RC165-
Release. Genauer Stand im Exportvereinfachungsnachweis.

Source05/d480b8f: neue vierte echte Publisherphase auf ARM64 UNDIntelPASS,
WindowsNative232Rust/3ignored und fünfPaketgatesPASS, Inputs unverändert.
Wegen drei zuletzt am UI-Quelltext bestätigter alter Pflichtfreigabehinweise
HeadlessbeiDatei60 und beideMacjobs gezielt angehalten; kein Gesamt-PASS.
Nur diese drei Copytexte korrigiert und mit lokalisierten HTML-/tatsächlich
gerenderten VM-Verlaufsregressionen abgesichert. Ziel bleibt gemeinsame neue
Endprüfung und RC165-Übergabe, Nutzer bedient Desktop; kein Zeitauftrag.

### Historischer Abschluss – RC164-Veröffentlichung 19.10.2026

[RC164-Pre-Release](https://github.com/renepuhlmannarbeit/msg_gbh_DataSecure/releases/tag/v3.2.0-rc164)
aus Appcommit `95f30181fdaf2494b0ff53c4cd2e7b97bf834990`, Build `95f30181`;
Produktfingerprint `cbd2175dc131e4edf63247a52dea8b9b4b2aae7355daf9388745312fa5f28b2d`/332.
Windows x64 und beide Mac-Architekturen verwenden diesen gemeinsamen Appstand.
Final11: 279/279+10/10, Windows Native/Clippy/229 Rusttests (3 ignoriert)/Release
und fünf Paketgates grün, Inputs unverändert. Beide nativen Mac-Consumer in
Run39223015403 erfolgreich, reale Artefakt-/Loggegenreviews abgeschlossen.
18 veröffentlichte Assets erneut heruntergeladen/gehasht; Tagcommit und
Pre-Release/nicht Draft bestätigt. Windows zusätzlich lokal mit Testplan und
synthetischen Daten unter `Software DataSecure/RC164` ausgeliefert.

Alle zehn Windows-Desktop-Abschlusstests sind ausdrücklich Nutzeraufgabe;
keine weitere Agenten-Desktopbedienung oder Appstarts. Praktischer Mac-/M2-
Test durch den Kollegen; Finder/TCC/Enterprise/VoiceOver/macOS26 nicht
abgenommen. Keine Developer ID/Notarisierung oder globale Schutzabschaltung.
Aktueller Auftrag bleibt im Chat, geplanter Nachtauftrag wurde auf ausdrücklichen
Nutzerwunsch zum Löschen aufgerufen (App: bereits nicht vorhanden).
Prüfsummen und Grenzen in [RELEASE.md](../RELEASE.md), tatsächliche Endbelege
unter `dist/rc164-shared-final11-20261019`. Nachfolgende Nachtstände sind
historisch; dieser Dokumentationsnachtrag verändert den Releasecommit nicht.

### Aktueller Nachtauftrag – neuere Autorität vor historischen Abschnitten

19.10.2026, nach 08:29 UTC: **Final10 ist nicht freigabefähig; Final11 folgt.**
Alle lokalen Jobs endeten mit unveränderten Inputs. Native/Clippy/229 Rusttests
(3 ignoriert) und fünf Paketgates bestanden. Die Gesamtprüfung stoppte nach
49/279 Dateien im Aufbau eines Owner-/Purpose-Negativfixtures (Rename EPERM),
nicht im Produktleser. Der konkrete historische Sperrhandle bleibt unbelegt.
Der reine Testfix beschädigt den unveränderlichen Owner vor Lesebeginn
kontrolliert ohne Namespacewechsel; echte Windows-NoDeleteSharing-Gegenprobe
reproduziert altes EPERM und bestätigt die unveränderte Purpose-Verweigerung.
22/22 Snapshotfälle durch Main erneut bestanden, keine Produktlockerung.

Beide Mac-Jobs39220556406 scheiterten separat an einer veralteten Env-Regex
in test-native-smoke-integrity.js:1212. Die reale Launcher-Closure wird jetzt
mit exakt geprüftem Spawn-DTO, beiden Preloads, aktuellem PIN/HOST/Historyscope,
zwei Generationen und acht RAM-Negativen ausgeführt. Drain/Close-Orakel bleiben.
53/53 durch Main und unabhängigen Gegenreview bestanden; kein nativer Mac-PASS.

Der tatsächliche Windows-Deltatest am gebundenen b142efba-ZIP bestand:
geführter Lauf98d41c19 mit zwei manuell verglichenen/freigegebenen Ergebnissen,
genau ein Export624847dfe3a7580074fc95a0b293358d mit exakt zwei neutralen MD
(576/989 Bytes), danach direkt Zum Verlauf: 2/2 freigegeben, Export mit
Abschlussbeleg, keine zweite Exportpflicht. 14/14 Originale bytegleich.
GUI-PREAPPROVAL liegt bei Final10; keine vollständige Zehnfall-Abnahme.
App normal geschlossen, isoliertes Profil und sämtliche Belege erhalten.

Final11 erfordert neuen gemeinsamen Appcommit, frische 279+10 Gesamt-/Native-/
Paketgates, beide Mac-Consumer und vollständige Windows-GUI an neuen Bytes.
Produktfingerprint bleibt cbd2175dc131e4edf63247a52dea8b9b4b2aae7355daf9388745312fa5f28b2d/332;
nur zwei Testdateien geändert. Keine alten FINALs/Pakete umetikettieren.
Kein Release, lokaler finaler Übergabeordner oder M2-/Finder-/TCC-PASS bisher.

19.10.2026, nach 08:05 UTC: **Final10 wird vorbereitet, noch kein Release.**
Die beiden engen Korrekturen sind implementiert: P2-GUI-HISTORY-SUMMARY lädt
nach dem tatsächlichen Dokumentabschluss nur den gewählten Lauf und zeigt
ungeprüfte Freigaben/Exporte neutral. 369 Workspace-/98 Rendererfälle sowie
die erweiterte echte Headless-Browserprobe mit synthetischem IPC bestanden;
unabhängige tatsächliche Quellengegenreviews ohne neuen Deltablocker.
Die Browserprobe prüft einen Summaryread, 3/3 Belege, beide letzten Stufen
done und unverändert eine Kopie plus ACK. Kein nativer GUI-PASS daraus.

P2-TARGET-EXPORT-SNAPSHOT ist unabhängig mit echtem produktivem Child-Publisher
reproduziert: gültiger lstat(A)-rename(B)-open(B)-Fortschritt verursachte
HISTORY_UNAVAILABLE. Der unveränderte rote Gegenfall ist mit dem engen Fix grün.
Separater Snapshotleser: höchstens drei Gesamtversuche, nur intern bestätigter
Objektwechsel vor open, gleiche ursprüngliche Directorybindung; keine Retries
für Access/Close/Parent/Inplace/Postread-/Schema-/Owner-/Purposefehler.
Mutierendes readRecord ist durch Main bytegleich zu HEAD geprüft.
21 Negativ-/21 Bound-I/O-/21 Diagnosegegenfälle und gezielte History-/Workflow-
Pfade bestanden. Zwei unabhängige tatsächliche Produktionsgegenreviews sind
bei identischen Vor-/Nachpins ohne bestätigten Deltablocker abgeschlossen.
Vorläufiger gemeinsamer Produktfingerprint
cbd2175dc131e4edf63247a52dea8b9b4b2aae7355daf9388745312fa5f28b2d/332;
Test-/Scriptmanifest560/6dd2160ab46f50cb7a4545aedeb94c32f0a81fdfef735a820f18f8ce8e8b5e48.

Der ursprüngliche Intel-CI-Ursprung bleibt unbewiesen. Rein testseitige
geschlossene Diagnostik unterscheidet Locator/Journal/Anchor/Summary/Export,
max128 Records ohne Rohpfade/Inhalte/Frames und ohne zusätzliche Produktretry-
oder Timeoutfreigabe. Der ältere komplette Sidecarlauf mit
inputs_unchanged:false bleibt ungültig. Die drei neuen Gegenfallsuites sind im
kanonischen Runner und im tatsächlichen Mac-Consumer-Step registriert;17/17
Pfad-/Trackingfälle grün. Gemeinsamer neuer Commit/Freeze,279+10 Endgates,
Windows Native/Paket/alle10 GUI-Fälle sowie beide nativen Mac-Consumer sind
noch auszuführen. Final9/ältere Pakete und GUI-Belege bleiben historisch.
14/14 Kampagnenoriginale sind am19.10.07:50:53UTC erneut bytegleich geprüft.
Alle Quell-/Test-/Scriptarbeiten vor frischem Freeze abschließen.

19.10.2026, nach 07:39 UTC: **Final9 ist nicht freigabefähig.** Gemeinsamer
Commit 3b8a2fa402179d0c91c9300d9aa057835c9ac762 bestand unverändert
276/276 +10/10, Windows Native/Clippy/229 Rusttests (3 ignoriert) und fünf
Paketgates. ARM-Consumer117923939541 bestand native Start-/Core-/Worker-/ACL-/
Konverter-/ZIP-/DMG-Gates; dessen tatsächliche Artefakte wurden unabhängig
gegengelesen. Das ist weiterhin kein M2-/Finder-/TCC-/VoiceOver-Nachweis.

Die echte Windows-GUI zeigte nach korrekten 2/2 Freigaben und einem bestätigten
Zwei-Dateien-Export einen neuen P2: der direkte Rückweg zum Verlauf fordert die
batchgebundene Summary nicht an. Freigabe/Export werden daher irreführend als
noch offen dargestellt. Quellengegenreview bestätigt den Navigationsfehler;
enger Frontend-/Unbekanntstatusfix mit kausalen Gegenfällen in Arbeit. Keine
zusätzlichen alten Läufe oder Startabgleiche dafür einführen. GUI01/02/03/05
PASS,06 FAILED,04/07/08/09/10 NOT_RUN; kein GUI-FINAL. App normal geschlossen,
synthetische Daten und sämtliche Belege bleiben erhalten.

Intel-Versuch1 bestand alle nativen Gates und scheiterte ausschließlich beim
Artefakt-Upload an ENOTFOUND. Separater Versuch2, Job117938500233, scheiterte
dagegen bereits im Source-Sidecar-Test: HISTORY_UNAVAILABLE statt
RESULTS_MISSING während gezieltem Publikationslesen. Der erhaltene innere
Fehler ist noch nicht diagnostisch auf eine konkrete Leaf-/Schema-/ACL-Ursache
zurückführbar. Atomarer Exportplan-/Journalwechsel ist ein Quellenkandidat,
kein bewiesener Ursprung dieses Jobs. Geschlossene testseitige Diagnostik
zuerst ergänzen; keine pauschale Errorcode-/Retry-/Schutzlockerung. Zusätzlich
HOST_NOT_CLOSED ist ein sekundärer, ehrlich erhaltener Teardownbefund. Alle
Jobs sind beendet. Neue gemeinsame Pakete und frische Gates erst nach diesen
Korrekturen und Gegenreviews; ältere grüne Belege nicht umschreiben.

Neu19.10.nach06:29UTC: final8/b8a8f75 vollständig276/276+10/10 Headless,
Native/Clippy/229Rusttests (3ignoriert)/Release und fünf Paketgates PASS;
alle Inputs unverändert. Vollständiger kanonischer Windows-Paket-IPC-Smoke
zusätzlich PASS06:03:49.975UTC. Kein Final8-GUI-FINAL.
Intel-Macjob117911191174 in39206755546 tatsächlich SUCCESS06:19:05UTC:
echte App-/ZIP-/LaunchServices-Starts, Core/Worker/Guard/ACL, Office/PDF/OCR,
kanonische Fach-/Restart-/Exportabläufe und DMG-Gates. Heruntergeladene
ZIPf260197f…/DMG3e9fa445… samt Prüfsummen,1149 Manifestdateien, eingebettetem
b8a8-Commit und unveränderten approved Corebytes lokal gegengeprüft.
Das ist kein M2-/Finder-/TCC-/VoiceOver- oder gemeinsamer Release-PASS.

ARMjob117911191196 blieb ROT05:56:37UTC im Source-Content-Workflow.
ENOTEMPTY im finally kann eine frühere Szenarioexception verdeckt haben;
konkrete ursprüngliche ARM-Ursache bleibt unbekannt. Nach tatsächlichem Ende
aller Freezejobs enger Testharnessfix: Primärfehler einschließlich falsy-Werten
erhalten, alle Teardownfehler sammeln, keine Löschung bei Fehler. Tatsächliche
batch/review-Child-close-Beobachtung über alle Content-Hostgenerationen,
Drain vor Shutdown, Host-close und finaler exakter Census.31 kausale Modelle,
separate echte Windows-Node-3-Close-Integration und vollständiger tatsächlicher
Windows-Source-Sidecar-Lauf bestanden.45 Integritäts-/15 Paket-/16 Pfadfälle
gezielt grün; zwei unabhängige tatsächliche Observer-/Anschlussgegenreviews
ohne bestätigten Blocker. Keine fachlichen Orakel entfernt.

Im unveränderten kanonischen Paket-Smoke ist kein vollständiger reiner IPC-
Join autonomer Nachkommen verfügbar: synthetische Extraktion daher immer
behalten, Writerquieszenz ausdrücklich UNCONFIRMED, Löschung NOT_ATTEMPTED.
Keine Preload-Injektion in Produktpakete, keine Fake-Join-/Prozessbaumfreigabe.
Mac-Launcher-/Workflow-Cleanup nun ebenfalls an tatsächlichen Erfolg und
Endnachweise gebunden; Fehlerstatus/Belege erhalten, kein TERM/unboundedwait
im EXIT-Trap. Main wiederholt18 tatsächliche Bash-Quellmodelle, Workflow/Pfade
und Canonicaldocs grün. Zusätzlicher unabhängiger tatsächlicher Cleanup-
Quellengegenreview ohne bestätigten Blocker abgeschlossen. Kein nativer
Mac-PASS daraus. Produkt-/Apple-Schutz und
approved statische Cores bleiben unverändert. Neuer gemeinsamer Fingerprint
05adbca56284e248ac060b9988e29cdeba04e792cf370851847655f28e43fd3a/332
(Workflowdelta); Test-/Scriptinputs556/7d855d7e9acd3461a9b2af5f9e283bf6fe990f84d8a5e55795f10393acdb9d49.
Neuer gemeinsamer Final9-Commit
mit frischen Gesamt-/Native-/Paket-/beidenMac-/10GUI-/Übergabegates folgt erst
nach Abschlussgegenreview; rote ARM-Evidenz bleibt unverändert/offen.

Neu19.10.nach05:46UTC: final7/c32092b alle276+10/Native229(3ignoriert)/Paket5
unverändert PASS. Beide nativeMacjobs39203972091 ROT erst an obsoletem UI-
Ergebnispfadhint, nach bestandenen App-/ZIP-/LaunchServices-/Office-/PDF-/OCR-
und Vierformatgates. Nach tatsächlichem Ende aller Jobs enge Testkorrektur
auf exakte Start-Batch-Resolver, negative CSV-/History-/Rootwechselorakel
verschärft. OCR-Skip-Publikationsrace nur innerhalb alter Deadline abwarten;
keine Produkt-/Schutz-/Coreänderung. Main15/42/16 gezielte Fälle grün,
unabhängiger tatsächlicher Smoke-Quellenreview ohne Blocker. Windows05 aufc320
mit5minPause/zwei Neustarts PASS,9NOT_RUN; kein GUI-FINAL/M2-PASS. Neuer
gemeinsamer Final8-Freeze und sämtliche frischen Gates/Übergaben bleiben offen.

Neu19.10.nach05:18UTC: Testsyntaxfix ClippyallTargets/-Dwarnings und17Bundle
parallel PASS; unabhängiger tatsächlicher cfg(test)/Suite/Workflowgegenreview
ohne Restblocker. Main11Routing/Workflow erneut grün. final7Helper31synthetische
Gegenfälle grün, keineFINALskopiert; FP
eaa4a82929831b2488868e66305c2b7177f61998a8dd5d9322dd5a04f72a0cfc/332.
Danach gemeinsamerCommit/volle276+10/Native/Paket/Mac/GUI/Releasegates offen.

Neu19.10.nach05:15UTC: final6/b92 NativeClippyROTmanual_flatten im neuen
Testgegenfall. Bekannten ungeeigneten Schnitt gezielt beendet: beideMacjobs
39203576757 tatsächlichcancelled, eigenergebundenerHeadlessdriver99722Exit1,
keinHeadlessPASS/keinPaket. Inputs bisAbbruch unverändert. Erst danach kleiner
extend/flatten-Testsyntaxfix ohneOrakeländerung. ClippyvorFreeze ausdrücklich
wiederholen, danach neuerfinal7Commit/alleGates. Keine Produktfreigabe.

Neu19.10.nach05:14UTC: Runtime-Legacy-Mac-Delegation implementiert, Main+
unabhängiger tatsächlicher Quellenreview ohne bestätigten Restbefund.17/17
paralleleRust-Diagnosefälle und11Routing-/19Parser-/9Workergegenfälle vom
Main grün; Autor insgesamt156gezielteGates. Neue Routing-Suite ausdrücklich
im276er-Plan und Macworkflow, Workflow/Pfadprüfung grün. Beide statischen
Coreapprovals/Bytes unverändert. Neuer Produktfingerprint
b7dd9654bcfc72898a19e304489a6dc1a826a8fdd30b8c7148c66f7644d4c934/332.
Final6-Helper neu create-only,31synthetische Proofgegenfälle grün, keine
FINALs kopiert. Danach neuer gemeinsamer Commit und frische Gates Pflicht.
Windows-GUI05 aufc298 mit5minPause/zweiNeustarts/unsavedweg/savedOCRbleibt
bestanden;01ebenfalls,8NOT_RUN. Kein neuer GUI-FINAL/Release/M2-PASS.

Neu19.10.nach05:02UTC: final5/c29878e vollständig275/275+10/10, Native228/
Clippy/Release und Paket5 PASS, Inputs unverändert. Mac39200265925 beide ROT:
Intel Testroot-Namenskollision vor Bundleorakel (deterministisch mit fixierter
Clock quellenbasiert reproduziert); ARM echte App/ZIP/LaunchServices sowie
Office/PDF/OCR grün, dann Legacy-Vierformat1statt4. Quellengegenreview bestätigt
Mac-Legacy-Parserroutingproblem; nicht durch neue Testoptionen verdecken.
Zwei enge Fixes in Arbeit, danach neuer gemeinsamer Commit und sämtliche
frischen Gates. Beide Coreartefakte approved, kein Producerneubau. Windows-GUI
01PASS und05Denkpause/Vertagen/Neustart/unsaved korrekt nur auf c298-Bytes;
weitere05Orakel und übrige Fälle offen. Keine neue Releasefreigabe.

Neu19.10.nach04:33UTC: final4 Headless69ROT/unverändert(68vorherPASS),
Native/Paket5PASS, beideMacjobsROTgleicheobsoleteAssertion. Tatsächlicher
Windowsstartup+Workspace/ReviewIPC1539.567ms/Exit0; keinevollständigeGUIabnahme.
Danach zwei Testverträge und Mac-Coverage für drei neue Historytests korrigiert;
37/39/Workflow/Pfade gezielt grün. Unabhängiger Quellen-Deltareview abgeschlossen.
Neuer Fingerprint e6401825…/332 wegen mitgebundenem Workflow, beide Coreapproved.
Neuer gemeinsamer final5Commit+275/10/Native/Paket/Mac/GUIfälle01..10 offen.

Neu19.10.nach04:15UTC: Store-/native Harnessquellengegenreviews abgeschlossen,
keine weiteren bestätigten Produktblocker. Index21PASS/22(1Windows-NOT_RUN),
Migration21/21/echteIPC erneut grün. Native Reader39/39/Workflow/Pfade grün;
kein nativer Mac-/GUI-PASS daraus. Produktfingerprint jetzt a55afd65f30f23e30409a41c4a032fdad7d14fa6635ebb1e0b59b1f8026e41ec.
Übergabehelfer gegen vertauschte/unvollständige Belegrollen, abweichende ZIP-
EXE und inzwischen geänderte Tests verschärft; deren unabhängiger Gegenreview abgeschlossen.
Noch kein final4-Freeze/aktueller GUI-FINAL/Release. Frische275+10/Native/Paket/
Mac-/zehn echte Windows-GUI-/lokale/Remoteübergabegates folgen gemeinsam.

Neu19.10.nach03:45UTC: final3 aufaf55717 vollständig272/272+10/10, Native228 und
fünf Paketgates unverändert grün beendet. Danach begrenzte echte Historyraces
implementiert: Index21PASS/22 (ein Windows-NOT_RUN), Migration21/21, echte
IPC-/diagnostische Gegenproben grün. Unabhängiger Index-/Probequellenreview
abgeschlossen, zusätzlicher Storegegenreview noch offen. Intel-App-Smoke ROT
wegen deterministisch veraltetem Basislognamen; kein Beweis für Produktcrash,
zusätzliche Startstörung aber noch nicht ausgeschlossen. Native Reader für
Windows/Mac/analog Linux werden mit Session-/Owner-/Budgetgegenfällen geprüft.
Neuer final4-Gitfreeze und vollständige275+10/Native/Paket/Mac/GUI/Releasegates
noch offen.14 synthetische Originalkopien nach letzter GUI-Vorprobe bytegleich.

Neu19.10.nach03:30UTC: af55717 Windows-Native/Paket unverändert grün, Headless
noch aktiv. ARMconsumer39193987747 ROT im echten get_run_history vor Testfault;
konkrete native I/O-Ursache offen. Ein unabhängiger tatsächlicher Zweiprozess-
Gegenfall beweist zusätzlich legitimes Indexpublish/read-Rennen im Produkt.
Enger max3-Readfix mit gleicher Directorybindung/Gegenfällen erst nach Freeze;
keine Lockerung von UNSAFE/CLOSE/Schema, keine Scans/Reparatur. Eigene Windows-
GUI-Vorprobe nur01 auf af55717 bestanden, App/Core normal geschlossen; übrige9
NOT_RUN. Keine aktuelle vollständige GUI-/Mac-/Releasefreigabe.

Neu19.10.nach03:13UTC: b772 Windows272/272+10/10, Native228/Clippy/Release und
fünf Paketgates vollständig unverändert bestanden. Beide Macconsumer ROT wegen
Darwin-Testdouble; zusätzlich obsolete positive Addon-Testfixture bestätigt.
Beide Testverträge danach eng korrigiert, Schutz/Produktcode/Fingerprint4a880940…
unverändert. Zwei tatsächliche unabhängige Quellengegenreviews ohne Blocker,
78/78+sechsModellfälle/Source-Sidecar-Lifecycle/16Pfadfälle/Canonicaldocs grün.
Neuer gemeinsamer Gitfreeze und frische finale Windows-/Mac-/GUI-Gates folgen.
Sealed-App-Gates bleiben Pflicht; native positive Configure-/Conflictfixture
auf Mac wird nicht als geprüft behauptet. Kein Release aus alten grünen FINALs.

Neu19.10.02:50UTC: zweiter Consumer39191630620/b772 ARM ROT bei vier Tests:
IO-order-Mock kennt Darwins assertNativeOwnershipRuntime nicht (TypeError vor IO).
Produktionspfad und unabhängiger Quellenreview bestätigen Testdoublefehler,
keinen belegten Corecrash. Nach laufendem Freeze eng korrigieren/gegentesten;
Schutzprüfung bleibt unverändert. Native228/Clippy/Release und fünf Windows-
Paketgates dieses Schnitts unverändert grün; Headless aktiv, GUI/Release offen.

Neu19.10.nach02:42UTC: d094/4a880940… lokal272/272+10/10 und Native228
unverändert grün; echte Macconsumer39189276321 beide ROT wegen fehlender
ignored JSON-Testquelle, kein Corecrash. Bytegleiche historische2731Bytes
jetzt in tracked tests/lib, require korrigiert, JSON-Pfadtracking erweitert.
16/16+50/50 gezielt grün; unabhängiger Quellengegenreview ohne weiteren belegten
Fehler abgeschlossen. Neuer gemeinsamer
Gitfreeze und erneute Mac-/Windows-/Paket-/GUI-Gates erforderlich. Produktcode,
Corebytes und Schutzpolicy unverändert; kein Release aus dem roten Versuch.

Neu19.10.nach02:06UTC: Beide Coreproducer39167676290 erfolgreich. Intel-Core
9e950210…/kanonische Metadaten17450b40… anhand tatsächlicher Compile-/Link-/
Binär-/ACL-/Originalquellenbelege von Main und zwei unabhängigen Reviewern
ohne Aufnahmeblocker geprüft. Beide konkreten Metadatenhashes in Policy
freigegeben; gemeinsamer Appfreeze und neue unveränderte Windows-/Mac-
Consumer-/Paket-/GUI-Gates folgen. Noch kein Release-/M2-/Finder-PASS.

Neu19.10.01:13UTC: ARM-Coreproducer117793988152 erfolgreich. Artefakt12157112454
create-only importiert, Core4a15d677…/kanonische FINAL-Metadaten97ee40f2… anhand
echter Compile-/Archiv-/finaler Link-/Binär-/ACL-Belege geprüft. Beide unabhängigen
Gegenreviews ohne Aufnahmeblocker, einschließlich reproduzierter Sourcepins.
Intelproducer weiter aktiv.
Noch keine Policy-/App-/Releasefreigabe; native Consumer und gemeinsamer finaler
App-/Paket-/GUI-/Uploadabschluss bleiben offen. Details im aktuellen Nachtplan.

Neu19.10.00:57UTC: Checkpoint06/187e160/1730ad82… vollständig272/272+10/10,
Native228/3ignoriert/Clippy/Release und5 Paketgates grün, alle Inputs unverändert.
Neues ZIPa55ebade…/EXE503ef35d… ist unveröffentlicht, keine neue GUI-Abnahme.
Zehn-Fall-Testdatenpaket340387Bytes/4a8e352f… mit14 unveränderten synthetischen
Inputs und leeren Ergebnis-/Belegordnern erstellt und Windows-entpackt geprüft.
Handoffvorlagen getrennt gegengelesen, finale GUI-Evidenz strikt erforderlich.
Macproducer weiter aktiv/keine Artefakte. Finaler gemeinsamer App-/Corefreeze,
Consumer, finale Pakete/GUI und Release/Remoteprüfung bleiben offen.

Neu19.10.nachCheckpoint05: Sechs beobachtete Singular-Copyfälle eng korrigiert,
359 Workspace-/54 Review-Frontendgegenfälle vom Autor und Hauptagenten grün,
unabhängiges tatsächliches Quellengegenlesen ohne Befund. Kein Fach-/ACK-/
Autorisierungs-/Layoutumbau. Neuer unveränderter Checkpoint06 folgt; ältere
05-Gesamt-/GUI-Belege bleiben auf ihren exakten25702dd5-Stand begrenzt.

Neu19.10.00:28UTC: Checkpoint05/25702dd5/393899c4… vollständig272/272+10/10,
Native228/3ignoriert,Clippy/Release und5 Paketgates grün, Inputs unverändert.
Unabhängiges Live-Region-Gegenreview inzwischen ohne bestätigten Fehler.
Neues Windows-ZIP3ce481dd…/EXE8ed7dc27… tatsächlich isoliert gestartet;
OCR-Copy, Schnellweg3/3, einmaliger3-MD-Export samt Goldenhashes/Beleg,
neuer leerer Entwurf und Zusatzpickerabbruch ohne alte Ansage geprüft.
14/14 Originalkopien bytegleich, eigene App/Core normal geschlossen.
Gezielte Vorabdeltaorakel, kein finaler gemeinsamer Release-/M2-Nachweis.
Beobachtete reine Singular-Copy wird eng nachgebessert; Macproducer weiter aktiv.

Neu18.10.23:57UTC: Live-Region-Folgekorrektur implementiert: erste echte
Hintergrund-Terminalphase erhalten, alte versteckte Wiederankündigung stumm,
Rückkehr genau einmal, unbekannte Freigabe neutral.357 Workspacegegenfälle
mit gepinntem Node grün, Hauptagent hat tatsächlichen Diff gegengelesen.
Zusätzliche unabhängige Agentengegenprüfung wegen Kapazität noch offen;
ebenso neuer Gesamtfreeze und native Prüfung der neuen Bytes. Kein Release.

Neu23:50UTC: Checkpoint04/8da562e vollständig272/272+10/10 grün bei unveränderten
Inputs (Fingerprintfe092886…); kein Mac-/Finalpaket-PASS. Weitere echte GUI-
Vorabfälle7b13d349 bestanden: Pickerabbruch ohne Auswahlverlust, fehlender
synthetischer Laufordner ohne Start-/Verlaufblockade, Fünfergrenze nach sechs
echten Läufen, reines Ausblenden ohne Nachrücken/Dateilöschung samt Neustart.
14/14 Originalkopien bytegleich; reversible Fehlordnerprobe zurückgestellt.
Neue globale Screenreader-Wiederankündigung eines behaltenen alten Abschlusses
quellbestätigt; neutrale/kontextgebundene Meldung wird nach diesem Freeze
korrigiert, ohne erste Hintergrund-Fertigmeldung oder aktive Warnung zu verlieren.
Noch kein gemeinsamer Abschlussfreeze, beide Mac-Coreproducer aktiv.

Neu23:18UTC:7b13d349 löst die isolierte Windows-Shortroot-Prüfung; echter
unverändert entpackter App/Core-Start, OCR, geführte Freigabe, einmaliger Export
und korrekter gezielter Verlaufsbeleg bestätigt. Vorabnachweise, kein Finalrelease.
Native228/3ignoriert und Paketgates grün/Inputs unverändert. Checkpoint03-
Headless ROT nach207/272 (Startup-Replay-Test208), Ursache mangels damaliger
Lifecycle-Diagnose unbekannt. Kausale Testorakel samt unabhängigen Gegenfixes
und reine Markdown-OCR-Copykorrektur gezielt grün; neuer Gesamtfreeze folgt.
Frühere Checkpoint02- oder GUI-Nachweise widerlegen diesen roten Lauf nicht.
Details/Hashbindungen im neuesten Abschnitt des Nachtplans; Macproducer aktiv.

Windows-Desktopfreigabe ausdrücklich erneut erteilt: allein der Hauptagent,
gebundener neuer Kandidat und synthetische Testkampagne; keine Sicherheits- oder
Berechtigungsänderungen. Bestehender Thread-Heartbeat wieder ACTIVE, alle30min,
keine neue Duplikatautomation. Neuester Plan und Gatefolge:
docs/acceptance/RC164_NIGHT_REVIEW_AND_RELEASE_PLAN_20261018.md und
RC164_DESKTOP_PLAYBOOK_20261018.md. Nachfolgende ältere PAUSED-/Desktopverbote
beschreiben ihre damalige Runde, nicht die aktuelle Freigabe.

C-Guard-P1 (filesec_query_property liefert ACL-Bitmaske32, nicht ausschließlich1)
in 7d0ee31dc65ce31ce54f1b4a1a0cefa348ef7071 korrigiert; beide nativen Producer
in Run39167676290 kompilieren. E6f4-Producer39165027153 gezielt cancelled und
nicht geeignet. FINAL-Core-Approval, gemeinsamer endgültiger Quellcommit,
native Consumer, final gebundene Windowsgates/GUI und Releaseupload noch offen.
Aktuelle Folgekorrekturen: kein IO an retirierte verweigerte Reservierungen,
enges macOS-Deny-delete-Parenthandling, nichtblockierender begrenzter Diagnose-
Observer, eindeutige Accessibility-Namen. Aktiv verweigertes Ergebnisziel bleibt
fail-closed mit neuer exakter Diagnose; kein unsicherer In-App-Ersatzordner-Fallback.
Ein weiterer P2-Fix hält Ordnerwechsel während tatsächlicher Workerlebensdauer
gesperrt und verlegt native Provisionierung hinter die Service-Busyprüfung.
Quellengegenreviews und gezielte Gates grün, noch kein finaler Paketnachweis.
Zwischencheck5575259: Windows-Prepare/Clippy/228 Rusttests/Release mit unveränderten
Inputs bestanden (3 ignoriert). Headless53/271 vor enger, veralteter VM-Import-
Testannahme gestoppt; diese ergänzt und11/11 wieder grün. Roter Bericht bleibt.
Desktopkampagnenprüfung jetzt im kanonischen272er-Plan. Neuer vollständiger
Durchlauf erforderlich; Mac-Producer weiter aktiv. Details im Nachtplan.

Neu22:20UTC: Zweiter Checkpoint2e12c0f vollständig272/272+10/10 Headless,
Windows-Native228/3ignoriert und Paket/100-Datei-Corpus bestanden, Inputs
unverändert. Echte Windows-GUI hat zusätzlich eine alte Windows-Shortroot-
Annahme im isolierten Smokeprofil entdeckt (Exit65 vor Logs); eng begrenzte
Korrektur samt Gegenfällen in Arbeit. In explizit umbenannter eigener Temp-
Fixture funktionieren Core/Picker/Markdown/Schnellweg und nativer Export mit
exakt3MD ohne private Begleitdaten. Kein Shortroot-/Finalpaket-/Mac-PASS daraus;
Denkpause/Vertagen/Neustart sowie finale gemeinsame Artefakte bleiben offen.

### RC164 – beide Mac-Build-/Testjobs kostenbestätigt

R8-Funktionsstand wurde bytegleich in einen getrennten Release-Worktree
übernommen und die Version auf RC164 geschnitten. Native Mac-Producer-/Consumer-
Verkabelung wird ergänzt: bisher leere Core-Approval und kein nativer Final-Core
sind ein echter Buildblocker, keine durch Windows-Tests gelöste Kleinigkeit.
App/Core-Härtung und Core-Library-Validation bleiben erhalten; nur statischer
Guard im mutierenden Core, offizieller Konverter separat. Keine Developer-ID
oder Apple-Einreichung. Beide Mac-Architekturen erst tatsächlich bauen/reviewen,
dann hashgebunden vor Cargo akzeptieren. Windows neu vom selben Finalcommit.
Details und offene tatsächliche Gates in docs/acceptance/RC164_SHARED_RELEASE_20261018.md.
Keine Desktopsteuerung, M2-Anwendertest später, Timer PAUSED, alte Pakete erhalten.

Zusätzlicher Rechte-/Startreview: make/nlink78 war eine eigene build-only-
Fehlannahme, keine verweigerte App-Berechtigung. Rust-IO-/Prozessidentitäts-
Fehlerklassen, frühestes In-App-Fehlerbild und natives Admission-Gate nach
bestätigtem Workerende sind korrigiert und unabhängig am Produktionscode
gegengeprüft. Keine Rechte-/Sicherheitslockerung. Normales lokales Mac-Profil
benötigt im geprüften Ablauf kein sudo, Xcode, Terminal oder Full-Disk-Access;
TCC-/Endpoint-/Altpfad-/Shared-Home-Grenzen bleiben offen dokumentiert. Kein
Beweis für die Ursache des alten M2-SIGTRAP. Gezielte Folgeprüfung21/21 mit
unveränderten Inputs, Windows-Rust216 bestanden/3 regulär ignoriert sowie
Release-Clippy grün. Native Mac-Artefaktbindung und finaler gemeinsamer
Quellen-/Paketnachweis weiter erforderlich; Details im RC164-Abnahmebericht.

### R8 – fünf registrierte Verlaufsläufe, Quellenbaseline gesichert

Quellena08125d2… (328 Produktinputs): eigenes privates Fünferregister vor normalen Journal-/Export-/
Summary-/Präferenz-Detailreads und vor Start-/Ordner-Exportcapture; kein globaler
Captureindex dort. Ausblenden/fehlende Daten lassen keinen sechsten Lauf nachrücken.
Dateien bleiben erhalten. Einmalige begrenzte metadata-only-Bestandsübernahme
mit echter Batch-ID/Aliaszusammenführung und dauerhaftem Legacy-Locator.
Exakte alte Aktionen/Details sowie verpflichtende Summarysicherung und volle
Recovery/Retention bleiben gesondert erhalten. Ein Registerfehler verhindert
keine Recovery und erzeugt keinen globalen UI-Fallback. Offenzähler gilt für
die fünf dargestellten Verlaufsläufe, nicht für sämtliche erhaltenen Journale.
Zwei unabhängige KI-Quellenreviews mit Korrekturen und Gegenprüfung; kein Mac-
Laufzeitnachweis. Gezielte History-/Frontend-/Sidecar-/Start-I/O-/Dokugates grün;
unveränderte266/266-Dateien plus10/10 Zusatzgates und alle vier Paketgates unter
dist/rc163-r8-history-final3-20261018 bestanden. Native Prepare/Clippy/211 Rusttests
(3 ignoriert)/Release sind dort mit unveränderten Inputs bestanden. R7 ist noch
das zuletzt lokal übergebene Paket; R8 ist eine unveröffentlichte Engineering-
Baseline für RC164. R8-final ist eine rote obsolete IPC-Testannahme;
R8-final2 wurde während Folgeentwicklung am eigenen Driver/Kind beendet.
Nur final3 kann neuer Abschlussbeleg sein. Details: docs/acceptance/RC163_R8_HISTORY_WINDOW_20261018.md.
Desktop beim Nutzer, M2 später, keine Veröffentlichung; Timer PAUSED.
Grenze: vollständige Kaltstart-Crash-Recovery kann weiterhin ältere Journale
lesen und bleibt bestandsabhängig. Kein Null-Alt-I/O- oder Sofortstartversprechen.

### R7-Startoptimierung – lokaler Windows-Testkandidat, 18.10., 16:39 UTC

Produktfingerprint4dda62d7… (327 Inputs), Einzelheiten:
docs/acceptance/RC163_R7_STARTUP_REVIEW_20261018.md.
Redundante Journalaufnahme entfernt, vollständige Recovery/Expiry-Erhaltung
beibehalten; frische Byte-/Identitätsgebundene negative Terminalhinweise nur
für nicht ausgewählte Statusleser. Bereits vorhandene unveränderliche Capture-
Metadaten ohne Neuschreiben prüfen, pro Operation gebundenen Kontext nutzen,
Lazy-Controlgate erst innerhalb nativer Admission initialisieren. Standalone-
Retention fordert Journalschutz erst bei tatsächlichen Markdown-Kandidaten an.
Windows-ZIP-Innenroot DataSecure verkürzt; keine Registry-/Rechteänderung.
Unabhängige Quellengegenreviews erfolgt, Gegenfälle korrigiert. Vollsuite265/265
Dateien plus10/10 Zusatzgates, Windows-Prepare/Clippy/211 Rusttests/Release
(3 regulär ignoriert) und alle vier Paketgates bestanden. Unveränderte327
Produkt- und536 Test-/Scriptinputs; Testmanifest3becc4ea1196568e6c932e6f084e32b6d87e9e5ff62574e7b2febc74ba702ed9.
Gebundene FINAL-Dateien und Startprofil unter dist/rc163-r7-startup-final2-20261018.
ZIPf4326166f7955a0ddbc4fa2617a2f3bb111d85052045cf156e2ab6f2015accb5,
EXE73b3af31b64d8d5b040fed5ece2143f06880159cd14ca98f9cf7b46d710dbb6a.
Paket100/100 Dateien mit unveränderten Inputs und Schnellweg-/Export-/Neustart-
Oracle bestanden. Diese Inhaltsgates nutzen den Quell-/Legacyadapter; native
Sperr-/Epoch-/Pausengates und echter Core-Start ohne Ergebnisordner separat grün.
Keine native GUI-/Mac-Abnahme daraus ableiten. Neuer kurzer Übergabeordner:
C:/Users/arkud/Documents/Software DataSecure/RC163-R7; LOCAL-HANDOFF.json belegt
die tatsächliche Kopie. Quelloverlay und SOURCE-SNAPSHOT.json sichern denselben
Featurestand für späteres Macbuilding. Vorheriges R7-Zwischenpaket
mit langsamem Start und rotem obsolete-Corpus-Gate nicht zur Abnahme empfehlen.
R6, alte rote Evidenzen und Benutzerläufe unverändert. M2 später, Timer PAUSED,
keine Desktopbedienung. Kein Anspruch auf null historische Sicherheitsreads.
Messgrenze: acht synthetische Altläufe etwa1s,320 im instrumentierten Profil39s;
echte Startdauer mit Nutzerbestand sowie Windows-/spätere M2-Abnahme bleiben offen.

### Neue R6-UAT-Folgeentwicklung, 18.10.2026

Nutzer testet das eingefrorene R6-Paket selbst weiter; keine Desktopbedienung.
Umgesetzte Folgearbeiten: nutzbare Reviewfläche, prominenter Dokumentabschluss ohne
Auto-Navigation, Status zuerst im Verlauf, konsumierten Dateibaum wirklich
leeren und dauerhaftes reines Ausblenden abgeschlossener Läufe mit früher
Filterung der Anzeigeleser. Der konsumierte Dateibaum wird auch im DOM geleert;
ein ungestarteter neuer Entwurf bleibt beim Reiterwechsel erhalten. Produktstand
8c5e535b… (326 Inputs): elf gezielte Node-Testdateien, beide Headless-Browsergates,
Windows-Clippy und 211 Rusttests bestanden (3 ignoriert). Zwei letzte P2-
Gegenfälle zu Summary-Rennen/Offenzähler korrigiert und unabhängig gegengeprüft.
Kein neues ZIP, keine neue Vollsuite und keine native Mac-Abnahme für diesen
Folgestand. Details und offene Performance-/Paket-/Zielhostgrenzen:
docs/acceptance/RC163_R6_UAT_FOLLOWUP_20261018.md.
Der nachfolgende grüne Quellenfreeze244d86f4… gilt für das bisherige R6-Paket,
nicht automatisch für diese gezielt geprüften Folgeänderungen. Timer PAUSED.

### Aktueller Abschluss: lokaler R6-Windows-Testkandidat, 18.10., 12:53 UTC

Gemeinsamer Quellenfreeze:
244d86f4d94fe5ad51bd7a7c76297bd763ecf5f822a8d3f6661638f182ed7064
(325 Produktinputs). Maßgebliche Nachweise unter
dist/rc163-r6-workflow-final5-20261018:

- Vollsuite262/262 Testdateien und9/9 Zusatzgates bestanden, unveränderte
  Produkt- und532 Test-/Scriptinputs. Testmanifest75c727698aa096fd577ca8a741a2c58b98827237d316515f2e65f6b3c9d7b25d.
- Windows-Prepare/Clippy/211 Rusttests/Release bestanden;3 regulär ignorierte
  Helfer sind keine weiteren bestandenen Tests.
- Alle vier Paketgates bestanden, darunter100/100 Markdown-Dateien mit
  unveränderten Originalen und Schnellweg-Inhalts-/Export-/Neustartgegenprobe.
  Diese Corpus-/Exportgates nutzen ausdrücklich den Quell-/Legacyadapter;
  native Windows-C-Sperr-/Epoch-/Admissiongates werden getrennt ausgeführt.
- Eigenes neues ZIP unter engineering-rc163-r6-workflow-final-20261018:
  f56963aac356f71f0806419f49f608b4b019eb5f107c5b3d69f5bf2bf9cb7d96.
  EXE c35cf5397fd74274962f7694ebff50638046b9a96204510b9c3c37654ec9f95f.
- Elf Hauptfunktionen/22 Diagramme und sämtliche R6-Klick-/ACK-/Zielansichten
  im Prozessreview; heutige zusätzliche Quellengegenreviews in final5/
  INDEPENDENT-SOURCE-REVIEW.md. Zwei finale synthetische Browseransichten
  zusätzlich visuell gelesen; keine native Desktopbedienung daraus ableiten.

Zur manuellen Windows-Abnahme bereit, nicht bereits vom Nutzer abgenommen.
Echte Darwin-/Core-/Worker-/APFS-/Finder-/ZIP-/DMG-/M2-Gates bleiben offen;
kein Quellenmodell ersetzt sie. Source-Snapshot hält diesen Featurestand
fest; eine spätere Mac-Artefaktapproval verändert die Produktidentity und
erfordert anschließendes erneutes Binding beider Pakete. Keine Veröffentlichung,
kein Push, keine Desktopbedienung; Timer PAUSED. Alte Pakete/rote Belege behalten.

### Historische R6-Paketgegenbefunde und Korrekturen

Der anschließende 100-Dateien-Pakettest ist trotz grünem Quellen-/Rustlauf
fehlgeschlagen. Das lokale R6-ZIP e16dfe2d… unter engineering-rc163-r6-workflow-
20261018 ist deshalb **nicht zur Abnahme empfohlen**. PACKAGE-FINAL.json unter
dist/rc163-r6-workflow-final2-20261018 ist passed:false; nicht überschreiben.
Nach fünf dauerhaft übernommenen Ergebnissen scheiterte publicProgress beim
Pausestatus. Die logische Kontrollsperre verlor dabei den ursprünglichen
Fehlercode; eine konkrete OS-Ursache ist aus INTERNAL_FAILURE nicht bewiesen.
Die Statusanzeige wird vom mutierenden Pauseneintritt getrennt, unter demselben
dataRoot-Ownershipguard mit unveränderter gebundener Markerprüfung. Mutierende
request/resume/claim/requested bleiben maßgeblich. Gegenreview und erneuter
Paketnachweis laufen; kein alter grüner Beleg hebt diesen roten Befund auf.
Der Testfixture nutzt ausdrücklich den Legacy-/Quelladapter, nicht den
Tauri-Native-Exportbroker. Native Windows-Sperrnachweise werden separat geführt.
Timer bleibt PAUSED; keine Desktopbedienung, Veröffentlichung oder Bereinigung.

Enger Quellenfix umgesetzt und unabhängig gegengeprüft: Progress erhält nur
observeRequested; tatsächliche Processing-/Executor-/Dokumentgrenzen behalten
requested bzw. claim. Fehlercodes aus Lockpublikationen bleiben geschlossen
klassifiziert statt namenlos. Zieltests29 Pausecontrol,14 tatsächliche Factory-
Kompositionen,14 Delivery-/Diagnosefälle,37 ActiveLockfälle und820 Assertions
über254 Recordtransaktionen grün. Nativer Windows-Pausebeleg25 native
Konkurrenzprüfungen:19 blockiert/6 erlaubt,5 Observerreads unter demselben Guard.
Dies beweist nicht rückwirkend die Ursache des alten Paketabbruchs.
Zwischenfreeze ddfe11bd… unter final3 ist nach einem zusätzlichen Sanitizer-
Gegenbefund bewusst durch Stoppen ausschließlich des eigenen synthetischen
Blatttests beendet:31/262,0/9; kein Produktfehler an Datei32 behaupten.
FINAL bleibt passed:false/inputs_unchanged:false. Das enge SafeError-/Proxy-
Problem ist korrigiert und negativ unabhängig gegengeprüft.
Folgefreeze90f8584b… unter final4 bestand Windows-Prepare/Clippy/211 Rusttests/
Release sowie alle vier Paketgates; ZIP5469b68e… Corpus100/100, unveränderte
Inputs. Dieser Quellstand ist trotzdem überholt: Gegenreview zeigte neues
Verfügbarkeitsrisiko bei sofortigem Observer-Kernel-BUSY, initialem Progress
vor Worker-finally und als Verbindungsfehler gezähltem Read-BUSY. Volltest4
deshalb bewusst am eigenen synthetischen Blatttest69 unterbrochen:68/262,0/9,
Inputs geändert, kein PASS und kein behaupteter Produktfehler an Test69.
ZIP5469b68e… ist nicht der endgültige R6-Abnahmekandidat.
Die drei eng begrenzten BUSY-/Cleanupkorrekturen sind umgesetzt: Observer
wartet ausschließlich vor Guardcallback auf eigenes Kernel-BUSY, höchstens
5000ms monotones Aufnahmewartebudget, ohne logischen Besitzer; Marker-/Close-
Fehler bleiben endgültig. Initialer Runner-Progress liegt nach Leaseprüfung
im try/finally. Nur Status-/Kontextread-BUSY stoppt das Polling nicht als
Verbindungsdefekt und bestätigt weder Ready noch einen Befehl. Native Ready-
Beschreibungen verdecken keinen unbestätigten Laufstatus.
Gezielter unveränderter Acht-Dateien-Cut bestanden; eigenständige Gegenreviews
und Windows-Konkurrenznachweis erhalten. Neuer final5-Quellenfreeze
244d86f4d94fe5ad51bd7a7c76297bd763ecf5f822a8d3f6661638f182ed7064
ist inzwischen vollständig unverändert bestanden, siehe aktuellen Abschluss oben.

### Neuer ausdrücklicher Auftrag vom 18.10.: R6-Prozess und Navigation

Der Nutzer hat nach der Übergabe gezielt weitere lokale Entwicklung beauftragt:
pro Hauptfunktion Aktivitäts- und Sequenzdiagramm, Quellengegenreview und
Umsetzung der Navigations-/Abschlussvereinfachungen. Der Timer bleibt PAUSED,
die Desktopfreigabe aufgehoben. Diese neue Arbeit ist keine automatische
Fortsetzung des alten Timerauftrags. R5-Pakete und Evidenzen bleiben eingefroren.

Der zweite R5-Volltest ist beendet, nicht mehr laufend: 225/262 Dateien grün,
Abbruch an tests/test-companion-ipc.js, 0/8 Zusatzgates, unveränderte Inputs.
HEADLESS-FINAL.json unter dist/rc163-r5-integrated-final2-20261018 bleibt rot.
Eine überbreite Testassertion verbot den legitimen exakten Native-Mac-Selector
im Startpfad. Nur der Test wurde präzisiert, inklusive tatsächlichem FD3-Start,
Mac-Guard-vor-Secret und negativen Environment-Key-Gegenfällen; unabhängiger
Wiederlauf 29/29. Produktcode und Timeoutfristen dafür unverändert. Kein
Gesamt-PASS aus diesem Einzeltest ableiten.

R6-Vertrag: docs/acceptance/RC163_R6_WORKFLOW_REVIEW_20261018.md. Elf
Funktionspaare bilden Mensch/Klick, Befehle, ACK, Zielansicht und Ausnahmen ab.
UI-Implementierung und gezielte unabhängige Gegenreviews sind durchgeführt:
eigener laufgebundener Detailsbereich, kompakter Verlauf, direkte Ergebnisse/
Hinweise, private Zuordnungen optional, ACK-Abschluss zur gleichen Übersicht.
„KI-Kopie“ heißt in der Oberfläche nun Export; die Dateien sind allgemein
verwendbar. Physische Altnamen/APIs und Freigabe-/Hashgrenzen bleiben erhalten.
Zusätzlich korrigiert und negativ gegengeprüft: verspäteter Dokument-Close,
Öffnen eines dauerhaften Exportbelegs nach Close, höhere-Ready-Snapshotretirement,
startbereiter Nachfolgelauf mit altem Job und leere Details nach Summarykonkurrenz.
Workspace302, Dokumentrenderer89, andere Frontends46+50, Darstellung46 und
Anleitungsvertrag29 grün. Neue negative Gegenproben nicht entfernt; erste rote
Zwischenläufe bleiben erhalten. Die Tests sind keine native Anwenderabnahme.

Mac-Producer-P3 ist als begrenzter asynchroner Toollifecycle implementiert;
Producer125 und Consumer105 plus unabhängige Toolreihenfolge-/Abort-/Closemodelle
geprüft. Keine echte Darwin-Toolausführung und kein nativer Mac-Nachweis.
Der neue gemeinsame Produktfingerprint lautet
6b4cda0147ae502d137a9759b3366f1148e24cc2cc46de42b68a9fd60b1a8b80.
Erster R6-Gesamtlauf ist korrekt rot beendet: 58/262 grün, dann Desktop-
Quellenassertion, weil sie „acknowledge“ im erklärenden Kommentar als Aufruf
wertete; 0/9 Zusatzgates. Der enge Testfix entfernt nur vollständige
Zeilenkommentare aus der geprüften Codeansicht; identische Verbote plus drei
eingebaute negative Mutationen und 18 unabhängige RAM-Mutationen bleiben rot
bei echtem verbotenem Code. Produktfingerprint unverändert. Dieser rote
Erstbeleg bleibt unter dist/rc163-r6-workflow-final-20261018 erhalten.
Neuer kompletter create-only Lauf bestanden: 262/262 Dateien und 9/9
Zusatzgates, unveränderte 325 Produktinputs und 532 Test-/Scriptinputs.
Windows-Prepare/Clippy/211 Rusttests/Release ebenfalls erneut bestanden;
3 regulär ignorierte Testhelfer sind kein zusätzlicher PASS. Maßgebliche
FINAL-Belege: dist/rc163-r6-workflow-final2-20261018. Das eigene R6-Windows-
ZIP wird dort separat gebaut und geprüft; R5-ZIP bleibt unverändert.
Die nachfolgenden älteren Übergabeformulierungen sind historisch.

### Aktuelle Übergabe an den Nutzer, 18.10., 09:25 UTC

Nach ausdrücklicher Klarstellung des Nutzers am 18.10. ist der Timerauftrag
datasecure-lokales-backlog-fortsetzen per App-Tool auf PAUSED gesetzt;
keine automatische Fortsetzung. Der Nutzer testet selbst am Desktop.
Der bereits gestartete, begrenzte Vollsuite-Prozess schreibt seinen eigenen
Endbeleg; vor dessen tatsächlichem Vorliegen bleibt der Gesamtnachweis offen.
Keine neue Entwicklung oder Folgeprüfung automatisch starten. Ein eventuelles
unfertiges Mac-Producer-P3-Delta bleibt unangewandt und ausdrücklich offen.

Die Desktopfreigabe ist ausdrücklich aufgehoben. Keine weitere UI-Bedienung,
auch nicht aufgrund älterer Automationsanweisungen. Die App bleibt unter der
Kontrolle des Nutzers. Ein neuer OCR-/Vertagen-Test ist vorbereitet, aber noch
nicht gestartet; der letzte Ordnerdialogaufruf wurde mit Escape unterbrochen.
Aktuelles eigenes Testziel ist noch Software DataSecure/RC163-R5-Final-Test-
20261018, nicht das ursprüngliche Software DataSecure/Ergebnisse. Keine
heimliche Einstellungsänderung oder Wiederherstellung über Dateizugriffe.

Neuer Windows-Kandidat, gemeinsamer Fingerprint
30b4f6a9ecaecb0d29fd1da341191384711f3825ed69e959a67afd67262080bd
(325 Produktinputs): ZIP unter dist/engineering-rc163-r5-integrated-final-
20261018, SHA256 eb1c08aa623393b84c1ff4029790cb7ef86837b17c3af1694e6bc38bb11fcbd0.
Alle vier Paketgates bestanden, einschließlich echtem 100-Dateien-Corpus.
Prepare/Clippy/210 Rusttests/Release erneut unverändert bestanden; drei regulär
ignorierte Rusthelfer sind keine zusätzlich bestandenen Prüfungen.

Normale Explorer-Bedienung des exakten Pakets bestätigt:

- Fast+OCR d3611dc1…: 3/3 automatisch freigegeben, sichtbarer Erstexportplan
  vollständig, keine Claimreste. Vorschauabbruch ohne Kopie; danach genau eine
  explizite KI-Kopie mit 3 bytegleichen neutralen Markdown-Dateien. Verlauf
  zeigt Abschluss mit Hinweis, Freigaben und Kopie korrekt; kein zweiter Export
  erforderlich. FRESH-FAST-SUCCESS.json bindet dies an Paket und Outputbytes.
- Geführter Lauf 67b68b62…: OCR aus, Originalnamen mit -anonymisiert; 2/3
  Ergebnisse, ein erwarteter IMAGE_OCR_REQUIRED-Stopp. Beide tatsächlichen
  Vergleiche geöffnet, danach einmalige Sammelfreigabe 2/2 und korrekte frische
  äußere Statusanzeige. Kein KI-Export dieses Laufs angefordert. Eigene
  Eingaben bleiben erhalten; dies ist keine Wiederaufnahmeprüfung.

Die erste abschließende Headless-Runde blieb korrekt rot bei Datei69/262:
ein altes Mac-Ladegate-Modell kannte die neue Static-Core-Approval-Seam nicht.
Enger Testfix mit vier negativen Rollen-/Pinfällen: 42/42 bestanden, Produkt
unverändert. Neuer vollständiger 262+8-Lauf unter dist/rc163-r5-integrated-
final2-20261018 läuft noch; kein Gesamt-PASS und keine Gesamtabnahme behaupten.
Keine Quell-/Test-/Skriptedits während dieses Laufs.

Native Mac-Gate-Nachbesserung NG-01/02 integriert und unabhängig gegengelesen:
späte Protokollfehler bleiben gelatcht; begrenzte Beendigung/Detach und ehrlicher
Cleanupstatus. 24 Modelle und vier ursprüngliche Gegenmodelle grün. Das ist
weiter kein Darwin-/M2-/Paketnachweis. Alle echten Mac-Artefaktgates bleiben
offen; approved_artifacts ist unverändert leer. Keine externe Veröffentlichung.

Enger abschließender Producer-/Final-Core-Quellenreview bestätigt keinen
weiteren P1/P2. Konkreter P3-Robustheitsrest: fünf synchrone Toollaunchstellen
haben nur Node-SIGTERM-Timeouts, keine harte Deadline; kein tatsächlicher
Apple-Tool-Hänger wurde beobachtet. Ein getrenntes unangewandtes Async-Tool-
Delta mit begrenztem Close/Detach und erneutem finalem Abortcheck wird
vorbereitet. Der laufende Windows-Freeze bleibt unverändert. Die übrigen
offenen Toolnamespace-/Home-ACL-/Nachfahren-/APFS-Punkte sind ausdrücklich
Provisionierungsannahmen oder native Gates, keine neu bewiesenen P1/P2.
Bericht: dist/mac-static-core-open-gates-review-20261018/REPORT.md.

### Maßgebliche Integration, 18.10., nach 08:44 UTC

Der folgende Stand ersetzt die älteren Aussagen „Workerfix in Vorbereitung“
und „Mac-Consumer unangewandt“. Die zeitlich bezeichneten Fehlversuche darunter
bleiben historische Nachweise, keine aktuelle kumulative Offenenliste.

- Awaited Worker-Erstbereitstellung integriert: begrenzte Nur-Voreintritts-
  Admission für Publikationsbeleg, Exportclaim und Plan. Kein Callback-/Copy-
  Replay, kein Kernelguard über await, identische opaque Claimfreigabe. Beide
  Worker warten auf das tatsächliche Ergebnis. 50 gezielte Quellenfälle und
  eine echte Windows-C-Gegenprobe mit 84 Assertions bestanden; abschließender
  unveränderter Gesamtstand und normale Explorer-Bedienung noch erforderlich.
- Mac-Static-Core-Consumer39, Provenienzregression, versionierter Producer-R2,
  Layout-/Loader-/Controltests angewandt. Eigene Guardfunktion wird statisch
  in den eigenen Node22-Core eingebunden; Windows behält seinen Addonpfad.
  Gemeinsame Requireclosure227 und frühe Pin-/Rollenprüfung erhalten.
- Producer-Prozessbelege sind jetzt verpflichtend in Provenienzschema /2 und
  damit im Artefaktdigest gebunden. Beide Gruppenabschlussbooleans bleiben
  ehrlich unbestätigt; Child-close ist kein Beweis für alle Nachfahren.
  106 Producer- und 105 Consumer-Quellen-/Childmodelle bestanden. Kein echter
  Mac-Build, keine Artefaktfreigabe oder Signier-/Paketbehauptung daraus.
- Parser-Negativrolle korrigiert: nur der exakte eigene Node-Missing-name-
  Fehler beweist das Fehlen des Builtins, kein beliebiges ERR_INVALID_MODULE.
- Neues Helper-/Producerinventar in der gemeinsamen Sourceidentity. Vorläufiger
  Fingerprint30b4f6a9ecaecb0d29fd1da341191384711f3825ed69e959a67afd67262080bd
  (325 Eingaben); noch kein finales Handoff-ZIP daraus.

Mac bleibt vor nativer Abnahme gesperrt: approved_artifacts ist leer; echte
arm64-/x64-Corebytes, unabhängige Artefaktpins, native Prozess-/Worker-/APFS-
Gates und ZIP-/DMG-/Finderstart fehlen. Developer-ID wird nicht vorausgesetzt;
ein lokaler ad-hoc Seal ist keine Gatekeeper-/Organisationsfreigabe. Der
offizielle getrennte Converter behält seine Vendorentitlements. Offene
Producergrenzen (Toolnamespace, konservative ACLpolicy, Nachfahrenabbruch)
nicht als abgeschlossen darstellen. Keine macOS-Schutzfunktion abschalten.

Die Windows-Quelle wird für denselben fachlichen Featurestack archiviert.
Aktuelle Aufnahme inzwischen vorhanden: dist/rc163-r5-integrated-final2-
20261018/source-snapshot/RC163-R5-INTEGRATED-SOURCE.zip, 873 Dateien plus
Manifest, SHA25681c24e69b0477a1a784a5327d1e757d5614efc96fc009d2169e9734522d80426.
Alle Mitglieder unabhängig bytegeprüft. Selektives Overlay auf Baseline
ec7460741291707b0d0aab4cab3459154bb4bec9, kein autarker Checkout mit Dependencies
oder nativen Mac-Artefakten; RECONSTRUCTION.md beschreibt die Grenze.
Spätere echte Mac-Artefaktapproval verändert die gemeinsame Policy/Identity;
danach müssen beide Zielpakete erneut an dieselbe finale Sourceidentity
gebunden werden. Kein nachträgliches Umetikettieren eines alten Windows-ZIPs.

### Laufende Fortsetzung: Exportdiagnose und Schließvorgang, 18.10.

08:21 UTC: Zusätzliche feste Delivery-Unterphasen und geschlossene Ursachen
integriert, ursprünglicher Wurf/Commit-/Releasefolge unverändert. Export-IO-
Kompatibilität nach echter Regression korrigiert; 49 gezielte Node22-Fälle grün.
Quellfreeze 75812d876adac0385b3c9a77a4823f1c03c154a8c2f274a997428c4c78dc83f0:
Prepare/Clippy/210 Rusttests/Release unverändert bestanden. Neues Diagnose-ZIP
SHA256 d9b3396f15098109ba25fb3772fc08ca2519efd1d41aabc74a15583e222334bf,
vier Paketgates bestanden, darunter echter isolierter 100-Dateien-Corpus
(100 Ergebnisse, 0 Fehler, 79,1 s). Der frühere 41-Dateien-Abbruch ist damit
nicht kausal erklärt oder als behoben bewiesen. Auch die beiden neuen
Gegenläufe desselben unveränderten Pakets sind bestanden (insgesamt drei
frische 100/100-Läufe). Dies ist keine native GUI-/Mac-Abnahme.

Normale Explorer-Fastsession ist vollständig geschlossen, ursprüngliches
Ergebnisziel wiederhergestellt; kein zusätzlicher falscher Retirealarm und
keine zugeordneten Prozesse zurück. Ihre belegte Plan/STANDALONE_BUSY-Ursache
bleibt offen; awaited Nur-Voreintritts-Workerfix wird separat vorbereitet.

08:07 UTC: Neues tatsächliches Diagnoseergebnis auf Paket 5a1a5274, ZIP
ace9b49ab15804abe3cedf1f1566f828bb99fbdf4b6f1ad30da57105b8cbf70f:
210 Rusttests/Clippy/Release bestanden, Paketgates 3/4; isolierter 100-Dateien-
Corpus stoppt an local_delivery_verify/INTERNAL_FAILURE nach 41 Freigaben.
Sein eigener Profil-/Prozessscope ist bestätigt; keine GUIeinstellungen dadurch
geändert. Einzelursache wird weiter eingegrenzt, kein Gesamt-PASS.

Normaler Explorerstart bestätigt Originalsetting und neue Testordnerwahl.
Abweichender direkter sky.launch_app-Start sieht dagegen alten Default und
scheitert im privaten Native-Create mit NTSTATUS c000050b/4395. Der kontrollierte
Startwegvergleich gelingt mit unveränderten Bytes; daraus weder ACLrepair noch
Entfernen von OBJ_DONT_REPARSE ableiten. Benutzerweg maßgeblich dokumentieren.

Genau ein neuer Fast+OCR-GUIlauf 6ff3451f…: drei private Ergebnisse freigegeben,
kein Exportplan, keine sichtbaren Dateien, keine Lease/Claim zurück. Jetzt ist
die feste Erstursache result_export_plan/STANDALONE_BUSY tatsächlich erhalten
(Sidecarsession 94775d3c…, Zeit 1792310614718). Kein Historyretry/AI-Export.
Separater awaited Workerpfad mit begrenzter Nur-Voreintritts-Admission in Arbeit;
keine Verarbeitung/Copywiederholung und kein Guard über await vorgesehen.
Originalergebnisziel per UI erneut sichtbar bestätigt, App normal geschlossen.

Diagnose-R2 und zusätzliche Review-Executor-Brücke integriert; 35 gezielte JS-
Fälle bestanden. Aktueller Quellfingerprint nach dieser Brücke:
79922fcd5b83e691f2a4daf9d12a4b302d4d825f7e75c6ab284fb930ce94ee7f.
5a1-Paket enthält diese letzte Brücke noch nicht. Mac-Producer-V1 vor Integration
mit zwei P2 (unsichere Reopens/Pythonpinabweichung) zurückgewiesen; R2 in Arbeit.
Keine Mac-Artefaktfreigabe oder Developer-ID-/Schutzlockerung.

Der f45-Fastlauf bleibt ein belegter funktionaler Nicht-PASS: drei private
Ergebnisse vorhanden, erster sichtbarer Exportplan nicht erhalten. Erste
Claimakquise und unabhängiger Contentowner sind belegt; die ursprüngliche
Exception zwischen Owner und Plancommit ist nicht protokolliert. Keine
historische Busy-Ursache erfinden und keinen gesamten Export wiederholen.
Getrennte inhaltsfreie Plan-/Copy-/Claimrelease-Diagnose in Arbeit.

Normales Alt+F4 des f45-Kandidaten ist dagegen bestätigt: auf den irreführenden
Retire-Alarm folgt nach acht Millisekunden shutdown ready; beide zugeordneten
Prozesse sind beendet. Enger Rust-P3-Fix jetzt integriert: ausschließlich exakt
STANDALONE_CLOSING unterdrückt den zusätzlichen RecoveryBlocked-Alarm. Die
ursprüngliche IPC-Closing-Diagnose, echte Fehler, Prozess-/Rootpins und Exit70
bleiben erhalten. Sechs gezielte Retirement-Rusttests auf Windows bestanden,
darunter beide neuen Regressionen; kein neuer Gesamtlauf/Paket-PASS daraus.

Mac-Static-Core bleibt unangewandte Implementierungsbasis mit echten offenen
Producer-/Native-Test-/Artefaktgates. Erneuter Abgleich gegen den aktuellen Baum
läuft parallel. Benutzerdateien, bestehende Rechte und alte Läufe unverändert.

Ursprüngliches Ergebnisziel inzwischen per nativer Appauswahl wiederhergestellt
und sichtbar bestätigt. Eigene App normal geschlossen; keine App-/Coreprozesse
dieses Stagepfads mehr vorhanden. Der eigene ungeplante Fastfall bleibt dabei
unverändert: Plan fehlt, alter Claim vorhanden. Beleg
ORIGINAL-RESULT-SETTING-RESTORED.json im f45-Nachweisordner.

### f45bfbf – erster echter Fast-Folgefall bleibt offen, 18.10.

Korrigierter gemeinsamer Freeze f45bfbf12a1248854570ef10f47317b93210cc09713ecc7409f109ce5481c058:
208 Rusttests, Clippy/Release und vier Paketgates unverändert bestanden.
ZIP unter dist/engineering-rc163-r5-processing-admission-final-20261018/,
SHA256 b78a98da350cf1487a607f0087f7bebded5e7b9291ba334a23e969b1ea681c02.
**Noch nicht funktional zur Übergabe freigeben.**

Echter C1-GUI-Erstlauf a9b1ae49… verarbeitet alle drei absichtlich problematischen
Quellen und stoppt sie jeweils mit RESIDUAL_PII; keine Publikation oder KI-Kopie,
keine Lease zurück. Auch die vollständige Zahlenreferenz im Code ist kein
Datenschutz-Ausnahmetatbestand. Beleg C1-STOP-SUCCESS.json, kein erneuter Start.

Anschließender Standard-Fast+OCR-Lauf 6556f59e… / 11a3bae9: drei private
released/released_locally, History complete/result_count=3, Worker Exit0 und
keine Lease. Sichtbarer Output bleibt aber leer; Oberfläche zeigt korrekt
Bereitstellung offen. Kein History-Reparatur-/Exportretry ausgelöst. Claimdatei
vorhanden, finaler Exportplan fehlt; genauer ursprünglicher Fehler ist in den
derzeitigen Logs nicht erkennbar. Direkte Export-/Diagnoseanalyse läuft.
FRESH-FAST-PENDING.json und beide geschlossenen Sessions erhalten.

Eigene App normal geschlossen, keine Prozesse dieses Kandidaten mehr gefunden.
Nur der eigene synthetische Ergebnisordner ist während der noch laufenden
Gegenprüfung weiter als Appziel ausgewählt; vor Handoff ursprüngliches Ziel
C:\\Users\\arkud\\Documents\\Software DataSecure\\Ergebnisse per UI wiederherstellen.

Beide neuen dauerhaften Gegenproben sind jetzt registriert: tatsächlich
ausgeführte batch.js-Komposition mit historischer Rotkontrolle (12/12), eigener
Windows-ArtifactBoundPlan für echte C-Admission (57 Prüfungen, normale Childenden).
Nicht automatisch in CI; explizites Manifest und Runtimehash erforderlich.
Der e5c-Gesamtlauf beendet 255/255 + 7/7 ohne Testfehler, wegen geänderter Eingaben
aber korrekt inputs_unchanged=false/passed=false. Kein neuer unveränderter
Gesamt-PASS dieses f45-Produkts und kein Mac-/Clean-machine-PASS.

### Verarbeitungseintritt und tatsächliche Verdrahtung, 18.10., 06:59 UTC

Der frühere unveränderte 36641cba-Gesamtlauf ist mit 254/254 + 7/7 bestanden.
Die echten Fast-/Vertagen-/Exportteilerfolge dieses Stands bleiben gültig;
der anschließende C1-Ersteintrittsfehler bleibt jedoch ebenfalls erhalten.

Enger Fix integriert: Processing-Admission wiederholt ausschließlich echten
Kernel-Busy vor Callbackeintritt, asynchron und begrenzt. Kein Dokument-/
Maintenance-Replay, kein Guard über await und kein Release unbestätigter Owner.
19 neue und 13 bestehende Kontrollflussfälle bestanden. Beide P3-Statusdeltas
ebenfalls integriert; 386 fokussierte Frontendfälle und separater Quellenreview
ohne neuen bestätigten P1/P2. Noch keine neue Bedienabnahme daraus ableiten.

Zusätzlicher Integrationsfehler sofort vor der Übergabe gefunden: beim Apply
stand die Admissionoption im ähnlichen Review- statt Processingblock. Der e5c-
Zwischenkandidat und seine ZIP sind deshalb **nicht zu verwenden**. Quellenfix
jetzt exakt gegen Revision-2-Zielhash geprüft (batch.js 31ad5c6b…); tatsächliche
Kompositionsregression in Vorbereitung. Der begonnene e5c-Gesamtlauf wird durch
die Korrektur nicht nachträglich zu einem unveränderten PASS. Paketgates geben
wegen Sourcewechsel trotz vier bestandener Einzelgates korrekt passed=false.

Echte Windows-C-Zweiprozessprobe auf neuer eigener privater Fixture: 64 Prüfungen
bestanden, transient 0→1 Aktion, persistent nach 4,695 s null Aktionen, normales
Child-Exit/Close. Nur Rechte der neu angelegten synthetischen Fixture gesetzt;
keine Benutzer-/Apprechte verändert. Ursprünglicher verweigerter Tempversuch
und historische Belege bleiben erhalten. Neuer Windowsbuild/Kandidat läuft
unter dist/rc163-r5-processing-admission-final-20261018/.

Mac bleibt echte offene Implementierungs-/Packagingarbeit: statischer Provider,
versionierter Producer und native Testmigration sind noch nicht Produkt; finale
arm64-/x64-Cores samt Freigabepins fehlen. Nicht als bloß ausstehenden M2-Klick
oder als bereits gelöste Library-Validation-Grenze darstellen. Keine Apple-
Schutzlockerung, Zertifikats-/Runner-/Releaseaktion aus dieser Runde.

### Reale Bediengegenprobe, 18.10., 06:07–06:39 UTC

Freeze 36641cba: nativer Windowsbuild (208 Rust, Clippy, Release) und vier
Paketgates einschließlich 100-Dateien-Corpus bestanden. Neuer frischer
Schnellweg mit OCR tatsächlich 3/3 sichtbar bereitgestellt und automatisch
freigegeben. Vorschau abgebrochen: keine Kopie. Anschließend genau ein
ausdrücklicher Export, drei bytegleiche neutrale Markdown-Dateien ohne private
Begleitdateien. Auftragskarte, Schrittanzeige und abgeglichene Verlaufs-Laufkarte
zeigen Abschluss mit Hinweisen und 3/3 Kopie; keine Wiederholung nötig.

Geführter eigener OCR-Lauf: ungespeicherte Korrektur, Vertagen, normales Ende,
Explorerneustart ohne Autorun, bewusste Wiederaufnahme und mehrminütige offene
Prüfung, zwei OCR- und eine Personenentscheidung, Originalvergleich und eine
manuelle Dokumentfreigabe bestanden. Sechs erwartete Identifikatormasken im
sichtbaren Ergebnis, keine ungespeicherte Korrektur und keine KI-Kopie dieses
Laufs. Zwei P3-Anzeigelücken dabei bestätigt: vertagte Schrittanzeige bleibt
auf Warten; zurückbehaltene Auftragskarte übernimmt frische Dokumentfreigabe
noch nicht. Kumulatives enges Delta mit 386 RAM-Fällen vorbereitet, unangewandt.

**Neuer früher Busy-Stopp:** zusätzlicher frischer C1-Fastlauf 610d803b… /
3191e870 stoppt vor erster Verarbeitung an OWNERSHIP_CONTROL_BUSY. Alle drei
Quellen pending/sealed, keine Lease/Publikation/Freigabe/Kopie. Das ist kein
Datenschutztest-PASS. Direkte frühe Kontrollflussanalyse läuft. Keine blinde
Fortsetzung. Vier authentische geschlossene Sitzungslogs und drei gefilterte
GUI-/Hashbelege unter `dist/rc163-r5-lease-completion-20261018/` erhalten.
Originale Ergebniseinstellung wiederhergestellt, eigene App normal beendet.

Erster unveränderter 254+7-Lauf endet bei Datei 151 an fehlender kanonischer
Erreichbarkeit der neuen nativen Leaseprobe, ausdrücklich kein Gesamt-PASS.
Nun eigenständiger argumentgebundener Einstieg im zentralen Runner, keine
Aufnahme in quellenbasierte CI und kein Produktbytewechsel. Direkte Probe
bestanden. Neuer unveränderter Gesamtlauf unter
`dist/rc163-r5-final-gates-20261018/` aktiv. Kein Produkt-/Testedit währenddessen.

Mac: Consumer/Producer/Layoutdelta weiterhin unangewandt. Zusätzlicher
Producer-Hardening-Folgediff schließt nichtblockierende gebundene Reads und
direktes Exit/Close-Handling in Modellen (31 Fälle). Keine reale Prozessbaum-,
Compiler-, Core-, Paket- oder Finderattestation. Beide finalen Coreartefakte,
Pins, native Testmigration und normaler M2-/Intel-Erststart bleiben offen.

### Integrierte Abschlussrunde, 18.10., 05:56 UTC

Der unveränderte 6e5d-Gesamtlauf ist mit **252/252 + 6/6**, Eingaben
unverändert, beendet. Dies ist ein gültiger automatisierter Nachweis dieses
alten Stands, aber keine Heilung seines echten frischen Fast-GUI-Fehlers.

GUI-12 nun im Quellcode korrigiert: ein äußerer synchroner Rootguard für
Leasefreigabe und anschließende Lifecycle-Transaktion, zwei sequenzielle
logische Owner. Nur exaktes Kernel-Acquire-Busy vor Callbackeintritt erlaubt
endlichen asynchronen Backoff (höchstens elf Versuche, angeforderte Wartezeit
4.585 ms, monotone 5-s-Grenze für neue Versuche). Kein Aktions-/Parser-/
Publikationsreplay und kein Guard über await. Runner wartet auf den Abschluss,
auch falsy Primärfehler bleiben erhalten.

Parent-Endecallbacks verwenden nun den tatsächlichen Claim als WeakMap-
Capability mit privater zufälliger Lease-Nonce. Keine nachträgliche PID-
Autorität; separate Worker dürfen nur ihre eigene bestätigte Prozessinstanz
freigeben. Intake-Parent erfindet keine workerseitige Capability. Alte Journale
bleiben lesbar, keine Datenmigration und keine Rechteänderung.

16 fokussierte Suite-Dateien bestanden auf dem zusammengeführten Erststand.
Nach zusätzlichem Anzeige-Cachefix 252 Workspace-/89 Dokumentrendererfälle
grün. Zwei getrennte direkte Quellengegenreviews bestätigen die jeweiligen
Deltas ohne neuen P1/P2; kleine Cache-/ID-Reste wurden gezielt geschlossen.
Neue native Windows-Zweiprozessprobe mit realem C-Guard und echten Journal-
Fixturebytes besteht für Non-Zero-/Zero-Day: einmalige Schritte, konkurrierendes
Kind genau zwischen den Schritten verweigert, danach zugelassen, fünf Kinder
bestätigt beendet. Synthetischer Finishadapter ist ausdrücklich kein Beleg
des gesamten Dokument-/Retentionspfads.

Neuer Freeze `36641cba0998b7d7cf1c39a4e921e449fd42c78ae73b5faa8f2d792f45d4b81b`:
nativer Gesamtbuild und **254+7**-Gesamtlauf gestartet. Neue Belege unter
`dist/rc163-r5-lease-completion-20261018/`; neue ZIP und reale Fast-/Vertagen-/
Neustart-/Exportgegenproben stehen noch aus. Keine Freigabe daraus ableiten.

Mac: ergänzender Zwei-Dateien-Testmigrationspatch für drei Bundle-Rollen
vorbereitet, weiter unangewandt. Echte Static-Core-Gates benötigen den
gebundenen App-/Core-Kontext, nicht nur einen ausgetauschten Manifestnamen.
Keine Scheingates oder erdachten Freigabepins; M2/Intel bleiben unbewiesen.

### Echte Folgeprüfung 18.10., 05:10–05:37 UTC

6e5d ist weiterhin **kein funktional abgenommener Kandidat**. Vier Paketgates
grün/unverändert; der neue vollständige Headlesslauf ist noch aktiv. Der alte
c76b-Lauf bestand 252+6 Dateien, aber mit geänderten Eingaben und deshalb
ausdrücklich keinem Gesamt-PASS.

Praktisch bestanden: Fortsetzung des eigenen früheren Schnellwegs, 3/3 lokal
freigegeben, sechs vorherige Publikationsdateien unverändert. Neuer geführter
Lauf mit 2/3 Ergebnissen und erwarteter OCR-aus-Auslassung: Originalvergleich,
zwei Freigaben, Vorschauabbruch ohne Kopie, danach genau eine bytegleiche
KI-Kopie. Obere Schrittanzeige und Verlaufs-Laufkarte zeigen denselben
bestätigten Abschluss mit Hinweisen; Originale unverändert.

**GUI-12/P2 bestätigt:** Ein frischer Schnellweg mit OCR erstellt privat 3/3
Ergebnisse, erreicht aber die sichtbare Bereitstellung nicht. Der Wrapper
gibt die Executorlease erfolgreich frei und eröffnet für die auch bei
Nicht-Zero-Day-Läufen aufgerufene Lifecycle-Nacharbeit erneut einen Guard.
Dortiges Kernel-Busy wirft vor dem sichtbaren Export. Zwei unabhängige
Quellenreviews bestätigen diesen Pfad; der konkrete konkurrierende Aufruf
ist nicht bewiesen. Keine blinde Wiederholung oder Exportauslösung.
Zusätzlicher Parent-Exit-/PID-Reuse-Vertrag wird eng gegengeprüft.

Eigene geschlossene Originalprotokolle und gefilterter Lauf-/Hashbeleg unter
`dist/rc163-r5-review-control-20261018/FRESH-FAST-FAILURE.json`. Ursprünglicher
Ergebnisordner in der App wiederhergestellt, eigene App normal beendet.
Alle privaten Publikationen und historischen Fehlerbelege bleiben erhalten.
Korrekturen zunächst als getrennte Deltas vorbereiten, um den laufenden
Gesamttest nicht nachträglich zu entwerten. Keine macOS- oder M2-Abnahme.

### Neuer unveränderter Kandidat, 18.10., 05:06 UTC

Quellfingerprint `6e5d75478ff62a3700b653a74c38240d28b13da9af52515803471fbf3111bd77`:
Prepare, Clippy, 208 Rusttests (drei reguläre Helfer ignoriert) und Release
bestanden, Eingaben unverändert. Review-Orchestrator-P2 inklusive echter
Pause-Control-Verweigerungen vor/nach OCR-Antworten korrigiert; Review-Parent
leitet feste Diagnosen ohne zusätzliche Autorität weiter. 40 Orchestrator-
und 86 Startupfälle sowie 3 Diagnoseproben grün; begrenzter Gegenreview ohne
neuen bestätigten Delta-P1/P2.

ZIP create-only unter `dist/engineering-rc163-r5-review-control-20261018/`,
SHA256 `da0834d1c41f80d7cee0f637545f89a248040c03c3acdda2ae04b7ce3d26d8cc`.
Archiv/Staging/EXE-Fingerprint bytegeprüft, weitere Paketgates noch laufend.
835 Quellen-/Prüf-/Builddateien separat in `source-snapshot/RC163-R5-SOURCE.zip`
bytegeprüft erhalten, Quellbeleg unter `dist/rc163-r5-review-control-20261018/`.
Keine funktionale Abnahme oder Veröffentlichung daraus ableiten.

Der ältere c76b-Volltest hat inzwischen die frühere Review-IPC-Fehlerstelle
passiert, bleibt aufgrund Inputänderung trotzdem kein gültiger Gesamtnachweis.
Neuer unveränderter Headless-Gesamtlauf folgt nach seinem Ende. Der eigene
alte Schnellweg hat noch zwei freigegebene und ein publiziertes/unbestätigtes
Ergebnis; alle drei Originalpublikationen sind vor der neuen GUI-Fortsetzung
gehasht (`OWNED-FAST-BEFORE.json`). Keine weitere Fortsetzung erfolgt blind.

Mac-Delta mechanisch erneut geprüft, weiterhin unangewandt: zusätzlich sind
Relocator-/Layouttests auf drei Rollen, echte Static-Core-Konkurrenzgates und
die kontrollierte Artefaktzuführung im Workflow nötig. Beide echten versiegelten
Core-Artefakte/Pins fehlen. Windows-Erfolg ersetzt weder diese Integration noch
Finder-/ZIP-/DMG-/M2-Nachweise; kein Abschalten von OS-Schutzmaßnahmen.

### Folgerunde 18.10., 04:55 UTC: Dokument- und Reviewkontrolle

Dokument-Metadaten verwenden jetzt die synchrone Guardtransaktion. Die genau
drei asynchronen Exportlebensdauern geben dieselbe vor Aktionsbeginn erfasste
Epoche nach begrenztem Busy-Backoff frei. Tatsächliche native Konkurrenzprobe:
20/20 (14 verweigert, 6 erlaubt), darunter ein separat gestarteter echter
Guard-Konkurrent während eines Async-Exports; Aktion genau einmal, eigene
Epoche anschließend freigegeben. Kein OS-Schutz oder realer ACL verändert.

Acquire-Busy wird nicht mehr als beschädigte/missing Publikation gewertet.
Einzelne idempotente Metadatenoperationen haben begrenzte Wiederholungen;
keine Wiederholung von Parser, Datenschutzverarbeitung oder Publikation.
Postcommit bleibt bei fehlender Bestätigung erhalten. 101 gezielte Fälle
und 50 automatische Datenschutzfälle bestanden, kein Gesamtnachweis.

Im anschließenden Aufruferreview zwei weitere P2 im Review-Orchestrator:
einmaliger Epoch-Release trotz Busy sowie Controlfehler als Deferred-Review
mit Journalwrite. Beide werden eng korrigiert und separat gegengeprüft.
Der währenddessen gestartete Freeze `c76bdd86…` ist wegen geänderter Eingaben
kein gültiger Kandidat: Rust/Clippy/Release erfolgreich, aber dessen
Gesamtbeleg ausdrücklich `inputs_unchanged=false`, `passed=false`.
Keine Teilnachweise zusammenaddieren. Neuer unveränderter Freeze folgt.

### Neuer realer Befund, 18.10., 04:25–04:43 UTC

Auch `0f47c66c…` ist **noch kein Abnahmekandidat**. Rust/Clippy/Release grün,
Vollsuite bei 40/252 am Review-IPC abgebrochen. Corpus-Gate scheiterte zuerst
an einem Statusfehler; sein Cleanup überschrieb die Ursache und löschte noch
verwendete eigene Testsnapshots. Harness nun korrigiert: Fehlercodes und
Fehlscope bleiben erhalten; Cleanup nur nach bestätigter Quieszenz/Close.

Echte Explorer-Fortsetzung des eigenen Schnellwegs übernimmt CSV bytegleich
und verarbeitet TXT; PNG bleibt nach Publikation unbestätigt. Keine weitere
blinde Fortsetzung/kein Export. Neue Dokument-Control-Release-Lücke bestätigt
und synchrone Storeaktionen umgestellt; genau drei native Exportlebensdauern
bleiben asynchron. Zusätzlich Sourceadapter-EEXIST-Race typisiert, Diagnose-
Ursache über Postcommit erhalten und Fertig-Häkchen bei nichtterminalem Halt
entfernt. Native Konkurrenzprobe einschließlich Dokumentkontrolle 17/17 grün.
Async-Export-Release-Busy wird noch eng nachgesichert; Acquire-Kontention
gegen echte Integritätsfehler im Publikationsreader zusätzlich gegenprüfen.

Authentische geschlossene Sitzung und eigener Lauf:
`dist/rc163-r5-sync-control-20261018/FAST-RESUME-GUI.json`.
Ursprünglicher Ergebnisordner per UI wiederhergestellt, App normal beendet.
Weitere Freigabe-/GUI-Gates werden erst mit neuem gebundenem Quellstand
wiederholt (`dist/rc163-r5-document-control-20261018/`). Mac-Static-Core bleibt
unangewandt und unbewiesen; kein neues M2-/Intel-/Clean-VM-PASS.

### Folgerunde 18.10., synchrone Steuerung

GUI-06-Korrektur und UX-07-Abschlussanzeige sind im aktuellen Quellcode
integriert, noch nicht im vorangegangenen `dc11477b…`-ZIP. Acquire/Aktion/
exakte eigene Freigabe teilen für synchrone Mutationen eine Capability;
asynchrone Verarbeitung bleibt getrennt. Zwei unabhängige begrenzte
Quellenreviews ohne neuen bestätigten Delta-P1/P2. Main: native
Zweiprozessprobe 14/14, Pause-Control 21/21, Active-Lock 30/30, Delivery 23/23,
Gateway 50/50, Workspace 244/244, Workflow 44/44, Dokumentprüfer 89/89 grün.
Vollfreeze/Build/Paket-/GUI-Gegenprobe folgt unter
`dist/rc163-r5-sync-control-20261018/`; diese Einzelnachweise sind keine neue
Gesamtabnahme. Details und Mac-Grenzen:
`docs/acceptance/RC163_R5_SYNC_CONTROL_20261018.md`.

### Nachtlauf 18.10., Stand 03:50 UTC: neue echte Bediengegenprobe

Der lokale Quellstand `dc11477b60e01cc04cdc5d1ff66be131c07286e820263117cffc35bdff6267af`
ist gebunden gebaut: 208 Rusttests bestanden, drei reguläre Helfer ignoriert,
Clippy/Release und vier isolierte Paketgates grün. ZIP:
`dist/engineering-rc163-r5-epoch-release-20261018/`, SHA256
`b7d3b78de73595bc3f084b09d9cf1d9300ab31c2c6fbc592ef639b8b59a8b4c8`.
Normaler Explorer-Start, eigener frischer Ergebnisordner, Aufnahme von drei
synthetischen Quellen und geführte Anonymisierung praktisch bestanden:
zwei Ergebnisse, eine erwartete OCR-aus-Auslassung. Beide Ergebnisse im
Originalvergleich geprüft und ausdrücklich freigegeben. Vorschauabbruch
erzeugt keine Kopie; danach genau ein ausdrücklicher Export mit zwei neutralen
Markdown-Dateien. Kopien hashgleich zu Ergebnissen, Originale unverändert,
synthetische Identifikatoren entfernt, Sachinhalte erhalten. Nachweis
`dist/rc163-r5-epoch-release-20261018/NORMAL-GUI-BYTES.json`.

**Keine Gesamtabnahme:** Die Laufkarte im Verlauf belegt den fertigen Export
korrekt, während die obere Schrittanzeige und Auftragskarte noch zur Freigabe
auffordern (neuer UX/P2). Der anschließende Schnellweg mit OCR scheitert
ohne Pauseklick am Steuerungssperrübergang: erst
`STANDALONE_OWNERSHIP_CONTROL_BUSY`, dann `STANDALONE_PAUSE_CONTROL_BUSY`.
Die logische Pause-Steuerungssperre bleibt beim lebenden Sidecar; erste CSV
privat publiziert, weitere zwei Quellen unverarbeitet/pending, kein Export.
Authentische Sitzung und geschlossener Fallnachweis unter
`dist/rc163-r5-epoch-release-20261018/FAST-*`. App geordnet geschlossen;
keine alten Locks, ACLs, Profile oder Läufe geändert. Bisheriger Ergebnisordner
ist nach dieser Fehlerrunde noch über die App zurückzustellen.

Der breite 251+5-Lauf bestand 172 Testdateien, brach dann wegen eines fehlenden
VM-Mock-Moduls im Worker-Orchestrierungstest ab. Produkt-/Prüfeingaben bis
Laufende unverändert; ausdrücklich kein vollständiges PASS. Testharness wird
mit echtem geschlossenem Diagnosehelper berichtigt, danach neuer Gesamtlauf.
Pause-Transaktion und Abschlussanzeige werden unabhängig direkt am Quellcode
gegengeprüft und korrigiert. Kein M2-/Mac-/Clean-VM-Nachweis.

02:58 UTC: echter normaler Explorer-Start c0bf bestätigt Konfiguration und
Dateiauswahl, aber erster synthetischer geführter Anonymisierungslauf ist
NICHT bestanden: eigene CSV privat publiziert/delivery_pending, nachfolgende
TXT/PNG sicher mit INTERNAL_FAILURE gestoppt. Kein blindes Fortsetzen oder
Export; weitere Bedienfälle bis Ursachenklärung nicht ausgeführt. Originale
unverändert, vorheriger Ergebnisordner über UI wiederhergestellt, App geordnet
beendet. Originaldiagnosepaar, App-Diagnosepaket und eigener Batch gesichert
unter dist/rc163-r5-configure-probe-20261018/EXPLORER-*.
Quellenreview des tatsächlichen Finalisierungs-/Journal-/Reviewübergangs läuft.
Alle vier c0bf-Paketgates grün (einschließlich Quelladapter-Schnellweg, NICHT
native Rust-Veröffentlichung); vollständiger 249+4-Lauf um 03:11 UTC bestanden,
Produkt- und Prüfeingaben unverändert. Kein
vollständiges PASS/keine Bedienabnahme aus den technischen Gates ableiten.

Vorangehende Diagnose-/Startkontextbelege (02:24–02:45 UTC):
`c0bf60a95a9369d2bd83d78fb2bc62cf2ae9e32ded5314123d69993238cdc75c`.
Wichtige Revalidierung 02:45 UTC: normaler Explorer-Doppelklick desselben
c0bf-Pakets zeigt die echte bisherige Ergebniseinstellung und speichert den
Wechsel zum eigenen frischen Testziel erfolgreich. GUI-04 wurde bisher im
Sky-/exec-Startkontext beobachtet; dessen AppData-Neuanlagen werden trotz
fehlender Package-Identity-Abfrage physisch in den Codex-LocalCache umgeleitet.
Keine Package-Identity/keine aktive Legacy-UAC-Virtualisierung beweisen also
NICHT die Abwesenheit dieser Dateisystemumleitung. Keine Schutzflags oder
Bestandsrechte gelockert, keine Profile migriert. Produktiver Root bleibt.
Quellengebundener nativer Komplettlauf: 203 Rusttests/3 ignorierte Helfer,
Clippy/Release grün. c0bf-ZIP 07087106b4088a1700cc6565b2378a5e6a39bfdcf534714d0f9bc7bb721bd6ac,
1140 Einträge/112312003 Bytes inventar-/stagegleich. Positiver normaler
Ordnerwechsel war noch keine funktionale Lauf-/Exportabnahme; deren danach
fehlgeschlagener Lauf steht oben. Vier Paketgates mittlerweile bestanden;
vollständiger 249+4-Lauf bei unverändertem c0bf-Quellstand bestanden
(HEADLESS-FINAL.json). Der reale GUI-05-Lauffehler bleibt davon unberührt.
Native Configure-Stufen/geschlossene IO-Klasse/optionaler OS-Code werden ohne
Pfade oder Fehlerpayload erfasst und im Diagnoseexport erhalten. Kontexttext
erklärt die unveränderte bisherige Einstellung. Zwei unabhängige Quellenreads,
211 Workspace- und 35 Desktop-Vertragsfälle grün; Clippy sowie drei gezielte
Rustfälle grün. Tatsächliche Node/C-Sperre während Rust-Configure: frischer
Owner-only- und vorhandener Capability-Root beide erfolgreich, ACLs erhalten.
Die synthetische Probe allein löste GUI-04 ausdrücklich NICHT auf. Die
anschließende Startkontext-Gegenprobe oben ist getrennt zu bewerten.
Keine Mac-/vollständige Bedienabnahme behauptet.
Der getrennte 1dcf-Restlauf 46–249 bestand 204/204 plus vier Zusatzgates
bei unveränderten Inputs; weiterhin kein vollständiger 249+4-PASS.

Vorheriger 1dcf-Nachweis: Der bestehende Windows-Root ist nicht
allein wegen Capability-ACEs als fremd beschreibbar zu bewerten. Die zwei
Quellenreviews und 11 native Windows-Authz-In-Memory-Gegenfälle bestätigen
den bisherigen Fehlalarm. Rechte und Daten bleiben unverändert; die enge
SID-Klassifizierung und historische Bootstrap-Auflösung sind im Produkt
korrigiert: 114 native Guard- und 239 Integrationsassertions sowie 200
Rusttests, Clippy und Releasebuild grün. Neuer 249+4-Gesamtlauf/Paketierung
laufen. Fingerprint `1dcf663b411706eebf582772d8564e2d1135dfcbdb29ca4723800f1afff7868b`.
Noch kein positiver GUI-/Mac-/Clean-VM-Nachweis dieses Standes.
Kein pauschales Abschalten der Schutzprüfung.

Echte anschließende 1dcf-GUI-Probe: bestehender privater Root wird jetzt
akzeptiert, Core/Status/Kontext erreichbar. Ordnerdialog geöffnet und eigener
neuer Testzielordner erreicht, aber native Provisionierung antwortet
`AI_EXPORT_CONFLICT`, bevor die Konfiguration gespeichert wird (GUI-04/P2,
Ursache noch nicht bewiesen). Zwei leere eigene Ausgabeunterordner bleiben
erhalten; keine Dokumentläufe gestartet, alte Konfiguration und ACLs erhalten.
App normal beendet, Diagnosepaar gesichert. ZIP bleibt nicht abgenommen.
Alle vier isolierten Paketgates grün. Neuer 249+4-Lauf brach bei Datei46
an fehlendem kanonischem Guard-Buildinput ab, 45 bestanden; korrekter
kanonischer Guard inzwischen gebaut, identische Binärbytes. Diagnostischer
Restlauf ab46 separat; kein vollständiges PASS daraus ableiten.

### 18.10.2026: R5-Quellenkorrekturen in Arbeit, keine neue Abnahme

Der zusätzliche intensive Standalone-Review des R4-Quellstands fand elf neue
Befunde (1 P1, 8 P2, 2 P3). Sie werden auf ausdrücklichen Auftrag korrigiert,
zuerst die Identifier-/Residual-Lücke. Frühere grüne R4-Nachweise sind kein
Gegenbeweis zu diesen neuen Fällen. Bestehende Test-ZIPs bleiben unverändert;
neue Quellenänderungen sind nicht in ihnen enthalten. Die elf Ausgangsbefunde
samt mehreren Folgekorrekturen sind implementiert und gegengeprüft. Der stabile
62c-Endlauf bestand 249/249 Headless-Dateien bei unveränderten Inputs;
Windows-Rust/Clippy und isolierte Paketgates sind grün. Eine neue unabhängige
Gegenprobe bestätigt dennoch einen P1: literale C1-Zeichen in Office-Text/CDATA
lassen Identifikatorziffern bis zur automatischen Freigabe und zum Export
erhalten. Der gebaute R5-Zwischenkandidat ist deshalb NICHT zur Abnahme
empfohlen. OOXML-Eingang, gemeinsamer Privacytext und tatsächliche Exportbytes
sind inzwischen korrigiert, einschließlich zwei nachgebesserter Folge-P2 und
Regex-Fehlalarm. Abschließende unabhängige 37 API-Gegenproben ohne weiteren
bestätigten Delta-Befund; 164 PII- und 49 Publikations-/Exportfälle grün.
Neuer stabiler Endlauf a395: 249/249 plus vier explizite Zusatzgates bestanden,
Produkt-/Prüfinputs unverändert. Der gebundene Windows-Build und das neue ZIP
`dist/engineering-rc163-r5-c1-20261018/` sind fertig; Paketgates, echtes
Core-/Guard-Laden, synthetischer Korpus und Quellenadapter-Inhaltsoracle
sind grün. Echte anschließende Windows-GUI-Probe im normalen Profil scheitert
jedoch vor Ready an STANDALONE_OWNERSHIP_STORAGE_UNSAFE; keine Bedienfälle
bestanden. Konkrete Ursache wird fälschlich durch generische Recoverytexte
verdeckt, 15 automatische Neustarts; Quellenrennen und Testlücke bestätigt
(GUI-01/P1). Diagnosen außerdem build_id=unidentified (GUI-02/P2). Kein
Rechte-/Guard-Bypass; diese Fixes vor neuem Paket. Sichere Windows-Erstanlage
(GUI-03/P2) zusätzlich quellenbestätigt: nativer geschützter Leaf statt
unsicherer Node-ACL-Vererbung, bestehende Roots niemals automatisch reparieren.
GUI-01/02 und Erstanlage lokal implementiert. Neue 7d53-Runde: Clippy,
196 Rusttests / 3 regulär ignorierte Helfer und Releasebuild grün; drei
echte Rust→Node→C-Namespaceproben. Neues ZIP gebaut und inventargeprüft.
Negative echte GUI bestätigt feste Ursache, korrekte Build-ID, nur 1+1
bewusste Starts und Diagnoseexport ohne Core. Positiver Bedienweg bleibt
am bestehenden unsicheren Root gesperrt; Rechte unverändert. Zusätzlicher
P3 bei unbekannter nativer Fehler-Epoch/Snapshotausfall inzwischen behoben;
171 Workspace-/34 Vertragsfälle sowie neuer b28e-Rust-/Clippy-/Buildlauf grün.
7d53-Breitlauf war rot an einem alten Guard-entfernenden Teststub (14/14
gezielt nachgebessert), alle vier 7d53- und b28e-Paketgates grün. b28e-Breitlauf
rot bei Datei 60/249 an weiterer veralteter Modellannahme; 38/38 nachgebessert,
diagnostischer Restlauf 61–249 separat. Kein vollständiger grüner Endlauf.
Ein weiterer P2 nach Ready und anschließendem Kontextfehler ist
bestätigt und wird getrennt korrigiert. Alle bisherigen R5-ZIPs
bleiben NICHT zur Bedienabnahme empfohlen.
Kein akzeptierter finaler R5-Quellfreeze; a395 ist ein unveränderter
fehlgeschlagener Evidenzsnapshot mit eigenem Quellenarchiv. Regelversion de-business/5 übernimmt alte
Datenschutzfreigaben nicht stillschweigend; U+FFFD stoppt konservativ.
Neu erlaubt: Windows-Desktopprüfung, ausschließlich zentral beim Hauptagenten,
nach korrigiertem Paket. Kein M2-, Runner-, Push- oder Releasevorgang.
Mac-Folgeauftrag MAC-CERT-01..04 aktiv: eigener versionsgebundener Core mit
statisch eingebundenem Guard, ohne Developer-ID/Apple-Einreichung und ohne
Abschaltung von Library Validation. Reiner Node-Quellprototyp vorbereitet,
noch kein Mac-Build-/Ladenachweis. Lokales ARM64-ad-hoc-Sealing bleibt von
externer Apple-Signierung zu unterscheiden. Spätere Mac-Integration benötigt
neuen gemeinsamen Quellfreeze und erneute Windows-Regression.
[Arbeitsbacklog und spätere Nachweise](../acceptance/RC163_R5_FIX_REVIEW_20261018.md).

## Historische Nachweise bis R4 (kein aktueller R5-Abschluss)

Stand: 17.10.2026 · 3.2.0-rc169 lokaler Windows-R4-Final-Testkandidat gebaut und ohne GUI geprüft; veröffentlicht bleibt Standalone RC162 für Windows und beide Mac-Architekturen; native Windows-/M2-Zielhostabnahme offen; Linux RC159 / Cowork RC151

### Gezielter R3-Abschlussreview: zusätzliche Fixes F13/F14

Der eingefrorene R3-Quellstand und sein ZIP sind unverändert gegengeprüft.
Windows- und Mac-Review fanden keinen weiteren OS-spezifischen P1/P2.
Der Architekturreview fand eine fehlende frühe Manifestbindung bei
Einzelentscheidungen (F13); die zusätzliche Frontend-Gegenprobe bestätigte
eine alte Post-ACK-Antwort nach Wiederöffnung desselben Laufs (F14).
Beides ist im gemeinsamen Code korrigiert und unabhängig gegengeprüft; F14
schützt auch verspätete Fehler einer älteren initialen Öffnungsanfrage.
Final **242/242 Headless-Dateien**, **167 Rust-Tests / 3 regulär ignorierte
Testhelfer**, Clippy, **89 Rendererfälle**, echter Node→Rust-Export und acht
echte Zwei-Prozess-Abbrüche bestanden. Der Gesamtlauf bestätigt unveränderte
Produkt- und Testdateien vom Anfang bis zum Ende. Vollständige isolierte
Paketprobe und Inhaltsoracle am endgültigen ZIP ebenfalls bestanden.

Aktueller gemeinsamer Quellenfingerabdruck:
`95113c1e8d31a193186d0f47a1008f536f99be4c94dd453c8823afb806bacd6a`.
Das endgültige lokale Paket liegt unter
`dist/engineering-rc163-post-review-20261017-r4-final/`;
Quellen und Lockdateien für den späteren Mac-Build unter
`dist/rc163-r3-final-review-20261017/RC163-R4-SOURCE.zip` mit separatem Freeze.
Das Vorabpaket `...-r4/` enthält den letzten F14-Catch-Fix nicht und ist
nicht der aktuelle Testkandidat. R3-Archive bleiben unverändert.
Keine Desktopbedienung, Mac-Runner, M2-Probe oder Veröffentlichung.
Echte Windows-/Clean-VM-Abnahme, native Mac-Kompilierung und Pfadraces,
Signier-/Ladeprüfung, Developer-ID/Notarisierung und M2/Finder bleiben offen.
[Abschlussreview und neue Nachweise](../acceptance/RC163_R3_FINAL_REVIEW_20261017.md).

### Voriger R3-Nachweis: Standalone-Fixrunde, nicht das alte RC163-R2-Paket

Der neue Auftrag konzentriert sich auf Windows/macOS-Standalone. F01–F12
sind lokal im Quellcode bearbeitet: exakte Office-/OCR-Koordinaten, statische Windows-CRT
mit tatsächlichem PE-Gate, nicht blockierender nativer Diagnoseworker,
aktuelle Core-Segmente im begrenzten Diagnoseexport, unabhängig sichtbarer
Kopieabschluss und Diagnosezugang im Modal, aufruflokal sparsamere History,
kumulativer Kopie-/OCR-Hinweisstatus und paketgebundene Startanleitungen.
Die allgemeine History-Inventur bleibt bewusst frisch und O(N); kein
persistent gespeicherter Freigabe-/Integritätscache wurde eingeführt.
Der zusätzliche F11-Kontext bindet Journal und Dokumentprojektion an dasselbe
frühe Manifest. Der Mac-Relocator verwendet native verzeichnisrelative
Build-Mutationen; seine echte Apple-Clang-/Race-Probe bleibt vor Mac-Paketen
zwingend und hier NOT_RUN.

Unabhängiger Quellengegenreview und gezielte Tests sind erfolgt; die
breite Headless-Regression mit 239 Dateien ist bestanden; neue und während
des Reviews geänderte kritische Gates wurden zusätzlich separat ausgeführt.
Für diesen damaligen R3-Nachweis wird kein einzelner 242-Dateien-Lauf behauptet;
der neuere R4-Final-Gesamtlauf steht oben. Die vollständige isolierte
Paketprobe mit beiden Zwecken, OCR, Vertagen/Neustart, Schnellweg, Widerruf,
Export und Verlaufs-/Zielordnerabgleich ist ebenfalls bestanden.
Native Windows-Rust-Tests/Clippy, 29 echte Office-/OCR-Gruppen, 16 Kontextfälle,
62 Backendfälle, acht echte Node-/Rust-Prozessabbrüche und der unabhängige
Inhaltsoracle am neuen Windows-R3-ZIP sind bestanden. Der Release-Build und
das 112.212.581-Byte-ZIP samt tatsächlichen PE-Imports sind geprüft.
Quellenfingerabdruck: `c129d14f15071def661ae8dc21ff60012efd5fec5806f49ad58926fe4d610a18`.
Das neue Paket liegt separat unter
`dist/engineering-rc163-post-review-20261017-r3/`.
Kein Desktop wurde bedient,
kein Release/Push/Runner ausgelöst. Das frühere RC163-R2-ZIP ist unverändert
und enthält diese neuen Fixes nicht. Die spätere M2-Probe bleibt ein eigenes
Gate mit demselben neuen Quellen-Freeze wie Windows. Developer-ID und
Notarisierung sind offen. H01/H02 für Cowork sind zurückgestellt; das
ausdrücklich gewählte Hostvertrauen bleibt unverändert und ist dokumentiert.
[Befunde, Quellentscheidungen, Nachweise und offene Grenzen](../acceptance/RC163_POST_REVIEW_FIXES_20261017.md).

### RC163: lokales Windows-Testpaket und gemeinsamer Quellstand-Freeze

Auf ausdrücklichen Auftrag werden die verbliebenen Clippy-Befunde ohne
Lint-Unterdrückung bereinigt und der integrierte Stand erneut geprüft.
Getrennte Quellenreviews decken Rust/IPC/OS-Besitz, fachliche Benutzerführung
und die Paket-/Runtime-Projektion ab. Erst nach den Prüfungen werden der
vorgesehene Quellstand und seine gesperrten Abhängigkeiten lokal festgehalten
und daraus ein neues Windows-ZIP in einem eigenen Engineering-Verzeichnis
gebaut. Alte Releasearchive und fremde temporäre Dateien bleiben unberührt.

Die spätere ARM-Mac-Version soll exakt denselben eingefrorenen Quellstand
mit demselben Feature-Stack verwenden. Ein Windows-Paket oder Quellenreview
ersetzt weder einen Mac-Build noch die ausdrücklich spätere M2-Probe.
Kein GitHub-Release, Push, macOS-Runner oder Produktions-GO ist beauftragt.
[RC163-Prüf- und Freeze-Nachweis](../acceptance/RC163_LOCAL_WINDOWS_CANDIDATE_20261017.md).

### Lokal umgesetzte Durchsatzrunde: Arbeit sparen, Schutzgrenzen erhalten

Nichtfinale native Speicherchunks benötigen keinen neuen OS-Thread;
endgültige Schreib- und Steuerbefehle behalten ihren Worker und NativeGuard.
Ein direkter nativer ACK prüft die fertige Kopie einmal frisch statt vierfach;
ein erstmals gespeicherter Abschlussbeleg behält beide Inventardurchgänge.
Der unveränderliche Plan-Digest wird nur pro Transaktionsinstanz wiederverwendet.

Die globale History inventarisiert Owner-Namen pro Aufruf und prüft den
Bestand am Ende erneut: im 320er-Dateisystemprofil zwei statt 320 Auflistungen.
Recovery und Hinweisdateien werden erst für die höchstens 20 sichtbaren
Kandidaten gelesen; ältere Ergebnisse bleiben erhalten. Ein zusätzlicher
echter Sidecar-Lauf fand ein Rennen mit gerade neu angelegten Review-Ordnern.
Die veraltete reine Leseprojektion wird dafür einmal vollständig verworfen
und unter denselben Namespace-Bindungen frisch aufgebaut. Austausch, Links,
entfernte Namen und erneuter Bestandswechsel bleiben geschlossen.

Unabhängige Quellenreviews und gezielte Gegenproben prüfen diese Änderungen.
Windows-Rust 162 bestanden / 3 regulär ignoriert, Store 62/62, Service 64/64,
echte Node→Rust-Kopie und Produktisolation grün. Keine parallelen Schreiber,
persistenten Freigabecaches oder gelockerten OS-/Hashprüfungen. Früher
Retention-Capture und absolute 300-Sekunden-Exportfrist bleiben bestehen.
M2, native Paketabnahme und eine neue Version bleiben späteren Schritten
vorbehalten. Einzelheiten stehen im bestehenden Post-RC162-Prüfbericht.

### Lokal fortgeführt: Exportbeobachtung und laufgenaue History

Alle bisherigen lokalen Änderungen sind erhalten. Die lokale Fortsetzung
ergänzt eine nur beobachtende, an den genauen Exportauftrag gebundene native
Fortschrittsanzeige. Gestagte Dateien sind noch kein fertiger Export; Erfolg
bleibt an Abschlussbeleg und ACK gebunden. Native Statusabfragen umgehen nur
den seriellen Core-Lock, nicht dessen Prüfungen oder Schreibautorität.

Ein erneuter Quellenreview fand außerdem zwei Folgeprobleme: Die fertige
Kopie blieb während des optionalen Dokument-Neuladens scheinbar offen, und
einzelne History-Detailaktionen hatten trotz globaler Leser nur 30 Sekunden
Budget. Der Erfolgsdialog wird jetzt vor diesem Reload abgeschlossen und
schließbar. Ein weiterer offener Auftrag kann diesen Dialog nicht mehr auf
seine eigene Kennung umstellen. Die Fortschrittsmeldung steht vor der langen
Dateiliste und erhält nach ausdrücklichem Start den Fokus; nach ACK führt er
auf „Schließen“.

Produktive History-Detail- und Öffnungsaktionen lesen ihren genauen Lauf,
statt den gesamten Bestand zu projizieren. Vier solche Aktionen verwenden
jetzt die bestehende 300-Sekunden-Leserklasse. Der echte Dateisystemtest mit
128 fremden Läufen zeigt keine fremden Dateiöffnungen oder globalen
Verlaufsauflistungen; Retention, Beschädigung und Originalordnerbindung bleiben
geprüft. Windows-Rust 155 bestanden / 3 ignoriert, Renderer 84/84,
Workspace 135/135, echte Node→Rust-Kopie, Sidecar-/OCR-/Fastweg-Kette,
Produktisolation und erneute Headless-Fokus-/Reflow-/axe-Probe sind grün.
Das Exportbudget wird durch Fortschrittsmeldungen nicht verlängert. M2-Test,
neues Paket und Veröffentlichung bleiben späteren Gates vorbehalten.

### Performance und Diagnose lokal umgesetzt, M2-Test später

Der M2-Zielhosttest ist auf Wunsch des Anwenders bis zu einer später neu
erzeugten, zur Entwicklung passenden Testversion zurückgestellt. Aktuell
wurden Exportleistung, früher Verlaufs-Capture und ein auch ohne Core
nutzbares Diagnosepaket weiterentwickelt und getrennt quellenbasiert geprüft.
Keine neue Version oder Release wird in dieser lokalen Runde erstellt.

Neue Exporte führen Planung, Restdatenprüfung und Zuordnung gemeinsam aus;
der frische Quelldurchgang vor der Kopie bleibt erhalten (zwei statt vier
vollständige Lesedurchgänge). Unveränderte frühe Export-Sicherung verwendet
einen an tatsächliche Bytes gebundenen Capture-Index. Der 320er-Metadaten-
Profillauf reduzierte wiederholte Review-Listen von 320 auf eins; keine
Freigabe oder aktuelle Zielprüfung wird aus dem Index abgeleitet. Geänderte
Grundlagen erzwingen weiterhin den vollständigen Abgleich.

Ein einzelnes lokales JSON-Diagnosepaket lässt sich auch bei Core-Ausfall
speichern. Es enthält nur erneut validierte technische Felder und nennt
fehlende, verworfene und gekürzte Teile. Windows-spezifisches Append-Sharing
gilt nur für den Diagnoseleser; Export-/Journaldateien bleiben streng geprüft.
Die Integritäts-/Integrationstest-Matrix trennt gemeinsame Fachregeln von
Windows- und macOS-Datei-, Prozess-, Dialog- und Paketnachweisen.
Erneut grün: Store 62/62, Windows-Rust 147 bestanden / 3 ignoriert,
echte Node→Rust-Exportintegration, Produktisolation und Headless-Reflow/axe.
Native Speicherdialoge und neue Windows-/Mac-Pakete sind noch nicht abgenommen.

### Erstinstallation und fehlender Ergebnisordner

Im unveröffentlichten Stand wird zusätzlich ein ausdrücklich wählbarer
**Schnellweg für Standalone-Anonymisierung** integriert. Die gespeicherte,
unveränderliche Policy behandelt bekannte Mehrdeutigkeiten und OCR-Kontaktbereiche
durch automatische Maskierung; sie erfindet keine menschlichen Bestätigungen.
Nur ein tatsächlich veröffentlichter, erneut technisch geprüfter Basisstand
erhält die gekennzeichnete automatische Erstfreigabe. Änderungen und Widerruf
bleiben nach Neustart unfreigegeben, bis eine neue ausdrückliche Freigabe erfolgt.
Der KI-Export startet weiterhin nur ausdrücklich. Alte Läufe und das Plugin
erhalten die Automatik nicht nachträglich.

Die direkte Quellcode-Gegenprüfung fand und korrigierte zusätzlich falsche
Abschlussüberschriften bei teilweise verfügbaren Dokumenten und nach fertiger
Automatik. Die aktuelle Laufkarte nennt den technischen Abschluss prominent;
der aktuelle Dokument-/Kopiestatus bleibt davon getrennt. Native Startablehnungen
vor Workerübergabe (fehlender Ergebnisordner oder noch nicht gesendete,
wartende Anfrage) erhalten die vorbereitete Auswahl.
Der tatsächliche projizierte Runtime-Durchlauf mit getrennten Core-/Worker-
Prozessen und echter OCR ist bestanden: drei automatisch freigegebene Ergebnisse,
ein korrekt ausgeschlossenes defektes CSV, Neustart, dauerhafter Widerruf und
eine nur ausdrücklich ausgelöste KI-Kopie. Dabei gefundene Kanonisierungs- und
`/4`-Ergebnisexportlücken wurden korrigiert. Der neue Stand ist damit noch kein
neu gebautes oder nativ abgenommenes Windows-/Mac-Paket. Die abschließende
Gesamtregression wird getrennt dokumentiert; einzelne grüne Kerneltests sind
kein Releasebeleg.

Die Standalone-Gesamtregression ist inzwischen einschließlich Rust (137
bestanden, drei ignoriert) und tatsächlicher Sidecar-/Worker-/Exportabläufe
bestanden. Spätere Korrekturen der OCR-Hinweisanzeige werden durch gezielte
Publikations-, History-, Service-, Renderer- und echte Fastweg-Tests ergänzt.
Erfolgreich erzeugte Dateien mit OCR-/Quellenhinweisen bleiben abgeschlossen,
erscheinen aber nicht mehr als hinweisfrei. Der separate kleine Hinweis-Cache
verhindert Rückschreiben alter Laufzähler und erhält bekannte Mindestzahlen;
die Verlaufsliste liest statt alte Zustände über neue Workerabschlüsse zu
schreiben. Regelmäßige Statusabfragen lesen dafür keine Dokumentkörper.
Native Windows-Bedienabnahme und M2-Zielhosttest bleiben offen.

Die lokale Nach-RC162-Runde unterscheidet inzwischen auch verlorene oder
ersetzte bereits konfigurierte Ordner von einer Erstinstallation. Solche
Ziele werden nicht automatisch durch den Standard ersetzt. „Ordner erneut
prüfen“ erkennt den zurückgebrachten Originalordner und erhält die Dateiauswahl.

Sammelfreigabe und Widerruf mehrerer Dokumente verwenden lokal einen gemeinsamen
revisionsgebundenen Auftrag und Commit. Wartende, noch nicht gesendete
Core-Anfragen liefern `STANDALONE_IPC_BUSY`. Ein separater Rust-Aktivitätsspeicher
bleibt über den nativen Status auch bei belegtem Core-Kanal lesbar. Er meldet
Aktivität, keine Freigabe oder fertige Kopie. Bekannte nicht verarbeitete Quellen
verhindern keine ausdrücklich angeforderte Vorschau der verfügbaren freigegebenen
Dokumente; deren Ausnahmen bleiben im Dialog sichtbar.
[Review und Prüfgrenzen](../acceptance/POST_RC162_BATCH_IPC_FOLDER_REVIEW_20261017.md).

Ein noch nicht existierender Ergebnisordner ist beim ersten Start ein
erwarteter Zustand. Die Root-Trennungsprüfung akzeptiert fehlende
Konfiguration; die Oberfläche zeigt zunächst nur den vorgeschlagenen
Ordner. Erst bei einem ausdrücklich gestarteten Lauf wird der Ordner
angelegt und gebunden. Scheitert das (etwa an einem verwalteten
`Documents`-Ordner), verweigert der lokale Stand den Lauf jetzt mit dem
festen, pfadfreien Code `STANDALONE_RESULT_ROOT_UNAVAILABLE` und empfiehlt
eine explizite andere Ordnerwahl. Das ist **nicht** die Erklärung für den
RC161-M2-Absturz: Die Diagnose belegte den Prozessabbruch vor der ersten
Sidecar-JavaScript-Initialisierung und vor jedem Aufruf dieser Funktion.
Das lokale Mac-Bundle enthält nun außerdem eine verständliche
`NSDocumentsFolderUsageDescription` für eine mögliche macOS-Nachfrage beim
Zugriff auf „Dokumente“. Dieser Text erteilt weder selbst eine Berechtigung
noch umgeht er Organisationsrichtlinien; der gebaute Bundle-Inhalt muss auf
einem Mac noch geprüft werden.

Die lokale Nach-RC162-Runde macht außerdem den abgeschlossenen Null-Ergebnis-
Lauf im Verlauf nur mit konsistenten gespeicherten Zählern prominent, trennt
vollständig belegte Null-Ausnahmegründe von nach Aufbewahrungsende unbekannten
Gründen und zeigt zusätzliche feste Windows-/Mac-Startursachen an. Diese
Änderungen sind **nicht** Bestandteil des veröffentlichten RC162 und noch
keine Zielhost-Abnahme. [Priorisierter Arbeitsplan](BACKLOG.md#integrierter-arbeitsplan-nach-rc162-einfachheit-ohne-falsche-sicherheit).

### RC162: konkrete Mac-Signaturlücke und verbesserte Startdiagnose – Paketgates bestanden

Der RC161-Core wurde auf dem M2/macOS 26.2 tatsächlich gestartet und brach
16-mal vor Ready mit `SIGTRAP` ab. Ein Quell- und Buildreview fand eine
konkrete Signaturlücke: Tauri signierte den gebündelten Node-Core mit Hardened
Runtime, entfernte dabei aber dessen JIT-Entitlement. Der veröffentlichte RC162-Stand
signiert nur diesen Core mit `com.apple.security.cs.allow-jit`, bindet die
signierten Bytes neu an die Runtime-Evidence und versiegelt anschließend die
App. Der Mac-Workflow prüft die endgültigen Entitlements, Runtime-Flags,
Signaturen und gebündelten Starts. Dies ist eine plausible, aber am Zielhost
noch **nicht bewiesene** Ursache für den RC161-Abbruch.

Bei erneutem frühen `SIGTRAP` prüft der Desktop den gebündelten Core höchstens
einmal pro App-Prozess in zwei sicheren Stufen: nur Node-Version und dann
Minimalstart mit dem Netzwerk-Preloader, jeweils ohne Shell oder Dokumente.
Feste Fehlercodes, Signal-Klasse, PID und Dauer werden protokolliert; keine
rohen Ausgaben, Pfade oder Inhalte. Desktop-Diagnosen rotieren nun in bis zu
acht exklusive 2-MB-Segmente statt nach dem ersten vollen Segment still zu
enden. Während der anfänglichen Core-Bereitschaft zeigt die Oberfläche einen
klaren Startstatus und sperrt die Dateidialoge; nach Trap gibt es keine
endlose automatische Neustartfolge. Die manuelle Statusprüfung bleibt
möglich und startet keine Datenverarbeitung.

CI, Security, Windows-Paket und beide Mac-Runner bestanden auf Quellcommit
`310925f59d76fddc955288eef3c3b0ef4297c232`. Alle zwölf Release-Assets
wurden gegen lokale Größe und SHA-256 geprüft. Der reale M2-Finder-Test bleibt
ein getrenntes Gate. RC162 darf nicht als auf dem betroffenen Rechner behoben
beworben werden, bevor dort Core-Ready und Datei-/Ordnerauswahl bestätigt
sind. [Prüfvertrag und Grenzen](../acceptance/RC162_MAC_CORE_SIGNING_AND_DIAGNOSTICS_20261016.md).

### Negativer M2-Zielhosttest von RC161 – Core vor Ready abgestürzt

Die nachgereichten Desktop-Diagnosen des M2 mit macOS 26.2 zeigen einen
echten Prozessstart des gebündelten ARM-Core, aber 16 sehr frühe Abbrüche
mit Signal 5 (`SIGTRAP`) vor Sidecar-Ready. ZIP und DMG scheiterten auf
diesem Zielhost; Datei- und Ordnerauswahl bleiben mangels lokaler Verbindung
gesperrt. Die Kopien der Diagnoseanhänge sind keine unabhängigen Läufe.
Weder die seit RC161 unveränderte Mac-Paketierung noch die lokalen
Existenzprüfungen für Laufzeitdateien beheben diesen nachgewiesenen Fehler.
CI-Grün für eine unverquarantinierte App ersetzt den heruntergeladenen
Finder-Kopierweg auf einem verwalteten M2 nicht. Die konkrete SIGTRAP-Ursache
ist noch offen; RC161 und der unveröffentlichte Stand sind **nicht** als
M2-funktionsfähig abgenommen. [Evidenz und nächste Diagnose](../acceptance/RC161_M2_CORE_START_SIGTRAP_20261016.md).
Der lokale Desktop schreibt für einen künftigen Versuch nun auch
macOS-Version, Prozess-ID, Bootstrap-Dauer und nur den Vorhandenseinsstatus
des Quarantäne-Merkmals inhaltsfrei. Die vollständige
Standalone-Quellsuite ist grün (native Rust-Tests: 129 bestanden,
3 ignoriert); sechs bediente Windows-GUI-Fälle und die M2-Zielhostprobe
sind dadurch nicht ersetzt.
Ein nativer `SIGTRAP` wird jetzt als fester UI-Fehler erklärt und beendet
automatische Verbindungsversuche nach dem ersten Fehlschlag; manuelle
Statusprüfung bleibt ohne automatischen Lauf oder Export möglich.

### Mehrperspektiven-Quellreview nach RC161 – unveröffentlicht

Die aktuelle lokale Runde prüfte Bedienung, Fachlogik, Rust-/Node-Export,
Startup-/Recovery-Architektur und Mac-Verteilung auf Code-Basis. Korrigiert
sind: der Wechsel auf einen anderen Lauf trotz ungespeichertem Entwurf nach
Verbindungsabbruch; die irreführende Phase `completed_without_results`;
zu wenige Textabschnitte im älteren kanonischen Originalvergleich; mehrfache
Journal-Auflistung bei einer Exportvorbereitung; sowie die erst beim Export
erkannte Volume-Grenze des Ergebnisordners. Der native Fehler wird bereits
bei der Ordnerbindung mit verständlichem Hinweis abgelehnt, ohne unsicheren
Kopier-Fallback. Inhaltsfreie Startup-Phasen und Laufzeiten machen die
synchrone Sicherung vor Retention und die ausdrücklich angeforderte
Ergebnis-Nachholung künftig unterscheidbar.

Die Schutzgrenzen bleiben bestehen: OCR-/Freigabeentscheidungen werden nicht
automatisch bestätigt, Revision und Hash bleiben exportgebunden, der
Startup-Capture bleibt vor Retention synchron, die KI-Kopie wird nicht
stillschweigend wiederholt. [Befunde und Abnahmegrenzen](../acceptance/RC161_LOCAL_MULTIDIMENSION_REVIEW_20261016.md).
Quelltests für diesen lokalen Stand sind bestanden; das lokale Paketgate
bleibt gesondert zu protokollieren. Ein neuer Release oder erfolgreicher Mac-Zielhostbeleg liegt
nicht vor; das veröffentlichte RC161 ist unverändert.

### Weitere lokale Korrekturrunde nach RC161 – noch kein neues Paket

Die explizite Ergebnis-Nachholung meldet nun getrennt, ob der gebundene
Ergebnisordner wirklich verfügbar ist, der Versuch noch offen blieb, gar kein
neuer Versuch erfolgte oder der Versuch fehlschlug. Passive Verlaufsabfragen
liefern kein solches Nachholergebnis und starten weiterhin keine Kopie. Der
Renderer prüft Batchbindung und die feste Ergebnismenge vor der Anzeige;
Dateipfade oder rohe Fehlermeldungen werden dabei nicht ausgegeben. Geöffnete
Verlaufsdetails werden nach einer veränderten Listenprojektion neu geladen,
statt als leere Fläche zu erscheinen.

Ein laufender Dokumentexport zeigt im Dialog seine verstrichene Wartezeit.
Das ist **kein** Dateifortschritt und keine Bestätigung, dass ein blockierter
Core noch arbeitet. Erst der Abschlussbeleg bestätigt die Kopie. Der Timer
wird nach Antwort oder Verbindungswechsel beendet; ein alter Antwortpfad
darf einen jüngeren Timer nicht beenden. Exakt gleiche OCR-Kontaktlesarten
bleiben je Fundstelle entscheidbar, erhalten aber eindeutige zugängliche
Beschriftungen mit Dokument- und Positionskontext. Die macOS-Startdiagnose
schreibt feste, inhaltsfreie Komponenten-Codes für fehlenden Core, Sidecar-
Skript und Netzwerk-Sperrmodul; der bisherige UI-Fehlercode bleibt stabil.
Diese Diagnose identifiziert noch nicht die Ursache auf dem verwalteten M2.

Gezielte History-, Workspace-, Dokument- und OCR-Renderer-Tests sowie die
vollständige lokale Standalone-Quellsuite sind grün (Rust: 128 bestanden,
3 bewusst ignoriert; sechs native Windows-Bedienfälle ausdrücklich `NOT_RUN`).
Ein frisches, unveröffentlichtes Windows-Engineering-ZIP `r6` aus genau
diesem Stand liegt unter
`dist/engineering-rc161-local-20261016-r6/DataSecure-Standalone-3.2.0-rc161-windows-x64.zip`
(112.011.988 Byte, SHA-256
`7f2cde39b132a772737b029fc621ab81db4317483094b6aff19c67aae9916f57`).
Die 1129 Paketeinträge, der isolierte synthetische Sidecar-Paket-Smoke und
ein nativer Windows-Start mit Workspace, Reviewfenster und erfolgreichen
Core-/IPC-Antworten bestanden. Der native Start traf keine
Dokumententscheidung; 1543 eigene isolierte Testeinträge wurden nach
Prozessende bereinigt. Ein bedienter langer Export und die M2-Zielhostprobe
bleiben offen. `r5` und der veröffentlichte RC161 enthalten diese Runde nicht.

### Weiteres Quellcode- und Architekturreview nach RC161 (nur lokal)

Drei unabhängige, schreibgeschützte Reviews der Rust-/IPC-Grenze, der
Anonymisierungs-/Freigabelogik und der Bedien-/Verlaufsarchitektur wurden
gegen den aktuellen Quellstand abgeglichen. Ein neuer Bypass von OCR-Korrektur,
Revisions-/Hashbindung oder neutralem KI-Kopienamen wurde nicht belegt.
Die bewusst wählbaren **Ergebnisdateinamen** sind nicht mit einer vollständig
neutralen Ergebnisstruktur gleichzusetzen: Quell-Unterordnernamen bleiben im
normalen Ergebnisordner erhalten; die UI warnt bereits davor. Die separate
KI-Kopie bleibt flach und neutral. Eine Änderung dieser Struktur wäre eine
eigene Migration und wurde nicht stillschweigend vorgenommen.

Vier konkrete Fehlergrenzen sind im unveröffentlichten Quellstand korrigiert:
Der ausdrücklich gewählte Abbruch eines unvollständigen KI-Exports erhält
wie dessen vollständiger Bestandsabgleich bis zu 300 statt 30 Sekunden;
die nativen, inhaltsfreien Phasenlogs erfassen nun auch eine Aufgabe und
einen fehlgeschlagenen Zwischen-Chunk ohne Dateinamen oder Inhalt. Nach
bestätigtem Export-ACK kann ein bloß fehlgeschlagenes Neuladen der
Dokumentliste nicht mehr die alte Komplettauswahl stehenlassen oder den
abgeschlossenen Export als unklar darstellen. Ein laufender KI-Kopienabgleich
wird im Verlauf nicht mehr von einer allgemeinen/OCR-Statuszeile verdeckt.

Ein zusätzlicher Build-Fehler wurde erst beim erneuten lokalen Verpacken
sichtbar: Eine reine Änderung der Tauri-Oberfläche außerhalb des Cargo-
Paketordners führte bisher nicht zuverlässig zu einem neuen nativen Binary.
`build.rs` überwacht nun das eingebettete Frontend-Verzeichnis ausdrücklich;
ein Paket darf erst nach erneutem Native-Build als neuer Teststand gelten.
Der Gegenversuch änderte ausschließlich Frontend-Inhalt und erzeugte danach
wirklich neue Native-Bytes (SHA-256 vorher
`de3811c14fd741ed305f61ba592d44e10d08e3af0258de588f3c4c4f860a35b5`,
nachher `9ec7b6abcf9129ea241b417d0e14adc0947a90265417b7baaca35e227fd453a9`).
Die älteren Engineering-Pakete `r3`/`r4` sind deshalb keine aktuellen
UI-Teststände. Der unveröffentlichte lokale Windows-Kandidat `r5` wurde
frisch verpackt und mit SHA-256
`ab4a341fe56545a4eb70e631e4b1d8448a0431161c940b65aab557c0f91f66db`
inventar-, nativ-start- und isoliertem Paket-Smoke-geprüft; weder ein neuer Release noch eine
macOS-Zielhost-Abnahme folgt daraus.

Die normale Verlaufsabfrage erstellt keine Ergebnisdateien mehr. Sie wird beim
Start nicht abgewartet, sondern erst beim Öffnen von „Verlauf“ geladen;
sichtbar geöffnet bleibt sie bei Statusänderungen aktualisiert. Sie versucht
keine Ergebnisbereitstellung bei jedem 5-Sekunden-Poll.
Nur „Bereitstellung erneut prüfen“ fordert einen Recovery-Versuch für
**genau diesen** Lauf an. Der unverzichtbare Bootstrap-Schritt, der vor
Retention die bisherigen Zusammenfassungen und Ordnerbindungen sichert,
bleibt synchron und unverändert. Fünf statt 20 Listenzeilen allein würden
ihn nicht beschleunigen. Diese Trennung verkürzt keine nachgewiesene
Core-Initialisierung und ist kein Beweis für einen schnelleren Zielhoststart;
Windows- und M2-Laufzeit müssen mit dem neuen Stand gemessen werden.
Während einer solchen ausdrücklich gestarteten Nachprüfung wird keine
regelmäßige Status-/Verlaufsabfrage in denselben exklusiven IPC-Kanal
eingereiht; ein Doppelklick startet keinen zweiten Nachholversuch.
Gezielte Frontend-, History-, IPC-, Sidecar- und Rust-Tests prüfen die
Grenzen; native Bedienung eines langen Exports sowie Mac-Zielhost bleiben
offen. Keine dieser Änderungen gehört zum veröffentlichten RC161.

### Aktueller Windows-Bericht: 115-Dateien-KI-Export und doppelt wirkender Schritt

Der Anwender hat im RC161-Anonymisierungslauf die lokale KI-Kopie für 115
freigegebene Textstände bestätigt; „Export fertig“ und der Zielordner
`Export-77066d137f1099c105e189cf5db29de5` wurden angezeigt. Die Rückkehr
zur Dokumentprüfung ist keine zweite Exportpflicht. Im zeitlich passenden
inhaltsfreien lokalen Sidecarprotokoll lag zwischen Anfrage und Antwort des
ersten Exports 158,1 s (Vorschau zuvor 8,9 s). Ein zweiter, gesonderter
Exportauftrag dauerte 148,9 s und erscheint im Anwenderbild als weiterer
Ordner `Export-da61e8d71f827f93536f8030d3642b7f`. Die zweite Kopie war
nicht zur Fertigstellung der ersten nötig. Das rote `STANDALONE_IPC_TIMEOUT`
beweist deshalb keinen gescheiterten Export. Quellcode und Logfolge zeigen
als plausible Ursache die weiterhin laufende 120-s-Statusabfrage, während
die exklusive Kopie den lokalen IPC-Kanal länger belegt; die genaue
Desktop-Timeout-Zuordnung ist wegen ausgeschöpftem Desktoplog nicht direkt
belegt. Der lokale Quellstand unterdrückt Hintergrund-Statusabfragen während
einer aktiven Dokumentaktion und ignoriert eine zuvor gestartete, nun
überholte Statusantwort. Warum die Kopie so lange dauert, ist ohne
Phasenmessung nicht geklärt. Nach dem bestätigten Export hebt der lokale
Quellstand die Häkchenauswahl auf, nennt ausdrücklich, dass eine weitere
Kopie nur bei Bedarf nötig ist, und bezeichnet die neue Aktion als „Weitere
KI-Kopie erstellen“. Keine vorhandene Exportdatei wurde verändert.
Der jüngere Screenshot zeigt im Verlauf „Verarbeitung beendet“ mit 115
Ergebnissen, 17 erwarteten OCR-Auslassungen und einem Datenschutzstopp;
der vom Anwender genannte Ergebnisordner enthält lesend geprüft 115
Markdown-Dateien. Nachfolgende `get_public_state`- und `get_run_history`-
Antworten im lokalen Sidecarprotokoll sind wiederholt erfolgreich. RC161
belässt dennoch den alten roten IPC-Hinweis sichtbar, weil ein erfolgreicher
Statusabruf ihn bisher nicht zurücknimmt. Dies ist im lokalen Quellstand
scopiert korrigiert: Nur ein Verbindungs-/IPC-Hinweis wird nach erfolgreichem
Statusabruf durch eine vorsichtige Abgleichmeldung ersetzt; weder die
vorherige Aktion noch der Export werden dadurch erneut oder als erfolgreich
behauptet. Die manuelle Prüfung hat kein Untätigkeits-Timeout; die
beobachtete Pause ist keine nachgewiesene Fehlerursache.

Ein ergänzender lokaler Quellstand hält den Exportdialog während der nativen
Kopie offen und protokolliert im Sidecar nur feste Phasen, Dokumentzahlen und
Zeitspannen (keine Namen, Pfade oder Textinhalte). Die Exportvorschau zeigt
auch den Umfang des gesamten Laufs und die nicht verfügbaren Quellen. Eine
Sammelfreigabe noch nicht in dieser Sitzung geöffneter Stände verlangt eine
gesonderte Bestätigung der eigenen Prüfung und gleicht die gebundene Auswahl
vor dem Speichern erneut ab. Das ersetzt keine menschliche Sichtprüfung.
Historische Belege heißen nun ausdrücklich Belege; die aktuelle
Ordnerverfügbarkeit wird erst beim Öffnen geprüft. Frontendtests sind grün;
ein bedienter Langexport und eine Zielhost-Abnahme dieser Änderungen fehlen.
Der vollständige lokale `npm run test:standalone`-Lauf bestand; die Suite
meldete ausdrücklich, dass sie keinen nativen GUI-Bedientest enthält.
Ein neues, unveröffentlichtes Windows-x64-Engineering-ZIP wurde deshalb
separat unter `dist/engineering-rc161-local-20261016-r2/` gebaut
(SHA-256 `d5cb0382b278e98de7a71def64802fc5dcea4ac0fed1748713d0f9242a302fba`).
Archiv-/Lizenz-/Runtime-Verifikation, isolierte Paket-Smokes für Markdown,
OCR, Anonymisierung, Review, Neustart und Export sowie nativer Windows-Start
mit Workspace-/Reviewfenster- und Core-/IPC-Nachweis bestanden. Dieser
native Starttest traf **keine** Freigabeentscheidung und misst keinen
115-Dateien-Export. Das ZIP ist weder RC161 selbst noch ein neues Pre-Release;
der M2/macOS-26.2-Zielhost ist mit diesem lokalen Stand nicht geprüft.
Ein zusätzlicher Headless-Browsertest der echten HTML-/CSS-/JS-Seiten bestand
für die neue Freigabebestätigung einschließlich Tastatur, Accessibility und
390–1280-px-Reflow; synthetisches IPC ersetzt dabei keine native Bedienung.

Der Einrichtungsbildschirm bietet im lokalen Quellstand für **neue**
Anonymisierungsläufe wieder die vormals vorhandene Wahl zwischen neutralen
Ergebnisdateinamen und Originalname plus „-anonymisiert“. Sie betrifft nicht
den schon gestarteten Lauf und nicht die separate, aus Datenschutzgründen
immer neutral benannte KI-Kopie. Frontend-Vertragstests sind grün; der Stand
ist weder als neue RC-Version veröffentlicht noch nativ bedient abgenommen.

### Lokaler Quellstand nach RC161: OCR-Korrekturvorschläge, Startprojektion und Export-Recovery

Eine **nur lokal paketierte, nicht veröffentlichte** Frontend-Änderung erlaubt
im OCR-Kontaktprüffenster, einen bereits getippten Korrekturvorschlag
ausdrücklich in weitere *exakt gleich gelesene* Werte desselben Kontakttyps
zu kopieren. Vorhandene Eingaben und vorgemerkte Entscheidungen werden nicht
überschrieben; jede andere Bildfundstelle bleibt offen und muss einzeln mit
dem Original verglichen und bestätigt werden. Die Aktion ist gemeinsam
rückgängig zu machen, speichert und exportiert selbst nichts. Der
anonymisierte Weg nutzt dasselbe Prüffenster und dieselbe Sicherheitsgrenze.

Der Standalone-Bootstrap sichert vor der Datenpflege weiterhin alle aktuellen
Laufzusammenfassungen und ursprünglichen Exportordner-Bindungen. Er baut in
dieser Phase aber nicht mehr zusätzlich die komplette sortierte, mit
Identitäts-/Ergebnisprüfungen angereicherte Verlaufsanzeige auf. Die
Verlaufsanzeige wird erst beim Öffnen des Tabs geladen, bleibt bei 20
Einträgen und kopiert im lokalen Folgestand keine Ergebnisdateien. Die kontrollierte Nachholung eines
sichtbaren Exports erfordert die ausdrückliche Aktion „Bereitstellung erneut
prüfen“ für genau diesen Lauf. Eine bloße Kürzung auf fünf Einträge hätte
den sicherheitsrelevanten Bootstrap nicht beschleunigt. Der gemeinsame Plugin-Bootstrap und die native
Windows-/macOS-Verpackungsregeln wurden nicht verändert. Der lokale
Windows-App-/Core-Start ist geprüft; ein bedienter Funktionslauf und der
M2-Zielhosttest dieses unveröffentlichten Standes fehlen.

Die [read-only-Nachprüfung der drei Windows-Markdown-Läufe](../acceptance/RC161_WINDOWS_THREE_RUN_AUDIT_20261016.md)
bestätigt 133/133, 133/133 und ohne OCR 116/133 sichtbare Ergebnisse mit
382/382 Exportdateien in Beleggröße und SHA-256. Die 17 Auslassungen ohne
OCR sind erwartete Richtlinienfolgen; Inhaltswarnungen sind kein Nachweis
inhaltlich fehlerfreier OCR. Relevante Frontend-, Kontakt-, History-,
Standalone-, Bootstrap- und Paketvertragstests bestanden lokal. Die gesamte
`npm run test:standalone`-Suite ist grün; sie ersetzt keine native Bedienung.

Ein zusätzlicher, **nur lokal paketierter** Recovery-Fix betrifft ausschließlich
den seltenen Abbruch eines KI-Exports vor der dauerhaften Bindung seiner
privaten Elternordner. Bisher konnte gerade dieser Zustand zwar als unsicher
erkannt, aber selbst mit der ausdrücklichen Aktion „Export aufgeben“ nicht
verlassen werden. Jetzt darf genau die gespeicherte Operation nur dann
dauerhaft als aufgegeben markiert werden, wenn keine Bindung und kein
öffentlicher Exportordner für sie vorhanden sind. Ein vorhandener Ordner,
abweichende Anfrage oder bereits gespeicherter Abschluss bleibt gesperrt;
keine Teilkopie und kein privater Prüfstand wird gelöscht oder als fertig
deklariert. Native Rust- und echte Node/Rust-Integrationstests für diese
Grenze sind grün. Die [lokale Recovery-Abnahme](../acceptance/RC161_LOCAL_EXPORT_RECOVERY_20261016.md)
trennt diese Quellbelege ausdrücklich von einem noch fehlenden bedienten
Windows-Funktionsbedientest und M2-Zielhosttest. Das isolierte lokale
Windows-ZIP wurde gebaut und verifiziert (SHA-256
`b3a06ec475b137884c2947d50e87cbabd2a9a2670e9b277d5325a0a106fe1786`):
Oberfläche/Core/IPC starteten nativ; synthetische Paketabläufe für Markdown,
OCR, Anonymisierung, Review, Neustart und Export bestanden. Das ZIP ist ein
Engineering-Kandidat unter `dist/engineering-rc161-local-20261016-r1`, **kein**
neues RC161-Release oder Mac-Paket.

### RC161 als macOS- und Windows-Test-Pre-Release veröffentlicht – Zielhost-Abnahmen weiter offen

Das [RC161-Pre-Release](https://github.com/renepuhlmannarbeit/msg_gbh_DataSecure/releases/tag/v3.2.0-rc161)
bindet den annotierten Tag an `f96c9e246997e52bf37f21930e2d0a3f978d68b2`.
Apple-Silicon- und Intel-ZIP sowie beide DMGs und vier `.sha256`-Dateien
liegen dort dauerhaft statt nur als eintägige Engineering-Artefakte.
Alle acht GitHub-Assetgrößen und SHA-256-Digests wurden gegen die lokal
heruntergeladenen, paketgeprüften Dateien verglichen. Die vollständige
lokale Standalone-Quellsuite, [CI](https://github.com/renepuhlmannarbeit/msg_gbh_DataSecure/actions/runs/38805013420),
[Security](https://github.com/renepuhlmannarbeit/msg_gbh_DataSecure/actions/runs/38805013905),
[macOS 26 ARM](https://github.com/renepuhlmannarbeit/msg_gbh_DataSecure/actions/runs/38805013790)
und [macOS Intel](https://github.com/renepuhlmannarbeit/msg_gbh_DataSecure/actions/runs/38805013523)
bestanden auf genau diesem Commit. Der ARM-Lauf prüfte den App-/Core-Start,
isolierte Konvertierung, signiertes Bundle, ZIP- und DMG-Vergleich und
Paketkonvertierung; Intel prüfte dieselben Paketgrenzen. Diese Evidenz
ersetzt **nicht** den Finder-/Quarantäne-/MDM-Test auf dem betroffenen
M2/macOS 26.2. Die Ursache des RC160-Startfehlers bleibt unbekannt. Die Mac-Pakete
sind ad-hoc-signiert, nicht Developer-ID-signiert oder notarisiert; ausschließlich
synthetische Daten für die Neuprobe verwenden. Das bereits auf RC160
veröffentlichte synthetische 100-Dateien-Testpaket wurde unverändert auch beim
RC161-Pre-Release bereitgestellt (SHA-256
`e73d316f896e6cd1523a0357e4f1c37397b0c9097e9eaf11ce47fb8c153bf010`).
Sein RC160-Dateiname ist beabsichtigt; genau der Ordner
`DataSecure-RC160-Testdaten-100` ist als Eingabe zu wählen.
Der [Windows-x64-Gate-Lauf 38864871810](https://github.com/renepuhlmannarbeit/msg_gbh_DataSecure/actions/runs/38864871810)
aus demselben Tagcommit bestand Quell-, reale isolierte Konverter-, Rust-,
deterministische Paket- und App-/Core-/v2-IPC-Prüfungen aus dem fertigen ZIP.
Das aus dem Workflow heruntergeladene ZIP umfasst 111.998.154 Byte, SHA-256
`11b21608e7811b2c188c64a36499e8813a9886acd2fc061c117667c8eae15f74`;
Manifest und Prüfsummendatei bestanden, und der GitHub-Asset-Digest stimmt.
Windows-Bedienung mit den synthetischen Testdaten ist **noch nicht** abgenommen;
RC160 bleibt als früherer Vergleichsstand erhalten.

### Vorausgehende Nachprüfung des Mac-26-Supervisors (Engineering-Stand vor RC161)

Der erste erneute ARM/macOS-26-Lauf
[38786961975](https://github.com/renepuhlmannarbeit/msg_gbh_DataSecure/actions/runs/38786961975)
baute und signierte den POSIX-Supervisor, stoppte aber mit Exit 121 in der
Serie sehr kurzlebiger `/usr/bin/true`-Kindprozesse. Er erreichte weder
Produktgates noch einen Paketbau. Der alte Exitcode vereinte mehrere
Setup-Pfade; aus diesem Befund allein lässt sich die genaue Ursache nicht
beweisen. Der Supervisor protokolliert nun für jeden 121-Setup-Pfad eine
feste Phase und ggf. numerisches Errno, ohne Argumente, Pfade oder Inhalte.
Der Test nennt bei Fehlschlag Iteration und Exitstatus und prüft 300 statt
100 Kurzprozesse. Die Eltern-`setpgid`-Prüfung liest `errno` nicht mehr nach
einem zweiten Systemaufruf und behandelt `EACCES` gemäß POSIX als bereits
ausgeführtes Kind, dessen eigener `setpgid` vor `exec` verpflichtend war.
Linux-C-Syntax mit `-Werror` und `git diff --check` sind grün. Der
[zweite macOS-26-Gate-Lauf 38787926269](https://github.com/renepuhlmannarbeit/msg_gbh_DataSecure/actions/runs/38787926269)
auf Commit `efe6412` bestand den 300-Kurzprozess-Test und die vollständige
Produktsuite, scheiterte aber später nach 64 erfolgreichen Konvertierungsgruppen
in der echten isolierten Office/Markdown-OCR-Grenze erneut mit
`CONVERSION_ISOLATION_FAILED` (Supervisor-Exit 121). Er erreichte keinen
Paketbau. Die bisherige Testausgabe verschluckte gerade die inhaltsfreie
121-Phasenmeldung des Supervisors; der synthetische Test gibt bei einem
Fehlschlag nun ausschließlich die feste Phase und ggf. numerisches Errno aus.
Welche Phase betroffen war, ist aus diesem Lauf nicht rekonstruierbar. Ein
echter M2-/Finder-/Quarantäne-Nachweis steht weiterhin aus.
Der nächste Lauf
[38789969916](https://github.com/renepuhlmannarbeit/msg_gbh_DataSecure/actions/runs/38789969916)
lieferte beim 19. Kurzprozess den zuvor fehlenden Beleg:
`parent-process-group errno=1` (`EPERM`). Der Elternprozess rief `setpgid`
nochmals auf, während das Kind seine eigene Prozessgruppe bereits setzen
und sehr schnell enden konnte. Die Quellkorrektur entfernt den zweiten
Eltern-`setpgid` und verlangt vor `exec` ein einzelnes Kind-Signal über
eine begrenzt wartende Pipe. Erst danach darf der Elternprozess die
Prozessgruppe überwachen oder beenden. Bleibt das Signal aus, wird der
eigene Kindprozess beendet und als Setupfehler protokolliert; weder
RSS-Grenze noch Gruppenbereinigung werden abgeschaltet. Linux-Kompilation
mit `-Werror` und 300 echte kurze Kinder sind lokal grün. Der erneute
[macOS-26-ARM-Gate-Lauf 38790860955](https://github.com/renepuhlmannarbeit/msg_gbh_DataSecure/actions/runs/38790860955)
auf `1ea56ab` ist vollständig grün: 300 Kurzprozesse, echte isolierte
Konvertierung/OCR, Clippy, signiertes Bundle samt Core-Integritätsbeleg,
privater IPC-Start, reguläres Benutzerprofil, reproduzierbares ZIP,
LaunchServices-Start, Paketkonvertierung und DMG-Vergleich. ZIP und DMG
wurden als **Engineering-Artefakt** für einen Tag hochgeladen (Ablauf
16.10.2026, 19:26 UTC). Dieses damalige Artefakt war kein RC und ist kein
M2-/Finder-/MDM-Nachweis; der spätere RC161-Stand steht oben.
Der Test auf dem verwalteten M2 mit macOS 26.2 bleibt erforderlich.

### Mac-Quellreview nach dem M2-Fehlerbericht (noch kein neues Zielhost-Ergebnis)

Zwei unabhängige Architekturrunden über Rust/Tauri, Node-Startkette,
Bundlebau und macOS-Verteilung bestätigten: Die RC160-Logs belegen
`sidecar_spawned`, **nicht** die Ausführung des JavaScript-Einstiegs oder
ein erfolgreiches Core-Ready. Ohne damalige frühe Sidecar-/stderr-Spur ist
die konkrete M2-Ursache weiterhin unbekannt. Die drei Nutzerlogs enthalten
je genau 16 `STANDALONE_IPC_FAILED`-Antworten. Der Quellcode erklärte die
anschließende Sackgasse: die Oberfläche wiederholte den fehlgeschlagenen
Core-Start alle fünf Sekunden, während Rust nur 16 Wiederanlaufgenerationen
für die sichere Besitzerablösung zulässt. Der aktuelle Quellstand hält die
automatischen Verbindungsversuche nach zwei Fehlern an, bietet die explizite
Statusprüfung weiter an und unterscheidet ein ausgeschöpftes Versuchskontingent
von einem noch laufenden Vorgängerprozess. Kein Lauf/Export wird wiederholt.

Weitere inhaltsfreie Diagnosekorrekturen im Quellstand: Mac-Errno `EBADARCH`
und beschädigte Mach-O-Formate erhalten spezifische Codes; unbekannte
begrenzte Core-Exitcodes/Signale werden numerisch klassifiziert. Das Ready-
Protokoll meldet getrennt, ob der Sidecar-Diagnose-Sink schreiben konnte.
Der CI-Build-Commit und die Zielarchitektur werden im Desktoplog und in der
Oberfläche sichtbar; ein nicht identifizierbarer lokaler Build wird nicht erfunden.
Die Startdiagnose legt ihre Datei jetzt exklusiv unter gebundenem, linkfreiem
Verzeichnis an und überschreibt keine vorhandene Datei. Auf macOS meldet
„Diagnose öffnen“ erst nach erfolgreichem `/usr/bin/open`-Exit Erfolg,
nicht schon nach dessen Spawn. JavaScript-Syntax, Workspace-/Sidecar-
Regressionspfade, die vollständige Standalone-Quellsuite, die getrennte
Konvertierungs-/OCR-Suite, Clippy und 122 Rust-Unit-Tests einschließlich
neuer Fehlerpfade bestanden lokal. Zum Zeitpunkt dieses Reviews standen
native M2-Bedienung und ein neues Paket noch aus; RC161 ist inzwischen oben
separat belegt. Die Quellsuite meldet native GUI-Abnahme ausdrücklich NOT_RUN.

Der erneute Bundle-Quellvergleich fand ein **separates Mac-Verteilungsrisiko**:
Conversion-Node, POSIX-Supervisor und ein natives Add-on liegen derzeit unter
`Contents/Resources` statt an Apples vorgesehenen Code-Orten. Das ist für
Signierung/Notarisierung vor einer regulären Verteilung zu migrieren und
anschließend nativ zu prüfen. Diese Komponenten starten erst bei der
Konvertierung und sind keine belegte Ursache des vorherigen ersten
Core-Ready-Ausfalls. Das macOS-26-CI-Gate nutzt einen unquarantänisierten
M1-Runner und ersetzt weder Browser-/Finder-/Gatekeeper noch den verwalteten
M2 auf 26.2. RC160 bleibt als berichteter Fehlerstand unverändert; allein aus
diesen Quellbefunden keine Mac-Funktionsfreigabe ableiten. Der spätere
RC161-Test-Pre-Release beruht auf den oben getrennt aufgeführten Paketgates.

### macOS-26.2/M2-Rückmeldung: früher Core-Startabbruch (Paketgate grün, Zielhost offen)

Auf dem verwalteten M2-Mac laden sowohl ARM-DMG als auch ZIP die Oberfläche,
aber der lokale Dienst meldet keine Bereitschaft; Datei-/Ordnerwahl und
Ergebnisordneränderung wirken dadurch blockiert. Die drei übermittelten
Desktop-Diagnosen belegen `runtime_resolved` und `sidecar_spawned`, danach
`STANDALONE_IPC_FAILED`; ein Sidecar-Protokoll fehlt. Das belegt **weder**
einen defekten Ergebnisordner **noch** Gatekeeper, MDM oder fehlende
Adminrechte als Ursache. Die fehlende frühe Core-Phase wird nun mit
inhaltsfreien Markern, festem Import-/Initialisierungsfehlercode und nativ
beobachtetem Exitcode/Signal erfasst. Frühe Node-Fehlerausgabe wird nur im
Arbeitsspeicher begrenzt gelesen und auf feste Kategorien reduziert; rohe
Ausgabe gelangt nicht in die Diagnose. Native Picker protokollieren Anforderung,
Guard-Ablehnung, Dialogabschluss/Abbruch und Dialog-Taskfehler getrennt.
Während der Wiederverbindung abgewiesene Picker-Klicks erhalten einen
sichtbaren Grund und einen nativen Diagnoseschritt. Der native Abgleichstatus
zeigt zusätzlich an, wenn sein eigener Diagnose-Sink nicht verfügbar ist.
Ein nativer Dialog ohne Auswahl wird nur als `picker_no_selection` erfasst:
Die Dialog-API kann dabei Nutzerabbruch und manche OS-Ablehnungen nicht
beweissicher unterscheiden.
Keine Dokumenttexte, Dateinamen, Pfade, Umgebungswerte oder rohen
Systemfehlermeldungen werden dafür protokolliert.

Der Architekturabgleich fand zusätzlich einen realen DMG-Paketfehler:
Mac-Ressourcen und Hilfsprogramme wurden teilweise als `0600`/`0700`
projiziert; der ZIP-Builder setzt hingegen `0644`/`0755`. Der Quellstand
normalisiert die unveränderlichen Mac-Bundle-Dateien und prüft die Rechte im
nativen Paketgate auch für einen anderen Eigentümer. Der betroffene Nutzer
hat die App per Finder in einen eigenen Nutzerordner kopiert; deshalb ist
dieser Fehler **keine belegte Erklärung** für seinen konkreten Ausfall.
Ein zweiter bestätigter Architekturfehler betraf `runtime-info.js`: der
gebündelte Mac-Core wurde nicht am tatsächlichen Tauri-Pfad
`Contents/MacOS/datasecure-core` gesucht. Dadurch konnte die Runtime als
Host-Node gelten und die Hash-Startprüfung ausfallen. Der dafür nötige
Beleg lag nur außerhalb der `.app`. Lauf `38768282220` bestätigte, dass
Tauri/Signierung die Core-Bytes verändert. Beide Pfade und der nach
Signierung gemessene In-App-Beleg sind nun gemeinsam im Quellstand
korrigiert. Der macOS-26-ARM-Lauf `38773313665` bestätigt den signierten
Start mit verpflichtender Hashprüfung sowie ZIP und DMG. Der verwaltete
M2-Mac wurde mit diesem Paket noch nicht bedient. Auch dieser Fehler
beweist nicht die Ursache des früheren IPC-Abbruchs.

Die normale App verwendet gebündelte Hilfsprogramme direkt und benötigt weder
eine freigeschaltete Terminal-App noch Adminrechte. Eine Organisation kann die
Ausführung des eingebetteten Dienstes oder Dateizugriffe dennoch blockieren;
das bleibt eine zu prüfende Hypothese. Der neue manuelle macOS-26-ARM-Runner
prüft zusätzlich den **regulären** Paketstart ohne synthetisches Testprofil.
Er ist ein M1-CI-Host und ersetzt weder den M2-/MDM-Zielhosttest noch Finder,
Gatekeeper, echte Dialoge oder einen normalen Nicht-Admin-Bedienlauf.
Bis zur positiven Zielhostprüfung kein korrigiertes Paket als funktionsfähig
behaupten und RC160 nicht stillschweigend ersetzen.

Erster macOS-26-ARM-Lauf [38765209776](https://github.com/renepuhlmannarbeit/msg_gbh_DataSecure/actions/runs/38765209776):
Quell-/Rust-Suite grün; das separate reale Konverter-Gate stoppte nach 64
bestandenen Fällen in der schnellen 100-Dateien-Wiederverwendung mit
`CONVERSION_ISOLATION_FAILED`. Bundlebau und App-Start wurden nicht erreicht.
Im POSIX-Supervisor wurde eine Exit-/RSS-Abfrage-Rennbedingung gefunden:
ein zwischen `waitid` und RSS-Messung beendeter Kindprozess konnte als
Setupfehler erscheinen. Der Quellstand gleicht den gehaltenen Kindprozess
erneut ab und lässt höchstens drei kurze fehlende RSS-Proben zu; anhaltend
fehlende Messung bleibt ein Fail-Closed-Fehler. Der Test protokolliert bei
erneutem Fehler nur Iteration und numerischen Supervisor-Exit/Signal.
Diese Erklärung ist erst nach dem nächsten nativen Lauf bestätigt; aus dem
generischen Fehler allein folgt sie noch nicht.
Die zweite Wiederholung [38767569572](https://github.com/renepuhlmannarbeit/msg_gbh_DataSecure/actions/runs/38767569572)
erreichte den Konverterfall nicht: der neue 100-fache Kurzprozess-Test deckte
einen unabhängigen `argc`-Fehler auf (Supervisor-Exit 120 für ein Programm
ohne Zusatzargument). Die Mindestanzahl ist korrigiert; 100 echte Linux-
Kurzprozesse und strenge C-Kompilation bestehen lokal. Das ist kein
Mac-App-Startnachweis und bestätigt die RSS-Hypothese nicht.
Im dritten Lauf [38768282220](https://github.com/renepuhlmannarbeit/msg_gbh_DataSecure/actions/runs/38768282220)
bestanden der zuvor scheiternde Konverterfall, signierter ARM-Bundle-Start,
regulärer macOS-26-LaunchServices-Start, ZIP-Doppelbau und DMG-Abgleich.
Der signierte Core weicht byteweise vom Quell-Node ab. Die bisherige
außerhalb der `.app` liegende Roh-Node-Evidence konnte daher nicht einfach
als Laufzeitbeleg verwendet werden. Der neue Quellstand bindet den **nach
der Core-Signierung** gemessenen Hash innerhalb von `Contents/Resources`,
signiert danach die äußere App erneut und baut das DMG aus genau dieser
App. Der [vierte native Lauf 38773313665](https://github.com/renepuhlmannarbeit/msg_gbh_DataSecure/actions/runs/38773313665)
prüfte diese neue Kette erfolgreich: `STANDALONE_MACOS_RUNNING_CORE_INTEGRITY_CHECKED`,
regulärer Produktionsprofil-/LaunchServices-Start, reale synthetische
Konvertierungs-/Anonymisierungsfälle, signiertes ZIP und identisches DMG.
Das hochgeladene Engineering-Artefakt trägt den Commit `26bc50c` und ist
nur einen Tag verfügbar. Es ist **kein** neu veröffentlichtes RC und keine
Finder-/Gatekeeper-/MDM-/M2-Bedienabnahme. Diese Probe bleibt offen.

### Aktuell veröffentlicht: Standalone RC160 als Test-Pre-Release

[RC160](https://github.com/renepuhlmannarbeit/msg_gbh_DataSecure/releases/tag/v3.2.0-rc160)
bindet den Quellcommit `b5d52c550ead3fb4cea5acc9e9774de9863db32c`
und fünf geprüfte Archive mit fünf SHA-256-Belegen. Kostenbegrenzte CI,
vollständige Security und native Windows-/Intel-/Apple-Silicon-Paketgates
bestanden auf demselben Commit. [Runner, Hashes und Grenzen](../RELEASE.md#rc160--standalone-test-pre-release-windows-und-macos).
Die 232 Headless-Produktdateien bestanden lokal; die sechs nativen
Windows-GUI-Formfälle dieser Suite blieben `NOT_RUN`. Menschliche
Windows-/Mac-Bedienabnahme, Accessibility, echte Nutzerdatenqualität und
Produktionsfreigabe bleiben offen. Die ältere Aussage „neues Paket fehlt“ im
nachfolgenden Entwicklungsprotokoll beschreibt den Stand vor dieser
Veröffentlichung. Cowork und Linux wurden mit RC160 nicht neu veröffentlicht.

### Prüfoberflächen: Hauptweg und optionale Eingriffe getrennt (Quellstand)

Die OCR-Kontaktprüfung führt sichtbar über Vergleichen, Auswählen, Entscheidung
vormerken und abschließend Speichern. Die Rücknahme einer Vormerkung liegt unter
„Weitere Prüffunktionen (optional)“. In der anonymisierten Dokumentprüfung
bleiben Vergleich und ausdrückliche Freigabe der Hauptweg. Vertrauliche
Zuordnung, Freigabewiderruf, zusätzliche Maskierung,
Basisstand-Wiederherstellung und gemeinsame
Entitätenbehandlung sind aufklappbare Zusatzfunktionen. Maskierung und
Wiederherstellung schreiben erst nach einer zweiten, ausdrücklichen Bestätigung;
Abbrechen verändert keinen gespeicherten Textstand. Ein bestätigter Eingriff
hebt die betroffene Freigabe auf und erfordert erneuten Textvergleich und
Freigabe. Der Markdown-only-Bearbeitungsweg bleibt funktional unverändert.
Gezielte Frontend- und synthetische Browserregressionen bestanden; die native
Windows-Bedienabnahme dieser Änderung bleibt offen. Das RC160-Testpaket ist
inzwischen veröffentlicht (siehe oben).

Der Nutzer zeigte später eine „Export fertig“-Meldung für 132 Dateien. Die
folgende Diagnose „kein Exportbeleg“ bezieht sich auf den Zustand **vor**
diesem späteren Export. Der dauerhaft gespeicherte Beleg nach dem Export wurde
hier nicht erneut unabhängig geprüft; deshalb daraus keine zusätzliche
Bestands- oder Inhaltsgarantie ableiten.

### Früherer Nutzerlauf-Zwischenstand: Freigabe gespeichert, KI-Kopie noch nicht belegt

Der untersuchte Anonymisierungslauf mit 133 Quellen hat 132 veröffentlichte
private Dokumentprüfstände und einen Datenschutz-Prüfstopp. Die lokale
Entscheidungskette enthält 132 Freigaben für die verfügbaren Stände; im
Laufverzeichnis liegt dagegen weder ein begonnener Exportauftrag noch ein
Abschlussbeleg. Zwei protokollierte `preview_document_export`-Aufrufe hatten
vor dem Verbindungsabbruch keine Antwort. Das spricht für eine zu langsame
read-only Exportvorschau unter dem bisherigen 30-Sekunden-IPC-Limit, **nicht**
für eine belegte KI-Kopie. Ein ausgeführter Export darf aus den 132 Freigaben
nicht abgeleitet werden. Die Diagnose selbst hat weder private Inhalte
noch Originale verändert.

Im lokalen Quellstand liest die Vorschau die Freigabe-Commit-Kette einmal
statt je Dokument erneut; beide Exportdurchläufe verwenden dieselbe unter
Sperre geprüfte Kette. Das Rust-Vorschau-Limit beträgt nun wie beim
eigentlichen Export 300 Sekunden. Der Verlauf unterscheidet Verarbeitung,
Freigaben und Kopiebeleg auch bei einem separaten Datenschutzstopp. Bei
Verbindungsverlust verschwindet die unbedienbare Dokumentansicht zugunsten
des unbestätigten Verlaufs; eine geöffnete Exportvorschau wird geschlossen,
ohne den Auftrag automatisch zu wiederholen. Der Sammelspeichervorgang zeigt
nur bestätigten Fortschritt statt gesperrter Bearbeitungsfelder. Diese
Quelländerungen sind **noch nicht** im installierten r160.

Der synthetische 132-Dokumente-Lasttest der Exportvorschau blieb unter dem
früheren 30-Sekunden-Limit (47/0 in der zusätzlichen Dokumenttestsuite). Die
vollständige Standalone-Quellsuite endete Exit 0; Rust meldete 120 bestanden,
drei ignoriert. Der neue, unveröffentlichte Engineering-Kandidat
`dist/engineering-anonymization-status-rc160-r37/DataSecure-Standalone-3.2.0-rc160-windows-x64.zip`
hat SHA-256
`f60b78e71683e3d80664911bcd90c3d98ded9c66df9219a97f9bc4a1f8dd953e`.
Paketverifier und isolierter Sidecar-Smoke einschließlich OCR- und
Anonymisierungswegen bestanden. Der native Windows-Start aus diesem Paket
bestand Fensterladung und IPC im isolierten Testprofil (Exit 0); er enthält
**keinen** interaktiven 132-Dateien-Windows-Bedienbeleg und keinen echten
KI-Export des Nutzerlaufs. Die sechs nativen GUI-Formfälle der Quellsuite
bleiben `NOT_RUN`. Die installierte r160 wurde nicht ersetzt.

### r36: inhaltsfreier nativer Abgleichstatus bei unterbrochener Verbindung

Das Hauptfenster kann nun auch ohne erreichbaren Sidecar eine ausschließlich
native, inhaltsfreie Abgleichphase lesen (`closing`, `checking`, `settling`,
`owned`, `blocked` oder `idle`). „Verbindung und Laufstatus prüfen“ fragt diese
Phase und danach den gespeicherten Laufstatus erneut ab, startet aber weder
einen zweiten Lauf noch eine Freigabe oder Kopie. Der Diagnoseknopf bleibt
auch bei fehlendem oder verweigertem Ersatzdienst sichtbar. Ein Klick während
einer laufenden Statusabfrage erklärt, dass bereits geprüft wird. Die Phase
`idle` allein ist ausdrücklich **kein** Abschluss- oder Exportbeleg.

Die gezielte Workspace-Regression bestand mit 86/0; die vollständige
Standalone-Quellsuite endete Exit 0 mit 120/0 Rusttests (drei ignorierte
Helper). Die sechs nativen Windows-Formfälle der Suite melden ausdrücklich
`NOT_RUN`. Das unveröffentlichte r36-Windows-ZIP unter
`dist/engineering-content-anonymization-rc160-windows-20261015-r36/DataSecure-Standalone-3.2.0-rc160-windows-x64.zip`
hat SHA-256 `b9b06a2a83fe6ee43bdb42b000587927672a1b608e07922d2549fb62358eab4c`
und bestand den Paketverifier. Der isolierte Paket-Sidecar-Smoke bestand beide
Hauptwege einschließlich OCR-Formaten, neutralen Anonymisierungsnamen und
laufgebundenem Export (Exit 0). Der native Windows-Start aus genau diesem
Paket bestand Laden und IPC im isolierten Testprofil (Exit 0); eine
interaktive r36-Bedienprobe ist damit **nicht** belegt. Der ursprüngliche festhängende Lauf, eine
Teilkopie und eine ausdrückliche Aufgabe eines Exports nach Verbindungsabbruch
sind durch die neue Statusanzeige nicht automatisch gelöst.

### r35: Verbindungsabbruch ohne scheinbar bedienbare Altaktionen

Bei einem gemeldeten lokalen Verbindungsabbruch entfernt die Standalone-UI
nun alte Lauf- und Verlaufsaktionen, markiert den zuvor gezeigten Fortschritt
als **nicht bestätigt** und lässt die inhaltsfreie Diagnose erreichbar. Ein
fehlgeschlagener Verlaufsabruf entfernt ebenfalls alte anklickbare Einträge;
erst ein frischer erfolgreicher Abruf stellt sie wieder her. Kein Lauf wird
dadurch beendet, erneut gestartet, freigegeben oder als exportiert markiert.
Die gezielten UI-Regressionsfälle bestanden (83/0), die vollständige
Standalone-Quellsuite endete Exit 0 (118 Rusttests; sechs automatisierte
native Windows-Formfälle `NOT_RUN`), und das Dokumentationsgate bestand.

Das unveröffentlichte r35-Windows-ZIP
`dist/engineering-content-anonymization-rc160-windows-20261015-r35/DataSecure-Standalone-3.2.0-rc160-windows-x64.zip`
(SHA-256 `c349afaaf231c5bed8495ca077a71bb0840634c2346df68849649275fc8b57a8`)
bestand Paketverifier und isolierten Paket-Sidecar-Smoke beider Hauptwege.
Die verpackte EXE lief zusätzlich nativ in einem validierten, isolierten
Windows-Smoke-Profil. Ein ausschließlich synthetisches MD-Dokument wurde
anonymisiert (1/1 Ergebnis, 0 technische Probleme); die private MD-Datei
enthielt Platzhalter für Person, Unternehmen, E-Mail und Telefon und erhielt
Sachtext und Tabelle. Erst **nach** Abschluss der Verarbeitung und ohne
laufenden Export wurde der eindeutig zu diesem Testprofil gehörende lokale
Sidecar-Prozess gezielt beendet. Die native UI zeigte den Verbindungsabbruch,
entfernte sofort alte Lauf- und Verlaufsaktionen, markierte den alten Status
als unbestätigt und ließ „Diagnose öffnen“ erreichbar. Nach automatischer
Wiederverbindung zeigte ein frischer Verlauf genau denselben gespeicherten
Lauf (1 Ergebnis, 0 Probleme); kein zweiter Lauf wurde gestartet. Die
Testinstanz wurde anschließend regulär geschlossen. Dies belegt den
einfachen nativen Verbindungsausfall **nach** einem technisch fertigen Lauf,
nicht den vom Nutzer beobachteten festhängenden Prozess, eine Teilkopie,
Wiederaufnahme oder Exportverzicht. Es gibt weiterhin keinen unsicheren
„Lauf fertig“-Knopf bei ungeklärtem Prozess-/Exportzustand.

### r34: native Windows-Gegenprobe ohne OCR, Freigabeentzug und erneuter Export

Das unveröffentlichte Windows-Testarchiv
`dist/engineering-content-anonymization-rc160-windows-20261015-r34/DataSecure-Standalone-3.2.0-rc160-windows-x64.zip`
(SHA-256 `950a2cffa5956955f4fcf0d4f6dc3c7d5eab83a6977a3b609412c1f1a50b501d`)
bestand Paketverifier und isolierten Paket-Sidecar-Smoke beider Hauptwege.
Die Standalone-Quellsuite bestand mit 118 Rusttests; sechs automatisierte
native Windows-Formfälle meldeten `NOT_RUN`. Der r34-Kandidat wurde in einem
isolierten Windows-Profil mit elf ausschließlich synthetischen Quellen über
alle zehn angebotenen Endungen (einschließlich Text- und Scan-PDF) bedient.
Bei **Anonymisierung ohne OCR** entstanden sieben private Prüfstände; vier
Raster-/Scan-Quellen wurden erwartungsgemäß und ausdrücklich als „ohne OCR
nicht umgewandelt“, nicht als technische Fehler, ausgewiesen.

Ein synthetisches MD-Dokument wurde im nativen Vergleich auf lesbaren Sachtext,
Platzhalter für die gezielt geprüften Namen, Firma, E-Mail, Telefon, Anschrift
und IBAN geprüft, ausdrücklich freigegeben und als neutral benanntes
`Dokument_01.md` exportiert. Der Ergebnisordner ließ sich **in der ersten
Exportvorschau** wählen; die Wahl allein kopierte nichts. Anschließend wurde
ein Fachwort gezielt zusätzlich maskiert. Dies erzeugte einen neuen Stand,
entzog die vorherige Freigabe und deaktivierte den Export bis zur erneuten
Prüfung. Nach neuer ausdrücklicher Freigabe entstand eine zweite neutrale
Kopie in einem neuen Exportordner; die erste Kopie blieb bytegleich und
enthielt die spätere Maskierung nicht, die zweite enthielt sie. Nach Neustart
zeigte die direkt erreichbare Verlaufsansicht zunächst neutral „Technisch
verarbeitet“ und lud danach 1/7 aktuelle Freigaben, zwei abgeschlossene
KI-Exporte und 1/7 aktuelle Stände in Abschlussbelegen. Die vier
ausgelassenen Quellen blieben unfreigegeben und unexportiert.

Das ist eine **native Teilabnahme** der Ohne-OCR- und Korrekturfolge, keine
universelle Anonymitäts- oder OCR-Qualitätsgarantie. Offen bleiben native
technische Teilkopie/Wiederaufnahme/Exportverzicht-Fehlerfälle, Mac-Zielhost,
die sechs automatischen nativen Formfälle und breitere Inhaltsqualität.

### r33: nativer Windows-Gesamtformatlauf der Anonymisierung (synthetisch)

Das unveröffentlichte r33-Testarchiv
`dist/engineering-content-anonymization-rc160-windows-20261015-r33/DataSecure-Standalone-3.2.0-rc160-windows-x64.zip`
(SHA-256 `76ff58eed2581137d4ba0361028b0e321b6d55ef6aacf4243c7421423f36caa1`)
bestand Paketverifier und isolierten Paket-Sidecar-Smoke einschließlich
Markdown-only ohne/mit OCR, Review und anonymisiertem Raster-/Scan-PDF-Pfad.
Die vollständige Standalone-Quellsuite endete Exit 0, darin 118/0 Rusttests;
die sechs automatischen nativen Windows-Formfälle bleiben `NOT_RUN`.

Eine **echte native Windows-Bedienprobe** lief aus genau diesem Archiv in
einem isolierten Testprofil mit elf kopierten, ausschließlich synthetischen
Dateien: je TXT, MD, CSV, DOCX, XLSX, PPTX, BMP, JPEG, PNG sowie Text-PDF
und Scan-PDF. Anonymisierung mit OCR: 11/11 technisch verarbeitet, 0
Dateifehler. Vier Scan-/Bilddokumente erzeugten acht E-Mail-/Telefon-
Prüfkandidaten. Die Werte wurden gegen synthetische Bildvorlagen und die
angezeigten OCR-Werte verglichen, gesammelt unverändert bestätigt und
gespeichert; der Lauf setzte ohne Verbindungsabbruch fort. Die elf privaten
anonymisierten Markdown-Stände enthielten Tabellen und Sachtext sowie
Platzhalter statt der gezielt geprüften synthetischen Namen, Firmen,
Kontakte, IBAN und Anschrift. Die native Gegenüberstellung eines BMP zeigte
Original und anonymisierten Text. Danach wurden elf Stände **ausdrücklich**
freigegeben. Der erste KI-Export stoppte sicher mit
`AI_EXPORT_CONFIGURATION_REQUIRED`; Auswahl desselben isolierten
Ergebnisordners und ausdrückliches Wiederholen exportierten genau elf
neutral benannte `Dokument_01.md` bis `Dokument_11.md`, ohne private
Begleitdateien. Die native Abschlussanzeige meldete „Export fertig“ und
„(abgeschlossen)“. Nach App-Neustart wies der gesondert geladene
Verlaufs-Prüfstatus 11/11 gespeicherte Freigaben, einen abgeschlossenen
KI-Export und 11/11 aktuelle Stände im Abschlussbeleg aus.

**UX-Nacharbeit im unveröffentlichten Quellstand:** Der Verlauf sagt vor dem
Laden des echten Freigabe-/Exportbelegs jetzt nur „Technisch verarbeitet“ und
bietet „Dokumente und Freigaben öffnen“ sowie „Freigaben und Exporte“ direkt
an. Der erste Ergebnisordner kann bereits in der Exportvorschau gewählt
werden; die Wahl startet selbst keinen Export. Ein unabhängiges Fachreview
fand zwei Dialogzustandsfehler (versteckte Rückmeldung und nach erfolgreichem
Export verbleibender Ordnerbutton); beide sind korrigiert und mit gezielten
Anonymisierungs- und Markdown-only-Tests geprüft. Die native r34-Gegenprobe
für diese UI sowie Anonymisierung **ohne OCR** und gezielte Textkorrektur
mit Freigabeentzug steht oben. Technische Teilkopie/Wiederaufnahme und
bewusster Exportverzicht bleiben nativ offen. Die Stichprobe ist keine
universelle OCR- oder Anonymitätsgarantie und kein Mac-Zielhostbeleg.

### OCR-Namenszeile im Anonymisierungsweg: Paket- und begrenzte Windows-Gegenprobe

Eine neue isolierte Gegenprobe des r28-Pakets mit ausschließlich synthetischen
PNG-, JPEG-, BMP- und Scan-PDF-Quellen fand eine konkrete Schutzlücke: Die
alleinstehende OCR-Zeile „Max Mustermann“ blieb in einem anonymisierten
Markdown-Ergebnis stehen, während die Firma ersetzt wurde. Das ist kein
Freigabe- oder allgemeiner OCR-Qualitätsbeleg. Der lokale Folgeschnitt
reserviert kurze, unbeschriftete Zweiwort-Namenszeilen **nur bei tatsächlich
OCR-abgeleiteter Standalone-Extraktion** für eine quellgenaue menschliche
Entscheidung. Er rät weder automatisch eine Personenidentität noch erweitert
er Markdown-only oder Cowork. Die Personenprüfsuite bestand mit 42/0,
die Inhalts-/Vertragskette mit Exit 0. Das unveröffentlichte Windows-r29-ZIP
`dist/engineering-content-anonymization-rc160-windows-20261015-r29/DataSecure-Standalone-3.2.0-rc160-windows-x64.zip`
(SHA-256 `0291a1d75f010bd779dbdccec4c2f6209366a1877db393d5c3053ee569e14470`)
bestand den Paketverifier und die isolierte vollständige Paket-Sidecar-Kette.
Die neue Vierformat-Gegenprobe belegt nach echter Fundstellenentscheidung
vier neutrale Markdown-Ergebnisse ohne diese synthetischen Rohidentitäten,
mit erhaltenem Sachtext und ohne automatische Dokumentfreigabe. Die
Paketkette bestätigte Markdown-only ohne/mit OCR erneut (8 Ergebnisse und
4 erwartete OCR-aus-Auslassungen bzw. 12 Ergebnisse). Die vollständige
Standalone-Quellsuite endete Exit 0, darunter 118/0 Rusttests; die sechs
automatischen nativen Windows-Formfälle meldeten weiterhin `NOT_RUN`.

Eine **begrenzte echte Windows-Bedienprobe** des unveröffentlichten r29-ZIPs
lief in einem neuen isolierten Profil mit genau einer synthetischen TXT-Datei:
Auswahl → Anonymisierung → getrennte Dokumentprüfung → gespeicherte Freigabe →
ausdrücklicher KI-Export. In der nativen Gegenüberstellung wurden Name,
E-Mail und Telefon ersetzt, der synthetische Sachtext blieb; nach Wiederöffnung
war die Freigabe noch vorhanden. Der erste Exportversuch stoppte sichtbar mit
`AI_EXPORT_CONFIGURATION_REQUIRED`, weil der Standard-Ergebnisordner noch
keine native Exportbindung hatte. Nach erneuter Auswahl **desselben**
isolierten Ordners gelang der Export ohne erneuten Lauf. Die sichtbare
Bestätigung und die tatsächliche einzelne Datei `Dokument_01.md` in einem
`DataSecure-KI-Export/Export-…`-Ordner wurden kontrolliert; sie enthält nur
die drei Platzhalter und den Sachtext, keine Quellnamen oder privaten
Begleitdateien. Das belegt weder native OCR-Bedienung aller Rasterformate
noch universelle Anonymitätsqualität. Die anfängliche Ordnerbindung ist ein
konkreter UX-Fall für einen klareren ersten KI-Export; Gesamtformat- und
Fehlerwiederaufnahme-Bedienabnahme bleiben offen.

### Sichere Aufgabe einer defekten sichtbaren Anonymisierungsbereitstellung: Quellstand

Ein neuer lokaler Quellpfad erlaubt bei einem **beendeten** Anonymisierungslauf
mit unvollständigem sichtbaren Ergebnisexport, dessen automatische Fortsetzung
ausdrücklich aufzugeben. Der dauerhafte, inhaltsfreie Beleg entsteht unter
dem bestehenden Export-Claim und bindet Lauf, unveränderlichen Exportplan,
bereits kopierte sowie offene Anzahlen. Die normale Exportfunktion und der
Start-Wiederanlauf prüfen ihn vor jeder weiteren Kopie. Der Verlauf unterscheidet
„Bereitstellung aufgegeben“ von „Ergebnisse verfügbar“; die Oberfläche nennt
den Verbleib vorhandener Teilkopien und fordert eine bewusste Bestätigung.
Originale, Teilkopien und private Prüfstände werden dabei nicht gelöscht; es
entsteht keine Dokument- oder KI-Freigabe. Gezielte synthetische Quell- und
Renderer-Tests sind grün. Das unveröffentlichte Windows-r28-ZIP unter
`dist/engineering-content-anonymization-rc160-windows-20261015-r28/DataSecure-Standalone-3.2.0-rc160-windows-x64.zip`
(SHA-256 `1aebc8c459b3e1e05c9c84795f4fdcee986d5af5e8219ac1d039c6be043d5d6a`)
bestand den Paketverifier und den isolierten Paket-Sidecar-Smoke beider Wege
einschließlich OCR, Review und Export. Der gezielte Verzichtstest bestand mit
35/0 Fällen; die letzte vollständige Standalone-Quellsuite endete Exit 0 mit
118/0 Rusttests und nativen Windows-Formfällen `NOT_RUN`. Der isolierte
native r28-Windows-Start lud Haupt- und Prüfseite mit erfolgreicher IPC und
beendete sein eigenes Testprofil sicher (1544 geprüfte Einträge). Er traf
keine Prüfentscheidung. Eine native **Bedienprobe** des neuen Auswegs fehlt:
Schon beim r27-Versuch konnte das Bedienwerkzeug das geöffnete Windows-Fenster
wegen fehlender Prozess-ID nicht binden. Der Start-Smoketest ist deshalb keine
UI-Abnahme. Der neue Ausweg löst außerdem keine
dauerhaft unterbrochene Sidecar-Verbindung, solange kein sicherer aktueller
Zustand abrufbar ist; Teilkopie und geänderter Zielordner brauchen noch
eigene native Gegenproben.

Eine zusätzliche Quellgegenprobe mit zwei anonymisierten Ergebnissen kopierte
genau eines sichtbar und stoppte am zweiten, synthetisch belegten Zielkonflikt.
Der anschließende Verzicht bewahrte beide vorhandenen Zieldateien und verhinderte
weitere Kopien beim Wiederanlauf (35/0 gezielte Fälle). Ein Versuch, das r28-ZIP
mit dem nativen Windows-Launcher zu prüfen, scheiterte zunächst in dessen
isolierter Baum-/Identitätsprüfung mit `STANDALONE_NATIVE_IDENTITY_FAILED:3`.
Das Paket enthält einen 264 Zeichen langen Pfad. Die native No-Follow-
Identitätsfunktion des Testprogramms wurde
für geprüfte absolute Laufwerkspfade auf Windows-Langpfade umgestellt; der
konkrete 264-Zeichen-Lesefall und alle neun Bereinigungs-Vertragsgruppen unter
PowerShell 5.1 und 7 bestanden. Der erneute r28-Lauf bestand Hauptseiten-,
Prüfseiten- und IPC-Start mit Exit 0; er beweist keine menschliche Bedienung,
Anonymisierungsentscheidung oder Verbindungsausfallbehandlung. Die
bei den fehlgeschlagenen Harness-Versuchen angelegten isolierten
Testverzeichnisse wurden wegen der gescheiterten Prüfung nicht nachträglich
entfernt.

### r25/r26-Windows-Gegenprobe: Prüfstand stabil, Fehlergruppen-Nachweis folgt

Die r25-EXE lud den gespeicherten ausschließlich synthetischen
133-Dateien-Anonymisierungslauf mit 115 Ergebnissen, 17 OCR-aus-Auslassungen,
einem Datenschutz-Prüfstopp und null technischen Verarbeitungsfehlern. Die
private Dokumentprüfung öffnete alle 115 Stände ohne Verbindungsabbruch;
ein synthetisches Dokument zeigte Original und anonymisierten Markdown-Text
nebeneinander. Es wurde nichts freigegeben oder für KI exportiert. Der
frühere Statusabruf benötigte vor dem Quellschnitt etwa 23 Sekunden; eine
direkte Gegenmessung nach Entfernung der unnötigen Ergebnis-Neuverifikation
im reinen Statuspfad ergab etwa 0,5 Sekunden. Die 120-Sekunden-Frist für die
beiden Status-/Kontextaufrufe bleibt begrenzt; der explizite Dokumentabruf
hat eine eigene 300-Sekunden-Frist.

Ein echter UI-Befund in r25: Die Prüfseite nannte alle 18 nicht verarbeiteten
Quellen „technische Fehler“, obwohl der Verlauf sie richtig trennte. Ursache:
Die Produktionsverdrahtung des gebundenen Laufzustands für die
Dokument-Klassifizierung fehlte, während die isolierten Unit-Tests diesen
Zustand direkt injizierten. r26 verbindet ihn, ergänzt eine Verdrahtungs-
Regression (45/0) und liegt als **unveröffentlichtes** geprüftes Windows-ZIP
unter `dist/engineering-content-anonymization-rc160-windows-20261015-r26/`
(SHA-256 `0c9bb7b2148a1f3c90ecd23c5174a025f06e97688bd9cd9a93a9a1d9c0e0b689`).
Ein direkter Aufruf der echten Service-Verdrahtung gegen genau den
gespeicherten synthetischen Lauf bestätigte 115 prüfbare Dokumente, 17
`ocr_omission`, einen `privacy_stop` und `processing_complete=true`.
Die erneute native r26-Bedienprobe blieb wegen eines nicht bindbaren
Computer-Use-Fensters aus; aus dem Paketbuild folgt keine native UI-Abnahme.
Der isolierte Paket-Smoke bestand beide Wege einschließlich OCR,
Prüf-/Korrekturschritten und exaktem Export; er ist kein nativer GUI-Test.
Die vollständige Standalone-Quellsuite nach dem Verdrahtungsfix endete mit
Exit 0 einschließlich 118/0 Rusttests; ihr nativer Windows-Formstatus lautet
weiter `NOT_RUN (6 cases)`. Das Dokumentationsgate und `git diff --check`
bestanden ebenfalls.
Der sichere, dauerhaft belegte Verzicht
auf einen defekten sichtbaren Export bleibt offen; siehe BL-010.53.9.

### r22-Windows-Gegenprobe: Ergebnisstand korrekt getrennt, Dokumentprüfung noch zu langsam

Das unveröffentlichte r22-ZIP
`dist/engineering-content-anonymization-rc160-windows-20261015-r22/DataSecure-Standalone-3.2.0-rc160-windows-x64.zip`
(SHA-256 `746ec18141b1e5ba21abb398a99eae3e34bcf3fef5dc4ff17c1f0062a1a72ee0`)
bestand ZIP-Verifier und isolierten paketierten Sidecar-Smoke einschließlich
beider Verarbeitungswege. Die native Windows-EXE lud den gespeicherten,
ausschließlich synthetischen 133-Dateien-Lauf und zeigte erstmals die genaue
Trennung: 115 Ergebnisse, **17 erwartete OCR-aus-Auslassungen und ein
Datenschutz-Prüfstopp** (`AMBIGUITY_REVIEW_REQUIRED` bei
`02-adversarial/01-direkt/01-langer-prosatext.txt`). Die frühere Annahme von
18 OCR-aus-Auslassungen war falsch. Keine automatische Freigabe und kein
KI-Export. Das Öffnen aller 115 privaten Dokumentprüfstände überschritt
dagegen die native 30-Sekunden-Frist; die App trennte die Verbindung
(`STANDALONE_IPC_TIMEOUT`). Ein direkter lokaler Abruf der Prüfstandsliste
benötigte circa 24 Sekunden **vor** dem zusätzlichen History-Abgleich.
Der anschließende Quellschnitt gibt nur `get_document_reviews` eine weiterhin
begrenzte 300-Sekunden-Frist und kennzeichnet gebundene Datenschutz-Prüfstopps
getrennt von OCR-Hinweisen und technischen Fehlern. Gezielte Tests bestehen;
neue native Gegenprobe und weitere Bedienabnahme bleiben offen. Der
Datenschutz-Prüfstopp besitzt keinen freigabefähigen Prüfstand und kann nicht
im alten Lauf pauschal freigegeben werden.

### r21-Windows-Wiederanlauf und nachfolgende Anzeige-Korrektur

Die unveröffentlichte r21-EXE wurde auf Windows aus dem geprüften lokalen ZIP
gestartet. Der erste Verlaufsabruf gelang nach dem langsamen Sidecar-Start ohne
erneuten Verbindungsabbruch. Der gespeicherte, ausschließlich synthetische
133-Dateien-Anonymisierungslauf wurde wiederhergestellt: 115 Markdown-Ergebnisse
und ein vollständiger privater Ergebnisexportbeleg sind vorhanden; die später
genau klassifizierten 17 OCR-aus-Auslassungen und ein Datenschutz-Prüfstopp
blieben benannt. Die
Dokumentprüfung öffnete 115 verfügbare Stände, ohne sie automatisch zu
genehmigen. Exaktes r21-ZIP:
`dist/engineering-content-anonymization-rc160-windows-20261015-r21/DataSecure-Standalone-3.2.0-rc160-windows-x64.zip`,
SHA-256 `a7fdce0a431ddb99f7afbbd3965d82e3a0fc07cefdec9431efc86a57a0061fc3`.
ZIP-Verifier, isolierter Paket-Smoke und Quelltests waren grün; dies ist ein
gezielter Windows-Wiederanlauf, keine vollständige native Anonymisierungs-
oder Inhaltsabnahme. Keine Freigabe oder KI-Kopie wurde ausgelöst.

Der anschließende lokale Quellschnitt korrigierte drei beim Nativtest sichtbare
Anzeigeprobleme, mit r22 **teilweise** nativ gegengeprüft: Die Dokumentprüfung
bindet „Lauf abgeschlossen“ an den gespeicherten Ergebnisbeleg; vor Auswahl
eines Dokuments behauptet sie keinen verlorenen Prüfstand; und genau
laufgebundene OCR-aus-Auslassungen werden in Verlauf und Dokumentprüfung als
Hinweise statt als technische Fehler angezeigt. Der Verlauf ist nativ belegt;
die Dokumentprüfung scheiterte noch an ihrer kurzen Abruffrist. Eine separate,
dauerhaft belegte Aufgabe „Lauf ohne Export aufgeben“ fehlt weiterhin;
Wiederaufnahme ist nicht gleich bewusster Abbruch.

### r20-Nativtest: erste Verbindung weiterhin unterbrochen

Der Anwender startete nachweislich die r20-Windows-EXE. Der Sidecar meldete
`service_initialized` erst rund 27 Sekunden nach Start; die erste
`get_ui_context`-Antwort kam vor dem bisherigen gemeinsamen 30-Sekunden-Limit
für **Start und Anfrage** nicht mehr zurück. Danach wurde der Sidecar
zurückgezogen und ein Folgestart durch die verbliebene alte Prüfsperre sicher
blockiert (`STANDALONE_CONNECTION_RECOVERY_BLOCKED`). Das gespeicherte
133-Dateien-Journal blieb unverändert; der sichtbare Exportbeleg fehlt weiter.
Diese Beobachtung widerlegt eine native Wiederaufnahme durch r20. Weitere
„Aktualisieren“-Klicks oder ein neuer Lauf sind kein Reparaturweg.

Im lokalen Folgeschnitt haben Sidecar-Bootstrap und anschließende Anfrage
getrennte, weiterhin begrenzte Zeitfenster. Nach Quell-/Paketprüfung ist die
echte Windows-Wiederaufnahme mit synthetischen Daten erneut zu prüfen; bis
dahin gibt es keine Behauptung einer reparierten Auslieferung. Eine eigene
Nutzeraktion zur sicheren Aufgabe **ohne** Export ist noch nicht vorhanden;
BL-010.53.9 trennt sie von „Export fortsetzen“ und verlangt dauerhafte,
ehrliche Belege ohne Dateilöschung oder fingierten Abschluss.

### Windows-Anwendertest r19: unterbrochene Ergebnisbereitstellung

Der reale, ausschließlich synthetische 133-Dateien-Test des Anwenders hat alle
Quelldateien technisch bearbeitet (115 Ergebnisse, 17 bei ausgeschaltetem OCR
ausgelassen und ein Datenschutz-Prüfstopp, wie erst r22 exakt klassifizierte).
Das private Laufjournal besitzt einen Abschlussbeleg, **der
sichtbare Ergebnisexport aber noch keinen vollständigen Beleg**. Die r19-App
zeigte daher einen veralteten Stand „133 von 133 · Wird verarbeitet“ und verlor
die lokale Verbindung; Verlaufsschaltflächen konnten keine Daten nachladen.
Diagnose: Ein langer Export wurde beim Sidecar-Start synchron wiederholt,
während die native Verbindung nur ein kurzes Zeitfenster hatte. Nach dem
Verbindungsabbruch blieb eine Prüfsperre zurück. Weder Ergebnisse als
vollständig behandeln noch denselben Lauf erneut starten.

Der unveröffentlichte Windows-Kandidat r20 trennt Startprojektion und
Exportwiederaufnahme; der explizite Verlaufsabruf erhält ein begrenztes längeres
Zeitfenster. Exaktes ZIP:
`dist/engineering-content-anonymization-rc160-windows-20261015-r20/DataSecure-Standalone-3.2.0-rc160-windows-x64.zip`,
SHA-256 `2d2bc2ff09edbda3d4b0a8a7bd5f65fb5777358e972794ae284142aa37063ca6`.
Quell-Gesamtsuite einschließlich 118 Windows-Rusttests, Dokumentationsgate,
ZIP-Verifier und isolierter Paket-Sidecar-/Worker-Smoke sind grün. Die native
Bedienung und der Wiederanlauf **dieses gespeicherten 133er-Laufs** stehen
noch aus; die geöffnete r19-App und ihre privaten Daten wurden nicht verändert.

### Neuer Anonymisierungsweg `content-v1` – lokaler Windows-Testkandidat r19

Der zuvor gesperrte Start ist nun für **„Umwandeln und anonymisieren“** mit
dem gemeinsamen, ausdrücklich wählbaren Scan-/Bild-/Grafik-OCR-Schalter durch
Workspace, private IPC, Rust und den Worker bis zu Ergebnisordner, privater
Zuordnung, Fundstellenprüfung, Dokumentkorrektur/-freigabe und **getrenntem,
revisionsgebundenem KI-Export** verbunden. Der reine Markdown-Weg und der
bisherige Anonymisierungsweg behalten ihre getrennten Verträge. OCR-aus lässt
reine Bilder/Scans benannt aus; fehlende oder unsichere Extraktion wird nicht
als Anonymisierung des Originalcontainers ausgegeben. Eine technische
Konvertierung ist keine menschliche Freigabe.

Der unveröffentlichte Kandidat
`dist/engineering-content-anonymization-rc160-windows-20261014-r19/DataSecure-Standalone-3.2.0-rc160-windows-x64.zip`
hat SHA-256 `84f0c86b97163cd3c1257b0b5f5fd8b68b10b0bd9d4e4414ca48429805af325f`.
Vollständiger ZIP-Verifier und isolierter **Paket**-Sidecar-/Worker-Smoke bestehen:
`content-v1`-Anonymisierung mit 4 Ergebnissen, benanntem fehlerhaftem CSV,
4.500 Fundstellen in der ersten Gruppe, Vertagen/Neustart, laufweiten
Entscheidungen und genau einer freigegebenen neutral benannten KI-Kopie;
Markdown-only mit OCR aus/an über zwölf angebotene Testformate, vier
erwarteten OCR-aus-Stopps beziehungsweise zwölf Ergebnissen sowie exakten
Korrektur-/Kopierbytes. Die Verlaufsprojektion liest Pausen nun aus demselben
Journalstand, statt jedes alte Ergebnis während der Veröffentlichung erneut
voll zu prüfen. Die neue Regression und der erneute Paketdurchlauf sind grün.
Der vollständige Quell-/Rust-Gesamteingang dieses **letzten** Schnitts ist
mit Exit 0 bestanden; 118 Windows-Rusttests bestanden, drei Hilfstests sind
bewusst ignoriert. `npm run test:docs:fast` und `git diff --check` sind grün.
Die tatsächlichen HTML/CSS/JS-Headless-Browsertests für Workspace und
Sammelprüfung bestehen einschließlich beider Zwecke, Axe und 390–1920 px;
sie verwenden synthetische IPC und sind keine native Bedienabnahme.
Die sechs nativen Windows-Formularfälle meldet die Quellsuite ausdrücklich
`NOT_RUN`.

Das ist eine lokale technische Testfreigabe, **keine Veröffentlichung** und
keine native Windows-GUI-, Mac- oder fachliche OCR-/Anonymitätsgarantie.
Die sichtbare Windows-Bedienung samt Inhaltssichtung durch den Anwender bleibt
als eigener Abnahmeschritt offen. Die folgenden Abschnitte sind frühere
Zwischenstände und überholen diesen r19-Status nicht.

### Neuer Anonymisierungsanschluss – lokaler Quellstand, nicht im r7-Paket

Der private `content-v1`-Publikationspfad `/4` ist im lokalen Quellstand nun
bis zu einer eigenen, wiederholbaren privaten Zuordnung und einem gebundenen
gewöhnlichen Ergebnisexport `/6` angeschlossen. Ein synthetischer echter
Publikationslauf prüft auch fehlenden Ergebnisordner, Wiederanlauf, genau eine
Kopie, widersprüchlichen Zuordnungsauftrag und Status nach Entfernung der
privaten Zwischenkopie. Legacy-Plugin-Pakete werden dabei nicht als Ersatzquelle
verwendet. Das ist **kein** Freigabebeleg für die neue Anonymisierung: Start über
Rust/IPC/UI, vollständiger Format-/Recovery-/Sicherheitsgesamttest und nativer
Pakettest fehlen. Die `content-v1`-Anonymisierungsoptionen bleiben gesperrt;
das vom Anwender getestete r7-Paket ist von diesen Quelländerungen unberührt.

Die Markdown-only-Konvertierung und ihre OCR-/Speicherlogik bleiben nach den
Anwendertests stabil. Eine kleine lokale UI-Korrektur zeigt die Wahl zwischen
Kontaktvergleich und ausdrücklichem ungeprüftem Fortfahren erst am wirklichen
Prüfhalt nach der Verarbeitung, nicht schon bei „47 von 133“.

Für die aktuelle OCR-/Markdown-Bedienkorrektur ist **Windows-r9** der hier
abschließend geprüfte lokale Kandidat; frühere Zwischenbauten belegen nicht
diese späteren Korrekturen. Details und Paketbindung stehen im folgenden Abschnitt.

### Lokaler Windows-Kandidat r7: direkter Raw-OCR-Verzicht und Anonymisierungstest

Der reine Markdown-Lauf kann eine zuvor freiwillig gewählte, noch offene
OCR-Kontaktprüfung ausdrücklich am Lauf überspringen, ohne das Prüffenster zu
öffnen. Das ist eine Entscheidung, die Kontaktwerte **nicht zu bestätigen**;
der private Lauf merkt sie dauerhaft und setzt die Verarbeitung fort. Es ist
keine Massenbestätigung. Vorhandene bestätigte Korrekturen werden nicht
gelöscht; übrige OCR-Zeilen bleiben weiterhin ungeprüft. Der Weg ist nur für
`markdown-only` zulässig, nicht für eine erforderliche Anonymisierungsprüfung.
Aktive Prüfung und Wiederaufnahme nach Neustart sind getrennt gegen Laufwechsel,
falschen Zweck und Zustandsverlust geprüft.

Der bisherige Anonymisierungsweg bleibt im selben Paket ausführbar: getrennte
Fundstellenentscheidung, Dokumentkorrektur/-freigabe und gesonderter KI-Export.
Die paketgebundenen synthetischen Sidecar-Gegenproben prüfen gemischte Quellen,
XLSX/DOCX, passive PDF/PPTX, OCR-Kontaktkorrektur, Review mit Vertagen/Neustart,
Quellunverändertheit, neutrale Namen und exakt ausgewählte Exportkopien. Das
ist ein Testkandidat für den **bestehenden** Anonymisierungsweg, nicht die
Freischaltung des neuen `content-v1`-Inhaltsprofils: dessen Start verweigert
weiterhin einen unvollständigen Gesamtanschluss. Deshalb werden die neuen Raw-OCR-/Ausgabeoptionen
nicht als wirksam im Anonymisierungsmodus behauptet.

`npm run test:standalone` bestand vollständig einschließlich 118 Rusttests;
`npm run test:docs:fast` und der vollständige ZIP-Verifier sind grün. Die
sechs nativen Windows-Formularfälle sind in der Quellsuite ausdrücklich
`NOT_RUN`; native Bedienung durch den Anwender und Mac-Abnahme bleiben offen.
Lokales unveröffentlichtes ZIP:
`dist/engineering-standalone-rc160-windows-20261014-r7/DataSecure-Standalone-3.2.0-rc160-windows-x64.zip`
(SHA-256 `7fe3a0062124b65adadf7da27ac3476898631d3b88709a5139253c4881954c6e`).

### OCR-Kontaktabschluss und freiwilliger Markdown-Editor – geprüfter lokaler Windows-r9

Die fachliche Gegenprüfung bestätigt eine irreführende automatische Übergabe:
Nach der gewählten Kontaktprüfung öffnete auch ein reiner Markdown-Lauf den
Dokumenteditor. Jetzt kehrt nur dieser Weg zum selben Lauf auf seiner
Ursprungsseite (Neue Verarbeitung oder Verlauf) zurück. Bei Anonymisierung
bleibt die Dokumentprüfung erforderlich. Zweck, Lauf und native Prüfergeneration
sind gebunden; unbekannter Zweck wird nicht als Anonymisierung ausgelegt.
Der freiwillige Editor erklärt Dateiname = Vergleich und Häkchen = zusätzliche
Kopie. `OCR_NOT_VERIFIED` bleibt fachlich korrekt erhalten und wird als fehlende
Vollprüfung des übrigen OCR-Texts erläutert, getrennt von unbestätigten
Kontaktwerten. Keine OCR-Erkennung, gespeicherte Entscheidung oder Exportgrenze
wurde geändert.

193 gezielte Frontend-/Projektionsgruppen und der synthetische Kontaktflow
bestanden. Echte HTML/CSS/JS-Headless-Prüfung mit synthetischem IPC besteht
für beide Zwecke, Vergleich/Kopie, Tastatur/Dialog, Axe und 390–1280 px.
Das ist keine native Windows-/OCR-Inhaltsabnahme. Der laufende und paketierte
r6-Stand enthält diese spätere Quellkorrektur nicht rückwirkend und bleibt
unverändert. Der neue Windows-Releasebuild, vollständige r7-ZIP-Verifier und
isolierte Sidecar-/Worker-Smoke dieses exakten ZIP bestehen: beide Markdown-
OCR-Stellungen, Kontaktkorrektur, Vertagen/Neustart, freiwilliges Raw-Skip ohne
erfundene Bestätigung, Korrektur und exakte zusätzliche Kopie. r7 enthält neben
der UI-Korrektur den bereits zuvor vorhandenen Quellanschluss für Raw-Skip;
Anonymisierung darf diesen nicht nutzen. Das unveröffentlichte lokale ZIP liegt
unter `dist/engineering-markdown-rc160-windows-20261014-r7/`, SHA-256
`45aae1d83c463bfdcfe0edae58125ff08a579155aa2c7f5b0599a679fe1a6b12`.
Keine native Tauri-/Windows-Bedienung oder Mac-Abnahme ausgeführt.

**r7 nicht übergeben:** Die zusätzliche unabhängige Paketgegenprüfung fand
einen noch nicht abgedeckten P2-Fall: Nach einem laufweiten Raw-Skip während
einer Gruppenaufteilung wurde der bereits erfasste Folgeeintrag erneut in eine
Kontaktgruppe eingereiht. Ein minimaler Abbruch vor dem Einreihen korrigiert
dies ausschließlich bei bestätigtem Raw-Skip. 18 frische Kontaktreviewgruppen
und unabhängige 250+250-Kontakt-/Anonymisierungsgegenproben bestehen; frühere
echte Bestätigungen bleiben erhalten, spätere werden nicht erfunden.
r7 bleibt als nicht zu übergebender Zwischenbau dokumentiert. Im nachfolgenden
r8-Gegenlauf wurde außerdem nachgewiesen, dass eine bereits gespeicherte, aber
noch nicht veröffentlichte Kontaktkorrektur bei späterem Skip nicht ins erzeugte
Markdown gelangte. Auch r8 wird deshalb nicht übergeben. Der Prozessor liest
jetzt zuerst vorhandene exakt gebundene Antworten. Nur fehlende Antworten
dürfen nach gespeichertem Skip ungeprüft bleiben; der Konverter erhält dann
Originaltext, Kontaktmap und beide Warnungen ohne Bestätigungsbehauptung.
21 Prozessor-/14 Consumergruppen und unabhängige erzeugte Inhaltsgegenproben
für beide Ausgabeprofile bestehen. Die Anonymisierungsgrenzen bleiben erhalten.

Der 232-Dateien-Headlesseingang bestand; er begann vor den letzten Skip-
Inhaltskorrekturen. Die betroffenen Pfade wurden danach gezielt frisch geprüft:
193 UI-/Projektions-, 18 Kontakt-, 21 Prozessor-, 14 Consumer-, 11 Persistenz-,
10 Startgrenzen- und 32 Inhaltsoperationsgruppen sowie Kontakt-End-to-End-Flow.
Frischer Windows-Releasebuild, vollständiger **r9**-ZIP-Verifier und isolierter
Sidecar-/Worker-Smoke genau dieses ZIP bestehen. Drei geänderte Backenddateien
und die beiliegende Anleitung sind bytegleich mit dem geprüften Source.
Aktueller gemeinsamer Quellstand einschließlich intern ausführbarer, aus den
angebotenen Starts weiterhin gesperrter neuer Anonymisierungspfade; kein reiner
UI-Diff oder Freischalten der neuen Anonymisierungsoptionen.
ZIP: `dist/engineering-markdown-rc160-windows-20261014-r9/`, SHA-256
`670d483d84c8f6f3d7e93f73cfaaf75b5802e34030b86cc8131f2d47a6981b3c`.
`PRUEFUNG.json` neben dem ZIP hält Nachweise und Grenzen fest. r6 bleibt
bytegleich; r7/r8 sind als zurückgehalten markiert. Keine Veröffentlichung,
native Windows-/Mac-Bedienung oder allgemeine OCR-Inhaltsabnahme.

### Anschluss an den OCR-Kontakt-Anwendertest – lokales Windows-Testpaket r6

Der Anwender hat den Markdown-Weg ohne OCR, mit OCR und mit freiwilliger
OCR-Kontaktprüfung im lokalen r4-Stand erprobt; die Sammelaktion funktionierte,
war bei gescrolltem eingebettetem Prüffenster aber nicht auffindbar. Die
Oberfläche trennt jetzt sichtbar **1. Werte auswählen**, **2. Behandlung wählen
und anwenden** und **3. Entscheidungen speichern**. Die Sammelaktion bleibt in
kurzen eingebetteten Desktopfenstern beim Scrollen sichtbar. „Alle gefilterten“
bezeichnet ausdrücklich alle Listenseiten; der Tabellenkopf wählt nur die
aktuelle Seite. Status und Hilfetext unterscheiden angehakte, vorgemerkte und
endgültig übergebene Entscheidungen. Längere Erläuterungen sind aufklappbar.
Keine OCR-, Markdown-, Anonymisierungs-, Antwort- oder Speichersequenz wurde
geändert; es gibt weiterhin keine Vorabauswahl oder automatische Bestätigung.

Fokussierte Frontend-, Workspace-, Dokumentreview-, Optionsbindungs-,
Review-Choice- und IPC-Tests sowie das Headless-Gesamtgate mit 232 Testdateien
bestanden. Native Windows-Formularfälle (6) bleiben davon getrennt und wurden
in dieser Runde nicht ausgeführt. Der echte HTML/CSS/JS-Headless-Test mit
synthetischem IPC prüft 390–1920 px, ein 580-px-hohes eingebettetes Fenster,
Tastaturfokus nach Anwenden und Axe; er ist keine native Bedienabnahme.
Windows-Releasebuild, vollständiger ZIP-Verifier und isolierter Sidecar-Smoke
des exakten r6-Pakets bestanden, einschließlich beider Markdown-OCR-Stellungen,
Kontaktprüfung, Korrektur, Vertagen/Neustart und Ergebnisdateien. r6 enthält
die korrigierte beiliegende Bedienanleitung. Das unveröffentlichte lokale
Test-ZIP liegt unter
`dist/engineering-markdown-rc160-windows-20261014-r6/` (SHA-256
`335830b85cc257094c24a6ba426659386a4138f4cf88db8670af9ce9dce5f982`).
Die native Windows-Bedienprobe durch den Anwender und Mac-Paket-/Bedienproben
für diesen r6-Stand bleiben offen.

### Anschluss aus dem OCR-an-Anwendertest – lokales Windows-Testpaket r4

Der Anwender meldete für denselben synthetischen 133-Dateien-Korpus einen
OCR-an-Lauf mit 133 Markdown-Dateien und 52 Inhaltshinweisen. Das ist eine
begrenzte Bedienbeobachtung, keine inhaltliche OCR-Abnahme. Der bisherige
freiwillige Raw-Editor zeigte trotzdem sämtliche 133 Ergebnisse. Die laufgebundene
Journalprojektion liefert nun Datei-ID, Originalnamen und Grund je Hinweis an
den Editor. Nur wenn Zähler und Bindungen vollständig übereinstimmen, startet
der Filter bei **Mit Hinweisen**; sonst zeigt er konservativ **Alle Dateien**.
Weitere Ansichten sind **Nachbearbeitet**, **Alle Dateien** und **Ohne Hinweise**.
Auswahl, Seitenwechsel und Kopiervorschau beziehen sich nur auf sichtbare
Dateien; Filterwechsel löscht die Auswahl. Nicht erstellte Dateien bleiben
separat, nicht als korrigierbare Markdown-Dateien. Ohne Hinweis heißt nicht
nachweislich fehlerfrei.

**Korrektur gespeichert** beruht auf dem aktuellen Hashunterschied zum
unveränderlichen erzeugten Basistext, nicht auf einer Revisionsnummer oder
Kopierzustimmung. Der Marker überlebt einen Sidecar-Neustart und verschwindet
nach Wiederherstellung des Basistextes. Korrektur speichern legt nur den
privaten Stand ab; erst die ausdrücklich bestätigte zusätzliche Markdown-Kopie
schreibt korrigierte Nutzdateien in `DataSecure-Markdown-Korrektur`. Der
ursprüngliche Ergebnisordner bleibt unverändert, auch bei Kopiervorschau und
Abbruch. Hinweise werden durch eine Textkorrektur nicht automatisch erledigt.

Ein dritter Anwenderlauf hatte die zweite, anfangs ausgeschaltete Checkbox
**Zusätzlich jeden erkannten OCR-Kontaktwert vor Abschluss prüfen** aktiviert.
Die Anzeige von 16 betroffenen Dateien und 97 Stellen bedeutet erkannte
E-Mail-/Telefon-Kandidaten, nicht 97 Konvertierungsfehler. Vor Start und im
Prüffenster wird nun erläutert: Das Opt-in hält den Lauf auch bei plausibel
aussehenden Werten an; Sammelentscheidungen werden erst ausdrücklich übergeben.
Die Kontaktprüfung bestätigt keine übrigen OCR-Zeilen. Der alte laufende
Windows-Teststand erhält diese neuen UI-Texte nicht rückwirkend. Im
Prüffenster können OCR-Kontaktwerte nun nach betroffener Datei eingegrenzt
und je Datei gesammelt vorgemerkt werden. Der Filter reduziert nicht die
Sicherheitspflicht des freiwillig gestarteten Prüfschritts: Vor Fortsetzung
müssen alle erkannten Werte dieser Gruppe ausdrücklich entschieden werden.

Fokussierte Tests: History-Komposition, 51 Dokumentfrontend-, 41 Store-, 69
Workspace-, 41 Matrixfrontend- und 25 Projektionsgruppen; echter Headless-
Browser mit synthetischem IPC prüft beide Filter, Korrektur,
Kopiervorschau, Axe und Reflow. Der Windows-Releasebuild, 118 Rusttests
(3 unveränderte ignorierte), Clippy, vollständiger ZIP-Verifier und
isolierter Sidecar-/Worker-Smoke des exakten r4-ZIP bestanden. OCR aus/an,
Kontaktkorrektur, Neustart und Raw-Kopie wurden paketgebunden geprüft.
`dist/engineering-markdown-rc160-windows-20261014-r4/` enthält das
unveröffentlichte ZIP, SHA-256
`73dd93e4a0b6a439bee42d21268e5a6646caa8246e6a903820575163a5f301d3`.
Das vollständige Headless-Produktgate bestand mit 232 Testdateien. Die
native Windows-Anwenderprobe bleibt getrennt; keine Mac-Abnahme daraus
ableiten.

## Markdown Abschlussanzeige nach dem ersten Anwenderlauf

### Anschlusskorrektur für den lokalen Windows Test r3

Die RC160-r2-Anwenderprüfung zeigte drei irreführende Übergänge: unmittelbarer
Wechsel in den Verlauf nach Start, eine stehengebliebene Bereitstellungsmeldung
nach bestätigtem Abschluss und eine scheinbare Pflichtfreigabe aller Raw-Dateien.
Der bestätigte Start bleibt jetzt auf der aktiven Laufseite. Die erfolgreiche
Raw-Abschlusskarte ist grün, Ergebnisordner primär, weitere Aktionen und Hinweise
standardmäßig geschlossen. Ein Bereitstellungshinweis ist laufgebunden und wird
nur nach passender bestätigter Fertigstellung ohne offene Bereitstellung entfernt.
Unabhängige Fehlermeldungen bleiben bestehen.

Die optionale Markdown-Nachkorrektur zeigt den Ladevorgang sichtbar. Erwartete
OCR-aus-Auslassungen stehen in gelben Gruppen mit einzeln aufklappbaren Dateien;
Grund und nächste Aktion erscheinen einmal, nicht in zwei roten Listen.
Die Klassifizierung vergleicht nachgewiesene Journaloptionen mit Dokument-ID,
Dateiname, Ursache und Zählern. Fehlende oder widersprüchliche Belege geben
keine Entwarnung.

Bereits erstellte Markdown-Dateien benötigen keine weitere Freigabe. Im Raw-
Editor sind Freigabe-/Widerrufsbuttons ausgeblendet; Nachkorrektur ist freiwillig.
Eine zusätzliche Kopie benötigt genau eine ausdrückliche Modalbestätigung.
Die read-only Vorschau bestätigt keinen Dokumentstand und startet keinen Export.
Erst die Speicherbestätigung bindet die ausgewählten Raw-Stände intern zur Kopie:
ACK muss ID, Modus, Revision+1, unveränderten Hash und lokale Flags belegen.
Der Dateinamenplan wird anschließend neu abgeglichen. Verlorene, partielle oder
abweichende Antworten starten keine Teilkopie und werden nicht automatisch
wiederholt. Einzelne vorherige Bestätigungen können gespeichert bleiben.
Das ist Kopierzustimmung, keine allgemeine menschliche Inhaltsprüfung.
Anonymisierte Vorschauen und tatsächliche Exporte verlangen weiterhin die
getrennte gültige Freigabe; auch tatsächliche Raw-Kopien prüfen diese intern.

49 Dokument-Frontend-, 69 Workspace- und 41 echte Dokumentstore-Gruppen,
History-Kompositionsgegenproben sowie echte Headless-HTML/CSS/JS-/Axe-/
390–1280px-Prüfung bestehen. Ein unabhängiger read-only Review prüfte zusätzlich
verlorene ACKs und alte Modalbestätigungen nach geänderten Textständen.
Logs unter `dist/workflow-rc160-usability-`, Darstellungsbelege unter
`dist/workflow-usability-design-20261014-r3`. Frischer Windows-Releasebuild,
vollständiger Archivverifier und isolierter Sidecar aus dem exakten neuen ZIP
bestanden. Neue Dokumentklassifikation sowie unbestätigte read-only Raw-
Vorschau und verweigerter tatsächlicher Export vor Kopierzustimmung geprüft.
OCR-aus acht Ergebnisse/vier erwartete Auslassungen/null technische Fehler;
OCR-an zwölf Ergebnisse/null Fehler. Manuelle Korrektur, exakt bestätigte Kopie,
Originalnamen und Neustart bestehen. Kein nativer UI-/Mac-Nachweis daraus.

RC160-r3: `dist/engineering-markdown-rc160-windows-20261014-r3/`
`DataSecure-Standalone-3.2.0-rc160-windows-x64.zip`, 1128 Einträge,
111970176 Bytes, SHA-256
`7ab70ac9f12baa26a5c4114f693601f871fa90d721e9b3a614c401997afe6e4d`.
Bereit für lokalen Windows-Anwendertest. Vollständiger Headless-Gesamteingang
mit 232 Dateien erfolgreich beendet, Exit 0; abschließende Workspace-,
Dokumentfrontend-, Projektions- und Browsergegenproben zusätzlich wiederholt.
Kein eingefrorener Quellstand während des gesamten Eingangs behauptet.
Der erste RC160-r3-Anwenderbericht mit Screenshot bestätigt die verständliche
grüne OCR-aus-Abschlussanzeige für 133/116/17 und 35 getrennte Inhaltshinweise.
Das ist eine begrenzte Windows-Bedienprobe, keine vollständige Inhalts-/UI-Abnahme.
OCR-an-Anwenderprüfung folgt; keine Onlineveröffentlichung und kein Main-Push.

Der Anwenderbericht vom 14.10.2026 und die anschließende lokale Metadaten-/
Dateiprüfung bestätigen für den RC160-r1-Lauf 133 ausgewählte Quellen,
116 nichtleere Markdown-Ergebnisse mit passenden Publikationsprüfsummen und
17 wegen ausgeschalteter OCR nicht umgewandelte Quellen: 13 Rasterbilder,
vier PDFs ohne nutzbaren nativen Text. Das ist ein begrenzter Windows-Anwendertest,
keine allgemeine Inhalts-, Plattform- oder N3/N4-Abnahme. 35 erstellte Dokumente
tragen eigenständige Coverage-/Auslassungshinweise, nicht 35 zusätzliche Fehler.

Die Anschlusskorrektur klassifiziert erwartete Auslassungen ausschließlich
aus unabhängig gebundenen Standalone-`batch/7`-Raw-`content-v1`-Journals mit
beiden OCR-Flags aus. Historische Stoppszähler bleiben unverändert. Laufkarte,
Leitfaden und Verlauf erklären „Lauf abgeschlossen mit Hinweisen“ und priorisieren
den vorhandenen Ergebnisordner. Nachkorrektur bleibt optional; technische Fehler,
Inhaltshinweise und noch unbestätigte Kopien bleiben getrennt sichtbar.
Die optionale Belegansicht heißt „Nachkorrekturen und Kopien“. Anonymisierung
behält die Pflichtfreigabe-/KI-Exportsemantik. Der Gesamtfortschritt zählt terminale
Stopps nicht doppelt. Bei fehlenden historischen Details keine nachträgliche
OCR-Entwarnung. Kein automatisches OCR, kein neuer Start durch Hinweise.

68 Workspace-Regressionen, 23 Projektionsgruppen und die History-Gegenproben
bestehen. Echte HTML/CSS/JS-Headless-Prüfung mit synthetischem IPC prüft die
133/116/17-Anzeige, gemischte Fehler, getrennte Inhaltslisten, Fokus, Axe und
390–1280px-Reflow. Neue Oberfläche noch nicht durch den Anwender bedient;
kein Mac-Nachweis daraus ableiten. Nachweise unter
`dist/workflow-rc160-completion-workspace-final.log` und
`dist/workflow-rc160-completion-design-final.log`.

Lokales r2-Testpaket: `dist/engineering-markdown-rc160-windows-20261014-r2/`
`DataSecure-Standalone-3.2.0-rc160-windows-x64.zip`, 1128 Einträge,
111967999 Bytes, SHA-256
`504659495c3cde0d0dfb1ed7840abdd6a66c491f409bf57b6127210977b74696`.
Windows-Releasebuild, vollständiger Archivverifier und Sidecar aus genau
diesem ZIP bestehen. Raw-OCR-aus bestätigt acht Ergebnisse/vier erwartete
Auslassungen/null technische Fehler; OCR-an zwölf Ergebnisse/null Fehler.
Kontaktkorrektur, Vertagen/Neustart, manuelle Dokumentkorrektur, ausdrücklich
freigegebene zusätzliche Kopie, Originalnamen und exakte Exportbytes bestehen.
Die reine Dateierstellung benötigt weiterhin keine Pflichtfreigabe.
Logs `completion-package-build/stage/verify/smoke.log` unter
`dist/workflow-rc160-`. r1 bleibt unverändert; keine Onlineveröffentlichung.
Vollständiger Headless-Eingang mit 232 Dateien, Exit 0, abgeschlossen
(`dist/workflow-rc160-completion-product.log`). Die abschließenden Workspace-,
Browser- und Dokumentationsgegenproben wurden zusätzlich wiederholt. Für diesen
Gesamtlauf wird kein während der Änderungen eingefrorener Quellstand behauptet.
R2 ist für den lokalen Windows-Anwendertest bereit; Einzelbelege und Grenzen
stehen in `PRUEFUNG.json` neben dem ZIP.

## Markdown Appanschluss und lokaler Windows Testkandidat

Der dauerhafte Zielauftrag ist auf Anwenderwunsch beendet, die Fortsetzungsautomation
pausiert. Aktuell beauftragt ist ausschließlich der vollständige Markdown-Weg
mit lokalem Windows-Testpaket. Keine Veröffentlichung, kein Main-Push und keine
kostenpflichtigen Workflows gehören zu diesem Auftrag.

Neue reine Konvertierung verwendet `content-v1`: Originalnamen mit `.md`,
Text und Tabellen ohne aktive Bilder, Bildverweise oder technische OCR-Absätze.
Die gemeinsame Checkbox „Text aus Scans, Bildern und Grafiken per OCR lesen“
ist standardmäßig aus; sie setzt beide gespeicherten OCR-Flags gemeinsam.
Die Kontaktprüfung bleibt eine getrennte zusätzliche Wahl. Rust, private IPC,
Dienst, eigener Intake-Nachrichtentyp, Journal, Konverter, Korrektur und Export
sind angeschlossen. Alte Läufe behalten ihre Semantik. Neue Inhaltsoptionen
im Anonymisierungsstart bleiben gesperrt; die bisherige Anonymisierung bleibt
davon getrennt.

Der tatsächliche Sidecar-/Worker-Test mit zwölf synthetischen Quellen ergibt
acht Ergebnisse und vier benannte Bild-/Scanstopps ohne OCR sowie zwölf
Ergebnisse ohne Dateifehler mit OCR. Geprüft sind Originalnamen einschließlich
Kollisionen, keine Pseudonyme/Zuordnungen, manuelle Korrektur, ausdrückliche
Freigabe, exakte Exportbytes und Wiederöffnen nach frischem Prozessstart
(`dist/workflow-rc160-markdown-format-sidecar-corrected.log`). Rust und Clippy
bestehen (`markdown-app-rust.log`, `markdown-app-clippy.log` unter `dist/workflow-rc160-`).
Headless-Browserprüfung mit echtem HTML/CSS/JS prüft Checkboxzustände, Reflow,
Fokus, Schriften, Dokumentkorrektur und Exportnamen; der IPC-Adapter darin ist
synthetisch und keine native Bedienabnahme.

Eingebettete Office-Rasterbilder verwenden nur tatsächlich referenzierte
Medien und lokale OCR. Unterstützt sind PNG/JPEG/BMP; andere Bildtypen stoppen
bei gewählter OCR mit benannter Capabilityursache. Markdown liest keine
externen oder relativen Bildziele automatisch. OCR-Lesefehler bleiben möglich;
das geprüfte Markdown kann anschließend vollständig nachkorrigiert werden.
Frischer vollständiger Headless-Eingang: 232 Dateien, Exit 0
(`dist/workflow-rc160-markdown-app-product-frozen-final.log`), Quellen und Tests
während des Laufs unverändert. 65 Konvertergruppen ohne Skip und 26 zusätzliche
Office-/MD-Gruppen (sieben Source-/Policy-, 19 tatsächliche Windows-native Gruppen)
bestehen. Optionaler neuer Raw-Kontaktreview mit echten Originalpixeln,
unterschiedlichen Korrekturen, Vertagen und Neustart besteht.

Lokales Windows-Engineeringpaket gebaut und exakt geprüft:
`dist/engineering-markdown-rc160-windows-20261014-r1/DataSecure-Standalone-3.2.0-rc160-windows-x64.zip`,
1127 Einträge, 111963984 Bytes, SHA-256
`57cb06245d390dc96466faf07a0e9a29df3f620516fe22c3bca5d58d6de42a22`.
Vollständiger Archivverifier und echter Sidecar aus diesem ZIP bestehen,
einschließlich Legacy-Anonymisierung, neuem Raw-Weg, Kontakt-/Dokumentkorrektur,
Originalnamen, exakten Exportbytes und Neustart. Nachweise unter
`dist/workflow-rc160-markdown-app-package-{build,verify,smoke}.log`; Einzelstatus,
Quellinventar und Grenzen in `PRUEFUNG.json` neben dem ZIP. Nach dem Build nur
zwei Testfixtures korrigiert, keine ausgelieferten Produktbytes. Der abschließende
frische Gesamtlauf enthält diese Korrekturen. Anleitung und Backlog abgeglichen.
Native Windows-Bedienung und beide Mac-Architekturen bleiben für diesen Stand
`NOT_RUN`; kein Main-Push oder Online-Release.

Die folgenden Abschnitte dokumentieren chronologische frühere Teilstände;
ihre damaligen Startsperren ersetzen nicht den oben beschriebenen aktuellen Raw-Anschluss.

## Lokale Weiterentwicklung, 13.10.2026 (DS-110 / BL-010.53)

Neuer dauerhaft beauftragter [Workflow-/Inhaltsauftrag](../../tasks/AUFTRAG-CODEX-RC160-WORKFLOW-INHALT.md)
mit sechs verknüpften Aufgaben und Abnahmekriterien angelegt. Inhaltstreue
Text-/Tabellenkopie und zusätzliche Bild-OCR nur nach ausdrücklicher Wahl sind
neue Zielpräzisierungen, noch keine durchgängig angeschlossenen Nutzeroptionen.
Desktopfreigabe später am 13.10.2026 wieder erteilt; die folgenden bisherigen
Nichtbediennachweise bleiben unverändert. Keine API-Keys oder kostenpflichtige API.

**Inhaltsbausteine, 14.10.2026, unveröffentlicht:** Echte MD-Bild-/HTML-/SVG-
Syntax wird im expliziten Konverterprofil `content-v1` mit gepinnten Syntaxlesern
in Text überführt; Alt-/Tooltip-/SVG-/Captiontexte und Codecontainer bleiben
erhalten. TXT und CSV bleiben literal, einschließlich GFM-Tilden und bedeutungstragendem
Leerraum. Office-Prosa, Zellen und Chart-/Layout-/Mastertexte erhalten ihre
sichtbaren Quellzeichen, ohne aktive Bildknoten zu erzeugen. Konverter-Legacy
und `notes-v1` behalten in den Gegenproben die bisherigen Bytes. Regressions-
und unabhängige Rendererprüfungen bestehen; 54 tatsächlich ausgeführte isolierte
Windows-Konvertergruppen, null übersprungen, stehen in
`dist/workflow-rc160-content-converter-literals.log`.

CSV-Privacy behält echte Header. Einspaltige sensible Tabellen werden nun
korrekt anonymisiert; der Struktur-Resttest erhält nach Maskierung die
Zellbelegung statt leere Werte als falsche Abschluss-Pipes zu lesen. 13 CSV-
und 159 PII-Fälle bestehen; unabhängige Gegenproben bestätigen elf gültige
maskierte Formen und sechs weiterhin gestoppte Strukturfehler. Der frische
vollständige Headless-Eingang nach den letzten Literal-/Einspalten-/
Strukturkorrekturen besteht mit 221 Dateien
(`dist/workflow-rc160-product-headless-literals.log`, Exit 0). Keine Produktquelle
wurde während dieses Laufs geändert. Sechs native Windows-Formfälle und native
Tauri-/Paketbedienung bleiben durch diesen Eingang ausdrücklich `NOT_RUN`.
109 aktuelle Windows-Rusttests und warning-free Clippy bestehen separat;
die drei ignorierten Rust-Hilfseingänge sind ausschließlich für Kindprozess-
Harnesses vorgesehen. Docs sowie strenge Plugin-/Marketplace-Struktur sind grün.

Der geschlossene Optionsvertrag ist im Persistenzbaustein implementiert:
Journal `/7`, unabhängiges Runmanifest `/3`, Dokumentbasis `/2`, Intake-Intent
`/3` und OCR-Korrektur `/3`. Zehn reale Dateisystemgruppen prüfen beide Zwecke,
acht Optionskombinationen, Neustart, gültige Optionsänderungen bei gleichen
Textbytes, Schema-/Channel-Downgrade, fehlenden Anker, all-rejected und vollständige
HMAC-Bindung. Historische Läufe behalten ihre bisherigen Regeln. Die reine
Vertragslogik bleibt ohne native Imports; SHA-256 gehört zum Persistenzadapter.
Gemeinsame validierte Zweckhelfer versorgen Executor, Recovery, Snapshot,
Review, Delivery, Ergebnisprojektion und Retention. Unvollständige alte
Unitfixtures wurden um Laufidentitäten ergänzt, nicht Produktprüfungen gelockert.

Der vollständige Headless-Eingang nach der direkten Zweckkorrektur besteht
mit 222 Dateien (`dist/workflow-rc160-content-persistence-product-headless-final.log`,
Exit 0). Produkt- und Testquellen blieben während dieses Laufs unverändert.
Das unabhängige Review reproduzierte zuvor einen direkten Privacy-Beleg für
einen all-stopped-Rawlauf. Der normale Hauptpfad war bereits gesperrt; ein
Datenabfluss wurde nicht nachgewiesen. Belegerzeuger, Privacy-Capture und
Review-Veröffentlichung erzwingen nun selbst denselben validierten
Anonymisierungszweck. Belegmatrix mit Erfolg, pending, all-stopped und Mischfällen
sowie Raw `/5`-/`/7`-Gegenproben an den drei direkten Einstiegen bestehen.
Gezielte Nachprüfung von Beleg, beiden Revieweinstiegen, Orchestrierung,
Terminalnachweis, reinem Core und drei Renderern steht in
`dist/workflow-rc160-content-purpose-enforcement.log` (Exit 0).
Die nachfolgende Vorstartabsicherung ist ebenfalls implementiert: Der echte
Tauri-Requestbody unterscheidet fehlendes Feld, `null`, Alias und unbekannte
Felder. Geschlossene Rust-Varianten validieren den inneren Vertrag; noch nicht
angeschlossene Optionen stoppen mit `CONTENT_OPTIONS_NOT_READY`, bevor die
Aufnahme verbraucht wird. Private IPC, Dienst, Intake, alle drei Executor-
Einstiege und beide Worker stoppen vor ihrer jeweiligen Aufnahme-/ACK-Grenze.
Vier unabhängig reproduzierte interne Altweg-Umgehungen sind korrigiert;
kein Umgehen des geschützten Desktopstarts oder Datenabfluss wurde nachgewiesen.
Neun Bereitschaftsgruppen, zwölf echte Worker-Ablehnungsfälle und 71 Startup-
Fälle sowie ein 14-Dateien-Nachtest bestehen
(`dist/workflow-rc160-content-start-boundary.log`). 36 zusätzliche unabhängige
Gegenproben bestätigen keine Nebenwirkungen oder Getter-Auswertungen.
115 Windows-Rusttests und warning-free Clippy bestehen separat
(`dist/workflow-rc160-content-start-rust.log`, `dist/workflow-rc160-content-start-clippy.log`).
Die drei ignorierten Rust-Hilfseingänge sind keine ausgelassenen Abnahmefälle.
Der vollständige 223-Dateien-Headlesseingang dieses Vorstartschnitts besteht
(`dist/workflow-rc160-content-start-product-headless.log`, Exit 0). Quellen und
Tests blieben während des Laufs unverändert; native GUI bleibt separat `NOT_RUN`.

**Direkter Konverteranschluss, 14.10.2026:** Neuer vollständiger Optionsaufruf
mit strikt gelesenem CLI-Argument, Response/Extraction `/2` und exakt geprüftem
Options-Echo; alte Workerantworten werden abgewiesen. Eigenständige Bilder ohne
Bild-OCR stoppen vor Decoder/Runtime. Beide PDF-Optionen aus lesen keine
Rasterpixel und geben keinen textlosen Scheinerfolg aus; beide an lesen passiv
und begrenzt auch Vektor-Grafiktext. Einzelwahl mit unklaren PDF-Rollen stoppt
vor OCR mit `PDF_OCR_SCOPE_REQUIRED`. Ein laufweiter Bereichsreview ist geplant,
noch nicht angeschlossen; auch Office-Bild-OCR bleibt ein benannter Capabilityrest.
Im neuen Inhaltsprofil liegen PDF-Container-Metadaten getrennt im geschlossenen
privaten Vertrag, nicht im Markdown. Die damalige Legacy-Artefaktgrenze
verweigerte `/2`, statt eine Optionsbindung zu strippen; der neue Raw-Anschluss
ist im nachfolgenden Abschnitt beschrieben.
Elf Vertrags-/Parentfehlertests, 36 PDF-/Textfälle, 13 reine Coregruppen und
17 Artefaktfälle bestehen. Unabhängige Gegenreviews führten zu Regressionen für
Signalgetter/-fälschung, Multiwort-Runboxen, unklare Marked-Content-Layer und
Vektorpaints. 14 Signalgegenproben bestätigen null Getter-/Proxy-Ausführung;
strengere Marked-Content-Geometrie ist ausdrücklich auf neue Verträge begrenzt.
Der tatsächliche 62-Gruppen-Konverterlauf nach dieser Kompatibilitätskorrektur
besteht ohne Skip (`dist/workflow-rc160-content-converter-options-compat.log`,
Exit 0), einschließlich echter `CLOUD`-Vektorzeichen, Kontaktcrops und
60 früher Abbrüche. Die 224-Dateien-Gesamtregression stoppte anschließend an
einem zufallsabhängigen Testorakel: `end` in einem Base64url-HMAC wurde als
Rohtext missverstanden. Der Test prüft nun den geschlossenen Payload und
kanonische 32-Byte-Digests; getrennte HMAC-/Tamperingprüfungen bleiben erhalten.
Zehn Reviewchoices-Gruppen bestehen; der fehlgeschlagene Gesamtlauf wird nicht
nachträglich als PASS gewertet.
Der neue gemeinsame Standalone-Vortesteingang prüft Persistenz, Bereitschaft,
Konvertervertrag, reinen Core und Coverage in 47 Gruppen und ist auch im
Mac-Paketworkflow erreichbar. Windows-Rust erneut 115 grün, Clippy warning-free,
Docs und installierte strenge Plugin-/Marketplace-Validierung bestehen.
Logs: `dist/workflow-rc160-converter-content-boundaries-final.log`,
`dist/workflow-rc160-converter-content-rust.log`,
`dist/workflow-rc160-converter-content-clippy.log`,
`dist/workflow-rc160-converter-content-docs.log`.
Das Mac-Workflow-Vertragsgate ist kein ausgeführter nativer Mac-Test.

**Gespeicherter Raw-Verbraucheranschluss, 14.10.2026:** Laufoptionen werden nach
Caller-Abhängigkeiten in beide Capture- und Publikationsrouten eingesetzt.
`convert-next` verlangt das genaue Extraction-`/2`-Echo und den Quelltyp vor
Kontakt-/Dokumentcapture. Kontaktkorrektur erhält `/2` und private Metadaten;
im Inhaltsprofil wird kein eigener OCR-Korrekturhinweis eingefügt. Artefakt `/2`
bindet Optionen, aber enthält keine private Containerinformation. Persistente
Basis `/2` validiert das Konverter-Echo und geschlossene Metadaten beim Schreiben
und frischen Lesen. Delivery, Recovery und Ergebnisprojektion prüfen den
gespeicherten Vertrag auch bei identischen Markdownbytes.

Geprüfte Exportoperation `/7` und gewöhnlicher Raw-Export `/5` binden dieselben
Optionen; Originalbasisnamen und exakt freigegebene Bytes bleiben erhalten.
Generischer Replay entdeckt den unabhängigen Runanker auch nach Entfernung der
Bindungsfelder und einem Legacy-Schema-Downgrade. Ein eigener unveränderlicher
Exportowner bewahrt die neue Laufzuordnung auch bei fehlendem Dokumentlaufordner.
Der noch offene gewöhnliche neue anonyme Export stoppt ausdrücklich vor
Planänderung; ein Legacy-Paket bestätigt keine neue Optionswirkung. Wartungsinspektion ist getrennt
von optionsgebundenen Verarbeitungslesern. Drei unabhängig reproduzierte
In-Memory-/Replayfehler wurden zuerst regressionsgebunden bestätigt und dann
korrigiert: Schema-Getter, Options-Getter vor Rekonstruktion und Export-Downgrade.
Kein daraus abgeleiteter Betriebssystem-/GUI- oder Metadatenabflussnachweis.
Zwölf neue reale Consumergruppen, 17 Legacy-Markdown-Batch-/Exportgruppen,
sieben Retentionsgruppen, 30 Revieworchestrator- und 20 Itemgruppen bestehen.
63 tatsächliche Windows-Konvertergruppen ohne Skip bestehen mit einer neuen
Zehn-Quelltyp-Gruppe über isolierte Konvertierung, private Basis, frisches Lesen,
synthetische Freigabe und Originalnamenexport
(`dist/workflow-rc160-content-consumer-native-final.log`). CSV-Literaltext wird
mit unabhängigem Markdown-Renderer verglichen, nicht mit einer falschen
Rohsubstringannahme. Die nachfolgende finale Ownerhärtung ist separat durch
gezielte Dateisystem-/Replaytests belegt; der neue komplette Headlesseingang
bleibt ein eigener Nachweis. Standalone-Startoptionen bleiben bis zum vollständigen
Anonymisierungs-, Bereichsreview- und Transportanschluss gesperrt. Windows-Rust
erneut 115 grün, Clippy warning-free; Build bleibt am sauberen Quellcommit-Gate,
das RC160-Cowork-ZIP fehlt. Keine neue Paketfreigabe.

Vollständiger Starttransport über Rust/private IPC bis zum tatsächlichen
OCR-Worker, neue Scan-/Bild-Bereichsentscheidungen, tatsächlicher neuer Privacy-Verbraucher und neue native
Bedien-/Mac-Nachweise bleiben offen. Die Optionen sind nicht im Nutzerstart
aktiviert. Standalone bleibt lokal und eigenständig, ohne Modellanbindung,
API-Key oder automatische Uploads; Menschen wählen eine externe Nutzung selbst.
Der lokale Neubau bleibt am sauberen Quellcommit-Gate gesperrt;
`BUNDLED_PLUGIN_SOURCE_COMMIT_INVALID`, aktuelles RC160-Cowork-ZIP fehlt.
Neue Quell-/Test-/Dependencydateien sind selektiv staged, nichts committed,
gepusht oder veröffentlicht. Der frühere r4-Kandidat ist kein Paket dieses Schnitts.

**Weiterer Privacy-Inhaltseingang, 14.10.2026:** `markdown-first-privacy`
verlangt bei neuen vollständigen Optionen den genauen Konvertervertrag `/2`
und erzeugt einen neutralen Source-Extraction-Nachweis `/2`. TXT/MD/CSV kommen
nur im neuen Standalone-Pfad hinzu; Cowork und historische Allowlisten bleiben
unverändert. CSV behält tatsächliche, auch leere/mehrfache/paddinghaltige Header
und Leerrecords; DOCX behält im neuen Pfad sichtbare Kopf-/Fußzeilen. Acht neue
Adaptergruppen, sechs reine Sourcegruppen und 13 Raw-Consumergruppen bestehen.
Office-Header-Whitespace kann keinen generischen Spaltenkopf als Privacy-
Eingang stehenlassen: ein unabhängiger echter ZIP-/XML-Gegenfall mit übersehenem
Einzelwert wurde rot bestätigt und durch reine Labelprojektion korrigiert.
Quellheader bleiben unverändert. Produktadapter blockieren Getter/Proxies;
reine Coredecoder geben fremde Reflexionsfehler nur als festen Code aus.
Die kontakt-only Coverage-Regression ist korrigiert; sämtliche übrigen
Coveragegründe bleiben erhalten. Direkter Anonymisierungsaufruf stoppt neue
Verträge vor Nebenwirkungen, auch bei Proxy-Prototypen. Acht unabhängige
Zero-Trap-/Zero-Effect-Proben und vier kompatible Legacy-Objektformen bestätigen
die Härtung. Der vorherige vollständige 225-Dateien-Headlesslauf ist grün
(`dist/workflow-rc160-content-consumer-product-headless.log`, Exit 0);
er belegt nicht automatisch diesen nachfolgenden Schnitt. Neue Privacy-
Publikation/Recovery/Mapping/Export, Bereichsreview und Starttransport bleiben
offen; `NOT_READY` wird nicht mit einem Adaptertest aufgehoben.
Frisch: 71 gemeinsame Inhaltsgruppen, Docs und Diffprüfung bestanden;
64 tatsächliche Windows-Konvertergruppen ohne Skip bestanden mit echtem
Office-Header-Gegenfall durch isolierten Worker und Privacy-Engine
(`dist/workflow-rc160-privacy-input-native-final.log`). 50 unabhängige
Fremdausnahmeproben plus drei eigene Längengrenzen bestätigen feste reine
Vertragsfehler; die native Importgrenze bleibt geschlossen. Windows-Rust
115 grün, drei Helper-Einstiege ignoriert, Clippy warning-free. Kein neuer
Tauri-/Mac-Bediennachweis. Der vollständige 226-Dateien-Eingang ist jetzt grün
(`dist/workflow-rc160-privacy-input-product-headless.log`, Exit 0), ohne native GUI.

**Personenfeld-Schnitt, 14.10.2026:** Neue Inhaltsverträge wählen den reinen
Matcher `content-person-fields/1`; Legacy verwendet seine unveränderte Grammatik.
„First Name“ und „Vollständiger Name“ sowie die bestehenden Personen-/Rollenlabels
werden zwischen Office-Promotion, Redaktion, Restprüfung und privater späterer
Dokumentfreigabe konsistent getragen. Snapshotoptionen bestimmen die Semantik,
nicht ein vom Aufrufer gewählter Marker; der Tabellen-Cache bindet Text und Policy.
13 Adapter- und 14 reine Coregruppen bestehen. Unabhängige NFD-/Zero-Width- und
inkonsistente-Header-Gegenfälle wurden rot bestätigt und korrigiert: Headerausgabe
bleibt unverändert, unklare Tabellen stoppen vor Aliasbildung. Sachliche
Negativköpfe und Legacy-/Neu-/Legacy-Wechsel sind getrennt geprüft. Ein neuer
Locator verweigert nicht positionsgetreue Normalisierung, statt leere oder
verschobene Fundstellen auszugeben; eine entsprechende Positionsmap bleibt offen.
Der grüne 226-Dateien-Lauf oben gilt vor diesen nachfolgenden Änderungen.
Neue Gesamt-, Native- und Dokumentnachweise bleiben separat; `/4`-Publikation,
Replay/Mapping/Export, Bereichsreview und Starttransport sind noch nicht fertig.
Frisch für den Personenfeld-Schnitt: 77 gemeinsame Inhaltsgruppen, 64 tatsächliche
Windows-Konvertergruppen ohne Skip und 41 private Dokumentprüf-/Exportgruppen
grün (`dist/workflow-rc160-person-fields-boundaries-latest.log`,
`person-fields-native-final.log`, `person-fields-documents-final.log`). Vier
unabhängige ZIP/XML-, 60 Struktur-/Registry- und acht Locatorproben bestätigen
die Nachkorrekturen; sechs private FS- und 20 Reservierungsfälle bestätigen
die gespeicherte Weitergabe. Synthetische `/3`-Paketstubs isolieren dort nur
die private Policyprüfung, nicht den offenen `/4`-Gesamtworkflow. Rust 115 grün,
drei Helper-Einstiege ignoriert, Clippy warning-free; Docs und strenge lokale
Plugin-/Marketplacevalidierung grün. Die vollständige Personenfeld-Regression
ist inzwischen bestanden: 226 Headlessdateien, Exit 0
(`dist/workflow-rc160-person-fields-product-headless.log`), keine GUI-Abnahme.

**Privater Anonymisierungs-Publikationskern, 14.10.2026:** Ein eigener fester
Pool `standalone-anonymized-artifacts/Output` speichert geschlossene `/4`-Belege.
Prozesslokale Residualnachweise binden Textbytes, Profil, Quelltyp, Coverage und
vollständige Optionen; selbst erzeugte Objekte ersetzen sie nicht. Der private
Reader verlangt zusätzlich den unabhängig gespeicherten Manifesthash. Staging
prüft nach dem Vorcallback und nach Rename; verlorene Bestätigungen retractieren
keinen Commit. Öffentlicher Reader und Legacy-Pool erhalten keine `/4`-Freigabe;
reservierte Bindungsfelder stoppen auch nach `/4→/3`-Herabstufung.
Neue Dokumentbasis `/2` speichert diesen Kontext gegen Runanker `/3`; eigener
Publikationsbeleg `/2` überspringt beim Wiederöffnen keine Paketprüfung.
Der tatsächliche Schnitt Publikation → private Basis → menschliche Freigabe →
exakter Dokumentexport `/7` ist geprüft. 16 neue Publikationsgruppen, 27 öffentliche
Readergruppen, 41 Dokumentgruppen, 13 Raw-Consumer-, 10 Persistenz-, 14 Core- und
10 Bereitschaftsgruppen bestehen (`dist/workflow-rc160-private-publication-*`).
Echte Node-Prozessabbrüche vor/nach Rename und frische Readerprozesse enthalten
keine native GUI-Abnahme. Zwei unabhängige Typ-/Proxy-Gegenfälle wurden rot
reproduziert und korrigiert. Die Formatbelege dieser neuen Tests sind synthetische
Extraktionsreceipts, keine erneute native Formatkonvertierung.
Die unabhängige Nachprüfung bestätigt 22 Negativfälle ohne Getter-, Coercion-
oder Proxyzugriff sowie erneute Paketprüfung trotz gespeichertem Publikations-
receipt. Windows-Rust 115 bestanden, drei Helper ignoriert, Clippy warning-free;
Docs und strenge installierte Pluginprüfung grün für diesen Schnitt.
Der neue Leser ist inzwischen an Batch-Reconciliation, initiale und spätere
Publikationscallbacks, lokale Delivery, Ergebnisprojektion und Terminalnachweis
angeschlossen. Runmitgliedschaft bindet Namen und Quellhash; fehlende Ziele
benötigen eine unveränderte Elternkette und dürfen keinen vorhandenen
Publikationsbeleg widersprechen. Öffentliches `/3` gleicher ID und alte
Stat-Identity-Caches ersetzen keine private `/4`-Prüfung. Rename-Lost-ACK vor
dem Reviewcallback bleibt `processing` und wird vor dem Mapping anhand der
privaten Bytes rekonstruiert. Alte Abschlussbelege dürfen keinen neuen `/7`-
Lauf bestätigen; lokale Delivery erzeugt keine Public-Capability oder Plugin-ACK.
Der Publisher prüft Kapazität am tatsächlichen privaten Stage vor Nutzdateien.
30 Publikations-/Recoverygruppen bestehen
(`dist/workflow-rc160-private-recovery-artifact-final.log`). Drei weitere rote
Consumergegenfälle sind in `private-recovery-consumers-red.log` dokumentiert
und korrigiert. Auch der Raw-Reader bindet die Elternkette vor einer
Fehlendentscheidung und berücksichtigt auch dort bekannte Publikation und
private Commitmarker. Raw-Fehler und Raw-Preflight-Abschluss erzeugen keine
Anonymisierungs-Mappingzeile; der echte Legacy-Raw-Lifecycle bestätigt dies
ohne ursprüngliche Quelldateien zu verändern. Zwei weitere rohe Gegenfälle
sind zuerst rot in `private-recovery-raw-stops-red.log` belegt.
115 frische Windows-Rusttests und warning-free Clippy bestehen
(`private-recovery-rust.log`, `private-recovery-clippy.log`); drei ignorierte
Helper sind keine ausgelassenen Abnahmefälle. Diese Tests verwenden synthetische Quelleingänge und
echte private Publikation; sie ersetzen keinen durchgängigen Konverter-/GUI-Lauf.
Die vorangegangene Gesamtregression stoppte an einer veralteten exakten
Paket-Dateiliste (`private-publication-product-headless.log`); das aktualisierte
strikte Modulabschlussgate besteht. Die nachfolgende vollständige Regression
bestand mit 227 Headlessdateien, Exit 0
(`dist/workflow-rc160-private-recovery-product-headless.log`), ohne native GUI.
143 zusätzliche Consumer-/Legacygruppen bestehen
(`dist/workflow-rc160-private-recovery-consumers-final.log`), darunter der echte
Legacy-Raw-Lifecycle; die 41 Dokumentgruppen und der reine Core bestehen separat.
Unabhängige Nachreviews bestätigen null Coercions/Proxyzugriffe/Public-Capabilities
in neun Delivery-Gegenproben, sechs Markergegenfälle und die Raw-Zwecktrennung.
Docs, strenge installierte CLI-Struktur und Diffprüfung sind grün. Frischer
Build stoppt weiterhin vor Paketerzeugung am sauberen Quellcommit-Gate
`BUNDLED_PLUGIN_SOURCE_COMMIT_INVALID`; das aktuelle RC160-Cowork-ZIP fehlt
(`private-recovery-build.log`, `private-recovery-plugin-zip.log`).
Tatsächlicher Anonymisierungs-Orchestrator, Mapping-Outbox/Replay, gewöhnlicher Ergebnisexport,
Bereichsreview, Office-/MD-Bild-OCR und Starttransport bleiben offen; neue Optionen
bleiben am App-Start `NOT_READY`. Der vorstehende 226-Dateien-Lauf belegt den Stand
vor diesen Publikations-/Recoveryänderungen; der 227-Dateien-Lauf belegt den
anschließenden Reader-/Recoverystand, noch nicht den folgenden Operationsanschluss.

Der neue gespeicherte Lauf `/7` wird im Plaintext-Migrationsadapter jetzt als
aktueller, zweckgebundener Zustand unverändert akzeptiert. Die zuvor falsche
Altverschlüsselungsmeldung ist über den echten Batch-Einstieg zuerst rot
belegt und korrigiert (`dist/workflow-rc160-content-operation-red.log`). Fünf
geschlossene Inhaltsvertragscodes bleiben als konkrete terminale Gründe
erhalten; unbekannte Codes werden weiterhin normalisiert.
Ein produktiver Operationsadapter liest Journal, unabhängigen Runanker und
versiegelte Bytes selbst. Einmalige prozesslokale Tickets binden Item, Zweck,
Profil, Optionen, eigene Sperrepoche und unabhängigen Quellbuffer. Initiale
Verarbeitung, Reviewcapture und Reviewpublikation verwenden getrennte interne
Anschlüsse; fremde Tickets werden vor Hookzugriff verworfen. Neun Gruppen
bestehen, einschließlich tatsächlicher gespeicherter Batch-/Review-Einstiege
(`dist/workflow-rc160-content-operation-authority.log`). Neue Veröffentlichung
verweigert weiterhin `CONTENT_OPTIONS_NOT_READY`, bis `/4`-Verarbeitung und der
vorbereitete Wiederveröffentlichungsstand vollständig angeschlossen sind.
Eigene Sperrepochen stammen vom exklusiv erzeugten FD. Austausch, Hardlink,
Release/Neuerwerb und ein verspätetes altes `finally` dürfen keine fremde oder
neuere Sperre freigeben. 14 Gruppen bestehen (`content-lock.log`); zwei
unabhängige Gegenfälle wurden rot belegt (`content-lock-review-red.log`) und
korrigiert. Dieser Operationsschnitt bestand mit 228 Headlessdateien, Exit 0
(`dist/workflow-rc160-content-operation-product-headless.log`), ohne native GUI.

Der nachfolgende gemeinsame Textkern `privacy-text-operation.js` versorgt
Legacy und den neuen gespeicherten Captureadapter mit derselben Engine,
Personen-/Firmenentscheidung, Transformspur und finalen Restprüfung. Capture
endet ausdrücklich mit OCR-Kontakteingang oder Privacyentwurf; es erreicht
keine Auflösung, Basis, Stage, Publikation oder Audit. Die eigene Quellkopie
wird auch bei Fehler/Abbruch genullt. Kontaktkorrektur bindet dieselben Optionen;
nur die Kontaktwarnung entfällt, andere Coveragegründe bleiben erhalten.
Drei direkte Kerngruppen und 173 gezielte Privacy-/Review-/Legacygruppen
bestehen. Der echte Windows-Konverter hat alle zehn Quelltypen in beiden
Ausgabeprofilen bis zum Capture geführt: 20 Kombinationen, Originale unverändert,
keine Basis oder Publikation (`shared-privacy-native.log`). Vollständiger neuer
Gesamteingang bleibt ein gesonderter Nachweis. Nutzeroptionen und neue
Paketfreigaben bleiben aus.

Der unabhängige Textkernreview bestätigt 90 Differentialfälle mit identischen
Legacy-Texten, Mehrdeutigkeiten, Transform-Replays und Keep-Koordinaten.
Zwei nachfolgende Signalgegenfälle wurden rot reproduziert: eigener
`aborted`-Getter vor Capture sowie aus Node-Deskriptoren kopierte Signalinstanz.
Neue Reviewdienste werden vor Spread/Kontaktphase geprüft. Nur die intern
erzeugten ursprünglichen Signalidentitäten gehören zur prozesslokalen
Herkunftsbindung; keine Register-/Adoptfunktion für Aufruferobjekte.
Gemeinsame intrinsische Abfragen verhindern eine eigene `aborted:false`-
Property als Abbruchumgehung. Legacy behält bisherige Truthiness. 15 echte
Saved-run-/Operationsgruppen bestehen (`capture-signal-final.log`), einschließlich
Null/Proxy/Fake, Getterfreiheit, Optionsaliasignorierung und freigegebener Sperre.
Sechs unabhängige Nachproben bestätigen den korrigierten Signal-Schnitt.
Kein externer Betriebssystemblock oder Datenaustritt ist damit nachgewiesen.

Der vollständige gemeinsame Textkern-/Signalstand bestand anschließend mit
229 Headlessdateien, Exit 0 (`shared-privacy-product-headless.log`). Die native
Windows-Konvertersuite bestand mit 65 Gruppen ohne Skip
(`shared-privacy-native-owned-final.log`), einschließlich der 20 neuen
Capturekombinationen; sechs native Formularfälle bleiben `NOT_RUN`.

Der nächste private Wiederveröffentlichungsbaustein ist implementiert:
`prepared-registry-commit.js` bindet einen rohwertfreien Registry-Snapshot per
HMAC an tatsächlichen Seed, Run, Dokument, Quelle, Policy und Manifesthash.
Er entsteht erst nach dauerhafter Journalschreibung und echtem Readback unter
derselben Sperrepoche. Neue unabhängige Identitäten sind kompatibel; alte
Alias-/Label-/Startbindungen dürfen weder fehlen noch umbelegt werden.
Der neue Scope-Abschluss prüft das frische Journal und darf keinen verweigerten
oder neueren Registrystand durch ein altes `finally` überschreiben.
`prepared-publication.js` und der Dokumentstore speichern einen unabhängigen
create-only Owner auf Runebene, dann exaktes Manifest/Audit außerhalb des
Zwei-Dateien-Artefakts und anschließend die unveränderliche Basis. Verlust des
Owners oder belegter Bestandteile ist ein Konflikt, keine Erstverarbeitung.
Vorhandene falsy/defekte Owner werden bereits beim Lesen abgewiesen.
Replay rekonstruiert denselben Text und dieselben Manifestbytes über die
bestehende Trace-/Keep-/Frameprüfung mit frischem Residual-Proof; keine neue
Extraktion, OCR, Profilerkennung oder Entscheidung. 31 Operationsgruppen
bestehen (`prepared-operation-final-reviewed.log`), darunter echte Journal-/
Run-/Quell-/Epochproben, frische Node-Prozesse, partialer Speicherverlust und
tatsächlicher `/4`-Rename mit Lost-ACK und derselben Auditoperation. Zwei
unabhängige Reviews führten zu Hash-/Snapshot-/Finally-/Ownerkorrekturen.
Diese Persistenzprimitiven sind noch nicht an den neuen produktiven
Publikationsadapter angeschlossen. Neue Optionen, Mapping/Export und App-Start
bleiben `NOT_READY`; Gesamtregression und native Paket-/Bedienabnahme dieses
nachfolgenden Schnitts stehen noch aus.

Neuer unveröffentlichter Workflow-Schnitt: gemeinsame reine Ablaufprojektion,
gezählte ausdrückliche Gruppenübergabe, eindeutige Primäraktion und feste
Fehler-Handlungshinweise. Unabhängige rote Gegenproben für Teilergebnisaktionen,
Parent-Review-Warten und falschen Gesamtabschluss aus Dokumentteilmengen sind
behoben. Workspace 61, Review 40, Dokumentrenderer 45 und Projektion 22 bestehen;
die echte Parent-/Dokumentrenderer-Integration wurde zusätzlich für beide Zwecke
mit pausiertem Teillauf geprüft. DOM-/IPC-Harness, kein neuer nativer Paketbeleg.

Lesbare PDF-/OCR-Absätze, kurze Extraktionshinweise, remappte Kontakte und
weiterhin explizite Nachkorrektur implementiert. Reiner Markdown-Weg ohne
Maskierungsaktion; neue Korrekturkopien behalten Originalbasisnamen, während
KI-Exporte neutral bleiben. Autoritative Vorschau und unveränderlicher
Dateinamenplan über Node und Rust; alte Exportpläne bleiben kompatibel.
Private Dateifehler behalten feste Ursache und gezielte Namen. Drei unabhängige
technische Gegenprüfungen fanden und begleiteten weitere Literal-, Speicher-,
Zustands- und IPC-Randfälle. Tabellenfilter-Testorakel erneuert; keine Rückkehr
zur unerwünschten Einzelbearbeitung. Tatsächliche v2-Seiten headless mit
gemeinsamen Fonts, Fokus, Dialogen, axe und 390–1280px-Reflow geprüft.

Lokaler Windows-RC160-Kandidat r4 ist kompiliert und als ZIP mit vollständigem
Inventar, Lizenzen und Prüfsumme verifiziert. Die exakten Paket-Sidecartests
bestehen für Konvertierung, Anonymisierung, OCR-Korrektur beider Zwecke,
laufweite Sammelentscheidungen, Vertagen/Neustart und konkreten Dateifehler.
34 Literal-/Markdown-Fälle, 159 PII- und 31 IBAN-Grenzfälle bestehen; 109 Rusttests
und Clippy sowie die echte Node/Rust-Exportkette sind grün. Die frische Messung
aller 72 Qualitätsvarianten ist quellgebunden `pass_with_warnings`: nach
synthetischen referenzgebundenen Prüfentscheidungen keine bekannten Restdaten
oder Sachwortverluste, neun rohe OCR-Kontaktabweichungen bleiben. Keine
universelle Qualitätsaussage. Alle 219 kanonischen Headless-Testdateien wurden
in zwei Etappen abgedeckt: 161 Dateien im Deliverylauf, dann nach Aktualisierung
eines veralteten raw Dateinamenorakels der Pausentest plus die 57 übrigen Dateien.
Der Fortsetzungslauf bestätigt unveränderte Produktquellen. Das ist keine
erfundene grüne monolithische Ausführung; deren ursprünglicher Fehlstatus bleibt
erhalten. Sechs native Windows-Formfälle und die bediente Tauri-GUI sind NOT_RUN.
Keine neue Veröffentlichung oder Main-Änderung. Die zunächst
genehmigte Engineering-Mac-Kampagne ist nach neuer Anwenderpriorität zurückgestellt;
zuerst lokaler Windows-Test in beiden Zwecken. Menschliche Bedien-/Native-
Mac-Abnahme und neun rohe OCR-Abweichungen bleiben getrennte offene Arbeit.
Der Cowork-Paketneubau ist nicht Bestandteil dieser lokalen Übergabe: sein
sauberer Quellcommit-Gate verweigert den bewusst uncommitteten Engineeringstand;
keine Provenance-Umgehung und kein Test alter ZIPs als vermeintlich neues Paket.

## Aktuell veröffentlicht: Standalone RC159 (DS-110 / BL-010.53)

[RC159](https://github.com/renepuhlmannarbeit/msg_gbh_DataSecure/releases/tag/v3.2.0-rc159)
bindet Quellcommit `7af2a9d0268864a01b954e0175cae9f5a3616fe8`. Windows x64,
Mac Intel/Apple Silicon und Linux x64 glibc sind gebaut und nativ geprüft;
CI sowie vollständige JavaScript-/Native-CodeQL-/Gitleaks-Kampagne bestehen
am selben Commit. Vier ZIPs, zwei Mac-DMGs und sechs Prüfsummendateien sind
veröffentlicht und nach Upload nochmals exakt abgeglichen.
[Umfang, Runner, Hashes und offene Abnahmen](../RELEASE.md#rc159--standalone-auf-allen-zielplattformen).

Workspace-v2 ist der reguläre Einstieg aller vier Pakete. Nach bestätigtem
Fundstellenabschluss folgt die Dokumentprüfung desselben Laufs, nicht bloß
eine Status-Momentaufnahme. Dokumentfreigabe und normaler separater KI-Export
bleiben ausdrücklich getrennt. Die tatsächlich beigelegten Anleitungen sind
aktualisiert und bytegebunden. Cowork bleibt separat veröffentlicht RC151.

Die Prerelease-Bereitstellung ist erledigt, keine allgemeine Produktfreigabe:
native Starts belegen Laden/erfolgreiche IPC, paketierte Windows-/Mac-Sidecars
zusätzlich tatsächliche Review-/OCR-/Recoveryabläufe, aber keine vollständige
bediente GUI-Kette. Menschliche Zielhost-/A11y-Abnahme und die neun bekannten
rohen OCR-E-Mail-Abweichungen bleiben offen. Beim RC159-Release war lokale
Desktopbedienung nicht autorisiert und wurde nicht durchgeführt; die spätere
Freigabe vom 13.10.2026 ist oben getrennt vermerkt. Die unten datierten Nachweise
behalten ihren damaligen Scope; frühere Veröffentlichungssperren sind Historie.

## Prototyp v2: Entwicklungs- und Evidenzchronologie

**Beigelegte Anleitungen, 11.10.2026:** Der unabhängige letzte Paketreview
bestätigte alte Bedien-/Freigabeangaben in den drei tatsächlich mitgelieferten
Startanleitungen. Sie beschreiben jetzt Workspace-v2, vorgemerkte Sammelaktionen,
Fundstellenabschluss, ausdrückliche Dokumentfreigabe und getrennten KI-Export.
Eine Dokumentregression prüft alle drei Anleitungen. Die technischen Gates
von `6e64e53` sowie Security von `2ed119e` bleiben auf ihre Schnitte begrenzt;
neue Paketbindung vor Veröffentlichung erforderlich.

**Prerelease-Vorbereitung, 11.10.2026:** Auf ausdrücklichen Anwenderauftrag wird
RC159 für vier Zielplattformen zum Testen vorbereitet. Der gemeinsame native
Einstieg ist jetzt `workspace.html` (1280 × 900, weiterhin verkleinerbar), ohne
Engineering-Override. Neue Paket-/Workflow-Nachweise werden erst nach tatsächlich
bestandenen Läufen eingetragen. Vorhandene Nachweise unten bleiben an ihren
damaligen Quellstand gebunden; keine allgemeine Bedien-/Qualitätsfreigabe.
Vorhandene GitHub-Buildworkflows sind für diesen Lauf ausdrücklich autorisiert,
lokale Desktopbedienung weiterhin nicht.

**Native Nachbesserung, 11.10.2026:** Der Stand `e88048e` ist auf `main`,
Sicherheitsworkflow bestanden, aber kein veröffentlichtes Prerelease.
Mac-ACL-Abwesenheit wird nun durch erfolgreichen held-FD-`filesec`-Snapshot
bewiesen; tatsächliche ACL-Einträge/Abfragefehler bleiben gesperrt. Unix-Locks
besitzen einen nicht klonbaren Guard mit ausdrücklichem Unlock, einschließlich
Duplikat-/Neuerwerb-Gegenprobe. Source-only OCR-Assertionen laden kein natives
Canvas, während echte Bilder dessen tatsächliche Installation verlangen.
Unabhängige begrenzte Reviews, 22 Smoke-Integritätsfälle, 47 reale Windows-
Konvertergruppen und tatsächliche Windows-Node/Rust-Exporte bestehen.
Neue native Paketgates bleiben vor Veröffentlichung erforderlich.
Die Windows-Runner-v2-Start-/IPC-Gegenprobe ist bestanden; nachfolgender Cleanup
wartet jetzt vor Inventarisierung auf exakt profilgebundene WebView-Ruhe.
Intel-Mac-Kaltkompilierung ist vom unveränderten nativen IPC-Budget getrennt.
23 Integritätsfälle und 45 reine Readiness-/Profilparsergruppen bestanden;
keine lokale App gestartet und keine Löschfehler unterdrückt.

Vierte Runnergegenprobe `d02f31a`: Security bestanden (`38166846003`),
Linux stoppte an einer echten Vorschau-Löschfreigabelücke: Nach FD-Close
konnten wiederverwendete Objektkennungen einen Ersatz als neuen Löschplan
adoptieren. Der ursprüngliche vollständige BigInt-Snapshot einschließlich
Größe, Linkzahl, mtime/ctime wird jetzt nach Close, vor Planannahme und vor
Unlink geprüft. 26 Retention- und neun Löschgrenzfälle bestehen unter Windows
und WSL-Ubuntu mit verifiziertem Node 22.23.2; keine vollständige portable
Pathname-Race-Freiheit behauptet. Mac-Rust benötigte eine ausdrückliche
`*mut c_void`-Typangabe am ACL-Ausgabezeiger. Neue native Paketgates bleiben
erforderlich; kein Prerelease aus dem fehlgeschlagenen Schnitt.

**Aktueller lokaler Teststand RC159, 08.10.2026 – Übergang nach Fundstellen:**
Der gemeldete r10-Lauf hatte seine OCR-/Entitätsentscheidungen gespeichert,
aber noch keine nachträglichen Dokumentfreigaben. Der Hauptbutton lud nur eine
Status-Momentaufnahme. RC159 öffnet nach nativ bestätigtem Fundstellenabschluss
direkt die Ergebnisprüfung desselben Laufs; der Verlaufs-Hauptbutton öffnet
ebenfalls direkt die tatsächliche Dokumentliste. Metadaten bleiben sekundär.
Die Oberfläche unterscheidet Fundstellenabschluss, Dokumentfreigabe und Export;
keine automatische Auswahl, Freigabe oder Kopie. Native Sitzungsgeneration,
Antwortbesitz und eingefrorener Schließzustand schützen gegen verspätete
Status-/Schließantworten. Die unabhängige Read-only-Gegenprüfung fand eine
späte Statusantwort nach manuellem Verlassen; Korrektur und Regression ergänzt.
50 Workspacefälle bestehen, darunter die echte Dokumentrenderer-Integration
mit 72 noch nicht freigegebenen Dokumenten, Folgegeneration, Reconnect,
manuelles Vertagen und fehlgeschlagener Abschluss. 108 Windows-Rustfälle und
Clippy ohne Warnungen bestehen; drei Subprozess-Helfer sind nicht selbständige
Standardtests. Neue Offline-/Locked-Windows-Kompilierung und Paketverifier grün.
Lokales Paket: `dist/engineering-workspace-v2-windows-rc159-20261008/`.
Archiv-SHA-256: `78cb99f0f97323bc44b1858d9c10ca94106881cd20a359a6a1090eb9a6ca66e0`.
611 Einträge, 111.026.437 Bytes; 190 Serverprojektionen sowie EXE in Archiv,
Stage und frischer Kompilierung bytegleich. Echter isolierter Paket-Sidecar-Smoke
besteht für beide Zwecke, Folgegruppen, Person/Firma, Vertagen/Neustart,
OCR-Originalpixel/Korrektur und Fehlerdateinamen. Das ist kein Tauri-/WebView-
Interaktionsnachweis. Sichtbare Windows-Abnahme beim Anwender; Desktopfreigabe
weiterhin entzogen, Mac-Abnahme offen. Kein Commit/Push/Actions/Release.

**RC159-Gesamtgegenprobe ohne Desktop abgeschlossen:**
`tmp/rc159-headless-20261008.log`: alle 218 Nicht-GUI-Testdateien bestehen
(97 Basis plus 121 direkte), einschließlich tatsächlicher Node-/Rust-
10.001-Kontakt-Exporte, Pause, Wiederherstellung und Prozessgrenzen.
996-Dateien-Scope zu Testbeginn:
`be12a924fe0d5bb251c53f001b7b0be9da32148311721191ead8f7179ea009f5`.
Währenddessen nur die Standalone-README auf RC159-Testhinweise aktualisiert;
die übrigen 995 Dateien dieses Scopes sind unverändert:
`52d3541af48dde634ca885874f3b1425d2a8a7dcd0d9ebba6e9dc146c23a9109`.
Dokumentations-/installierte strenge Pluginstruktur-/Diffgates bestehen separat.
Windows-Vollprofil verweigert mangels Desktopfreigabe mit Exit 77 vor Teststart;
sechs Formularfälle und native Tauri-/Mac-Bedienabnahme bleiben `NOT_RUN`.
Allgemeiner Release-/Cowork-Bau bleibt `BUNDLED_PLUGIN_SOURCE_COMMIT_INVALID`,
aktuelles Cowork-ZIP fehlt. Dies ist lokale Engineering-Testbereitschaft, kein
Gesamtprodukt-/Release-PASS. Paketnachweis neben dem ZIP: `PRUEFNACHWEIS.json`.

**RC159-Qualitätsmessung erneuert, nicht rückwirkend freigegeben:**
`dist/quality-rc159-transition-20261008/BERICHTE/QUALITAET.json` bindet Version,
Laufzeit, Konverter, Auswerter und Referenz neu. 72 Varianten in beiden Wegen
technisch umgewandelt; 55 Referenz-Kontaktbestätigungen, neun Korrekturen und
202 Entitäts-Vorkommensentscheidungen, keine ungebundene Entscheidung.
Finale und rohe Lesart gegen dieselben Enddateien: jeweils 310 bewertete
sensible Vorkommen, null bekannte Reste/unbewertete Stellen oder Sachwortverlust.
Neun rohe OCR-E-Mail-Leseabweichungen unverändert: Standardprofil
`pass_with_warnings`, strenges Profil `QUALITY_EXTRACTION_WARNINGS_OPEN`.
Workerbereinigung bestätigt. Kein unabhängiger menschlicher Referenz-/nativer
GUI-/exakter Releasepaketnachweis; frühere RC158-Berichte sind historische Evidence.

**Qualitätspriorisierung vom 08.10.2026:** Auf Anwenderwunsch werden rohe
OCR-Lesegenauigkeit, finale Privacy und Sachinhaltserhalt getrennt bewertet.
Nur vollständig bewertete rohe E-Mail-Leseabweichungen mit tatsächlich
erfasstem und korrigiertem Privacy-Eingang können im Engineering-Gate Warnungen
sein; sie werden nicht als behobene OCR-Fehler ausgegeben. Enddateien werden
gegen die korrigierte und die ursprüngliche OCR-Lesart geprüft (`final` /
`raw_final`), auch bei kopierten stark abweichenden Rohadressen. Telefonfehler
sind nicht Teil der Warnungsausnahme. Strenges Extraktions-
profil bleibt separat. Restdaten, fehlende Inhalte, unbewertete/gestoppte
Ausgaben, partielle/veraltete Nachweise und unbestätigte Bereinigung bleiben
Sperrgründe. Laufzeitprüfpflicht unverändert, keine Release-/Mac-Freigabe.
Neun Roh-OCR-E-Mail-Abweichungen bleiben BL-050.6; stabile native Workflow- und
Paketabnahme hat Vorrang. Methodik: [Qualitätsmessung](../DETECTOR_BENCHMARK.md).

**Früherer RC158-Nachweis dieser Trennung:**
`dist/quality-headless-boundary-20261008/BERICHTE/QUALITAET.json` bindet den
damaligen Laufzeit-/Konverter-/Auswerterstand und die Referenz. 72/72 Varianten
konvertiert und publiziert; 55 gebundene synthetische Kontaktbestätigungen,
neun explizite Referenzkorrekturen und 202 Entitäts-Vorkommensentscheidungen.
Finale Gegenprüfung beider Lesarten: jeweils 310 bewertete sensible Vorkommen,
null bekannte Reste/unbewertete Stellen und kein gemessener Sachwortverlust.
Neun rohe OCR-E-Mail-Leseabweichungen bleiben sichtbar: geprüftes Engineering-
profil `pass_with_warnings`, strenges Extraktionsprofil
`QUALITY_EXTRACTION_WARNINGS_OPEN`. Vorheriger Messentwurf ist überholt und
wird vom Herkunftsgate abgewiesen; nicht rückwirkend grün. Die unabhängige
Gegenprobe fand eine durch Referenzkorrektur verdeckte Rohadress-Lesart;
zusätzlicher `raw_final`-Check schließt diese Messlücke. 39 Bewerter-/Bericht-
fälle und `test:quality` bestehen. Keine Produkt-Laufzeitregel abgeschwächt;
kein Commit/Push/Release, kein Desktop-/Mac-/exakter Paketnachweis.

**Historische Grenze des Gesamtprüflaufs zur Messpolicy:** `test:product` wurde wegen der
entzogenen Desktopfreigabe bewusst abgebrochen, nicht als PASS gewertet.
`tests/test-residual-person-review.js` enthielt eine automatisch bediente echte
Windows-Formularprobe mit `ShowDialog()`; `windowsHide` ist keine Garantie für
unsichtbare Formularfenster. Weitere solche Proben standen in
`tests/test-companion-processor.js` und wurden in diesem Lauf nicht erreicht.
Gezielte Qualitätsprüfung und 72-Varianten-Messung sind davon getrennt.
Protokoll: `tmp/quality-classified-product-final-20261008-1620.log`.
993 ausführungs-/testbestimmende Quelldateien waren vor/nach dem Lauf identisch
(`d559c1f1a5d5c26e6aad1fb48a202a1a2a9d70e5744232db93221dcc541fef15`).
Die nachfolgenden früheren 217-Dateien-PASS-Nachweise gelten nicht automatisch
für die spätere Messpolicy.

**Testabgrenzung anschließend implementiert, BL-010.53.8:** Read-only-
Gegenprüfung identifizierte insgesamt sechs tatsächliche Windows-GUI-Fälle,
einschließlich der zuvor übersehenen Abschlussansicht. Alle sechs sind mit
ihren bisherigen Assertions nach `tests/test-native-windows-forms.js` verlegt,
mit einheitlich 20 Sekunden Prozessfrist. `test:product:headless` führt alle
Nicht-GUI-Dateien des Vollprofils aus; CI/Standalone bleiben ohne diese Dialoge.
`test:product` auf Windows und beide Native-UI-Eingänge verweigern ohne
`--allow-native-ui` vor jedem Test-/Prozessstart den Lauf (Exit 77). Getrennte
Statusmeldung `NOT_RUN` statt stiller Skip oder Gesamtgrün; auf Nicht-Windows
sind diese Windows-Fälle `NOT_APPLICABLE`. 11 neue Guard-/Plan-/CLI-Gegenfälle
und 12 bestehende Testpfadverträge bestehen. Anschließend besteht der vollständig
neu gestartete Headless-Integrationslauf mit 218 Testdateien (97 Basis plus 121
direkte), einschließlich echter Node-/Rust-Exporte mit 10.001 Kontakten und
Windows-Prozessgrenzen. Protokoll: `tmp/native-ui-separated-headless-20261008.log`.
996 vorhandene getrackte/nicht ignorierte ungetrackte Dateien unter
`plugins/`, `apps/`, `scripts/`, `tests/`, `benchmarks/` sowie `package*.json`
waren vor/nach dem Lauf identisch
(`b1a154019941ddcd71597f603a3c97200c46b55afbdd57f6cfe84f574f11ed45`).
Dies ist der damalige vollständige Nicht-GUI-Nachweis, kein Voll-/Release-PASS.
Sechs Formularfälle bleiben `NOT_RUN`; native Tauri-/Mac-/Paketabnahme bleibt
offen. Desktopfreigabe weiterhin entzogen, keine Oberfläche bedient.

Der reguläre Windows-Vollaufruf und beide Native-UI-Aliase verweigern tatsächlich
mit Exit 77 vor Teststart. Dokumentationsgates, strenge installierte Claude-
Pluginprüfung und `git diff --check` bestehen. Normaler Gesamt-/Cowork-Paketbau
bleibt an `BUNDLED_PLUGIN_SOURCE_COMMIT_INVALID` gesperrt; aktuelles Cowork-ZIP
fehlt weiterhin. Kein Commit, Push, Actions-Start oder Release.

Die Änderung der Testbefehle in `package.json` macht den vorherigen Bericht
`quality-classified-final-20261008` korrekt `QUALITY_REPORT_STALE`. Deshalb wurde
die vollständige 72-Varianten-Messung erneut ausgeführt, nicht das Herkunftsgate
gelockert. Neuer Bericht siehe oben; Workerbereinigung bestätigt, identische
55 Kontaktbestätigungen/neun Korrekturen/202 Entitätsentscheidungen, finales
Ergebnis beider Lesarten ohne bekannte Referenzreste oder Sachverlust.
Standardgate grün mit neun Warnungen; strenges und altes Herkunftsgate rot.
Keine menschliche, native GUI-/Mac- oder exakte Paketabnahme.

**Lokale Windows-Testversion r10 bereitgestellt, 08.10.2026:** Auf Anwenderwunsch
liegt der korrigierte Stand unter
`dist/engineering-workspace-v2-windows-20261008-r10/`. Neue Offline-/Locked-
Releasekompilierung aktiviert nur in diesem Engineeringbau `workspace.html`
mit Fenstertitel „lokaler Test r10“; Produktversion bleibt 3.2.0-rc158.
Archiv-SHA-256: `1bf1ca259f1edb0a1bb45b27500bc8c8b88ffabcb79908c10d1683b3cba659c7`.
Verifier und echter isolierter Paket-Sidecar-Smoke bestehen: beide Zwecke,
passive PDF/PPTX/eingebettete XLSX, Firmen-/Personenentscheidungen, Folgegruppen,
Vertagen/Neustart, OCR-Originalpixel/Korrekturen und genaue Fehlerdateinamen.
Alle 190 projizierten Serverdateien sind bytegleich zum damaligen Quellstand;
Paket-EXE und Stage sind bytegleich zur frischen Kompilierung. Der oben genannte
996-Dateien-Digest ist auch vor/nach diesem Bau unverändert und bindet den
218-Dateien-Headless-PASS. Zusätzlich frisch: Workspace 42, Dokumentrenderer 42,
Stapelrenderer 39 und Native-UI-Guard 11 Fälle grün. `TESTHINWEISE.txt`,
`BUILD-CONFIG.json` und `PRUEFNACHWEIS.json` liegen neben dem ZIP.
Kein r10-App-/WebView-Start, kein nativer GUI-/Mac-/vollständiger Release-
Paketworkflow-Nachweis. Die sichtbare Windows-Bedienabnahme übernimmt der
Anwender. Neun rohe OCR-Warnungen und die übrigen Backlogpunkte bleiben offen;
die Qualitätsmessung bindet Quellen/Konverter, nicht dieses exakte Archiv.
Ältere Pakete erhalten; kein Commit, Push, Actions oder Release.

**Spätere umfassende Gegenprüfung r9, 08.10.2026:**
[Review R9-20261008](../REVIEW_STANDALONE_R9_2026-10-08.md) dokumentiert drei
vom Hauptreview reproduzierte P2-Fehler: alter sichtbarer Dokumentvergleich bei
Freigabe einer frisch geladenen Revision, ignorierte akzeptierte Pause im
Review-Publikationspfad und ein erst beim Export auftretendes 10.001-Kontaktlimit
der vertraulichen Übersicht. Zwei native Kontrollgrenzen sind statisch belegt:
v2-Publikations-I/O kann die Antwortfrist umgehen; Sidecar-Retirement hängt nach
Kanalfehlern von einem weiteren RPC ab. Keine reale OS-I/O-Blockade und kein
neuer P1-Freigabebypass nachgewiesen. Dieser erste Reviewstand ist inzwischen
überholt durch den Korrektur-/Gegenprüfungsnachtrag desselben Berichts:
Dokumentbindung, Pauseclaims/Entscheidungserhalt, große Kontaktübersicht,
asynchrone native Publikation und unmittelbare besitzgebundene Bereinigung
sind lokal implementiert und gezielt geprüft. 108 Windows-Rusttests, Clippy,
42 Dokumentrendererfälle, 42 Workspacefälle und der echte 10.001-Kontakt-
Freigabe-/Node-/Rustexport samt Übersichtswiederlesen bestehen. Ein bei der
Gegenprüfung entdecktes Wiederverbindungsbudget-Rennen und mutable Ausgabe-
Bindung von Ausstellerentscheidungen wurden ebenfalls korrigiert. Die danach
vollständig neu gestartete Produktsuite besteht mit 217 Testdateien (96 Basis
plus 121 direkte); der korrigierte Quellscopedigest ist vor/nach dem Lauf
identisch. Windows-Releasekompilierung, Dokumentationsgates und strenge
installierte Claude-Pluginstrukturprüfung bestehen ebenfalls. Normaler
Gesamt-/Cowork-Paketbau bleibt separat an der Herkunftsprüfung des schmutzigen
Arbeitsstands gesperrt; das aktuelle Cowork-Archiv fehlt.
Keine Desktopbedienung oder native Mac-/exakte Paketabnahme daraus ableiten;
die alte r9-Paketbytebindung belegt nicht die neuen Korrekturen.
BL-010.53 bleibt in Arbeit, keine allgemeine v2-Freigabe.

Frische Windows-Qualitätsmessung unter `dist/quality-r9-review-20261008/`:
72 Varianten technisch ohne Konvertierungsabbruch, neun rohe OCR-E-Mail-
Abweichungen. Nach gebundenen synthetischen Prüfentscheidungen null bekannte
Lecks und kein gemessener Sachwortverlust; keine menschliche Referenzabnahme
oder Messung am exakten Releasearchiv. Das damals frische All-findings-Gate
meldete ausschließlich `QUALITY_FINDINGS_OPEN`; dieser Bericht ist nach den
nachfolgenden Quellkorrekturen und der neuen Messpolicy nicht mehr aktuell.
Der r9-Verifier,
Bytevergleich aller 190 projizierten Serverdateien und nativen EXE, 106 Windows-
Rusttests und warning-free Clippy bestehen. Auch die neu gestartete vollständige
Produktsuite besteht am vor/nach dem Lauf unveränderten r9-Quellscopedigest:
217 Testdateien (96 Basis plus 121 direkte), einschließlich letztem Undo-Delta.
Dokumentationsgates und installierte Claude-CLI-Strukturvalidierung bestehen.
Normaler Produktbuild bleibt wegen
ungebundenem schmutzigem Arbeitsstand rot (`BUNDLED_PLUGIN_SOURCE_COMMIT_INVALID`);
das aktuelle Cowork-Produktarchiv fehlt, getrennt vom vorhandenen r9-Standalone-
Testarchiv. Kein neuer Desktopzugriff, GUI-Start, Commit, Push, Release oder
Actions-Start; neue native Mac-/sichtbare Bediennachweise bleiben offen.

**Archivierter Windows-Teststand, 08.10.2026 (r9):**
`dist/engineering-workspace-v2-windows-20261008-r9/` belegt den früheren
Reviewstand. Das Archiv enthält die oben beschriebenen neuen Korrekturen
nicht und ist kein Abnahmenachweis dafür. Für neue Tests gilt der oben
gebundene korrigierte r10-Stand.
Archiv-SHA-256: `f7de84085dd12e6862efcd599dfa0088141ec2747046c08dedfcf367747955c1`.
Der abschließende unabhängige Konsistenzreview fand noch einen Undo-Fehler:
Beim Rückgängigmachen einer Zurücksetzung wurden wiederhergestellte Entscheidungen
durch „Noch offen“ unsichtbar. Undo wählt jetzt abhängig von den betroffenen
restaurierten Zeilen „Vorgemerkt“, „Noch offen“ oder bei Mischung „Alle“;
Vergleich/Seite und Statushinweis passen dazu, keine versteckte Auswahl oder
automatische Übergabe. Zwei neue Regressionen waren davor rot, danach bestehen
39 Prüfer- und 41 Workspace-Fälle. Der unabhängige Nachreview bestätigt genau
diesen begrenzten Schnitt. Windows-r9 ist neu kompiliert und verifiziert;
auch die echten Paket-Sidecar-Abläufe bestehen einschließlich OCR-Korrektur
beider Zwecke, Firmen-/Personenentscheidungen, Folgeprüfung und Neustart.
Der vorausgehende Gesamtprodukteingang bestand mit 217 Testdateien
(96 Basis plus 121 direkte), hatte den früheren 37-Fall-Prüfer jedoch vor dem
letzten Undo-Delta ausgeführt. Dieses Delta wurde zunächst separat mit allen
39 Prüfer- und 41 Workspace-Fällen nachgeprüft. Die spätere umfassende
Gegenprüfung oben ergänzt nun den vollständig neu gestarteten eingefrorenen
r9-Gesamtlauf mit allen 217 Testdateien; kein allgemeiner Release-Nachweis.
Keine r9-GUI gestartet oder bedient; Desktop-Freigabe bleibt entzogen.
Die sichtbare Windows-Bedienabnahme übernimmt der Anwender.

**Vorausgehender Korrekturschnitt, 08.10.2026 (r8):** Für neue Tests ersetzt
`dist/engineering-workspace-v2-windows-20261008-r8/` das r7-Paket.
Archiv-SHA-256: `b562c0ddb067bf02ae14f341ad4d6d7ec6079830577c959d6bf60e3cf9102c90`.
Die zwei gemeldeten Nur-Markdown-Starts scheiterten im echten Worker vor der
dauerhaften Laufanlage an `PROCESSING_MODE_INVALID`: Der neue Dokumentprüf-
Schalter wurde irrtümlich nur für Anonymisierung akzeptiert. Er ist jetzt auch
für neue Standalone-Markdown-Läufe erlaubt; Zweck-, Kanal- und Bool-Prüfung
bleiben erhalten. Drei echte projizierte Sidecar-/Worker-Gegenproben bestätigen
dauerhaften Verlauf und Dokumentinhalt für Markdown mit/ohne OCR-Prüfung sowie
Anonymisierung. Auswahl allein startet oder navigiert weiterhin nicht.

Die Sammelprüfung beginnt mit „Noch offen“. Vormerken entfernt behandelte
Zeilen nur aus dieser Ansicht und füllt mit den verbleibenden offenen Zeilen
auf. „Alle gefilterten Zeilen auswählen“ erfasst ausdrücklich auch Folgeseiten,
trifft aber noch keine Entscheidung. Bei vollständig vorgemerkter Gruppe sind
Abschlussaufforderung und ausdrückliche Übergabe sichtbar; unter „Vorgemerkt“
bleiben Kontrolle/Änderung und Rückgängig möglich. Vergleich und Originalpixel
folgen der sichtbaren Zeile, leere Filter zeigen keinen alten Vergleich.
37 Prüfer- und 41 Workspace-Rendererfälle bestehen, einschließlich 50+14,
64-Zeilen-Sammelauswahl, off-page Eingabekonflikt, Filter und Rückgängig.
Erst nach bestätigtem Start wechselt die App zum Verlauf und hebt den verbundenen
aktiven Lauf mit Arbeitsindikator/Dateifortschritt hervor. Native Windows-
Kompilierung, Archiv-Verifier und echte r8-Paket-Sidecar-Abläufe bestehen.

Die r8-GUI-Instanz wurde mit neuem isoliertem Profil geöffnet; nach Entzug der
Desktop-Freigabe wird sie nicht weiter bedient. Kein vollständiger nativer
r8-Bediennachweis und keine Mac-Abnahme daraus ableiten. Der Anwender testet
den neuen Schnitt selbst. Keine Veröffentlichung, Commits, Pushes oder Actions.

**Vorausgehender lokaler Nachweis, 08.10.2026:** Engineering-Paket r7 unter
`dist/engineering-workspace-v2-windows-20261008-r7/` ersetzt r3–r6 für neue
Tests. SHA-256: `bb603fdf95e6487f39131e8a4582976a18cdaa095c8f4b05ab9a168cda91e8ad`.
Die automatische Wiederverbindung ist nun implementiert: zufällige native
Besitzergeneration, sequenzierte Invalidierung alter UI-Antworten, tatsächliches
Ende des alten Sidecars und aller nativen Aufträge vor Besitzerwechsel. Start,
Entscheidungen und Exportbestätigungen werden niemals automatisch wiederholt.
Private Textansichten/Auswahlen werden verworfen und ausdrücklich neu geladen.
106 Windows-Rusttests bestehen; drei weitere Einträge sind Kindhelfer,
keine separat ausgeführten Abnahmen. Clippy ist warnungsfrei.

Die tatsächliche r7-Windows-GUI-Kette wurde mit einem isolierten Profil und
drei synthetischen Quellen beobachtet: native Ordnerwahl, Start, direkte
integrierte Prüfung, drei gruppierte Entscheidungen für sieben Fundstellen
über zwei Dokumente (Unternehmen/Person/Beibehalten), ausdrückliche Übergabe,
sichtbare Warteanzeige, automatischer Rückweg, Original-/Markdown-Vergleich,
Auswahl ohne Freigabe, Sammelfreigabe und getrennter bestätigter KI-Export.
Die absichtlich beschädigte `03-defekt.csv` bleibt mit `PARSE_FAILED` benannt
und blockiert die gesunden Dokumente nicht. Der Export enthält exakt zwei
neutrale Markdown-Dateien, keine Zuordnung oder privaten Begleitdateien;
erwartete Ersatzmarker und unveränderte Quellhashes sind nachgeprüft.
Kontrollierter Ausfall nur des eigenen r7-Sidecars nach Exportabschluss:
automatische Wiederverbindung, ausdrückliche Neuladung mit erhaltenen Freigaben,
genau ein unveränderter Export. Reguläres Schließen beendet App und Sidecar.
Dies ist agentisch beobachtete begrenzte native Engineering-Evidenz,
keine menschliche N3/N4-, vollständige Accessibility- oder Mac-Abnahme.

Dabei wurden zwei echte Fehler geschlossen: Der Dokumentrenderer wies gültige
Verarbeitungsfehler wie `PARSE_FAILED` zurück; nun zeigt er den begrenzten Code
als Text mit Dateiname und sperrt gesunde Dokumente nicht. Der native Export
verglich die Schlüsselreihenfolge einer Identitätsauswahl statt ihrer Werte;
semantisch gleiche über Tauri umgeordnete Felder werden jetzt akzeptiert,
Revision/Hash/Zugehörigkeit bleiben streng geprüft. Der Regressionstest war
vor der Korrektur rot; 39 Dokument-/Export- und sieben echte Node/Pipe/Rust-
Fälle bestehen danach. Ein unabhängiger begrenzter Review bestätigt die
Korrektur. Der erneute Gesamtprodukteingang besteht mit 217 Testdateien
(96 Basis plus 121 direkte). Paket-Verifier und tatsächlicher r7-Paket-Sidecar
bestehen. Einzeldatei-Retry/Auslassen, vollständige Grafik-/Accessibility-
Abnahme, native neue Mac-Pakettests und sauber gebundener Releasebuild bleiben
offen. Keine Standardumschaltung, Veröffentlichung, Commits, Pushes oder Actions.

Dokumentationsprüfung und `git diff --check` sind auch nach dieser Aktualisierung
grün. Ein zusätzlicher isolierter Nur-Markdown-GUI-Versuch wurde vor dem Start
abgebrochen: Das Desktop-Testwerkzeug meldete für den sichtbaren Quellenpicker
ungültige Fenstergeometrie. Daraus wird weder ein bestandener Ablauf noch ein
App-Fehler abgeleitet. Die eigenen identitätsgeprüften Testprozesse sind beendet;
Testprofile und Nachweise bleiben erhalten. Der unabhängige Retry-Review hat
zusätzlich Quellenbereinigung, unveränderliche Fehler-/Basisstände und
abschlussgebundene Evidenz als notwendige Versuchsversionierungsgrenzen
bestätigt; Umsetzung und Negativfälle bleiben in BL-010.53.7 offen.

**Vorausgehende lokale Windows-Testbarkeit, 08.10.2026 (r3):** Engineering-Paket r3 unter
`dist/engineering-workspace-v2-windows-20261008-r3/` aktiviert ausschließlich
für diesen Bau `workspace.html`. Archiv-SHA-256:
`f95c3ff09aa6f18da552e48d12852a5e4e53386340a483df9e15d5e2b14e6cba`.
Verifier und tatsächliche Paket-Sidecar-Abläufe beider Zwecke einschließlich
Folgeprüfungen/OCR/Vertagen/Neustart bestehen. Nativer Windows-Start belegt
geladene Haupt-/Prüfseite und erfolgreiche private IPC, **nicht** den kompletten
v2-GUI-/Exportablauf. Synthetische Browserprüfung bei 720 × 560 bestätigt
erreichbare Sammelaktionen ohne Seitenüberlauf; initialer Fokus wurde korrigiert,
damit der Vergleich nicht die Prüfliste verdeckt. Die Vorschau-Bereitschaft
entspricht nun ihrem simulierten Ergebnisstatus. Keine neue Releaseversion,
keine Standardumschaltung, kein Commit/Push/Actions-Start. Einzeldatei-Retry,
Wiederverbindung, vollständige Grafik-/native GUI-Abnahme und beide neuen
Mac-Paketprüfungen bleiben offen. r2 ist durch r3 ersetzt: Der Gesamtprüflauf
fand anschließend eine fehlende Bindung von `privacy/transform-plan.js` an die
dauerhafte Regelversion. Diese ist ergänzt; 25 Pseudonym-/Versionsfälle und
neun echte Produktprojektions-/Neustartfälle bestehen. Eine unabhängige lesende
Gegenprüfung bestätigt die Korrektur. Frühere unvollständige Engineering-Läufe
mit anderer Regelversion werden absichtlich nicht automatisch migriert.
Der vollständige lokale Produkteingang besteht nach dieser Korrektur mit
217 Testdateien (96 Basis plus 121 direkte Tests). Dokumentationsgates und
`git diff --check` bestehen ebenfalls. Releasebuild stoppt weiter am
uncommitteten gebundenen Quellstand, das neue Pluginarchiv fehlt; keine
allgemeine Freigabe aus dem lokalen Engineering-Bau ableiten.
Weitere Teilschnittnachweise folgen unten.

Der klickbare Anwenderprototyp ist die verbindliche grafische Referenz, nicht
nur eine Farbvorlage. Drei unabhängige lesende Gegenprüfungen zu Verträgen,
Export und Interaktion sind in den [Migrationsabgleich](../frontend-migration.md)
eingeflossen. Neue Hauptoberfläche, lokale Inter-Schrift, Radio-Karten,
hierarchische Häkchenauswahl, laufgebundene Ansicht, Verlauf/Einstellungen und
integrierte Sammelprüfung sind im unveröffentlichten Arbeitsstand implementiert.
Auswahl und Korrektureingabe treffen keine Entscheidung; eine zentrale Aktion
merkt vor, erst die vollständige Gruppenübergabe sendet an den Worker.

Der servergebundene Quellenkatalog kann reguläre ungeeignete Dateien einzeln
mit Endung und festem Grund anzeigen. IDs und Katalogrevision werden beim
Start erneut geprüft; Hinzufügen erhält Ausschlüsse. Dieser tolerante Weg
wird nativ nur für die neue Hauptseite aktiviert. Legacy und Cowork behalten
ihre strikte Aufnahme. Der öffentliche CLI-Status erhält keine Lauf-ID; die
Laufbindung ist ausschließlich Teil des privaten lokalen UI-Kanals.

Der neue Einstieg ist **noch nicht Standard und nicht vollständig nativ
abgenommen**. Ein gesondertes lokales Windows-Engineering-Paket aktiviert ihn
bereits; seine begrenzten Nachweise stehen unten. Persistierte Pause/Fortsetzung sowie nachträgliche Freigaben
hashgebundener Text-Prüfstände und ein getrennter ausgewählter KI-Export sind
jetzt als weiterer unveröffentlichter v2-Schnitt implementiert. Die Pause
serialisiert ihren dauerhaften Intent mit dem Dateiclaim; die aktive Datei
wird einschließlich Zuordnung beendet. Kontrollfehler stoppen keine Quellen.
Eine echte TXT-Gateway-Gegenprobe prüft beide Modi, Neustart/Fortsetzung und
unveränderte erste Ausgabe; nachgelagert auch tatsächliche Freigabe/Exportbytes.
Der Dokumentprüfstand enthält extrahierten Originaltext, final geprüftes
Markdown und einen reversiblen Plan aus tatsächlichen Core-Ersetzungen;
sichtbare importierte Marker werden nicht rückwärts als Entitäten interpretiert.
Person/Firma/Beibehalten/Basisstand sind revisionsgebunden, zusätzliche
Maskierung sperrt überlappende Wiederherstellung. Laufweite Entscheidungen
verwenden exakte vollständige Identitäten; nachweislich gebundene Aliasse folgen,
mehrdeutige Nachnamen und Kontakte nicht. Ein gemeinsamer Commit projiziert alle
betroffenen Dokumente konsistent. Jede Änderung widerruft deren Freigabe.
Reine Markdown-Nachkorrektur ist als begrenzte Bereichsersetzung implementiert;
ihre Kopien bleiben ausdrücklich nicht anonymisiert und außerhalb des KI-Exports.
Sequenzierte Zustandsereignisse, komplette native Windows-/Mac-v2-Paketabnahme
und deren Abschlussreview bleiben offen. Der separate Metadatenkatalog ist auf 1.000 Dateien
und 512 KiB für die gesamte Aufnahmeantwort einschließlich Artefaktdetails und
privatem Antwortumschlag begrenzt. Die 200-Dateien-/500-MiB-Grenze greift
erst nach der Häkchenauswahl, erneut serverseitig vor jedem Start.
Browserprüfungen verwenden klar markierte synthetische
Daten; sie belegen nicht die Verarbeitung genau dieser Beispieldateien.
Neun bekannte rohe OCR-E-Mail-Abweichungen bleiben getrennt im Qualitätsgate.
Die vorherige lokale Produktvollsuite des ersten v2-Teilschnitts bestand mit
206 Testdateien (87 Basis plus 119 direkte Tests). Der vorausgehende Versuch fand einen veralteten History-
Testaufbau ohne reguläre Dateiaufnahme; dieser verwendet nun den echten
Aufnahmeweg. Die anschließende vollständige Wiederholung dieses Teilschnitts bestand.
Der jetzt erweiterte Eingang enthält 217 Testdateien. Der vorherige Versuch
stoppte am unveränderten Git-Tracking-Check. Die neuen v2-Dateien sind inzwischen
explizit zur Versionierung vorgemerkt (Intent-to-add, kein Commit). Der nächste
Gesamtlauf fand die zuvor fehlende Transformationsspur in der Regelversionsbindung;
nach der Korrektur besteht die vollständige Wiederholung mit 96 Basis- und
121 direkten Testdateien. Dieser Quellnachweis ersetzt weder Releasebuild noch
vollständige native v2-Bedienabnahme.
Aktuell bestehen zusätzlich sieben Pausefälle (echte
Gateway-Verarbeitung beider Modi/Neustart), 38 Dokument-/Exportfälle mit realen
lokalen Dateien, 31 Dokumentrendererfälle, 12 vertrauliche Zuordnungsfälle, 12 tatsächliche Transformationsspurfälle,
8 reversible Entitätenfälle, 11 laufweite Entscheidungsfälle, 14 Runner- und
15 Zweckbindungsfälle. Die Browserprobe der
Dokumentansicht bestätigt Auswahl ohne Entscheidung, explizite Sammelfreigabe,
separaten Export und Reflow bei 390/900 Pixeln mit rein synthetischen Daten.
Das UTF-8-Prüfstandbudget entspricht der bestehenden Zeichenobergrenze;
beim Export werden private Textkörper nicht für alle Dokumente gleichzeitig
gesammelt. Der genaue Dateiname und Fehlergrund bleiben auch nach einem
fehlgeschlagenen Freigabeaufruf und anschließender Statusabfrage sichtbar.
Unicode-Paare bleiben auch an Übertragungsblockgrenzen vollständig. Unbestätigte
Exportaufträge werden nach Ansichts-/Prozessneustart mit derselben Auswahl
wiederentdeckt; eine ausdrückliche Empfangsbestätigung wird getrennt gespeichert.
Die Wiederentdeckung kopiert oder bestätigt nichts automatisch. Bereits bestätigte
Abschlussbelege bleiben auch dann sichtbar, wenn die Antwort auf die Bestätigung
verloren ging; sie sind ausdrücklich historische Belege, keine erneute Prüfung
der heutigen Exportdateien. Nur der nächste offene Auftrag plus Gesamtzahl wird
an die Oberfläche übertragen. Reale Neuprozess- und Renderer-Gegenproben decken
verlorene Antworten und späteren Widerruf ab. Ein ausdrücklicher Verzicht auf
einen unvollständigen Teil-Exportauftrag ist implementiert, ohne ursprünglichen
Auftrag oder vorhandene Dateien zu ändern/löschen. Fertige Exporte bieten nur
Empfangsbestätigung. Der modale Vorschau-/Bestätigungsdialog startet vor seiner
Bestätigung kein I/O. Die native Erstbindung ist inzwischen angeschlossen;
ihre vollständige Zielhost-/Paketabnahme bleibt vor der v2-Freigabe offen.
Fertige neue Exporte lassen sich über ihre gespeicherten Lauf-/Operations-IDs
öffnen; ursprünglicher Zweck, Verzeichnisidentität, Dateimenge und Hashes werden
erneut geprüft. Es wird weder erneut kopiert noch automatisch bestätigt.
Gegenproben weisen veränderte, zusätzliche, fehlende und ausgetauschte Dateien
ab; native Explorer-/Finder-End-to-End-Abnahme bleibt offen. Der echte Sidecar
erhält jetzt feste Dokument-/Exportfehlergründe bis zur Oberfläche.
Im Verlauf ist ein ausdrücklich ausgelöster laufgebundener Abgleich aktueller
Freigaben und historischer Exportbelege implementiert. Unvollständige Aufträge
und offene Empfangsbestätigungen bleiben getrennt; Legacy ohne v2-Manifest ist
unbekannt, fehlende/defekte Prüfstände sind kein Null-Erfolg. Reguläre Abfragen
laden nicht automatisch alle Dokumentjournale. Verspätete Antworten werden
verworfen. Die synthetische Tastatur-/DOM-Probe bestätigt Aufklappen, Legacy-
Anzeige, Fokus und 390-Pixel-Reflow, keine native Paketabnahme.
Priorisierte Hauptaktionen je Lauf und aufklappbare Nebenaktionen sind jetzt
implementiert. Exakte aktuelle Exportabdeckung dedupliziert fertige Teil-Exporte
und prüft Revision/Hash/Zweck, nicht nur die Anzahl historischer Kopien.
Exportvorschau lädt den vollständigen aktuellen Stand nochmals; sie startet
keinen Export. Fehlender Ergebnisordner, ersetztes Verzeichnis und unlesbare
Bindung bleiben unterscheidbar. Der unabhängige Review fand einen P2 bei
überholten Ladesperren nach Zuklappen oder parallelem Ordneröffnen; zwei zunächst
rote Regressionen sind korrigiert. 32 Workspacefälle bestehen. Die synthetische
Browserkette Freigabe → Verlauf → Exportvorschau → Escape sowie 390-Pixel-Reflow
ist geprüft, kein nativer Plattformnachweis. Kein doppelter initialer Ladebutton.
Die P1-Gegenprüfung präzisierte den nötigen nativen Exportbroker: Alle Ziel-I/O
müssen handle-relativ erfolgen; eine gehaltene Lease mit anschließenden Node-
Absolutpfadzugriffen reicht nicht. Sichere macOS-Erstbindung bleibt gesondert
nachzuweisen. Dieser vorausgehende Review war Architekturvorbereitung;
der spätere tatsächliche Anschluss ist unten gesondert belegt.
Der normale Ergebnisordner bleibt auf ausdrücklichen Anwenderwunsch erhalten,
keine ZIP-Umstellung. Der unabhängige Fachreview beschreibt private vollständige
Vorbereitung und native No-replace-Veröffentlichung als begrenzten Lösungsweg.
Ein erster interner nativer Dateisystembaustein war zunächst implementiert,
aber noch nicht an Node, CLI oder Tauri-Befehle angeschlossen. Zwölf echte Windows-
Gegenproben bestehen: handle-relative Anlage, No-replace-Veröffentlichung,
32 konkurrierende Zielanlagen, gesperrter Rootaustausch, falsche/verschobene
Stagebindung und ein Fehler nach tatsächlichem Rename. Der letzte Fall meldet
ausdrücklich einen unklaren Publikationsstatus, keinen behaupteten Nicht-Export.
Der folgende Schnitt ergänzt einen geschlossenen privaten Rückkanal für die
Metadatenbindung exakt ausgewählter Ergebnisordner, native Lifecycle-Barriere
und Korrektur der Sidecar-Start-/Registrierungslücke; kein neuer Exporthelper.
Der interne Transaktionskern bindet Intent/Stage/Parents/Zweck/Dateimenge/Hashes
dauerhaft und gleicht auch vor Verzicht eine mögliche Veröffentlichung ab.
Zwei unabhängig belegte Befunde sind korrigiert: native lesende Recovery mit
Parent-/Namensbindung und atomare vollständige Journalbelege statt halber
Finaldateien. Zwölf Transaktionsregressionen einschließlich zwölf tatsächlicher
Testprozess-Beendigungen bestehen. Kontrollierte private Parent-Rechte und ein
dauerhafter Workspace-Bindungsbaustein sind zusätzlich implementiert: Sieben
Workspacefälle einschließlich vier eigener Prozessbeendigungen prüfen Abbruch
zwischen Intent, Parent-Anlage und Binding; unvollständige Belege erlauben keine
Adoption. Ein Darwin-ACL-Vertragsfehler ist nach unabhängigem Review korrigiert;
die neuen nativen Mac-ACL-Proben bleiben NOT_RUN. Die asynchrone Dokumentsperre
hält jetzt bis zur tatsächlichen Promise-Erledigung (sechs gezielte Gegenproben).
Insgesamt 100 Windows-Rusttests und warning-free Clippy bestehen. Zwei ignorierte
Kindhelfer werden für 16 eigene Prozessbeendigungen von Eltern-Tests aufgerufen,
nicht separat als PASS gezählt. Begrenzter unabhängiger Workspace-Abschlussreview
ohne weiteren belegten P1/P2; keine vollständige App-Recoveryfreigabe.
macOS-/Linux-Code ist noch nicht nativ ausgeführt. Der weitere v2-Schnitt
verwendet jetzt statt des Node-Publishers einen nativen Exportbroker. Picker-
Bootstrap und ursprüngliche Parent-Identitäten bleiben in Einstellungsschema 4
und Operationsschema 5 gebunden. Freigegebene Körper gehen in begrenzten
64-KiB-Blöcken über die private Pipe; nur Native schreibt sie handle-relativ in
Operationsstages und veröffentlicht ohne Ersetzen. Zwei unabhängige P2 des
ersten Anschlusses (Originaltext-Schreiben in einen ausgetauschten Spoolroot,
gemeinsames Inventarlimit durch Körperreste) sind korrigiert und tatsächlich
gegengeprüft. Ein Root-Trennungsfehler nach neuer Konfiguration ist ebenfalls
korrigiert. Beide Zwecke bestehen im echten Node→Pipe→Rust-Dateisystemweg,
einschließlich Lost-Completion/Widerruf/ACK/Abandon, Unicode-Multichunks und
Rootaustausch. 103 Windows-Rusttests, warning-free Clippy, acht Kanal- und
sieben Dokumentbesitzfälle bestehen. Drei ignorierte Rust-Helfer sind keine
separaten Abnahmen. Desktop-Elternbesitz verhindert Freigaberennen nach
Sidecar-Tod, bleibt dann aber bis zum vollständigen App-Neustart konservativ
gesperrt. Sequenzierte Wiederverbindung und vollständige native v2-Pakettests bleiben
offen. Kein Stromausfall-/vollständiger paketierter Abbruchnachweis und kein
unsicherer Kopier-Fallback über Volumegrenzen; Legacy/Cowork bleiben unverändert.
Terminale Dateifehler bleiben durch gebundene private Belege mit Namen und
Grund nach Journalablauf lesbar. Fehlgeschlagene unveröffentlichte Entwürfe
blockieren keine gesunden Prüfstände; sieben echte Gegenproben und unabhängiger
Review bestehen. Einzelne Datei-Wiederholung/Auslassung ist noch nicht umgesetzt.
Zusätzliche synthetische Browserprobe bestätigt zentrale Behandlung,
Auswahl ohne Entscheidung, Original-/Markdown-Vergleich und 1280-/600-Pixel-
Reflow; Auswahlspaltenumbruch korrigiert, keine neue native Grafikabnahme.
Aktuelle vertrauliche Zuordnungen folgen jetzt tatsächlichen Entitätenrevisionen;
zusätzlich bleibt jede neue exportgebundene Zuordnung bei den damaligen ausgewählten
Revisionen/Hashes. Keine Rekonstruktion aus sichtbaren Markern oder mehrdeutigen
Nachnamen. Echte Alias-, Firmenfeld-, Unicode- und Maskierungsgegenproben bestehen.
Die unabhängige Zwei-Dateien-Manipulation (TXT plus angepasstes Digest) wird durch
deterministisches Rendering aus dem gebundenen Objekt abgewiesen. Fehlende private
Zuordnungen löschen keine fertigen Exportbelege oder ACKs. Die neue geschlossene
native Öffnungsaktion überträgt nur IDs; echte gerahmte Sidecar-Gegenproben und
synthetische Browser-Tastaturprobe bestehen, keine native Dateimanagerabnahme.
Veröffentlichungseinträge außerhalb abgelaufener Verarbeitungsjournale erhalten
die Namen fehlender Dokumentkörper; Lesen legt keine falschen Körperbelege an.
Alte unbewiesene Quellen bleiben unbekannt, Roh-Markdown behält seinen Zweck.
Offen bleiben die sichere Kopie der neuen Referenz in den menschlichen Ergebnis-
bereich, Retry/Auslassen einzelner Fehlerdateien und vollständige Verlaufsabnahme.
Neu revalidiert und korrigiert: Gemischte Aufnahme stoppt gültige Dateien nicht
wegen hashloser abgewiesener Geschwister. Ausschließlich abgewiesene Eingaben
behalten Namen mit Endung, Gründe und Zweck getrennt von Dokumentautorität.
Metadaten werden bereits nach dem Aufnahmejournal gespeichert. Die unabhängigen
Crash-/Ablaufgegenbefunde sind mit zuerst roten Tests korrigiert: Recovery,
periodische Bereinigung und direkter Ablaufreader reparieren fehlende Manifeste
vor Journalverlust; widersprüchliche Belege werden nicht überschrieben.
Ein alter Null-Fehlerzähler verdrängt keine belegte Ablehnung. 27 Aufnahme-,
24 Recovery-, 19 Journalfälle sowie echte Gateway-Neustarts beider Zwecke über
alle drei Ablaufwege bestehen. Lokale Fehleransichten überleben Journalablauf,
unvollständige Listen werden nicht als vollständig ausgegeben. Kein Einfluss
auf Coworks Aufnahmevertrag und keine erfundene Freigabe oder Exportautorität.
Stabile Laufaktions-IDs erhalten Tastaturfokus bei Fortschritt; entfallende
Aktionen führen zur Laufüberschrift, nicht aus anderen Ansichten heraus.
Die höfliche Statusregion meldet bedeutsame Phasen/Fehler statt jeden Zähler.
Unabhängige begrenzte Browser-Tastaturgegenprobe besteht; native Accessibility-
und v2-Paketabnahme bleiben offen.
Unabhängige Gegenprüfungen bestätigten korrigierte Alias- und Journalendfehler:
ein fehlender Entscheidungsspiegel wird nur aus einem exakten separat gespeicherten
Commitnachweis rekonstruiert, widersprüchliche Belege sperren die Freigabe.
Eine native Stromausfallgarantie oder Schutz vor gemeinsamem Verlust beider
Kopien ist damit nicht belegt. Nach fehlgeschlagenem Zustandsabgleich sperrt die
Oberfläche weitere Mutationen; Roh-Markdown-Entwürfe bleiben für Vergleich/Kopie
erhalten. Der offene Exportdialog aktualisiert seine Wiederaufnahmeaktionen.
Die Revalidierung anhand offizieller Tauri-, OWASP- und W3C-Kriterien ist im
Migrationsabgleich dokumentiert, ohne pauschale Konformitätszusage.
Aktuelle gezielte Gegenproben: 29 Workspace- und 33 Prüferfälle sowie
57 Service- und 31 Ordnerfälle bestehen. Zwei weitere technische Gegenbefunde
sind korrigiert und unabhängig revalidiert: Das Transportbudget zählt jetzt
Unicode-Artefaktdetails vor dem Aufnahme-Commit; delegierte Starts verbrauchen
sämtliche Katalog-IDs und Ablehnungen, auch bei unklarer Empfangsbestätigung.
Neue Aufnahmen übernehmen keine alten Ablehnungen. Anzeigeinformationen des
gestarteten Laufs bleiben getrennt erhalten.
Die echte Sidecar-Gegenprobe nimmt 201 kleine Testdateien auf und verweigert
deren ungefilterten Start ohne Verlust des Katalogs. Eine separate Browserprobe
bestätigt Grenzhinweis/Startsperre und deren Aufhebung nach Abwahl einer Datei.
52 Windows-Rusttests, Dokumentationsprüfung,
Vorschaugrenzen und gepinnte Schrift-/Lizenzprüfung bestehen ebenfalls.
Pause- und Dokument-/Exportregressionen sind auch im Standalone-Testeingang
eingetragen, den die macOS-Paketworkflows verwenden. Der statische Workflowtest
besteht; neue native macOS-Läufe wurden dadurch nicht ausgeführt.
Eine vorausgehende Browserprobe korrigierte außerdem die zuvor aktiv wirkende
Farbe des deaktivierten Exportbuttons und bestätigt den Fokus auf der
Dokumentüberschrift sowie den wiedergeöffneten Exportbeleg. Bildschirmbeleg:
`tmp/frontend-v2-ui/dokumentfreigabe-v2-export.png` (synthetische Vorschau).
Die aktuelle Browserprobe bestätigt die laufweite Sammelaktion und unveränderte
Texte vor deren Bestätigung, keine automatische Freigabe/Export und Reflow bei
390/1280 Pixeln: `tmp/frontend-v2-ui/dokumententscheidung-laufweit-v2.png`.
Die echte Browserprobe bestätigt zentrale Sammelaktionen, offene Restzeilen,
Original-/Markdown-Vergleich, Reflow und stabile Fokusrückkehr anhand klar
markierter synthetischer Daten. Der kompaktere Kopf und die gemeinsame
Dokument-/Statuszeile lassen mehr Fundstellen sichtbar; vollständige Namen
bleiben im lokalen DOM, Tooltip und ausgewählten Vergleich erhalten.
Die anschließenden 33 Prüferregressionen und die unabhängige begrenzte
Interaktionsgegenprüfung bestehen; Browserreflow bei 1280 und 900 Pixeln
ist ohne horizontalen Seitenüberlauf geprüft.
Der sichtbare Verlauf aktualisiert Laufzeilen
ohne Verlust aufgeklappter Dateiprobleme; sequenzierte Backend-Ereignisse
bleiben ein eigener offener Schritt.

Die Veröffentlichungsgates sind **nicht grün**: Der releasegebundene Build
stoppt an `BUNDLED_PLUGIN_SOURCE_COMMIT_INVALID` für den uncommittierten
Arbeitsstand; die ZIP-Prüfung findet kein neu gebautes RC158-Pluginarchiv.
Diese Herkunfts-/Paketprüfungen werden nicht umgangen. Nichts aus der
v2-Migration wurde committed, gepusht oder veröffentlicht.
Die folgenden Releaseangaben betreffen unverändert die veröffentlichten Pakete,
nicht die v2-Migration.

## Veröffentlichter Stand

Der beauftragte Standalone-Vorabrelease für Windows x64 sowie macOS Intel/Apple
Silicon ist aus Quellcommit `f4caf948bde39dbebe8fe359235c3be84f189e5d` auf main
und als [RC158-Prerelease](https://github.com/renepuhlmannarbeit/msg_gbh_DataSecure/releases/tag/v3.2.0-rc158)
verfügbar. DS-106–109 und die revalidierten Diagnose-/Lesekorrekturen sind
enthalten. Fünf Pakete plus fünf Prüfsummendateien sind gegen ihre GitHub-
Digests geprüft. Linux bleibt RC157, Cowork bleibt RC151.

Die bestätigten Diagnose-/Leselücken sind mit gehaltenen,
begrenzten I/O-Grenzen und Gegenproben korrigiert. Der unabhängige Gegenreview
führte zu weiteren Cache-, Kollisions-, FIFO- und Identitätskorrekturen.
Die frische SARIF-Gegenprüfung am Commit `b88c31b` bestätigte fünf weitere
Restlücken bei Status-Buildwrites, drei Readern und Preview-Löschbindung.
Sie sind korrigiert; neue exakte 64-Bit-, kohärente Austausch- und echte
Dateisystem-ABA-Regressionen bestehen. Zwei unabhängige Abschlussreviews
fanden in diesem begrenzten Umfang keine verbleibenden reproduzierbaren P1/P2.
Am finalen Commit bestehen 195 Produkttestdateien, 49 Windows-Rusttests,
warning-free Clippy, Dokumentation, sauberer Build und strenge Claude-CLI-
Validierung. Windows PKG-04 bestätigt zwei bytegleiche saubere Bauten samt
paketiertem Review-/Neustartworkflow; beide Mac-Architekturen bestätigen ZIP,
DMG, native Haupt-/Prüfseitenladung und erfolgreiche IPC. Frische Gitleaks-,
JavaScript-/native Windows-CodeQL- und Pflicht-CI-Gates bestehen ebenfalls.
Ursachen, Archivhashes und eng begrenzter Nachweisumfang stehen im
[Releasevertrag](../RELEASE.md#rc158--standalone-windows-sowie-macos-zip-und-zusätzlich-dmg).
Native Fenster-Smokes sind keine bediente GUI-Abnahme; Mac Developer-ID,
Notarisierung und neue menschliche Spezialabnahmen bleiben getrennt offen.

Der frühere Standalone RC157 bleibt im
[Vorabrelease](https://github.com/renepuhlmannarbeit/msg_gbh_DataSecure/releases/tag/v3.2.0-rc157)
aus Quellcommit `111737d28021b6989ffe8d563b58daa9cbae610f` verfügbar:
Windows x64, Linux x64 glibc sowie macOS Intel und Apple Silicon mit ZIP und
zusätzlichem DMG. Alle vier nativen Zielplattformprüfungen bestehen, einschließlich
der geladenen integrierten Prüfseite. Die zwölf Release-Assets stimmen mit den
lokalen Paketen und Prüfsummendateien überein; Nachweise und Hashes stehen im
[Releasevertrag](../RELEASE.md#rc157--standalone-auf-allen-zielplattformen).
Der RC157-Windows-Anwenderlauf `3d6b69b7` einschließlich lokaler Prüfung und
Stapelverarbeitung ist ausdrücklich bestanden: 140 Ergebnisse, 140 Dateizuordnungen
und eine vertrauliche Identitäts-TXT mit 140/140 erfassten Ergebnissen.
Der abschließende Einzeldokument-Reviewfix ist im finalen Neubau separat geprüft;
dieser ist nicht bytegleich mit dem vorherigen Anwender-Test-ZIP.
Coworks veröffentlichte Pakete und eigener Reviewadapter bleiben unverändert.
Die benannten Mac-/Linux-Bedien-, Accessibility- und formalen Spezialabnahmen
werden dadurch nicht pauschal als bestanden behauptet.

## Nachbesserung vom 05.10.2026 (in RC158 veröffentlicht)

Die folgenden lokalen Engineering-Zwischenstände dokumentieren ihre damaligen
Prüfschnitte; die abschließende Releasebindung und neuen Gates stehen oben.

DS-109 / BL-010.52 setzt die erneut fachlich revalidierte Architekturverbesserung
ohne MVC-Neubau um: gebundene Gesprächsnamen statt unbemerkter Freigabe,
konservative OCR-/Malreihenfolgenprüfung, gestreamte laufweite Identitätsdatei
mit ehrlichen Warnungen und Ausgabeheader, eng erkannte OS-Begleitdateien,
geschlossene Fehler-/DTO-Verträge, stabile History-Zeilen und native Start-/
Öffnungsdiagnose. Konkrete Rollen-/Abteilungssuffixe und der neue native
Identitätsöffnungsvertrag wurden im abschließenden Gegenreview zusätzlich
korrigiert. Gezielte Publikations-, Paketkonverter- und Rust-Regressionen sind
geprüft. Der vollständige lokale Produktschnitt mit 194 Testdateien, 45 Rusttests
und Clippy, 41 echten Windows-Konvertierungsgruppen sowie dem endgültigen
Windows-Engineering-Paketworkflow und nativen Start ist bestanden. Die
Wiederaufnahme konkreter Startfehler erfolgt nur ausdrücklich nach lokaler
Ursachenbehebung und höchstens bis zum dritten gleichen Fehlschlag;
Sicherheitsgrenzen bleiben davon ausgeschlossen. Hash, tatsächlicher
Nachweisumfang und der mangels sauberem Quellcommit verweigerte
veröffentlichungsgebundene Cowork-Build stehen in der Evidence-Matrix.
Neue native Mac-Gerätebedienung und unabhängige Inhaltsqualitätsmetriken
bleiben ausdrücklich getrennt offen. Der damalige lokale Auftrag erzeugte
noch kein Release; die anschließende Veröffentlichung ist oben separat gebunden.

DS-106 / BL-010.46 ergänzt für Standalone die ausdrückliche Prüfwahl
**Als Unternehmen anonymisieren**. Die tatsächliche Ersetzung und die
vertrauliche Zuordnung verwenden Unternehmens- statt Personenpseudonyme.
Eine Entscheidung über dieselbe vollständige Schreibweise wird für offene und
folgende Prüfungen desselben Laufs wiederverwendet, auch nach Neustart. Neue
Läufe und bereits fertig veröffentlichte Ergebnisse bleiben davon getrennt.
Die private Entscheidungstabelle enthält authentifizierte, lauf-/Seed-/Policy-
gebundene HMAC-Schlüssel statt Rohschreibweisen. Coworks Reviewadapter erhält
keine neue Unternehmensaktion oder laufweite Entscheidungstabelle.

Der reale RC157-PDF-Lauf `5e50a0b0` erreichte 9/10 Ergebnisse. Die fehlende
Dateiliste war ein eigener Fehler der Hauptfenster-Capability für
`get_run_failures`; sie ist lokal korrigiert. Nicht verarbeitete Dateien werden
mit vollständigem Namen einschließlich Endung, Fehlercode, Erklärung und
nächstem Schritt angezeigt. Der separate Verarbeitungsstopp
`AMBIGUITY_REVIEW_REQUIRED` ist reproduziert: Die Restprüfung überbrückte einen
bereits ersetzten Platzhalter mit Leerzeichen und erzeugte eine nicht bindbare
Namenshypothese. Literal-Fundstellen erhalten jetzt koordinatentreue Grenzen;
die unabhängige Restprüfung und die exakte lokale Freigabebindung bleiben aktiv.
Mit unverändertem installierten Konverter und neuem Privacy-Code erreicht die
konkrete PDF vier exakt gebundene Prüfkandidaten statt des vorherigen Stopps.
Der gemeldete Windows-Komplettausfall bei einer Kollegin ist ohne ihre Diagnose
noch nicht ursächlich zugeordnet.

Der reale Markdown-Lauf `8676f0ca` dient als Gegenprobe für PDF-Grafikreste.
Die lokale Extraktion lässt reine nicht decodierbare Symbolruns mit einem
ehrlichen Grafikhinweis aus; lesbare Texte, Zahlen, Tabellen und Formeln bleiben
erhalten. Zusätzlicher Raster-OCR wird nur bei geometrisch vollständig durch
beibehaltenen nativen Text belegten, exakt gleichen Wörtern und sicherer
PDF-Malreihenfolge unterdrückt. Bild-only-Text und
unbekannte Geometrie bleiben erhalten; Grafiknamen und Bildbeschreibungen
werden nicht erfunden. Geometrisch belegte Textgrenzen trennen zuvor angeklebte
Seitenzahlen. Diese Änderungen sind lokale Entwicklung, keine nachträgliche
Abnahme oder Veröffentlichung des RC157-Pakets.
E0 bestanden: kanonische CI-Suite mit 72 Basis- und 61 weiteren Testdateien,
38 reale paketierte Konvertierungsgruppen, 11 PDF-Layoutfälle sowie zusätzliche
Review-/Journal-/Captureprüfungen und gezieltes Gegenreview. BL-010.46 ist
technisch erledigt; der ungeklärte Kolleginnen-Befund bleibt gesondert unter
BL-010.47 offen. Für diesen früheren Prüfschnitt wurde noch kein neuer
Paketbau oder neuer Zielhostnachweis behauptet; der nachfolgende DS-107-Schnitt
erweitert und korrigiert diese begrenzte Evidenz.

## Technischer Gegenreview und Umsetzung DS-107 vom 05.10.2026

BL-010.48 schließt die dabei gefundenen echten Integrationslücken: Die
Unternehmenswahl wird jetzt vom privaten Desktop-IPC akzeptiert und bis zur
typisierten Veröffentlichung geprüft. Standalone begrenzt den Prüfdialog auf
Windows/macOS/Linux einheitlich auf 5.000 Fundstellen. Broker und Oberfläche
kennen laufgebundene Vorbereitung, Publikation, First-Draft-Fehler,
Wiederholung und Exportreparatur; ein noch lebender Worker wird nicht doppelt
gestartet. Startfehler erklären fehlende Komponenten, verweigerte Ausführung
oder falsche Architektur und nennen die dafür vorgemerkten Dateien.

Rust begrenzt die gesamte Anfrage einschließlich Sperre, Prozessstart und
Schreiben. Normales natives Schließen und Testschließen verwenden denselben
unabhängigen, begrenzten Sidecar-Shutdown. Dateifehler bleiben auch ohne
erfolgreiche Zuordnungsausgabe sichtbar. Aufnahmefehler nennen die betroffenen
relativen Dateinamen und nächsten Schritte; nicht gestartete Dateien werden
von tatsächlich gestoppten Dateien unterschieden.

Tests prüfen zusätzlich den echten Sidecar-/Reviewworker-/Broker-Weg mit
serialisierter Unternehmensentscheidung, First-Draft-Fault und Wiederholung,
ungültiger Antwort sowie Vertagen/Fortsetzen. Native Review-Smokes verlangen
eine erfolgreiche `get_review_session`-Antwort; Requestbeginn und bloße
Seitenladung reichen nicht. Nicht ausführbare Plattformfälle zählen als Skip,
Browserfixtures ausdrücklich nur als UI-/Accessibility-Nachweis.

Der lokale Windows-Engineering-Bau entsteht separat mit
`--engineering-directory`; bestehende RC157-Releasearchive bleiben erhalten.
Neue native macOS-Gerätebedienung und Publisher-Signierung/Notarisierung sind
damit nicht belegt. Der Windows-Komplettausfall der Kollegin bleibt ohne
gerätebezogene Diagnose oder reproduzierbare Gegenprobe ursächlich offen
(BL-010.47). Das bedeutet nicht, dass bereits bestandene Anwenderläufe erneut
ungetestet sind. Test- und Paketbindung dieses Schnitts stehen in der
Evidence-Matrix; kein Push oder Release wird daraus abgeleitet.

## Mehrdimensionale Revalidierung und Umsetzung DS-108 vom 05.10.2026

Die bestätigten Befunde des erneuten technischen Audits sind lokal korrigiert
und nochmals unabhängig aus Privacy-, Native-/Lifecycle- und Testgate-Sicht
gegengeprüft. BL-010.49 ist technisch E0 erledigt; das ist keine Freigabe eines
neuen Releases oder eine Behauptung vollständiger Zielgerätebedienung.

Quelltext darf sich weder mit beliebigen Klammerlabels noch mit typisierten
HMAC-/numerischen Markern still als bereits anonymisiert ausgeben. Übernommene
variable Quellmarker benötigen eine exakt gebundene lokale Entscheidung;
tatsächlich neu erzeugte Pseudonyme werden davon unterschieden. Ganze
Zugangsdatenzellen bleiben auch mit Markern und in einspaltigen Tabellen geschützt.
Standalone verwendet durchgehend das angekündigte 5.000er-Prüfbudget, während
Coworks Reviewvertrag und 1.000er-Budget getrennt bleiben.

Der Reviewrenderer verwirft veraltete Antworten und führt genau einen Polltimer.
Verlorene Bestätigungen werden als unklar behandelt und durch Statusabgleich
aufgelöst, nicht durch automatische erneute Entscheidungen. Fortsetzungsfehler
behalten Ursache und gebundene Dateinamen. Native Fensterschließung bindet die
tatsächlich ausgelieferte Review-ID. Prozessstarts werden vor dem OS-Aufruf
registriert; auch wiederholtes Quit kann die Shutdown-Reconciliation nicht
überspringen oder deren Fehlercode durch Erfolg ersetzen. POSIX hält die
Prozessgruppen-Eigentümerschaft bis nach der terminalen Gruppenbereinigung.
Die Aufnahme erhält eine eigene endliche Fünf-Minuten-Frist mit ehrlichem
Zeit-Heartbeat; innere Windows-Konverterstartursachen bleiben unterscheidbar.

Die Produktsuite besteht mit 136 Testdateien (75 Basis + 61 direkte), die
gezielten Rust-Prüfungen mit 39 Tests und strengem Clippy. Reale Windows-
Konvertierung, vier positive POSIX-Cancellation-Gegenproben und zwei wirksame
Mutanten auf WSL/Linux, Renderer-Fault-Injection und vollständige Paketinventare
sind separat nachgewiesen. Die Testdetails und ihre Grenzen stehen in der
[Evidence-Matrix](BACKLOG_EVIDENCE_MATRIX.md#ds-108--abschließender-lokaler-revalidierungsnachweis).

Der finale isolierte Windows-Engineering-Kandidat ist
`dist/engineering-ds108-final-20261005/DataSecure-Standalone-3.2.0-rc157-windows-x64.zip`,
589 Einträge, 110386747 Bytes, SHA-256
`d4dcd06ae001564301d9e7a205aaf1656f5e423c8d9ad17f7583828247625aba`.
Paketverifier und echter paketierter Sidecar-/Worker-Gesamtweg bestehen:
6.001 Fundstellen über mehrere Gruppen, Personen-/Unternehmensentscheidungen,
Verschieben, Neustart, laufweite Übernahme, automatische Folgegruppe, vollständige
Ausgabeprüfung und exakter Fehlerdateiname. Der native Windows-Start prüft
Haupt-/Prüfseitenladung und korrelierte erfolgreiche IPC, nicht menschliche
Reviewentscheidungen. Start: 2540,399 ms; Windows 10.0.26200.0 x64,
WebView2 154.0.4258.53 (machine), zehn zugeordnete Prozesse, keine TCP-Listener
oder UDP-Endpunkte im Messfenster; Exit 0 und 911 test-eigene Einträge bereinigt.

BL-010.50 bleibt offen für die bediente Gesamtprüfung genau des neuen Pakets
auf Windows sowie beiden Mac-Architekturen. WSL-Supervisorlaufzeit ist kein
macOS-Abbruchnachweis; native Seitenladung ist keine Bedienabnahme. Die
ausführbare Kampagne bindet den extrahierten Dateibaum vor beiden Starts und
vor PASS an sämtliche Archivbytes und verlangt echte Bedienattestation.
BL-010.51 sammelt gezielte Weiterentwicklung aus offiziellen Methodenquellen:
unabhängig annotierte Erkennungs-/Fehlanonymisierungsmetriken, reproduzierbare
modellbasierte Zustandsfolgen und spätere Buildherkunft. Die aktuelle Architektur
wird stabilisiert, nicht durch Cloudverarbeitung oder eine neue NLP-Pflicht
ersetzt. Keine Originale oder vorhandenen Anwenderläufe wurden verändert;
kein Commit, Push, Tag oder Release wurde aus diesem lokalen Auftrag abgeleitet.

### Lokale Qualitätsmessung vom 06.10.2026 (BL-050.5/6)

Die E0-Messinfrastruktur ist umgesetzt: unabhängige synthetische Referenzen,
60 logische Fälle/72 Format-/OCR-Varianten und 23 Gegenregressionen für den
Auswerter und das fundstellengebundene synthetische Review. Echte lokale
Windows-Standalone-Runtimeprojektionen führen beide Zwecke mit produktiven
Konvertern/OCR und verifizierten Publikationen aus. Berichte trennen Extraktion,
unveröffentlichten Einpass-Core-Entwurf und tatsächliche finale Ausgabe; konkrete
Dateinamen mit Endung, Positionen und lokale Quell-/Ausgabe-Gegenproben sind enthalten.
Das Verfahren steht in [DETECTOR_BENCHMARK](../DETECTOR_BENCHMARK.md).

Die Qualität ist nicht pauschal bestanden: Service Level, Fail Closed und
Synthetischer Härtetest wurden in synthetischen Entwicklungsdateien tatsächlich
als Personen ersetzt. Hinzu kommen separat ausgewiesene OCR-Veränderungen.
Im abschließenden lokalen 72-Dateien-Lauf wurden alle 72 Ergebnisse veröffentlicht,
darunter neun zunächst vertagte Dokumente nach insgesamt fünf synthetischen
Prüfentscheidungen. Der unabhängige Endvergleich fand zwei unverändert gebliebene
Firmenvorkommen in CSV/XLSX (BL-050.7), 226 verlorene Fachanker und neun durch OCR
veränderte Identitätsvorkommen. Bekannte Personen-/E-Mail-/Telefonreste wurden in
diesem begrenzten Referenzvergleich nicht gefunden; das ist keine allgemeine Zusage.
Referenz-SHA-256: `827de027174f5447dc0a3358510f812e3adbec922d0244233e0ed34676b00bda`.
Der Quelllauf und Gegenprüfungsdateien liegen lokal unter
`dist/quality-acceptance-20261006`; der Benchmark endet wegen dieser Befunde korrekt
mit Exitcode 1. Die 197-Dateien-Produktsuite, gezielte 23 Qualitätsregressionen,
Docs-/Link-/Versionsprüfungen, strenge lokale Claude-CLI-Strukturprüfung und
`git diff --check` bestehen. ZIP-Verifikation dieses Auftrags ist ohne erzeugtes
neues Paket nicht durchführbar; ein alter Pakettest wird nicht als neuer Nachweis benutzt.
BL-050.6 enthält die noch offene Produktkorrektur, BL-010.51 bleibt für unabhängige
menschliche Referenzprüfungen, Ausbau der Klassen und weitere Methoden offen.
Keine reale personenbezogene Quelle wurde verwendet. Native Mac-Ausführung und
exaktes Releasepaket dieses Benchmarks sind NOT_RUN; technische Reviewantworten
sind keine menschliche Abnahme. Normaler Paketbau verweigert hier den uncommitteten
Arbeitsbaum (`BUNDLED_PLUGIN_SOURCE_COMMIT_INVALID`); die Herkunftssperre bleibt
unverändert. Kein neues Paket, Push oder Prerelease aus diesem Messauftrag.

### Lokale Standalone-Qualitätskorrektur vom 06.10.2026 (unveröffentlicht)

BL-050.6/7 korrigiert die unsichere Personenbindung von Überschriften und
neutralen Tabellenzellen: vor der Aliasregistrierung steht eine exakte lokale
Personen-/Firmen-/Beibehalten-Entscheidung. Die Erkennung arbeitet regelbasiert;
der Lauf registriert erkannte Schreibweisen und ihre Pseudonyme in einer lokalen
Identitätszuordnung. Das ist kein KI-Modelltraining. Explizite Namen, echte Credentials und rechtlich erkannte
Unternehmen mit abweichendem horizontalem Whitespace bleiben streng geschützt.
Überlappende Hypothesen werden als disjunkte Quellbereiche geprüft. Folgeprüfungen
binden Entscheidungen an unveränderte Quellkoordinaten, auch wenn zuvor entschiedene
Firmen die Fundstellennummern verschieben. Dokumentwechsel und ein gespeicherter
Neustart sind durch tatsächliche Publikationsgegenfälle geprüft; der Cowork-Weg
erhält weder die erweiterten Standalone-Hypothesen noch neue Berechtigungen.

Die stabile Windows-Nicht-OCR-Messung veröffentlicht alle 40 Ausgaben. Der finale
Referenzvergleich findet keine bekannten Restangaben und keine verlorenen
Fachanker. Die damalige Referenz wertet drei entfernte Anreden „Frau“ als
Wortverluste; die unten dokumentierte Gegenprüfung bestätigt stattdessen die
bestehende, personengebundene DS-012-Entfernung. Der alte Bericht bleibt unverändert.
Bericht/Gegenprüfungen:
`dist/quality-final-native-20261006`. Dies ist ausdrücklich kein 72-Dateien-/OCR-
oder native Mac-Nachweis; der weiterhin überredigierende Einpass-Core-Entwurf
ist nicht die Standalone-Publikation. BL-050.7 ist für diese E0-Gegenfälle erledigt,
BL-050.6 bleibt für verbleibende Inhalts-/OCR-Qualität in Arbeit.

Die abschließende Messung aller 72 Varianten liegt unter
`dist/quality-final-all-formats-20261006`: alle Eingaben konvertiert, neun Ausgaben
veröffentlicht und 63 im gemeinsamen Prüfblock vertagt. Fünf OCR-bedingte
Fundstellen waren aus der unabhängigen synthetischen Referenz nicht eindeutig
entscheidbar; der Harness gibt deshalb nicht pauschal frei. Neun veränderte
sensible OCR-Vorkommen und zwölf sachliche Wortverluste bei der Extraktion
bleiben offen. Die 63 nicht veröffentlichten Ausgaben sind unbewertet, nicht
fehlerfrei. Die erfassten 197 Entscheidungen zählen gebundene Vorkommen,
nicht menschliche Klicks. Beide Messungen enden ohne fatalen Laufzeitfehler,
aber mit Exit 1 wegen Teilumfang beziehungsweise offener Qualitätsbefunde.

Übernommener OCR-Kontakttext erhält im lokalen Markdown und Extraktionsvertrag
`OCR_CONTACT_VALUES_UNVERIFIED` mit Seite/Bild und OCR-Zeilenhinweisen sowie
fehlender/niedriger Wortkonfidenz. Hohe Konfidenz beweist keine exakte Erkennung;
Text wird nicht geraten, repariert oder still verworfen. Unbekannte OCR-Fehler
bleiben möglich. Runtime-/Auswerterhashes werden vor der Messung gebunden und
nachher verglichen. Das synthetische Engineering-Gate `gate:quality` verweigert
unvollständige/veraltete Berichte und offene Befunde, ersetzt aber keine menschliche
oder rechtliche Abnahme. Die ausführbaren Qualitätsprüfungen umfassen nun 35
Auswerter-/Review-/Publikationsgegenfälle. Das breite `test:product` besteht mit
79 Basis- und 119 direkten Testdateien (198 insgesamt); die abschließende
Funddatei-Vollständigkeitsprüfung des Qualitätsgates besteht zusätzlich im
fokussierten Berichtstest. Docs-/Link-/Versionsprüfungen, lokale CLI-Strukturprüfung
und `git diff --check` sind grün. Grüne Funktionstests ersetzen nicht das weiterhin
rote inhaltliche Qualitätsgate. Native Windows-Konverter/OCR-Gegenfälle wurden
separat ausgeführt, keine neue native Mac- oder menschliche Referenzabnahme.
Build und neues ZIP sind weiterhin durch den uncommitteten Quellbaum begrenzt;
die Herkunftssperre wird nicht umgangen. Kein Push/Prerelease in diesem Auftrag.

### OCR-/Anreden-Gegenprüfung vom 06.10.2026 (unveröffentlicht)

Die drei Folgepunkte sind umgesetzt und gemessen. Die fünf unbekannten OCR-
Überschriften mit verlorenen Umlauten werden durch begrenzte Zeilenneusegmentierung
aus unveränderten Originalpixeln korrekt gelesen. Keine Referenzwörter oder
Kontaktwerte wurden in die Produktion übernommen. Pro Seite gelten höchstens
32 Zusatzdurchläufe, 200.000 Pixel je Crop und zwei Millionen Crop-Pixel insgesamt;
die bestehenden Supervisor-Zeit-/Abbruchgrenzen bleiben wirksam. Native PDF-
Maskengeometrie wird nicht verändert.

Die Vollmessung verwarf eine Zwischenlösung: zwei übereinstimmende E-Mail-Crops
sind kein Genauigkeitsbeweis; ihre automatische Auswahl erhöhte die Fehlerzahl
von neun auf sechzehn. Kontaktwerte behalten deshalb immer die ursprüngliche
Seitenlesart. Abweichende Zusatzlesarten ergeben ausschließlich einen lokalen
Qualitätshinweis mit Seite/Zeile und ohne Rohwerte in Diagnosemeldungen. Ein
weiterer Gegenreview fand inkonsistente Wort-/Zeilenmetadaten als Randfall;
fehlende Wortpositionen werden nun abgelehnt und Kontaktzeilen grundsätzlich
ohne Rekonstruktion übernommen. Der originale Gegenfall ist bytegleich und
startet keine Crops oder Zusatz-OCR; neun gezielte OCR-Unit-Verträge bestehen.

Die Entfernung der Anrede „Frau“ vor einer Person ist kein Produktfehler,
sondern die bestehende DS-012-Regel gegen erhaltene Geschlechtsmerkmale.
Die unabhängige Referenz kennzeichnet nun nur exakte personengebundene
Anredenspannen. Akademische Titel, freie Anredenwörter und Sachinhalte bleiben
erhaltungspflichtig; bei der Extraktion selbst ist auch eine verlorene Anrede ein
Befund. Ein unabhängiger Gegenreview fand eine weitere Auswerterlücke: Verlust
nur im Privacy-Eingang wurde nicht getrennt bewertet. Beide Extraktionswege und
die genaue Bindung der Ausnahme werden nun regressionsgeprüft; die ursprünglichen
Gegenbeispiele sperren korrekt, erlaubte DS-012-Entfernung bleibt zulässig.

Die stabile 72-Varianten-Messung `dist/quality-contact-invariant-final-20261006` bestätigt
72 konvertierte und nach synthetischer lokaler Prüfung veröffentlichte Ausgaben,
202 gebundene Vorkommensentscheidungen, keine unbekannten Reviewhypothesen,
keinen fatalen Laufzeitfehler und bestätigtes Workerende. Referenz-SHA-256:
`f841d0c73e1d1fca4ed999196373208c316f8d695fefda326f8deff9bb891b0f`.
Keine bekannten finalen Identitätsreste, keine verlorenen Fachanker oder
Sachwörter; sieben gezielte Anredenentfernungen sind separat gezählt. Sachliche
Extraktionswortverluste sinken von zwölf auf null. Neun OCR-veränderte E-Mails
bleiben offen: `gate:quality` verweigert die Freigabe mit `QUALITY_FINDINGS_OPEN`.
63 Privacy-Extraktionen wurden tatsächlich erfasst; neun automatisch
veröffentlichte Varianten sind ausdrücklich als Markdown-Fallback ausgewiesen,
nicht als beobachteter zweiter Extraktionsweg. Der fehlgeschlagene 16-E-Mail-
Zwischenbericht bleibt als Gegenbeleg erhalten, alte Messungen werden nicht umgeschrieben.

52 fokussierte Qualitätsgegenfälle und 46 echte Windows-Konvertergruppen bestehen.
Das erneut ausgeführte Produktgate besteht mit 80 Basis- und 119 direkten
Testdateien (199 insgesamt); der letzte Metadatenrandfall ist zusätzlich im
abschließenden fokussierten Lauf abgesichert. Docs-/Link-/Versionsprüfungen,
strenge lokale CLI-Strukturprüfung und `git diff --check` bestehen.
Zwei unabhängige technische Gegenreviews haben die
Korrekturen geprüft, ersetzen aber keine menschliche Referenz-Doppelprüfung.
Native Mac-Ausführung und exakte Releasepaketbindung dieses Stands bleiben
NOT_RUN; Quelländerungen sind plattformgemeinsam, kein neuer Plattformnachweis.
Kein Commit/Push/Tag/Prerelease; der normale Paketbau bleibt bei uncommitteter
Herkunft korrekt gesperrt. BL-050.6 bleibt für OCR-Genauigkeit und unabhängige
inhaltliche Abnahme in Arbeit, nicht wegen der erforderlichen Anredenentfernung.

### Vorangestellte OCR-Kontaktprüfung vom 06.10.2026 (unveröffentlicht)

Nach zusätzlicher geometrischer Gegenprüfung bleibt automatisches Raten von
E-Mail-Zeichen verworfen: 13 zusätzliche Crop-Strategien korrigieren nicht
zuverlässig die neun Rohfehler und verschlechtern teilweise korrekte Kontakte.
Die bestehende Standalone-Prüfseite fragt deshalb exakte übernommene OCR-
Kontaktstellen vor Personenreservierung und Privacy-Analyse ab. Bestätigen und
ausdrückliches Korrigieren sind eigene geschlossene Aktionen; Quelle, Seite,
OCR-Zeile und UTF-16-Spannen bleiben gebunden. Danach folgen normale
Anonymisierung, Entitätsentscheidung und unabhängige Restprüfung im selben
Fenster. Ohne das zusätzliche ausdrückliche OCR-Kontakt-Opt-in bleiben reine
Konvertierung und Originale unverändert; das Opt-in ist nachfolgend beschrieben.

Vollständige Kontaktentscheidungen werden atomar, fsync-/readback-geprüft und
HMAC-authentifiziert in privaten `.ocrreview`-Arbeitsartefakten gespeichert.
Lauf/Seed, Snapshot, komplette Extraktion, Policy/Pseudonymvertrag und genaue
Spannen gehören zur Bindung. Fremde/manipulierte oder geänderte Daten stoppen
mit festem Fehlercode und Dateihinweis; kein stiller Korrekturtransfer zwischen
gleichen OCR-Schreibweisen, neuen Läufen oder geänderten Quellen. Journal,
Diagnose, Hauptansicht und Ergebnisordner erhalten keine Korrektur-Rohwerte.
400 Kontaktstellen je Dokument und 256 Zeichen je Korrektur halten die Antwort
unter 900 KiB; das allgemeine IPC- und separate Entitätsbudget werden nicht erhöht.
Coworks Formate und Werkzeuge bleiben unverändert.

#### Weiterer lokaler Lösungsreview: Bildprüfung und Markdown-Opt-in

Der Engineeringstand vom 06.10.2026 zeigt eindeutig gebundene
Original-Rasterausschnitte unmittelbar in der privaten Kontaktprüfung. PDF-
Ausschnitte stammen aus der tatsächlich lokal gerenderten Seite. Unmodifizierte
gesamte OCR-Fassung, eindeutige Zeile und gültige Geometrie sind Voraussetzung;
Hybrid-Filterung oder wiederholte Zeilen führen zum sichtbaren Originaldatei-
Fallback. Keine Pixel in Markdown, Journal, Diagnose, Hauptansicht oder Cowork.
Neue private Records binden Zweck und Bilddigest statt Bildbytes.

Reine Konvertierung kann nun ausdrücklich **OCR-Kontaktwerte vor dem Markdown-
Export lokal prüfen** aktivieren (standardmäßig aus). Verschieben/Neustart und
lokale Veröffentlichung sind technisch gegengeprüft; Namen bleiben erhalten,
keine Privacy-Analyse/Pseudonyme. Der Review korrigierte echte localFinalize-
Journal- und Hybrid-Crop-Gegenbeispiele. Die 203 Produkttestdateien, 47 echten
Windows-Konvertergruppen und 50 Windows-Rusttests bestehen; frontend- und
private-IPC-Gegenfälle sind zusätzlich gezielt geprüft. Die neue Engineering-
Paketbindung ist nachstehend getrennt dokumentiert; keine Veröffentlichung
oder behauptete menschliche Bedienabnahme dieses Stands.

Ein getrenntes 104-Varianten-Engineeringexperiment misst Tesseract-Zeichen-
alternativen, 1×/1,5×/2× Kontakt-Crops und gepinntes PaddleOCR/ONNX. Paddle behebt
im alten Protokoll neun E-Mail-Zeilen, verschlechtert jedoch zuvor richtige neue
Kontaktzeilen. Kein automatischer Wechsel, keine neue Produktabhängigkeit oder
ungefragte Korrektur. V4-Messung, Lizenzen, Referenz-/Runtimebindung und Grenzen
stehen in [DETECTOR_BENCHMARK](../DETECTOR_BENCHMARK.md).
Ein weiterer begrenzter Versuch rendert Kontaktregionen erneut aus originalen
PDF-Bytes: fünf ausgewählte native Kontaktzeilen verbessern sich bei Skalierung
2/3/4 nicht; acht Scan-Kontaktzeilen verschlechtern sich bei 3/4 von acht auf fünf
exakte Zeilen. Das ist keine Vollabdeckungsmessung und keine Änderung der
nativen PDF-Textextraktion. Keine automatische Auflösungsaktivierung.
Die frische produktive 72-Varianten-Messung enthält weiterhin neun rohe OCR-
Abweichungen; nach expliziter synthetischer Referenzkorrektur sind die finalen
Ergebnisse korrekt im bekannten Referenzumfang. Qualitätsgate bleibt rot,
BL-050.6 und die neue menschliche native Bedienabnahme bleiben offen.
Main/Releases sind unverändert.

Der Nutzer hat anschließend den separaten Engineering-Checkpoint und einen
weiteren Windows-/macOS-Intel-/Apple-Silicon-Paketlauf ausdrücklich beauftragt.
Die Paketprüfung ist um exakte Originalpixel, Kontaktkorrektur, Verschieben/
Neustart und Veröffentlichung auch im Markdown-Opt-in ergänzt. Das frühere
Herkunftsgate `BUNDLED_PLUGIN_SOURCE_COMMIT_INVALID` wird nicht umgangen: Erst
committen, dann aus einem sauberen Checkout bauen. Main und Releases bleiben
unverändert. Produktcheckpoint: `6faee97d527a6a7bb6d5f010647ea5bcb6bed2ca`;
verschärfte vollständige Ausgabeprüfung: `3ee1e1cceddac90144a7d8be224b69aa63b00d4f`,
jeweils nur auf `codex/ocr-contact-native-revalidation-20261006`.

Der saubere Windows-Checkout von `3ee1e1c` besteht Produktbuild, Plugin-ZIP und
strukturelle CLI-Prüfung. Die frische 203-Dateien-Produktsuite, alle 47 echten
Windows-Konvertergruppen und 50 Rusttests/Clippy bestehen. Exaktes Engineering-
Standalone-ZIP: SHA-256
`bbfe97a9ab47add34a0955b0a33daa971a4e0e38d3dfa10b106d6baf1c6a63f7`.
Tatsächlicher paketierter Privat-IPC-Pfad prüft Originalpixel, verschiedene
E-Mail-/Telefonkorrekturen, zwei Dokumente, Verschieben/Neustart, nachfolgende
Entitätsprüfung und vollständige separate Ausgaben für Anonymisierung und
Markdown-Opt-in. Zusammengeführte, doppelte und ergänzte Dokumente werden als
Testgegenbeispiele abgewiesen. Wiederholte ZIP-Assemblierung aus demselben
kompilierten Executable ist bytegleich, kein unabhängiger Compiler-Doppelbau.

Das exakte Windows-ZIP startet Haupt- und Prüffenster mit erfolgreichen IPC-
Antworten im eigenen nativen Profil: 1627,15 ms, 3.731.456 Byte Shell, null
beobachtete TCP-Listener/UDP-Endpunkte. Kein nativer Reviewklick oder Nachweis
der sichtbaren Pixelanzeige. Eine operatorgeführte OCR-Kampagne ist vorbereitet,
ausdrücklich `NOT_RUN`, keine Bedienattestation durch Testskript.

Der ausdrücklich genehmigte weitere Mac-Engineeringlauf
[`37491424692`](https://github.com/renepuhlmannarbeit/msg_gbh_DataSecure/actions/runs/37491424692)
bindet `3ee1e1c` und ist auf Intel und Apple Silicon erfolgreich abgeschlossen.
Je Ziel: 48 Rusttests, Clippy ohne Warnungen, 45 echte Konvertergruppen; zwei
Windows-spezifische Konvertergruppen sind ausdrücklich übersprungen, nicht
bestanden. Beide exakten ZIPs bestehen die paketierte OCR-Korrektur für
Anonymisierung und Markdown-Opt-in mit Originalpixeln, Verschieben/Neustart und
vollständigen separaten Ausgaben. Natives App-Bundle, entpacktes ZIP und die
identische App in der gemounteten DMG starten Haupt-/Prüfseiten mit erfolgreichen
IPC-Antworten; das ZIP zusätzlich über LaunchServices. Kein Nachweis nativer
Reviewklicks oder sichtbarer Pixelanzeige, kein unabhängiger Compiler-Doppelbau.

Alle vier Mac-Dateien sind lokal gesichert und gegen ihre SHA-256-Seiten geprüft;
beide ZIPs bestehen zusätzlich Inventar-/ABI-Verifikation:

- Apple-Silicon-ZIP: `87e612bdb07e423d95454ff9b6dd1aaaafffcee4cc21f8d224a8bb949fcb7929`.
- Apple-Silicon-DMG: `acac1fd521343337e04eea623ed3590ede3d70c01e55328b7309288af6999943`.
- Intel-ZIP: `b0175cfb6ccfa68de2f910c112aa68a46d709d0cf0a47734bfbac5421c8c6f14`.
- Intel-DMG: `329cec03925c5080f232e04541324e377f77720c9b0550f0363ec27206bd9895`.

Pakete und abgeschlossene Joblogs liegen unter
`dist/engineering-ocr-crops-3ee1e1c/`. Nur Engineeringpakete, kein neues
veröffentlichtes RC158. Der vorher ersetzte Dispatch ist abgebrochen, kein PASS.
Neue menschliche Bild-/Bedienprüfung und volle 72-Varianten-Qualitätsmessung am
Mac-Archiv bleiben offen. Mac ad-hoc signiert, keine Developer-ID/Notarisierung.

Eine unabhängige technische Pixelprüfung der neun Rohabweichungen zeigt fünf
zusätzliche `d` hinter `@` und vier `q`/`g`-Verwechslungen. Acht Originalraster
klären den Fehler gut; ein weichgezeichneter niedrig aufgelöster Fall bleibt
unsicherer. Das ist keine menschliche oder native Bedienabnahme und begründet
keine automatische Korrekturregel. Das rohe Qualitätsgate bleibt rot.

Zwei unabhängige Read-only-Prüfrollen revalidierten OCR-Genauigkeit und
Verarbeitung/Sicherheit. Die Gegenbeispiele korrigierten tatsächliche IPC-
Antwortvalidierung, CR-/CRLF-Offsets, mehrere Kontakte in derselben OCR-Zeile,
eigene atomare Tempdateien und die Inventargrenze bei 200 Quellen. Ein realer
Prozessabbruch mit 401 Dateien wird sicher bereinigt, nicht ungeprüft fortgesetzt.
Lange nationale/internationale Teilnehmernummern werden nun vollständig ersetzt;
unsichere überlange/abweichende Reste bleiben unabhängig gesperrt. Telefonförmige
PINs verbleiben ausschließlich im rohwertfreien Credential-Befund, nicht als
zweite Telefonnummer in Scannerresultaten. 159 PII-Regressionen bestehen.

Die stabile Vollmessung
`dist/quality-contact-review-final-source-20261006/BERICHTE/QUALITAET.json`
verwendet unverändert Referenz-SHA-256
`f841d0c73e1d1fca4ed999196373208c316f8d695fefda326f8deff9bb891b0f`.
72 Varianten/60 logische Fälle sind konvertiert und publiziert: 55 unveränderte
Kontaktbestätigungen, neun explizite Referenzkorrekturen und 202 gebundene
Entitätsentscheidungen, null unbekannte Erwartungen. Die rohe OCR enthält
weiterhin neun geänderte E-Mails; nach Kontaktentscheidung sind die gemessenen
Privacy-Eingänge unverändert gegenüber der Referenz. Finale 310 sensible
Vorkommen enthalten keine bekannten Reste; keine verlorenen Fachanker/Sachwörter.
Sieben personengebundene DS-012-Anreden sind gezielt entfernt. 32 rohe OCR-
Privacy-Eingänge und 65 korrigierte/sonstige tatsächliche Privacy-Eingänge wurden
beobachtet; sieben automatische Publikationen benutzen den expliziten Markdown-
Fallback. Kein fataler Fehler, Workerende bestätigt, Quellenbindung unverändert.
Der unveränderte Qualitätscheck endet mit `QUALITY_FINDINGS_OPEN`, nicht grün.

66 fokussierte Qualitätsfälle plus echte Zweidokument-IPC-/Publikationsintegration,
23 Frontendfälle, 17 Markdown-Artefaktfälle und 46 Windows-Konvertergruppen
bestehen. Die vollständige Produktsuite besteht mit 201 Testdateien
(82 Basis- und 119 direkten Testdateien). Die Zweidokumentintegration verwendet kontrollierte Konvertertexte;
echte OCR erfolgt in Konvertersuite und Vollbenchmark. Synthetische Antworten
sind keine menschlichen Klicks oder Referenz-Doppelprüfung. Neue native Mac-
Ausführung und exakte Releasepaketbindung bleiben NOT_RUN. Build verweigert
uncommittierte Herkunft (`BUNDLED_PLUGIN_SOURCE_COMMIT_INVALID`); ein neues
RC158-Plugin-ZIP liegt nicht vor. Kein Commit/Push/Tag/Prerelease, kein Umgehen
des Herkunfts- oder Qualitätsgates. BL-050.6 bleibt für Roh-OCR und unabhängige
inhaltliche/native Bedien-/Paketabnahme in Arbeit.

### Schnellere Standalone-Prüfliste vom 07.10.2026 (unveröffentlicht)

DS-104/BL-050.6 ergänzt die bestehende private Prüfung um eine durchsuchbare,
gefilterte Liste mit Checkboxen, ausdrücklichen Sammelaktionen und höchstens
50 gerenderten Zeilen je Seite. Nachgewiesen gleiche Personen-/Firmenschreibweisen
bleiben gruppiert; jedes Vorkommen hat seinen eigenen Original-/Markdown-Vergleich
und privaten Dateinamen. Keine automatische Vorauswahl oder pauschale Freigabe.

OCR-Kontakte mehrerer Dateien werden vor der eigentlichen Anonymisierung in
begrenzten Gruppen gesammelt. Korrekturen bleiben trotz identischer OCR-Lesart
datei-/fundstellengebunden. Die geschlossene Zuordnung wird vollständig geprüft,
bevor komplette authentifizierte Dokumententscheidungen gespeichert werden.
Bei Überlauf folgen weitere Gruppen im selben Fenster; nach einem Schreibfehler
werden nur schon vollständig gespeicherte Dokumente übersprungen. Sammlung
verlangt zusätzliche Quellenrekonstruktion, keine behauptete OCR-Beschleunigung.
Cowork, Haupt-Renderer und Quellen bleiben unverändert. Noch nicht übergebene
Entscheidungen der aktuellen Gruppe gehen bei Vertagen/Schließen verloren;
bestätigte vorherige Gruppen bleiben fortsetzbar erhalten.

Zwei unabhängige technische Prüfrollen revalidierten Backendbindung und Bedienung.
Zwei echte UI-Gegenbeispiele wurden korrigiert: Rückgängig setzt nun Editor,
Vorschau und gesendeten Wert gemeinsam zurück; verborgene/individuell entschiedene
Zeilen bleiben nicht unbemerkt in einer Sammelauswahl. 29 Frontendfälle, 15
Kontaktfälle, echte Zweidokument-IPC-/Publikation in beiden Zwecken, zehn
referenzgebundene Qualitätsauswerterfälle und 20 Native-Smoke-Integritätsfälle
bestehen. Der Browser-Gegenlauf mit echtem HTML/JS/CSS prüft zusätzlich beide
UI-Fehler, OCR-Livekorrektur, private DOM-Bereinigung, automatisches A11y und
390-Pixel-Reflow; IPC ist dabei synthetisch, keine native Bedienabnahme.

Die anschließende UX-Revalidierung des Anwender-HTML-Entwurfs übernimmt die
Listen-/Detailaufteilung, nicht dessen gebündelte Laufzeit, simulierte Bilder oder
Speicherzusagen. Nur eine zentrale Behandlungsauswahl mit explizitem **Auf N
Zeilen anwenden** trifft eine Vormerkung; rechts bleiben Original und Markdown
ohne zweiten Editor oder Entscheidungsleiste. Alle Zeilen bleiben standardmäßig
sichtbar. Ein fehlerhafter ausgewählter Korrekturwert stoppt die ganze Sammelaktion
mit Dateiname; unveränderte Bestätigung verwirft keine abweichende Eingabe.
Undo stellt auch ausstehende Eingaben wieder her. Eine Bearbeitung im Filter
**Vorgemerkt** öffnet die Zeile wieder, wechselt sichtbar auf **Alle** und leert
die Checkboxauswahl, ohne den Korrektureditor während der Eingabe zu verlieren.
33 aktuelle Frontendfälle und der erneute reale Browsergegenlauf bestehen
(kontrollierte IPC, A11y, 390–1920 Pixel, Datenschutzbereinigung). Die unabhängige
Read-only-Gegenprüfung fand keinen weiteren konkreten Fehler im Sammelablauf.

`preview:standalone:review` stellt ausschließlich eine feste Assetliste und
synthetische Daten auf `127.0.0.1` bereit; eine ausdrücklich gewählte HTML-Datei
kann separat gezeigt werden. Host-/Originprüfung und geschlossene Pfade bestehen
in `test:standalone:preview`. Die echte Darstellung wurde im eingebauten Browser
geöffnet und geprüft. Dies ist nur ein Entwicklungswerkzeug, kein Listener im
Produkt und kein Beleg für native Bedienung oder OCR-Qualität.

Der erste Gesamt-Goldenlauf fand zusätzlich einen inkonsistenten frühen
Abbruchumschlag: die neue Kontaktphase ließ `packages: []` weg. Es gab keine
Publikation, aber zwei echte Profil-/Produktgegenproben schlugen fehl. Der
Umschlag ist korrigiert und mit 29 Orchestratorfällen einschließlich beider
Lieferwege gegengeprüft; eine unabhängige Backendrolle bestätigt die Korrektur.
Der erneute echte Goldenlauf besteht in allen neun Fällen, einschließlich der
zuvor fehlgeschlagenen Bewerber-/Personalprofile. Die fehlgeschlagene erste
Messung wird nicht als PASS gewertet.
Der abschließende vollständige Produkttest besteht mit 84 Basis- und 119
direkten Testdateien (203 insgesamt). Dokumentations-/Linkverträge, strenge
installierte Claude-CLI-Validierung und `git diff --check` bestehen ebenfalls.

Die nach der Abbruchkorrektur erneut ausgeführte Vollmessung
`dist/quality-review-matrix-final-20261007/BERICHTE/QUALITAET.json`
bindet unveränderte Referenz `f841d0c73e1d1fca4ed999196373208c316f8d695fefda326f8deff9bb891b0f`.
72/72 Varianten konvertiert und final ausgewertet, 55 Kontaktbestätigungen/neun
ausdrückliche Referenzkorrekturen plus 202 Entitätsentscheidungen, keine unbekannte
Erwartung, kein fataler Fehler und Workerende bestätigt. Finale 310 sensible
Vorkommen enthalten keine bekannten Reste; kein gemessener Sachwort-/Fachanker-
verlust. Sieben personengebundene Anreden werden weiterhin gezielt entfernt.
Rohe OCR unverändert neun E-Mail-Abweichungen; `gate:quality` stoppt ausschließlich
mit `QUALITY_FINDINGS_OPEN`. Reale Konverter/OCR und Publikation, synthetische
Entscheidungen, kein menschlicher oder exakter Release-/Mac-Qualitätsnachweis.
Der frühere Matrixbericht bleibt als vorheriger Prüfschnitt erhalten und ist
nicht die Bindung des abschließenden Quellstands.

Die Paketprüfung ist auf die kombinierte Kontaktgruppe angepasst. Der zunächst
ausgeführte veröffentlichungsgebundene Cowork-`build` stoppte korrekt mit
`BUNDLED_PLUGIN_SOURCE_COMMIT_INVALID`; `test:plugin-zip` fand kein neues
RC158-Plugin-ZIP. Dies ist kein Commitzwang für lokale Standalone-Testpakete:
`build:standalone:windows` und `build-standalone-package.mjs
--engineering-directory ...` können den aktuellen Arbeitsstand separat bauen.
Der Anwender wünscht zunächst ausschließlich diesen lokalen Windows-Test;
Main, veröffentlichte Downloads und macOS bleiben unverändert. Die zuvor
bereitgestellten Engineeringarchive enthalten die neue Liste nicht. Kein
Commit, Push, Actions-Start oder Release in diesem Umsetzungsschritt;
menschliche/native Mac-Abnahme und die neun bekannten Roh-OCR-Abweichungen
bleiben offen. Die nachfolgenden bisherigen Paketbelege gelten ausschließlich
für ihre jeweils genannten älteren Quellstände.

Der anschließende lokale Windows-Testbau ist abgeschlossen:
`dist/engineering-review-matrix-windows-20261007/DataSecure-Standalone-3.2.0-rc158-windows-x64.zip`,
SHA-256 `0d95c5e415dec59ac0a0dffe20f216ebb58ceecda818e16b5759284b5dee8c16`,
601 Einträge, 110.445.486 Bytes. Inventarprüfung und echter isolierter
Paketworkflow bestehen: beide Verarbeitungszwecke, reale Formatkonverter,
Person/Firma, Folgegruppen, laufweite Entscheidungen, exakter Fehlerdateiname,
OCR-Korrektur mit Originalpixelvergleich sowie Vertagen/Neustart. Der native
Windows-Starttest bindet dasselbe Archiv und bestätigt geladene Haupt-/Prüfseite
und erfolgreiche IPC (1.310,815 ms, 3.735.552-Byte-Hülle). Keine nativen
Prüfentscheidungen und keine Netzwerkbeobachtung in diesem Starttest behauptet.
Beide eigenen Testprofile wurden nach bestätigtem Prozessende entfernt;
ältere Testverzeichnisse bleiben unverändert. Das neue Paket wurde separat
unter `Downloads/DataSecure-Windows-Test-Pruefliste-20261007/` bereitgestellt,
mit unveränderter Versionsanzeige RC158 und ausdrücklich als lokaler Testbau.
`WINDOWS-TEST-EVIDENCE.json` neben dem Engineering-ZIP nennt Grenzen und Hashes.
Der Stand ist nicht committed; der Basiscommit ist keine vollständige
Quellstandattestierung. Kein Push/Release/Actions-Start, keine neue Mac-Abnahme.

Der folgende Windows-Testbau bindet nun auch die zentrale Sammelaktions-
Überarbeitung einschließlich des letzten Filter-/Eingabefokus-Fixes:
`dist/engineering-review-bulk-windows-20261007/DataSecure-Standalone-3.2.0-rc158-windows-x64.zip`,
SHA-256 `b032020e8d45996318b2f2aef2a059744ba69d64d6b6b3f5a3db59d1ce47b5ac`,
601 Einträge, 110.446.310 Bytes. Vollständiges Inventar und isolierter echter
Paketworkflow bestehen erneut, einschließlich beider Zwecke, kombinierter
OCR-Kontaktgruppen, Originalpixel, Folgegruppen, Vertagen/Neustart, Personen/
Firmen und konkreter Fehlerdateinamen. Nativer Haupt-/Prüfseitenstart und
erfolgreiche IPC desselben Archivs bestehen (1.271,148 ms,
3.736.064-Byte-Hülle, WebView2 154.0.4258.62, Windows 10.0.26200.0 x64).
Eigene isolierte Testprofile sind nach Prozessende entfernt. Browserabläufe der
endgültigen UI sind separat mit synthetischer IPC geprüft; keine nativen
menschlichen Sammelentscheidungen und keine Netzwerkbeobachtung behauptet.
Bereitgestellt in `Downloads/DataSecure-Windows-Test-Sammelaktionen-20261007/`,
mit `TESTSTART.txt` und `WINDOWS-TEST-EVIDENCE.json`; das vorherige Paket bleibt
unverändert. Weiterhin RC158-Anzeige, unveröffentlichter Arbeitsstand, kein
Commit/Push/Release/Actions und keine neue Mac-Abnahme. Die neun rohen
OCR-E-Mail-Abweichungen und damit das rote Qualitätsgate bleiben offen.

Die technische Abschlussprüfung dieses Arbeitsgangs besteht: `test:product`
(84 Basis- plus 119 direkte Testdateien), `test:docs`, strikte lokale
Claude-CLI-Strukturprüfung sowie `git diff --check`. Die Produktsuite begann
vor dem letzten reinen UI-Filter-/Fokus-Fix; dieser endgültige Frontendstand
wurde anschließend separat mit allen 33 Frontendfällen und der vollständigen
Browserkampagne geprüft und vor Archivierung nochmals nativ kompiliert.
Die rote inhaltliche Qualitätsmessung ist damit ausdrücklich nicht aufgehoben.

### Native-/Paketgegenprüfung vom 06.10.2026 (Engineering-Testbranch)

Der Anwender hat ausdrücklich den separaten Branch
`codex/ocr-contact-native-revalidation-20261006` und genau die vorhandenen
macOS-Engineering-Workflows für Intel/Apple Silicon freigegeben, auch bei rotem
Roh-OCR-Gate. Main, veröffentlichte Archive und Releases bleiben unverändert.
Die früheren lokalen Aussagen „kein Commit/Push“ beschreiben ihre damaligen
Prüfschnitte, nicht diese neue Engineering-Freigabe.

Die erneute Vollmessung
`dist/quality-contact-native-final-20261006/BERICHTE/QUALITAET.json` bindet
zusätzlich die tatsächlichen Konverter-/Modell-/Addonbytes. 72/72 Ausgaben nach
synthetischer Prüfung, 310 sensible Vorkommen ohne bekannte finale Reste,
keine verlorenen Sachwörter/Fachanker, 55 Kontaktbestätigungen/neun explizite
Referenzkorrekturen und 202 Entitätsentscheidungen; Roh-OCR weiterhin neun
geänderte E-Mails. Workerende und unveränderte Quellen sind bestätigt;
`gate:quality` meldet ausschließlich `QUALITY_FINDINGS_OPEN`. Das ist keine
menschliche Referenz- oder allgemeine Genauigkeitsabnahme.

Der größere offizielle `tessdata_best`-Kandidat ist nach echten Pixelgegenproben
verworfen: zwei alte Fehler korrigiert, 17 neue eingeführt, insgesamt 24 statt
neun falsche E-Mails sowie höherer Zeit-/Speicherbedarf. Modell-/Referenzbytes
bleiben unverändert. Provenienz und Vergleich stehen in
`dist/ocr-best-probe-20261006`; Details im Detektorbenchmark.

Windows-Engineering-ZIP:
`dist/engineering-ocr-contact-final-20261006/DataSecure-Standalone-3.2.0-rc158-windows-x64.zip`,
597 Einträge/110430390 Bytes, SHA-256
`c1e84fa3f9831fd1d9940f2f7090350227b8e37d7b70d664f2c3cb371e524562`.
Verifier und echter paketierter Gesamtworkflow bestehen einschließlich
gemischter Formate, passiver PDF/PPTX-Inhalte, konkreter CSV-Fehlerdatei,
Person/Firma, Folgegruppe, Vertagen/Neustart und laufweiter Entscheidungen.
Neu werden zwei tatsächliche PNG-OCR-Dateien mit ausdrücklich unterschiedlichen
Kontaktkorrekturen geprüft. Erst beide Kontaktprüfungen, danach Entitätsprüfung:
beide geänderten Werte müssen vor und nach Neustart im tatsächlichen
Privacy-Eingang stehen. Vollständige Ausgabeprüfung lehnt zusätzliche Inhalte
und Kontakte ab; Testcleanup ist bestätigt. 20 Orakel-/Native-Smoke-Gegenfälle
bestehen; die native Bedienkampagne `--prepare-ocr` bleibt ohne echte Bedienung
NOT_RUN und beschreibt diese Reihenfolge in drei Anwendungssitzungen.

Nativer Windows-Start desselben ZIPs bestätigt Haupt-/Prüfseitenladung und
erfolgreiche korrelierte IPC (1219,926 ms; WebView2 154.0.4258.53,
Windows 10.0.26200.0 x64), keine menschlichen Entscheidungen. Ein vorheriger
Start desselben Archivhashes beobachtete keine TCP-/UDP-Endpunkte im Messfenster;
der jüngste strenge Netzlauf endete dagegen mit
`STANDALONE_NATIVE_NETWORK_ENDPOINT_UNATTRIBUTED`. Er ist kein PASS und kein
nachgewiesener DataSecure-Netzwerkzugriff. Der getrennte erfolgreiche IPC-Lauf
weist `network_observed:false` aus; seine Netzwerte sind unbewertet.
Der anschließende vollständige Wiederholungslauf mit unverändertem Archiv
und unveränderten Netzguards besteht (1792,382 ms, zehn zugeordnete Prozesse,
keine TCP-Listener oder UDP-Endpunkte im Messfenster, 918 eigene Einträge
bereinigt). Die vorherige unklare Beobachtung wird dadurch nicht zum PASS
umgeschrieben; dies ist ein begrenzter Beobachtungsnachweis, keine allgemeine
Netzwerk- oder Bediengarantie.
Der erste Mac-Workflow `37458613608` auf Quellcommit `458bd106…` stoppt auf
beiden Architekturen im neuen Kontakt-Store-Test: die Testfixture verwendet den
nicht kanonischen macOS-TEMP-Alias. Der Produktguard lehnt dessen umgeleiteten
Vorfahr korrekt als `PRIVATE_ARTIFACT_ROOT_INVALID` ab. Die Fixture löst TEMP
nun vor dem Anlegen auf; der Produktguard bleibt unverändert. Die 16
Migrationstests bestehen bereits nativ auf beiden Architekturen. Bundlebau,
nativer Appstart und Mac-Paketworkflow wurden in diesem fehlgeschlagenen
Versuch nicht erreicht; native Mac-Resultate stehen bis dem korrigierten
Workflowabschluss aus.
Im zweiten Versuch `37459238369` (`a1be843a…`) bestehen die 13 Kontaktverträge
und der tatsächliche kontrollierte Kontakt-/Resume-/Publikationspfad auf
beiden Mac-Architekturen. Danach scheitert ein alter Paket-Strukturtest, der den
Neustartcode noch inline statt in der inzwischen gemeinsam von Entitäts- und
OCR-Szenario verwendeten Closure erwartet. Derselbe Fehler ist lokal auf
Windows reproduzierbar. Der Test prüft nun beide gebundenen Aufrufe sowie
Shutdown, bestätigtes Ende, echten Prozessstart und Transport-Neubindung.
Er wird zusätzlich in jedes allgemeine Produktgate aufgenommen; zuvor war
er nur über `test:standalone` erreichbar. Die frühere grüne 201-Dateien-Suite
hat ihn deshalb nicht abgedeckt. Der unabhängige Gegenreview findet zusätzlich
eine fehlende Fixture-Elternanlage im frischen Source-Checkout ohne `dist/`;
dieser bekannte Elternordner wird nun ohne Löschen bestehender Inhalte
angelegt und auf Link-/Pfadumleitung geprüft. Die erweiterte Gesamtsuite
`dist/product-contact-native-macos-fixture-20261006.log` besteht mit 202 Dateien
(83 Basis + 119 direkte); die elf aktualisierten Paketverträge einschließlich
der zusätzlichen echten Leerer-Checkout-Fixture bestehen separat. Beide fehlgeschlagenen
Mac-Versuche ersetzen keinen Bundle-/Paket-/nativen Appnachweis.

Der dritte Engineering-Lauf
[37460941660](https://github.com/renepuhlmannarbeit/msg_gbh_DataSecure/actions/runs/37460941660)
bindet Quellcommit `86b9f757caf1b7df8731d787d007c9b77dde88da`. Apple Silicon
(`macos-14`) und Intel (`macos-15-intel`) bestehen den vollständigen Workflow:
jeweils 47 native Rust-Tests,
Clippy ohne Warnungen, echte Supervisor-/Abbruchgegenfälle, 44 reale
Konvertergruppen und zwei ausdrücklich nicht als PASS gezählte Windows-
Spezialfälle, Appbau und Ad-hoc-Signatur-/ABI-Prüfung. Haupt- und Prüfseite
antworten erfolgreich über die korrelierte private IPC; das gebaute Bundle,
entpackte ZIP (direkter Start und LaunchServices) und gemountete DMG werden
nativ gestartet und ordentlich beendet. Das ZIP entsteht zweimal bytegleich.
Der tatsächliche Paket-Sidecarpfad besteht gemischte Konvertierung, konkrete
CSV-Fehlerdatei, passive PDF/PPTX-Inhalte, Person/Firma, Folgegruppen,
laufweite Entscheidungen sowie den oben beschriebenen echten PNG-Kontakt-
Korrektur-/Neustartpfad mit vollständiger Ausgabeprüfung. Dies sind reale
Prozess-/IPC-Tests, keine menschlichen Reviewklicks.

Apple-Silicon-ZIP: 599 Einträge/115321882 Bytes, SHA-256
`bdb85166368c4106e38b40a7931fc67dba8bb8a79f955ff132b7a86210e278ca`;
DMG: 112246366 Bytes, SHA-256
`a64427bf195ba7b5b0301201d3d6c40b139b01a9881adf31958317df8030e677`.
Beide Dateien und Prüfsummen sind lokal unter
`dist/engineering-macos-ocr-contact-20261006-37460941660/macos-arm64/`
gesichert. Intel-ZIP: 599 Einträge/118613725 Bytes, SHA-256
`57671b4ea67c382a6f051634f2ac7b8c363d200277d54195507cf70e1fd61b38`;
DMG: 116139306 Bytes, SHA-256
`62785e15f20b6185193af87e1f2f1b15f1cec5b63edaa569157bd2d3ccb60902`.
Intel-Dateien sind im parallelen `macos-x64/`-Unterordner gesichert.
ZIP-Inventar-/Mach-O-Verifier und DMG-Hashvergleich bestehen für beide
Architekturen auch nach dem Download. Die vollständigen Läufe stehen lokal
in `dist/macos-ocr-contact-37460941660-{arm64,x64,complete}.log`.
Ad-hoc-Signierung ist keine Apple-Notarisierung. Menschliche Gatekeeper-/
Finder-/VoiceOver-/Kontaktfeldabnahme, die 72-Varianten-Qualitätsmessung am
exakten Mac-Archiv und allgemeine OCR-Genauigkeit sind damit nicht belegt.
Die lokalen Kontakt-, Paket- und Testpfadverträge bestehen zusätzlich unter
dem tatsächlichen gepinnten Node 22.23.2, nicht nur dem Engineering-Host-Node.

Cowork-Build/Plugin-ZIP bleiben im unreinen Quellbaum wegen Herkunftssperre
beziehungsweise fehlendem neuen Archiv nicht bestanden; keine Umgehung.

#### Zusätzlicher Datei-ID-Gatebefund (BL-010.52)

Die erneute Gesamtsuite traf einen echten Windows-Gegenfall der historischen
Input-Migration: zwei verschiedene Datei-IDs `9570149209941131` und
`9570149209941132` kollabierten als JavaScript-Number. Dadurch wurde eine fremde
sichtbare Datei irrtümlich als bereits vorhandener Recovery-Hardlink bewertet.
Alle Identitäts-Stats dieses Moduls verwenden nun exakte BigInts; Number-
Identitäten werden ausdrücklich abgelehnt, begrenzte Leselängen bleiben durch
den bestehenden Held-Reader validiert. Ein unabhängiger Read-only-Gegenreview
bestätigt die echte erhaltene Dateisystem-Gegenprobe und alle Lock-/Owner-/
Recovery-Stat-Aufrufe. 16 Migrationstests einschließlich exakter 64-Bit- und
echter FS-Identität bestehen; dieser Test gehört jetzt zusätzlich zum
freigegebenen Mac-Workflow. Keine historischen Anwenderdaten wurden verändert.

Das abschließende integrierte Produktgate besteht mit 201 Testdateien
(82 Basis + 119 direkte), Docs-/Link-/Versionsprüfung, strenger lokaler
Claude-Strukturprüfung und `git diff --check`. Der isolierte Windows-Build,
Paketverifier, echte Paketworkflow und native Seiten-/IPC-Starts sind separat
oben gebunden. Das ist der begrenzte Engineering-Nachweis, keine Aufhebung des
weiterhin roten Roh-OCR-Gates und keine neue Releasefreigabe.

## Entstehungs- und Nachweischronologie

Die folgenden lokalen Zwischenstände und damaligen offenen Punkte sind historisch;
maßgeblich ist der aktuelle Veröffentlichungsstand oben.

Alle RC151-Pakete binden den sauberen Quellcommit
`fdb8288c9bef2a64eeb10d584e1bf59a6cb864c3`. Die Pflicht-CI und zwei
bytegleiche, nativ gestartete PKG-04-/INT-13-Archive bestanden; der ZIP-Hash ist
`5108d3957c4987088519cf26ce2c5aba4df5611f9f993aa17c027ab1a82230c7`.
Standalone-macOS wurde auf Intel und Apple Silicon als ZIP und zusätzlich DMG
nativ geprüft ([Lauf 36618883915](https://github.com/renepuhlmannarbeit/msg_gbh_DataSecure/actions/runs/36618883915));
das Linux-AppImage-ZIP bestand seinen nativen Start
([Lauf 36618884302](https://github.com/renepuhlmannarbeit/msg_gbh_DataSecure/actions/runs/36618884302)).
Die drei Cowork-Normal-ZIPs bestanden ihre nativen Zielplattform-Smokes
([Lauf 36618886944](https://github.com/renepuhlmannarbeit/msg_gbh_DataSecure/actions/runs/36618886944));
Windows-Normal und -Debug sind an die leere UAT-Vorlage gebunden
([Lauf 36618887161](https://github.com/renepuhlmannarbeit/msg_gbh_DataSecure/actions/runs/36618887161)).
Der Anwender hat RC151-Standalone auf Windows mit dem entpackten 140-Dateien-
Root in beiden Modi ausgeführt. Die Ausgaben enthalten 140 Markdown-Konvertate,
140 anonymisierte Markdown-Ergebnisse und eine Zuordnung mit 140 Einträgen;
schreibgeschützt geprüfte Quellhashes, Sollstellen und Fachtexte stützen den
positiven Funktionsbefund. Damit ist der vollständige Windows-Gesamtlauf nicht
mehr offen. Für die formale N3/N4-Freigabe fehlen noch andere, genau benannte
Teilfälle und Rollenprotokolle; `NOT_RUN` in den leeren UAT-CSV darf nicht als
„RC151 läuft unter Windows nicht“ gelesen werden. Mac-Finder-/Gatekeeper-,
Linux-Desktop- und Cowork-Modellabnahmen werden durch den Windows-Lauf nicht
ersetzt. Die nachfolgenden älteren lokalen Befunde beschreiben die Entstehung
des Kandidaten und sind durch die aktuelle Evidence einzuordnen.

Neue, noch **nicht** in RC151 enthaltene Produktentscheidung DS-104/
BL-010.44: Standalone soll die bislang separat gestartete lokale
Stapelprüfung als App-eigenes, berechtigungsarmes Reviewfenster führen. Ein
erster lokaler Implementierungsstand enthält die getrennte Fenster-Capability,
flüchtig begrenzten Review-Broker, genaue Fundstellenanzeige und explizites
Fortsetzen; Quell-, Renderer-, IPC- und Rust-Tests bestehen. Im ersten
RC152-Windows-Anwenderlauf blieb das nach Neustart geöffnete Prüffenster weiß,
während der Lauf im Verlauf weiter „Prüfung nötig“ zeigte. Der Fensterbau lief
entgegen der Tauri-/WebView2-Vorgabe in einem synchronen Befehl. Im lokalen
RC153-Kandidaten ist er asynchron. Der sichtbare Windows-Anwenderlauf
`9daa6c66` erreichte nach mehreren Prüfgruppen 140/140 anonymisierte
Ergebnisse und eine Zuordnung. Das Prüffenster blieb danach fälschlich mit
einem Wartetext offen. RC154 erkennt nun den tatsächlichen terminalen
Laufstatus und schließt erst dann automatisch; zusätzlich gibt es einen
sicheren Schließen-Button. Der erneute sichtbare Test dieses geänderten
Kandidaten sowie weitere Zielhost-/Accessibility-Abnahmen stehen noch aus.
Die RC154-Rückmeldung zeigte zusätzlich: Nach einer bestätigten Gruppe
braucht derselbe Lauf manchmal eine weitere Core-Prüfphase. Bislang musste
sie über den Verlauf gestartet werden. Lokal ist nun im weiterhin offenen
Prüffenster ein Wartezustand mit **Weitere Prüfung fortsetzen** ergänzt;
der private Befehl ist an den zuletzt dort beantworteten Lauf gebunden.
RC155 wurde lokal als Windows-ZIP gebaut; Standalone-, Dokumentations-, Rust-
und Paketprüfungen sowie der native Start mit geladener Prüfseite bestanden.
RC156 ist ebenfalls nur lokal als Windows-ZIP gebaut: Der mehrdeutige globale
Prüfbutton wurde dem aktiven Lauf zugeordnet, ein wartendes Prüffenster zeigt
einen Arbeitsindikator, und der Verlauf hat keinen Identitäts-Löschbutton mehr.
Die lesbare Identitäts-TXT wird im markierten vertraulichen Lauf-Unterordner
publiziert; private Snapshots bleiben getrennt. Paket-/Sidecar-Smoke und
nativer Windows-Start bestanden. Der Anwender bestätigte am 30.09.2026 den
erfolgreichen RC156-Lauf einschließlich lokaler Prüfung und Stapelverarbeitung.
Der letzte Ergebnislauf `Lauf-20260930-192338-ca4349c5` enthält nach nur lesender
Kontrolle 140 Markdown-Dateien, 140 eindeutige Dateizuordnungen und die
vertrauliche Identitäts-TXT im Lauf-Unterordner. Deren Vollständigkeitshinweis
nennt 140/140 erfasste Ergebnisdateien und 0 nicht eindeutig zuordenbare
Pseudonymstellen. Dies bestätigt den Windows-Funktionslauf; ein neuer
vollständiger Inhaltsvergleich war nicht Teil dieser Kontrolle.
RC157 ergänzt für den aktuellen Lauf **Jetzt prüfen** direkt in der
Verarbeiten-Karte. Der Button setzt den verbundenen Lauf fort und öffnet
das Prüffenster ohne Umweg über den Verlauf. Nach einem Verbindungsneustart
darf diese Aktion keinen anderen historischen Lauf auswählen. Der lokale
RC157-Windows-ZIP bestand die Paketprüfung, reale isolierte Sidecar-Läufe
und den nativen Start mit geladener Prüfseite. Die direkte Prüfaktion samt
Fehler- und Doppelstartpfad ist gezielt getestet. Der Anwender bestätigte
anschließend RC157 einschließlich lokaler Prüfung als vollständig bestanden.
Der Ergebnislauf `Lauf-20260930-195144-3d6b69b7` enthält nach nur lesender
Kontrolle 140 Markdown-Ergebnisse, 140 Dateizuordnungen und die vertrauliche
Identitäts-TXT mit Vollständigkeitshinweis 140/140. Dies ist ein bestätigter
Windows-Funktionslauf, keine neue vollständige semantische Inhaltsprüfung.
„Später entscheiden“ bleibt erhalten; die betroffene Verlaufszeile erlaubt
„Prüfung fortsetzen“ nach automatischem Lauf, App-Neustart und anderen
Aufgaben. Haupt-Renderer und Cowork-Adapter bleiben getrennt; dieser
damalige Zwischenstand allein war kein Zielhost- oder Release-Nachweis.

BL-010.45 ist lokal als Standalone-only-Prototyp implementiert: Erkannt eindeutige
Personen-, Unternehmens- und Projektpseudonyme erhalten eine private
menschliche Originalwert-Zuordnung. Eine einzelne Personenkennung war nur ein
Beispiel. Die bisherige `DataSecure-Zuordnung.csv` verknüpft weiterhin Dateien;
private Einzelsnapshots liegen im App-Datenbereich; die lesbare vertrauliche
TXT-Datei wird zusätzlich in `VERTRAULICH-NICHT-HOCHLADEN` innerhalb des
Lauf-Ergebnisordners abgelegt. **Der gesamte Laufordner ist deshalb nicht für
einen KI-Upload geeignet.** Die letzten 20 Läufe sind über den expliziten Verlaufsklick
zu öffnen; für ältere Zuordnungen öffnet eine Einstellungsaktion den privaten
Ordner lokal im Betriebssystem.
Generische Masken haben keine 1:1-Rückabbildung; fehlende Snapshots und
Pseudonyme ohne eindeutige Herkunft erscheinen als unvollständig. Keine
automatische Löschung und kein App-Löschbutton; eine manuelle Löschung ist
über das Betriebssystem möglich. Eine zusätzliche Verschlüsselung der lokalen Datei besteht
noch nicht. Lokale JS-/Rust-Verträge und RC152-Windows-Paket-Smoke liegen vor,
aber noch kein sichtbarer Zielhost- oder Realformat-Abnahmenachweis.

Lokaler RC149-UAT-Nachtrag BL-010.42: Ein 140-Dateien-Korpus ergab 138
anonymisierte Ergebnisse und zwei sicher gestoppte DOCX. Die technischen
Tabellenwerte „Service Level“ und „Fail Closed“ waren zuvor nur als
unlokalisierbare mögliche Personennamen erfasst. Einfache Zellen in Tabellen
ohne sensibles Identitätslabel erhalten jetzt positionsgebundene lokale
Prüffundstellen; eine menschliche Entscheidung kann den Lauf fortsetzen,
ohne unbekannte Wörter global freizugeben. Wiederholt identische
Rest-Personenkandidaten desselben Typs werden innerhalb einer aktuellen
Prüfgruppe nur einmal abgefragt, aber an jeder Fundstelle separat verifiziert.
Die Dateidetailansicht übergibt nun den optionalen `batchId`-Parameter
ausdrücklich; die privaten Journalnamen sollen damit auch beim aktuellen
abgeschlossenen Lauf erscheinen. Der erneute Vollkorpusnachweis ist mit RC151
auf Windows erfolgt; die sichtbare Einzelentscheidung im Review bleibt ein
eigener Bediennachweis. RC149-ZIP enthält diese Änderungen nicht.

Lokaler Nachtrag BL-010.41 zum RC147-Zielhostlauf: Die fünf gestoppten
PowerPoints hatten teils passive OLE-/PowerPoint-Metadaten, teils intern
verknüpfte XLSX-Tabellen. Standalones Markdown-first-Admission lässt nun
gezielt bekannte interne Beziehungen zu; eingebettete XLSX werden vor der
Zellübernahme selbst als OOXML geprüft. Die fünf echten lokalen Quellen
bestehen die neue Strukturprüfung und liefern Markdown im gepackten isolierten
Parser. Ein synthetischer PDF-/PPTX-Paketbatch einschließlich XLSX-Einbettung
lieferte drei anonymisierte Markdown-Ergebnisse samt Zuordnung. Die fünf
Benutzerdateien wurden noch nicht durch die Anonymisierung geführt; eine
Freigabe des vollständigen PPTX-Inhalts ist daraus nicht abzuleiten. XLSX
bleibt direkt Markdown-first; ein CSV-
Zwischenschritt wäre für mehrblättrige Mappen verlustbehaftet. Diese
Standalone-Änderung erweitert Coworks getrennte Formatgrenze nicht.

Vor RC151 lokal vorbereiteter Standalone-Nachtrag BL-010.37: Eine vor
`Starten` vorbereitete Auswahl kann über Datei-/Ordnerpicker oder Drop ergänzt
werden. Doppelte Quellen werden übersprungen; ungültige oder zu große Nachträge
lassen die bestehende Queue unverändert. Nach `Starten` gehört Neues in einen
eigenen Lauf. Automatisierte Prüfungen und ein lokaler Windows-Kandidat wurden
vor der sichtbaren Benutzerabnahme durchgeführt. Die Änderung ist
in den getrennten RC151-Standalone-Paketen gebunden; das Cowork-Paket folgt
seinem eigenen, engeren Produktvertrag.
BL-010.38 trennt zusätzlich einen abgeschlossenen Lauf von der Vorbereitung
des nächsten. Der RC143-Zielhostbefund mit sieben sicher gestoppten PDFs ist
auf das bisherige `PDF_OBJECT_COVERAGE_UNVERIFIED`-Gate zurückgeführt.
DS-103/BL-010.39 führt jetzt auch Standalone-PDF/PPTX über die bereits
gebündelte passive Markdown-Extraktion in die nachgelagerte Anonymisierung.
Die Quellabdeckung bleibt ausdrücklich unvollständig; unsichere Quellen
stoppen weiter. Abschlussansicht, bewusste Rücksetzung, Warnanzeige und
dieser Privacy-Übergang sind mit den RC151-Standalone-Paketen gebunden. Der
erneute 140-Dateien-Windows-Lauf belegt den positiven Gesamtpfad; einzelne
Negativ- und Bedienfälle bleiben für die formale Abnahme gesondert offen.
BL-010.40 ergänzt den RC144-Zielhostbefund 11/12: Die lokale Reviewphase
startete, doch ein sichtbares Prüffenster war nicht nachweisbar, während der
interaktive Prozess weiterlief. RC145 startet nur diesen Dialog ohne versteckten
Top-Level-Start und erklärt im Standalone-Status den Reviewbedarf. „Neue Aufgabe
wählen“ ist in der gemeinsamen Navigation aller Ansichten verfügbar und nennt
bei einem aktiven Lauf den Sperrgrund, statt einen Klick stumm zu ignorieren.
Der lokale Windows-Paket-Smoke und die automatisierten UI-/Reviewtests bestehen.
Im sichtbaren Windows-Test erschien das Prüffenster und der Stapel endete mit
11 anonymisierten Ergebnissen sowie einer sicher gestoppten Datei; das belegt
den interaktiven Abschlussweg, nicht die Freigabe aller 12 Quellen. Der Test
zeigte zugleich eine Verwechslungsgefahr bei zwei gelben Stellen: Die aktive
Entscheidung war nur als „Stelle 2 von 2“ benannt, obwohl ein anderer Name
bereits automatisch anonymisiert war. Die lokale Quelländerung zeigt deshalb
den exakten aktuell zu entscheidenden Text und hebt ihn in beiden Ansichten
gold hervor. Der lokale RC146-Windows-Testbau aus diesem Quellstand besteht
Paket-, isolierte Sidecar-, Konvertierungs-, Privacy- und Verlauf-Smokes. Der
reale Sichttest der neuen Entscheidungsleiste steht noch aus. Weder RC145 noch
RC146 ist veröffentlicht oder an einen sauberen Quellcommit gebunden.

## RC141 – veröffentlichter, nativ geprüfter Standalone-Mac-Kandidat

Intel und ARM binden Quellcommit `1d5a67d37bd72a30f70ee1db5f5ef2a45ee6e542`.
Pflicht-CI `35875614129` und beide Architekturjobs `35875613438` bestehen.
Die ZIPs sind je Architektur zweimal bytegleich aus demselben kompilierten
Bundle erzeugt und nach dem Entpacken direkt sowie über LaunchServices
gestartet. Echte gebündelte Konvertierung/Anonymisierung, Zuordnung, Fehlerfälle
und Verlauf nach Neustart bestehen; kein Converter-/Worker-Mock. Lokaler
Download und erneute Paket-/Prüfsummenprüfung sind abgeschlossen.
App und Supervisor deklarieren jetzt korrekt minOS 13.5; alle übrigen nativen
Komponenten liegen darunter. Reale Ausführung auf 13.5, sichtbarer
Browser-/Finder-/Gatekeeper-Fresh-Install und N3/N4 bleiben offen.
[Exakte Pakete und Hashes](../REVIEW_PRODUCT_HOSTS_2026-09-23.md#rc141--nativer-neubau-und-genaue-nachweisgrenze).
Kein neuer gemeinsamer Release: Standalone Windows/Linux und Cowork bleiben bei
ihren veröffentlichten RC140-Paketen. Der
[dauerhafte RC141-Mac-Vorabrelease](https://github.com/renepuhlmannarbeit/msg_gbh_DataSecure/releases/tag/v3.2.0-rc141)
bindet exakt den genannten Buildcommit; beide ZIPs und ihre Prüfsummendateien
stimmen mit den lokal geprüften Bytes überein. Der Mac-Sammelreview-Fix ist im Standalone-Paket enthalten;
Cowork-Auslieferung und sichtbare AppKit-Abnahme bleiben getrennte Restarbeit.

## RC140 – veröffentlichter technischer Produktkandidat

**Mac-Nachreview MAC-20260923:** Veröffentlichte Standalone-RC140-ZIPs enthalten
einen Supervisor mit minOS Intel 15.0 / ARM 14.0 trotz deklarierter 13.5. Sie
sind daher kein 13.5-Kandidat. Deployment-Target, vollständige native
Signatur-/Bibliotheksprüfung, numerische Plist-Versionen sowie LaunchServices-
und echte Beide-Modi-Paketsmokes sind im Quellstand nachgezogen und für RC141
oben nativ belegt und dauerhaft veröffentlicht. Der gemeinsame Mac-Reviewadapter
beider Produkte partitioniert zusätzlich bei 1000 Fundstellen und meldet
technische Fehler nicht mehr als „Später“. BL-010.20 ist technisch neu belegt;
BL-012.9 wartet noch auf Cowork-Lieferung und sichtbare AppKit-Abnahme.
Bestehende Release-Bytes und menschliche Abnahmestände bleiben
unverändert; Details im [Reviewbericht](../REVIEW_PRODUCT_HOSTS_2026-09-23.md#mac-20260923--vollständiger-macos-paket-und-installationsnachreview).

**Quell- und Paketstand 23.09.2026:** [PH-20260923](../REVIEW_PRODUCT_HOSTS_2026-09-23.md)
führt die gemeinsame Roottrennung einschließlich zukünftiger historischer
Reservierungen (BL-041.19), den vorbereiteten 14-Fälle-Claude-Code-Pilot
(BL-041.20) und ausdrücklich bestätigte Wiederverwendung fertiger Cowork-Stapel
ohne neue Anonymisierung (DS-101/BL-041.21). BL-050.4 prüft alle 16
Härtetestdateien bis zum Export in beiden Zwecken; die dabei gefundenen
Erkennungs-/Fachwortdefekte werden über End-to-End-Gegenfälle abgesichert.
Der Härtetest prüft nach BL-021.3/4 16 Konvertate und 16 anonymisierte
Ausgaben nach explizitem lokalem Titel-/Personenreview. Unklare Restkandidaten
werden nicht automatisch freigegeben:
Textfassung und konkrete Fundstelle binden die lokale Entscheidung; alle
unabhängigen direkten Identifierprüfungen bleiben erhalten. BL-021.4 verhindert
die vorgelagerte feste Bindung konkurrierender technischer Versalientitel als
Person/Kunde/Projekt; Fachanker prüfen ihren Erhalt unabhängig vom Dateierfolg.
Reviewpositionen sind für CRLF-/gemischte Tabellen, vollständig erhaltene
wiederholte Fragmente und kanonische Konverterdarstellungen nachgehärtet.
Sichtbare escaped HTML-Beispiele bleiben auch bei wiederholter Verarbeitung
erhalten; echte HTML-Tags und entitycodierte Identifier werden weiterhin geprüft.
Absatzgrenzen verhindern künstliche Beschäftigungsbeziehungen zu vorherigen
Hinweisen, während echte Namens-Softwraps geschützt bleiben.
Die Standalone-Oberfläche ergänzt ausschließlich Hinweise zu Ordnernamen/
Zuordnung; Navigation, Zwecke und Produktgrenzen bleiben erhalten. Die gemeinsamen
Root- und Privacy-Korrekturen wirken auch in ihrem Verarbeitungskern und sind
deshalb durch Standalone-Gegenregressionen abgesichert. Kanonwidersprüche zu Aufnahme,
Office-Freigabe und produktweiser Commitbindung sind korrigiert.

Der vollständige lokale Produkttest nach der Review-Erweiterung besteht mit
186 Testdateien (67 Basis + 119 direkte Tests), einschließlich beider
Produktprojektionen und nativer Windows-Prozessgrenzen. Die aktualisierten
Docs-/Versions-/UAT-Verträge bestehen mit 101 Entscheidungen, 24 Epics und
109 Stories. Der reale 16+16-Härtetest wurde erneut erfolgreich ausgeführt.
Ein identischer atomarer Reservierungsaustausch zwischen Prüfung und Öffnen ist
inzwischen mit echtem Kindprozess reproduziert und korrigiert (43 Rootfälle).
Die frühere sporadische Beobachtung ist damit nicht rückwirkend eindeutig
zugeordnet. Die menschlichen Zielhost-/Modell-/N3-/N4-Abnahmen bleiben offen.

Der vollständig gelesene externe Referenzstand `vectranetworks/anonym`
(`bc464647…`, 44 Dateien) ist als VECTRA-20260923 im Reviewbericht verankert.
Übernommen wurde ausschließlich ein kleiner realer CSV-Integrationsgegenfall
mit eingebetteten JSON-Skalaren (12 CSV-Fälle; 40 vorhandene Registryfälle).
Keine fremde Engine, neue Produktionsabhängigkeit, zusätzliche Formatfreigabe,
Importoberfläche oder kostenpflichtige Modellprüfung. Beide Produkte nutzen
weiterhin denselben typisierten Kern; reine Markdown-Konvertierung bleibt
inhaltserhaltend und getrennt von der Anonymisierung.

RC140 bindet beide Produkte an Commit `814bc50e3d754224cd95b6fa91f122dd45f48487`
und den [Vorabrelease](https://github.com/renepuhlmannarbeit/msg_gbh_DataSecure/releases/tag/v3.2.0-rc140).
Standalone-Windows bestand PKG-04/INT-13 mit zwei bytegleichen Bauten und
beiden nativen Smokes. Mac-Intel/-ARM (`35864636481`) und Linux (`35864697349`)
bestanden native Paket-, ZIP- und Konvertierungsprüfungen; Cowork auf Windows,
Intel-Mac und ARM-Mac bestand `35864685584`, der getrennte Windows-Normal-/Debug-/UAT-Lauf
`35864624729`. Alle 15 Release-Assets wurden gegen lokale Bytes geprüft;
Pflicht-CI `35864600808` ist grün. Das belegt keine Finder-/Gatekeeper-
Installation, keine macOS-13.5-Ausführung und keine menschliche Modell-/N3-/N4-
oder Produktionsabnahme. Die folgenden RC139-/RC137-Abschnitte sind Historie.

Claude Code wurde lokal mit dem
offiziellen Updater von 2.1.267 auf 2.1.280 aktualisiert; der Pilotvorcheck besteht
(Minimum 2.1.273). Die CLI ist nicht angemeldet. Der lokale Code-Reiter in Claude
Desktop ist als gesondert zu belegende Oberfläche vorgesehen. Modelltests dürfen
ausschließlich enthaltene Claude-Abonutzung verbrauchen, keine API-/Zusatzkosten.
Desktop-Abrechnungsweg und Werkzeuge sind noch nicht geprüft;
Sichtbare Host-/Modell-/N3-/N4-Abnahme bleiben offen.

## RC139 – veröffentlichter Cowork-Kandidat

RC139 liefert BL-041.15–.18 und `ASTRA2-20260912-01`–`04` aus Quellcommit
`46c6fec4722c879989f5c8e3059367241c117c3a`. Normal/Debug/UAT, beide Mac-Zielpakete,
SPDX und Prüfsummen sind im [RC139-Vorabrelease](https://github.com/renepuhlmannarbeit/msg_gbh_DataSecure/releases/tag/v3.2.0-rc139)
veröffentlicht. Pflichtlauf `34701892871` und Dreiziel-Paketlauf `34701897963`
sind grün; exakt die normalen Release-ZIPs bestanden die nativen Smokes auf
Windows x64, macOS Intel und ARM64. Die vollständige lokale Produktsuite bestand
mit 182 Testdateien. Windows-Normal und -Debug wurden jeweils zweimal bytegleich
gebaut und beide Bauten nativ geprüft. Das normale ZIP stimmt auch bytegenau
mit dem Workflow-Archiv überein; die UAT-Vorlage bindet exakt diese Releasebytes.
Alle sieben Upload-Digests stimmen mit den lokalen Artefakten überein. Die
Versionsmetadaten im gemeinsamen Repository werden synchron fortgeschrieben;
Standalone-Funktionen und seine veröffentlichten RC137-Binaries bleiben unverändert.
Die finale Mehrplattforminventur bindet alle Produkt-ZIPs an denselben Commit,
ohne die Windows-UAT-Vorlage als Mac-Ausführungsnachweis zu behandeln.

## RC138 – Cowork-Revalidierung nach RC137

Der Herstellerabgleich mit drei unabhängigen Reviews korrigiert die
Statusprojektion, ACK-Ungewissheit, native Auswahlabbrüche, paginierte
Übergabesprache, terminale Ordnerwechsel und ungültige MCP-Hüllen. Die lokale
Stapelwahl zeigt zusätzlich den Abschlusszeitpunkt. Befunde und Tests sind
unter `CWR-20260912-01` bis `CWR-20260912-11` im
[Herstellerreview](../REVIEW_CLAUDE_COWORK_2026-09-01.md) festgehalten.
Die Standalone-Verarbeitung und Erkennungsregeln werden nicht geändert.

### Nachträglicher unabhängiger Astra-Gegenreview

Der am 12.09.2026 nach Veröffentlichung durchgeführte read-only Gegenreview
bestätigte vier E0-Defektgruppen: Eine asynchrone Ergebnisübergabe kann
nach Cancel mit einer nachfolgenden Auswahl vermischt werden; strukturierte
Angaben zur Extraktionsabdeckung gehen auf dem Handoff-Weg verloren; die
ZIP-/Marketplace-Integritätsgates schließen zusätzliche MCP-Server und eine
fehlende Runtime-Lizenz nicht zuverlässig aus; die veröffentlichte UAT-Vorlage
bindet ein vom tatsächlichen Windows-Release abweichendes lokales ZIP und die
12×3-Matrix prüft ihre Fixtures nicht gegen den UAT-Korpus. Zusätzlich sind
Prototyp-Promptnamen als gültige Prompts akzeptiert. Die Terra-Ausführung hat
die vier ursprünglichen Befunde bearbeitet: generationstreue Handoff-Sitzungen samt
Coverage-Projektion, gemeinsamer ZIP-/Marketplace-Validator einschließlich
Runtime-Lizenz und Quellcommit, explizite Kandidaten-/Archivbindung mit
fixture-validierter 12×3-Matrix sowie reine Own-Key-Promptauflösung. Die genaue
nachvollziehbare Lieferung steht in `BL-041.15`–`.18`.

Der zweite Astra-Gegenreview fand vier Restdefekte im Release-/UAT-Weg.
`ASTRA2-20260912-01`–`04` sind im Backlog einzeln festgehalten und lokal
korrigiert: Download außerhalb des Quellbaums, vollständiger finaler
Normal-/Debug-/UAT-/SPDX-Artefaktsatz, Bindung an den tatsächlich nativ geprüften
ZIP-Snapshot sowie ausführbare UAT-Vorbedingungen statt simulierter
Parser-Startantworten. Ein isolierter Offline-Integrationstest baut beide
Cowork-Pakete, startet sie nativ und prüft UAT und finale Prüfsummen gemeinsam.
Dieser Offline-Test ist Entwicklungs-E0; die gesonderte RC139-Veröffentlichung
ist oben belegt. Beide Nachweise ersetzen keine menschliche Abnahme.

RC138 bleibt ein veröffentlichter technischer Zwischenstand; seine positiven
Paket-, Start- und MCP-Roundtripnachweise bleiben historisch gültig. Es ist
jedoch kein aktueller N3/N4- oder Modell-UAT-Kandidat. Die vier Stories sind
geschlossen; RC139 hat ihre Regeln aus sauberem Commit mit zwei expliziten,
verifizierten Windows-Archiven erneut nachgewiesen.
Die Marketplace-Projektion wählt das aktuelle Host-ZIP, verweigert veraltete
Quellbytes vor Ausgabeänderungen und prüft die fertigen Dateien gegen das
tatsächliche Archiv. Hash, Ziel und Execute-Bits sind explizit nachvollziehbar;
die Projektion selbst behauptet keinen nativen Ausführungsnachweis.

RC138 ist an Quellcommit `d70cb266df90bdc07b0efadbf81f0d81195b3920`
gebunden und unter
<https://github.com/renepuhlmannarbeit/msg_gbh_DataSecure/releases/tag/v3.2.0-rc138>
veröffentlicht. Der kostenbegrenzte Pflichtlauf `34691166336` ist grün. Der
manuelle Lauf `34691170241` baute die drei Cowork-Zielarchive und startete exakt
diese Pakete auf Windows x64, macOS Intel und macOS ARM64. Manifest, Architektur,
MCP-Roundtrip und dauerhafter lokaler Zustand bestanden. Windows x64 bindet
SHA-256 `bc005e23…97d251`, macOS Intel `a34443f8…8c5efb` und macOS ARM64
`829ba3f2…7463f2`. Ein lokaler Windows-Doppelbau war zusätzlich bytegleich.

Diese E0-Evidence schließt den früheren Nachweisfehler, ist aber keine sichtbare
Claude-/Cowork-, Modell-, Accessibility-, N3/N4- oder Produktionsabnahme.
Standalone wurde nicht verändert oder als RC138 neu gebaut; sein technischer
Kandidat bleibt RC137 mit unveränderten Hashes und INT-13-Bindung.

## RC137 – Standalone-Härtetest und sitzungsgebundener Start

Der reale RC136-Härtetest mit dem 16-Dateien-Korpus nahm zusätzlich eine von
Microsoft Office erzeugte `~$`-Besitzerdatei als siebzehntes Dokument auf. Sie
war kein verarbeitbarer DOCX-Container und führte deshalb zu einem unnötigen
Stopp. DS-100 / BL-010.35 beheben die Ursache generalisiert: Nur eine nach
Dateisystemsprüfung, kleiner Größe, fehlender eigener OPC-Signatur und passender
größerer OPC-Quelldatei belegte `~$*.docx/xlsx/pptx` wird übersprungen; ein
echtes OPC-Dokument mit solchem Namen bleibt Quelle. Die UI nennt ausschließlich
die Anzahl. Alle 16 echten Korpusdateien werden
weiter rekursiv aufgenommen. Der absichtlich mehrdeutige Markdown-Fall bleibt
weiterhin eine erwartete lokale Reviewentscheidung und ist kein stiller Fehler.

Der App-Neustart projiziert außerdem keinen inaktiven historischen Lauf mehr als
aktuellen Prozess. Start und neue Auswahl sind frei; alte fortsetzbare Läufe
bleiben in der laufgebundenen Verlaufstabelle. Die technische Recoveryprüfung
bleibt erhalten und darf verwaiste Sperren sowie unvollständige atomare Exporte
reparieren. Ein tatsächlich lebender Worker bleibt exklusiv. Die vom echten
Intake-Worker bestätigte Laufkennung wird unmittelbar an die aktuelle Sitzung
gebunden, damit auch ein vor dem ersten Status-Poll beendeter Kurzlauf sichtbar
bleibt. Admission-, Standalone-Service-, History-, Frontend-, Recovery- und
adversarielle Golden-Tests sind grün. Der saubere Quellcommit
`8979d4b2127741c2921cb6f0654fb83d82944845` ist auf `main` veröffentlicht.
Windows-PKG-04/INT-13 bindet zwei bytegleiche Standalone-ZIPs mit SHA-256
`3dfdb381…47c6f0`. Die Läufe `34609450730` und `34609464020` belegen die
jeweils zweimal deterministischen nativen Standalone-Pakete und App→IPC→Core-
Starts auf macOS Intel/ARM beziehungsweise Linux x64 glibc. Lauf
`34609438970` bindet die validierten Cowork-ZIPs für Windows und beide
Mac-Architekturen; die getrennte Windows-Debug-Variante ist ebenfalls zweimal
bytegleich und vollständig geprüft. Alle Artefakte liegen im technischen
Vorabrelease
<https://github.com/renepuhlmannarbeit/msg_gbh_DataSecure/releases/tag/v3.2.0-rc137>.
Sichtbare Zielhost-, N3/N4- und Cowork-Modellabnahmen bleiben offen.

## RC136 – geschlossene Cowork-Interaktionen und progressive Modellkontexte

DS-099 bindet die 27 Cowork-Werkzeuge an eine einzige maschinenlesbare
Interaktionsregistry. Normalmodus, Supportmodus und MCP-Annotationen werden
daraus abgeleitet; Registry, Werkzeugtabelle und Handler müssen bijektiv sein.
Ein unbekannter Werkzeugname wird nicht mehr fälschlich als Supportweg
klassifiziert. Jede bekannte Antwort erhält additiv einen inhaltsfreien
`datasecure-cowork-status/1`-Umschlag, der Interaktionsende, lokalen
Arbeitszustand, Retryklasse, Human-Gate-Assurance und die tatsächlich gelieferte
Inhaltsgrenze trennt. Leere Übergaben werden nicht als Inhalt ausgewiesen;
Abbruch, Reviewstart und alle Cursor-/Seitenfortsetzungen besitzen eindeutige
Zustände. Ein rekursiver Guard verweigert im Normalmodus private Token,
Capabilities, Paketkennungen und Cursor. Verifiziertes anonymisiertes Markdown
bleibt ausdrücklich untrusted; Originalinhalt wird nie übergeben.

Der Cowork-Hauptskill enthält nur noch den unverhandelbaren Normal-, Privacy-
und Trustkern sowie eine Intenttabelle; der einfache Start benötigt keine
Referenzrunde, Sonderabläufe laden genau eine isolierte Referenz. Der
strukturierte Modellkorpus umfasst 41 Fälle und eine kuratierte 12×3-Matrix mit
reproduzierbarem Fixture-, Setup-, Bewertungs- und Cleanup-Vertrag. Beide sind
nun formale Cowork-GO-Gates. Diese E0-Prüfungen simulieren kein Claude-Modell.
Dreifache echte Cowork-Ausführung und N3/N4 sind noch offen. Der
Windows-x64-Kandidat wurde aus Commit
`71ecafddde891d9d1b4e4bd9cd67833b46d03b08` jeweils zweimal bytegleich als
Normal- und Debug-Paket gebaut. Beide Varianten bestanden ihre Paket-, Runtime-,
Worker- und Skill-Smokes. Normal: 35.048.298 Byte, SHA-256
`212646f6a27d610ed502bad724441f6c8d30872d55d387d6f59c9fe006ec1cbf`;
Debug: 35.049.821 Byte, SHA-256
`2b8e660e44ea95566bdebbda22ff67e6dfe3bc6da23b00dd78cf6b60de587c70`.
Der technische Vorabrelease liegt unter
<https://github.com/renepuhlmannarbeit/msg_gbh_DataSecure/releases/tag/v3.2.0-rc136>.
Seine 36 Evidence-Zeilen stehen absichtlich auf `NOT_RUN`. Die Standalone-App
und der gemeinsame Privacy-Core wurden in RC136 funktional nicht geändert; zu
diesem historischen Zeitpunkt blieb RC135 ihre letzte vollständige
plattformübergreifende Paketmatrix.

## RC135 – commitgebundene Paketmatrix und gehärtete Release-Evidence

RC135 bindet den konsolidierten RC134-Funktionsstand und die nachfolgende
Härtung der nativen Evidence-Harnesses an den sauberen, auf `main`
veröffentlichten Quellcommit
`9c2e4f9061dbdc3cd1bf0280d95939528029c978`. PKG-04 erzeugte daraus zwei
bytegleiche Windows-Standalone-ZIPs zu jeweils 110.250.920 Byte; beide Paket-,
Worker-, History-/Sidecar- und nativen Smokes bestanden. INT-13 bindet das
Archiv mit SHA-256
`8a27494c19c1713ccd5104d1ec3dda8abd2e773ceedb47d250befccbe174c3d1`.

Der kostenbestätigte GitHub-Lauf `34499428661` baute aus demselben Commit die
Standalone-App nativ für macOS Apple Silicon und Intel, startete jeweils App,
private IPC und Core, prüfte Signatur sowie Binärarchitektur und erzeugte jedes
Distributionsarchiv zweimal bytegleich. Das ARM64-ZIP hat 115.159.211 Byte und
SHA-256 `e9f54b5bf1178050be36b774b7aebcfb145678d678a0dc9337e0fe802b99f8c6`;
das Intel-ZIP hat 118.191.466 Byte und SHA-256
`9061aae7d75078d6a230df4b6c1843f20e242213308c33579edb6b15f16880e9`.

Der Cowork-Lauf `34501324817` erzeugte und validierte ebenfalls aus demselben
Commit die drei selbsttragenden Plugin-ZIPs: Windows x64 mit 35.041.604 Byte
und SHA-256 `62796e6f8f0d7cf295800776e805a5e53d5c7d785e3cf8d1002f14d852ad1cdb`,
macOS ARM64 mit 38.797.037 Byte und SHA-256
`38301698449c74dd017399d3fa243d3cce7fa2007a1943d6ee88d5f85b0233fd`
sowie macOS Intel mit 39.781.289 Byte und SHA-256
`1efd4cc4e590abbded540ad8be513891b69f3be8f39ee1bb327e2912668e1395`.
Diese E0-Paketnachweise ersetzen keine sichtbare Fresh-Install-, Finder-/
Explorer-, Cowork- oder Accessibility-Abnahme. RC135 ist unter
<https://github.com/renepuhlmannarbeit/msg_gbh_DataSecure/releases/tag/v3.2.0-rc135>
als technischer Vorabkandidat veröffentlicht; N3 und N4 bleiben offen.

## RC134 – gebundene zweckabhängige DOCX-Kopf-/Fußprojektion

Nach DS-098 bleibt die vollständige DOCX-Strukturprüfung unverändert streng,
aber die sichtbare Projektion unterscheidet den Zweck. Reine
Markdown-Konvertierung erhält Kopf- und Fußzeilen. Cowork- und
Standalone-Anonymisierung geben diese Bereiche und ausschließlich dort
referenzierte Bilder nicht mehr aus; Hauptteil, Kommentare, Fußnoten und
Endnoten bleiben im geprüften Markdown. Ein fester, inhaltsfreier
Quellenabdeckungsgrund beschreibt den bewusst eingeschränkten Ergebnisumfang,
ohne ihn fälschlich als unvollständige Extraktion zu bezeichnen.
PDF-/Scan-PDF-Seitenränder und PPTX-Master werden nicht heuristisch entfernt.
Parser-, Worker-, Orchestrator- und reale DOCX-Gegenläufe sind grün. Der saubere
Quellcommit `583d71929a279fb57370a19c11776fc54aebc2d0` bestand PKG-04 mit zwei
bytegleichen Windows-ZIPs zu 110.250.875 Byte; beide Paket-, Worker- und nativen
Smokes sowie die Desktop-/Core-Hashvergleiche sind grün. INT-13 bindet SHA-256
`cdc2ec38c7346217a1de21ec9a5137895ded9fe4322dd5cb16f06a599dd6de0c`.
Die nachträgliche, read-only Kandidatenevidenz vermisst 30 vollständig frische
Windows-Starts vom Prozessstart bis zu bestätigter UI-, IPC-, Sidecar- und
Servicebereitschaft mit p50 1,012 s, p95 1,124 s und maximal 1,256 s. Die
Tauri-Hülle hat 3.549.184 Byte und bleibt klar unter der 20-MiB-Grenze. Zehn
weitere Starts mit positiver TCP-/UDP-Observerkontrolle und circa 100-ms-
Beobachtung vom Start bis zur Bereitschaft zeigen null TCP-Listener und null
UDP-Endpunkte in DataSecure-/Core-/Workerprozessen. Prozessidentitäten werden an
Erstellzeit und Root-EXE gebunden; ein WebView2-UDP-Endpunkt dürfte nur bei
Microsoft-Signatur und exakt geparstem isoliertem Profil als Plattformbefund
erscheinen. Unklare Attribution stoppt das Gate. Der
wirklich entpackte RC134-Sidecar konvertierte außerdem den reproduzierbaren
100-Dateien-Korpus in 50,892 s Verarbeitungszeit beziehungsweise 51,092 s
gesamter Harnessdauer: 100 Ergebnisse, keine Fehler, keine Zuordnung,
vollständige relative Ordnerstruktur und unveränderte Quellhashes.
N3/N4, aktuelle Cowork-Zielpakete und weitere Zielhosts bleiben offen; RC133
bleibt unverändert.

## RC133 – commitgebundener Testschnitt

RC133 übernimmt den vollständig geprüften RC132-Funktionsstand einschließlich
der policygebundenen Fortsetzung, stabiler Workerfehler und wieder verfügbarer
Quellaufnahme als eigenen versionierten Kandidaten. Der saubere Quellcommit
`2cd4150adfdff2e3aa6771c6cd81e2972ea0413a` wurde auf `main` veröffentlicht.
PKG-04 erzeugte daraus zwei unabhängig bereinigte, bytegleiche Windows-ZIPs;
beide Paket-, Worker-, History-/Sidecar- und nativen Smokes bestanden. INT-13
ist an das 110.249.642 Byte große Archiv mit SHA-256
`fd3dcb1b0f99940a110857c085793b70930454571ffda3a7e5d8565a997ece66`
gebunden. Diese technische Windows-Bindung ersetzt keine menschliche N3/N4-
Abnahme und keine Cowork-/macOS-Zielhostevidenz.

## RC132 – Reviewkonsistenz, Policybindung und serverseitige Statuswahrheit

RC132 schließt drei in unabhängigen Gegenreviews reproduzierte Produktdefekte.
Erstens bleibt eine gemeinsam bestätigte F7-Personenentscheidung auch dann
gültig, wenn das erste veröffentlichte Dokument das stapelweite Pseudonym bindet
und derselbe Name im nächsten Dokument deshalb schon vor dem Replay automatisch
ersetzt wird. Die alte Entscheidung wird nur akzeptiert, wenn Originalentwurf,
exakte Schreibweise und das frisch gebundene Personenpseudonym nachweislich
zusammenpassen; fremde oder verschwundene Review-IDs bleiben fail-closed.
Windows, macOS und Linux zeigen für mehrere nachweislich gleichnamige F7-
Fundstellen nur eine Personenentscheidung und wenden sie automatisch auf die
gesamte Gruppe an. Widersprüchliche Einzelentscheidungen werden damit bereits
in der Oberfläche vermieden; die gemeinsame Validierung bleibt als zweite
Schutzlinie bestehen.

Zweitens besitzt der dauerhafte Pseudonymkontext genau eine kanonische,
bytegebundene Policy-Dateiliste. Sie umfasst Privacy-Module und Kataloge,
Pseudonymkontext, Reviewmodell/-publikation, Profilwahl, relevante Core-Verträge
und Ressourcenlimits. Jede einzelne Mitgliedsänderung verändert den Fingerprint;
ein neu hinzukommendes Privacy-Modul lässt das Golden-Gate rot werden. Wegen der
materiellen F7-Regeländerung ist der Privacy-Ruleset auf `de-business/3` erhöht;
ältere Journale ohne passenden Ruleset werden nicht geraten oder fortgesetzt.

Drittens zählt die begrenzte Präindex-Aliasauflösung tatsächlich besuchte Fenster
und damit auch wiederholte Cachetreffer. Hochrepetitiver Text kann das
50.000-Fenster-Arbeitsbudget nicht mehr umgehen. Der normale attestierte Index
bleibt davon unberührt.

Cowork liefert die vollständige nutzersichtbare Startmeldung jetzt als
serverseitigen `user_status` durch die echte MCP-Grenze. Skill, Prompt und
MCP-Instruktionen geben ihn nur wörtlich wieder. Dasselbe gilt für einen
ausdrücklichen nachträglichen Ergebnisordnerwechsel einschließlich Netzwerk-/
Cloud-Sync-Hinweis; die einzelnen Booleschen Felder sind nur Transportmetadaten.
Ein noch nicht gezeigter
Netzwerk-/Cloud-Sync-Hinweis bleibt nach einer abgebrochenen Quelldateiauswahl
lokal gespeichert und wird erst beim nächsten bestätigten Handoff verbraucht.
Standalone gruppiert die bereits zugelassenen Quellen sichtbar in direkt lesbar
und lokal zu konvertieren; gesperrte oder verschlüsselte Quellen bleiben korrekt
dem vorgeschalteten Admissiongate zugeordnet. Reale PDF-Goldenfälle decken
Formulare, Signatur, Anhang, JavaScript und Verschlüsselung im paketierten Parser
ab; dabei wurde eine echte PDF.js-`Map`-Integrationslücke behoben.

Die Standalone-Fortsetzung ist zusätzlich an den gespeicherten
Privacy-/Pseudonymkontext gebunden. Ein alter Anonymisierungslauf mit einem nicht
mehr aktuellen Ruleset wird weder im Verlauf noch im globalen Zustand als
fortsetzbar angeboten; er erscheint terminal fehlgeschlagen und fordert eine
neue Auswahl der Originaldateien. Bereits veröffentlichte Export- oder
Zuordnungsschulden bleiben unabhängig davon reparierbar, weil sie keine
Privacy-Verarbeitung wiederholen. Tritt nach einem gültigen Executor-Claim eine
ungefangene Ausnahme auf, stabilisiert der Worker jede noch offene Position mit
dem ursprünglichen festen Fehlercode nach derselben begrenzten Retry-Policy wie
die reguläre Einzelverarbeitung. Reine Markdown-Konvertierung erzeugt dabei
weiterhin keine Zuordnung. Eine Worker-Annahme ist in der Oberfläche nur ein
Startnachweis, niemals eine Abschlussbestätigung.

Ein historischer gestoppter, zu prüfender oder noch zu exportierender Lauf sperrt
die nächste lokale Quellenwahl nicht. Datei- und Ordnerpicker, Drag-and-drop und
die Funktionswahl bleiben verfügbar; nur tatsächliche Vorbereitung,
Verarbeitung oder ein blockierter Core sperren eine neue Aufnahme. Der globale
Fortsetzen-Hinweis navigiert ausschließlich in den Verlauf. Der dortige
Fortsetzen-Knopf bindet weiter exakt die konkrete Laufkennung. Unter
**Einstellungen und Hilfe** wird nun derselbe aktuelle Ergebnisstamm angezeigt
wie unter **Verarbeiten**.

Alle Aussagen dieses Abschnitts sind E0-Code-/Testevidenz. RC132 ist noch nicht
an PKG-04, INT-13, ein Releasearchiv oder menschliche N3/N4-Abnahme gebunden.

## RC131 – generalisierte Fortsetzungs- und DOCX-Residualkorrektur

Ein realer RC130-Standalone-Lauf erreichte Konvertierung und visuelle Prüfung,
stoppte danach aber bei vier fachlichen Zweiwortwerten in generisch beschrifteten
DOCX-Tabellen. Die Werte waren weder Quell-Namensanker noch Teil des privaten
Personenwörterbuchs; der unabhängige Residual-Prüfer hatte sie konservativ als
`PERSON_CANDIDATE` eingeordnet. RC131 erkennt diese Begriffe und weitere
professionelle Zweiwortphrasen in bewerteten Skill-/Kompetenzmatrizen
kontextgebunden als Inhalt, ohne die neutrale Tabellensperre für einen echten
Namen zu öffnen.
Der reale, von RC130 erfolgreich konvertierte Markdown-Inhalt durchläuft den
aktuellen Privacy-Kern byte-idempotent sowie den vollständigen
Verifikations-/Publikationspfad erfolgreich.

Die zweite Korrektur ist absichtlich nicht dokumentspezifisch: Der gemeinsame
Classifier für Erstverarbeitung und Sammelreview erlaubt Wiederaufnahme nur
für explizite transiente Codes. Ein zurückgekehrter unbekannter Fehler ist
`INTERNAL_FAILURE`; `RESIDUAL_PII` bleibt als eigener terminaler Grund erhalten.
Nur die Recovery eines verwaisten `processing`-Checkpoints oder ein Fehler nach
atomarer Veröffentlichung darf `PROCESSING_INTERRUPTED` setzen. Identische
transiente Fehler dürfen höchstens zwei Fortsetzungen erreichen und werden beim
dritten Fehlschlag terminal als `RETRY_LIMIT_EXCEEDED` gebunden; eine fehlende
Konvertierungsisolation ist kein transienter Zustand. Nach dem atomaren Rename
bleibt ein verifiziertes Paket für die Adoption erhalten, während ein vorhandenes
beschädigtes oder strukturell unsicheres Paket als `RECOVERY_FAILED` stoppt.
Damit können weder Standalone noch Cowork eine deterministische oder dauerhaft
technische Pipelineabweichung endlos als fortsetzbar anbieten.

Der Releasekandidat aus Commit `d4d269bd777012ce4fff2fc04ea9b961e5b5fcc3`
ist inzwischen paketgebunden: Der lokale Windows-PKG-04-Lauf erzeugte zwei
bytegleiche Standalone-ZIPs (SHA-256
`f475c305976215bb72ff4c8d183df4a153d6561dc8f3e3785c41adf98f559f63`),
bestand beide Paket-/Worker-/nativen Smokes und schrieb die INT-13-Bindung.
GitHub-Lauf `34396545170` bestand denselben nativen Bundle-, IPC-, Signatur-,
Architektur- und Zweifachbauvertrag auf macOS Intel und ARM64. Lauf
`34396542203` baute und verifizierte die drei getrennten Cowork-Zielpakete.
Diese elf Archive, Prüfsummen und die SBOM stehen als Vorabrelease
`v3.2.0-rc131` bereit. Sichtbare menschliche N3/N4-UAT bleibt davon getrennt
offen.

Die automatische CI ist nun risikobasiert und bleibt trotzdem genau ein stets
startender Ubuntu-Job: reine aktuelle Dokumentation läuft nur durch `test:docs`, Code durch
`test:product:ci`, gemischte Änderungen durch beide. Unbekannte oder nicht
auswertbare Diffs fallen auf beide Gates zurück. Alle nativen, Security-, OCR-
und Paketworkflows bleiben manuell; der Cowork-Paketworkflow startet
standardmäßig nur das günstigere Windows-x64-Ziel statt aller drei Plattformen.
Damit werden UAT-/Release-Nachweise nicht abgeschwächt, aber nicht mehr mit
gewöhnlichen Dokument- oder Entwicklungspushes vermischt.

## RC130 – portable Windows-Helferpfade und reale Testisolation

Die Windows-spezifischen Aufrufe für Datei-/Ordnerauswahl und das kontrollierte
Beenden eines Kindprozessbaums werden nun unabhängig vom ausführenden Testhost
mit `path.win32` zusammengesetzt. Damit entstehen auch unter Linux und macOS
die echten Windows-Pfade zu PowerShell und `taskkill.exe`; die Runtime auf
Windows bleibt funktional unverändert. Exakte Vertragstests sichern alle drei
Helferpfade.

Der CI-nahe Linux-Lauf deckte außerdem zwei Testannahmen auf, die nur unter
Windows isoliert waren. Audit-/Exportdaten besitzen jetzt auch in den
Realprozess- und Publikationstests einen expliziten temporären Datenroot. Das
IPC-Integrationstestbild prüft plattformgleich genau eine Abschlussanzeige:
ein noch lebender Elternprozess darf ein gepuffertes Ereignis präsentieren,
bei echtem Elternausfall übernimmt weiterhin der separat getestete Worker.
Produktcode wurde dafür nicht durch Mocks ersetzt. E0-Paket- und
Zielhostnachweise müssen aus dem finalen RC130-Commit entstehen. Die komplette
CI-Produktsuite ist auf Windows und zusätzlich mit dem gepinnten Node 22.23.2
auf einem nativen Linux-Dateisystem grün.

## RC129 – Windows-Pfadvertrag hostunabhängig geprüft

Der automatische RC128-Linux-Lauf `34375438144` erreichte den korrigierten
Startup-Guard, deckte danach aber eine zweite Windows-spezifische
Testannahme auf: Der Helfer für Claudes temporäre Windows-Projektion nutzte
beim plattformneutralen Vertragstest den Pfadparser des Linux-Hosts. RC129
wertet diesen ausdrücklich Windows-eigenen Vertrag immer mit `path.win32`
aus. Das ändert das Verhalten auf Windows nicht, macht Erkennung,
Profil-Fallback und Identitätsvergleich jedoch auf jedem Testhost
reproduzierbar. Die begonnenen RC128-Paketläufe wurden abgebrochen; sämtliche
E0-Paket- und Zielhostnachweise müssen aus dem finalen RC129-Commit entstehen.

## RC128 – plattformneutraler realer Startup-Guard-Nachweis

Der automatische RC127-Linux-Lauf `34373724221` bestätigte zunächst den neuen
Repository- und LF-Guard. Zwei nachgelagerte Realprozess-Tests präparierten
ihren privaten Datenroot jedoch nur über die Windows-Variable `LOCALAPPDATA`.
Linux wählte vertragsgemäß `XDG_DATA_HOME` beziehungsweise den Home-Fallback;
dadurch testeten Präparation und Erwartung unterschiedliche Verzeichnisse.

RC128 bindet beide echten Node-Childprozesse über den absoluten,
plattformneutralen Produktvertrag `EU_PRIVACY_DATA_ROOT` an genau den zuvor
präparierten Testroot. Bootstrap, Startup-Transaktion, Journal-/Marker-I/O und
Fehlerprojektion bleiben real; es wurde kein Mock eingeführt. Die begonnenen
RC127-Plattformläufe wurden nach diesem Befund abgebrochen. PKG-04/INT-13 und
sämtliche Zielpakete müssen deshalb aus dem finalen RC128-Commit neu entstehen.

## RC127 – installierbare Zielpakete und belastbarer CI-Guard

Der reale RC126-Lauf `34369709771` hat alle drei zielsystemspezifischen
Cowork-Runtimes und ZIPs erfolgreich gebaut. Erst der zusätzliche Universalbau
stoppte mit `BUNDLED_PLUGIN_ARCHIVE_LIMIT`: Drei gebündelte Laufzeiten können
nicht gemeinsam unter Anthropics 50-MB-Grenze für manuell hochgeladene
Plugin-ZIPs bleiben. RC127 erzeugt deshalb im All-Targets-Lauf ausschließlich
die drei vorgesehenen Windows-x64-, macOS-x64- und macOS-arm64-ZIPs. Die
Größenbegrenzung bleibt unverändert; sie wird nicht zur Umgehung der
Herstellervorgabe angehoben.

Der automatische CI-LF-Guard prüft jetzt die Git-Indexbytes und nimmt nur den
byteinventorierten Upstream-`node_modules`-Teil der deaktivierten OCR-Runtime
aus. Eigene Runtime-, Produkt- und Dokumentationsquellen bleiben geprüft; ein
Treffer nennt künftig den Pfad. RC126 bestand PKG-04/INT-13 lokal und der
macOS-ARM64-Zieljob lief vollständig grün. Der Intel-Zieljob belegte Build,
Signatur, Architektur und privaten IPC-Start, meldete beim anschließenden
Programmende aber einen vermeintlichen Sidecar-Nachläufer. Die Messung hatte
bis dahin alle direkten WebView-Kindprozesse gleich behandelt. RC127 beendet
den verwalteten Sidecar vorsorglich sowohl beim Tauri-`ExitRequested` als auch
beim finalen `Exit`; der native macOS-Test bindet PID, Prozessname und
Kommandozeile an den tatsächlichen Sidecar. Diese RC126-Nachweise dienen der
Diagnose, werden aber wegen des neuen Quellcommits nicht als RC127-UAT-Evidence
übernommen.

PKG-04/INT-13, die drei Cowork-Zielpakete und beide macOS-Standalone-Pakete
müssen für den finalen RC127-Commit erneut erzeugt werden.

## RC126 – plattformneutrale Cowork-Runtime-Lizenz

Der RC125-Sammelbuild `34367064924` hat nach drei erfolgreich geprüften
Zielruntimes den Universal-Paketbau mit `BUNDLED_PLUGIN_LICENSE_MISMATCH`
gestoppt. Die Originalarchive enthalten denselben Node-Lizenztext: Windows mit
CRLF, macOS mit LF. Die normalisierten UTF-8-Inhalte und Hashes sind identisch.
RC126 kanonisiert deshalb ausschließlich CRLF zu LF, bevor Lizenzdatei und
Runtime-Evidence geschrieben werden. Ungültiges UTF-8, NUL, unplausible Größe,
abweichender Text oder manipulierte Evidence bleiben fail-closed. Ein
Regressionstest bindet beide realen Zeilenendungsvarianten; der formale UAT-
Versionshelfer hält nun auch Kampagnenvorlage und Branchbeispiele synchron.

Der fehlgeschlagene RC125-Build ist keine Release-Evidence. PKG-04/INT-13 und
alle Zielpakete müssen nach dem RC126-Commit erneut erzeugt werden.

## Formale N3/N4-Abnahme ist vorbereitet, noch nicht durchgeführt

DS-095 führt für beide Produkte einen gemeinsamen, aber nicht vermischten
Abnahmeweg ein. N3 bindet technische E1-Zielhostevidence an Commit, Version,
Paket, SHA-256, OS und Architektur. N4 führt erst danach die bestehenden
Cowork-UAT-01–06 und Standalone-S01–23 als beobachtete E2-/E3-Abnahme mit
Accessibility-, Fach-, Datenschutz-, Security- und Architektururteil aus.

Für die zwei benannten Personen existieren getrennte Windows- und macOS-
Evidencevorlagen, eine Kandidatenmanifestvorlage, ein konfliktfreier Git-Ablauf
und eine gemeinsame GO-/NO-GO-Vorlage unter
`docs/acceptance/FORMAL_UAT`. Beide verwenden denselben festgeschriebenen
`main`-Commit; die Zielpakete und Hashes bleiben plattformspezifisch. Der Rahmen
ist E0-geprüfte Vorbereitung, aber noch keine N3-/N4-Evidence. Der Windows-
Kandidat RC134 ist aus Commit `583d71929a279fb57370a19c11776fc54aebc2d0`
mit ZIP-Hash und PKG-04/INT-13 gebunden. Vor dem gemeinsamen N3/N4 fehlen noch
die Cowork- und macOS-Pakete/Hashes aus demselben festgeschriebenen Commit sowie
die tatsächliche Architektur des Test-Macs.

## Intel-/ARM64-Zielhost- und App-Bundle-E0 vom 09.09.2026

Der manuell und kostenbestätigt gestartete GitHub-Actions-Lauf
[`34285518668`](https://github.com/renepuhlmannarbeit/msg_gbh_DataSecure/actions/runs/34285518668)
ist für Commit `487bfe1f4ede640880dac317a06ae2c2f1f5efe9` auf einem echten
`macos-14`-Apple-Silicon-Runner vollständig grün. Er kompiliert und prüft den
nativen POSIX-Supervisor, die gepinnte selbsttragende Node-/Konverterruntime,
sämtliche Standalone-, Konverter- und Rust-Verträge, den real isolierten
Office-/PDF-/OCR-Worker, Clippy mit `-D warnings`, den Tauri-Release-Build sowie
die Architektur von App, Core-Sidecar und Supervisor. `file` und `lipo` weisen
alle drei als Mach-O `arm64` aus. Es wurden keine Secrets, Caches, Pakete,
Diagnosen oder Artefakte hochgeladen.

Der separat gestartete Intel-Lauf
[`34318293471`](https://github.com/renepuhlmannarbeit/msg_gbh_DataSecure/actions/runs/34318293471)
ist für Commit `1cf2d5349d848bc60ff35f7c12341754b8d91bc3` auf dem echten
`macos-15-intel`-Runner ebenfalls vollständig grün. Derselbe Prüfpfad bestätigt
den real isolierten Office-/PDF-/OCR-Worker, Clippy, den Tauri-Release-Build und
App, Core-Sidecar sowie POSIX-Supervisor jeweils als Mach-O `x86_64`. Auch dieser
Lauf verwendete keine Secrets, Caches oder Artefakt-Uploads.

Die erweiterten Läufe
[`34321954381`](https://github.com/renepuhlmannarbeit/msg_gbh_DataSecure/actions/runs/34321954381)
auf Apple Silicon und
[`34322534571`](https://github.com/renepuhlmannarbeit/msg_gbh_DataSecure/actions/runs/34322534571)
auf Intel sind für Commit `52437999ad04a1aa37c05485228aba2980d11cbe`
ebenfalls vollständig grün. Sie bauen mit der exakt gepinnten Tauri-CLI jeweils
das echte `DataSecure Standalone.app`, prüfen Info.plist, Mindestversion,
Ad-hoc-Signatur (`codesign --deep --strict`) und alle drei nativen Architekturen.
Eine isoliert kopierte App startet anschließend den gebündelten Core über die
private IPC-Grenze, initialisiert den plattformrichtigen Datenroot und beendet
App sowie Sidecar ohne verwaisten Prozess. Damit ist das flüchtige, ad-hoc
signierte App-Bundle auf beiden Architekturen automatisiert E0-belegt.

Die nachfolgenden Läufe
[`34334520861`](https://github.com/renepuhlmannarbeit/msg_gbh_DataSecure/actions/runs/34334520861)
auf Apple Silicon und
[`34335259239`](https://github.com/renepuhlmannarbeit/msg_gbh_DataSecure/actions/runs/34335259239)
auf Intel sind für Commit `06c2669daffdd414153cb3392df2df930c1b1dbf`
vollständig grün. Je Ziel wird das Distributions-ZIP zweimal bytegleich gebaut,
gegen Manifest, SHA-256, SBOM, Rust-/Node-Lizenzen und ausführbare Dateimodi
geprüft, entpackt, nochmals mit `codesign`/`lipo` geprüft und aus genau diesem
entpackten Paket durch App → private IPC → Core gestartet. ARM64 umfasst 579
Einträge und 115.143.802 Byte mit SHA-256
`86b79e8c7633bb964e19f0867432936be6fbd0546de166fa147da55227e721a8`;
Intel umfasst 579 Einträge und 118.176.134 Byte mit SHA-256
`61aad77a7b6eaeaada20972a2de329319cc4c1a53d988325b18437e9f6ea4e70`.
Beide Engineeringpakete wurden für genau einen Tag als Actions-Artefakt
bereitgestellt.

Nicht daraus abgeleitet werden Finder-/Gatekeeper-Bedienung, tatsächlich
beobachteter Fensterstart, Picker, Drag-and-drop, VoiceOver, reale Performance
oder menschliche UAT. Diese E1/E2-Nachweise bleiben auf beiden Architekturen
offen. Linux x64 glibc besitzt inzwischen einen getrennten nativen AppImage-
und Distributionsnachweis; dessen sichtbare Desktop-, Dateidialog-,
Dateimanager-, Accessibility- und Performance-UAT bleibt ebenfalls offen.

## Linux-x64-AppImage- und Distributions-E0 vom 09.09.2026

Der manuell und kostenbestätigt gestartete GitHub-Actions-Lauf
[`34356576842`](https://github.com/renepuhlmannarbeit/msg_gbh_DataSecure/actions/runs/34356576842)
ist für Commit `84fd616c65665f3c7a31426bd722206c7145b6a6` auf
`ubuntu-22.04` mit glibc 2.35 vollständig grün. Ohne Secrets oder Buildcache
prüft er Produkt- und Konvertierungsverträge, den echten isolierten
Office-/PDF-/OCR-Worker, den nativen POSIX-Supervisor, Rust/Clippy, sämtliche
ELF-x64-Architekturen und den dynamisch aus dem AppImage ermittelten
Tauri-Ressourcenroot.

Das entpackte AppImage und anschließend dasselbe AppImage aus dem verifizierten
Distributions-ZIP starten jeweils über den echten `AppRun`-Einstieg. Beide
Läufe erreichen ein sichtbares X11-Fenster, Frontend, Sidecar, Service und die
ersten beiden privaten IPC-Antworten; ein über den Window Manager ausgelöstes
normales Schließen beendet App und Sidecar ohne verwaisten Kindprozess. Das
Distributions-ZIP wurde zweimal bytegleich gebaut und gegen Manifest, SBOM,
Lizenzen, SHA-256 und ausführbare Dateimodi geprüft. Sein SHA-256 ist
`177b976399785b010937ba17fde738b14f3eed94b4d78f94ea4491736f93eaee`;
das enthaltene AppImage hat SHA-256
`bd25febd291328202b62e48edea9e46c4e696c6b329c4efe6255041c6f498853`.
Das Engineeringpaket `DataSecure-Standalone-linux-x64-glibc-84fd616c65665f3c7a31426bd722206c7145b6a6`
wurde als Actions-Artefakt bis zum 10.09.2026 bereitgestellt. Eine menschliche
Linux-UAT für reale Desktopumgebung, Picker, Drag-and-drop, Dateimanager,
Accessibility, Performance, Installation und Update/Rollback bleibt offen.

## Aktueller Entwicklungsstand RC125 – unabhängige Revalidierung

Der vollständige RC124-Stand wurde erneut gegen die am 08.09.2026 abrufbare
offizielle Anthropic-Dokumentation, beide Produktprojektionen, Runtime-, Prompt-,
IPC-, Paket-, Recovery- und Dokumentationsverträge geprüft. Die zentrale
Produktgrenze bleibt korrekt: Originale dürfen nur über den DataSecure-
Betriebssystempicker in einer nachweislich lokalen Claude-Desktop-/Cowork-Sitzung
mit laufendem Plugin-MCP eingehen. Cloud-Cowork läuft inzwischen standardmäßig
auf Anthropic-Infrastruktur; eine geöffnete Desktop-App macht daraus keine lokale
Sitzung. Standalone bleibt davon vollständig unabhängig.

Zwei technische Reviewbefunde sind geschlossen. Der Cowork-Prompt erzeugt die
aktuelle Sechs-Format-Regel nun direkt aus einem benannten Vertragsbaustein und
enthält keinen still ersetzten historischen Vier-Format-Satz mehr. Außerdem
prüft der SEA-Crashvertrag nach der Markdown-first-Erweiterung beide `await`-
Konvertierungszweige sowie das Await innerhalb der gemeinsamen Extraktionsschicht,
bevor ein `extracted`-Checkpoint veröffentlicht werden darf. Dadurch ist der
Test wieder an die wirkliche Laufzeitstruktur gebunden, ohne die Invariante
abzuschwächen.

## Aktueller Entwicklungsstand RC124 / DS-093

Das Cowork-Plugin akzeptiert über seine lokalen Datei- und rekursiven
Ordnerpicker jetzt zusätzlich XLSX und PPTX. Beide Quellen werden im
netzgesperrten lokalen Pluginprozess genau einmal über den bereits
ausgelieferten isolierten Office-Parser in neutrales Markdown extrahiert. Nur
dieses Markdown erreicht anschließend denselben Privacy-Core wie TXT,
Markdown, CSV und DOCX. Originalbytes, Pfade, Dateinamen, private
Zwischenstände und Mappings werden dabei nicht an Claude zurückgegeben.

Quellenabdeckung und Datenschutzprüfung bleiben zwei getrennte Aussagen:
`source_extraction_coverage` beschreibt, dass bei XLSX/PPTX nur der extrahierte
Markdown-Inhalt betrachtet wurde; `privacy_scope=extracted-markdown-only` und
`document_result` bestätigen ausschließlich dessen Anonymisierung. Damit wird
nie behauptet, der vollständige Office-Container einschließlich aller
Grafiken, Kommentare oder eingebetteten Objekte sei anonymisiert worden.

PDF, Scan-PDF und Bilder bleiben im Cowork-Plugin fail-closed gesperrt. Der
Standalone-Konverter kann diese Formate zwar lokal verarbeiten, seine rund
57-MiB-OCR-/PDF-Runtime ist aber weder Bestandteil des aktuellen Cowork-ZIP
noch auf den Cowork-Zielhosts abgenommen. Eine spätere Freigabe verlangt eine
kompakte gebündelte Runtime, Offline-/Netzwerkdeny-, Paket- und
Windows-/macOS-Zielhostnachweise. Der neue Office-Pfad erzeugt keinen weiteren
Bestätigungsdialog und verändert Standalone nicht.

Der Standalone-Desktop behält den letzten innerhalb derselben UI-Sitzung
fertiggestellten Ergebnislauf auch dann als exakt gebundene Öffnen-Aktion, wenn
bereits der nächste Stapel vorbereitet wird. Ein App-Neustart übernimmt diesen
Komfortzustand weiterhin nicht; ältere Läufe werden über den Verlauf geöffnet.
Die native Zielprüfung behandelt unter Windows das Reparse-Attribut nun bei
Eingabe **und** Ergebnisöffnung gleich und übergibt Junction-Ziele nicht an den
Explorer. Frontend-, Desktop-Vertrags- und Rust-Tests belegen beide Grenzen.

Der Netzwerkvertrag benennt den MCP-Hauptprozess präzise als Metadaten-,
Zustands- und Exportkoordinator: Er exportiert nur verifizierte anonymisierte
Paketbytes und verarbeitet keinen Original- oder Review-Rohtext. Parser, OCR und
Review behalten die eigene Netzwerk-Deny-Grenze; beide Plugin-Konfigurationen
werden auf den kleinen MCP-Einstiegspunkt geprüft.

## Vorheriger Entwicklungsstand RC123 / DS-092

Der Cowork-Normalweg übernimmt die gemeinsam nutzbaren Korrekturen der
Standalone-UATs, ohne dessen eigenständige Oberfläche, Konvertierungsmodus,
Verlauf, Ordnerstruktur oder wählbare Ergebnisnamen zu verändern. Personen-,
Unternehmens-, Parser-, Recovery-, Export- und Restprüfungslogik stammen
weiterhin aus demselben Core und werden in beiden Produktprojektionen geprüft.

RC124 schließt die Tabellen-Unterredaktion aus F1/F2: Standalone stellt für die
Anonymisierung eindeutige sensible Quellköpfe aus neutralen `Spalte N`-
Extraktionen wieder her; reine Konvertierung und Cowork werden dadurch nicht
verändert. Der gemeinsame Core kennt die belegten operativen Personenfelder.
Bleibt unter einer beliebigen anderen Kopfzeile ein namensförmiger Tabellenwert
zurück, verhindert ein davon unabhängiges Restgate die Veröffentlichung. Diese
bewusst konservative Grenze kann neutrale namensförmige Zweiwortwerte stoppen
und benötigt für eine Lockerung eine bestätigte Produktentscheidung.

RC124 schützt außerdem ausdrücklich bezeichnete Zugangsdaten im gemeinsamen
Privacy-Core. Benutzer-/Loginwerte, Passwörter, Passphrasen, Secrets, Token,
API-Keys, Zugangscodes und PINs werden in Zeilen und eindeutigen Tabellenspalten
durch `[CREDENTIAL_REDACTED]` ersetzt. Die Restprüfung besitzt einen separaten
Labelkatalog und stoppt verbleibende Werte fail-closed. Credential-gebundene
Vorkommen werden weder als Klarwert noch als Hash in Findings oder Diagnoseobjekte übernommen;
kommt derselbe Text zusätzlich in einer eigenständigen Personen- oder Unternehmensrolle
vor, wird nur diese fachlich eigenständige Rolle regulär pseudonymisiert und protokolliert;
unbeschriftete technische Tokens werden weiterhin nicht geraten.

RC124 erweitert die IBAN-Erkennung auf einfachen und mehrfachen Leerraum, Punkt,
Schrägstrich sowie ASCII- und Unicode-Bindestriche; Leerraum um genau ein solches
Satzzeichen bleibt zulässig. Für die belegten festen Gesamtlängen von DE, AT, BE,
GB und NL endet der Bankspan vor nachfolgenden Labels, weiteren Identifiern oder
Prosa. Auch nach einer konservativ geschützten numerischen Fortsetzung bleiben
durch unabhängige Detektoren abgesicherte Folgefelder sichtbar; unbekannte
Formularfelder bleiben dagegen Teil der konservativen Schutzgrenze. Unbekannte
Länderlayouts werden nicht anhand einer fremden Länderlänge gekürzt.

Der gemeinsame Telefonkontext deckt nun auch häufige deutsche Briefphrasen wie
„Rufen Sie mich an unter“, „Melden Sie sich unter“, „Rückfragen unter“ und
„telefonisch unter“ ab. Die Grammatik erlaubt nur eng begrenzte Empfänger- und
Anredeformen, bleibt auf einer Zeile und macht das Wort `unter` allein nicht zum
Telefonlabel. Technische Abruftexte, Uhrzeiten und plausible Kalenderdaten
werden dadurch nicht redigiert. Redaktor und unabhängiges Restgate sind mit
Positiv-, Negativ-, Unicode- und adversarischen Fällen belegt.

Einfache, gleich breite Tabellen werden nicht mehr allein wegen eines Wortes wie
`Mitarbeiter`, `Kunden`, `Personal`, `Fall` oder `Abteilung` als strukturell
mehrdeutig eingestuft. Eindeutige Personenfelder werden weiterhin redigiert;
unter einer nicht katalogisierten Überschrift stoppt ein namensförmiger Wert am
unabhängigen `PERSON_CANDIDATE`-Gate. Das ist absichtlich enger als die erste
F8-Auftragsfassung: `Rechnungs`, `Fall`, `Akten` oder `Abteilung` pauschal als
Personenspalten zu behandeln hätte die F2-Sicherheitsgrenze aufgehoben und
fachliche Zweiwortwerte über-redigiert. Nur tatsächlich mehrzeilige,
breitenabweichende oder überlange sensible Tabellenstrukturen erzeugen den
strukturellen Ambiguitätsstopp. Die Rekonstruktion entscheidet dabei je Spalte:
Eine korrekt zusammengesetzte Geburtsdatumsspalte kann eine ungelöste Steuer-
oder Zugangsdaten-Nachbarspalte nicht mehr maskieren.

Stapelweit gespeicherte einwortige Personenaliase werden in Folgedokumenten
nicht mehr kontextfrei ersetzt. Die private Registry entscheidet weiterhin,
welches vorhandene v1-/v2-Pseudonym zu einem Alias gehört; ob eine konkrete
Fundstelle eine Person bezeichnet, entscheidet ausschließlich der aktuelle
Dokumentkontext. `Herr Einkauf`, `Ansprechpartner: Sommer` und entsprechend
beschriftete Tabellen verwenden das frühere Pseudonym, während `Der Einkauf`
und `Im Sommer` unverändert bleiben. Auch in einem Mischdokument erteilt ein
beschrifteter Fund keine dokumentweite Ersetzungslizenz. E0 einschließlich
serialisierter Fortsetzung ist grün; echter OS-Neustart und fachliche UAT
bleiben E1/E2.

Auch die Aufnahme eines ausdrücklich bezeichneten Personennamens ist jetzt
syntaktisch begrenzt: Das Label bleibt schreibweisenunabhängig, der unmittelbar
folgende Namenspräfix wird dagegen ohne globales Case-Insensitive-Flag erkannt.
Damit wird aus `Autor: Schmidt schrieb dies.` ausschließlich `Schmidt` zur
Identität; `schrieb dies` bleibt Inhalt und derselbe Name erhält in späteren
Dokumenten dasselbe Pseudonym. Zeilen- und Inline-Labels verwenden dieselbe
Logik, vollständig kleingeschriebene explizite Feldwerte bleiben unterstützt.

F7 ist mit DS-096 geschlossen. Eine enge, zeilenlokale Satzsubjekt-/
Tätigkeitsgrammatik reserviert plausible unbeschriftete Prosanamen, die der
normale Kontext nicht eindeutig auflöst, vor der automatischen Redaktion. Der
bestehende Sammelreview lässt die konkrete Stelle als Person anonymisieren oder
als Nicht-Person beibehalten. Die erste Wahl bindet das stapelweite
Personenpseudonym; derselbe bereits gebundene vollständige Name wird in späteren
Dokumenten automatisch gleich anonymisiert. Ein noch nicht gebundener möglicher
Name muss innerhalb eines Sammelreviews einheitlich entschieden werden;
„beibehalten“ gilt nur für die dabei geprüften Fundstellen. Fachphrasen werden
über Positiv-/Negativfälle gegengedeckt, und Reviewmetadaten bleiben rohwertfrei.

F17 ist begrenzt. Eine lokale, nicht als Release-Benchmark gebundene Beobachtung
zeigte bereits bei einem kleinen synthetischen Präindex-Zustand eine mehrsekündige
Aliasfenstersuche. Weil der fehlende Klartext-Startindex aus HMAC-Bindungen nicht
rekonstruiert werden kann, prüft DataSecure kleine Altstapel weiterhin exakt,
stoppt aber nach 50.000 besuchten Aliasfenstern – einschließlich wiederholter
Cachetreffer – mit einer festen Aufforderung zur erneuten Originalauswahl. Aktuelle Journale verwenden unverändert den attestierten
Startindex und sind von dieser Upgradegrenze nicht betroffen.

`open_result_folder` löst nun ausschließlich den sichtbaren Laufordner des
aktuellsten Cowork-Stapels auf. Ist genau dieser Lauf noch aktiv, fehlgeschlagen
oder noch nicht vollständig exportiert, öffnet DataSecure weder den allgemeinen
`DataSecure-Output`-Stamm noch ein älteres Ergebnis. Rekursive Ordnergrenzen
verwenden außerdem produktneutrale `SOURCE_FOLDER_*`-Fehlercodes; Cowork meldet
damit eine korrigierbare Auswahlsperre statt eines irreführenden Pickerfehlers.
Pfade und Dateinamen bleiben in beiden Fällen vollständig lokal.

Die Produktgrenze bleibt bewusst: Cowork anonymisiert TXT, Markdown, CSV und
streng geprüfte DOCX mit neutralen Ergebnisnamen. Die reine Markdown-
Konvertierung, breite Konverter-/OCR-Runtime, Verlaufstabelle, sichtbare
Zuordnung und wählbare Benennung bleiben Standalone-Funktionen. Dadurch bleibt
das normale Cowork-Paket klein und sein Ablauf besteht nach der einmaligen
Ergebnisordnerwahl weiterhin nur aus Quelle wählen, lokal abwarten und Ergebnis
öffnen beziehungsweise auf ausdrücklichen Wunsch in Claude auswerten.

Alle folgenden RC-Abschnitte sind chronologische Entwicklungsevidenz. Für den
aktuellen Produktumfang und bei Widersprüchen gelten ausschließlich der
RC123-Abschnitt oben, das Entscheidungsregister und die dort verlinkten
Verträge; ältere Abschnitte dürfen keine aktuelle Produktzusage erweitern oder
einschränken.

## Vorheriger Entwicklungsstand RC121

Der reale RC120-UAT mit der neutral referenzierten Evidence-Datei
`UAT-DOCX-COMPLEX-001` deckte eine
Produktinkonsistenz auf: Die reine Konvertierung konnte rund 13.000 Zeichen
Markdown extrahieren, der Standalone-Anonymisierungspfad stoppte dieselbe Datei
jedoch wegen Word-Custom-XML, Klassifizierungsmetadaten und Grafiken pauschal mit
`PARSER_COVERAGE_UNVERIFIED`. DS-090 führt DOCX in Standalone deshalb durch den
bereits isolierten Markdown-first-Pfad. Gültiger, nichtleerer Markdown-Inhalt
wird vollständig anonymisiert; die unvollständige Abdeckung des ursprünglichen
Word-Containers bleibt davon getrennt sichtbar.

Der echte Dokumentgegenlauf über den gebündelten Konvertierungsworker erkennt
18 Identifikatoren, wählt lokal das Personalprofil, besteht das Residual-Gate
und veröffentlicht ein Ergebnis mit `privacy_scope=extracted-markdown-only`.
Der reale Paket-Smoke deckte zusätzlich Markdown-escapte E-Mail-Adressen wie
`lina\.testfeld@example\.test` auf; die strukturierte Erkennung umfasst nun den
vollständigen Quellspan statt nur des Nachnamens. Die persönliche Quelldatei
wird nicht ins Repository übernommen; synthetische DOCX- und E-Mail-Fixtures
binden beide Fehler als Regression. Cowork bleibt unverändert streng und stoppt
dieselben nicht abgedeckten DOCX-Strukturen. Beschädigte, verschlüsselte, aktive
oder leere Quellen bleiben in beiden Produkten gesperrt.

## Vorheriger Entwicklungsstand RC120

Die sichtbare `DataSecure-Zuordnung.csv` ist jetzt wieder ein striktes Mapping:
Jede Zeile benennt eine Quelle und genau ein bereits atomar veröffentlichtes,
vorhandenes Ergebnis. Gestoppte Dateien werden nicht mehr als künstliches
„Kein Ergebnis“-Ziel eingetragen; ihre festen Fehlercodes bleiben im privaten
Laufzustand sowie in Abschluss und Diagnose erhalten. Ein vollständig gestoppter
Lauf erzeugt keinen leeren Ergebnisordner und keine sichtbare Zuordnung. Auch
historische All-stopped-Zeilen bieten keine Öffnen-Aktion mehr, können aber als
bereits veröffentlichte Benutzerdateien unverändert bestehen bleiben.

## Vorheriger Entwicklungsstand RC119

Der UAT-Lauf `Lauf-20260907-163522-142350c1` ist nicht freigabefähig: In den
vier DOCX-Ergebnissen blieben `Anna Berger`, `Murat Kaya`, `Sofia Lindner` und
`Jonas Richter` sichtbar. Der DOCX-Konverter lieferte die eindeutige
Tabellenzeile `| person | <Name> |`; der gemeinsame Personenankerkatalog kannte
aber nur andere Feldbezeichnungen. Weil die bisherige Restprüfung denselben
Katalog verwendete, blieb auch das Release-Gate blind.

RC119 ergänzt den fehlenden expliziten Anker und einen absichtlich unabhängigen,
engen Restprüfer für genau diese Tabellenform. Alle Vorkommen des jeweiligen
Namens werden dadurch im gesamten konvertierten Markdown demselben
Personenpseudonym zugeordnet. Der direkte Gegenlauf mit den vier ursprünglichen
DOCX-Dateien entfernt alle vier Klarwerte und liefert keine Restbefunde. Der
reproduzierbare 100-Dateien-Korpustest führt diese Anonymisierungsprüfung künftig
automatisch aus; die allgemeine PII-Regression und der komplexe 15-DOCX-Korpus
sind ebenfalls grün. Ein neuer Paketkandidat ersetzt RC118 erst nach den
vollständigen Standalone-/Paketprüfungen.

## Vorheriger Entwicklungsstand RC117

RC117 erweitert die reale Word-Interoperabilität und den ausführbaren UAT-
Korpus. Der DOCX-Preflight akzeptiert jetzt ausschließlich die bekannten,
internen und nicht ausführbaren Microsoft-Beziehungen `classificationlabels`
und `stylesWithEffects`; externe Ziele, Lookalikes und alle unbekannten
Beziehungen bleiben fail-closed. Der WordprocessingML-Parser ignoriert nur die
namespacegebundenen DrawingML-Layoutknoten `align`, `posOffset`, `pctHeight` und
`pctWidth`, die keinen Dokumenttext darstellen. Fremde Namespace-Bindungen
bleiben gesperrt.

Ein neuer deterministischer UAT-Korpus liefert 15 vollständig fiktive, visuell
geprüfte DOCX mit zwei, vier oder acht Seiten. Neun enthalten Personen,
Unternehmen, Kontakt-, Adress- und Bankdaten; sechs kontrollieren neutrale
Fachinhalte. Fünf Dokumente wiederholen dieselbe Person und dasselbe Unternehmen
und belegen damit die stapelweit konsistente Pseudonymisierung. Der reale
Admission-, Parser- und Anonymisierungstest ist für alle 15 Dateien grün; eine
Neuerzeugung ergab 15/15 bytegleiche DOCX. Die beiden Standalone-Funktionen
lassen sich anhand von `EXPECTED_RESULTS.csv` getrennt menschlich prüfen.

## Vorheriger Entwicklungsstand RC116

Der sichtbare RC115-UAT-Lauf mit 102 Ergebnissen wurde vollständig gegen seine
`DataSecure-Zuordnung.csv` geprüft: Alle 102 CSV-Zeilen hatten ein vorhandenes,
eindeutiges Ziel; es fehlte kein Ergebnis. Der Lauf legte jedoch sämtliche
Ergebnisse flach als `Dokument-NNN-anonymisiert.md` ab und reduzierte die Quellen
auf ihre Basisnamen. Damit war die Zuordnung technisch vollständig, aber für
einen ausgewählten Verzeichnisbaum fachlich nicht ausreichend.

DS-089/091 / BL-010.33 korrigieren die Ursache am Beginn der Datenkette. Die sichere
Ordneraufnahme übergibt jetzt den Wurzel-relativen Quellpfad an Queue, Journal
und Export. Neue Standalone-Läufe spiegeln die komplette Unterordnerstruktur;
bei Anonymisierung wählt der Anwender vor Start zwischen
`bereich/Dokument-001-anonymisiert.md` und
`bereich/quelle-anonymisiert.md`. Genau die tatsächlich erzeugte Beziehung
steht in der Zuordnungsdatei. Reine Konvertierung erzeugt entsprechend
`bereich/quelle.md` ohne Zuordnungsdatei. Pfadsegmente werden vor dem Anlegen
jedes Zielverzeichnisses validiert und die bestehenden Link-/Identitätsgates
bleiben aktiv. Vorhandene RC115-Läufe werden bewusst nicht umbenannt oder
umgeschrieben; Cowork behält seine neutralen flachen Ergebnisnamen.

Fokussierte Aufnahme-, Export-, Markdown- und Standalone-Vertragstests sowie
die vollständige Produktsuite (61 Basisgruppen und 114 direkte Testdateien)
sind grün. Der echte Paket-Smoke nimmt vier Formate über einen verschachtelten
Ordner auf und prüft Folder-Admission, Worker, Ergebnisbaum und jede
Mappingbeziehung. Das ungebundene RC116-Windows-Archiv hat 110.219.069 Byte
und SHA-256
`e074266284f36b5cf6057c077b6927dfa87b191eb354f0734d5e298baa414c88`.
Paketprüfung, realer Worker-/History-/Sidecar-Smoke und beide Produktmodi sind
grün. Der Kandidat ist Entwicklungsnachweis; commitgebundene PKG-04-/INT-13-
Evidence und sichtbarer Zielhost-UAT bleiben getrennt offen.

## Vorheriger Entwicklungsstand RC115

Standalone verarbeitet XLSX, PPTX, PDF/Scan-PDF sowie PNG/JPEG/BMP im
Anonymisierungsmodus jetzt über denselben bereits bewährten Konverter wie bei
der reinen Markdown-Erzeugung: Die Quelle wird genau einmal in Markdown
extrahiert und anschließend wird ausschließlich dieser erzeugte Markdown-Inhalt
anonymisiert. Ein gültiger, nichtleerer Inhalt darf auch bei unvollständiger
Quellenabdeckung verarbeitet werden; leere OCR, beschädigte oder unsichere
Quellen stoppen weiterhin fail-closed.

Das Ergebnis führt zwei voneinander unabhängige Aussagen: Der
**Extraktionsstatus** beschreibt, ob die ursprüngliche Quelle vollständig in
Markdown abgebildet werden konnte. Der **Anonymisierungsstatus** bestätigt nur
die Prüfung des extrahierten Markdown-Inhalts. Eine XLSX-, PPTX-, PDF- oder
Bildquelle wird daher niemals allein aufgrund einer erfolgreichen
Markdown-Anonymisierung als vollständig abgedeckt bezeichnet. Hinweis,
Ergebnismanifest und Compliance-Kopf tragen dieselbe Trennung.

Die Produktgrenze liegt nun zentral bei 200 Dateien und weiterhin 500 MiB.
Rekursive Ordneraufnahme, Renderer, privater IPC-Vertrag, Rust-Hülle und Worker
verwenden dieselbe Grenze. Der bislang irreführend scheiternde 102-Dateien-
Korpus wird dadurch vollständig aufgenommen; konkrete Größen- und
Formatfehler bleiben als eigene lokale Fehlercodes sichtbar. Sichtbare
Zuordnungsdateien erhalten ein UTF-8-BOM, damit Excel Umlaute und Gedankenstriche
ohne Mojibake öffnet.

Die vollständige Produktsuite und die gezielten 200-/201-Dateien-Grenztests
bestehen. Zusätzlich hat der echte portable Windows-Kandidat den Paket-,
Worker-, History- und isolierten Sidecar-Smoke einschließlich einer realen
XLSX-zu-Markdown-zu-Anonymisierung bestanden. Das ungebundene RC115-Archiv hat
110.218.340 Byte und SHA-256
`90b8587ed984c4b704789dc6ecaa9e9df9b19230faa3eccf2dd50e741598530f`.
Es ist Entwicklungsnachweis; native UAT und eine ausdrückliche INT-13-Bindung
bleiben davon getrennt.

## Vorheriger Entwicklungsstand RC112

DS-088 schließt zwei Bedienlücken vor dem Start: Eine vorbereitete Auswahl kann
dateiweise korrigiert oder vollständig geleert werden, ohne Quellen zu ändern
oder einen Stapel zu starten. Derselbe indexgebundene, begrenzte Vertrag gilt
für beide Standalone-Funktionen und durchläuft Renderer, Tauri, private IPC und
Application Service. Unter **Verarbeiten** ist der exakte Ergebnisordner zudem
direkt erreichbar, sobald ein vollständiger sichtbarer Lauf existiert.

Reine Konvertierung exportiert jetzt unter dem Quellbasisnamen mit `.md` und
deterministischen Kollisionsnummern. Da diese Namen selbsterklärend sind,
entfällt `DataSecure-Zuordnung.csv`; die zugehörige Verlaufsaktion ist gesperrt.
Legacy-v3-Exporte bleiben unverändert final. Die vollständigen Standalone-,
Rust-, Export-, Executor-, Dokument- und realen ZIP-Smokes sind aus dem
Arbeitsbaum grün. Das ungebundene RC112-Windows-Archiv hat 110.216.378 Byte und
SHA-256 `0c4679dfa2d602b9484083385d2925bd3e53022e343e1a7eea84c3a089980492`.
Es ist Entwicklungsnachweis, aber bis zu einem sauberen commitgebundenen Build
und menschlichem E2-Test kein neuer INT-13-Kandidat.

## Vorheriger Entwicklungsstand RC111

RC111 führte den neutralen breiten Standalone-Pfad ein; die aktuelle
Weiterentwicklung trennt Extraktions- und Anonymisierungsstatus. Der neutrale
Extraktionsvertrag bindet den gemeldeten
`source_type` jetzt an die tatsächliche Dateiendung; vertauschte oder unbekannte
Typen stoppen mit `FORMAT_COVERAGE_UNVERIFIED`. Ein echter Mischstapel aus
direkter TXT- und konvertierter XLSX-Quelle wurde in beiden Reihenfolgen sowie
über Prozessabbruch und Fortsetzung geprüft. Personen- und Unternehmenslabels
bleiben dabei stapelweit stabil und genau einmal veröffentlicht. Eine nutzbare
breite Extraktion teilt diese Labels mit den direkten Dokumenten.

PPTX validiert vor der Extraktion sämtliche XML- und Relationship-Teile gegen
DTD/Entity-Angriffe und Strukturgrenzen. PDF stoppt bei Annotationen, Outline
oder XMP-Metadaten; standardisierte Dokumentmetadaten werden im reinen
Markdown-Modus sichtbar und begrenzt erhalten. Die reale Konvertersuite umfasst
31 Gruppen und prüft bei XLSX, PPTX, Text-/Scan-PDF, PNG, JPEG und BMP die
Markdown-first-Übergabe sowie den fortbestehenden Stopp bei leerer OCR. Die
Originalcontainer werden nie als Originalformat anonymisiert. Standalone erzeugt
zuerst eine Markdown-Extraktion und anonymisiert jeden vertraglich gültigen,
nichtleeren Inhalt. Eine `incomplete` Quellenabdeckung bleibt separat in Hinweis
und Manifest sichtbar; der Anonymisierungsstatus bezieht sich ausschließlich auf
den extrahierten Markdown-Inhalt.

Der native Windows-Launcher protokolliert nun getrennte, inhaltsfreie Checkpoints
für WebView-Profil, Setup, Seitenaufbau, Frontend und IPC. Dadurch lässt sich
ein Zielhostfehler vor `page_loaded` von einem späteren Sidecar-/IPC-Fehler
unterscheiden. Der commitgebundene RC111-PKG-04-Nachweis ist aus dem sauberen
Quellcommit `b543589f3250a6ab57ddd5bc3a144f03a24ee026` abgeschlossen und INT-13
ist an genau diesen Kandidaten gebunden.
Die vollständige RC111-Produktsuite besteht mit 61 Basis-/114 direkten
Testdateien; Rust 16/16, 30 reale Konvertergruppen, Dokumentgates sowie frische
Cowork- und Standalone-Prüfungen sind grün.

Der erste PKG-04-Lauf aus sauberem RC111-Commit
`d45252f971e1f2f8737bf4af22d511c30ca3f430` baute Kandidat A und bestand Paket-,
Worker-, History- und Sidecar-Smokes. Nach dem Windows-Neustart wurde PKG-04 aus
dem sauberen Commit `c77ec592aa95f323bd5b1efe6301b111e7f2f225` erneut
ausgeführt. Beide Läufe erreichten `webview_build_started`, aber nicht
`webview_build_completed` (`STANDALONE_NATIVE_WEBVIEW_STARTUP_TIMEOUT`);
Kandidat B, Receipt und INT-13-Bindung wurden daher korrekt nicht erzeugt. Ein
zusätzlicher Start des bereits gebundenen RC109-Archivs scheiterte auf demselben
aktuell laufenden Host ebenfalls vor `page_loaded` und Sidecar-Start. Das grenzt
den Befund auf die jetzige Host-/WebView-Testumgebung ein und ist kein belegter
RC111-Produktregressionsfehler. RC109 bleibt als historisch erfolgreich
gebundener Kandidat bestehen; eine neue Bindung erfordert einen vollständig
grünen PKG-04-Lauf auf einem funktionsfähigen Zielhost.

Die anschließende unabhängige Startpfadanalyse hat diesen Befund präzisiert:
Der Test verwendete einen WebView-UDF im Checkout beziehungsweise Tempbaum,
ersetzte die Desktop-Umgebung vollständig und besaß zwei UDF-Autoritäten. Der
korrigierte Vertrag verwendet den normalen automatischen Tauri-Fensterstart,
genau einen zufälligen UDF unter `LocalAppData`, entfernt nur bekannte
Injektionen und isoliert erst den Sidecar vollständig. Ein neu gebauter RC111-
Arbeitsstand und das unveränderte RC109-Archiv erreichten damit Frontend, Core
und beide IPC-Startantworten. Der historische Kontrolllauf endete erst bei der
sicheren Bereinigung einer noch gesperrten Cachedatei fail-closed. Dieser
Kontrollbefund betrifft nicht den neuen Kandidaten: Beide RC111-PKG-04-Builds
waren bytegleich, bestanden ihre Paket-/Worker-/History-/Sidecar- und sichtbaren
nativen Windows-Smokes und bereinigten jeweils ihr eigenes Profil vollständig.

## Basisstand RC109

Aktueller Korrekturlauf: [archivierte Gesamtreview-Umsetzung](../../tasks/archiv/2026-09-06-rc109-review-korrekturen.md)
mit gemeinsamer Review-/Fortsetzungsentscheidung, konsistenten Verlaufszählern,
struktureller XLSX-Extraktion, BMP32-Korrektur, echter MCP-Schemavalidierung und
endgültigen Async-Testurteilen. Architektur/UML und Dokumentindex trennen beide
Produkte und DS-085/086. Der abschließende Korrekturstand besteht die volle
Produktsuite (57 Basis-/114 direkte Testdateien). Der Restschuldblock ergänzt
Unicode-/Kontaktgrenzen, den geschützten Support-Review-Worker, typisierte
Diagnose, DS-069-Skillfälle und frühe Bereinigung eindeutig verwaister Intakekopien.
Erste reine Core-Verträge und ein produktübergreifender Fingerprint-/Golden-
Nachweis für TXT/Markdown/CSV/DOCX, fünf Profile, Review und frische
Abbruchfortsetzung sind hinzugekommen. 27 echte Konvertertestgruppen
und zwei frische Produktbauten bestehen die Prüfung. Architektur-, Status-App-
Browser-, Dokument- und Rusttests sind zusätzlich separat grün; genaue
Nachweise und aktuelle Artefakthashes stehen im oben verlinkten Korrekturbericht.

Keine pauschale Fertigmeldung: Der einzelne AppKit-Mac-Sammelreview und der
Mac-Sichtbarkeitsadapter sind E0 implementiert und statisch/vertraglich geprüft;
ihre native Ausführung auf Intel- und ARM-Macs ist noch nicht belegt. Sieben
transportneutrale Core-Verträge einschließlich Start, Zweck, Fortschritt und
Ergebnisprojektion sind in beiden echten Produktprojektionen gebunden. Die
Golden-Abdeckung des unterstützten Anonymisierungsumfangs ist E0 abgeschlossen;
native Zielhost- und Fachabnahme bleibt offen.
Der DOCX-AlternateContent-Vertrag wählt bekannte Word-Textfelder über die
Namespace-URI und fällt sonst genau einmal zurück oder stoppt. Reale Office-
Interoperabilität bleibt offen. Der Windows-Paketbau erzeugt jetzt ein
zielgebundenes Rust-Lizenzinventar ohne `NOASSERTION` und bindet alle 259
erreichbaren Nicht-Dev-Crates an die SBOM.
Die Status-App bleibt nach Revalidierung absichtlich eine Start-Momentaufnahme;
eine terminale Projektion aus derselben Antwort wäre falsch. Ihr Edge-/axe-Gate
ist jetzt reproduzierbar. Adaptive Parallelisierung wird erst nach Zielmessung bewertet.
Native Zielhost-/Bedien-/Fachabnahmen sind davon getrennt im Backlog geführt.

DS-087 / BL-010.30 ergänzt im Standalone-Anonymisierungsmodus eine einmalige,
neutrale Extraktion für XLSX/PPTX/PDF/Scan-PDF/PNG/JPEG/BMP vor dem bestehenden
Privacy-Core. Anonymisiert wird die erzeugte Markdown-Repräsentation, nie der
Originalcontainer. Der Vertrag enthält weder Zweck noch Publikationskennung; es
wird kein rohes Markdown-Zwischenartefakt veröffentlicht. Vertraglich gültiges,
nichtleeres Markdown tritt unabhängig von `complete` oder `incomplete` in PII-,
Pseudonym-, Review- und Residualprüfung ein. Ergebnis und Manifest führen
Quellenextraktionsabdeckung und Anonymisierungsstatus getrennt. Leere OCR sowie
unsichere Quellen stoppen weiterhin. Ein nicht bestätigtes Ende des isolierten
Konverters bleibt auch im breiten Journal-Schema `/6` als
`termination_unconfirmed` bis zur lokalen Statusanzeige erhalten. Cowork bleibt
auf TXT/MD/CSV/DOCX.

DS-086 / BL-010.29: Standalone startet auf einer kurzen Startseite. Verarbeiten
und Betriebsart sind nicht vorausgewählt. Der Verlauf zeigt die 20 neuesten
Verarbeitungen mit eigenen Ergebnis-, Zuordnungs- und Fortsetzungsaktionen.
Abschluss und Wiederherstellung wechseln weder den Tab noch öffnen sie einen
Ordner automatisch. Die Anzeigegrenze löscht keine älteren Ergebnisse.
Private Laufbindung bleibt über Neustart und Ergebniszielwechsel erhalten;
ein unbekannter oder nicht mehr verfügbarer Lauf fällt nie auf den neuesten zurück.
Quelltests, Edge-/axe-Prüfung und echter Windows-Paket-/Worker-/History-Smoke
stehen grün; beide nativen Windows-Starts mit normalen Hostrechten ebenfalls.
Der lokale Engineering-Kandidat ist
`dist/DataSecure-Standalone-3.2.0-rc109-windows-x64.zip` (110.211.662 Byte,
SHA-256 `807940d1a48846c5de9e898691e45027d934fb84e5b3d64ef7f8031f79d271e1`).
[Review und Nachweisgrenzen](../../tasks/archiv/2026-09-06-rc109-start-verlauf-review.md).
Der commitgebundene RC109-Kandidat und seine Nachweisgrenzen stehen im folgenden
Abschnitt.

## Historischer geprüfter Kandidat RC111

RC111 aus sauberem `main`-Quellcommit
`b543589f3250a6ab57ddd5bc3a144f03a24ee026` ist an INT-13 gebunden. PKG-04
bestand am 07.09.2026: zwei unabhängige saubere Builds, bytegleiche ZIPs,
Desktop- und Core-Binaries sowie beide echten Paket-/Worker-/Windows-Starttests.
Je Paket wurden beide Modi, elf Konvertierungsergebnisse plus fehlerhafte CSV,
Namenerhaltung, konkrete Laufzuordnung und die optionale Supportspur geprüft.
ZIP: **110.211.527 Byte**, SHA-256
`6086d1eb0701c50b77be630bdbcce3d562fab391e92aa5d0bdfeea1eba869f8f`;
Desktop-SHA-256 `db320ef02f9682087b63fe668859c22f6b91422b2e4c9636a0413ff69cdc62fe`,
Core-SHA-256 `0d0f5e39f9f3d9587bc19f73eab3c2c9c4903fd02d6dbf9c853dd81b3d95fad4`.
Receipt und INT-13-Bindung:
`dist/pkg-04/b543589f3250a6ab57ddd5bc3a144f03a24ee026/`.
Die vollständige Produktsuite (61 Basis-/114 direkte Testdateien), Rust 16/16,
30 echte Konvertertestgruppen und Dokumentationsgates sind grün. Das Receipt
bindet außerdem Windows 10.0.26200 x64 und die maschinenweit vorhandene
WebView2-Runtime 152.0.4191.66 inhaltsfrei an den Nachweis.
Sichtbare Anwenderabnahme und native Mac-Pakete bleiben offen;
der Windows-Pilot ist keine allgemeine Layout-/OCR-Vollständigkeitsgarantie.

## Historischer Kandidat RC109

RC109 aus `6bf7d05747e151ba8f846849229495e9fca4c041` besitzt einen eigenen
PKG-04-/INT-13-Nachweis. ZIP: 110.211.662 Byte, SHA-256
`807940d1a48846c5de9e898691e45027d934fb84e5b3d64ef7f8031f79d271e1`.
Dieser Nachweis bleibt historisch erhalten und wird nicht als RC111-Evidence
umetikettiert.

## Historischer Kandidat RC108

RC108 aus `a742333e8ef80b445729d4bede6a91a2b8f13207` besitzt einen eigenen
PKG-04-/INT-13-Nachweis. ZIP: 110.168.168 Byte, SHA-256
`d1151365ebea6fa92e9d7b546d715e962d8787593707cedabcfb3f703c63b893`.
Dieser Nachweis gilt nur für RC108 und wird nicht als RC109-Evidence verwendet.

## Historischer Kandidat RC107

RC107 aus `7b88a81ff577aaa270f1354d75365b2df4a4666e` besteht die vollständige
Produktsuite (40 Basis-/111 direkte Testdateien, einschließlich 2.000 Eingaben),
zwölf Rust-Tests und den abgeschlossenen PKG-04-Zweifachbau. Beide ZIPs,
Desktop- und Core-Binaries sind bytegleich; beide Kandidaten bestehen den echten
Vierformat-/Fehlerfolgelauf und den isolierten nativen Windows-Start.
ZIP: **36.071.549 Byte**, SHA-256
`01907871eb8664597d2df5e576cf9e2a490c88ec0e38e1af867a555fe1a0f015`.
Receipt und INT-13-Bindung liegen unter
`dist/pkg-04/7b88a81ff577aaa270f1354d75365b2df4a4666e/`.
Der Cowork-ZIP-Build desselben Quellstands ist ebenfalls grün.
Dies belegt nicht den anschließenden Funktionsausbau, macOS oder die sichtbare
Explorer-/Finder-/Cowork-Anwenderabnahme. Die unten dokumentierten früheren
gescheiterten Paketversuche sind historische Gegencheck-Evidence.

## Aktueller Funktionsumfang: aktivierte Standalone-Konvertierung

Nach dem gebundenen RC107-Kandidaten wurde **Nur in Markdown umwandeln** als
eigene Standalone-Funktion durch Frontend, Rust, private IPC, Intake-v2, eigene Worker-
Nachrichten, v5-Journal, `dm_`-Store, Recovery und v4-Export verbunden. Es gibt
keine PII-Ersetzung, keinen Pseudonymseed und keinen PII-Review. Dateien wählen
oder hineinziehen, die Auswahl einzeln korrigieren oder leeren, starten,
Ergebnisse öffnen. Namen und Inhalte bleiben erhalten; Ausgaben behalten ihren
Quellbasisnamen und liegen getrennt unter `DataSecure-Markdown/Lauf-…`. Eine
Zuordnungsdatei wird nicht erzeugt. Text-/OCR-/Coverage-Hinweise werden ohne
Zusatzdialog gespeichert; schlechte oder geschützte Dateien erhalten feste
Diagnoseereignisse, der übrige Stapel läuft weiter.
Nur bereits vorhandene Konvertierungspläne mit Export-Schema
`datasecure-result-export/3` behalten ihre frühere Recovery-Zusage: War ein
solcher Plan noch nicht vollständig abgeschlossen, beendet der Replay auch
seine laufbezogene `DataSecure-Zuordnung.csv`. Der aktuelle Modus und alle neu
angelegten Läufe bleiben ohne Zuordnung.
TXT/MD/CSV/DOCX/XLSX/PPTX, PDF/Scan-PDF und PNG/JPEG/BMP nutzen einen gebündelten
Offline-Worker mit normalem Node, PDF.js, Canvas, Tesseract und DE/EN-Modellen.
Der unabhängige Integrationsreview fand und korrigierte einen gemeinsamen
Windows-Launcher-Race bei frühem Abbruch sowie fehlende v5-Snapshot-/Recovery-
Übergänge. Der neue vollständige Produkt-/PKG-04-Nachweis gehört ausschließlich
zu `a742333`; der historische RC107-Receipt bleibt Beleg für `7b88a81`.

Die vollständige RC108-Produktsuite ist grün (48 Basis-/111 direkte Testdateien),
ebenso Rust 15/15, Frontend 18/18, Dokumentationsgates und Cowork-Build. Der echte
RC108-Paketlauf besteht beide Modi, elf Konvertierungsergebnisse plus
Fehlerposition, genaue Laufzuordnung und optionale Supportereignisse. Der finale
Zweifachbau und beide nativen Windows-Starts sind mit dem obigen Receipt belegt.
Details: [RC108-Abschlussreview](../../tasks/archiv/2026-09-06-standalone-markdown-rc108-abschluss.md).

Historische Abschlussprüfung des Zwischenstands `2f173f9` am 06.09.2026:
`test:product` vollständig grün (43 Basis- und 111 direkte Testdateien,
einschließlich 2.000 Eingaben und echter 100-Dateien-Crash-/Fortsetzungsläufe),
Rust 14/14 und `test:conversion:engineering` grün. Der letzte unabhängige
Gegencheck schließt außerdem ein verfrühtes Scan-PDF-Abbruchsignal: Nach
OCR-Start wird dessen bestätigtes Prozessende abgewartet; verweigerte oder
unbestätigte Beendigung bleibt als `OCR_TERMINATION_UNCONFIRMED` erkennbar.
Die erweiterten realen Scan-PDF-Lifecyclefälle bestehen auch mit gebündeltem
Node 22. Das ersetzt weder den vollständigen Konvertierungsworkflow noch
einen neuen Paket-/INT-13-Nachweis.

## Produkt in einem Satz

DataSecure bietet ein lokales Claude-Plugin und eine eigenständige Desktop-App
zur De-Identifizierung von Geschäftsdokumenten. Originale werden lokal gewählt
und niemals automatisch verändert oder gelöscht. Nur freigegebene,
de-identifizierte Markdown-Ergebnisse dürfen Claude erreichen. Die zweite
Standalone-Kernfunktion **Nur in Markdown umwandeln** ohne Anonymisierung ist
implementiert und aktiviert; die Zielhost-/Anwenderabnahme bleibt gesondert
offen (DS-085/BL-010.28).

Neue Standalone-Anonymisierungsstapel verwenden lesbare, neustartfeste Nummern für Personen,
Unternehmen und Projekte; bestehende v1-Stapel und Plugin-Ausgaben behalten ihr
Format. Eine gemeinsame Lookup-Korrektur lädt bekannte Unternehmensbindungen im
Folgedokument wieder in die Ersetzungsliste. Native Dragdrop-Aufnahme verwendet
denselben Admissionvertrag wie der Picker und verlangt weiterhin den expliziten
Start. Die Cowork-Abschlussansicht bindet ihren Öffnen-Knopf an den konkreten
sichtbaren Exportlauf und behauptet bei nicht verfügbarem Ziel keinen Erfolg.

RC106-Gegencheck am 05.09.2026: `test:product` vollständig grün (39 Basis-
und 111 direkt registrierte Testdateien, einschließlich 2.000 variierender
Eingaben), zusätzlich Standalone-/Rust-, Dokumentations-, Skill- und
Status-App-Gates. Der Paket-Smoke verlangt jetzt vier echte TXT/Markdown/CSV/
DOCX-Eingaben, stabile lesbare Kennungen, unveränderte Originale und die genaue
Laufzuordnung. Der RC106-Kandidat wurde aus `17a21608223dcefd96c20e4b739ff6e39d638b58`
zweimal bytegleich gebaut und an INT-13 gebunden: 36.056.971 Byte, SHA-256
`12ea72d69ff65ae6f10c3319852cd8a0b4cc5182e6607582900602bf7faecbec`.
Der Receipt unter `dist/pkg-04/17a21608223dcefd96c20e4b739ff6e39d638b58/`
belegt diesen historischen Kandidaten, nicht spätere Änderungen.
Sichtbare Dragdrop-/Finder-/Explorer-Abnahme bleibt separat.
Der erste RC106-Paketlauf bestand die vierformatige Verarbeitung; der native
WebView-Start war in der Sandbox blockiert und bestand unverändert mit normalen
Hostrechten. Der unabhängige Gegencheck begrenzt außerdem den neuen Fenster-Hook
auf optional vorhandenen Zustand bei tatsächlichem Drop, damit frühe
Fensterereignisse vor dem Tauri-Setup keinen Panic auslösen können.

### Nachprüfung und aktueller Korrekturschnitt

Nachtrag 06.09.2026: Bekannte Firmen-/Personenformen werden auch nach dem echten
Dokumentwechsel (neue Registry aus Journal) ohne erneutes Namensfeld abgeglichen.
Das schließt Klammern und weitere bereits akzeptierte Namensseparatoren ein.
Getrennte v1-Rollen-/Identitätsbindungen vermeiden falsche UNKLAR-Zuordnungen;
verschiedene Rechtsformen bleiben getrennt. Der neue optionale HMAC-Startindex
beschleunigt die exakte Mitgliedschaftsprüfung ohne persistierte Namen.
34 Registry-, 23 State-, 17 Item-, 17 Journal- und 120 PII-Fälle sind grün.
Diese gezielten Prüfungen ersetzen nicht den abschließenden neuen Zweifachbau.

Der erneute unabhängige Review fand trotz grüner RC106-Gates eine ungetrennte
native Testdatenumgebung, verlorene Polltimer, veraltete Laufanzeigen, eine
Zuordnungszusage für den falschen Vorgängerlauf und Firmenkurzformen mit falscher
PERSON-Kennung. Diese Fehler sind unter den bestehenden Storys im Backlog
mit Regressionen geschlossen. Der alte native Startnachweis belegt keine Testdatenisolation und
keine sichtbare Explorer-/Finder-Bedienung; es ist kein Datenverlust nachgewiesen.
Neue native Tests dürfen erst den explizit isolierten Profilvertrag verwenden.
Frontend-Regressionsfälle gehören jetzt zum normalen `test:product`-Profil.

Der abschließende Lifecycle-Gegencheck korrigiert außerdem einen nach Desktop-EOF
weiterlebenden Steuerprozess: EOF, defekte Frames und abgebrochene Ausgabepipes
beenden nur den Sidecar; bereits dauerhaft übergebene Stapelworker dürfen weiter
abschließen. Wartende Desktopaktionen starten nicht nach. Sieben echte
Prozess-/Worker-Szenarien und zwei Protokoll-/Startfälle prüfen das Verhalten;
Cowork besitzt bereits einen getrennten begrenzten Shutdown und benötigt keine
entsprechende Produktänderung.

Lokale RC107-E0-Evidence: `test:product` vollständig grün (40 Basis- und 111
direkte Testdateien, einschließlich 2.000 Eingaben und echter 100-Dateien-
Crash-/Fortsetzungsläufe). Nach den letzten Gegencheck-Korrekturen wurde
`test:standalone` nochmals vollständig ausgeführt: 38 Produkttests, 14
Frontendfälle, die echten Sidecar-Lifecyclefälle, 11 Desktop-, 5 Paket-, 9
MarkItDown-Vertrags- sowie 12 Rust-Tests grün. Dies ist kein Nachweis für
fehlerfreie beliebige Eingaben oder sichtbare Zielhostbedienung.

Der danach erstmals ausgeführte verschärfte Paket-Folgestapel fand einen weiteren
gemeinsamen Runtime-Fehler: Ein vollständig abgewiesener CSV-Parserlauf erhielt
keinen Fehlercode und wurde dadurch als `PROCESSING_INTERRUPTED` wiederaufnehmbar.
Der erste RC107-Build aus `ebffe87` ist deshalb ausdrücklich kein Kandidat für
INT-13. Die Korrektur klassifiziert bestätigte Parserablehnungen als `PARSE_FAILED`;
unbekannte Prozessabbrüche bleiben getrennt, Zeitüberschreitungen erhalten
`PARSER_TIMEOUT`. Erst nach dieser Korrektur und ihren Regressionen wird die
Commit-/Zweifach-Build-/Smoke-Kette erneut ausgeführt.
Der unabhängige Gegencheck bestätigt die Unterscheidung; 19 Parser-Isolations-
und 16 gemeinsame Itemprozessor-Tests sind nach der Korrektur grün, einschließlich
echter fehlerhafter CSV-Bytes. Content-Graph- und DOCX-Vertrags-/Differentialtests
bleiben grün. `PARSE_FAILED` bedeutet sichere Ablehnung, nicht zwingend einen
alleinigen Defekt der Quelldatei: Auch abgelehnte interne Parsergrenzen bleiben
gesperrt. Der Paketnachweis wird separat neu erbracht.

Auf dem Parser-Korrekturcommit `aaecf59` bestand zusätzlich die lokale
CI-Produktsuite (40 Basis- und 48 direkte Testdateien), ohne GitHub Actions.
Das neu gepackte Windows-Artefakt bestand den echten Vierformatlauf, den
vollständig abgewiesenen CSV-Folgestapel und den isolierten nativen Tauri-Start.
Die anschließende Testbereinigung stoppte jedoch vor der ersten Löschung an
einer von Windows angelegten Cache-Junction im frischen Testprofil. Dieser
Testrest bleibt unverändert; der unvollständige PKG-04-Lauf erhält keine
INT-13-Bindung. Ein korrigierter Testharness benötigt einen neuen Quellcommit
und erneut zwei vollständige Builds und Smokes.
Der Gegenlauf mit dem ersten korrigierten Harness bestätigte den nativen Start,
zeigte aber einen weiteren Testadapterfehler: Windows PowerShell lieferte für
die echte Cache-Junction keine Link-Metadaten. Auch dieser neue Testrest bleibt
erhalten. Der Harness liest nun den exakten Mount-Point-Tag und das Ziel direkt
über einen No-follow-Windows-Handle; synthetische Null-Provider- und Bufferfälle
ergänzen den Gegencheck. Kein fehlender Anzeigename erlaubt eine pauschale
Linkfreigabe. Eine erfolgreiche neue PKG-04-Kette bleibt Voraussetzung.
Der anschließend neu gestartete isolierte native Lauf bestand Start, beide
IPC-Antworten und die vollständige Bereinigung von 426 eigenen Testeinträgen.
Die zwei früheren Testprofile blieben unangetastet. Damit ist die
Harness-Korrektur E0-belegt, nicht jedoch die noch ausstehende Zweifachbindung
des abschließenden Produktcommits.

Neue Standalone-Läufe führen ausschließlich tatsächlich veröffentlichte
Ergebnisse in ihrer eigenen Zuordnung. Gestoppte Quellen bleiben im privaten
Status und in der Diagnose. Der aktuelle Laufresolver fällt niemals auf frühere
Ergebnisse zurück. Bereits veröffentlichte Altzuordnungen bleiben unverändert;
historische All-stopped-Läufe erhalten aber keine Ergebnis- oder
Zuordnungsaktion. Cowork erhält weder diese Zuordnungen noch Quelldateinamen.
Der Exportvertrag verweigert außerdem mehrdeutige Records, in denen dieselbe
Quelle doppelt oder zugleich als erfolgreich und gestoppt vorkommt. Der reale
Paket-Smoke prüft den Markdown-first-XLSX-Pfad nun auf genau eine finale
Erfolgszeile, UTF-8-BOM und das Fehlen eines vorläufigen Coverage-Stopps. Eine
Bestandsprüfung der zehn vorhandenen UAT-Läufe bestätigte: neun Zuordnungen
verweisen vollständig auf vorhandene Ergebnisse; genau der historische,
tatsächlich gestoppte Lauf enthält zwei Stopzeilen. Altdateien werden als
Benutzereigentum bewusst nicht nachträglich umgeschrieben.
Ein neuer Freigabekandidat benötigt erneut Commit-, Build- und Smoke-Evidence;
die RC106-Bindung darf nicht nachträglich umetikettiert werden.

## Belegter Produktumfang

- Cowork-Anwenderkanal heute: das zielsystemspezifische, selbsttragende Plugin-ZIP.
  Der private Marketplace ist der gleichwertige Zielkanal (DS-002/DS-067), aber
  noch nicht freigegeben: Der Build erzeugt eine streng validierbare,
  selbsttragende Git-Marketplace-Projektion mit relativer Quelle. Veröffentlichung
  in einem privaten/internen Marketplace-Repository sowie Fresh-Install- und
  Update-Nachweise bleiben BL-010.8/BL-051.2.
- MCPB: internes Engineering-Artefakt, kein Installations-, Fallback- oder
  Supportweg für Anwender.
- Anonymisierung in beiden Produkten: TXT, Markdown (`.md`, `.markdown`), CSV
  und DOCX sind freigegeben. Standalone führt DOCX sowie breite Quellen über den
  DS-087/DS-090-Verkettungspfad; Cowork verarbeitet DOCX weiterhin direkt und
  streng. Gültiger, nichtleerer extrahierter Markdown-Inhalt
  wird anonymisiert; die häufig `incomplete` Quellenabdeckung bleibt separat
  sichtbar. Im Cowork-Produkt bleiben breite Quellen bereits bei der Aufnahme
  gesperrt.
- Reine Standalone-Konvertierung: zusätzlich XLSX, PPTX, PDF/Scan-PDF sowie
  PNG/JPEG/BMP im Produktpfad aktiviert. Extraktionshinweise und Fehler bleiben
  laufbezogen sichtbar. Der Windows-Engineering-Paketnachweis ist an den oben
  genannten RC111-Commit `b543589f3250a6ab57ddd5bc3a144f03a24ee026`
  gebunden; Zielhost-/Anwenderfreigabe bleibt offen.
- Stapel: höchstens 200 Dateien und 500 MiB; nur ein aktiver Stapel.
- Bilder aus DOCX: Pixel bleiben lokal; kein auswählbarer Bildmodus und keine
  Freigabe über Claude.
- Speicherung: lokale Plain-Arbeits- und Reviewkopien ohne Schlüsselbund,
  Passwort oder zusätzliche Verschlüsselung.
- Aufbewahrung: konfigurierbar 0–14 Tage nur für temporäre DataSecure-Arbeits-
  und Reviewdaten. Quellen/Originale und fertige Exporte werden niemals
  automatisch gelöscht.
- Anonymisierungsergebnis: Markdown pro freigegebener Datei plus dauerhaft lokale private
  `DataSecure-Mapping.csv`; rekursive relative Labels und gleiche Basenames aus
  unterschiedlichen lokalen Ordnern bleiben darin kollisionsfrei unterscheidbar.
  Standalone projiziert bei Anonymisierung nach vollständigem Abschluss eine
  atomar erzeugte `DataSecure-Zuordnung.csv` in genau den sichtbaren Laufordner
  unter `DataSecure-Output`. Reine Konvertate liegen unter
  `DataSecure-Markdown`, behalten den Quellbasisnamen mit `.md` und benötigen
  keine Zuordnungsdatei; Kollisionen werden deterministisch nummeriert.
- Sichtbarer Cowork-Export: Beim ersten Lauf wird ein Ergebnisordner einmal lokal
  gewählt, die Output-Anlage geprüft und das Ziel erst danach identitätsgebunden
  gespeichert. Nur verifiziertes Markdown mit
  neutralen Namen gelangt nach `DataSecure-Output/Lauf-…`; die private globale
  Zuordnung, Originale, Review und Recovery bleiben privat. Nur ein fehlgeschlagener Export wird lokal
  vorgemerkt und beim nächsten Start oder Ordnerwechsel genau einmal nachgeholt.
  Gemäß DS-079 entsteht der sichtbare Laufordner erst, wenn der gesamte Stapel
  einschließlich eines nötigen Sammelreviews abgeschlossen ist. Klare Positionen
  bleiben bis dahin nur intern dauerhaft. Nach dem sichtbaren Abschluss ist jede
  Ergebnisdatei endgültig: vom Anwender gelöschte oder bearbeitete Ergebnisse
  werden weder überschrieben noch wiederhergestellt, und ein späterer
  Ordnerwechsel spiegelt keine früheren Läufe in den neuen Ordner. Der Outputbaum
  ist als rekursive Quelle gesperrt.
  Export-Claims werden identitätsgebunden und mit begrenztem transientem Retry
  freigegeben. Bleibt die Freigabe unsicher, melden Terminalexport und Replay
  keinen Erfolg; der gesamte betroffene Export bleibt sichtbar ausstehend.

## Claude-/Cowork-Grenze

Der lokale Plugin-MCP kann in einer lokalen Cowork-Sitzung eines bestehenden
Claude-Desktop-Deployments oder in lokalem Claude Code genutzt werden, wenn
`data-secure-local` tatsächlich verbunden ist. Lokale MCP-Server laufen laut
Hersteller nicht in Cloud-Sitzungen; Cloud-Cowork, Web, Mobil und geplante
Cloud-Aufgaben erhalten deshalb keinen Originalzugriff. Die lokale CLI 2.1.233 validiert
Quellplugin und Marketplace streng; das ist kein Fresh-Install- oder
Cowork-Laufnachweis. Bereits freigegebenes Markdown darf weiterhin in diesen
Cloud-Sitzungen verwendet werden. Die offizielle aktuelle Hostdokumentation wird vor jeder
Freigabe erneut geprüft.

## Teststand

Manifest-, Retention-, Architektur-, Format-, Picker-, Handoff-, Recovery-,
Gateway- und Dokumentenverträge sind automatisiert. Das vollständige historische
Testjournal liegt unter
[`docs/archive/2026-09/testing`](../archive/2026-09/testing/TESTING_HISTORY_THROUGH_RC84.md).
Aktuelle Testklassen und Befehle stehen in [`docs/TESTING.md`](../TESTING.md).
Automatisierte Tests ersetzen keine Windows-/macOS-Fresh-Install-, Cowork-, UX-,
Accessibility-, Security- oder Fachabnahme.

RC102 schließt den im nativen Windows-UAT sichtbaren Startfehler
`STANDALONE_IPC_FAILED`: Tauri lieferte den Ressourcenpfad korrekt in der
Windows-Verbatim-Schreibweise (`\\?\C:\…`), Node beendete sich jedoch vor dem
Sidecarstart an dem absolut übergebenen Preloadpfad. Die Desktop-Hülle prüft
weiterhin die unveränderten Paketdateien, normalisiert ausschließlich die an den
Kindprozess übergebene Pfadschreibweise und lädt den gebundenen Network-Deny-
Preloader relativ zum geprüften Arbeitsverzeichnis. Rust-Unit-, Paket- und
echter nativer EXE-Starttest verlangen bestätigte Sidecar- und IPC-Ereignisse.
Diese Tauri-spezifische Ursache existiert im Cowork-Plugin nicht; dort sichern
echte Worker-ACKs und Queue-Envelope-Validierung den vergleichbaren
Mock-/Scheinerfolgsfehler ab.

Die häufige Standalone-Statusabfrage enumeriert Recovery-Zähler und den aktiven
beziehungsweise ausdrücklich fortgesetzten Lauf gemeinsam; ohne eine solche
Laufbindung verwendet sie den jüngsten eigenen Stapel. Auch bei 1.000
aufbewahrten Journalen gibt es pro
Poll genau einen Verzeichnisscan und höchstens einen Read je Journal; die
Produktoberfläche zeigt die laufbezogene Zuordnung eines Mischstapels erst nach
einem terminalen sichtbaren Ergebnis. Die frühere RC107-Übersicht für einen
vollständig gestoppten Lauf ist durch RC120 ersetzt: Ohne Ergebnis entstehen
weder sichtbarer Laufordner noch Zuordnung; Fehlercodes bleiben in Abschluss
und Diagnose. Scheitert bei einem Mischlauf nur die Abschlussübersicht, bleibt
die Anzeige ausdrücklich `export_pending`, ohne
bereits fertige Dokumente als fehlgeschlagen zu zählen. Bei der Anonymisierung
bleibt die private globale Zuordnung zusätzlich für die lokale
Nachvollziehbarkeit erhalten.

Im Anonymisierungsmodus erkennt und entfernt der gemeinsame Kern direkte Identifikatoren einschließlich
mehrsprachiger Namensfelder, Anreden, Kontakt-URIs, Telefon-, Adress-, Steuer- und
Bankdaten. Mehrzeilige sensible Tabellenköpfe werden nur bis zur belegten
eindeutigen Struktur ausgewertet; verschobene, ungleich breite oder längere
Strukturen stoppen am unabhängigen Residual-Gate. Zusammengeführte DOCX-Zellen
stoppen, bis sie koordinatentreu unterstützt werden. Zertifizierungsanbieter und
IT-/Health-IT-Fachbegriffe bleiben kontextgebunden erhalten.

Intake, Fortsetzung und Review gelten erst nach echtem Worker-ACK als lokal
angenommen. Dieses ACK ist bewusst noch kein dauerhafter Stapelcheckpoint: Die
öffentliche Startantwort benennt bis dahin `checkpoint_pending` und behauptet
weder laufende noch bereits fortsetzbare Verarbeitung. Executor-Leases binden
ihren Eigentümer an PID und Betriebssystem-Startidentität; eine wiederverwendete
PID kann daher keine alte Lease übernehmen, während ein nicht sicher
beobachtbarer Eigentümer fail-closed blockiert.
Der lokale Hintergrundlauf geht nach der vollständigen Stapelanalyse direkt in
einen erforderlichen Sammelreview; „Später“ pausiert ohne Freigabe und ohne
zweiten Picker. Abschlussanzeige und sichtbarer Export besitzen getrennte,
dauerhafte Zustände. Detached Worker und Parser starten aus einem geprüften
versionsgebundenen Runtime-Cache; bei einer eindeutig erkannten temporären
Claude-Umleitung wird nur unter Windows das reguläre LocalAppData des bestehenden
Benutzerprofils verwendet. Der entsprechende echte Cowork-Wiederholungslauf auf
Windows und alle macOS-Zielhostnachweise bleiben offen.

Der Unterbau des eigenständigen DataSecure-Standalone-Produkts ist als
E0-Vertikalschnitt vorhanden: eine kleine technische CLI ruft die lokale Engine
direkt auf, ohne MCP-/JSON-RPC-Umweg. Vor Laden des Core wird ein eigener
`SecureDataMsg-Standalone`-Datenroot aktiviert und an Hintergrundworker
weitergereicht. Plugin und Standalone verwenden dieselbe neutrale geordnete
Start-/Recovery-Transaktion. Damit
sind Journale, Einstellungen, Review und Exporte physisch vom Claude-Plugin
getrennt. Sieben reine Core-Verträge sind von MCP-, Desktop- und
Dateisystemadaptern getrennt und durch statischen Importabschluss, isolierte
VM-Ausführung sowie echte Cross-Product-Projektionsgates abgesichert. Breitere
Format-/Profil-/Recovery-Goldenabdeckung bleibt BL-010.23. Eine reale Tauri-2-Hülle mit
nativem Datei-/Ordnerdialog, privatem längengerahmtem Sidecar-Kanal und
inhaltsfreier Rendererprojektion ist auf Windows x64 kompiliert und im
laufenden Prozess geprüft. Ein eigenes selbsttragendes Windows-x64-
Engineering-Paket wurde gebaut, verifiziert und in einem isolierten Pfad ohne
System-Node gestartet. Native, ad-hoc signierte macOS-App-Bundles wurden auf
Intel und Apple Silicon gebaut und über ihre private IPC-Grenze gestartet.
Herunterladbare macOS-Archive und Zielsystem-UAT fehlen; der Schnitt ist deshalb
noch kein freigegebenes Standalone-Produkt.
Die Standalone-Oberfläche zeigt Vorbereitung und danach passive, inhaltsfreie
Fortschrittszähler. Einen terminalen Zustand bestätigt sie dem Worker erst nach
einem tatsächlichen Renderer-Paint und nur mit der zu diesem Zustand gehörenden
inhaltsfreien Generationsnummer. Verspätete und doppelte ACKs sind inert; fehlt
das passende ACK, wird keine sichtbare Darstellung behauptet. Standalone
protokolliert den Timeout und stellt den Zustand über seine eigene UI wieder
bereit; es öffnet keinen zusätzlichen Cowork-Abschlussdialog. Der getrennte
Cowork-Abschluss nutzt unter Windows ein echtes natives `Shown`-Ereignis statt
eines bloßen Prozessstarts. Der macOS-Adapter verlangt nun ebenfalls eine
sichtbare AppKit-Fensterbestätigung (`SHOWN`). Die native Ausführung auf Intel
und Apple Silicon bleibt Zielhostevidenz.
Seit DS-086/DS-088 besitzt Standalone die drei Hauptansichten **Start**,
**Verarbeiten** und **Verlauf**. Die App startet auf **Start** ohne vorbelegte
Betriebsart. Vor dem Start können einzelne eindeutig dargestellte Dateien aus
der Auswahl entfernt oder die gesamte Auswahl geleert werden; beide Funktionen
verwenden denselben Admissionvertrag. Auswahl, Wiederherstellung und Abschluss ändern die Navigation
nicht automatisch. **Verlauf** zeigt die 20 neuesten Verarbeitungen mit
Datum, Zweck, Zählern und Status. Ergebnisordner, eine bei Anonymisierung
vorhandene Zuordnung und Fortsetzung gehören jeweils ausschließlich zur gewählten Zeile. Der Core löst dafür den
exakten sichtbaren `Lauf-*`-Ordner beziehungsweise dessen Mappingdatei auf;
ein fehlendes Ziel führt nicht zum Öffnen eines anderen Laufs.
Nur der vertrauenswürdige Rust-Host erhält dieses Ziel über den privaten
Längenframe; der Renderer erhält aus der Öffnungsaktion weiterhin keinen Pfad.
Rust validiert Existenz, absoluten Pfad, Typ und Linkfreiheit und startet danach
Explorer, Finder oder `xdg-open` ohne versteckte Fensteroption. Die Oberfläche
bestätigt den Handoff getrennt vom fachlichen Abschlussstatus. Die Diagnose
protokolliert dabei ausschließlich Aktion, Ausgang und festen Fehlercode,
niemals Pfad, Dateiname oder Inhalt. Ein Standalone-Lauf gilt erst dann als
sichtbar abgeschlossen, wenn alle Ergebnisdateien und – ausschließlich bei
Anonymisierung – seine atomar veröffentlichte `DataSecure-Zuordnung.csv`
vorhanden sind. Die Zuordnung enthält nur die lokale Quellbezeichnung und den
tatsächlich erzeugten Ergebnisnamen. Neutral ist der datensparende
Standalone-Standard; wahlweise bleibt der Quellbasisname mit `-anonymisiert`
erhalten. Die Wahl ist im v6-Stapeljournal für Wiederaufnahme und Export
unveränderlich gebunden. Reine Konvertate behalten den Quellbasisnamen; ihre
Zuordnungsaktion ist deaktiviert. Eine Ergänzung noch
unvollständiger älterer Exportprojektionen bleibt an das zugehörige private
Stapeljournal gebunden. Bereits endgültige sichtbare Exporte werden nicht
überschrieben oder wiederhergestellt. Der Cowork-Export erhält diese Datei
ausdrücklich nicht. Die
Oberfläche zeigt ihre Produktversion, damit kein älterer entpackter Kandidat
unbemerkt in eine aktuelle Abnahme gerät.
Ein geschlossener UI-Zustands-/IPC-Vertrag verhindert Rohbytes und direkten
Dateisystemzugriff im Renderer. Ausgewählte Dateinamen, Quellenordner und das
Ergebnisziel werden ausschließlich im lokalen Standalone-Fenster angezeigt und
fehlen strukturell in Diagnose, Supportspur und externen Antworten;
Pflichtzähler und Zustandsübergänge stoppen bei fehlenden, regressiven oder
widersprüchlichen Werten. Der aktuelle Zielkatalog bindet vier getrennte Pakete
an exakte Rust-Triples: Windows x64, macOS Intel, macOS Apple Silicon und Linux
x64 glibc. Das Entwicklungsziel für beide macOS-Pakete ist 13.5. Die
veröffentlichten RC140-ZIPs verlangen jedoch wegen des Supervisors Intel 15.0
beziehungsweise ARM 14.0 (MAC-20260923-01). Node selbst verlangt darin 11.0;
eine pauschale Ableitung der Produktmindestversion allein aus Node ist falsch.
Zertifikatsfreie macOS-Piloten werden ausdrücklich ad-hoc signiert
(`signingIdentity: "-"`). Ein neues GitHub-Actions-Gate bildet dafür eine
kostenkontrollierte Zielhost-Sandbox: Es ist nur über `workflow_dispatch`
startbar, verlangt eine ausdrückliche Bestätigung möglicher privater Runner-
Minuten und wählt standardmäßig nur Apple Silicon. Auf `macos-15-intel` und
`macos-14` werden die gepinnte Node-Runtime, der nativ kompilierte POSIX-
Supervisor, die vollständigen Standalone-/Konverter-/Rust-Verträge, Clippy,
der Tauri-Release-Build und im korrigierten Gate alle nativen Komponenten
einschließlich Canvas-Addon geprüft. Der erneute native Nachweis steht aus.
Es verwendet keine Secrets und keinen Cache. Ein ausdrücklicher optionaler
Upload stellt nur das verifizierte ZIP samt Prüfsumme für einen Tag bereit. Die nativen
Rohbuilds sind durch Apple-Silicon-Lauf `34285518668` auf Commit `487bfe1` und
Intel-Lauf `34318293471` auf Commit `1cf2d53` belegt. Die erweiterten Läufe
`34321954381` und `34322534571` auf Commit `5243799` bauen, signatur- und
architekturprüfen und starten zusätzlich das jeweils echte App-Bundle bis durch
die private IPC-/Core-Grenze. Die Distributionsläufe `34334520861` und
`34335259239` auf Commit `06c2669d` belegen darüber hinaus den bytegleichen
Doppelbau, Paketmetadaten, Dateimodi und den erneuten Start aus dem entpackten
ZIP. Gatekeeper, beobachtete Fenster, Picker, VoiceOver, Performance und
menschliche UAT auf Intel und Apple Silicon bleiben offen.
Rust und Tauri sind ausschließlich Buildwerkzeuge; Anwender installieren weder
Rust noch Node oder Python. Der Windows-Build wurde mit Rust 1.98.1, Tauri
2.11.5 und MSVC erfolgreich gebaut; `cargo test --locked`, Clippy,
Paketprüfung und ein isolierter Start-/Stopp-Smoke sind grün. Der Paketbau
erzeugt die geschlossene Runtimeprojektion immer frisch aus dem aktuellen
Quellbaum. Die Pilotoberfläche kann Ergebnisordner und laufbezogene Zuordnungsdatei über
getrennte inhaltsfreie IPC-Aktionen öffnen. Abschluss-, Fehler-, Review- und
Ergebniszähler stammen aus dem aktiven beziehungsweise ausdrücklich
fortgesetzten Standalone-Stapel, sonst aus dem jüngsten eigenen Stapel.
Jede Verlaufszeile behält ihre eigenen Zähler und Aktionen. Ein intern
abgeschlossenes Paket ohne vollständig sichtbaren Export erscheint ehrlich als
`export_pending`; offene Exporte werden beim Start und nach einer
Ergebnisordnerwahl erneut versucht. Ein Teilexport bindet sein Ziel vor dem
ersten Item und kann deshalb nicht auf zwei Ordner verteilt werden. Standalone-
Worker delegieren terminale Meldungen an die Tauri-Oberfläche und öffnen keinen
Cowork-Abschlussdialog. Nach Sidecar-Neustart oder verlorenem Admission-Zustand
setzt der Renderer seine veraltete Startfreigabe zurück. Die laufgebundene
Öffnen-Aktion und ein exklusiver Export-Outbox-Claim sind E0 geschlossen. Offen
bleiben Windows-UAT, Accessibility-/Performance-Messung sowie sichtbare native
UATs auf macOS Intel/ARM und Linux x64. Die maschinenlesbare Rust-Komponenten- und
SBOM-Aufbereitung ist E0 abgeschlossen; eine organisatorisch verlangte
menschliche Lizenzfreigabe bleibt davon getrennt.

RC101 schließt den im echten Windows-Piloten reproduzierten Picker-/Admission-
Defekt: Der Normalisierer liefert `{name, full, sourceBytes, sourceLabel}`; der
Standalone-Service verwendet exakt dieses Schema und liefert die lokale
Quellen-/Datei-/Ergebnisanzeige atomar mit der Aufnahmeantwort. Der zuvor
verwendete Identitäts-Mock wurde aus den betroffenen Standalone- und Cowork-
Vertragstests entfernt. Der selbsttragende Paket-Smoke nimmt nun eine echte
TXT-Datei über den extrahierten Sidecar auf und konfiguriert ein echtes lokales
Ergebnisziel. Zwei rotierende, inhaltsfreie JSONL-Spuren für Desktop und Sidecar
sind über **Diagnose öffnen** erreichbar. Dieselbe Queue wird vor Prozessstart
und im Worker vor dessen Annahmebestätigung schema-validiert; Cowork kann damit
eine strukturell unbrauchbare Warteschlange nicht mehr als übergeben melden.

Der wiederholte RC99-Gegencheck bindet alle globalen Lock-Freigaben an einen
gemeinsamen fail-closed Vertrag: eine verweigerte oder fehlgeschlagene Freigabe
kann keinen Verarbeitungserfolg mehr melden, verdeckt aber keinen bereits
laufenden Primärfehler. Der reale verzögerte Pipeline-Test erreicht wieder beide
Publikationsbarrieren und besitzt einen harten Timeout. Export-Replay zählt nach
einem Recordfehler alle weiter offenen Dateien. Standalone unterscheidet nun
Fortsetzung, offenen Export und einen vollständig sicher gestoppten Stapel auch
in UI und CLI; eine Fortsetzung gilt erst nach Startmarker und Worker-ACK.

Microsoft MarkItDown 0.1.7 ist als gepinnter, netz-/pluginfreier
DOCX-Differential-Bridge samt Vertrag und echtem synthetischem Smoke vorbereitet.
Der Engineeringpfad läuft isoliert mit `-I -S`, ohne Host-PATH/-TEMP, und wird
ehrlich als ungerahmter, nicht authentisierter Testtransport geführt;
aber `product_enabled` bleibt `false`. MarkItDown ist ein optionales
Differentialorakel; seine Python-Runtime gehört nicht zum Nutzerpaket. Der
aktive Standalone-Produktkonverter verwendet den gebündelten JS-/PDF-/OCR-Pfad
und unterstützt auch XLSX, PPTX, PDF/Scan-PDF sowie PNG/JPEG/BMP. DS-087 bindet
diese Formate im Standalone-Anonymisierungsmodus an die neutrale Extraktion und
die nachgelagerte Markdown-Anonymisierung; die Originalcontainer selbst erhalten
keine Vollständigkeitsfreigabe. Architektur,
Lieferstufen und offene User Stories stehen in
[`STANDALONE_ARCHITECTURE.md`](STANDALONE_ARCHITECTURE.md) und BL-010.9.

## Backlog-Ist je Epic

### BL-010 – Plattform und Distribution
ZIP/Marketplace sind der Cowork-Produktkanal; Standalone verwendet getrennte
zielgebundene Desktoppakete. Die selbsttragende Node-22.23.2-Runtime ist für
Windows x64, macOS Intel/ARM und Linux x64 glibc gebaut, hash-/architekturgebunden
und paketvertraglich geprüft. Ein reales Windows-Paket startete ohne System-Node;
die Standalone-App-Bundles starteten nativ auf Intel, Apple Silicon und Linux x64. Reale
Cowork-Fresh-Install-/Update-Nachweise sowie die menschliche macOS-Bedienung
bleiben offen. Linux ist kein aktuelles Cowork-Produktziel.

Die aktuelle Plugin-MCP-Konfiguration verwendet den offiziellen
`mcpServers`-Wrapper. Eine generierte Marketplace-Projektion mit relativer,
selbsttragender Pluginquelle wird streng validiert; für die Produktfreigabe fehlen
weiterhin die Veröffentlichung in einem privaten/internen Git-Repository sowie
Fresh-Install-/Update-Evidenz auf Windows und macOS.

Der Pluginserver handelt die MCP-Protokollversion gemäß DS-081 mit dem Host aus:
Er bietet den aktuellen modernen Stand `2026-07-28` über `server/discover` an
und bewahrt den getesteten Legacy-`initialize`-Pfad für ältere Claude-Hosts.
`MCP26-01` ist keine offizielle Zielversion und kein geplanter Cutover. Eine
vollständige `2026-07-28`-Konformitätsaussage ist noch nicht freigegeben; dafür
fehlt die dokumentierte offizielle Conformance-Prüfung des ausgelieferten
Pluginservers. Das Standalone-Produkt verwendet kein MCP.

### BL-003 – Product Vision und Dokumentenkanon
Vision und Kanon sind eingerichtet. Diese Konsolidierung trennt aktuelle Quellen
von historischer Evidence.

### BL-001 – Dokumentensystem und Wiederverwendung
Ein aktives Backlog, ein Register und ein Archivindex sind vorhanden.

### BL-002 – Ist-/Zielvertrag und Drift
Aktuelle Aussagen werden durch Dokumenten- und Capabilitytests geprüft; weitere
semantische Driftgates werden in diesem Schnitt ergänzt.

### BL-011 – Sicherer fortsetzbarer Stapelkern
Intake, identitätsgebundene Checkpoints/Cleanup, Resume, Mapping, Ergebnisse,
Retention und neustartfeste stapelweite HMAC-Pseudonyme sind E0-implementiert.
Zielsystem- und echte Crash-/Dateisystemnachweise bleiben offen. Eine atomare,
prozessübergreifende Intake-Reservierung sperrt bereits den Pickerstart und bleibt
bis zum dauerhaften Stapelcheckpoint bestehen. Sie kann sicher an den Worker
delegiert werden; verwaiste Eigentümer werden fail-closed behandelt und ein echter
Zwei-Prozess-Test lässt genau eine Aufnahme zu. Reale Cowork-Messungen auf
Windows/macOS bleiben BL-011.10.

### BL-012 – Nutzerreise und lokaler Review
Ein Pickerstart und ein gebündelter lokaler Review sind implementiert. Klare
Dateien umgehen den Review vollständig; Mischstapel schließen klare Positionen
vorher ab und legen nur mehrdeutige Dokumente lokal vor. Der Review zeigt
inhaltsfreie Fortschrittszähler, rot/gelbe Fundstellen, direkte
Beibehalten-/Anonymisieren-Aktionen, Rückgängig, exakte Gruppenaktionen und auf
Windows Tastaturkürzel. Reale UX-, macOS- und Accessibility-Abnahme bleibt offen.

### BL-020 – Gemeinsame Inhaltsgrenze
Content-Graph und rekursive Sicherheitsgrenzen existieren, sind aber noch nicht
für alle Zielcontainer vollständig.

### BL-021 – Text und CSV
TXT/Markdown/CSV sind im Produktallowlist; reale Zielsystemabnahme bleibt offen.

### BL-022 – OOXML-Formate
DOCX ist im Produktallowlist und für die bisher belegten Strukturen fail-closed
gehärtet. Die Auswertung ist an die tatsächliche WordprocessingML-Namespace-URI
gebunden; unbekannte XML-Entities, fremde Relationship-Namespaces und fremde
direkte Textknoten stoppen. Kopf-/Fußzeilen werden ausschließlich über die
tatsächlichen Dokumentreferenzen in kanonischer Reihenfolge gelesen. Für
die reine Konvertierung werden sie ausgegeben; für Anonymisierung werden sie
nach dieser vollständigen Prüfung gemäß DS-098 aus der Ergebnisprojektion
entfernt. Ausschließlich dort referenzierte Bilder werden ebenfalls nicht
ausgegeben. Kommentare, Fuß- und Endnoten bleiben erhalten. Für
`mc:AlternateContent` gilt eine feste Policy: bekannte Word-2010-Textfeld-
Namespaces wählen die erste unterstützte Choice, unbekannte Choices genau einen
Fallback; ohne eindeutigen Pfad stoppt der Parser. Offen bleiben reale Office-
Interoperabilitätsfixtures sowie die vollständige Kommentarabdeckung. XLSX und
PPTX werden in Cowork und Standalone Markdown-first anonymisiert; die
Extraktionsabdeckung des ursprünglichen Containers bleibt dabei ausdrücklich
`incomplete`, während nur der extrahierte Markdown-Inhalt die vollständigen
Privacy-Gates durchläuft. Breiter Office-Korpus und Zielhost-/Fachabnahme
bleiben offen.

### BL-023 – PDF-Risikogate
PDF und Scan-PDF bleiben im Cowork-Plugin ohne paketierten und nativ belegten
PDF-/OCR-Pfad sicher gesperrt. Standalone verwendet den gebündelten
Offline-PDF-/OCR-Pfad sowohl für reine Konvertierung als auch für die
Anonymisierung des extrahierten Markdown-Inhalts; dessen Hinweise sind keine
Vollständigkeitszusage für den Originalcontainer. Zielhost-/Fachabnahme bleibt
offen. Der bisherige strenge Standalone-E0-Vertrag stoppte erkannte Formulare,
JavaScript-Aktionen, Anhänge, Signaturen, Annotationen, Outline und XMP.
DS-103 lässt solche passiven Objekte im Standalone-Markdown-Weg aus und
anonymisiert ausschließlich den extrahierten Text; deren Inhalt gilt nicht
als geprüft. XFA, Verschlüsselung und unsichere Strukturen stoppen weiterhin.
Standardskonforme In-Memory-PDFs laufen dabei durch den echten paketierten
PDF.js-Parser. Diese Prüfung fand und schloss einen realen Defect: PDF.js 6
liefert Anhänge als `Map`; eine reine `Object.keys`-Prüfung hatte sie zuvor
fälschlich als leer bewertet. Genau diese `Map`-Regression ist durch ein echtes
Golden-PDF belegt. Das Gate normalisiert zusätzlich defensiv `Set`, Array und
gewöhnliche Objektprojektionen; diese Formen sind keine behaupteten beobachteten
PDF.js-Rückgaben. Vollständige Fremderzeuger-,
Layout-, OCR- und Zielhostabdeckung bleibt E1/E3 und wird nicht vorweggenommen.

### BL-024 – OCR und Rasterbilder
Engineering-Komponenten und Harnesses existieren. Der Portable-Engineering-Build
übernimmt das verifizierte Universal-OCR-Bundle vollständig; dessen geschlossenes
Manifest und Inventar, Modi, Hashes, Installationspfade mit Leerzeichen sowie
Adapter-Timeout und laufender Abbruch sind E0-geprüft. Für die reine
Standalone-Konvertierung sind Offline-OCR und PNG/JPEG/BMP integriert und im
oben gebundenen RC111-Windows-Paket Ende zu Ende geprüft. Standalone kann auch
den daraus extrahierten Markdown-Inhalt anonymisieren. Native Mac-Pakete und
Zielhost-/Fachabnahme bleiben offen. Im Cowork-Plugin bleiben eigenständige
Bilder weiterhin gesperrt; Bildpixel aus DOCX bleiben lokal.

### BL-030 – Profil und Pseudonyme
Ein neustartfester stapelweiter HMAC-Kontext ohne Keyring, Keyfile oder zusätzliche
Verschlüsselung ist E0-implementiert. Echte Cowork-/OS-Fortsetzung bleibt offen.

### BL-031 – Zertifikats- und Fundstellenkontext
Kontextregeln schützen Zertifizierungsanbieter und Fachbegriffe; Fachevidenz mit
unterschiedlichen Vorlagen bleibt offen.

### BL-032 – Mehrdeutigkeit
Unklare Organisationen stoppen zur lokalen Prüfung. Plattformgleiche Bedienabnahme
fehlt.

### BL-040 – Lokaler Export und Nachweis
Mapping und inhaltsfreie Nachweise sind implementiert; Quellen bleiben unverändert.
BL-040.5 ergänzt den einmalig gewählten lokalen Ergebnisordner. Dieser kann
optional separat mit Cowork verbunden werden; DataSecure kann die verbundenen
Cowork-Ordner weder lesen noch die Quellentrennung selbst garantieren. Der Export prüft
das Paket erneut, schreibt ausschließlich Markdown atomar unter neutralem Namen
und veröffentlicht exklusiv ohne vorhandene Benutzerdateien zu überschreiben.
Readiness und eine bereits aktive Verarbeitung werden vor einer erstmaligen
Ergebnisordnerwahl geprüft. Der lokale Abschluss bietet „Ergebnisse öffnen“; der MCP erhält weder Zielpfad
noch Mapping. Die erfolgreiche MCP-Startantwort wartet höchstens fünf Sekunden auf
die ausdrückliche, inhaltsfreie Empfangsbestätigung des Intake-Workers; Timeout,
Worker-Exit vor der Bestätigung und Abbruch räumen die Aufnahme fail-closed auf. Reale
Windows-/macOS-Cowork-Abnahme bleibt offen.

Der Ergebnisstamm ist gemäß DS-080 eine ausdrückliche geräte- und
produktlokale Benutzereinstellung. Er wird beim Start identitätsgebunden an den
Stapel übernommen und nur über „Ergebnisordner ändern“ gewechselt. Cowork stellt
keinen belastbaren Projektpfad bereit; DataSecure errät ihn nicht und fragt auch
nicht pro Projekt oder Stapel erneut. Liegt das ausdrücklich gewählte Ziel auf
einem Netzlaufwerk, geben Cowork und Standalone einmal einen Hinweis aus, ohne es
zu sperren oder eine weitere Bestätigung zu verlangen. Der Hinweis enthält keinen
Pfad; Standalone benennt zusätzlich die mögliche Übertragung der laufbezogenen
Zuordnungsdatei. Standalone unter Windows nimmt derzeit keinen Ergebnisordner
im Netzwerk an und nennt bei der Ablehnung diese mögliche Ursache
(Präzisierung DS-080 vom 27.11.2026, R-038 des RC178-Reviews). Gemäß DS-079 gibt es keine sichtbare
Teilprojektion bereits klarer Positionen in Mischstapeln.

### BL-041 – Claude-Übergabe
Nur verifizierte Markdown-Ergebnisse werden begrenzt übergeben. Reale
Berechtigungs-, Skill- und Hostabnahme bleibt offen.

### BL-043 – Cowork-Fast-Path
Der Normalweg endet nach einem lokalen Start ohne Polling. Ergebnisse werden erst
auf späteren ausdrücklichen Auftrag gelesen. Ein vollständig klarer Stapel öffnet
keinen Reviewdialog; nur echte Mehrdeutigkeiten wechseln in den lokalen
Sammelreview. Nach der einmaligen Ergebnisordnerwahl benötigt jeder weitere reine
Anonymisierungslauf nur noch die Quellauswahl. Die Startantwort wird erst als
Erfolg ausgegeben, nachdem der unabhängige Worker den Empfang der privaten
Intake-Nachricht ausdrücklich bestätigt hat.
Gerät der Stapel in einen fachlichen Reviewzustand, startet derselbe lokale Worker
den vorhandenen Sammelreview unmittelbar. Nur „Später“ oder ein sicherer Fehler
lassen ihn fortsetzbar ruhen; Claude muss keinen zweiten Toolaufruf auslösen.

### BL-044 – Sichere Datei- und Ordnerquellen
Mehrfachauswahl und rekursiver Ordnervertrag sind E0 implementiert; reale Link-/Race-
Gegenproben fehlen.
Ein lokaler Windows-RC145-Befund zeigte einen Oberordner mit ausschließlich
Unterordnern: Die Rekursion funktionierte, aber eine darin enthaltene 75-MiB-
PPTX überschritt die 64-MiB-Einzeldateigrenze. Der private Fehler wurde als
generischer Fehlercode ausgegeben und die Statusanzeige anschließend vom
Leerlauf-Poll überschrieben. Der lokale Folgekandidat erhält den spezifischen
Größenfehlercode und hält die Erklärung bis zur nächsten erfolgreichen Auswahl
sichtbar; die Sicherheitsgrenze und die vollständige Ablehnung des Ordners
bleiben unverändert. Der tatsächliche Nutzerlauf des Folgekandidaten ist offen.

### BL-047 – Performance und Ressourcensteuerung
Der Produktstandard bleibt seriell; adaptive Vorbereitung ist technisch
begrenzt, aber für RC151 nicht aktiviert oder als Releasebedingung gefordert.
Stapel, Speicher und Cowork-Seiten sind begrenzt; große
freigegebene Markdown-Snapshots werden verifiziert und höchstens 64 MiB pro
Handoff-Sitzung gehalten. Lesen, Hashen und Erzeugen des UTF-8-Index erfolgen im
Produktpfad asynchron und größenbegrenzt; ein 6-MiB-Regressionslauf belegt das
Yielding des MCP-Ereignisloops. Weitere versionsgebundene Referenzmessungen
gehören zu N3-09. Nur ein dabei belegter Engpass eröffnet eine neue
Optimierungsstory; BL-011.12 ist als aktueller Abnahmeblocker entfallen.
Der Replay fehlgeschlagener sichtbarer Exporte ist aus dem MCP-Startpfad entfernt
und zeitlich begrenzt. Ergebnislisten führen keine zweite synchrone Vollhashrunde
aus; die eigentliche Inhaltsübergabe bleibt unverändert vollständig und asynchron
verifiziert.

Ein RC109-Profilinglauf fand eine gemeinsame lokale Kostenstelle vor Parser und
Erkennung: unveränderte private Stammverzeichnisse wurden bei jedem Hilfsaufruf
vollständig neu angelegt und über sämtliche Eltern erneut geprüft. Eine
prozess- und konfigurationsgebundene Verzeichnisidentität führt die vollständige
Reparse-/Cloud-/Netzprüfung nun einmal aus und prüft danach bei jedem Zugriff alle
zurückgegebenen Verzeichnis-Inodes. Ersatz oder Umleitung stoppt weiterhin
fail-closed. Auf demselben Windows-Host sank der echte 100-Dateien-TXT/CSV/DOCX-
Lauf von 149,328 s kalt/191,247 s warm auf 22,085 s/23,532 s; alle 100 Ergebnisse
blieben freigegeben. Das ist ein lokaler Vorher-/Nachhernachweis, keine allgemeine
Hardware- oder Zielhostzusage; die Durability-Fsyncs wurden nicht reduziert.

Fach-, Workflow- und Supportdiagnose schreiben unveränderliche, zufällig benannte
JSON-Einzelereignisse. Damit können Eltern-, Intake- und Reviewprozess parallel
protokollieren, ohne eine gemeinsame JSONL-Datei per Lesen-und-Ersetzen zu
verlieren. Alters- und Mengengrenzen werden auf Datenträgerebene bereinigt;
historische JSONL-Dateien bleiben nur lesbarer Upgradebestand. Ein Diagnosefehler
bleibt ohne Einfluss auf Verarbeitung oder Freigabe.

### BL-049 – Inhalts- und Formatgrenze
Signatur-/Strukturprüfung und drei Anonymisierungsergebnisgrade sind implementiert.
Cowork nimmt XLSX/PPTX nach DS-093 an und anonymisiert ausschließlich deren
lokal extrahierten Markdown-Inhalt; PDF/Scan-PDF und eigenständige Bilder
bleiben dort gesperrt. Standalone verarbeitet DOCX und alle breiten Quellen
nach DS-087/090 Markdown-first und weist Quellenextraktion und Anonymisierung
getrennt aus. Die reine Standalone-Konvertierung besitzt denselben erweiterten
Eingabeumfang mit eigener Extraktions-/Fehlerkennzeichnung. Ein textloses Bild
neben vorhandenem nativen PDF-Text erzeugt keinen `OCR_TEXT_EMPTY`-Gesamtstopp
mehr; wirklich textleere Extraktionen bleiben vor der Anonymisierung gesperrt.

### BL-042 – Diagnose und Berechtigungen
Normal- und Supportoberfläche sind getrennt. Die inhaltsfreie Status-App besitzt
einen reproduzierbaren, vom Aufruf-CWD unabhängigen Offline-Build, DE/EN und einen
Textfallback. Sie zeigt absichtlich nur die einmalige Startantwort, nicht einen
erfundenen späteren Abschluss. Ein echter lokaler Edge-/axe-Lauf prüft alle 14
Sprach-/Zustandskombinationen, die Bridge-Allowlist und 400%-Reflow. Der Pilot
bleibt dennoch standardmäßig aus; echte Cowork-/Screenreader-/Hostabnahme fehlt.

Für konkrete Supportfälle existiert zusätzlich ein separat gebautes Debug-ZIP.
Es ergänzt einen ausschließlich manuell aufrufbaren Debug-Skill, aktiviert den
vorhandenen Supportmodus und schreibt geschlossene JSON-Ereignisse je Prozess als
unveränderliche Einzeldateien. Der normale Build behält zwei Skills und erzeugt
diese zusätzliche Spur nicht. Ein echter Cowork-Supportlauf ist E1-offen.

### BL-050 – Korpus und Qualitätsmetriken
Synthetische Korpora, 2.000 Variationen und lokale Benchmarks bestehen. Reale
Referenzhardwarewerte und kontrollierter Vorher-/Nachhervergleich fehlen.

### BL-051 – Installations- und Hostabnahme
Artefaktprüfungen bestehen lokal. Fresh Install, Marketplace, Update, Rollback und
100-Dateien-/500-MiB-Lauf sind menschlich offen.

### BL-052 – Menschliche Abnahme
Das aktuelle synthetische UAT-Kit ist vorbereitet. Anwender-, IT/Health-IT-,
Datenschutz-, Accessibility- und Architekturfreigaben sind offen.

Die vollständige Vorgeschichte bleibt unter [`docs/archive`](../archive/README.md)
zugänglich und darf diesen Iststand nicht überschreiben.
