# Entscheidungs-Traceability

Stand: 16.10.2026 · 3.2.0-rc180 · veröffentlicht Standalone RC179 (Mac- und Windows-Test-Pre-Release, 28.11.2026), Linux RC159 / Cowork RC151

RC178-Review R-043 (BL-010.13, BL-010.14, BL-047.6) → Offene Laufdetails
zeigen während Verarbeitung und Bereitstellung den vorhandenen Fortschritt.
Der vollständige Ergebnisabgleich wartet auch bei älteren eingeblendeten
Läufen auf das Worker-Ende, da die Dokumentsperre gemeinsam genutzt wird.
Die Sidecar-API beantwortet veraltete Abgleichanfragen währenddessen mit
`STANDALONE_BUSY`. Nach Ende des Workers kann ein offener Bereich den
Abgleich laden, auch bei einer unterbrochenen Bereitstellung. Die bestehenden
Dateibindungen, Belegprüfungen und Eigentümersperren bleiben maßgeblich.
`test-standalone-workspace.js` und `test-standalone.js` prüfen die Übergänge.

RC178-Gegenprüfung des Datenschutzkerns (BL-050.6, R-033, R-017) →
Die Rollenangabe „Projektleitung“ und Namenslisten hinter Anwesenheitslabels
erzeugen im Standalone dieselben quellgebundenen Fundstellen wie bestehende
Personenhinweise. Fach- und Abteilungsangaben sind Gegenproben. Eine im
Dokument belegte mehrteilige Identität wird auch in Punkt- und
Unterstrich-Kennungen maskiert. Ein isolierter Bezeichner belegt weiterhin
keine Identität. Die formale Prüfung, was davon im Ergebnis publiziert
werden darf, läuft über den bestehenden Review- und Freigabepfad.

RC178-Review R-019 und R-034 (BL-050.6) → Die frühere Standalone-Oberfläche
(`frontend/index.html`, `frontend/app.js`, `frontend/styles.css`), ihr Test
`test-standalone-frontend.js` und die Browser-Fixture
`tests/manual/standalone-ui-browser.mjs` sind entfernt. Das Hauptfenster lud
sie seit der Umstellung auf `frontend/workspace.html` nicht mehr, sie wurde
aber weiter paketiert. Einträge weiter unten, die diese Dateien nennen,
beschreiben den damaligen Stand und sind nicht nachgezogen. Die geladene
Oberfläche besteht aus `workspace.html` mit `workspace.js`,
`workflow-presentation.js`, `document-review.js` und `text-positions.js` sowie
der eingebetteten `review.html` mit `review.js`.
`test-standalone-loaded-frontend-contract.js` hält fest, dass der paketierte
Ordner nichts anderes enthält; `test-standalone-workspace.js` und
`test-standalone-desktop-contract.js` prüfen Verhalten und Vertrag an diesen
Dateien. `workspace.js` erklärt jetzt auch `SOURCE_FOLDER_UNSUPPORTED_FILES`,
`STANDALONE_NO_ADMISSION`, `BATCH_PSEUDONYM_CAPACITY_EXCEEDED` und
`STANDALONE_RESULT_BINDING_UNAVAILABLE`, die bisher nur die frühere Oberfläche
erklärte (R-034). Der Einzelabgleich der 52 entfallenen Tests hat zwei
Verhalten gezeigt, die der geladenen Oberfläche fehlten und jetzt in
`workspace.js` stehen: der einmalige, pfadfreie Hinweis auf einen
Ergebnisordner im Netzwerk (R-035; BL-002, BL-040.5, DS-080) und die Namen und
Gründe der Dateien einer abgelehnten Auswahl samt fünf weiteren Erklärungen
und den Hinweisen auf übersprungene Begleitdateien und bereits enthaltene
Dateien (R-036; BL-010.46). `test-standalone-workspace.js` prüft beides.
Ohne Aufrufer in der geladenen Oberfläche bleiben die
nativen Befehle `remove_admitted_source`, `open_review_window`,
`open_local_ledger` und `shutdown`; sie sind nicht entfernt.

RC178-Review R-038 (BL-002, BL-040.5, DS-080) → Standalone unter Windows nimmt
keinen Ergebnisordner im Netzwerk an: `tauri-contract/src/export_directory.rs`
(`open_directory`) lässt nur einen Laufwerksbuchstaben zu,
`gateway/result-folder-config.js` (`inspectRoot`) lehnt ein Netzlaufwerk mit
Laufwerksbuchstaben ab. Beides ist unverändert. Geändert ist die Meldung:
`frontend/workspace.js` nennt bei einer mit `AI_EXPORT_CONFLICT` oder
`STANDALONE_OPERATION_FAILED` abgelehnten Ordnerwahl das Netzlaufwerk als
mögliche Ursache; `test-standalone-workspace.js` prüft das. Die Zusage in
`PRODUCT.md` ist für Standalone unter Windows eingeschränkt (Präzisierung
DS-080 vom 27.11.2026). Der Hinweis aus R-035 ist dort nicht erreichbar.

RC178-Review R-039 (BL-010.13, DS-086, BL-050.6) → Die Sperre der
Dokumentkontrolle (`document-reviews/control.lock`, eine Datei für alle Läufe)
blieb liegen, wenn ihre Freigabe viermal hintereinander auf eine belegte
Betriebssystemsperre traf; in der Desktop-App galt sie dann bis zum Neustart
als belegt und hielt einen arbeitenden Stapel an.
`gateway/standalone-document-control.js` wartet bei der Freigabe jetzt rund
zwei Sekunden statt 185 ms und fragt danach mit derselben, vor der Aktion
erfassten Berechtigung bis zu zehn Minuten weiter. Der Aufrufer erhält seine
Ablehnung wie bisher; der Eintrag wird weiterhin nie ohne bestätigte eigene
Freigabe entfernt. Dasselbe gilt für den synchronen Weg derselben Funktion
(`gateway/standalone-history-store.js`, `notice-summary.lock`).
`test-standalone-document-control.js` prüft Wartezeit, Fortsetzung, ihre
Grenzen und den Schutz eines späteren Eintrags. `gateway/batch-lock-release.js`
(Stapelsperre) blieb dabei unverändert; siehe R-041. R-037: Die
Testhelfer `standalone-packaged-markdown.mjs`,
`standalone-packaged-anonymized-ocr.mjs` und `standalone-packaged-ocr-review.mjs`
lassen beim Warten auf den Ergebnisordner auch `STANDALONE_BUSY` zu.

RC178-Review R-040 (BL-010.13, DS-086; BL-010.14, DS-110) → Nach der letzten
Datei stellt der Arbeitsprozess die Ergebnisse bereit und endet erst danach
(`gateway/batch-worker.js`). Der Zustand des Core hieß in dieser Zeit bei
einem neuen Lauf `preparing` und bei einem fortgesetzten `export_pending`.
`standalone/application-service.js` (`status`) meldet sie jetzt zusätzlich als
`delivering: true`: beobachteter Lauf entschieden, nichts in Verarbeitung,
Annahme offen oder Arbeitsprozess dieses Core noch am Leben. Die Zustandsnamen
und die Annahmeprüfung der Hülle sind unverändert. `frontend/workspace.js`
richtet sich nach dem Merkmal: Laufkarte und Verlaufszeile heißen dann
„Ergebnisse werden bereitgestellt“, es gibt für diesen Lauf weder
„Bereitstellung erneut prüfen“ noch das Aufgeben der Bereitstellung noch
„Neue Verarbeitung“, und Schließen führt zu einer Rückfrage, die die
Bereitstellung nennt. Endet der Arbeitsprozess mit offener Bereitstellung,
erscheinen die Aktionen wie bisher. Ein Lauf ohne ein einziges Ergebnis behält
die bisherige Anzeige. Nach einem Neustart der App mit noch laufendem
Arbeitsprozess kennt der Core diesen nicht; dort gilt die bisherige Anzeige.
`test-standalone.js` prüft das Merkmal, `test-standalone-workspace.js` die
drei Stellen der Oberfläche.

RC178-Review R-041 (BL-010.14, BL-050.6) → `gateway/batch-lock-release.js`
(`releaseOwnedEpochWithBusyRetry`) wartet bei belegter Betriebssystemsperre
jetzt rund zwei Sekunden statt 185 ms, bevor die Freigabe der Stapelsperre
scheitert und der Arbeitsprozess den Lauf beendet. Eine Fortsetzung im
Hintergrund gibt es hier nicht: Der Eintrag gehört einem Arbeitsprozess und
wird nach dessen Ende vom nächsten Prozess übernommen.
`test-batch-epoch-release-busy.js`, `test-batch-review-orchestrator.js` und
`test-native-ownership-epoch-release.js` prüfen die neue Folge der Wartezeiten.

RC178-Review R-042 (BL-010.13, DS-086; BL-050.6) → Die Übergabe der letzten
Datei eines Anonymisierungslaufs schreibt auch den Abschlussnachweis des
Stapels und hält die Betriebssystemsperre über alle seine Prüfungen
(`gateway/batch-delivery.js`, `finishLocalDelivery`), bei 40 Dateien rund 35
Sekunden. Die Statusabfrage las in dieser Zeit die Pausenmarke unter derselben
Sperre (`gateway/standalone-pause.js`, `observeRequested`), scheiterte nach je
fünf Sekunden, und die Anzeige stand. `gateway/batch-progress.js`
(`publicProgress`) liest die Pausenmarke jetzt nur noch, solange der Stapel
nicht vollständig entschieden ist; für einen entschiedenen Stapel wertet
`core/batch-progress.js` sie ohnehin nicht aus. Folge: Eine beschädigte
Pausenmarke eines entschiedenen Stapels lässt dessen Statusabfrage nicht mehr
scheitern, und ebenso wenig dessen Abschlussnachweis und Bereitstellung, die
denselben Fortschritt abfragen. Sie bleibt unberührt und sperrt weiter das
Verarbeiten, Pausieren und Fortsetzen sowie die Statusabfrage eines Stapels mit
offener Datei. Die Haltezeit der Sperre selbst ist unverändert.
`test-standalone-pause-control.js` prüft beide Fälle und dass kein Feld des
Fortschritts eines entschiedenen Stapels sich ändert. Die Statusabfrage
brauchte die Sperre an einer zweiten Stelle: Für einen fortgesetzten Lauf prüft
sie bei jeder Abfrage, ob eine Dateiannahme reserviert ist
(`gateway/batch-intake-reservation.js`, `intakeReservationActive`), mit genau
einem Versuch; am Laufende scheiterte sie daran sofort.
`standalone/application-service.js` (`observeIntakePending`) lässt diese Prüfung
jetzt aus, solange ein Stapel verarbeitet wird; jede Stelle, die das Ergebnis
verwendet, verknüpft es mit genau dieser Angabe. Sonst fragt sie bei
abgelehnter Sperre bis zu einer halben Sekunde erneut und hält den Core solange
an; ist die Sperre länger belegt, scheitert die Abfrage wie bisher (beobachtet
in der Bereitstellung eines fortgesetzten Laufs). Eine liegen gebliebene
Reservierung räumt dadurch erst die erste Abfrage nach der Verarbeitung oder
die nächste Annahme auf. `lightweightStatus` liest dafür erst die Stapel und
dann die Annahme, nicht mehr umgekehrt: Gehört der Arbeitsprozess nicht zu
diesem Core und wechselt er zwischen beiden Blicken von der Annahme in die
Verarbeitung, sieht eine einzelne Abfrage keins von beiden. `test-standalone.js`
prüft die Beobachtung, die Form aller Verwendungen und dass die Statusantwort
während einer Verarbeitung dieselbe bleibt.

RC178-Review R-042, Rückbau der doppelten Prüfdurchgänge (BL-010.13, BL-050.6,
BL-047.6; `contracts/RESULT_GRADES_V1.md`, „einmal vollständig geprüft“) → Für
gebundene Standalone-Ergebnisse gibt es keinen Stat-Cache; jede Erfassung ist
die volle geprüfte Lesung. Am Laufende wurde deshalb jedes Ergebnis in der
Übergabe der letzten Datei viermal und danach dreimal gelesen. Jetzt, nur für
Anonymisierungsstapel mit Inhaltsoptionen: `gateway/batch-delivery.js`
(`finishLocalDelivery`) berechnet dort nur die Zähler;
`gateway/batch-terminal-evidence.js` (`createBoundRecord`,
`existingIdentitiesRemainStable`) baut den Nachweis aus der Lesung davor und
vergleicht mit der Lesung danach Bindung und Ergebnisgrad; und
`gateway/batch-executor-runner.js` gleicht einen schon geschriebenen Nachweis
am Ende des Arbeitsprozesses nicht ein zweites Mal ab, sondern projiziert den
Fortschritt einmal. Im gewöhnlichen Ablauf wird damit jedes Ergebnis für den
Nachweis zweimal in der Übergabe und für die abschließende Projektion einmal
danach gelesen, zusammen dreimal statt siebenmal. Die Einzelprüfung der
jeweiligen Datei und der Export kommen wie bisher hinzu; scheitert der Nachweis
in der Übergabe, gleicht das Ende des Arbeitsprozesses ihn wie bisher ab.
Unverändert: die Einzelprüfung je Datei vor der Freigabe, der Export, der jedes
Ergebnis selbst neu liest, der Abgleich des Ergebnisgrads zwischen Laufzustand
und Ergebnis, das Ausbleiben des Nachweises bei jeder Abweichung, der Abgleich
eines fehlenden oder angefangenen Nachweises und alle anderen Stapel. Zwei
Folgen sind in Kauf genommen: Ein Ergebnis, das nur während der früheren
mittleren Lesung abwich und davor und danach stimmte, fällt nicht mehr auf;
maßgeblich ist der Stand der Lesung danach. Und eine liegen gebliebene
Ausgangsdatei des Nachweises räumt bei schon geschriebenem Nachweis nicht mehr
das Ende des Arbeitsprozesses weg, sondern der nächste Wiederanlauf.
`test-batch-terminal-evidence.js`, `test-batch-delivery.js` und
`test-batch-executor-runner.js` zählen die Lesungen und prüfen die Fehlfälle,
auch dass die abschließende Projektion einen gefälschten oder veralteten
Nachweis nicht als geprüft meldet.

M2-Zielhostfehler RC161 → Die deduplizierten Desktop-Ereignisse zeigen
`runtime_resolved` und `sidecar_spawned`, danach 16-mal Signal 5 vor
`sidecar_entry`/Ready. Der aktuelle lokale `tauri-contract/src/main.rs`
protokolliert zusätzlich pro gestartetem Core eine Prozess-ID und
Bootstrap-Dauer sowie die kurze, numerische macOS-Version und nur die
An-/Abwesenheit des Quarantäne-Merkmals; `SIGTRAP`
erhält einen festen Diagnosecode. Das ist eine Diagnoseverbesserung, kein
Startfix. `frontend/workspace.js` zeigt diesen Code verständlich und stoppt
die automatische Wiederholung nach dem ersten Trap. Die volle
Standalone-Quellsuite besteht, die Finder-/M2-Probe
fehlt; ein weiterer Mac-Release bleibt daran gebunden.
[Negativer Testbeleg](../acceptance/RC161_M2_CORE_START_SIGTRAP_20261016.md).

Lokale Mehrperspektiven-Nachprüfung (unveröffentlicht) →
`frontend/document-review.js` und `frontend/workspace.js` verhindern einen
äußeren Laufwechsel, solange der alte Prüfstand noch einen ungespeicherten
Entwurf hält; `workflow-presentation.js` behandelt
`completed_without_results` als eigenen terminalen Zustand.
`standalone-document-review-store.js` verwendet für alte Prüftexte dieselbe
kanonische Quelle in Metadaten und Chunks und reicht eine einmal geprüfte
Entscheidungskette innerhalb der bestehenden Exportsperre an Dateiplan,
Identitätsübersicht und Kopie. `native_export_broker.rs` prüft das
Ergebnis-Volume bei Konfiguration; `application-service.js`,
`run-history.js` und `desktop-sidecar.js` erfassen nur feste,
inhaltsfreie Startup-/Recovery-Zähler und Dauern. Gezielte Frontend-,
History-, Sidecar-, Dokument- und Rust-Regressionen wurden ergänzt.
[Review und offene Gates](../acceptance/RC161_LOCAL_MULTIDIMENSION_REVIEW_20261016.md).
Eine vollständige Quellsuite, frisches natives Windows-Paket und ein
bedienter Mac-Lauf sind davon strikt getrennte Belege.

Lokale Nach-RC161-Runde (unveröffentlicht) →
`standalone/run-history.js` liefert nur auf ausdrückliche Anfrage ein
laufgebundenes, festes `export_recovery`-Ergebnis. `frontend/workspace.js`
validiert und benennt dieses Ergebnis und lädt bereits geöffnete
Verlaufsdetails nach einem geänderten Snapshot neu. `frontend/document-review.js`
zeigt beim blockierenden Export ausschließlich verstrichene Wartezeit;
Abschluss bleibt an Beleg und ACK gebunden. `frontend/review.js` versieht
gleiche OCR-Kontaktlesarten mit individuellen Dokument-/Fundstellen-Namen;
die Entscheidung bleibt je Vorkommen. `tauri-contract/src/main.rs` schreibt
pfadfreie Diagnosecodes für Core, Sidecar-Skript und Netzwerk-Sperrmodul.
Gezielte `test-standalone-history.js`, `test-standalone-workspace.js`,
`test-standalone-document-review-frontend.js`,
`test-standalone-review-frontend.js`, Browser-/Reflow- und Rust-Tests
sowie `npm run test:standalone` bestanden. `r6`-Paketinventar und isolierter
synthetischer Paket-Smoke bestanden; nativer Windows-Start bestätigte
Workspace, Reviewfenster und Core-/IPC-Bereitschaft, aber keine
Dokumententscheidung. Das unveröffentlichte Archiv hat SHA-256
`7f2cde39b132a772737b029fc621ab81db4317483094b6aff19c67aae9916f57`.
Ein bedienter langer Export und M2-Abnahme sind separate Gates; RC161 und
das ältere lokale `r5` enthalten diese Änderungen nicht.

Nach-RC161-Bedienkorrektur (unveröffentlicht) →
`frontend/workspace.html/js` macht DS-091s bestehende Option
`source-with-suffix` nur vor Start eines neuen Anonymisierungslaufs wieder
wählbar; Markdown-only sendet keine Anonymisierungsbenennung.
`frontend/document-review.js` belässt die KI-Kopie neutral, nennt beim
Warten Anzahl und mögliche mehrminütige Dauer ohne erfundenen Fortschritt,
meldet ihren Abschluss ausdrücklich und hebt nach bestätigtem Beleg nur die flüchtige
Häkchenauswahl auf; der Knopf heißt danach „Weitere KI-Kopie erstellen“.
Eine zweite Kopie braucht eine neue Auswahl und explizite
Bestätigung; gespeicherte Freigaben und Exportbelege bleiben unverändert.
`frontend/workspace.js::refresh` sendet während `documentGuide.busy` keine
Hintergrund-Statusabfrage über den exklusiven IPC-Kanal und macht eine zuvor
gestartete, während der Dokumentaktion scheiternde Statusabfrage nicht zum
scheinbaren Exportfehler; danach laufen Statusabfragen weiter.
Ein nachfolgend erfolgreicher `get_public_state` ersetzt nur einen zuvor
gezeigten Verbindungs-/IPC-Fehlerhinweis durch einen Hinweis auf erneut
erreichbaren Laufstatus und weiterhin nötigen Belegabgleich. Fachliche
Fehler werden nicht gelöscht und keine Mutation wird erneut gesendet;
`test-standalone-workspace.js` deckt beide Fälle ab.
`test-standalone-workspace.js` und
`test-standalone-document-review-frontend.js` prüfen die Übergaben und den
Abschluss und das Polling. Die lokal protokollierten zwei Kopieraufrufe
(158,1 s und 148,9 s) sind getrennte Exportaufträge, nicht die schnelle
Beleg-ACK derselben Kopie. Die Laufzeit ist Beobachtung, kein nachgewiesener
Engpass im Code; Phasenmessung und Zielhostprobe offen.

Nach-RC161-Review-/Diagnoseergänzung (unveröffentlicht) →
`frontend/document-review.js` bindet die gesonderte Sammelfreigabe
nicht geöffneter Dokumentstände an die aktuelle Auswahl und Revision;
die technische Prüfung wird nicht als menschliche Sichtung ausgegeben.
Der aktive Exportdialog lässt sich während der Kopie nicht verstecken;
Vorschau und historische Belegtexte unterscheiden Exportumfang und
aktuelle Verfügbarkeit. `desktop-sidecar.js` schreibt nur begrenzte,
inhaltsfreie Native-Export-Phasen und Dokumentzahlen. Die Werte isolieren
bei einem künftigen langsamen Lauf Staging/Publish/ACK, beweisen aber
keinen Grund für die schon beobachteten 158/149 Sekunden. Die 120-s-
Statusfrist, exklusive IPC-Sperre und native Sicherheitsgrenzen bleiben
unverändert. `test-standalone-document-review-frontend.js` prüft
Bestätigung, Bindungswechsel, Umfang und Dialogsperre; native Langzeit-
Bedienung bleibt offen.
Der vollständige lokale Standalone-Quelltest (einschließlich 126 Rust-Tests)
und `verify-standalone-package.mjs`/`test-standalone-package-smoke.mjs`
gegen das separat gebaute Windows-Engineering-ZIP waren grün. Der native
Windows-Starttest mit Archivhash, Workspace, Reviewfenster und Core-/IPC-
Bereitschaft bestand; er traf keine Dokumententscheidung. ZIP-SHA-256:
`d5cb0382b278e98de7a71def64802fc5dcea4ac0fed1748713d0f9242a302fba`.
Keine M2- oder manuelle Langexport-Abnahme daraus ableiten.
`tauri-contract/build.rs` meldet das sibling `../frontend` als Cargo-
Änderungsquelle, weil `tauri.conf.json` dessen Dateien ins native Binary
einbettet. `test-standalone-desktop-contract.js` prüft diese Verbindung;
ein Frontend-only-Gegenversuch führte danach zu einem neuen Release-Binary
(SHA-256 vorher
`de3811c14fd741ed305f61ba592d44e10d08e3af0258de588f3c4c4f860a35b5`,
nachher `9ec7b6abcf9129ea241b417d0e14adc0947a90265417b7baaca35e227fd453a9`).
Das danach gebaute, unveröffentlichte Windows-Archiv `r5` hat SHA-256
`ab4a341fe56545a4eb70e631e4b1d8448a0431161c940b65aab557c0f91f66db`;
Paket-Inventar, nativer Workspace-/Review-/Core-/IPC-Start und isolierter
synthetischer Paket-Smoke mit beiden OCR-Varianten, Anonymisierung,
Freigabe, Export, Neustart und Verlauf bestanden.
`r3`/`r4` sind wegen bytegleichen veralteten Frontends kein Beleg für
die aktuelle Bedienoberfläche.
`standalone-workspace-design-browser.mjs` prüfte außerdem die tatsächliche
Frontend-Seite mit synthetischem IPC, WCAG-Audit und schmalem Reflow der
Bestätigung; dies ist kein nativer Klickbeleg.

Nach-RC161-Quellstand (unveröffentlicht) → `frontend/review.js` bietet nur
bei OCR-Kontaktprüfung einen expliziten Vorschlagskopier-Schritt für exakt
gleiche Lesarten und gleichen Kontakttyp. Keine Entscheidung wird kopiert;
vorhandene Eingaben bleiben erhalten, Undo stellt alle Ziele zusammen
zurück. `test-standalone-review-frontend.js` deckt diese Grenzen ab; der
serverseitige `ocr-contact-review.js`-Vertrag bleibt unverändert.
`standalone/run-history.js::captureDurableHistory` speichert vor Retention
dieselben aktuellen Zusammenfassungen und Exportbindungen ohne UI-Projektion
oder Exportnachholung; `application-service.js` nutzt sie nur im Standalone-
Bootstrap. Die UI fordert `get_run_history` erst beim Öffnen von „Verlauf“
an; normales `get_run_history` darf private Kurzbelege aktualisieren, aber
keine Ergebnisdateien kopieren. Nur die ausdrückliche
Aktion „Bereitstellung erneut prüfen“ übergibt `recover_exports=true` und
die exakt gewählte Laufkennung an Rust, IPC und Sidecar; andere Läufe werden
nicht nachgeholt. `test-standalone-history.js`, `test-standalone-workspace.js`
und `test-standalone.js` prüfen die Sicherung, die reine Projektion und den
getrennten, laufgebundenen Recovery-Schritt. Ein expliziter Nachholaufruf
sperrt konkurrierende Hintergrundstatus-/Verlaufsabfragen bis zu seinem Ende;
der Workspace-Test hält hierfür den IPC-Aufruf offen und prüft Doppelklick
und Polling;
gemeinsamer Plugin-Bootstrap und 20-Zeilen-Grenze bleiben unverändert. Die
[drei lokalen Markdown-Läufe](../acceptance/RC161_WINDOWS_THREE_RUN_AUDIT_20261016.md)
sind als Belegdatei in Anzahl, Bytelänge und SHA-256 geprüft, nicht als
inhaltliche OCR- oder native Mac-Abnahme.

Nach-RC161-Export-Recovery (unveröffentlicht) →
`tauri-contract/src/native_export_workspace.rs::abandon_unbound` prüft unter
dem privaten Kontroll-Lock den exakt gebundenen Intent, fehlende
Elternbindung und fehlenden öffentlichen Exportnamen und schreibt erst dann
einen dauerhaften Aufgegeben-Marker. `export_directory.rs::child_absent`
interpretiert nur `NotFound` als negative Evidenz. `native_export_broker.rs`
schaltet ausschließlich den expliziten `abandon`-Befehl vor dem bisher
blockierenden `Workspace::open` frei. `standalone-document-review-store.js`
verweigert ihn bei bereits gespeichertem Abschluss. Ein späterer Publish
derselben Operation wird verweigert; keine private oder öffentliche Datei
wird bei der Aufgabe gelöscht. Rust-Unit-/Broker-Gegenfälle und
`test-standalone-native-export.js` prüfen die gekoppelte Grenze mit
synthetischen Daten. [Abnahmegrenzen](../acceptance/RC161_LOCAL_EXPORT_RECOVERY_20261016.md):
Teilkopien und Zielhost-Bedienung nicht als erledigt markieren.

RC161-Mac-Testveröffentlichung → annotierter Tag `v3.2.0-rc161` löst auf
`f96c9e246997e52bf37f21930e2d0a3f978d68b2`; [Release](https://github.com/renepuhlmannarbeit/msg_gbh_DataSecure/releases/tag/v3.2.0-rc161).
[CI 38805013420](https://github.com/renepuhlmannarbeit/msg_gbh_DataSecure/actions/runs/38805013420),
[Security 38805013905](https://github.com/renepuhlmannarbeit/msg_gbh_DataSecure/actions/runs/38805013905),
[ARM/macOS 26 38805013790](https://github.com/renepuhlmannarbeit/msg_gbh_DataSecure/actions/runs/38805013790)
und [Intel 38805013523](https://github.com/renepuhlmannarbeit/msg_gbh_DataSecure/actions/runs/38805013523)
melden je denselben Commit und Erfolg. Beide heruntergeladenen ZIPs bestanden
`verify-standalone-macos-package.mjs`; ZIPs/DMGs und vier Checksum-Dateien
stimmen in lokaler SHA-256 und Bytezahl exakt mit GitHubs Release-Asset-Digests
überein. Das ist native Paket-/Start-/IPC-Evidenz, keine menschliche
M2-/Finder-/MDM-Abnahme oder Developer-ID-/Notarisierungsfreigabe.
Das synthetische 100-Dateien-Paket aus RC160 wurde für RC161 ohne Inhalts- oder
Archivänderung übernommen; SHA-256 `e73d316f896e6cd1523a0357e4f1c37397b0c9097e9eaf11ce47fb8c153bf010`,
Größe 2.369.201 Byte. Der Asset-Digest beider Releases und die lokale Datei
stimmen überein. Der RC160-Dateiname dokumentiert die Herkunft, nicht eine
RC161-Produktprüfung.

Windows-RC161-Paketergänzung → [Gate 38864871810](https://github.com/renepuhlmannarbeit/msg_gbh_DataSecure/actions/runs/38864871810)
lief auf exakt `f96c9e246997e52bf37f21930e2d0a3f978d68b2` und bestand native
Quell-, Konverter-, Rust-, deterministische Archiv- und App-/Core-/v2-IPC-
Prüfungen mit frischem Profil aus dem endgültigen ZIP. Das heruntergeladene
ZIP bestand `verify-standalone-package.mjs` mit 1.129 Einträgen und zugehöriger
`.sha256`; Größe 111.998.154 Byte und SHA-256
`11b21608e7811b2c188c64a36499e8813a9886acd2fc061c117667c8eae15f74`
stimmen mit dem GitHub-Release-Asset überein. Menschliche Windows-Bedienung
und der verwaltete M2-Zielhost sind nicht durch diese Gates abgenommen.

Mac-26-Supervisor-Nachprüfung →
[Lauf 38786961975](https://github.com/renepuhlmannarbeit/msg_gbh_DataSecure/actions/runs/38786961975)
belegt erfolgreiche Kompilation/Ad-hoc-Signatur und Exit 121 im nativen
Kurzprozess-Test, nicht dessen genaue 121-Ursache. `posix-sandbox.c`
kennzeichnet alle 121-Pfade inhaltsfrei und bewahrt Errno vor weiteren
Systemaufrufen; die Eltern-`setpgid`-Bedingung wurde gegen das
`EACCES`-/`getpgid`-Rennen korrigiert. `test-posix-supervisor-native.sh`
meldet fehlgeschlagene Iteration/Exitcode und prüft 300 Kindprozesse.
POSIX begründet den Eltern-/Kind-`setpgid`-Handshake und das `EACCES`
nach `exec`:
[The Open Group](https://pubs.opengroup.org/onlinepubs/009604599/functions/setpgid.html).
Der Folgelauf
[38787926269](https://github.com/renepuhlmannarbeit/msg_gbh_DataSecure/actions/runs/38787926269)
auf Commit `efe6412` bestand 300 Kurzprozesse und die Produktsuite, stoppte
aber nach 64 erfolgreichen Konvertierungsgruppen mit einem weiteren
Supervisor-121 in der echten isolierten Office/Markdown-OCR-Grenze. Der
betroffene Test verschluckte zuvor die neue inhaltsfreie 121-Phasenmeldung;
`test-office-image-ocr.mjs` gibt bei Fehlschlag ausschließlich deren feste
Phase und ggf. numerisches Errno aus. Ursache, Paketbau und verwalteter
M2-/Finder-Test bleiben offen.
Der nächste Lauf
[38789969916](https://github.com/renepuhlmannarbeit/msg_gbh_DataSecure/actions/runs/38789969916)
lieferte für den 19. Kurzprozess `parent-process-group errno=1` (`EPERM`).
`posix-sandbox.c` verwendet nun statt des redundanten Eltern-`setpgid`
ein bounded Pipe-Signal des Kinds nach erfolgreichem `setpgid(0,0)` und
vor `exec`; fehlender Nachweis führt zu begrenztem Setupabbruch samt
Reaping. Apple XNU nennt die `EPERM`-Pfadbedingungen ausdrücklich:
[setpgid-Implementierung](https://github.com/apple/darwin-xnu/blob/main/bsd/kern/kern_prot.c).
Linux-`-Werror`-Build und 300 Kurzprozesse bestanden lokal. Die
[Mac-26-ARM-Gate-Neuprobe 38790860955](https://github.com/renepuhlmannarbeit/msg_gbh_DataSecure/actions/runs/38790860955)
auf `1ea56ab` bestand alle Schritte: native Kurzprozesse, Produkt-/OCR-Gates,
Clippy, App-/Core-Integrität, privater IPC-Start, reguläres Benutzerprofil,
ZIP mit echter Paketkonvertierung und DMG. Das auf einen Tag begrenzte
damalige Engineering-Artefakt war kein Pre-Release und ist kein Beleg für
verwalteten M2, Finder oder Gatekeeper.

M2-Quellreview, Runde 2 → `desktop-interactions*.jsonl` (drei Dateien,
je 16 `STANDALONE_IPC_FAILED`) gegen `main.rs:reserve_sidecar_generation`
und `workspace.js:refresh` abgeglichen: die wiederholten Status-Reads
verbrauchten das sichere Generationsbudget. Quellkorrektur hält automatische
Fehlstarts nach zwei Versuchen an, erhält den expliziten nur lesenden
Statusversuch und meldet die Budgetgrenze getrennt; `test-standalone-workspace.js`
prüft die Sequenz ohne Start-Replay. `main.rs` klassifiziert Darwin-
Architektur-/Binärfehler und begrenzte Exit-/Signalzahlen; `desktop-sidecar.js`
meldet den ersten Diagnose-Schreibstatus im Ready-Frame. `diagnostic_log.rs`
und `startup_diagnostics.rs` schreiben den frühen Textbeleg exklusiv/no-follow;
`open_diagnostic_folder` wartet auf macOS begrenzt auf das Ergebnis von
`/usr/bin/open`. Workflow bindet einen CI-Commit als sichtbare Build-ID;
Desktop und Diagnose nennen zusätzlich die tatsächlich gebaute Architektur.
Lokale vollständige Standalone-Quellsuite, separate Konvertierungs-/OCR-Suite,
Dokumentationsgates, Clippy und Rust-Gates bestanden; reale Finder-/M2-Evidenz
bleibt offen. Die Quellsuite markiert native GUI-Abnahme als NOT_RUN.
Eine parallelisierte Windows-Rust-Testfixture verwendete zuvor nur PID und
Zeitstempel und konnte mit `AlreadyExists` kollidieren; ein atomarer
Testzähler verhindert diese falsche Negativmeldung, ohne Produktdateien zu ändern.

Bundle-Review → `tauri.conf.json` projiziert die Serverruntime nach
`Contents/Resources`; `standalone-conversion-runtime.mjs`/Mac-Workflow
platzieren dort Mach-O-Node, POSIX-Supervisor und Canvas-Addon. Nach
[Apple TN2206](https://developer.apple.com/library/archive/technotes/tn2206/)
und [Bundle-Codeplatzierung](https://developer.apple.com/documentation/bundleresources/placing-content-in-a-bundle)
ist das eine gesonderte Signierungs-/Distributionslücke. Der Core selbst
liegt korrekt in `Contents/MacOS`, und die betroffenen Hilfsprogramme laufen
erst bei Konvertierung: keine behauptete Kausalität zum ersten M2-IPC-Ausfall.
Quarantine/Finder/MDM und M2/26.2 sind von den bisherigen CI-Gates nicht
abgedeckt; [Apple Notarisierung](https://developer.apple.com/documentation/security/notarizing-macos-software-before-distribution)
ist vor regulärer Verteilung gesondert nachzuweisen.

Mac-M2/macOS-26.2-Fehlerbericht → drei `desktop-interactions*.jsonl` belegen
`runtime_resolved` → `sidecar_spawned` → IPC-Ausfall, ohne Sidecar-Log oder
belegten Ergebnisordnerfehler. `main.rs`/`ipc_transport.rs` erfassen den
Bootstrap-Ausgang mit festen Exit-/Signal-Klassen und begrenzter,
inhaltsfreier Klassifikation früher Node-Fehlerausgabe;
`desktop-sidecar.js` protokolliert Eintritt, Import, Initialisierung und
Bereitschaft bzw. feste Fehlercodes. `main.rs`/`workspace.js` unterscheiden
native Picker-Anforderung, Guard-/Dialogfehler und während der
Wiederverbindung abgewiesene UI-Klicks; `diagnostic_log.rs` stellt nur den
inhaltsfreien Sink-Status bereit. `standalone-macos-sandbox.yml` und
`standalone-macos-regular-start.sh` ergänzen einen ausdrücklich manuell
auszulösenden macOS-26-ARM-Paketstart im regulären Profil. Belege:
`test-standalone-sidecar.js`, `test-standalone-workspace.js`, Rust-Tests und
`test-standalone-macos-sandbox-workflow.js`; nativer Zielhosttest und MDM-
Ursachenzuordnung offen. Weder Admin- noch CLI-Sperre werden aus den
vorliegenden Logs als Ursache behauptet; die App benötigt beides im
Normalbetrieb nicht.

Mac-Architektur-Audit → `writeStandaloneRuntime`, `writeConversionRuntime`
und `prepare-standalone-runtime.mjs` erzeugten DMG-Dateien teils mit
`0600`/`0700`; ZIP setzt lesbare/exekutierbare Modi. Mac-Quellprojektion auf
`0644`/`0755` und natives Bundle-Modus-Gate ergänzt. Der Finder-Kopiervorgang
in den eigenen Nutzerordner macht dies zum bestätigten Distributionsfehler,
nicht zum belegten konkreten Startauslöser. `runtime-info.js` erwartet den
Core unter `server/`, Tauri legt ihn unter `Contents/MacOS/` ab; zugleich
liegt `RUNTIME-EVIDENCE.json` außerhalb der `.app`. Die Runtime-Hashprüfung
konnte so übersprungen werden. Der macOS-26-Lauf bestätigte die
Byteänderung durch die Signierung; deshalb sind Pfad und post-signierter
In-App-Beleg gemeinsam im Quellstand korrigiert. Die neue Kette hat nun
einen nativen Paket-/Startnachweis, aber noch keine M2-/MDM-Bedienabnahme.

Erster macOS-26-ARM-Gate-Lauf
[38765209776](https://github.com/renepuhlmannarbeit/msg_gbh_DataSecure/actions/runs/38765209776)
→ nach 64 erfolgreichen Konverterfällen `CONVERSION_ISOLATION_FAILED` bei
schneller Wiederverwendung, noch vor Bundle/Launch. `posix-sandbox.c`
gleicht nach fehlgeschlagener RSS-Abfrage den weiterhin gehaltenen
Kindstatus erneut ab, begrenzt fehlende Proben auf drei kurze Intervalle
und bleibt bei anhaltender Messstörung Fail-Closed. Der Konvertertest
meldet bei erneutem Fehler nur Iteration, Exitcode und Signal des
Supervisors; `test-posix-supervisor-native.sh` prüft zusätzlich 100 echte
kurzlebige Kindprozesse. Native Wiederholung und Ursachebestätigung offen.
Wiederholung [38767569572](https://github.com/renepuhlmannarbeit/msg_gbh_DataSecure/actions/runs/38767569572)
→ neuer Kurzprozess-Test findet zuvor verdeckten `argc < 10`-Fehler: acht
feste Argumente plus Programm sind neun `argv`-Einträge, Exit 120 war
fälschlich. `posix-sandbox.c` akzeptiert nun `argc >= 9`; Linux kompiliert
mit `-Werror` und 100 echte argumentlose Kurzprozesse bestehen. Der
Lauf [38768282220](https://github.com/renepuhlmannarbeit/msg_gbh_DataSecure/actions/runs/38768282220)
→ Konverter, nativer ARM-/regulärer macOS-26-Start und ZIP/DMG grün;
`BUNDLED_RUNTIME_BYTE_EQUAL=false`. Deshalb `runtime-info.js` auf
`Contents/MacOS/datasecure-core` korrigiert, die dauerhafte
Runtime-Kandidatenprüfung pro Pfad entkoppelt und post-signiertem Core ein
In-App-`RUNTIME-EVIDENCE.json` zugeordnet. Workflow signiert den äußeren
Bundle nach dem Beleg neu; ZIP-Verifier prüft inneren Hash und äußere
Quellprovenienz. Die [native Wiederholung 38773313665](https://github.com/renepuhlmannarbeit/msg_gbh_DataSecure/actions/runs/38773313665)
auf macOS 26 ARM bestand alle Gates für `26bc50c`, darunter den Marker
`STANDALONE_MACOS_RUNNING_CORE_INTEGRITY_CHECKED`, Produktionsprofil,
ZIP, DMG und synthetische Paketfälle. Ein Tag Engineering-Download,
keine M2-/MDM-Bedien- oder neue RC-Freigabe.

**RC160-Releasebindung:** Quellcommit
`b5d52c550ead3fb4cea5acc9e9774de9863db32c` →
[CI](https://github.com/renepuhlmannarbeit/msg_gbh_DataSecure/actions/runs/38744664049),
[vollständige Security](https://github.com/renepuhlmannarbeit/msg_gbh_DataSecure/actions/runs/38745290152),
[Windows-Paket](https://github.com/renepuhlmannarbeit/msg_gbh_DataSecure/actions/runs/38745285549)
und [beide Mac-Pakete](https://github.com/renepuhlmannarbeit/msg_gbh_DataSecure/actions/runs/38745281074)
→ [Test-Pre-Release mit SHA-256-Belegen](../RELEASE.md#rc160--standalone-test-pre-release-windows-und-macos).
Alle Gates betreffen denselben Tag-Commit. Native Start-/IPC-Evidenz ist keine
menschliche GUI-Bedien- oder Datenschutzfreigabe. Frühere „noch nicht
veröffentlicht“-Aussagen im Entwicklungsprotokoll gelten für Zwischenstände.

UX-OCR/Dokumentprüfung, Nutzerbeobachtungen vom 15.10.2026 →
`review.html`/`review.js` trennen den OCR-Hauptweg vom optionalen Zurücknehmen
einer Vormerkung; die letzte Gruppen-Speicherung bleibt erforderlich.
`workspace.html`/`document-review.js`/`workspace.css` trennen in der
Anonymisierung Vergleich und Freigabe von optionalem Freigabewiderruf,
vertraulicher Zuordnung,
zusätzlicher Maskierung, Basisstand-Wiederherstellung und Entitätenbehandlung.
Bei Maskierung/Wiederherstellung schreibt der erste Klick nicht;
`document-change-save` bestätigt die gebundene Dokumentrevision ausdrücklich,
`document-change-cancel` verwirft ohne Schreibaufruf. Die bestehende
Freigabeinvalidierung und der getrennte KI-Export bleiben erhalten. Belege:
`tests/test-standalone-document-review-frontend.js`,
`tests/test-standalone-review-frontend.js` und beide synthetischen
Browserprüfungen. Grenze: neues RC160-Paket vorhanden, aber keine neue
menschliche native Windows-Bedienabnahme.

Der Nutzer zeigte später „Export fertig“ für 132 Dateien; der folgende
DS-085/DS-110-Befund ohne Exportbeleg beschreibt den früheren Zustand vor
diesem Export. Der spätere dauerhafte Beleg ist noch separat zu verifizieren.

DS-085/DS-110, 133-Quellen-Freigabe ohne Exportbeleg →
`standalone-document-review-store.js::selectedFilePlan()` und beide
Exportdurchläufe prüfen die gespeicherte Entscheidungskette unter derselben
Laufsperre einmal je Auswahl; `main.rs::rpc_duration()` räumt der
read-only Vorschau denselben 300-Sekunden-Puffer wie dem Export ein.
`document-review.js` zeigt den Unterschied zwischen Freigabe und
ausdrücklich bestätigter lokaler KI-Kopie und schließt bei Verbindungsabbruch
eine offene Vorschau. `workspace.js` zeigt „Verarbeitung beendet“ getrennt
von Dokumentfreigabe und Abschlussbeleg, auch wenn eine Quelldatei aus
Datenschutzgründen gestoppt wurde. Beleggrenze: 132 gespeicherte Freigaben,
kein Exportauftrag, kein Abschlussbeleg. Ein erfolgreicher Export wird nicht
unterstellt. Ein synthetischer 132-Dokumente-Vorschautest blieb unter 30
Sekunden; die vollständige Standalone-Quellsuite endete Exit 0 (120 Rusttests,
drei ignoriert). Der unveröffentlichte r37-Kandidat mit SHA-256
`f60b78e71683e3d80664911bcd90c3d98ded9c66df9219a97f9bc4a1f8dd953e`
bestand Paketverifier, isolierten Paket-Sidecar-Smoke und nativen
Windows-Fenster-/IPC-Start (Exit 0). Interaktiver Export des Nutzerlaufs und
132-Dateien-Windows-Bedienung bleiben offen; keine automatische Wiederholung
nach Verbindungsverlust.

DS-110 / BL-010.53.9, r36-nativer Abgleichstatus →
`ipc_transport.rs::Lifecycle::recovery_phase()` liest nur die inhaltsfreie
Prozessphase, auch bei blockierter Sidecar-Verbindung und ohne eine
Nachfolgesitzung freizugeben. `main.rs::get_native_recovery_status` ist nur
im Hauptfenster erlaubt; `workspace.html`/`workspace.js` zeigen Phase,
erneuten lesenden Statusabruf und die lokale Diagnose. Ein fehlerhafter
Ersatzdienst kann diese Auswege nicht ausblenden. 86/0 gezielte
Workspacefälle, 27/0 Desktopverträge und vollständige Standalone-Suite
Exit 0 mit 120/0 Rusttests; automatische native Windows-Formfälle `NOT_RUN`.
Das unveröffentlichte r36-ZIP SHA-256
`b9b06a2a83fe6ee43bdb42b000587927672a1b608e07922d2549fb62358eab4c`
bestand Paketverifier, isolierten Paket-Sidecar-Smoke beider Wege und nativen
Windows-Start/IPC im isolierten Profil (je Exit 0). Interaktive r36-Bedienung
bleibt offen; weder Phase `idle` noch `133/133` bestätigt einen Export. Der
Teilkopie-/Dauerblockadefall bleibt offen.

DS-110 / BL-010.53.9, r35-Verbindungsfehler-UI →
`workspace.js` entfernt bei Recovery-Ereignis oder fehlgeschlagenem
Verlaufsabruf alte anklickbare Verlaufs-/Laufaktionen und kennzeichnet
den alten Fortschritt als unbestätigt. Nur ein frischer erfolgreicher
Abruf stellt Aktionen wieder her; die native inhaltsfreie Diagnose bleibt
erreichbar. Drei neue gezielte Übergangstests bestanden; die
Standalone-Quellsuite endete Exit 0 (118 Rusttests, sechs automatisierte
native Windows-Formfälle `NOT_RUN`). Das unveröffentlichte r35-ZIP
SHA-256 `c349afaaf231c5bed8495ca077a71bb0840634c2346df68849649275fc8b57a8`
bestand Verifier und isolierten Paket-Sidecar-Smoke. In einer nativen
Windows-Probe mit ausschließlich synthetischem MD wurde 1/1 privat
anonymisiert. Nach technischem Abschluss und ohne Export löste der
gezielte Stopp des **eigenen isolierten** Sidecars einen echten
Verbindungsabbruch aus: Altaktionen verschwanden, Diagnose blieb
erreichbar, und nach Wiederverbindung erschien derselbe gespeicherte
Lauf einmalig ohne automatischen Neustart. Teilkopie, dauerhaft
blockierter Prozess, Wiederaufnahme und Exportverzicht sind dadurch
**nicht** nativ abgenommen. Es gibt
keinen künstlichen „fertig“-Übergang unter ungeklärter Eigentümerschaft.

DS-085/DS-110 / BL-010.53.11, r34-Windows-Gegenprobe → verifiziertes,
unveröffentlichtes ZIP SHA-256
`950a2cffa5956955f4fcf0d4f6dc3c7d5eab83a6977a3b609412c1f1a50b501d`;
isolierter Paket-Sidecar-Smoke beider Wege und Standalone-Quellsuite Exit 0
(118 Rusttests, sechs automatisierte native Formfälle `NOT_RUN`). Die native
EXE verarbeitete elf synthetische Quellen aller zehn angebotenen Endungen
im Anonymisierungsweg **ohne OCR**: sieben private Ergebnisse, vier
erwartete Bild-/Scan-Auslassungen, null technische Fehler. Ein MD-Stand
wurde visuell gegen das Original verglichen, ausdrücklich freigegeben und
neutral exportiert. Die Wahl des Ergebnisordners in der ersten Vorschau
startete keine Kopie. Eine gezielte zusätzliche Maskierung hob die Freigabe
automatisch auf und sperrte einen Folgeexport; nach erneuter Freigabe
entstand eine neue neutrale Kopie, während die erste bytegleich blieb.
Nach Neustart zeigte der direkt erreichbare Verlaufs-Prüfstatus 1/7
aktuelle Freigaben, zwei abgeschlossene Exporte und 1/7 aktuelle Stände
in Abschlussbelegen. Keine Freigabe oder Export der vier Auslassungen.
Native Fehlerfall- und Mac-Abnahme sowie breitere Qualitätsbelege offen.

DS-085/DS-110 / BL-010.53.11, r33-Windows-Bedienprobe → verifiziertes,
unveröffentlichtes ZIP SHA-256
`76ff58eed2581137d4ba0361028b0e321b6d55ef6aacf4243c7421423f36caa1`;
isolierter Paket-Sidecar-Smoke und vollständige Quellsuite Exit 0 (118/0
Rusttests). Elf ausschließlich synthetische Quellen: TXT, MD, CSV, DOCX,
XLSX, PPTX, Text-PDF, Scan-PDF, PNG, JPEG, BMP. In der nativen EXE 11/11
technisch abgeschlossen, acht OCR-Kontakte aus vier Quellen per UI
ausdrücklich bestätigt, 11 anonymisierte Prüfstände und 11 gespeicherte
Dokumentfreigaben. Der erste Export verweigerte mangels nativer Ordnerbindung
den Start; nach Ordnerauswahl exportierte derselbe Lauf elf neutrale MD-Kopien
ohne Beifiles. Der UI-Erfolgsdialog meldete „(abgeschlossen)“; nach Neustart
zählte die ausklappbare Verlaufszusammenfassung 11/11 Freigaben, einen
abgeschlossenen Export und 11/11 im Beleg erfasste aktuelle Stände. Die
Verlaufs-Erstanzeige blieb im r33-Paket fälschlich auf „Ergebnisse prüfen und
freigeben“. Der lokale Folgeschnitt zeigt vor dem gesonderten Statusabruf
einen neutralen Einstieg und macht den Abruf direkt zugänglich; die
Exportvorschau erlaubt die ausdrückliche Ordnerwahl vor dem ersten
Kopierversuch. Ein unabhängiges Fachreview fand und korrigierte eine
versteckte Ordnerwahl-Rückmeldung und einen nach Export noch sichtbaren
Ordnerbutton. Gezielte Frontendtests für beide Zwecke bestanden; native
Bedienung der Folgeänderungen und Ohne-OCR-Gegenprobe siehe r34 oben.
Teilkopie und Exportverzicht bleiben nativ offen; keine universelle
Qualitätssaussage.

DS-085/DS-110 / BL-010.53.11, r29-OCR-Namensschutz → Eine echte
paketierte PNG/JPEG/BMP/Scan-PDF-Gegenprobe des r28-Archivs zeigte
„Max Mustermann“ als rohe, alleinstehende OCR-Zeile im anonymisierten
Markdown; die Firma war bereits ersetzt. `person-ambiguities.js` reserviert
eine kurze, unbeschriftete Zweiwort-Zeile deshalb nur mit intern belegtem
`OCR_NOT_VERIFIED` im Standalone-Anonymisierungsweg für eine exakte
Reviewentscheidung. Capture und Publikation verwenden dieselbe
OCR-Provenienz; Markdown-only und Cowork bleiben unverändert.
`test-residual-person-review.js` bestand 42/0, der Paketverifier und der
isolierte Sidecar-Smoke des unveröffentlichten r29-ZIPs bestanden; SHA-256
`0291a1d75f010bd779dbdccec4c2f6209366a1877db393d5c3053ee569e14470`.
`standalone-packaged-anonymized-ocr.mjs` bestätigt vier neutrale Ergebnisse
nach tatsächlicher Fundstellenentscheidung, fehlende synthetische
Rohidentitäten, erhaltenen Sachtext, unveränderte Originale und keine
automatische Dokumentfreigabe. Der gleiche Paketsmoke bestätigte den
Markdown-only-Weg ohne/mit OCR erneut. Die vollständige Standalone-Suite
endete Exit 0 mit 118/0 Rusttests; native Windows-Formfälle `NOT_RUN`.
Eine getrennte native r29-Bedienprobe mit einer synthetischen TXT-Datei
belegte Auswahl, Anonymisierung, konkrete Textgegenüberstellung, gespeicherte
Freigabe nach Wiederöffnung und KI-Export in genau eine `Dokument_01.md`.
Vor der erneuten Auswahl desselben isolierten Ergebnisordners stoppte der
Export sicher mit `AI_EXPORT_CONFIGURATION_REQUIRED`; danach wurde kein
zweiter Lauf gebraucht. Das ist weder native OCR-Gesamtbedienung noch eine
universelle OCR-/Anonymitätsgarantie.

DS-085/DS-110 / BL-010.53.9, 15.10.-Quellschnitt →
`result-export.js` schreibt den lauf- und plangebundenen Verzichtsbeleg nur
unter Export-Claim und prüft ihn vor normalem Export und Start-Replay;
`run-history.js` unterdrückt den Verlaufs-Wiederanlauf und meldet
`export_abandoned`; Standalone-IPC/Tauri/Renderer zeigen einen getrennten,
bestätigungspflichtigen Ausweg. `test-content-anonymization-operation.js` prüft
synthetischen Lost-ACK, Neustart und aktiven Worker; `test-standalone-workspace.js`
prüft bewusste UI-Bestätigung und keine falsche Fertigmeldung. Der synthetische
Quelltest prüft auch den Verzicht vor dem ersten Exportplan und dessen
idempotente Wiederholung (34/0). Das unveröffentlichte r28-Windows-ZIP
`dist/engineering-content-anonymization-rc160-windows-20261015-r28/DataSecure-Standalone-3.2.0-rc160-windows-x64.zip`
(SHA-256 `1aebc8c459b3e1e05c9c84795f4fdcee986d5af5e8219ac1d039c6be043d5d6a`)
bestand Verifier und isolierten Paket-Sidecar-Smoke beider Zwecke. Nativer
Fenster-/Verbindungs- und Teilkopie-Bedienbeleg fehlen; der r27-Bedienversuch
scheiterte an der Fensterbindung des Werkzeugs. Ein r28-Launcher-Versuch
stoppte bei `STANDALONE_NATIVE_IDENTITY_FAILED:3` an einem 264-Zeichen-
Paketpfad. `standalone-native-cleanup.ps1` liest geprüfte absolute Pfade nun
über den No-Follow-Windows-Langpfad; der konkrete Lesefall und neun Cleanup-
Gruppen unter PowerShell 5.1/7 bestanden. Der erneute isolierte r28-Nativstart
bestand Haupt-/Prüfseitenladung und IPC (Exit 0, 1544 Einträge sicher
bereinigt), aber keine Anwenderbedienung oder Prüfentscheidung.
Der tatsächliche synthetische 1-von-2-Teilkopiefall und ein geänderter
Ergebnisordner sind als Quelltests bestanden, nicht als Windows-Bedienabnahme.

DS-085/DS-110 / BL-010.53.10, r25/r26-Gegenprobe → r25-ZIP-Verifier,
isolierter paketierter Sidecar-Smoke und Quell-Gesamtsuite grün. Nativer
Windows-Verlauf und Dokumentprüfung des synthetischen 133er-Laufs öffneten
115 Stände ohne Verbindungsfehler; Original und anonymisierter Text eines
synthetischen Dokuments waren lesbar. Kein Freigabe- oder KI-Export-Klick.
Der echte Prüfstand zeigte jedoch 18 „technische Fehler“ statt 17 belegter
OCR-aus-Auslassungen plus einem Datenschutz-Stopp. Ursache war eine fehlende
`readStates`-Verdrahtung in `defaultDependencies`; isolierte Tests hatten
die Abhängigkeit direkt bereitgestellt. r26 verbindet sie und ergänzt einen
Verdrahtungstest (45/0). r26-ZIP SHA-256
`0c9bb7b2148a1f3c90ecd23c5174a025f06e97688bd9cd9a93a9a1d9c0e0b689`,
Verifier und isolierter Paket-Smoke grün; nativer r26-Gegenbeleg fehlt nach einem Bindungsfehler des
Windows-Bedienwerkzeugs. Der Werkzeugfehler ist keine Produktabnahme.
Die nachfolgende vollständige Standalone-Quellsuite endete Exit 0
(einschließlich 118/0 Rusttests), Dokumentationsgate und Diff-Check grün;
native Windows-Formfälle bleiben `NOT_RUN`.
Die echte Service-Verdrahtung lieferte auf dem gespeicherten synthetischen
133er-Lauf `processing_complete=true`, 115 Prüfstände, 17 `ocr_omission`,
einen `privacy_stop` und keine übrige Fehlerklassifizierung.
Der getrennte dauerhafte Verzicht auf einen unvollständigen Ergebnisexport
bleibt Aufgabe 7 und wurde nicht als „fertig“ simuliert.

DS-085/DS-110 / BL-010.53.10, r22-Windows-Gegenprobe → lokales Paket
SHA-256 `746ec18141b1e5ba21abb398a99eae3e34bcf3fef5dc4ff17c1f0062a1a72ee0`
verifiziert, isolierter Sidecar-Smoke grün; native Windows-EXE lud den
gespeicherten synthetischen Lauf als 115 Ergebnisse, 17 OCR-aus-Auslassungen
und einen `AMBIGUITY_REVIEW_REQUIRED`-Datenschutz-Prüfstopp. Keine Freigabe
oder KI-Weitergabe. Der echte Abruf von 115 Dokumentprüfständen überschritt
30 Sekunden und löste `STANDALONE_IPC_TIMEOUT` aus. Direktes Lesen der privaten
Liste ca. 24 Sekunden vor History-Abgleich. `main.rs` erweitert nur
`get_document_reviews` auf 300 Sekunden; Privacy-Stopps werden in Service,
History und UI lauf-/quellgebunden separat benannt. Quelltests grün; neuer
Paket-/Nativbeleg für den letzten Schnitt bleibt offen.

DS-085/DS-110 / BL-010.53.9/.10, r21-Windows-Wiederanlauf → native EXE
startete, erster Verlauf lud trotz langsamen Sidecars; der gespeicherte
synthetische 133er-Lauf erhielt einen vollständigen privaten sichtbaren
Ergebnisbeleg und 115 Ergebnisdateien; r22 präzisierte die 18 Stopps auf
17 OCR-aus-Quellen und einen Datenschutz-Prüfstopp.
Dokumentprüfung öffnete 115 Stände ohne Freigabe oder KI-Export. Der danach
beobachtete falsche Hinweis „Laufabschluss unbestätigt“ wird in
`application-service.js` über vollständig passende History-/Dokumentzahlen
und `processing_complete` abgesichert. `conversion-feedback.js`,
`run-history.js`, `workspace.js`, `document-review.js` und
`workflow-presentation.js` klassifizieren nur gebundene OCR-aus-Stopps als
Hinweise; unbekannte/abweichende Fälle bleiben Fehler. Gezielte Service-,
Workspace- und Dokument-Frontendtests bestehen; dieser letzte Anzeigeschnitt
ist mit r22 im Verlauf, nicht in der Dokumentprüfung nativ bedient. Dauerhaft belegtes Aufgeben
ohne Export bleibt BL-010.53.9 und wird nicht durch den Wiederanlauf ersetzt.

DS-085/DS-110 / BL-010.53.9, r20-Nativgegenprobe → die geöffnete r20-EXE
erreichte Sidecar-Initialisierung nach rund 27 Sekunden, aber keine erste
`get_ui_context`-Antwort im gemeinsamen 30-Sekunden-Fenster. Folgende
Verbindung durch `STANDALONE_CONNECTION_RECOVERY_BLOCKED` verweigert;
133er-Journal unverändert, sichtbarer Exportbeleg fehlt. `main.rs` trennt im
lokalen Folgeschnitt Mutex-Wartezeit, Bootstrap und eigentliche RPC-Frist;
`test-standalone-desktop-contract.js` und der Rust-Deadline-Test binden den
Vertrag. Noch keine native Erfolgsbehauptung. Aufgabe 7 verlangt einen
gesondert bestätigten Abbruch **ohne Export** mit dauerhaftem Beleg und
unveränderten privaten Daten; nicht mit automatischer Wiederaufnahme oder
Freigabe verwechseln.

DS-085/DS-110 / BL-010.53.7, r19-Windows-Anwendertest → gespeichertes
133er-Journal mit 115 Ergebnissen und 18 Stopps (später 17 OCR-aus plus ein
Datenschutz-Prüfstopp klassifiziert), aber fehlendem
sichtbaren Exportbeleg; Native-UI zeigte veralteten Fortschritt und
`STANDALONE_CONNECTION_RECOVERY_BLOCKED`. `application-service.js` verschiebt
lange Exportwiederaufnahme aus dem Sidecar-Start, `run-history.js` trennt
reine Projektion und ausdrückliche Export-Reconciliation, `main.rs` gibt den
betroffenen Verlaufs-/Review-/Ergebnisaufrufen ein begrenztes längeres
Zeitfenster. `test-standalone-history.js` prüft keine Exportwirkung bei
Startprojektion/Lookup und genau eine bei explizitem Verlauf;
`test-standalone-desktop-contract.js` und Rust prüfen den Deadline-Vertrag.
Quell-Gesamtsuite (118 Windows-Rusttests), Docs-Gate, r20-ZIP-Verifier und
isolierter Sidecar-/Worker-Paketsmoke grün; native Wiederaufnahme des
gespeicherten 133er-Laufs noch offen. Keine GUI- oder
vollständige Exportbehauptung aus Quelltests.

DS-085/DS-110 / BL-010.53.6/.7/.8, lokaler `content-v1`-Anonymisierungsanschluss
nach r7 → `workspace.js/html`, `content_start.rs`, `desktop-ipc.js`,
`application-service.js`, `batch-intake.js`, `batch-item-processor.js`,
`batch-review-publication.js`, `standalone-anonymized-mapping.js`,
`result-export.js` und `run-history.js` binden Zweck/Optionen, private
Publikation, Zuordnung, Review und getrennten Export. `test-content-start-readiness.js`,
`test-content-anonymization-operation.js`, `test-batch-item-processor.js`,
`test-standalone-history.js` und `standalone-packaged-review.mjs` prüfen
Start, Race-/Busy-Wiederholung, 4.500er Reviewgruppe, Neustart und neutralen
Einzeldokumentexport. Das exakte lokale r19-Windows-ZIP besteht Verifier und
isolierten Paket-Sidecar-/Worker-Smoke; `standalone-packaged-markdown.mjs`
bindet beide OCR-Stellungen und bewahrt die Raw-Ausgabe. Vollständiger
Quell-/Rust-Testeingang dieses letzten Schnitts Exit 0 (118 Windows-Rusttests,
drei bewusst ignorierte Helper). Native Windows-/Mac-Bedienung bleibt
getrennt offen. Kein veröffentlichter Build wurde geändert.

DS-085/DS-110 / BL-010.53.6/.7/.8, weiterer lokaler Quellanschluss nach r7 →
`standalone-anonymized-mapping.js` bindet eine private `/4`-Publikation an
eine atomar angelegte Mapping-Absicht; `batch-reconciliation.js` und
`batch-review-publication.js` führen sie nach Unterbrechung ohne öffentlichen
Legacy-Paket-Fallback fort. `result-export.js` schreibt das `/6`-Ergebnis nur
aus der gebundenen privaten Quelle und erkennt einen vollendeten Export auch
nach späterer privater Retention wieder. `test-content-anonymization-operation.js`
belegt tatsächliche Publikation, Zuordnung, ausstehenden Export bei fehlendem
Ziel, Wiederanlauf, Konflikt und Retention mit synthetischem Inhalt. Die kleine
`workspace.js/html`-Korrektur bietet Kontaktvergleich oder ausdrücklichen
ungeprüften Verzicht erst am realen Prüfhalt; `test-standalone-workspace.js`
prüft den noch laufenden Zwischenstand. Neuer Anonymisierungsstart und nativer
Gesamttest bleiben offen, r7 unverändert.

DS-085/DS-110 / BL-010.53.2/.3/.7/.8, direkter Raw-OCR-Verzicht und
Anonymisierungstest r7 → `ocr-contact-review.js`, `batch-contact-review.js`,
`batch-journal-store.js`, `batch.js`, `application-service.js`,
`review-broker.js`, private Desktop-IPC/Rust und `workspace.js/html` erlauben
einen laufgebundenen, ausdrücklichen Skip ausschließlich der freiwilligen
OCR-Kontaktprüfung bei `markdown-only`. `test-ocr-contact-review.js`,
`test-content-options-persistence.js`, `test-standalone.js`,
`test-standalone-workspace.js` und der paketgebundene aktive OCR-Skip in
`test-standalone-package-smoke.mjs` belegen keine fingierte Bestätigung und
keine Zwecküberschreitung. Derselbe frische ZIP-Smoke führt den bestehenden
Anonymisierungsweg über echte Review-/Resume-/Exportoperationen; neues
`content-v1` im Anonymisierungsmodus bleibt an den nachweisbar offenen
Publikations-/Mapping-/Exportgrenzen gesperrt. Native GUI/Mac nicht belegt.

DS-085/DS-110 / BL-010.53.3/.4/.7/.8, OCR-Kontaktabschlusskorrektur nach r6 →
`workspace.js` bindet Zweck an den geöffneten Lauf und bewahrt native Generation,
Eigentümer, `ready=false` und bestätigten Laufabschluss. Reines Markdown kehrt
zur Ursprungsseite zurück; nur Anonymisierung öffnet automatisch Dokumentprüfung.
Unbekannter Zweck erzeugt keine anonymisierte Folgehandlung.
`workflow-presentation.js` und `review.js` vermeiden eine falsche zweite
Pflichtprüfung; `document-review.js` erläutert verbleibende Volltext-OCR-Warnung
und trennt Dateivergleich von Kopierauswahl. Die technische Warnung wird nicht
als erledigt umgeschrieben. Vier Frontend-/Projektionsdateien prüfen 193 Gruppen,
einschließlich beider Ursprungsseiten, verspäteter/ungefragter Schließung und
unbekanntem Zweck. `test-ocr-contact-flow.js` prüft weiterhin, dass nur die
Kontaktwarnung verschwindet. Der echte Headless-Workspacebrowser prüft beide
Zwecke mit synthetischem IPC, Bedienung, Axe und Reflow. Frischer Windows-Bau,
vollständiger r7-ZIP-Verifier und isolierter Sidecar-/Worker-Smoke prüfen genau
das neue Paket einschließlich beider Raw-OCR-Stellungen, Kontaktkorrektur,
Vertagen/Neustart, ausdrücklich ungeprüftem Raw-Skip und exakten Kopierbytes.
Raw-Skip war bereits vor dieser UI-Korrektur im Quellstand vorhanden; seine
Paket-/Zweckgrenze wird gesondert gegengeprüft. Kein nativer Kontaktfenster-/
Windowsnachweis, keine Mac-Abnahme und kein rückwirkender r6-Paketnachweis.

Nachtrag zum unabhängigen r7-Paketreview: `batch-contact-review.js` beendet nach
einem während Gruppenaufteilung gespeicherten Raw-Skip die Sammlung, bevor
der nächste erfasste Eintrag erneut eingereiht wird. Test-first Gegenfall mit
250+250 Kontakten war rot; 18 Kontaktreviewgruppen und unabhängige Zweitsicht
jetzt grün. Erst-/Zweitgruppenskip, frühere echte Antworten, erneuter Aufruf und
unveränderte Anonymisierungsabweisung geprüft. r7 wegen dieses nicht im alten
Smoke enthaltenen Falls zurückgehalten. Danach bewies die unabhängige
Orchestrator→Prozessor→Konverter-Inhaltsprobe eine nicht angewandte frühere
Korrektur nach späterem Skip. `batch-item-processor.js` liest nun gespeicherte
Antworten auch bei Skip; `convert-next.js` unterscheidet exakt angewandte Antwort
von ausdrücklich ungeprüftem Fallback. Letzterer erhält Text, Kontaktmap und
beide Warnungen; null ohne bestätigten Skip bleibt ungültig. 21/14 frische
Prozessor-/Consumergruppen und erzeugte Inhaltsgegenprobe beider Profile grün.
r8 zurückgehalten. Finaler r9-Bau/Verifier/isolierter Sidecar-Smoke sowie
Source-Byte-Abgleich genau dieses ZIP bestehen. Der 232-Dateien-Headlesseingang
begann vor den letzten Inhaltsfixes, gefolgt von frischen betroffenen Suiten.
Paket enthält aktuellen gemeinsamen Source, nicht nur UI-Diff; neue /7-
Anonymisierung bleibt aus angebotenen Starts gesperrt (10 Startgrenzen/32
Inhaltsoperationsgruppen frisch geprüft). Native GUI/Qualitätsabnahme offen.

DS-110 / BL-010.53.2/.3/.7/.8, OCR-an-Anwenderkorrektur →
`run-history.js` + `application-service.js` binden Inhaltshinweise mit
Datei-ID/Originalnamen an veröffentlichte Raw-Dokumente; bei Widerspruch
kein enger Filter. `standalone-document-review-store.js` liefert
`text_modified` aus dem tatsächlichen aktuellen Text-/Basishash.
`document-review.js`, `workspace.html/css` zeigen standardmäßig die
hinweisgebundenen Ergebnisse, nachbearbeitete, alle und hinweisfreie Dateien
mit sichtbarer Auswahlgrenze. Private Korrektur und zusätzliche explizite
Kopie bleiben getrennt. `workspace.html/js`, `review.html/js` und
`workflow-presentation.js` erklären das zusätzliche OCR-Kontakt-Opt-in als
Prüfung jedes erkannten E-Mail-/Telefon-Kandidaten, nicht als Konvertierungsfehler.
`review.js/html` bieten einen betroffenen Dokumentfilter mit Kandidatenzahl;
Filterwechsel verwirft nur die unsichtbare Auswahl, nicht vorgemerkte
Entscheidungen. `test-standalone-review-frontend.js` und der echte
Headless-Browser prüfen diesen Wechsel sowie die ausdrückliche Übergabe.
`test-standalone-history.js`, `test-standalone-document-review.js`,
`test-standalone-document-review-frontend.js`, `test-standalone-review-frontend.js`,
`test-standalone-workspace.js`, `test-workflow-presentation.js` und echter
Headless-Browser mit synthetischem IPC prüfen Bindung, Auswahlscope,
Korrekturmarker/Neustart, Kopiervorschau, Darstellung, Axe und Reflow.
Der exakte r4-ZIP-Verifier und isolierte Sidecar-/Worker-Smoke bestehen
(beide OCR-Modi, Korrektur, Neustart, Kopie); Windows-Rusttests, Clippy und
232 Headless-Produktdateien ebenfalls. Native Windows- und Mac-
Bedienabnahmen bleiben offen.

DS-085/DS-110 / BL-010.53.2/.3/.7/.8, RC160-r3 Bedienkorrektur →
`workspace.js/html/css`, `document-review.js`, `workflow-presentation.js`,
`application-service.js`, `run-history.js`, `standalone-document-review-store.js`
→ aktiver Start statt Verlaufswechsel, laufgebundene Meldung, grüne einzelne
Abschlusskarte, geschlossene Hinweise, sichtbares Laden, gruppierte Dateiursachen,
Raw ohne separate Pflichtfreigabe. Zusätzliche Raw-Kopie nur nach ausdrücklicher
Bestätigung der exakten Auswahl, ACK-Revisionen und neuem Dateinamenplan;
read-only Vorschau und Abbruch keine Freigabe/Export, tatsächliche Exportgrenzen
und Anonymisierung unverändert. `test-standalone-document-review-frontend.js`,
`test-standalone-document-review.js`, `test-standalone-workspace.js`,
`test-standalone-history.js`, echter Headless-Browser und unabhängige read-only
Gegenprüfung → 49/41/69 Gruppen plus History/Axe/Reflow; Verlust-, Teil-,
Hash-/Modus-/Revision-/Plan- und verspätete Antwortgegenproben.
`dist/workflow-rc160-usability-*.log`; neuer Releasebuild und vollständiger
Verifier/isolierter Sidecar des exakten r3-ZIP bestanden. `standalone-packaged-
markdown.mjs` verlangt neue Metadaten, read-only Raw-Vorschau, echte Export-
verweigerung vor Zustimmung sowie Korrektur/Originalname/Neustart in beiden
OCR-Modi. Native Windows-/Mac-Bedienung bleibt gesondert.

R3-Nachtrag: 232-Dateien-Headlesseingang Exit 0; finale gezielte UI- und
24 Projektionsgruppen zusätzlich bestanden. Anwenderbericht mit r3-Screenshot
bestätigt genau die grüne 133/116/17-OCR-aus-Abschlussansicht, nicht vollständige
Inhalts- oder Mac-Abnahme. Exakte Grenzen in r3-`PRUEFUNG.json`.

DS-085/DS-110 / BL-010.53.2/.3/.7/.8, Markdown-Abschlusskorrektur 14.10.2026 →
`standalone/conversion-feedback.js`, `run-history.js`, `application-service.js`,
`workflow-presentation.js`, `workspace.js/css` → strikt gebundene Displayzählung,
erwartete OCR-Auslassung statt technischer Fehler, getrennte Inhaltshinweise,
Ergebnisordner primär und keine Pflichtfreigabe für reine Konvertate. Technische
Journal-/Freigabe-/Exportgrenzen bleiben unverändert; bei verlorenen Details
keine Entwarnung. `test-standalone-history.js`, `test-standalone-workspace.js`,
`test-workflow-presentation.js` und echter Headless-Browser → 68 Workspace-/
23 Projektionsgruppen, gemischte Fehler, komplette Auslassung, fehlende Belege,
korrekter Terminalfortschritt und 390–1280px-/Axe-Gegenproben. Aktueller Status
in CURRENT_STATE; r1-Anwenderlauf ersetzt weder r2-Bedienung noch Mac-Abnahme.
R2-Releasebuild und paketgebundener Verifier/Sidecar bestanden: neue Feedback-
Zähler und Datei-Klassifizierung in beiden tatsächlichen Raw-OCR-Szenarien
verlangt; Nachkorrektur, explizite zusätzliche Kopie und Neustart bleiben geprüft.
Belege `dist/workflow-rc160-completion-package-{build,verify,smoke}.log`.
`dist/workflow-rc160-completion-product.log` → 232-Dateien-Gesamteingang Exit 0,
finale gezielte UI-/Browser-/Docsprüfungen separat grün. Lokales R2 testbereit,
Windows-Anwender- und Mac-Bediennachweise weiterhin getrennt.

DS-085/DS-110 / BL-010.53.2/.4/.5/.6/.8 und BL-050.6, Raw-Appanschluss →
gemeinsame ausdrückliche OCR-Wahl statt getrennter Nutzerkategorien;
`content_start.rs`, `content-start-boundary.js`, `desktop-ipc.js`,
`application-service.js`, `batch-executor.js`, `batch-queue-envelope.js`,
`batch-intake.js`, `workspace.html/js` → ausschließlich neuer Raw-Start mit
vollständigem unveränderlichem Vertrag und eigener Intake-Nachricht;
Legacy-Anonymisierung/Resume/Cowork bleiben getrennt. Native Proxy-/Getter-
Abweisung an direkten Adaptern vor Nebenwirkungen, geschlossene reine Decoder.
`office-image-ocr.js`, `ooxml.js`, `conversion-worker-child.js` → tatsächliche
lokale OCR nur referenzierter Office-Rastermedien; leere Dekoration kein falscher
Dokumentstopp. `standalone-packaged-markdown.mjs` → zwölf Quellen mit/ohne OCR,
unveränderte Originale, Originalnamen/Kollisionen, manuelle Korrektur, Freigabe,
exakte Exportbytes und Neustart über echten Sidecar. Rust/Clippy und Headless-
Styles geprüft; exaktes Paket und native Bedienung sind getrennte Nachweise.
Abschließender Scope: 232-Dateien-Gesamteingang Exit 0 bei unveränderten Quellen
und Tests, 118 Rusttests/Clippy, 65 Konvertergruppen ohne Skip plus sieben
Source-/Policy- und 19 Windows-native Office-/MD-Gruppen. Exaktes ZIP mit
1127 Einträgen vollständig verifiziert und Sidecar aus diesem Archiv mit
neuem Raw-Kontaktreview, OCR an/aus, Dokumentkorrektur/Freigabe, Originalnamen,
exakten Exportbytes und Neustart bestanden. Lokal für Windows-Anwendertest
bereit; native GUI/Mac nicht dadurch ersetzt. Nachweise in CURRENT_STATE
und `dist/engineering-markdown-rc160-windows-20261014-r1/PRUEFUNG.json`.
Dauerhafte Zielverfolgung beendet, nur lokaler Markdown-Testpaketauftrag aktiv.
Die folgenden Startsperren beschreiben frühere Implementierungsschritte.

DS-085/DS-110 / BL-010.53.2/.4/.5/.6/.8 und BL-050.6, 14.10.2026 →
`markdown-image-content.js`, `readable-markdown.js`, `markdown-literal-content.js`,
`markdown-extractor.js`, `ooxml.js`, `content-options.js` → tatsächliche Bildknoten
von Literalinhalt unterscheiden; Text-/Tooltip-/SVG-/Office-Supplementwerte
erhalten, keine aktive Bild-/GFM-Darstellung aus TXT/CSV/Office erzeugen → 49
Syntaxfälle samt Gegenproben und 54 echte Windows-Konvertergruppen ohne Skip.
`document-parser.js`, `privacy/base.js`, `privacy/engine.js` → CSV-Spaltenbedeutung,
einspaltige sensible Tabellen und opaque Strukturprüfung maskierter Zellen →
13 CSV-/159 PII-Fälle, unabhängiger elf-plus-sechs-Strukturreview und frischer
vollständiger 221-Dateien-Headlesseingang; 109 Windows-Rusttests, Clippy sowie
Dokumentations-/strenge Plugin-/Marketplace-Strukturprüfungen bestehen. Geschlossener
Optionsvalidator geprüft; kompletter Rust-/IPC-/OCR-Workeranschluss
bleibt offen gemäß [Auftrag 6](../../tasks/rc160-workflow/06-markdown-ocr.md).
Kein neuer Nutzerstart, keine native Bedienabnahme oder Paketveröffentlichung.

DS-085/DS-110 / BL-010.53.2/.4/.5/.6/.7/.8, Persistenznachtrag 14.10.2026 →
`content-options.js`, `processing-mode.js`, `result-naming-mode.js`,
`content-options-binding.js`, `batch-journal-store.js`,
`standalone-document-review-store.js`, `batch-intake-intent.js`,
`ocr-contact-store.js` und gemeinsame Zweckrouten → unveränderliche Optionen
über Journal/Runanker/Basis/Intake/OCR-HMAC; zehn reale Persistenzgruppen,
neun Zweckvertragsgruppen, unabhängige Downgrade-/Same-text-/Retentiongegenproben.
222-Dateien-Headlesslauf nach der direkten Zweckkorrektur grün
(`dist/workflow-rc160-content-persistence-product-headless-final.log`).
`assertAnonymizationBatch()` an Beleg, Privacy-Capture und Reviewpublikation →
direkte Raw-Einstiege vor I/O/Mutation verweigern; Belegmatrix und beide
Reviewgrenzen zuerst rot, danach grün; gezielte anschließende Core-/Renderer-
und Workflowprüfung. Neue Nutzeroptionen bleiben bis zum vollständigen
Worker-/IPC-Anschluss aus; Quellenbelege ersetzen keine native Paketbedienung.

DS-085/DS-110 / BL-010.53.2/.6/.7/.8, Vorstartnachtrag 14.10.2026 →
`content_start.rs`, Rust-`main.rs`, `assertLegacyContentOperation()`,
Dienst-/IPC-/Intake-/Executor- und beide Workergrenzen → Presence und gültigen
Vertrag vor Aufnahme/ACK prüfen; noch fehlende Konverterwirkung nicht bestätigen.
Vier interne Altweg-Umgehungen zuerst rot, danach geschlossen; neun
Bereitschaftsgruppen, zwölf echte Worker-Ablehnungen, 71 Startupfälle und
36 unabhängige Gegenproben. 14-Dateien-Nachtest sowie 115 Windows-Rusttests/
Clippy grün. 223-Dateien-Headlesseingang dieses Vorstartschnitts bestanden
(`dist/workflow-rc160-content-start-product-headless.log`, Exit 0).
Dies ist eine Bereitschaftssperre, keine aktive Ausgabe-/OCR-Option.

DS-085/DS-110 / BL-010.53.2/.4/.5/.6/.8, Konverternachtrag 14.10.2026 →
`conversion-worker.js`, `conversion-worker-child.js`, `markdown-contract.js`,
`content-ocr-plan.js`, `private-document-metadata.js`, `pdf-text-layout.js`
und Legacy-Artefaktgrenze → vollständige eigene CLI-/Response-/Extractionbindung,
wirksame Bild-OCR und PDF-Union-/Disabled-Policy, private statt sichtbare
Container-Metadaten. Elf Vertrags-/Parentfehlertests, 36 PDF-/Textfälle, 13
Coregruppen und 17 Artefaktfälle grün; unabhängige Signal-/Geometrie-/Vektor-
Gegenproben und Legacy-Zweigabsicherung. 62 echte Windows-Konvertergruppen
nach letzter Kompatibilitätskorrektur ohne Skip grün
(`dist/workflow-rc160-content-converter-options-compat.log`);
224-Dateien-Gesamtregression am zufälligen HMAC-Wortsubstringorakel gescheitert;
Shape-/kanonische Digestprüfung korrigiert, Authentizität separat erhalten.
Bereichsreview, Office-/MD-Bild-OCR, tatsächlicher neuer Privacy-Verbraucher
und vollständiger Starttransport weiterhin offen.
`test:standalone:content` im gemeinsamen `pretest:standalone` → 71 fokussierte
Gruppen auch für spätere native Mac-Paketworkflows verpflichtend. Erneut
115 Windows-Rusttests, Clippy, Docs und strenge installierte CLI-Strukturprüfung
grün; keine neue Mac-Ausführung oder Paketfreigabe.

DS-085/DS-110 / BL-010.53.2/.4/.5/.6/.7/.8, Raw-Verbrauchernachtrag 14.10.2026 →
`content-consumer-dependencies.js`, `convert-next.js`, `markdown-artifact.js`,
`markdown-store.js`, `standalone-document-review-store.js`, `result-export.js`
und Capture-/Publikations-/Delivery-/Recovery-/Projektionsrouten → gespeichertes
Extraction-Echo, private Basis/Metadaten, Artefakt `/2`, gewöhnlicher Export `/5`
und revisionsgebundene Exportoperation `/7`; keine Optionsadoption bei gleichen
Bytes oder Legacy-Downgrade. Zwölf Consumergruppen in beiden gemeinsamen
Testeingängen, 17 Legacy-Raw-Export-, sieben Retentions-, 30 Revieworchestrator-
und 20 Itemgruppen bestehen. Schema-Getter, Options-Getter vor Capture und
Replay-Downgrade unabhängig reproduziert, zuerst rot und anschließend korrigiert.
Originalnamen/exakte Exportbytes und private Metadatengrenze gegengeprüft.
`test-standalone-review-choices.js` → geschlossene HMAC-Payloadform statt zufälliger
Wortsubstringverbote; zehn Gruppen einschließlich HMAC-Manipulation bestehen.
`result-export-owners` → unabhängige unveränderliche Zuordnung auch bei fehlendem
Dokumentrun; neue ordinary anonyme Pläne bleiben bis tatsächlichem Converter-
Publikationsbeleg gesperrt. 63 tatsächliche Windows-Konvertergruppen ohne Skip
mit zehn realen Quelltypen bis synthetischer Freigabe/Originalnamenexport
(`dist/workflow-rc160-content-consumer-native-final.log`); letzte Ownerhärtung
separat durch Dateisystem-/Replay-Gegenprobe, neue Gesamtregression eigenständig.
Keine aktivierte Startoption, native Bedienabnahme oder allgemeine Produktfreigabe.

DS-085/DS-110 / BL-010.53.2/.4/.5/.6/.7/.8, Privacy-Inhaltseingang 14.10.2026 →
`markdown-first-privacy.js`, `source-extraction-contract.js`,
`wide-privacy-extraction.js`, direkte Orchestratorsperre und Coveragekorrektur
in `convert-next.js` → erwartungsgebundenes Konverter-/Source-`/2`-Echo,
echte CSV-Header und Leerrecords, sichtbare neue DOCX-Storys, private Metadata
und genaue Kontakte. Acht neue Adapter-, sechs Source- und 13 Raw-Consumergruppen
grün. Seltene sensible Einzelwerte unter literal gepaddeten Office-Headern und
Proxy-Prototyp-Fallback unabhängig rot reproduziert und korrigiert; reine
Decoder normalisieren fremde Fehler ohne deren Eigenschaften zu lesen.
Vorangegangener 225-Dateien-Gesamtlauf grün; nachfolgende Gesamt-/Zielhost-
Nachweise separat erforderlich. Neuer anonymer Publikations-/Replay-/Export-
und Starttransportanschluss bleibt offen, `NOT_READY` bleibt aktiv.
Frischer Nachweis dieses Schnitts: 71 gemeinsame Inhaltsgruppen, Docs,
64 tatsächliche Windows-Konvertergruppen ohne Skip einschließlich Worker-
Office-Header-Privacy-Gegenfall, 115 Rusttests (drei Helper ignoriert) und
warning-free Clippy. 50 unabhängige Fremdfehler-, drei echte Längen- und acht
Proxy-Prototyp-Proben bestätigen die Korrekturen. Native Log:
`dist/workflow-rc160-privacy-input-native-final.log`; vollständiger neuer
226-Dateien-Eingang ebenfalls vollständig grün
(`dist/workflow-rc160-privacy-input-product-headless.log`, Exit 0); keine
Tauri-/Mac-Bedienung daraus.

DS-085/DS-110 / BL-010.53.6/.8, Personenfeld-Nachtrag 14.10.2026 →
`core/person-field-policy.js`, Promotion, `base`/`entities`/`engine`, Compliance,
Reservierungen und private Dokumentprüfung → feste neue Policy ausschließlich
aus vollständigem Inhaltsvertrag, unveränderte Legacy-Grammatik, policygebundener
Tabellen-Cache und aus unabhängig gespeicherten Snapshotoptionen abgeleitete
Freigabe. 13 Adapter-/14 reine Coregruppen grün; NFD-/Zero-Width-Köpfe und
inkonsistente Tabellenbreiten unabhängig rot reproduziert und korrigiert.
Sachliche Negativköpfe sowie Legacy-/Neu-/Legacy-Wechsel bleiben erhalten.
Neue Locator-Mappingfälle werden benannt verweigert, nicht als leere oder
verschobene Positionen bestätigt; der positionsgetreue Consumer bleibt offen.
Der vorangegangene grüne 226-Dateien-Lauf ist kein Nachweis dieser nachfolgenden
Änderungen. Frisch 77 gemeinsame Inhaltsgruppen, 64 reale Windows-Konvertergruppen
ohne Skip und 41 private Dokumentprüf-/Exportgruppen grün; Logs
`dist/workflow-rc160-person-fields-*`. Rust 115/3 Helper ignoriert, Clippy, Docs
und lokale strenge Manifestprüfung grün. Unabhängige Nachreviews bestätigen
vier ZIP/XML-, 60 Struktur-/Registry-, acht Locator-, sechs private FS- und
20 Reservierungsfälle. `/3`-Paketstubs in den privaten FS-Proben sind kein
`/4`-Gesamtworkflowbeleg. Neue komplette Regression nach diesem Schnitt bleibt
separat, keine neue Tauri-/Mac-Bedienabnahme. Der Personenfeld-Gesamtlauf ist
inzwischen mit 226 Headlessdateien bestanden, Exit 0.

DS-085/DS-110 / BL-010.53.6, privater Publikationskern 14.10.2026 →
`standalone/anonymized-artifact.js`, `anonymized-store.js`, öffentlicher Reader
und private Dokumentprüfung → geschlossener `/4`-Vertrag, eigener privater Pool,
prozesslokaler Residualnachweis und unabhängig erwarteter Manifest-/Text-/Options-
kontext. Neuer Snapshot-/2-Publikationskontext und Receipt `/2` prüfen bei jedem
Wiederöffnen; Dokumentexport `/7` übernimmt exakt freigegebene Bytes.
16 Publikations-, 27 Public-, 41 Dokument-, 13 Raw-, 10 Persistenz-, 14 Core-
und 10 Bereitschaftsgruppen grün (`dist/workflow-rc160-private-publication-*`).
Echte Node-Prozessabbrüche und frische Reads, synthetische Extraktionsreceipts;
keine native GUI-/Format-/Mac-Abnahme. Zwei Typ-/Proxy-Gegenfälle unabhängig rot
bestätigt und korrigiert. Orchestrator-/Outbox-/gewöhnlicher Exportanschluss
bleibt erforderlich; neue Nutzeroptionen weiterhin nicht startbereit.

DS-085/DS-110 / BL-010.53.6, privater Recoveryanschluss →
`gateway/standalone-anonymized-batch.js`, Batch-Reconciliation, Publikations-
callbacks, lokale Delivery und Terminal-/Ergebnisprojektion → unabhängige
Runmitgliedschaft und vollständiger `/4`-Reader statt öffentlichem `/3` oder
altem Stat-Cache. Elternwechsel und fehlendes Ergebnis nach Commitbeleg stoppen
Neuversuche; Rename-Lost-ACK vor dem Reviewcallback bleibt rekonstruierbar.
Kapazitätsprüfung am tatsächlichen Stage. 30 Gruppen grün
(`dist/workflow-rc160-private-recovery-artifact-final.log`); drei weitere rote
Consumerfälle korrigiert. Synthetische Extraktionsreceipts und echte private
Publikation, kein neuer Format-/Tauri-/Mac-Gesamtlauf. Der alte Mapping-Intent
bleibt für neue `/4`-Ergebnisse gesperrt, bis sein gebundener Anschluss folgt.
Raw-Recovery bindet ebenso Mitgliedschaft und Publikationsmarker; Raw-Stopps
und Preflight-Abschluss erzeugen keine Anonymisierungs-Mappingzeilen. Zwei
weitere rote Raw-Gegenfälle korrigiert (`private-recovery-raw-stops-red.log`).
115 frische Windows-Rusttests und warning-free Clippy, drei ignorierte Helper.
Der nachfolgende vollständige Reader-/Recoveryeingang bestand mit 227
Headlessdateien, Exit 0 (`private-recovery-product-headless.log`).

DS-085/DS-110 / BL-010.53.6, gespeicherter Operationsanschluss →
`content-operation-authority.js`, `batch-active-lock.js`, Batchcomposition
und drei getrennte Item-/Reviewanschlüsse → eigene FD-gebundene Sperrepoche,
unabhängiger Runanker und Journal, versiegelte eigene Quellbytes, einmalige
prozesslokale Tickets statt Aufruferflags. `/7`-Altverschlüsselungsfehlklassifikation
rot über den echten produktiven Einstieg bestätigt und korrigiert; neun Gruppen
grün (`content-operation-authority.log`). 14 Lockgruppen grün; zwei unabhängige
rote Release-/Hardlinkfälle korrigiert (`content-lock-review-red.log`).
Operationsgesamteingang: 228 Headlessdateien, Exit 0
(`content-operation-product-headless.log`). Neue Veröffentlichung bleibt bis
zum echten `/4`-/Prepared-Replayanschluss `NOT_READY`.
Nachfolgend `privacy-text-operation.js` → dieselbe Engine, typisierte Prüfung,
Transformspur und Restprüfung für Legacy sowie den gespeicherten Captureadapter.
Harter Kontakt-/Privacy-Rückgabepunkt statt Callbacksentinel; keine Basis/
Publikation. 173 gezielte Gruppen und 20 echte Windows-Format-/Ausgabeprofil-
kombinationen bis Capture bestehen (`shared-privacy-native.log`). Neuer
Gesamteingang bleibt erforderlich; keine Nutzeraktivierung.
Nachreview: 90 Legacy-Differentialfälle; vorgeschalteter Signalgetter und
kopierte Node-Signaldeskriptoren rot regressionsgebunden. Gemeinsame native
Reviewdiensteprüfung mit eigener prozesslokaler Signalherkunft und intrinsischer
Abbruchabfrage → 15 gespeicherte Operationsgruppen grün
(`capture-signal-final.log`), unveränderte Legacy-Truthiness. Sechs unabhängige
Nachproben bestätigen die begrenzte Signalgrenze.

DS-085/DS-110 / BL-010.53.6, exakte private Wiederaufnahme →
`prepared-registry-commit.js`, `prepared-publication.js`, native Operationscontext
und Dokumentstore → dauerhaft zurückgelesener, HMAC-authentisierter Registry-
Witness; unveränderliche Altbindungen bei erlaubter Erweiterung, frischer
epochgebundener Scope-Abschluss ohne Finally-Rollback. Unabhängiger Runowner
vor Prepared/Basis verhindert Erstverarbeitung aus verlorenem oder beschädigtem
Stand. Frischer Proof aus derselben Trace-/Keep-/Frameprüfung rekonstruiert
exakte Manifest-/Text-/Auditbytes. 31 Gruppen grün
(`prepared-operation-final-reviewed.log`), echte FS-/Node-Replays und `/4`-
Rename/Lost-ACK, keine native GUI. Zwei unabhängige Reviews begleiteten die
Hash-/Snapshot-/Finally-/Ownerkorrekturen. Produktiver Publication-/Mapping-/
Exportanschluss bleibt offen. Der vorausgehende Textkern-/Signalstand bestand
mit 229 Headlessdateien (`shared-privacy-product-headless.log`); dies ist kein
Gesamtnachweis des nachfolgenden Prepared-Schnitts.

DS-085/DS-110 / BL-010.53, weiterer Zielauftrag 13.10.2026 →
[Workflow-/Inhaltsauftrag](../../tasks/AUFTRAG-CODEX-RC160-WORKFLOW-INHALT.md)
und sechs bestehend zugeordnete Spezifikationen → prüfbare Nutzer-/Zustands-/
Format-/Fehler-/Resume-Kriterien; neue Inhalts-/OCR-Optionen noch nicht durchgängig angeschlossen.
Vorhandene 50+14-Queue und Folgegruppen sind wiederzuverwenden. Desktopfreigabe
wieder erteilt, keine daraus abgeleitete neue Bedienabnahme. Keine API-Nutzung.

DS-085/DS-110 / BL-010.53, 13.10.2026 → klare Trennung Konvertierung /
Anonymisierung, Originalnamen auch nach raw Nachkorrektur, vollständiger
Workflow-/Designreview mit unabhängigen technischen Gegenprüfungen →
`readable-markdown.js`, `markdown-literals.js`, `encoded-identifiers.js`, `markdown-output-names.js`,
Dokumentstore `/6`, private Exportvorschau und Rust-Namenvalidierung →
reale Konvertierungs-/Korrektur-/native Exporttests, unabhängiger CommonMark-
Wortvergleich und echte v2-Headless-Darstellung. Lokaler Windows-RC160-r4-
Neubau und exakter Sidecar-Paketsmoke beider Zwecke bestehen; Qualitätsmessung
aller 72 Varianten quellgebunden `pass_with_warnings`. Breiter Produktsuiten-
Abdeckung in zwei Etappen: 161 kanonische Dateien, korrigiertes raw Namensorakel,
58 weitere Dateien mit unveränderten Produktquellen. Keine monolithische PASS-
Behauptung. Zuerst nur lokales Windows-RC160 für Anwenderprüfung. Keine neue
Main-/Releaseänderung, keine Desktopbedienung, Mac-Workflows zurückgestellt.

DS-110 / BL-010.53, Veröffentlichung 11.10.2026 → ausdrücklicher Main-/
Vierplattform-Prerelease-Auftrag samt Workflowkosten-Ausnahme → Quellcommit
`7af2a9d0268864a01b954e0175cae9f5a3616fe8`, Tag `v3.2.0-rc159` →
Windows `38169233488`, beide Macs `38169235247`, Linux `38169237247`, CI
`38169233601` und vollständige Security `38169238826` erfolgreich am selben
Commit → zwölf Assets vor/nach Veröffentlichung hash-/größengeprüft.
Gemeinsamer v2-Einstieg und tatsächlich beigelegte Startanleitungen gebunden;
Fundstellenabschluss führt zur Dokumentprüfung, Freigabe und KI-Export bleiben
getrennt. [Exakte Evidenz](../RELEASE.md#rc159--standalone-auf-allen-zielplattformen).
Bereitstellung erledigt; menschliche Plattform-/GUI-/A11y-Abnahme, rohe OCR-
Genauigkeit und breite Produktionsfreigabe bleiben getrennt. Cowork RC151
unverändert. Folgende datierte Vorbereitungsstände sind historische Evidenz.

DS-110 / BL-010.53, letzter Release-Dokumentationsreview 11.10.2026 → tatsächlich
beigelegte Legacy-Startanleitungen trotz v2-App → `START-WINDOWS.md`,
`MACOS-START.md`, `LINUX-START.md` → aktuelle Sammelprüfung, ausdrückliche
Dokumentfreigabe und separater KI-Export; neue gemeinsame Dokumentregression.
Frühere native Nachweise bleiben getrennt; neue Archive werden erneut gebunden.

DS-110 / BL-010.53, Prerelease-Gegenprobe vom 11.10.2026 → native Runner auf
`e88048e` → macOS-ACL-Abwesenheit/Fixture-Reihenfolge, Unix-Lock-Recovery und
voreiliger nativer Fixtureimport → `export_private_security.rs` (held-FD-
filesec-Snapshot), `export_directory.rs` / `native_export_transaction.rs`
(alleiniger RAII-Lock), `conversion-fixtures.mjs` (lazy realer Canvas) → native
ACL-/Duplikat-Regressionen sowie 22 Smoke-Integritätsfälle und 47 reale Windows-
Konvertergruppen. Sicherheitsworkflow `38165242497` ist bestanden; neue native
Paketbindung und menschliche Bedienung bleiben davon getrennt.
Ergänzende Runnergrenzen → `package.json` (Rust-Suite vor IPC-Ausführung),
`standalone-native-windows-launch.ps1` (exakte Profilquieszenz vor Cleanup)
→ 23 Integritätsfälle und 45 reine Readiness-/Parsergruppen; neue native
Laufzeitbestätigung bleibt erforderlich, kein allgemeiner GUI-Abnahmenachweis.

Vierte Runnergegenprobe `d02f31a` → Linux-Retention-Rebinding nach Probe-Close
und Mac-ACL-Ausgabezeigertyp → `retention.js` / `common.js` (unveränderte
Originalsnapshot-Autorität mit Größe/Links/mtime/ctime bis finaler Zielprüfung),
`export_private_security.rs` (expliziter FFI-Zeigertyp) → 26 Retention- und neun
Löschtests auf Windows und WSL-Ubuntu. Security `38166846003` auf altem Schnitt
grün; neue native Paketbindung erforderlich. Kein allgemeiner Node-TOCTOU-
oder menschlicher Bediennachweis daraus abgeleitet.

DS-110 / BL-010.53, Gesamtreview r9 vom 08.10.2026 →
[R9-20261008](../REVIEW_STANDALONE_R9_2026-10-08.md) → drei unabhängig gefundene
und vom Hauptreview wiederholte P2-Gegenbeispiele in Dokumentreload/Freigabe,
Pause nach Stapelentscheidung und 10.001-Kontakt-Export. Zwei weitere native
Kontrollgrenzen statisch belegt, keine OS-Fehlerinduktion oder neuer P1-Nachweis.
Der ursprüngliche Review war rein lesend; Korrekturstand folgt unten. Paketbytebindung r9,
vollständig neu gestarteter eingefrorener Gesamteingang mit 217 Testdateien
(96 Basis plus 121 direkte, einschließlich letztem Undo-Delta) und
106 Windows-Rusttests/Clippy bestehen; volle sichtbare v2-/Mac-Abnahme offen.
Anschließender Korrekturnachtrag → `document-review.js` (gemeinsame Bindung),
`batch-review-orchestrator.js` / `batch-review-publication.js` / `batch-contact-review.js`
(Pauseclaims/Entscheidungserhalt), `standalone-review-choices.js` (immutable
Ausstellerfundstelle), `confidential-overview.js` (Vorkommensbudget),
`native_export_channel.rs` / `ipc_transport.rs` / `main.rs` (registrierter
Worker/Retirement/Spawnreservierung) → neue Renderer-/Gateway-/Großexport-/
Windows-Rename-/Recoveryregressionen grün; 108 Windows-Rustfälle/Clippy.
Diese Implementierung folgt erst nach dem ursprünglichen Read-only-Review;
kein Bezug zum alten r9-Archiv, keine native Mac-/allgemeine Freigabe.
BL-050.6 / BL-010.51 → frische 72-Varianten-Messung
`dist/quality-r9-review-20261008/BERICHTE/QUALITAET.json` → neun rohe OCR-
Abweichungen, finale referenzgebundene synthetische Prüfung ohne bekannte Lecks/
Sachwortverlust; damaliges All-findings-Gate `QUALITY_FINDINGS_OPEN`, keine
allgemeine Qualitätserklärung. Nachfolgende DS-110-Anwenderentscheidung vom
08.10.2026 → `assessQuality` / `check-quality-gate.mjs` → getrennte rohe OCR-
Kontaktwarnungen und harte Privacy-/Sachinhalts-/Herkunftsgrenzen; zusätzliches
strenges Extraktionsprofil. Alte Messungen bleiben historisch, BL-050.6 bleibt
für rohe Lesegenauigkeit offen. Laufzeitguards unverändert.
Aktueller Nachweis: `dist/quality-headless-boundary-20261008` → 72 Varianten,
beide finalen Lesart-Gegenprüfungen ohne bekannte Reste/Sachwortverlust,
neun rohe E-Mail-Warnungen; Standardgate `pass_with_warnings`, strenges Gate
rot, alter Bericht gesperrt. 39 Bewerter-/Berichtregressionen und
`test:quality` grün; keine menschliche/native Mac-/Releasefreigabe.
Der vorherige Gesamtprüflauf wurde an der Desktopgrenze abgebrochen und zählt
nicht als PASS (Protokoll/Quelldigest im Iststand). BL-010.53.8 →
`run-product-suite.js` / `test-native-windows-forms.js` → sechs GUI-Proben
getrennt/zeitbegrenzt erhalten, neues Headless-Vollprofil und explizite
Windows-Startverweigerung ohne Desktop-Opt-in → 11 neue Guard-/Plan-/CLI-Fälle
und 12 bestehende Testpfadverträge grün. Vollständige Headless-Integration:
218 Testdateien bestanden, 996-Dateien-Quelldigest vor/nach dem Lauf identisch
(Iststand/Protokoll). Sechs echte Formularfälle sowie native GUI-/Mac-/
Paketabnahmen bleiben eigenständig `NOT_RUN`; keine Oberfläche bedient,
kein Gesamt-/Release-PASS, Commit oder Push.
Die Änderung der Testbefehle bindet `package.json` neu; der vorige Bericht
`quality-classified-final-20261008` wird korrekt als alt gesperrt. Vollständige
72-Varianten-Messung deshalb erneut ausgeführt, keine Herkunftsausnahme.

DS-110 / BL-010.53.2/7, unveröffentlichte Aufnahme-/Recovery-Nachbesserung →
`gateway/standalone-document-review-store.js`, `batch-intake.js`, `batch.js`,
`batch-recovery.js`, `batch-journal-store.js`, `standalone/run-history.js` und
`frontend/{workspace,document-review}.js` → gemischte und ausschließlich
abgewiesene Eingaben in beiden Zwecken, haltbare Namen/Gründe ohne Quellhash-
oder Freigabeautorität → 27 Aufnahme-, 38 Dokument-/Export-, 24 Recovery-,
19 Journal-, 31 Dokumentrenderer- und 32 Workspacefälle sowie reale
Gateway-Neustarts über drei Ablaufwege. Zwei unabhängige P2-Crash-/Ablaufbefunde
zuerst rot reproduziert, danach korrigiert; Abschlussgegenreview separat.
Fokus-/Statusverbesserung → stabile Laufaktionen und höfliche Statusregion,
begrenzte synthetische Browser-Tastatur-/390-Pixel-Probe. Normaler Ergebnisordner
bleibt gewählt. `tauri-contract/src/export_directory.rs` wurde zunächst als
interner handle-relativer Dateisystembaustein implementiert →
12 native Windowsfälle einschließlich 32 konkurrierender Zielanlagen und
unklarem Status nach tatsächlichem Rename. Der Folgeschnitt ergänzt
`native_export_transaction.rs`, `native_export_channel.rs`, `ipc_transport.rs`
und `standalone/native-export-channel.js` → ausschließlich aktivierte
Picker-Metadatenbindung, kontrollierter Lifecycle, dauerhafter Transaktionskern,
lesende Recovery mit Parent-/Namensbindung, atomare Journalbelege und OS-
Besitzsperre; zusätzlich `export_private_security.rs` und
`native_export_workspace.rs` → kontrollierte private Parents, immutable
Intent-/Binding-Belege, keine Adoption nach unvollständiger Anlage → 100 gesamte
Windows-Rusttests, darunter zwölf Transaktions- und sieben Workspacefälle mit
insgesamt 16 echten eigenen Testprozess-Beendigungen, plus warning-free Clippy.
Zwei ignorierte Kindhelfer sind nur die von Eltern-Tests gestarteten Checkpoints.
Darwin-ACL-Rückgabevertrag nach Apple-Quellcode korrigiert; tatsächliche native
Mac-ACL-Gegenproben NOT_RUN. Begrenzter unabhängiger Workspace-Abschlussreview
ohne weiteren belegten P1/P2. Promise-bewusste Dokumentsperre →
`test-standalone-document-control.js` → sechs echte Sperr-/Fehlergegenproben.
Der anschließende tatsächliche v2-Anschluss → `native_export_broker.rs`,
`native_export_channel.rs`, `standalone/desktop-sidecar.js`,
`standalone-document-review-store.js`, `result-folder-config.js` und
`root-boundary.js` → dauerhaft gespeicherte originale native Bindung,
64-KiB-Körperübertragung über vorhandene private Pipe und ausschließlich
nativer Operationsstage statt Node-Absolutpfadpublisher. Zwei unabhängig
belegte P2 (ausgetauschter Privatparent, gemeinsames Journalinventar) sind
zuerst rot reproduziert und korrigiert; begrenzter Abschlussreview ohne
weiteren belegten P1/P2. `test-standalone-native-export.js` prüft den echten
Node-Store/Pipe/Rust-Dateisystemweg beider Zwecke, verlorene Bestätigung,
späteren Widerruf, ACK derselben Kopie, Abbruch, Unicode-Mehrchunk und
Privatrootaustausch. 103 Rusttests/Clippy, acht Kanalfälle und sieben
Dokumentbesitzfälle bestehen; drei ignorierte Helfer werden durch ihre
Elterntests aufgerufen. Desktopelternbesitz verhindert Freigabe einer noch
nativen Operation bei Sidecar-Tod, verlangt derzeit aber vollen App-Neustart.
Keine neue öffentliche CLI-/Renderer-Dateisystemaktion. Automatischer
Wiederverbindungsvertrag und neue native Windows-/Mac-v2-Paketabnahme offen.
Terminale Fehlerbelege → `test-standalone-terminal-failures.js` → sieben reale
Fälle mit erhaltenen Namen/Gründen nach Journalablauf und gesunden Prüfständen
neben fehlgeschlagenen Entwürfen. Synthetische Browserprobe bei 1280/600 Pixeln
→ zentrale Behandlung/Original-/Markdown-Vergleich, korrigierter Auswahlumbruch,
keine native Grafikabnahme. Der vorherige Gesamteingang mit 217 Testdateien
stoppte am unveränderten Git-Tracking-Gate. Die neuen v2-Dateien sind jetzt
explizit per Intent-to-add vorgemerkt, nicht committed. Der Folgelauf
fand eine fehlende Bindung der neuen Transformationsspur an die Core-Regelversion
→ `core-policy-fingerprint.js` ergänzt `privacy/transform-plan.js` →
25 Versions-/Pseudonymfälle und neun echte Plugin-/Standalone-Projektionsfälle
bestehen; unabhängige lesende Gegenprüfung bestätigt Versionswechsel und
Ablehnung alter gebundener Kontexte. Die vollständige Wiederholung besteht
mit 96 Basis- und 121 direkten Testdateien (217 insgesamt); Releasebuild,
Pluginarchiv und vollständige native v2-GUI-Abnahme bleiben getrennt offen.
Lokaler Windows-v2-Testbau r3 vom 08.10.2026, ersetzt r2 →
`dist/engineering-workspace-v2-windows-20261008-r3/PRUEFNACHWEIS.json` →
ZIP-SHA-256 `f95c3ff09aa6f18da552e48d12852a5e4e53386340a483df9e15d5e2b14e6cba`,
Verifier und echte Paket-Sidecar-Abläufe beider Zwecke bestehen. Exakter nativer
Windows-Start mit erfolgreicher Haupt-/Prüfseiten-IPC besteht; vollständige
native v2-GUI-/Exportabnahme und beide Macs bleiben offen. Initiale Prüflisten-
Fokusrückkehr → `review.html`, `review.js`, `test-standalone-review-frontend.js`
→ 33 Fälle und synthetische 720-×-560-Browsergegenprobe ohne horizontalen
Überlauf. Vorschau-Ergebnisbereitschaft → `standalone-workspace-preview.mjs`
und `test-standalone-review-preview.mjs` → Simulation ist klar getrennt vom
Produktbackend und seiner Abnahme. Kein Standardwechsel oder Release.
Details und genaue Aussagegrenzen: [Migrationsabgleich](../frontend-migration.md).

DS-104 / BL-050.6, lokale unveröffentlichte Prüfliste vom 07.10.2026 →
`frontend/review.{html,css,js}`, `gateway/ocr-contact-batch.js`,
`gateway/batch-contact-review.js`, `batch-review-capture.js`,
`batch-review-orchestrator.js`, `standalone/convert-next.js`,
`core/ocr-contact-review.js` und private Standalone-Labels in `companion/text-review.js`.
Gruppierte Entitäten, unabhängige OCR-Korrekturen, gebundene Wiederaufnahme und
vollständige Validierung vor Dokumentwrites → `test-ocr-contact-{review,flow}.js`,
`test-batch-review-orchestrator.js`, `test-standalone-review-frontend.js`.
Zwei unabhängige technische Rollen; konkrete Undo-/verdeckte-Auswahl-Gegenbeispiele
auch über tatsächliches HTML/JS/CSS in `manual/standalone-review-matrix-browser.mjs`
mit synthetischer IPC, A11y und 390-Pixel-Reflow. Auswerterbindung →
`benchmark-quality.mjs` und `test-quality-report.mjs`; neue Kontaktgruppenfolge →
`helpers/standalone-packaged-ocr-review.mjs` und
`manual/standalone-native-review-campaign.mjs`.
Frischer tatsächlicher 72-Varianten-Workflow →
`dist/quality-review-matrix-final-20261007/BERICHTE/QUALITAET.json`: nach der
Abbruchkorrektur erneut ausgeführt; nach synthetisch
gebundenem Review null bekannte finale Reste/Sachwortverluste, unverändert neun
Roh-OCR-Abweichungen und rotes `QUALITY_FINDINGS_OPEN`; Workerende bestätigt.
Abschließendes vollständiges Produktgate: 203 Testdateien (84 Basis + 119
direkte), Dokumentations-/Linkverträge und strenge installierte Plugin-
Validierung bestanden. Der frühe Abbruch-Gegenbefund ist korrigiert und im
erneuten echten Neun-Fälle-Goldenlauf bestätigt; erster Fehllauf bleibt belegt.
Neuer lokaler Windows-Engineeringbau →
`dist/engineering-review-matrix-windows-20261007/`, Archiv-SHA-256
`0d95c5e415dec59ac0a0dffe20f216ebb58ceecda818e16b5759284b5dee8c16` →
601 Einträge vollständig inventargeprüft → tatsächlicher Paketworkflow mit
beiden OCR-Prüfzwecken, Originalpixeln, Folgegruppen und Neustart bestanden →
hashgebundener nativer Windows-Haupt-/Prüfseitenstart und erfolgreiche IPC
bestanden. `WINDOWS-TEST-EVIDENCE.json` neben dem ZIP bindet Arbeitsstand-Dateihashes
und Aussagegrenzen. Keine nativen Prüfentscheidungen oder Netzwerkmessung in
diesem Starttest. Menschliche Matrixabnahme und neue native Mac-Abnahme offen;
alte Engineeringpakete belegen diesen Quellstand nicht. Kein neuer Release,
Commit/Push oder Cowork-Reviewweg; Anwender testet zuerst lokal Windows.

RC158-Sicherheitsnachbesserung (DS-107/109) → `core/bound-file-io.js`,
`safe-diagnostic-log.js`, native `diagnostic_log.rs`, gebundene Produktreader
und `scripts/lib/bound-artifact-writer.mjs` → tatsächliche Link-/Austausch-/
ABA-/I/O-Gegenproben in `test-bound-file-io.js`, `test-status-app-server.js`,
`test-status-app-artifacts.mjs` und `test-retention.js` → unabhängige
Abschlussreviews → vollständige Produktsuite (195 Testdateien), 49 Windows-
Rusttests/Clippy, frische Gitleaks-/CodeQL-/CI-Gates und saubere Windows-/Mac-
Paketgates bestanden → Veröffentlichung aus
`f4caf948bde39dbebe8fe359235c3be84f189e5d`, fünf Pakete und fünf SHA-256-Dateien.
[Begrenzter Nachweisumfang und Releasezustand](../RELEASE.md#rc158--standalone-windows-sowie-macos-zip-und-zusätzlich-dmg).

Frühere RC157-Veröffentlichungsbindung (weiter aktueller Linux-Download) → Quellcommit
`111737d28021b6989ffe8d563b58daa9cbae610f` → native Windows-, Intel-/ARM-macOS-
und Linux-Pakete einschließlich geladener integrierter Prüfseite; zwölf exakte
Release-Assets → [Releasevertrag](../RELEASE.md#rc157--standalone-auf-allen-zielplattformen).
Der Windows-Anwenderlauf `3d6b69b7` ist bestanden. Die nachfolgenden früheren
lokalen Entwicklungsnachweise sind mit dieser Releasebindung zu lesen;
separat benannte menschliche Spezialabnahmen bleiben davon getrennt.

DS-109 / BL-010.52 → erneut revalidierte Architekturkorrekturen ohne MVC-Neubau →
`privacy/person-ambiguities.js`, `standalone/pdf-text-layout.js`,
`standalone/markdown-visuals.js`, `standalone/identity-ledger.js`, `run-history.js`,
`companion/folder-metadata.js`, `core/desktop-error-contract.js`,
`batch-pseudonym-registry.js`, `gateway/compliance.js`, `posix-supervisor.js`,
`native/ocr/pilot/posix-sandbox.c`, `frontend/{app,review}.js` und
`tauri-contract/src/{main,native_open,startup_diagnostics}.rs`.
Echte Publikation → `test-residual-person-review.js`,
`test-wide-privacy-orchestrator.js`; reale PDF.js-/Worker-Grenze →
`test-standalone-conversion-worker.mjs`, `test-standalone-pdf-text-layout.js`;
Identität/Metadaten → `test-standalone-{history,identity-ledger}.js`,
`test-source-folder.js`; DTO-/UI-Vertrag →
`test-standalone-{desktop-contract,frontend,review-frontend}.js`,
`test-batch-review-model.js`; Ursachen → `test-diagnostic-causes.js`,
`test-posix-supervisor.js` und Rust-Tests. E0-Gates stehen in der Evidence-Matrix;
keine Ableitung bedienter Mac-/Windows-UAT. Die anschließende technische
RC158-Releasebindung ist oben separat belegt.

DS-107 / BL-010.48 → tatsächlicher Standalone-Entscheidungsvertrag, begrenzte
Verbindungen und erklärbare Zustände → `standalone/desktop-ipc.js`,
`standalone/review-broker.js`, `standalone/application-service.js`,
`gateway/batch-executor.js`, `gateway/standalone-review-budget.js`,
`frontend/review.js`, `tauri-contract/src/ipc_transport.rs` und `src/main.rs`.
Echte Sidecar-/Worker-Integration prüft Unternehmen, First-Draft-Fault/Retry,
ungültige Antwort und Vertagen/Fortsetzen; Rust prüft Frist und Shutdown auch
an einem realen Kindprozess, der keine stdin liest. Sichere Dateilisten →
`companion/file-picker.js`, `companion/source-folder.js`, `run-history.js`,
`desktop-sidecar.js` und `frontend/app.js`; Verarbeitung, ausstehende Dateien
und Zuordnungsschuld bleiben getrennt. Neue sichere OS-Codes ändern keine
Core-Coverage oder Cowork-Reviewberechtigung.

DS-108 / BL-010.49 → erneute, gegenbeispielgestützte Revalidierung →
`privacy/spans.js`, `privacy/engine.js`, `privacy/structured.js`,
`privacy/residual-person-review.js`, `gateway/orchestrator.js`,
`frontend/review.js`, `frontend/app.js`, `standalone/application-service.js`,
`tauri-contract/src/{main,ipc_transport,review_window}.rs` sowie Windows-/
POSIX-Supervisor. Markerherkunft, 1.000/1.001/5.000/5.001, Credentialtabellen,
verlorene ACKs, veraltete Chunks, gebundene Dateinamen und echte OS-Prozesse
erhalten eigene Gegenproben statt bloßer Modell-/Stringassertions.

DS-108 → vollständige Paket-/Gateevidenz →
`scripts/lib/standalone-package-integrity.mjs`, alle drei Standalone-Verifier,
`test-standalone-package-integrity.mjs`, `test-native-smoke-integrity.js`,
`test-standalone-review-ipc.js`, Standalone-NPM-/PKG-04-Eingänge und
`helpers/standalone-packaged-review.mjs`. BL-010.50 →
`tests/manual/standalone-native-review-campaign.mjs`: Vorbereitung NOT_RUN;
bediente echte Tauri-Sitzungen und Ausgabenprüfung nötig. Aktuelle Prüfsummen,
unabhängige Reviews und Grenzen stehen in der Evidence-Matrix.

DS-107 → korrigierte Testaussage → `helpers/native-review-readiness.js`,
`helpers/platform-case.js`, Windows-/macOS-Native-Smoke-Skripte,
`test-native-smoke-integrity.js`, `test-standalone-review-ipc.js` und
`run-product-suite.js`. Erfolgreiche Antwort statt Aufrufbeginn; Skip statt
Pass auf falschem Host; Browserfixture ist keine native fachliche Freigabe.
`build-standalone-package.mjs --engineering-directory` → neues isoliertes
lokales Paket, vorhandene Releases bleiben unverändert. Native macOS-
Bedienevidenz, Signierung/Notarisierung und BL-010.47 bleiben getrennt offen.

DS-106 / BL-010.46 → Standalone-Unternehmensentscheidung und laufweit
authentifizierte Wiederverwendung gleicher vollständiger Schreibweisen →
`frontend/review.js`, `companion/text-review.js`, `gateway/batch-review-policy.js`,
`gateway/batch-review-publication.js`, `gateway/standalone-review-choices.js`,
`gateway/batch-review-orchestrator.js`, `gateway/batch-journal-store.js`,
`privacy/residual-person-review.js`. Rohschreibweisen erscheinen nicht in der
Entscheidungstabelle; Quell-/Ausgabespans und letzte Restprüfung bleiben gebunden.
E0: Choices-/Modell-/Policy-/Frontend-/Broker-/Orchestrator-/Journaltests,
reale Standalone-Textpublikation mit Unternehmensmarker, Folgedokument und
Identitätssnapshot. Nicht rückwirkend für fertige Ergebnisse, nicht für neue
Läufe oder Coworks Reviewadapter.

BL-010.46 → konkrete Fehlerdateien lokal anzeigen → `frontend/app.js`,
`tauri-contract/permissions/commands.toml`, `tauri-contract/capabilities/main.json`,
`standalone/ui-contract.json`; Desktop-/Frontend-/Sidecar-/Rust-Negativtests.
RC157-Lauf `5e50a0b0`: 9/10 Ergebnisse, Anzeige-Capabilityfehler unabhängig vom
reproduzierten Platzhalter-übergreifenden Restkandidaten → `privacy/engine.js`.
Kolleginnen-Komplettausfall benötigt noch die betreffende Windows-Diagnose
(BL-010.47, offen). BL-010.46 ist mit 133 CI-Testdateien, 38 paketierten
Konvertierungsgruppen und den gezielten Review-/Recoverytests technisch
erledigt; neuer Paketbau und native Zielhostabnahme werden nicht behauptet.

BL-010.46 → ehrliche Grafikhinweise und konservative PDF-Text-/OCR-Grenzen →
`standalone/markdown-visuals.js`, `standalone/pdf-text-layout.js`,
`standalone/conversion-worker-child.js`, `standalone/markdown-extractor.js`;
Extractor-, PDF-Layout- und real paketierte Convertertests, Gegenprobe am
Markdown-Lauf `8676f0ca`. Kein semantisches Erraten von Grafiken oder pauschales
Entfernen unbekannter OCR-Texte. Lokaler Stand vom 05.10., noch kein Release.

BL-010.41 → Standalone-PPTX mit passiv ausgelassenen OLE-/Metadatenteilen
und begrenzt geprüften, intern verknüpften XLSX-Einbettungen zu Markdown
extrahieren → `gateway/source-format-inspector.js`,
`gateway/opc-source-validator.js`, `ooxml.js`. XLSX bleibt selbst direkt
Markdown-first, nicht über CSV. E0: synthetische OPC-Positiv-/Negativfälle,
Parser-Regression, schreibgeschützte Paketextraktion der fünf realen PPTX und
isolierter Windows-Paketbatch mit drei synthetischen anonymisierten Quellen
einschließlich eingebetteter XLSX. Anonymisierung der fünf Benutzerdateien,
sichtbare UAT und Releasebindung offen.

BL-010.37 → vorbereitete Standalone-Queue vor `Starten` atomar ergänzen →
`frontend/app.js`, native Tauri-Picker/Drop, privates `admit_selected_sources`
und `standalone/application-service.js` → echte Dateiadmission, eindeutige
Quelllabels und kombinierte Limits. Abbruch/Fehler erhalten die vorhandene
Auswahl; die begonnene Verarbeitung bleibt unveränderlich. Frontend-, Rust-,
Service- und Sidecar-Pakettests sind E0; sichtbare Windows-/macOS-/Linux-UAT
und Releasebindung bleiben davon getrennt.

BL-010.38 → Standalone-Abschluss und neue Eingabe sichtbar trennen →
`frontend/index.html`, `frontend/app.js` und erneute Quellenaufnahme in
`standalone/application-service.js` → explizite neue Aufgabe, leere
Dateiauswahl ohne geerbte Ordner, alte Läufe nur laufgebunden im Verlauf.
Null Ergebnisse und Teilerfolg tragen Warnstatus. DS-103/BL-010.39 öffnet
separat den Standalone-Übergang für sicher extrahiertes PDF-/PPTX-Markdown,
nicht für den Originalcontainer oder Cowork. E0-Frontend-/Servicefälle und
reale paketierte Parserfälle; E2-S16a/S16b offen.

BL-010.40 → RC144-Windows-Lauf mit 11/12 abgeschlossenen Dateien,
`review_ui_started` ohne Abschluss und ohne sichtbares Prüffenster →
`companion/text-review.js` startet nur den interaktiven Windows-Reviewer nicht
versteckt; `frontend/index.html`, `styles.css`, `app.js` zeigen den globalen
Neuaufgaben-Klick, den aktiven Reviewzustand und den blockierten Ergebnisordner
verständlich. `test-companion-processor.js`, `test-standalone-frontend.js`,
Browser- und echter Paket-Smoke sind E0; sichtbare Windows-Reviewentscheidung,
Abschluss/Vertagung und neuer Lauf sind E2-offen. RC145 bleibt lokal.

MAC-20260923-01–03 → BL-010.20 → Build-Deployment-Target 13.5, sämtliche
Mach-O-Versionen/Architekturen/Systembibliotheken/Signaturen, numerische
Plist-Versionen, entpackter LaunchServices- und echter Beide-Modi-Paketsmoke.
MAC-20260923-04 → BL-012.9 → gemeinsame Mac-Reviewgruppierung bei 1000
Fundstellen und explizite technische Fehler statt falscher Vertagung.
Quellkorrekturen sind nicht im veröffentlichten RC140 enthalten. RC141-
Standalone-Mac bindet Commit `1d5a67d37bd72a30f70ee1db5f5ef2a45ee6e542` an
Pflicht-CI `35875614129` und beide bestandenen nativen Architekturjobs
`35875613438`; [ZIP-Hashes und Grenzen](../REVIEW_PRODUCT_HOSTS_2026-09-23.md#rc141--nativer-neubau-und-genaue-nachweisgrenze).
Lokale Pakete sind geprüft und als
[v3.2.0-rc141](https://github.com/renepuhlmannarbeit/msg_gbh_DataSecure/releases/tag/v3.2.0-rc141)
dauerhaft veröffentlicht; Tag, beide ZIPs und externe Prüfsummendateien sind an
diesen Buildcommit und die genannten Hashes gebunden. Sichtbare Zielhost-UAT
bleibt offen. Der MAC-04-Fix ist damit im Standalone-Mac-Paket,
aber noch nicht in einem neuen Cowork-Paket ausgeliefert.

RC140-Lieferung: PH-20260923 / BL-021.3–.4, BL-041.19–.21, BL-050.4
und die getrennten Windows-/Mac-Installationskorrekturen → Quellcommit
`814bc50e3d754224cd95b6fa91f122dd45f48487` → Pflicht-CI `35864600808`
→ Standalone-Windows-PKG-04/INT-13, native Mac-Intel/-ARM-Evidence
`35864636481`, Linux-Evidence `35864697349`, Cowork-Dreiziel-Evidence
`35864685584` und Windows-Normal-/Debug-/UAT-Evidence `35864624729` →
[15 abgeglichene Release-Assets](https://github.com/renepuhlmannarbeit/msg_gbh_DataSecure/releases/tag/v3.2.0-rc140).
E1/E2/E3, insbesondere Browser-/Finder-/Gatekeeper-Fresh-Install und
Cowork-Modellabnahme, sind dadurch nicht ersetzt.

Review 23.09.2026: [PH-20260923](../REVIEW_PRODUCT_HOSTS_2026-09-23.md) →
DS-069/DS-078/DS-097/DS-099/DS-100/DS-101 → BL-041.19–.21 und BL-050.4.
PH-12 → DS-012/DS-049/DS-096 → BL-021.3: fundstellengebundener lokaler
Restkandidatenreview implementiert; 16+16-Golden mit expliziten titel-/personenbezogenen
Entscheidungen. Vorgelagerte Titelklassifikation separat BL-021.4;
technische Tests ersetzen keine menschliche Inhalts- oder Hostabnahme.
VECTRA-20260923 → BL-050.4 → vorhandener CSV-Test: eingebettete JSON-Skalare,
E-Mail/IPv4/IPv6, unveränderte Fachwerte und gegenläufiger Konvertierungsvertrag;
kein JSON-Importer oder zusätzlicher Skillbefehl.
Die Root-/Wiederverwendungs- und Golden-Korrekturen sind nun in RC140 gebunden;
der konditionale Code-Hostpilot bleibt ohne kostenpflichtige Modellaufrufe offen.
RC139-Evidence und historische Artefaktbindungen werden dadurch nicht umgedeutet.

RC139-Lieferung: BL-041.15–.18 / `ASTRA2-20260912-01`–`04` → Quellcommit
`46c6fec4722c879989f5c8e3059367241c117c3a` → vollständige lokale Produktsuite
(182 Testdateien), Pflichtlauf `34701892871` → drei exakt nativ gestartete
Cowork-ZIPs in Lauf `34701897963` → Windows-Normal-/Debug-Doppelbau mit jeweils
gleichen Bytes und bestandenen nativen Smokes → exakt gebundene Windows-UAT,
finale SPDX-/Prüfsummenliste und sieben abgeglichene Upload-Digests.
Archivgrößen/Hashes und Grenzen stehen in [RELEASE](../RELEASE.md). Die
12×3-/41×3-Modellgates bleiben `NOT_RUN`; Standalone-Release bleibt RC137.

BL-041.17 / `ASTRA2-20260912-01`–`04`: `release-evidence.yml` lädt Node nach
`RUNNER_TEMP`, baut Normal/Debug/UAT und inventarisiert erst den finalen Satz.
`cowork-candidate.mjs` bindet das native Receipt an den ZIP-Snapshot und prüft
UAT gegen die finalen SPDX-Eingänge. `cowork-smoke-plan.cjs` wird von Anleitung,
UAT-Builder und Tests gemeinsam genutzt. Negativtests liegen in
`test-cowork-uat-evidence.mjs`, `test-skill-eval-corpus.js` und
`test-runtime-release-path.mjs`; ein echter Clean-Git-Build in
`test-bundled-runtime.mjs`. `tests/manual/cowork-release-offline.mjs` prüft
beide echten nativen ZIPs plus UAT/SPDX/Prüfsummen ohne Netzwerk. Die Anwendung
und Standalone-Auslieferung werden durch diesen Korrekturblock nicht verändert.

DS-078/DS-097/DS-099, BL-041.8/.10/.12/.13 und BL-010.8: Der Abgleich
`CWR-20260912-01`–`11` in
[Claude-/Cowork-Revalidierung](../REVIEW_CLAUDE_COWORK_2026-09-01.md) bindet
`mcp-server.js`, `cowork-status-envelope.js`, `diagnostic-causes.js`,
`local-only-handoff.js` und `completed-batch-picker.js` an echte stdio-,
Core-Progress-, Handoff- und native Picker-Grenztests. `verify-plugin-zip.mjs`
und der manuelle `native-package-smoke`-Job prüfen die tatsächlichen Pakete
statt nur synthetischer Runtimefixtures. Der Test
`test-runtime-release-path.mjs` sichert diese verpflichtende Verbindung.
`test-marketplace-projection.mjs` sichert zusätzlich die exakte Hostwahl,
Quellbyte-Gleichheit vor Mutation und den tatsächlichen ZIP-/Ausgabeabgleich;
`scripts/lib/product-files.mjs` liefert beiden Releasewegen denselben Guard.
RC138 bindet diese Korrekturen an Quellcommit
`d70cb266df90bdc07b0efadbf81f0d81195b3920`. Der kostenbegrenzte Pflichtlauf
`34691166336` sowie der Dreiziel-Paketlauf `34691170241` sind grün. Letzterer
startet exakt die erzeugten Cowork-ZIPs auf Windows x64, macOS Intel und macOS
ARM64 und prüft Manifest, MCP-Roundtrip und dauerhaften lokalen Zustand. Die
veröffentlichten SHA-256 sind `bc005e23…97d251`, `a34443f8…8c5efb` und
`829ba3f2…7463f2`. Standalone bleibt unverändert an RC137 gebunden. Die
maschinelle Startparität ersetzt keine sichtbare Cowork-/N3/N4-/Modellabnahme.

Diese Tabelle bindet jede Entscheidung an den aktuellen Arbeitsbereich. Detaillierte
frühere Code-/Testzuordnungen bleiben im
[Traceability-Archiv](../archive/2026-09/canonical-history/TRACEABILITY_HISTORY_THROUGH_RC84.md).

BL-041.15–.18 / Astra-20260912: `local-only-handoff.js` hält eine asynchrone
Sitzung bis zum Ende der Seite exklusiv, verwirft nach Cancel jeden verspäteten
Snapshot und projiziert validierte Extraktionsabdeckung nur vollständig. Die
gemeinsamen Guards in `scripts/lib/product-files.mjs` schließen in ZIP-Verifier
und Marketplace zusätzliche MCP-Server, abweichende Runtime-Lizenzen und nicht
an einen Commit gebundene Runtime-Evidence. Die UAT-Evidence verlangt explizite
Normal-/Debug-Archive und den sauberen aktuellen Commit; die 12×3-Matrix wird
gegen die echten UAT-Fixtures aufgelöst. `prompt-contract.js` akzeptiert nur
eigene deklarierte Promptnamen. Belegt durch `test-local-only-handoff.js` (33),
`test-bundled-runtime.mjs`, `test-marketplace-projection.mjs`,
`test-cowork-uat-evidence.mjs`, `test-skill-eval-corpus.js`,
`test-manifest.js` und `test-mcp-protocol.js` (66 stdio-Fälle). Diese Delivery
verändert kein Standalone-Produkt und macht RC138 nicht rückwirkend zum neuen
Kandidaten.

RC137 bindet DS-100/BL-010.35 und die RC136-Interaktionsverträge an den
sauberen Quellcommit `8979d4b2127741c2921cb6f0654fb83d82944845`.
Windows-PKG-04/INT-13, die nativen Läufe `34609450730` (macOS Intel/ARM) und
`34609464020` (Linux x64 glibc) sowie der Cowork-Paketlauf `34609438970`
belegen Quell-, Runtime-, Paket-, Architektur- und Startparität für die
veröffentlichten Zielartefakte. Die normale und getrennte Debug-Cowork-Variante
verwenden dieselbe nachgewiesene Windows-Runtime. Diese E0-Traceability ersetzt
keine sichtbare N3/N4-, Zielhost- oder Modellabnahme.

DS-099/BL-041.11–.13 binden die maschinenlesbare Registry
`cowork-interactions.v1.json` an `mcp-server.js`, dessen Normal-/Supportflächen,
MCP-Annotationen und bijektive Handlerprüfung. `cowork-status-envelope.js`
projiziert jede bekannte Antwort additiv nach `COWORK_INTERACTION_V1.md`.
Hauptskill und vier Intentreferenzen bilden den progressiven Modellkontext.
`test-cowork-interaction-contract.js`, Werkzeugflächen-/Annotations-/MCP-Tests,
41 strukturierte Skillfälle und die 12×3-Matrix liefern E0; echte dreifache
Claude-/Cowork-Ausführung bleibt E1/E2. Der Ursprung des Strukturvergleichs ist
unter `ARCH-DOC-COWORK-BID-REVIEW-2026-09-11` unveränderlich auffindbar.

RC135 bindet den aktuellen Funktions- und Evidence-Stand an den sauberen,
veröffentlichten Quellcommit
`9c2e4f9061dbdc3cd1bf0280d95939528029c978`. Windows-PKG-04 erzeugt zwei
bytegleiche Standalone-Archive zu 110.250.920 Byte und INT-13 referenziert
SHA-256 `8a27494c19c1713ccd5104d1ec3dda8abd2e773ceedb47d250befccbe174c3d1`.
Der native Lauf `34499428661` bindet die zweimal deterministischen
Standalone-Pakete samt Signatur, Architektur und App→IPC→Core-Start für macOS
ARM64 (`e9f54b5b…9f8c6`) und Intel (`9061aae7…880e9`). Der Lauf
`34501324817` bindet die validierten selbsttragenden Cowork-ZIPs für Windows
x64 (`62796e6f…d1cdb`), macOS ARM64 (`38301698…233fd`) und macOS Intel
(`1efd4cc4…e1395`) an denselben Commit. Diese maschinelle E0-Traceability ist
keine sichtbare N3/N4- oder Fresh-Install-Abnahme.

RC134 bindet DS-098 und die nachfolgenden RC133-/RC132-Verträge an den sauberen
Quellcommit `583d71929a279fb57370a19c11776fc54aebc2d0`. Der lokale Windows-
PKG-04-Lauf erzeugte zwei bytegleiche Archive und bestand beide Paket-, Worker-
und nativen Smokes; Desktop- und Core-Binaries sind ebenfalls bytegleich.
INT-13 referenziert SHA-256
`cdc2ec38c7346217a1de21ec9a5137895ded9fe4322dd5cb16f06a599dd6de0c`.
`set-version.mjs`, `test:version-truth`, `test-manifest.js` und das
Dokumentationsgate binden die aktive Versions-/Releasewahrheit, ohne historische
Evidence umzuschreiben.

RC133 bindet die RC132-/DS-097-Verträge an den sauberen Quellcommit
`2cd4150adfdff2e3aa6771c6cd81e2972ea0413a`. Der lokale Windows-PKG-04-Lauf
erzeugte zwei bytegleiche Archive und bestand beide Paket-, Worker-, History-/
Sidecar- und nativen Smokes. INT-13 referenziert SHA-256
`fd3dcb1b0f99940a110857c085793b70930454571ffda3a7e5d8565a997ece66`.

RC132 bindet DS-096/F7 an `person-ambiguities.js`, `text-review.js`,
`batch-review-policy.js` und `batch-review-publication.js`. Der reale
Mehrdokumenttest fordert gemeinsame Redaktion, vollständige Veröffentlichung,
ein identisches Personenpseudonym und keinen Rohwert. `core-policy-fingerprint.js`
ist die einzige Dateiliste für dauerhafte Resume- und Cross-Produkt-Goldenbindung;
der Test mutiert jedes Mitglied und verweigert unbekannte Privacy-Module.
`de-business/3` trennt ältere materielle Regeln. Registry-Negativtests belegen
das Arbeitsbudget auch mit hochrepetitiven Cachetreffern. `normal-path-response`,
`result-folder-config`, Prompt/Skill/MCP-Instruktionen sowie echte
MCP-Protokolltests binden den vollständig servereigenen `user_status` und den
dauerhaften einmaligen Ordnerhinweis. PDF-Goldenobjekte laufen durch den echten
paketierten Parser und binden auch dessen `Map`-Rückgabe. Paket-/INT-13- und
Zielhostevidenz ist ausdrücklich noch nicht RC132-gebunden.

DS-097 bindet die Resume-Capability an `batch.js` und `batch-recovery.js`:
offene Privacy-Arbeit ist nur mit aktuellem Pseudonym-/Policykontext sichtbar
fortsetzbar; reine Konvertierung und nachgelagerte Projektionsschuld bleiben
unabhängig. `batch-executor-runner.js`, `batch-worker.js` und
`batch-executor.js` erhalten feste Ursachencodes und stabilisieren ungefangene
Fehler nach gültigem Claim über die gemeinsame Retry-Policy. `run-history.js`,
Standalone-Frontend und Rust-Admission lassen inaktive Historienläufe nicht die
nächste Auswahl sperren und unterscheiden Workerannahme von Abschluss.
`test-batch-recovery.js`, `test-batch-executor-runner.js`,
`test-batch-executor-startup.js`, `test-standalone-history.js`,
`test-standalone-frontend.js` und die Rust-Unit-Tests bilden die negativen und
positiven Grenzen. Die Zielarchitektur bindet zwei Produktadapter und drei
Plattformadapter an einen gemeinsamen Commit; eine weitere physische
Entkopplung bleibt nur bei konkreter Änderung erforderlich.

RC131 bindet die gemeinsame Wiederaufnahmeregel an
`gateway/prepublication-error.js`, `batch-item-processor.js`,
`batch-review-publication.js` und `batch-reconciliation.js`.
`test-prepublication-error-policy.js`, `test-batch-item-processor.js`,
`test-batch-review-publication.js`, `test-batch-reconciliation.js`,
`test-batch-post-publish-recovery.js` und `test-gateway-e2e.js` belegen: nur
explizite Codes aus dem transienten Katalog bleiben wiederholbar, identische
Fehler sind auf drei Fehlschläge begrenzt, eine fehlende Isolation ist terminal,
unklassifizierte Exceptions stoppen als `INTERNAL_FAILURE`, verifizierte bereits
veröffentlichte Ergebnisse werden ohne Neuverarbeitung adoptiert und unsichere
vorhandene Pakete stoppen als `RECOVERY_FAILED`. `compliance.js` und
`orchestrator.js` geben beide Residual-Gates als `RESIDUAL_PII` weiter.
`test-pii-regression.js` erhält einen breiten Satz professioneller Zweiwortwerte
aus bewerteten neutralen DOCX-Tabellen, fordert aber weiterhin den terminalen
Residual-Stopp für einen echten ungebundenen Namen in derselben Struktur. Die
gemeinsame Modulnutzung bindet
Standalone und Cowork an denselben Vertrag.

Die RC131-Evidence bindet den Binärkandidaten
`d4d269bd777012ce4fff2fc04ea9b961e5b5fcc3` an den lokalen PKG-04-/INT-13-
Receipt, den Windows-ZIP-Hash `f475c305…59f63`, den macOS-Intel-/ARM64-Lauf
`34396545170`, den Cowork-Dreizielbuild `34396542203` und das GitHub-
Vorabrelease `v3.2.0-rc131`. Die nachfolgende CI-Optimierung ist über
`.github/workflows/ci.yml`, `scripts/classify-ci-scope.js`,
`test-workflow-budget.js` und `test-test-path-separation.js` gebunden: genau ein
stets startender automatischer Ubuntu-Job, NUL-sicherer vollständiger Diff, Docs-only-Gate,
Produktgate für Code, beide Gates für gemischte/unklare Änderungen sowie
ausschließlich manuelle native und Releasepfade. Der Cowork-Build hat
`windows-x64` als kostensicheren Standard und behält `all` explizit bei.

RC130 bindet die hostunabhängige Konstruktion der Windows-Helferpfade an
`companion/file-picker.js`, `folder-picker.js`, `source-folder.js` und
`supervisor.js`. `test-companion-ipc.js`, `test-source-folder.js` und
`test-companion-supervisor.js` fordern die exakten Windows-Systempfade auch
auf POSIX-Testhosts. `test-direct-picker-intake-worker.js` bindet die
Single-Presenter-Invariante an beide zulässigen Abläufe eines sauberen
IPC-Schließens; `test-worker-terminal-presentation.js` belegt weiterhin die
Worker-Übernahme bei tatsächlich nicht erreichbarem Elternprozess.
`test-transient-rename-retry.js` und `test-gateway-e2e.js` binden ihre realen
Dateisystemoperationen explizit an einen sitzungseigenen temporären Datenroot.

RC129 bindet die Erkennung der temporären Claude-Windows-Projektion und den
stabilen Profil-Fallback an explizite Windows-Pfadsemantik in
`plugins/data-secure/server/runtime.js`. Der plattformneutrale Vertragstest
`tests/test-stable-data-root.js` prüft dadurch echte Windows-Pfade unabhängig
vom Betriebssystem des Testhosts; Windows-Produktverhalten und Datenroot-
Grenzen bleiben unverändert.

RC128 bindet den plattformneutralen Startup-Guard-Realprozessnachweis an
`tests/test-startup-guard.js` und den bereits produktiven absoluten
`EU_PRIVACY_DATA_ROOT`-Vertrag. Beide Childprozesse starten weiterhin den
echten `server/index.js`-Bootstrap und prüfen reale Journal-/Marker-I/O sowie
die inhaltsfreie Fehlerprojektion. Der automatische Linux-Rerun ist die
abschließende E0-Evidence; RC127-Paketläufe werden nicht übernommen.

RC127 bindet den installierbaren Cowork-Distributionsweg an
`bundled-runtime-release.yml`, `test-workflow-budget.js`, `docs/RELEASE.md` und
BL-010.8. Der All-Targets-Lauf veröffentlicht drei getrennte Ziel-ZIPs unter
der unveränderten 50-MB-Herstellervorgabe und kein zwangsläufig zu großes
Universal-ZIP. Der automatische CI-Zeilenendungswächter prüft über `--cached`
die Quellbytes des Kandidaten und nimmt nur den byteinventorierten
`ocr-runtime/node_modules`-Baum aus; `test-workflow-budget.js` verhindert eine
breitere Ausnahme. Die RC126-Läufe sind Diagnose-/E0-Nachweis, aber keine an
RC127 übertragbare UAT-Evidence. Die dabei auf Intel macOS gefundene
überbreite Nachlaufmessung und die ergänzende Lifecycle-Härtung sind in
`tauri-contract/src/main.rs`,
`test-standalone-desktop-contract.js` und
`tests/manual/standalone-native-macos-launch.sh` gebunden: globale
Tauri-Exit-Ereignisse stoppen den verwalteten Kindprozess, und der native
Nachweis bindet PID, Prozessname sowie Kommandozeile ausschließlich an diesen
Prozess.

DS-095 / BL-051 / BL-052 bindet die formale Zwei-Personen-Abnahme an
`ACCEPTANCE_LEVELS.md` und `docs/acceptance/FORMAL_UAT/*`. N3 entspricht der
noch auszuführenden technischen E1-Zielhostabnahme; N4 der danach folgenden
E2-/E3-Anwender-, Accessibility- und Fachfreigabe. Manifest, zehn N3- und acht
N4-Klartextprüfungen, getrennte Windows-/macOS-CSV, Git-Branchvertrag und
Freigabevorlage werden durch `test-formal-uat-contract.js` geprüft. Das ist
E0-Vorbereitung und schließt keine der noch offenen Zielhostzeilen.

RC126 bindet die portable Node-Lizenzprojektion an
`normalizeRuntimeLicense`, `build-runtime-target.mjs` und
`test-bundled-runtime.mjs`. CRLF und LF desselben validen UTF-8-Texts ergeben
dieselben veröffentlichten Bytes und Evidence-Hashes; andere Inhalte,
ungültiges UTF-8, NUL und Grenzenverletzungen stoppen. `set-version.mjs`,
`test-manifest.js` und `test-formal-uat-contract.js` verhindern zusätzlich
Versionsdrift zwischen Produkt und formaler UAT-Kampagne. Der fehlgeschlagene
RC125-Lauf `34367064924` ist ausdrücklich keine Paket- oder UAT-Evidence.

RC125 bindet die erneute Hersteller- und Produktrevalidierung an
`docs/REVIEW_CLAUDE_COWORK_2026-09-01.md`, `prompt-contract.js` und
`test-sea-batch-resume-contract.js`. Der Prompt veröffentlicht die aktuelle
Sechs-Format-Regel ohne historische Stringersetzung. Der Crashvertrag verlangt
für direkte und Markdown-first-Konvertierung ein abgeschlossenes `await` sowie
den erwarteten isolierten Parser-Close, bevor `onExtracted` den Checkpoint setzt.
Dokumentations-, Manifest-, Prompt-, SEA-, Standalone-, Produkt- und Paketgates
bilden die Gegenprüfung; Zielhost-UAT bleibt davon getrennte menschliche Evidenz.

RC124 / DS-093 / BL-010.34 bindet XLSX und PPTX im Cowork-Plugin an eine
lokale Markdown-first-Pipeline. `core/markdown-first-privacy.js` kapselt den
gemeinsamen Vertrag; `runtime.js` verwendet die isolierten Office-Parser,
`source-format-inspector.js`, Picker, IPC, Status, Prompt und Skill führen die
beiden Formate konsistent. `privacy_scope=extracted-markdown-only`,
`source_extraction_coverage` und `document_result` trennen Quellenextraktion
und Datenschutzprüfung. Reale synthetische XLSX-/PPTX-Bytes, beide
Startreihenfolgen, Paketprojektion und Standalone-Regression werden durch
`test-wide-privacy-orchestrator.js`, Source-/OPC-Preflight-, Protokoll-,
Capability-, Dokumentations-, Skill- und Produktgates geprüft. PDF, Scan-PDF
und Bilder bleiben bis zu gebündelter OCR-Runtime und Zielhostevidenz
fail-closed gesperrt.

RC120 / DS-083 / BL-010.13/BL-040.5 bindet die sichtbare Zuordnung an eine
einfache Existenzinvariante: Zuerst wird jedes Ergebnis atomar veröffentlicht
und geprüft, erst danach entsteht die CSV ausschließlich aus diesen erfolgreichen
Exportitems. Gestoppte Items bleiben private Status-/Diagnosedaten. All-stopped
schließt seinen privaten Exportrecord ohne sichtbaren Ordner ab; History und
aktuelle Aktionen bleiben deaktiviert. `result-export.js`, `run-history.js`,
`application-service.js`, Export-/History-/Status-/Pakettests.

RC119 / BL-021.1/BL-030.2/BL-050.1 bindet die Behebung der im sichtbaren Lauf
`Lauf-20260907-163522-142350c1` nachgewiesenen Personenunterredaktion an
`privacy/entities.js`, den unabhängigen Kontrollpfad in `privacy/engine.js`,
`test-pii-regression.js` und `test-standalone-format-corpus.mjs`. Der
Korpustest extrahiert die vier echten DOCX, liest deren expliziten Personenwert,
fordert seine vollständige Entfernung und ein Personenpseudonym und lässt die
freizugebenden Bytes erneut durch den Restprüfer laufen. Damit kann ein fehlender
Redaktoranker nicht erneut allein durch einen gleich gebauten Gate-Katalog
kaschiert werden.

RC117 / BL-022.1/BL-050.1 bindet zwei exakt bekannte interne, nicht ausführbare
Word-Beziehungen und vier namespacegebundene DrawingML-Layoutknoten an
Positiv-, Lookalike- und Fremdnamespace-Negativtests. Der neue komplexe
DOCX-UAT-Korpus umfasst 15 deterministische zwei-, vier- und achtseitige
Dokumente; `test-complex-docx-uat-corpus.mjs` prüft realen Preflight, Parser,
neutrale Erhaltungsfälle sowie stapelweit gleiche Personen- und
Unternehmenspseudonyme. Die sichtbare Bedienprüfung bleibt BL-052.1/E2.

RC109-Gesamtreview: DS-022/023/079/083/086 binden Fortsetzung und Anzeige an die
gemeinsame Progress-/Reviewbereitschaft; DS-085 bindet XLSX-Struktur und BMP32
an die reine Konvertierung. MCP-Eingabevalidierung bleibt Plugin-Schnittstelle,
kein Standalone-Transport. F-01–F-11 samt zusätzlichen Gegenreviewbefunden und
Tests stehen im [archivierten Korrekturbericht](../../tasks/archiv/2026-09-06-rc109-review-korrekturen.md).

BL-051.1/BL-002 band den damaligen RC111-Quellcommit
`b543589f3250a6ab57ddd5bc3a144f03a24ee026` an zwei bytegleiche Windows-x64-
Standalone-Builds, beide Paket-/Worker-/nativen Windows-Smokes, den
`PKG-04-RECEIPT.json` und `INT-13-BINDING.json`. Archiv-SHA-256:
`6086d1eb0701c50b77be630bdbcce3d562fab391e92aa5d0bdfeea1eba869f8f`.
Die Bindung belegt E0 auf diesem Windows-Zielhost, nicht sichtbaren UAT oder
native Intel-/ARM-macOS-Ausführung.

RC111 / DS-087 bindet den neutralen `source_type` an die tatsächliche Endung und
ergänzt reale TXT/XLSX-Mischstapel in beiden Reihenfolgen mit Prozessabbruch,
Fortsetzung, Exact-once und stabilen Personen-/Unternehmenslabels. Ein nutzbares
breites Item erreicht die Registry; seine Quellenabdeckung bleibt separat. Alle
realen breiten Formate werden zusätzlich am Privacy-Publikationsrand geprüft. BL-022.3 validiert
sämtliche PPTX-XML-/RELS-Teile; BL-023.3 stoppt PDF-Annotationen, Outline und XMP
und erhält standardisierte Dokumentmetadaten im reinen Markdown-Modus. Diese
E0-Nachweise erweitern nicht den Cowork-Formatumfang oder die
Vollständigkeitszusage für Originalcontainer. Der neue native
Startup-Checkpoint trennt WebView-Aufbaufehler von späteren IPC-Ausfällen; eine
INT-13-Bindung folgt ausschließlich nach bestandenem commitgebundenem PKG-04.
Der zweite Lauf nach Windows-Neustart aus `c77ec592aa95f323bd5b1efe6301b111e7f2f225`
stoppt erneut vor `webview_build_completed`. Die anschließende unabhängige
Analyse bindet den Stillstand an den damaligen Testvertrag: UDF im Checkout/
Tempbaum, vollständig ersetzte Desktop-Umgebung und zwei UDF-Autoritäten. Mit
automatischem Tauri-Fensterstart, genau einem UDF unter `LocalAppData` und erst
im Sidecar vollständig isolierten Pfaden bestehen der RC111-Arbeitsbau und das
historische RC109-Archiv den Start bis Frontend/Core/IPC. Der ältere Prozess
belegt außerdem den fail-closed Cleanup-Lockfall des historischen Kandidaten.
Der saubere Korrekturcommit `b543589f3250a6ab57ddd5bc3a144f03a24ee026`
besteht danach die vollständige Regression, zwei bytegleiche Builds und beide
nativen Starts; PKG-04 und INT-13 sind genau daran gebunden.

Der anschließende Restschuldblock bindet BL-020.3 an den echten Support-stdio-
Dispatch und den bestehenden netzgesperrten Review-Worker (`test-mcp-support-review`,
Review-Orchestrator/Executor/Network-Gates). BL-041.1 bindet öffentliche Ursachen,
Workflowjournal und Supportspiegel an einen gemeinsamen festen Katalog und
typisierte ACK-Fehler (`test-diagnostic-causes`, `test-workflow-diagnostics`,
MCP-/Executor-Tests). BL-041.10 ergänzt sechs DS-069-Fälle im jetzt 39-fälligen
Skill-Korpus; 22 Korpustests sind keine Modellabnahme. BL-021.1 bindet die
begrenzte Identifier-Sicht an Originaloffsets, OCR, Review-Publish und echte
Plugin-/Standalone-Stapel; Markdown-only behält den Originaltext. BL-011.8
bereinigt nur nachweislich tote, journalfreie, identitätsgebundene Intakekopien
im vorhandenen Wartungslauf (`test-batch-intake` und Recovery-/Lease-Gates).

BL-010.9 bindet sieben reine gemeinsame Verträge für Start, Zweck, nächste
Stapelaktion, Konverterkommunikation, Ergebnisgrad, Ergebnisprojektion und
Fortschritt an `test-core-contracts.mjs` und echte Produktprojektionsgates.
Dateisystem- und Paketevidenz wird in die reinen Projektionen injiziert. BL-010.23 hat mit
`test-core-policy-binding.mjs` einen ersten testseitigen Fingerprint und kleinen
produktübergreifenden Golden-Korpus einschließlich Identitätsbijektion,
Fachtexterhalt und realer Reviewvertagung. Weitere Core-Komposition und volle
Format-/Profil-/Recovery-Bindung bleiben offen. BL-021.1 ergänzt IBAN-
Folgeidentifier und Kontakt-/E-Mail-Überlappungen (`test-iban-boundary`,
`test-pii-regression`, reale Veröffentlichung in `test-gateway-e2e`).

DS-086 / BL-010.29 bindet die Standalone-Startseite und den Verlauf der letzten
20 Läufe an `frontend/app.js`, `standalone/run-history.js`,
`gateway/standalone-history-store.js`, `application-service.js`,
private Desktop-IPC und Rust-Kommandorechte. `test-standalone-history` prüft
Historie und konkrete Aktionen; Frontend-, Sidecar-, Rust- und Pakettests
prüfen die Übergaben. Native Bedien-/Fokusabnahme bleibt menschliche Evidence.

Historischer RC107-Schnitt aus dem RC106-Folgereview: DS-023/DS-069/DS-082/DS-083 binden den Standalone-Abschluss an den
damaligen aktuellen Lauf einschließlich gestoppter Quellen; RC120 ersetzt diese
sichtbare Stopzeile durch Abschluss-/Diagnosedaten. Tests in
`test-result-folder-export`, `test-batch-recovery`, `test-standalone` und
`test-standalone-frontend`. DS-084 bindet Firmenalias-/Personenkonflikte an
`test-batch-pseudonym-registry` und die gemeinsame Engine. PKG-04/INT-13 behalten
ihre Quellcommitbindung; native Testdatenisolation wird im Desktop-Vertrag
und Rust-Testprofil geprüft. DS-085 war in diesem Kandidaten noch nicht als
zweite vollständige Kernfunktion integriert.

DS-085/BL-010.28, anschließende RC108-Integration: `core/processing-mode.js` bindet
die exakten Zwecke und Produktkanäle, Desktop transportiert den Startzweck über
Rust/private IPC. `markdown-contract.js`, `markdown-artifact.js` und
`markdown-extractor.js` trennen unveränderte Extraktion und Konvertate von
Privacy-Paketen. `test-processing-mode`, `test-markdown-artifact` und
`test-markdown-extractor` sind einmalig im Produktregressionslauf registriert.
`batch-queue-envelope`, Intake und `batch-journal-store` binden den Zweck jetzt
über eigene Worker-Typen und `datasecure-batch/5`. `batch-item-processor`,
`batch-reconciliation`, `batch-delivery` und `standalone/markdown-store` wählen
den Konvertierungspfad ohne Pseudonymzustand, Privacy-Grade oder Capability.
Recovery bewahrt den Stapelmodus; der UI-Default darf ihn nicht ändern.
`result-export` veröffentlicht die typgebundenen `dm_`-Artefakte atomar nach
`DataSecure-Markdown/Lauf-…` unter erhaltenem Basisnamen und ohne lokale
Zuordnungsdatei. Warnende Extraktionen mit
`incomplete` und festen Gründen sind zulässig, aber nicht als vollständig
oder anonymisiert auszuweisen. Öffentliche Privacy-Reads/Handoff lehnen sie ab.

BL-022.2/3, BL-023.1–4 und BL-024.2/3: Office-Regressionsfälle binden die
Beseitigung stiller Kürzungen und den unvollständigen Extraktionsgrad.
`native/pdfjs/pilot/markdown.mjs` und `scan-page.mjs` sowie der lokale OCR-
Markdown-Worker werden über `test:conversion:engineering` mit echten PDF-/Bild-
Bytes geprüft. Diese Tests benötigen die vorhandenen gepinnten Pilotabhängigkeiten
und lokalen DE/EN-Modelle; sie installieren oder laden nichts herunter.
PDF-Text, Raster-OCR und Quelle werden niemals gleichzeitig als doppelte Inhalte
zusammengehängt. Ohne belegte Vollständigkeit entsteht kein vollständiges
Markdown-Artefakt mit Grad `complete`; eine erfolgreiche unvollständige
Extraktion darf als solche gespeichert werden. `OCR_TEXT_EMPTY` wird nur dann
gesetzt, wenn die Datei insgesamt keinen verwertbaren Text liefert; eine
textlose Bildfläche neben vorhandenem nativen PDF-Text bleibt ein OCR-/
Coverage-Hinweis und kein harter Gesamtstopp. Diese zusätzliche Engineering-
Evidence gehört nicht zum RC107-Paketreceipt.

RC108 ergänzt `standalone/conversion-worker.js` und `conversion-worker-child.js`
als echten begrenzten Produktprozess für elf Eingabetypen, Scan-PDF als eigenem
PDF-Verarbeitungsfall. Der Modus `markdown-only` bewahrt Quellinhalte; der
Der Cowork-Anonymisierungspfad verarbeitet TXT, Markdown, CSV und DOCX direkt
sowie XLSX/PPTX gemäß DS-093 über lokal extrahiertes Markdown. Standalone
akzeptiert DOCX und die breiten Quellen gemäß DS-087/090 Markdown-first.
`conversion-runtime-resolver.js`, `standalone-conversion-runtime.mjs` und die
Standalone-Paketgates binden normales Node.js, PDF.js, Canvas, Tesseract.js und
lokale Modelle statt Systemruntime oder Download. MarkItDown/Python bleibt
optionales Differentialorakel, kein benötigtes Bundle.

`test-standalone-conversion-worker.mjs`: 25 E0-Testgruppen mit realen Bytes,
Namenerhaltung, Negativfällen, Start-/Ready-Abbruch, Timeout, Inputhashen und
isolierter Umgebung. 100 TXT-Dateien benötigten lokal 15,264 Sekunden ohne
vollständiges Wiederlesen der großen Runtime je Datei. 60 frühe Beendigungen
prüfen die neue atomare Windows-Jobbindung über `JOB_LIST`; 7 Launcher- und
19 Parser-Isolationstests binden die gemeinsame native Korrektur auch für
Cowork. Keine allgemeine Performancezusage und keine macOS-/UAT-Evidence.

Der hybride PDF-Gegencheck bindet native Seitenzahl plus Scan an tatsächliche
Bildoperatoren und zusätzliche OCR ohne doppelte Textlayer-Zeilen. Dieses native
Gate läuft über `test:standalone:conversion` verpflichtend vor PKG-04, nicht im
kostengedeckelten Ubuntu-Quell-CI. `test-test-path-separation` sichert die Trennung.
`test-markdown-lifecycle-review` bindet v4/v5-Abbruch nach Publikation an einen
ehrlich fortsetzbaren UI-Zustand und genau einen Fortsetzen-Klick bis zum Export;
lebende Executor bleiben dagegen aktiv und verhindern einen Doppelstart.

BL-030.2/DS-084: `matchKnownAliases` und getrennte v1-Firmenidentitäts-/Rollen-HMACs
werden durch echte `withBatchPseudonymRegistry`-Dokumentwechsel einschließlich
Journal-Roundtrip, Klammern, Separatoren und Rollenwechsel geprüft. Der optionale
`known_alias_index` ist an alle Bindings attestiert; Negativtests decken fehlenden,
veralteten und manipulierten Index sowie Kapazitäten und terminale Textgrenzen ab.
Der Vertrag benennt die Vorwärtslesbarkeit und die Altreader-Rollbackgrenze.
Persistierte einwortige PERSON-Aliase werden im Redaktionskern nicht mehr als
globale Ersetzungsdictionary-Einträge behandelt. `engine.js` prüft stattdessen
jeden konkreten Fund positionsgebunden und verwendet nur bei aktuellem
Personenkontext den bereits gebundenen Placeholder. Die Registry bleibt reiner
rohwertfreier Identitäts-/Membership-Nachweis. `test-batch-pseudonym-registry.js`
bindet diese Grenze für v1/v2 nach Export/Restore, gewöhnliche Einkauf-/Sommer-
Prosa, gemischte Vorkommen, Honorativ, Label, Tabelle, Markdown-Link und Firma.

BL-010.13/BL-011.3 binden den Desktop-EOF an das Ende des Steuerprozesses,
nicht an das Ende dauerhaft übergebener Worker. `desktop-sidecar.js` und
`test-standalone-sidecar.js` prüfen Queue-Stopp, Shutdown, defekte Frames und
Pipes mit echten Worker-Abschlüssen. Die reine Timing-Fixture
`tests/lib/standalone-sidecar-lifecycle.cjs` gehört nicht zum Produktpaket.

BL-020.1/BL-011.3: `runtime.js` unterscheidet bestätigtes negatives Parserergebnis
(`PARSE_FAILED`, endgültiger Stopp) von Timeout/Unterbrechung. `test-parser-isolation`
bindet die exakte Antwort-/Exitkombination und echte fehlerhafte Dokumentbytes;
der reale Standalone-Paket-Folgestapel verlangt die eigene Fehlerzuordnung.

BL-051.1/BL-002: Der native Windows-Test bindet die Bereinigung an seinen neu
erzeugten Scope und bestätigt das Prozessende. `standalone-native-cleanup.ps1`
behandelt nur den exakten internen Windows-Cache-Link als nicht zu traversierendes
Blatt; Vorabaufnahme, Verzeichnisidentitäten und unbekannte Links bleiben strikt.
Zurückbehaltene Alt-Testprofile sind kein erfolgreicher PKG-04-Nachweis.

Der historische RC107-Nachweis ist vollständig: `7b88a81ff577aaa270f1354d75365b2df4a4666e`
→ zwei bytegleiche ZIP/Desktop/Core-Builds → beide Paket-/Worker-/nativen Smokes
→ `dist/pkg-04/7b88a81ff577aaa270f1354d75365b2df4a4666e/PKG-04-RECEIPT.json`
→ hashgebundene `INT-13-BINDING.json`. Spätere Entwicklungsänderungen sind nicht
automatisch Teil dieses Kandidaten; menschliche Zielhost-Evidence bleibt getrennt.
RC108 hat diesen Nachweis eigenständig erbracht: sauberer Quellcommit
`a742333e8ef80b445729d4bede6a91a2b8f13207` → zwei bytegleiche Builds → beide
Paket-/Worker-/nativen Windows-Smokes → PKG-04-Receipt und INT-13-Bindung unter
`dist/pkg-04/a742333e8ef80b445729d4bede6a91a2b8f13207/`.
ZIP-SHA-256: `d1151365ebea6fa92e9d7b546d715e962d8787593707cedabcfb3f703c63b893`.
48 Basis-/111 direkte Produkttestdateien, Rust 15/15, Frontend 18/18 und beide
Betriebsarten im echten Paket sind grün. E1/E2/E3 bleiben separat offen.

| Entscheidung | Aktueller Status | Backlog / Nachweis |
|---|---|---|
| DS-001 | aktiv – De-Identifizierung, keine Rechtsgarantie | BL-052; README, Anleitung, Datenschutz-Skill |
| DS-002 | aktiv, durch DS-067 präzisiert – ZIP/Marketplace für Nutzer | BL-010, BL-051; Plugin-/Marketplace-Gates |
| DS-003 | durch DS-066 und anschließend DS-078 ersetzt | historische Oberflächenannahme; aktuelles Gate in Hostmatrix und DS-078 |
| DS-004 | aktiv, teilweise durch DS-052 präzisiert | BL-010, BL-051; Fresh-Install-Evidence offen |
| DS-005 | aktiv | BL-041; Manifest- und Plugin-Strukturtests |
| DS-006 | aktiv | BL-041; Skill-/Jobvertrag, E1 offen |
| DS-007 | aktiv | BL-021–024; Formatmatrix |
| DS-008 | aktiv | BL-040, BL-041; Markdown-/Paketvertrag |
| DS-009 | aktiv, durch DS-067 präzisiert – kein auswählbarer Modus | BL-024, BL-041; Manifest-/Bildgates |
| DS-010 | aktiv | BL-011, BL-051; 200 Dateien/500 MiB. Das aktuelle UAT-Kit verlangt den 200-Dateien-Grenzlauf zusätzlich zum 100-Dateien-Funktionsfall; E1/E2 bleibt offen |
| DS-011 | aktiv | BL-011, BL-049; Source-Preflight |
| DS-012 | aktiv | BL-021, BL-022, BL-031; Korpus-/Regressionstests |
| DS-013 | durch DS-043 ersetzt | historischer Abschlussdialog; heutiger Hintergrundabschluss über DS-043 |
| DS-014 | aktiv | BL-012; Review-/Resume-Vertrag |
| DS-015 | durch DS-045 ersetzt | historischer Umgang mit unlesbaren Inhalten; heutige Ergebnisgrade über DS-045 |
| DS-016 | durch DS-046 ersetzt | BL-023, BL-049; verschlüsselte Eingaben stoppen, niemals entschlüsseln |
| DS-017 | aktiv | BL-020, BL-022, BL-023; Embedded-Content-Vertrag |
| DS-018 | aktiv | BL-020, BL-024; Network-Boundary-Test |
| DS-019 | durch DS-059 ersetzt | BL-030; neustartfester Pseudonymkontext |
| DS-020 | aktiv, durch DS-065/067 präzisiert | BL-011, BL-040; Read-only/Retention |
| DS-021 | aktiv | BL-011, BL-012; Resume-/Recoverytests |
| DS-022 | aktiv | BL-011; Active-Lock-/Lease-Vertrag |
| DS-023 | aktiv, durch DS-067 präzisiert – Exporte nie automatisch löschen | BL-040; Mapping-/Retentiontests |
| DS-024 | aktiv | BL-040; neutrales Mapping |
| DS-025 | aktiv | BL-040, BL-050; inhaltsfreie Evidence/Audit-Tests |
| DS-026 | aktiv | BL-042; getrennte Supportdiagnose |
| DS-027 | aktiv mit lokalem Review, keine Bildfreigabe über Claude | BL-012, BL-031, BL-032 |
| DS-028 | aktiv | BL-012, BL-042, BL-052; A11y-Evidence offen |
| DS-029 | aktiv | BL-031; zentrale Profil-/Zertifikatsregeln |
| DS-030 | aktiv | BL-051; keine zusätzliche Produktpflicht |
| DS-031 | aktiv | BL-010, BL-051; Rollback-Evidence offen |
| DS-032 | aktiv | BL-012, BL-052; Nutzertexte/UAT |
| DS-033 | aktiv | BL-050, BL-052; Qualitäts-/Freigabegates |
| DS-034 | aktiv, teilweise durch DS-052 präzisiert | BL-010, BL-051; gestufte Hostmatrix |
| DS-035 | aktiv | BL-001–003; archivierter Entwicklungsverlauf |
| DS-036 | aktiv | BL-011, BL-012; Abbruch-/Fortsetzungstests |
| DS-037 | aktiv | BL-024; OCR-Sprachvertrag |
| DS-038 | aktiv | BL-001–024; Open-Source-Register |
| DS-039 | aktiv | BL-041, BL-043; lokaler Start, späteres Ergebnislesen |
| DS-040 | aktiv | BL-043; Normalweg ohne Polling |
| DS-041 | aktiv, durch DS-066 präzisiert | BL-010, BL-041, BL-051 |
| DS-042 | aktiv | BL-042.3; Status-App noch nicht freigegeben |
| DS-043 | aktiv | BL-011, BL-041.9; Hintergrundworker |
| DS-044 | aktiv | BL-044; sichere rekursive Auswahl |
| DS-045 | aktiv | BL-049; drei Ergebnisgrade |
| DS-046 | aktiv | BL-023, BL-049; keine Entschlüsselung |
| DS-047 | aktiv | BL-047, BL-050; serieller Produktstandard, Ressourcen-/Latenzbudgets und E1-Referenzmessung; adaptive Mehrprozessvorbereitung nur bei danach belegtem Zusatznutzen, nicht aktueller RC151-Releaseblocker |
| DS-048 | aktiv | BL-042; Readiness/Supportvertrag |
| DS-049 | aktiv | BL-020–024, BL-049; vollständige Inhaltsgrenze |
| DS-050 | ersetzt durch DS-065; nur historische Evidence | BL-011.13; kein Keyring-/Crypto-Produktpfad |
| DS-051 | aktiv | BL-041; begrenzte einmalige Ergebnisübergabe |
| DS-052 | aktiv, Standalone-Plattformfolge durch DS-094 präzisiert | BL-010, BL-051; Cowork Windows/macOS, Standalone zusätzlich Linux x64 |
| DS-053 | aktiv, durch DS-067 präzisiert; MCPB nur Engineering | BL-010, BL-051; ZIP/Marketplace |
| DS-054 | aktiv | BL-011, BL-040; Quellen-/Altbestandsschutz |
| DS-055 | aktiv | BL-012, BL-042, BL-052; Sprache/A11y/Admin |
| DS-056 | aktiv | BL-051, BL-052; E0/E1/E2/E3-Trennung |
| DS-057 | aktiv | BL-001–003; Dokumentenregister/Archive |
| DS-058 | für neue Standalone-Läufe durch DS-089 ersetzt; für Cowork/Altläufe weiter gültig | BL-040; neutrale Cowork-Namen und unveränderte historische Läufe |
| DS-059 | aktiv, Speicherweg durch DS-065 präzisiert – kein Keyring | BL-030.2 |
| DS-060 | aktiv | BL-010, BL-024; Offline-Bundle/SBOM |
| DS-061 | aktiv, Refactoringpfad durch DS-065/067 neu geschnitten | BL-001–003; aktueller Refactoring-Plan |
| DS-062 | aktiv | BL-010, BL-052; keine zusätzliche VM anfordern |
| DS-063 | aktiv | BL-010, BL-052; kein zusätzliches Windows-Konto anfordern |
| DS-064 | aktiv | BL-012, BL-041; keine zusätzliche Testbürokratie im Nutzerweg |
| DS-065 | aktiv | BL-011.13, BL-030.2; Plain-Arbeitskopien |
| DS-066 | durch DS-078 ersetzt | frühere, nach Herstellerkorrektur verworfene Desktop-Brücken-Annahme |
| DS-067 | aktiv und aktuell | BL-010, BL-011, BL-012, BL-024, BL-040, BL-051; fester Bildschutz, 0–14 nur temporär, Quellen/Exporte nie Auto-Löschziel, ZIP/Marketplace |
| DS-068 | aktiv und aktuell | BL-012.9/10, BL-032.1, BL-043.1; lokaler Sammelreview, PII-Shield-inspirierte Interaktion und automatischer Klar-Datei-Pfad |
| DS-069 | aktiv und aktuell | BL-040.5, BL-041.7, BL-041.10, BL-043.1; einmalige Ergebnisordnerwahl, neutraler verifizierter Markdown-Export und lokales Öffnen |
| DS-070 | aktiv und aktuell | BL-011.8, BL-049.1, BL-050.3; Dateiidentität über Gerät, Inode, Größe und mtime plus verpflichtenden Preflight-SHA-256, Änderungszeit ausgenommen |
| DS-071 | aktiv und aktuell | BL-042, BL-041.10; zufällige Laufkennung `run_id` in jedem Ablaufereignis (Eltern- und Worker-Prozess), sichtbar nur im ausdrücklich aufgerufenen Supportstatus und bestätigten lokalen Diagnoseexport, nicht in Skills/Normalablauf/Ergebnissen; verweigerter Start mit `startup_refused`, Markerdatei und pfadfreier Fehlerzeile, Laufzeit-Selbstprüfung gegen `RUNTIME-EVIDENCE.json`; `index.js`, `mcp-server.js`, `startup-guard.js`, `workflow-diagnostics.js`; `test-startup-guard`, `test-workflow-diagnostics`, `test-diagnostics` |
| DS-072 | aktiv und aktuell | BL-010.8, BL-011.10, BL-041.7, BL-051.5; dauerhafte versionsgebundene Runtimeprojektion für Cowork-Worker; Standalone ist nach DS-075 ein getrenntes Produkt mit eigener Runtimeprojektion; `durable-runtime-cache.js`, `background-role-launcher.js`; `test-durable-runtime-cache`, `test-background-role-launcher`; echter RC96-UAT offen |
| DS-073 | aktiv und aktuell | BL-010.8, BL-041.7, BL-041.10, BL-051.5; Claude-Temporärumleitung von `LOCALAPPDATA` nicht als Produktzustand verwenden, normale/umgezogene Pfade unverändert; `runtime.js`, `durable-runtime-cache.js`; `test-stable-data-root`, `verify-plugin-zip`; echter RC97-UAT offen |
| DS-074 | aktiv und aktuell | BL-042.4; manueller Debug-Skill nur im gekennzeichneten Support-ZIP, gleiche Engine, geschlossene inhaltsfreie JSON-Ereignisse als unveränderliche Einzeldateien; `support-trace.js`, `workflow-diagnostics.js`, `mcp-server.js`, `build-runtime-plugin.mjs`; `test-support-trace`, `test-debug-skill-contract`, `test-mcp-protocol`, `test-workflow-diagnostics` |
| DS-075 | aktiv und aktuell | BL-010.9–28; eigenständiges Standalone mit getrenntem Datenroot ohne MCP/Claude/Agenten; beide Modi im gemeinsamen Core, lokale Konverterruntime und Supervisor integriert. MarkItDown 0.1.7/Python nur optionales Differentialorakel, kein benötigtes Bundle. `server/standalone/*`, `core/processing-mode.js`, Runtime-/Paketgates; RC108-Windows-Paketbindung abgeschlossen, E1/E2 offen |
| DS-076 | aktiv und aktuell, durch DS-077/094 präzisiert | BL-010.11–26; reale Tauri-2-Hülle, nativer Picker, privater längengerahmter Sidecar-Dispatcher mit Ready-Handshake und 30-Sekunden-Antwortgrenze, geschlossener UI-Snapshot-/IPC-Vertrag und strikte Zählerinvarianten; Windows-x64-Engineering-Build und selbsttragendes Pilotpaket verifiziert; vier aktuelle Standalone-Paketziele Windows x64/macOS x64/macOS ARM64/Linux x64 glibc, kein HTTP-Port und kein Renderer-Rohzugriff; `standalone/product-manifest.json`, `standalone/ui-contract.json`, `standalone/desktop-ipc.js`, `standalone/desktop-sidecar.js`, `apps/datasecure-standalone/desktop-targets.json`, `apps/datasecure-standalone/tauri-contract/`, `.github/workflows/standalone-macos-sandbox.yml`, `.github/workflows/standalone-linux-sandbox.yml`, `STANDALONE_ARCHITECTURE.md`; JS-/Rust-/Paket-/isolierter Sidecar-Smoke grün; native macOS- und Linux-Lifecycle-/Distributionsnachweise liegen vor; Endnutzerfreigabe und sichtbare Zielhostbedienung bleiben offen |
| DS-077 | aktiv und aktuell, Linux-Projektion durch DS-094 ergänzt | BL-010.20/21/25/27; Windows-x64-Engineering-Pilot mit frischer geschlossener Runtimeprojektion, gepinnter Node-Runtime, Paketmanifest, SBOM, SHA-256 und isoliertem Sidecar-Smoke; systemweites WebView2 als dokumentierte Windows-Voraussetzung; Rust-Toolchain 1.98.1 für Builder gepinnt. Die manuellen macOS- und Linux-Gates verlangen eine Kostenbestätigung, verwenden keine Secrets/Caches und prüfen Runtime, Supervisor, Konverter, Rust, native Hülle, Architektur, private IPC, Core-Start, plattformrichtigen Datenroot und geordnetes Beenden. Der optionale eintägige Upload enthält nur das zuvor zweimal bytegleich gebaute und nach dem Entpacken erneut gestartete ZIP samt SHA-256. Apple Silicon ist durch `34334520861`, Intel durch `34335259239` auf Commit `06c2669d` als Distributionspaket E0-grün; Linux x64 durch `34356576842` auf Commit `84fd616c` mit ZIP-SHA-256 `177b9763…eaee`. Windows-UAT und sichtbare native macOS-/Linux-UAT sind offen |
| DS-078 | aktiv und aktuell | BL-010.7, BL-041, BL-051.6; Originale nur in lokaler Cowork-Sitzung mit laufendem Plugin-MCP oder lokalem Claude Code; Cloud-Cowork/Web/Mobil/Scheduled dürfen nur bereits freigegebenes Markdown verwenden; Hostmatrix-, Skill-, Nutzer- und Dokumentationsgates |
| DS-079 | aktiv und aktuell | BL-012.9/10, BL-040.6, BL-043.1; klare Positionen intern dauerhaft, sichtbarer Laufordner und Öffnen-Aktion erst nach terminalem Gesamtstapel; `terminalVisibleExport`, Export-/Standalone-/Recoverytests |
| DS-080 | aktiv und aktuell | BL-040.5; expliziter geräte- und produktlokaler Ergebnisstamm, keine Workspace-Erkennung und kein automatischer Zielwechsel; `result-folder-config.js`, Picker-/Export-/Dokumentationsverträge |
| DS-081 | aktiv und aktuell | BL-041.8; hostgesteuerte Aushandlung von `2026-07-28` und getesteten Legacy-Versionen, kein `MCP26-01`-Cutover und keine vollständige Konformitätsaussage ohne offizielle Conformance-Evidence; `mcp-server.js`, `test-mcp-protocol.js`, Dokumentationsvertrag |
| DS-082 | aktiv und aktuell | BL-010.11/12/28; lokale Auswahl-/Zielanzeige ohne Diagnoseweitergabe, expliziter Start, zwei strikt getrennte aktive Modi; aktiver oder fortsetzbarer Stapel behält Backendmodus. `frontend/index.html`, `frontend/app.js`, Rust-Commands, `application-service.js`, `desktop-ipc.js`; Standalone-Vertragstests und E1/E2 offen |
| DS-083 | aktiv, durch DS-088/RC120 präzisiert | BL-010.13/26/28, BL-040.5; je terminal sichtbarem Standalone-**Anonymisierungslauf mit mindestens einem Ergebnis** eine formelneutralisierte `DataSecure-Zuordnung.csv`: Quelle → tatsächlich vorhandenes anonymisiertes Ergebnis. Fehlergründe bleiben in Abschluss/Diagnose; All-stopped erzeugt keine sichtbaren Artefakte oder Aktionen. Die CSV trägt ein UTF-8-BOM. Derselbe Quellpfad darf innerhalb eines Records genau einen finalen Ausgang besitzen. Der echte Paketlauf prüft Erfolgszeilen, vorhandene Ziele und das Fehlen vorläufiger Stopps/Mojibake. Reine Konvertierung erzeugt keine Zuordnung, Cowork erhält keine Originalnamen-Projektion. Export-, Replay-, History-, Standalone-, Paket- und OS-Öffnertests |
| DS-084 | aktiv und aktuell | BL-010.12/13, BL-030.2; neue Standalone-Stapel mit lesbaren v2-Kennungen, Firmenrollen einheitlich, Restore behält Version; native Dragdrop-Aufnahme ohne Autostart, Pickeralternative; Registry-, State-, Intake-, Rust-, Frontend- und reale Pakettests |
| DS-085 | Windows-E0 und Paketbindung abgeschlossen; Zielhost-UAT offen | BL-010.28 mit BL-010.15–19, BL-022.2/3, BL-023.1–4 und BL-024.2/3; zweite Standalone-Kernfunktion ohne PII-Entfernung, elf Eingabetypen einschließlich Scan-PDF, v5-Journal/`dm_`/eigene Worker-Envelope-Typen, Recovery und atomarer `DataSecure-Markdown`-Export. UI-/Rust-/IPC-/Modus-/Journal-/Artefakt-/Extraktions-/Konverter-/Cross-Read-Gates; E0 ist keine fachliche Vollständigkeits- oder UAT-Freigabe |
| DS-086 | aktiv; Zielhost-UAT offen | BL-010.29; Startseite, leere Betriebsart, bewusst gewählter Tab und Verlauf der letzten 5 Verarbeitungen. `standalone/run-history.js`, `application-service.js`, private IPC, Rust-Commands, Frontend; History-/Frontend-/Sidecar-/Rust-Verträge und echte Paketläufe. Jede Aktion bindet exakt den ausgewählten Lauf, keine automatische Ergebnisnavigation. |
| DS-087 | Implementierung E0; Originalcontainer-Coverage und Zielhost-UAT offen | BL-010.30; neutraler `datasecure-source-extraction/1`-Vertrag, Standalone-only-Admission und einmalige Konverterübergabe vor dem unveränderten Privacy-Core. Gültiges, nichtleeres Markdown publiziert nach Privacy-Gates; Quellenextraktionsabdeckung und Anonymisierungsstatus bleiben getrennt. `CONVERSION_TERMINATION_UNCONFIRMED` wird aus den Standalone-Schemata `/5` und `/6` bis in die lokale Statusprojektion getragen. Vertrags-, Orchestrator-, Recovery-, Cross-Produkt- und Produktregressionstests; Cowork-Allowlist unverändert. |
| DS-090 | RC121-E0; realer Worker-/Paketgegenlauf grün, Zielhost-UAT noch zu binden | BL-010.30; Standalone führt auch DOCX über die neutrale isolierte Markdown-Extraktion. Eine synthetische Custom-XML-DOCX prüft im ausgelieferten Sidecar unvollständige Quellenabdeckung, vollständige Markdown-Anonymisierung, Markdown-escapte E-Mail-Adressen, Residual-Gate, Mapping und Scope-Hinweis. Der Cross-Produkt-Goldenlauf bindet den Standalone-Kanal auch über Vertagung, Sammelreview und spätere Publikation, damit Scope und Coverage nicht auf den direkten Cowork-Pfad zurückfallen. Der echte RC120-Problemfall wird über den gebündelten Konvertierungsworker ohne Aufnahme personenbezogener Quelldaten erfolgreich gegengeprüft. Cowork behält den strengen direkten DOCX-Stoppvertrag. |
| DS-096 | E0 umgesetzt; E2/E3 offen | BL-021.1; enge unbeschriftete Prosanamen werden vor Aliasersetzung reserviert und im bestehenden Sammelreview als Person anonymisiert oder als Nicht-Person beibehalten. Exakt bekannte vollständige Identitäten werden in Folgedokumenten automatisch mit demselben v1/v2-Pseudonym ersetzt; widersprüchliche Entscheidungen für denselben offenen normalisierten Namen werden abgewiesen. Fachphrasen-Gegenfälle und rohwertfreie Metadaten sind in `privacy/person-ambiguities.js`, `test-pii-regression.js`, `test-gateway-e2e.js`, `test-batch-review-policy.js`, `test-batch-review-model.js` und `test-batch-session.js` gebunden. |
| DS-097 | E0 und RC135-Paketmatrix abgeschlossen; sichtbare Cowork-/Zielhost-UAT offen | BL-010.9/23, BL-010.13, BL-011.8; Resume wird gegen den aktuellen Privacy-/Pseudonymkontext berechnet, Workerfehler werden mit festem Code und gemeinsamem Retrybudget stabilisiert, inaktive Altjournale sperren keine neue Aufnahme. Cowork und Standalone bleiben getrennte Adapter/Distributionen auf einem gemeinsamen Core; Windows, macOS und Linux bleiben Zieladapter aus demselben Commit statt dauerhafter OS-Branches. Recovery-, Runner-, History-, Frontend-, Rust- und Dokumentationsgates. |
| DS-098 | E0 und RC135-Paketmatrix abgeschlossen; sichtbare Cowork-/Zielhost-UAT offen | BL-010.30/BL-022.1; DOCX-Kopf/-Fußzeilen bleiben in Struktur-, Relationship-, Content-Type- und Ressourcenprüfung gebunden. Reine Konvertierung erhält sie; Cowork- und Standalone-Anonymisierung projizieren sie sowie ausschließlich dort referenzierte Bilder nicht. Kommentare, Fuß-/Endnoten und Hauptteil bleiben enthalten. Fester Scope-/Coverage-Grund, Parser-/Workergrenz-, Orchestrator-, Produkt- und Real-DOCX-Regression. |
| DS-099 | Implementierung E0; dreifache Cowork-Modell-/Hostabnahme E1/E2 offen | BL-041.11–.13; geschlossene maschinenlesbare Registry für alle 27 Werkzeuge, daraus abgeleitete Normal-/Supportflächen und MCP-Annotationen, additiver inhaltsfreier Statusumschlag und progressiver Skillkontext. `test-cowork-interaction-contract.js`, MCP-/Werkzeugflächen-/Annotationsgates, 41 strukturierte Skillfälle und kuratierte 12×3-Candidate-Matrix; Ursprungsreview `ARCH-DOC-COWORK-BID-REVIEW-2026-09-11`. |
| DS-100 | Implementierung E0; neues Paket und Zielhost-UAT offen | BL-010.35; inaktive historische Standalone-Läufe bleiben nach Neustart ausschließlich im Verlauf, aktuelle Sitzung und Ergebnisaktionen besitzen keine Neueste-Lauf-Fallbacks. Start-Recovery bleibt fail-closed und lebende Worker bleiben exklusiv. Die bestätigte neue Laufkennung wird vor dem ersten Poll sitzungsgebunden. Rekursive Ordneraufnahme überspringt nur durch Name, kleine Größe, fehlende eigene OPC-Signatur und passende größere OPC-Quelle belegte Office-Besitzerdateien und projiziert nur ihren Zähler; echte OPC-Dateien mit `~$`-Name bleiben Quellen. `file-picker.js`, `source-folder.js`, `standalone/application-service.js`, Frontend; Source-Folder-, IPC-, Service-, History-, Frontend-, Recovery- und adversarielle Golden-Tests. |
| DS-088 | Implementierung und RC135-Paketmatrix E0; sichtbare Zielhost-UAT offen | BL-010.12/28/29/31, BL-040.5/6; Auswahl vor Start einzeln oder vollständig korrigierbar über geschlossenen IPC/Rust/Service-Vertrag. Reine Konvertate behalten den Basisnamen, lösen Kollisionen deterministisch und erzeugen keine Zuordnungsdatei; Legacy-v3-Exporte bleiben final. Frontend-, IPC-, Export-, History-, Rust- und reale ZIP-Regressionsprüfungen. |
| DS-089 | aktiv, Namensvorgabe durch DS-091 präzisiert | BL-010.33, BL-044, BL-040.5/6; vollständige Wurzel-relative Standalone-Struktur durch Ordneraufnahme, Queue, Journal und sichtbaren Export. Reine Konvertate behalten den Quellbasisnamen; neue Anonymisierungsläufe folgen der Wahl aus DS-091. Mapping enthält exakt beide relativen Pfade. Segment-/Link-/Swap-Gates, Unit-/Export-/Service-/Legacytests und echter verschachtelter Paketlauf; Cowork und vorhandene Läufe unverändert. |
| DS-091 | Implementierung E0; Zielhost-UAT offen | BL-010.33; Standalone-Anonymisierung bietet vor Start neutralen Standard oder Quellbasis mit `-anonymisiert`. UI-Hilfe, Rust/IPC/Service/Worker, `datasecure-batch/6`, unveränderliche Recoverybindung und strukturtreuer Export sind geschlossen getestet. Alte v4-Läufe bleiben quellbenannt, Cowork bleibt neutral und reine Konvertierung unverändert. |
| DS-092 | Implementierung E0; Cowork-Zielhost-UAT offen | BL-010.8/23, BL-040.5, BL-041.10, BL-044; `open_result_folder` löst mit `latestBatchOnly` ausschließlich den vollständig sichtbaren aktuellen Cowork-Lauf auf und kennt keinen Alt-/Stammordner-Fallback. Gemeinsame rekursive Ordnerfehler tragen `SOURCE_FOLDER_*` und werden im MCP-Normalweg als Auswahlablehnung projiziert. Standalone-Verträge bleiben unverändert und laufen als Regression mit. `mcp-server.js`, `gateway/batch-recovery.js`, `companion/source-folder.js`; MCP-, Recovery-, Picker-, Source-Folder-, Standalone- und Core-Policy-Tests. |
| DS-093 | Implementierung E0; Cowork-Zielhost-UAT offen | BL-010.34; Cowork verarbeitet XLSX/PPTX lokal über denselben neutralen Markdown-Zwischenvertrag wie Standalone und anonymisiert ausschließlich den extrahierten Markdown-Inhalt. Extraktionsabdeckung und Anonymisierungsstatus bleiben getrennt; PDF/Scan-PDF/Bilder bleiben bis zum paketierten OCR-Nachweis gesperrt. `core/markdown-first-privacy.js`, `gateway/orchestrator.js`, `source-format-inspector.js`, Runtimeprojektion; Realformat-, Kanal-, Protokoll-, Dokumentations- und Paketgates. |
| DS-094 | Implementierung E0 durch Lauf `34356576842` auf Commit `84fd616c`; sichtbare Linux-Zielhost-UAT offen | BL-010.4/11/16/17/20/21; Linux x64 glibc ist viertes Standalone-Ziel als AppImage-in-ZIP mit gebündelter Runtime und nativem POSIX-Supervisor. Das kostenbestätigte Gate prüft echten Konverter, Rust/Clippy, ELF-Architektur, dynamisch ermittelten Tauri-Ressourcenroot, App→private IPC→Core, Paketvertrag, zweiten Start aus dem entpackten Paket und bytegleichen Doppelbau. AppImage-SHA-256 `bd25febd…8853`, ZIP-SHA-256 `177b9763…eaee`. Cowork, Linux ARM64 und Windows ARM64 sind nicht erweitert. |
| DS-095 | N3/N4-Vorbereitung E0; Durchführung offen | BL-051/BL-052; N3 bindet technische E1-Zielhostevidence, N4 die nachfolgende formale E2-/E3-Abnahme. `ACCEPTANCE_LEVELS.md`, `docs/acceptance/FORMAL_UAT/*`, getrennte Windows-/macOS-Protokolle, gemeinsamer Commit und plattformspezifische Pakethashes; `test-formal-uat-contract.js`. Ein Mac belegt nur seine native Architektur. |

## DS-067 – konkrete Umsetzung

| Vertrag | Umsetzung | Automatisierter Nachweis |
|---|---|---|
| nur ZIP/Marketplace als Nutzerkanal | Anwenderdoku und Standardbuild; MCPB Engineering-only | Produktkanal-/Artefakttests |
| kein auswählbarer Bildmodus | kein Manifestfeld; Runtime fest `strict` | Manifest-/Visual-Negativtests |
| temporäre Retention 0–14 Tage | Manifestlimit und Runtime-Clamp | Manifest19, Retention25 |
| Originale/Quellen nie automatisch löschen | Source-Read-only- und Retentiongrenzen | Source-/Retention-/Recoverytests |
| fertige Exporte nie automatisch löschen | Output/Export vom Auto-Purge ausgenommen | Retention-/Dokumentationsvertrag |

Historische RC- und Keyring-Nachweise sind weiterhin auditierbar, aber keine
aktuelle Produktzusage.

## E0-Bugrunde 03.09.2026 – Codex-Gegenreview RC92

| Story | Korrektur / Entscheidung | Code- und Testnachweis |
|---|---|---|
| BL-021.1, DS-049 | Fragmentierte Tabellenköpfe werden bis höchstens drei gleich breite Zeilen nur zu bekannten sensiblen Labels spaltengebunden normalisiert; jede Spalte besitzt eine eigene Auflösungsentscheidung, sodass ein aufgelöster Kopf keinen ungelösten sensiblen Nachbarkopf maskiert. Verschobene, anders breite oder überlange sensible Strukturen liefern `TABLE_STRUCTURE_AMBIGUOUS` und stoppen den Publish-Pfad. Eine einzeilige, separatorbreitengleiche Kopfzeile gilt unabhängig von einzelnen Fragmentwörtern nicht als strukturell mehrdeutig. Eindeutige Personenfelder werden redigiert; namensförmige Werte unter unbekannten Köpfen stoppen weiterhin am unabhängigen `PERSON_CANDIDATE`-Gate. `Geboren`, ISO-Geburtsdaten, `0049` und Leerraum um Telefonseparatoren werden erkannt. | `privacy/base.js`, `privacy/engine.js`, `gateway/compliance.js`; `test-pii-regression.js` |
| BL-010.30/BL-021.1/BL-030.2, DS-087/090 | Standalone übernimmt eindeutige sensible Quellköpfe nur in die Privacy-Repräsentation; operative Personenfelder werden redigiert. Ein katalogunabhängiges, linear dedupliziertes Tabellen-Restgate erkennt namensförmige Klarwerte und sichtbare Linklabels unter unbekannten Köpfen und stoppt fail-closed. Cowork und reine Konvertierung bleiben unverändert. | `standalone/wide-privacy-extraction.js`, `privacy/entities.js`, `privacy/engine.js`; `test-wide-privacy-orchestrator.js`, `test-pii-regression.js`, `test-adversarial.js` |
| BL-021.1, DS-012/049 | Exakte technische Titelkontexte (`Graph API`, `Project Server`, `Robot Framework`) und ausgewählte Health-IT-Phrasen bleiben erhalten; echte englische Anreden einschließlich `Mx` ankern weiterhin Namen. | `privacy/base.js`, `privacy/entities.js`; `test-pii-regression.js` |
| BL-021.1, DS-049 | Explizit bezeichnete Zugangsdaten und Loginwerte werden in Zeilen und in Tabellenspalten mit bis zu drei rekonstruierten Kopfzeilen als `CREDENTIAL` ersetzt; überlange Kompositköpfe stoppen. Der unabhängige Restprüfer stoppt verbleibende beschriftete Werte. Das credential-gebundene Vorkommen gelangt weder als Klarwert noch als Hash in Findings, Dictionaries und Diagnoseobjekte; ein unabhängiges gleichlautendes Personen-/Organisationsvorkommen bleibt regulär gebunden. Unbeschriftete technische Tokens und Fachprosa einschließlich Markdown-Überschriften bleiben unverändert. | `privacy/base.js`, `privacy/structured.js`, `privacy/engine.js`; `test-pii-regression.js` |
| BL-021.1, DS-049 | IBANs mit einfachem/mehrfachem Leerraum, Punkt-, Schrägstrich-, ASCII- oder Unicode-Bindestrichgruppierung sowie Leerraum um ein Satzzeichen werden vollständig erkannt. Belegte feste DE-/AT-/BE-/GB-/NL-Längen enden vor eigenständiger Prosa, Folgeidentifiern und durch unabhängige Detektoren abgesicherten Formularlabels; numerische Fortsetzungen, unbekannte Formularfelder und Länderlayouts bleiben konservativ geschützt. | `privacy/base.js`, `privacy/iban-boundary.js`, `privacy/structured.js`; `test-iban-boundary.js`, `test-pii-regression.js` |
| BL-021.1, DS-049 | Häufige deutsche Telefonphrasen (`rufen Sie … [an] unter`, `melden Sie sich unter`, `Rückfragen unter`, `telefonisch unter`) sind zeilenlokal und lexikalisch begrenzt gebunden. `unter` allein, technische Abrufprosa, Uhrzeiten und plausible Kalenderdaten bleiben erhalten; der unabhängige Restprüfer bestätigt dieselbe fachliche Grenze ohne den Telefonform-Regex wiederzuverwenden. | `privacy/base.js`, `privacy/structured.js`, `privacy/engine.js`; `test-pii-regression.js`, `test-adversarial.js` |
| BL-021.1, DS-049 | Personenlabels werden schreibweisenunabhängig, ihr Wert dagegen durch eine separate fallgebundene Grammatik erkannt. Ein kleingeschriebenes Prosawort nach einem Namen wird weder redigiert noch als Alias gespeichert; Zeilen-/Inline-Label, Punkt/kein Punkt, vollständige Namen, explizite Kleinschreibung und stabile v1-/v2-Wiederverwendung sind gegengeprüft. | `privacy/entities.js`; `test-batch-pseudonym-registry.js` |
| BL-022.1, DS-017/049 | Horizontale und vertikale DOCX-Zellverbindungen (`w:gridSpan`, `w:vMerge`) stoppen mit `DOCX_STRUCTURE_UNSAFE`, solange der Renderer keine koordinatentreue Spaltenabbildung trägt. Normale Tabellen bleiben unterstützt. | `ooxml.js`; `test-docx-structure.js`, `test:parser-contract` |
| BL-022.1, DS-017/049 | `mc:AlternateContent` wird namespacegebunden ausgewählt: die erste vollständig bekannte Word-2010-Textfeld-Choice, sonst genau ein Fallback; unbekannte Choice ohne Fallback, doppelte/fehlgeordnete Zweige oder Choice außerhalb des Containers stoppen mit `DOCX_STRUCTURE_UNSAFE`. | `ooxml.js`; `test-docx-structure.js`, `test-parsers.js` |
| BL-023.2/3, DS-085/087/090/103 | Der Standalone-PDF-Pfad trennt Quellabdeckung und Markdown-Anonymisierung. Die frühere strenge Objektprüfung und die passive Textprojektion werden beide mit echten paketierten PDF.js-Goldenfällen geprüft: AcroForm, Signaturfeld, EmbeddedFile/Name-Tree, JavaScript und Passwort. DS-103 benutzt für Standalone-Privacy nur die passive Textprojektion; XFA, Verschlüsselung und unsichere Strukturen stoppen weiterhin. Der reale `Map`-Rückgabetyp für Anhänge ist regressionsbelegt; `Set`, Arrays und Objektprojektionen werden defensiv normalisiert. Vollständige Originalcontainer-/Zielhostabdeckung bleibt offen. | `standalone/conversion-worker-child.js`, `tests/helpers/conversion-fixtures.mjs`; `test-standalone-conversion-worker.mjs`, `test-standalone-package-smoke.mjs` |
| BL-022.1, DS-017/049 | Historische Absatz-/Run-Eigenschaften können aktuelle Überschriften nicht überschreiben und blockieren die Datenschutzfreigabe. Kommentare werden nur mit eindeutigen vorhandenen Referenz-IDs und konsistenten Bereichen als vollständig behandelt; gefälschte `ChoiceSupported`-Literale ersetzen keine echte Namespaceauflösung. | `ooxml.js`, `tests/lib/docx-review-fixtures.js`; DOCX-Struktur-, Differential-, Parser- und Gatewaytests |
| BL-010.9/23 | Sieben transportneutrale Core-Verträge werden ohne Prozess, Dateisystem, Timer, Gateway oder Standalone geladen und über statischen esbuild-Importabschluss in beiden tatsächlichen Produktprojektionen gebunden. | `server/core/*`; `test-core-contracts.mjs`, `test-core-policy-binding.mjs` |
| BL-012.2/9/10, BL-041.10 | macOS verwendet einen einzelnen scrollbaren AppKit-Sammeldialog; Abschlussmeldungen bestätigen erst nach sichtbarem Fenster `SHOWN`, nicht bereits nach Prozessstart. | `companion/text-review.js`, `companion/completion-summary.js`; `test-companion-processor.js`, `test-completion-summary*.js`; native Intel-/ARM-E1/E2 offen |
| BL-010.8/27 | Der Windows-Paketbau erzeugt aus `cargo metadata --offline --locked --filter-platform` ein komponentengenaues Inventar der 259 erreichbaren Nicht-Dev-Crates; fehlende Lizenzangaben stoppen, SBOM und Inventar werden gegengeprüft. | `scripts/lib/cargo-license-inventory.mjs`, `build-standalone-package.mjs`, `verify-standalone-package.mjs`; `test-cargo-license-inventory.mjs`, echter Paket-Smoke |
| BL-021.1, DS-012/049 | Geschlechtliche Anreden werden am erkannten Namen entfernt, akademische und berufliche Qualifikationen bleiben erhalten. Die Straßenkorrektur nimmt ausschließlich die belegte Form „Im <Monat> <Jahr>“ aus; echte präpositionale Anschriften bleiben geschützt. | `privacy/entities.js`, `privacy/engine.js`, `privacy/structured.js`; `test-pii-regression.js` |
| BL-042, DS-048/071 | `server/index.js` ist ein kleiner fail-closed Bootstrap. Auch ein Fehler beim Laden der Produktimplementierung oder des regulären Startschutzes erzeugt keinen Node-Stacktrace mit lokalem Pfad; die Implementierung liegt in `mcp-server.js`. | `server/index.js`, `server/mcp-server.js`; `test-startup-guard.js`, Manifest-/Cowork-Vertragstests |
| BL-044.1, DS-049/071 | Startmarker folgen keinem verlinkten Diagnoseordner. Ergebniswurzel, `DataSecure-Output` und Laufordner werden identitätsgebunden und vor jedem Schreib-/Umbenennungsschritt erneut geprüft; ein nach der Auswahl ausgetauschtes Ziel stoppt fail-closed. | `startup-guard.js`, `result-export.js`; `test-startup-guard.js`, `test-result-folder-export.js` |
| BL-042, DS-026/071 | `run_id` bleibt bewusst eine zufällige, inhaltsfreie Supportkennung: sichtbar nur über expliziten Supportstatus und bestätigten lokalen Diagnoseexport, nie im normalen Ablauf oder Ergebnis. | `DECISIONS.md`, `IT-BETRIEBSHANDBUCH.md`; `test-diagnostics.js`, Dokumentengates |
| BL-002 | Der zuvor vertippte direkte Executor-Lifecycle-Befehl (`nodetests/...`) startet den Workflow-Diagnosetest wieder tatsächlich. | `package.json`, `test-manifest.js`; `npm run test:executor-lifecycle` |

## E0-Expertenrunde 04.09.2026 – RC95

| Story | Korrektur / Entscheidung | Code- und Testnachweis |
|---|---|---|
| BL-043, BL-040.5 | Intake, Fortsetzung und lokaler Review liefern erst nach der ausdrücklichen inhaltsfreien Bestätigung des jeweiligen Workers eine erfolgreiche Startantwort. Timeout, früher Exit und Abbruch stoppen fail-closed. | `gateway/batch-executor.js`, `gateway/batch-worker.js`, `gateway/review-worker.js`, `mcp-server.js`; `test-batch-executor-startup.js`, `test-local-review-executor.js`, `test-mcp-protocol.js` |
| BL-041.10, DS-013/069 | Der Abschlussdialog wird zunächst kurzlebig reserviert. Standalone markiert ihn erst nach Renderer-Paint, Windows-Cowork erst nach nativem `Shown` als präsentiert; bei Fehler oder Timeout bleibt genau ein Worker-Fallback. Der AppKit-Adapter bestätigt ebenfalls erst nach sichtbarem `SHOWN`; nur die native Intel-/ARM-Zielhostbeobachtung bleibt E1/E2. | `gateway/batch.js`, `gateway/batch-executor.js`, `gateway/worker-terminal-presentation.js`, `gateway/batch-worker.js`, `gateway/review-worker.js`, `companion/completion-summary.js`, Standalone-Renderer/IPC; `test-worker-terminal-presentation.js`, `test-batch-executor-startup.js`, `test-completion-summary-confirmed.js`, Standalone-/Desktop-Vertragstests |
| BL-041.9, BL-043, DS-013/068 | Ein automatischer Hintergrundstapel wechselt bei Mehrdeutigkeiten ohne zweiten Cowork-Aufruf in den bestehenden lokalen Sammelreview. „Später“, Schließen und Abbrechen bleiben ohne Freigabe fortsetzbar und unterdrücken einen irreführenden zweiten Zustandsdialog. | `gateway/automatic-local-review.js`, `gateway/batch-worker.js`, `gateway/workflow-diagnostics.js`; `test-automatic-local-review.js`, `test-automatic-review-worker-flow.js` |
| BL-040.5, BL-047.1, DS-069 | Der Replay offener sichtbarer Exporte läuft nach dem Listenerstart in einem zeitbegrenzten Worker und blockiert den MCP-Bootstrap nicht. Ergebnislisten binden die bereits dauerhafte Paketidentität statt synchron erneut voll zu hashen; vor einer Inhaltsübergabe bleibt der vollständige asynchrone SHA-256-Nachweis bestehen. | `gateway/result-export-replay.js`, `gateway/result-export-replay-worker.js`, `gateway/batch-results.js`, `gateway/batch.js`, `mcp-server.js`; `test-result-export-startup-replay.js`, `test-batch-results.js`, `test-package-snapshot-async.js`, `test-mcp-protocol.js` |
| BL-010.8, BL-010.7, DS-078 | Plugin-MCP und Releaseprojektionen folgen dem offiziellen `mcpServers`-Vertrag. Der Originalweg ist auf eine lokale Cowork-Sitzung mit laufendem Plugin-MCP beziehungsweise lokales Claude Code begrenzt; Cloud-Sitzungen dürfen nur freigegebene Ergebnisse verwenden. Die Marketplace-Projektion verwendet eine offiziell unterstützte relative Quelle; private/interne Git-Veröffentlichung und Zielhost-Evidenz bleiben Freigabebedingung. | `plugins/data-secure/.mcp.json`, Build-/SBOM-/ZIP-/Marketplace-Skripte, Host- und Nutzerkanon; Manifest-, Struktur-, Runtime-, Dokumenten- und `claude plugin validate --strict`-Gates |

## E0-Expertenrunde 04.09.2026 – zweiter unabhängiger Konsolidierungsreview

| Story | Korrektur / Entscheidung | Code- und Testnachweis |
|---|---|---|
| BL-010.13/14, BL-040.5/6, DS-079/086 | Standalone leitet Abschluss-, Review-, Fehler- und Ergebniszähler aus dem aktiven oder ausdrücklich fortgesetzten eigenen Lauf ab. Verlaufsaktionen binden genau die gewählte Laufkennung, nicht den jüngsten Lauf. Ein intern abgeschlossener Teil ohne terminalen sichtbaren Gesamtexport ist `export_pending`; offene Exporte werden beim App-Start und nach Ergebnisordnerwahl nachgeholt. Zielstamm und Exportzweig werden identitätsgebunden, pro Lauf serialisiert und nur der konkret angeforderte vollständig sichtbare Lauf kann lokal geöffnet werden. | `standalone/application-service.js`, `standalone/run-history.js`, `gateway/batch-recovery.js`, `gateway/result-export.js`; `test-standalone.js`, `test-standalone-history.js`, `test-batch-recovery.js`, `test-result-folder-export.js` |
| BL-010.13/26 | Standalone trennt **Verarbeiten** und **Ergebnisse**; der exakte letzte Lauf ist lokal sichtbar. Der Sidecar löst Zielordner oder Mapping nur intern auf; der Rust-Host prüft absoluten Pfad, Existenz, Typ und Linkfreiheit und startet den nativen Dateimanager ohne versteckte Fensteroption. Der Renderer erhält nur die inhaltsfreie Übergabebestätigung. Getrennte Sidecar-Resolver- und Rust-OS-Ereignisse sowie ein separater `aria-live`-Hinweis verhindern falschen oder unsichtbaren Erfolg. | `standalone/application-service.js`, `standalone/desktop-sidecar.js`, `tauri-contract/src/main.rs`, `frontend/*`; `test-standalone.js`, `test-standalone-frontend.js`, `test-standalone-desktop-contract.js`, `test-standalone-package-smoke.mjs` |
| BL-010.13/26/31, BL-040.5, DS-083/088 | Der UI-Kontext erzwingt vor der Ergebnisanzeige die vollständige Exportprojektion. Standalone-Anonymisierung veröffentlicht nach allen Ergebnisdateien eine formelneutralisierte, laufbezogene `DataSecure-Zuordnung.csv`. Reine Konvertierung verwendet erhaltene Basisnamen, verzichtet auf die Zuordnung und sperrt die entsprechende Aktion. Legacy-v3-Records bleiben lesbar/final; Cowork erhält keine Originalnamen-Projektion. | `gateway/result-export.js`, `standalone/application-service.js`, `standalone/run-history.js`, `desktop-sidecar.js`, Tauri-Host und Frontend; `test-result-folder-export.js`, `test-standalone*.js`, `test-standalone-package-smoke.mjs` |
| BL-010.13/14, BL-041.10 | Standalone-Worker öffnen keine Cowork-Abschluss- oder Reviewdialoge. Nach Sidecar-Neustart, IPC-Fehler oder verlorener Admission verwirft die UI die veraltete Freigabe und verlangt eine neue lokale Auswahl. | `gateway/batch-executor.js`, `gateway/batch-worker.js`, `gateway/review-worker.js`, `apps/datasecure-standalone/frontend/app.js`; `test-batch-executor-startup.js`, `test-worker-terminal-presentation.js`, `test-local-review-executor.js`, `test-standalone-desktop-contract.js` |
| BL-010.35, DS-100 | Ein inaktiver Altstapel wird nach Neustart nicht mehr als aktueller Lauf, aktuelles Ergebnis oder globale Fortsetzung projiziert. Exakte historische Aktionen bleiben im Verlauf; Start-Recovery und ein lebender Worker behalten ihre Sicherheitswirkung. Die vom Intake bestätigte Laufkennung wird sofort gebunden, sodass ein schneller Abschluss nicht zwischen ACK und erstem Poll verloren geht. Office-Besitzerdateien `~$*.docx/xlsx/pptx` werden nach Dateisystemprüfung eng klassifiziert, bei Ordneraufnahme inhaltsfrei gezählt und bei direkter Auswahl fest abgewiesen. | `companion/file-picker.js`, `companion/source-folder.js`, `standalone/application-service.js`, Frontend; `test-source-folder.js`, `test-companion-ipc.js`, `test-standalone.js`, `test-standalone-history.js`, `test-standalone-frontend.js`, `test-batch-recovery.js`, `test-adversarial-golden-corpus.mjs` |
| BL-010.7, BL-051.6, DS-078 | Die aktuelle Herstellerarchitektur ersetzt die frühere Desktop-Brücken-Annahme: lokale Plugin-MCPs laufen nur in lokalen Sitzungen bestehender Desktop-Deployments. Cloud-Cowork, Web, Mobil und geplante Cloud-Sitzungen dürfen ausschließlich bereits freigegebenes Markdown verwenden. | Hostmatrix, Zielarchitektur, Produkt-/Nutzer-/Skilldokumentation; `test-host-matrix.js`, `test-cowork-documentation-contract.js`, `test:skills`, `test:docs` |
| BL-003 | Der maschinelle Kanongate verlangt jetzt auch Hostmatrix und Standalone-Sicherheitsmodell; Register, Evidence-Matrix, UML, Benchmarks und aktive Dokumentstände wurden gegen den aktuellen Code revalidiert. | `verify-canonical-docs.mjs`, `DOCUMENT_REGISTER.md`, `BACKLOG_EVIDENCE_MATRIX.md`, `UML_ARCHITECTURE.md`; `test:docs` |
| BL-002, BL-010.25 | Der Versionsschnitt aktualisiert neben Plugin/Node auch Tauri-Konfiguration, Cargo-Paket und -Lock, Zielartefaktnamen sowie aktuelle Standalone-/Evidence-Dokumente. Ein Desktop-Vertragstest stoppt jeden gemischten Versionsstand. | `scripts/set-version.mjs`, `desktop-targets.json`, `tauri.conf.json`, `Cargo.toml`, `Cargo.lock`; `test-standalone-desktop-contract.js`, Paketbuild RC99 |

## E0-Expertenrunde 04.09.2026 – wiederholter RC99-Defektcheck

| Story | Korrektur / Entscheidung | Code- und Testnachweis |
|---|---|---|
| BL-011.8, BL-040.6 | Gemeinsamer Lock-Freigabevertrag verhindert Erfolg nach `false`/`EPERM`, ohne Primärfehler zu verdecken; Export-Replay zählt alle offenen Items. | `gateway/batch-lock-release.js`, Processing/Continuation/Delivery/Discard/Review/Recovery, `result-export.js`; Lock-, Recovery-, Delivery- und Export-Negativtests |
| BL-047.1 | Der verzögerte reale Processing-Lock-Test verwendet den aktuellen Byte-Snapshot-Vertrag und stoppt bei unerreichter Publikationsbarriere hart statt ohne Testfall mit Exit 0. | `test-batch-processing-lock.js` |
| BL-047.1, BL-011.8 | Private Stamm-/Batchverzeichnisse werden nach vollständiger lokaler Sicherheitsprüfung pro Prozess und absoluter Produktkonfiguration identitätsgebunden wiederverwendet. Jeder Zugriff prüft die gespeicherten Inodes; Same-Path-Ersatz stoppt fail-closed. Ein bestätigter Purge löscht nur verwaltete Kinder und lässt die gebundenen Root-Identitäten für die weitere Nutzung intakt. Ein echter lokaler 100-Dateien-TXT/CSV/DOCX-Vorher-/Nachherlauf sank von 149,328/191,247 s auf 22,085/23,532 s (kalt/warm), ohne Fsync-Reduktion oder geänderte Freigabeentscheidung. | `gateway/common.js`, `gateway/batch-private-store.js`, `test-private-root-session.js`, `test-retention.js`, `benchmark-batch-phases.mjs` |
| BL-010.13/14 | Standalone-Fortsetzung verlangt korrekten Startmarker und Worker-ACK. UI/CLI unterscheiden `stopped`, `export_pending` und `completed_without_results`; All-stopped bietet eine neue Auswahl, aber weder Ergebnisordner noch Zuordnung. | `standalone/application-service.js`, `standalone/cli.js`, `frontend/app.js`; `test-standalone.js` |
| BL-040.5, BL-041.7 | Alle vier MCP-Prompts verpflichten bei `sync_folder_notice=true` denselben einmaligen Cloud-Sync-Hinweis wie der Hauptskill. Aktive Nutzertexte unterscheiden dedizierten lokalen Ergebnisordner, optionalen Cowork-Zugriff und außerhalb liegende Originale. | `prompt-contract.js`, synchronisiertes `manifest.json`, README, Skillbeispiele und UAT-Doku; `test-manifest.js`, Cowork-/Dokumentationsgates |
| BL-010.20/21 | Zertifikatsfreie macOS-Piloten verwenden explizite Tauri-Ad-hoc-Signatur; Developer-ID/Notarisierung bleiben optional, native Zielhostabnahme verpflichtend. | `tauri.macos.conf.json`, `desktop-targets.json`, `MACOS-START.md`; `test-standalone-desktop-contract.js` |
| BL-010.13/14, BL-043.1 | Die Standalone-Zuordnung erscheint nur für terminal sichtbare, tatsächlich vorhandene Ergebnisse. Ein vollständig gestoppter Stapel bleibt in Abschluss/Diagnose sichtbar, besitzt aber weder Ergebnisordner noch Zuordnung. Der Reviewvertrag beschreibt klare Positionen bis zum Gesamtabschluss ausschließlich als intern fertig. | `result-export.js`, `run-history.js`, `frontend/app.js`, `contracts/BATCH_REVIEW_V2.md`; Export-, History-, Standalone- und Dokumentationsgates |
| BL-040.6 | Export und Replay melden keinen Erfolg, solange ihr identitätsgebundener Claim nach begrenzten Windows-Retries nicht sicher freigegeben wurde. | `result-export.js`; persistente `EPERM`-Negativfälle in `test-result-folder-export.js` |
| BL-047.1, BL-010.13 | Ein kombinierter Standalone-Statussnapshot ermittelt Recovery-Zähler und jüngsten Produktlauf in einer Enumeration mit höchstens einem Read je Journal. | `batch-recovery.js`, `standalone/application-service.js`; 1.000-Journal-Test in `test-batch-recovery.js` |
| BL-011.8, BL-041.10 | Der reale Intake-Worker-Abschlussnachweis wartet auf Dispatcher-Ereignis und Worker-Exit innerhalb des Presenter-Budgets; Fehler räumen Testkinder geordnet auf. | `test-direct-picker-intake-worker.js`; wiederholter Intake-Stresslauf |
| BL-011.8, BL-041.10 | Ein bereits präsentierter historischer Abschlussmarker bleibt endgültig präsentiert, selbst wenn ältere Journale noch Präsentator und Reservierungs-ID enthalten; er kann nicht erneut zur aktiven Reservierung werden. | `gateway/batch.js`; Regression in `test-batch-session.js` |

## E0-Bugrunde 04.09.2026 – UML-, Architektur-, UX- und Fehlergegencheck

| Story | Korrektur / Befund | Code- und Testnachweis |
|---|---|---|
| BL-041.10, BL-040.5 | Eine erstmalige Ergebnisordnerwahl erfolgte vor Readiness- und Aktivitätsprüfung. Dadurch konnte ein nicht startfähiger Lauf unnötig einen Dialog öffnen und die globale Zielkonfiguration verändern. Die Guards laufen jetzt vor dem Setupdialog; Abbruch und Fehler benennen Ergebnis- und Quellpicker getrennt. | `mcp-server.js`, `companion/folder-picker.js`; `tests/test-native-picker-lifecycle.js` |
| BL-042.4, DS-071/074 | Die allgemeine Diagnose schrieb weiterhin per Lesen-Ändern-Ersetzen in eine gemeinsame JSONL-Datei und konnte bei parallelen Prozessen Ereignisse verlieren; niedrige Aktivität ließ alte Ereignisdateien außerdem physisch liegen. Fach-, Workflow- und Supportdiagnose nutzen jetzt dieselbe unveränderliche Einzelereignis-Komponente mit physischer Alters-/Mengengrenze, sicherer Pfadprüfung und begrenztem Windows-Retry. Historische JSONL-Dateien sind nur lesbarer Upgradebestand. | `gateway/diagnostic-event-spool.js`, `gateway/diagnostics.js`, `gateway/workflow-diagnostics.js`, `gateway/support-trace.js`; `test-diagnostics.js`, `test-workflow-diagnostics.js`, `test-support-trace.js`, `test-workflow-diagnostics-concurrency.js` |
| BL-040.5 | Zwischen Existenzprüfung und Rename konnte auf POSIX ein fremdes Ziel entstehen und überschrieben werden. Die sichtbare Projektion verwendet jetzt eine exklusive atomare Hardlink-Veröffentlichung, verifiziert Quell-/Zielidentität und entfernt erst danach die temporäre Datei. Ein konkurrierend entstandenes Ziel bleibt unverändert; der Export bleibt offen. | `gateway/batch-journal-io.js`, `gateway/result-export.js`; `tests/test-result-folder-export.js`, `tests/test-transient-rename-retry.js` |
| BL-020.3, BL-041.1 | Die zeilenbasierte stdio-Aufnahme konnte vor einem Zeilenende unbegrenzt wachsen. Sie verwirft jetzt Frames oberhalb 1 MiB begrenzt und fail-closed, hält keine übergroßen Bytes weiter im Speicher und verarbeitet nach dem nächsten Zeilenende wieder gültige JSON-RPC-Anfragen. | `mcp-server.js`, `gateway/support-trace.js`; `tests/test-mcp-protocol.js` |
| BL-020.3, DS-018 | Parser, OCR und Review laden vor privatem Produktcode den Netzwerk-Deny-Guard. Der MCP-Hauptprozess bleibt Metadaten-/Exportkoordinator und schreibt ausschließlich verifizierte anonymisierte Paketbytes; beide `.mcp.json`-Projektionen starten den geprüften kleinen Einstiegspunkt. | `contracts/NETWORK_BOUNDARY_V1.md`, `server/index.js`, `tests/test-network-boundary.js` |
| BL-011/012/040/041/043 | Die frühere UML vermischte persistierte Item-Status, abgeleitete `batch_phase` und kurzlebige Reservationen und setzte interne Paketfreigabe mit sichtbarem Export gleich. Die korrigierte Sicht trennt Zustand, Ownership, Checkpoint, Review, Mapping/Delivery, sichtbare Projektion, Host-Dateizugriff und Diagnosegrenzen. Offene UX-/Architekturentscheidungen stehen ausdrücklich im Backlog. | `docs/canonical/UML_ARCHITECTURE.md`; Kanonprüfung über `test:docs` |

## E0-Bugrunde 02.09.2026 – Gesamtgegenreview RC86

| Story | Korrektur / Befund | Code- und Testnachweis |
|---|---|---|
| BL-040.5 | Gegencheck: Der Export-Record kannte Finalität nur je Lauf. Blieb ein einzelnes Item dauerhaft fehlschlagend, war der Lauf `complete:false`, und bereits geschriebene, vom Anwender gelöschte Geschwisterdateien wurden bei jedem Replay wiederhergestellt (DS-023). Jetzt wird jedes geschriebene Item sofort als `exported` persistiert und nie erneut geprüft oder erzeugt; nur offene Items werden nachgeholt. | `gateway/result-export.js`; `tests/test-result-folder-export.js` (Teilfehlschlag: Fortschritt je Item, Nutzerlöschung bleibt bei Replay und Terminalexport bestehen, nach Reparatur wird nur das offene Item geschrieben) |
| BL-010.33, BL-044, DS-089/091 | Neue Standalone-Ordnerläufe behalten den relativen Verzeichnisbaum. Der Anwender wählt für anonymisierte Dateiblätter neutral oder quellbasiert; neutral ist Standard. Absolute Wurzelpfade bleiben privat, Diagnosen enthalten keine Namen. Cowork verwendet weiterhin neutrale flache Namen, reine Konvertate behalten den Quellbasisnamen und alte Läufe werden nicht umgeschrieben. Der letzte in derselben UI-Sitzung abgeschlossene Lauf bleibt während einer Folgeauswahl erreichbar; native Öffnungsziele lehnen unter Windows Symlinks und Reparse Points einheitlich ab. | `core/result-naming-mode.js`; `companion/source-folder.js`; `gateway/result-export.js`; Frontend/Rust/IPC/Worker; `tests/test-batch-processing-purpose.js`; `tests/test-result-folder-export.js`; `tests/test-standalone*.js` |
| BL-044.1, BL-040.5 | Das Output-als-Quelle-Gate galt nur für den Ordnerpicker und verglich Pfadstrings: der Dateipicker nahm `DataSecure-Output/Lauf-*/`-Dateien als Quelle an, ein Windows-8.3-Alias des Output-Baums passierte, und ein ersetzter Ergebnisordner (gleicher Pfad, neue Identität) schaltete den Schutz ab. Jetzt prüfen Datei- und Ordnerpicker dieselbe Realpath-/Case-gefaltete Überlappung gegen den konfigurierten und den zuletzt aufgezeichneten Ergebnisordner. | `gateway/result-folder-config.js`, `companion/file-picker.js`, `companion/source-folder.js`; `tests/test-result-folder-export.js` (Dateipicker, Case-Variante, 8.3-Alias, ersetzter Ordner, Geschwisterordner bleibt wählbar) |
| BL-010.8, BL-051.2, BL-010.7, BL-012.6 | Dokumentendrift zum Herstellerstand 02.09.2026: Marketplace galt als belegter Nutzerkanal, obwohl der Marketplace-Quellordner `command: node`, den 57-MiB-OCR-Engineering-Baum und keine Runtime enthält; Anleitungen setzten eine lokale Cowork-Sitzung stillschweigend voraus, obwohl Cowork laut Hersteller standardmäßig in der Cloud läuft und `isLocalDevMcpEnabled` lokale Plugin-MCPs sperren kann; Bedienelemente/Skillnamen und Fortsetzungsphrasen waren uneinheitlich; der Cloud-Sync-Hinweis erreichte den Anwender nicht; UAT-04 verlangte ein auf Windows nicht belastbares Kriterium. | `CURRENT_STATE.md`, `PRODUCT.md`, `BACKLOG.md`, `BACKLOG_EVIDENCE_MATRIX.md`, `README.md`, `docs/ANLEITUNG.md`, `docs/IT-BETRIEBSHANDBUCH.md`, `THIRD_PARTY_NOTICES.md`, `docs/REVIEW_CLAUDE_COWORK_2026-09-01.md`, UAT-Kit, `SKILL.md`, `companion/completion-summary.js`, `BUILD_INFO.json`; `test-current-documentation-contract.js`, `test-completion-summary.js` |
| BL-041.10, BL-012.6 | `result_folder_required` meldete „Es wurde kein Ergebnisordner gewählt“, obwohl der Anwender gewählt hatte (Ordner im privaten DataSecure-Bereich oder nicht anlegbarer `DataSecure-Output`), und der Skill kannte den Code nicht; die Sperre des Ordnerwechsels bei offenem Stapel nannte keinen Ausweg. Jetzt nennt die Antwort den pfadfreien Grund und die erneute Wahl beim nächsten Start; der Skill erklärt den Code; die Wechselsperre nennt Fortsetzen/Abschließen/Verwerfen. | `server/index.js`, `skills/gbh-datasecure-dokument-anonymisieren/SKILL.md`; `tests/test-native-picker-lifecycle.js` (Überlappung mit privatem Root, nativer Fehler ohne Pfadleck, keine Persistenz, kein Quellpicker) |
| BL-002, DS-040 | Toter Vertragstext `HOST_GATE_TEXT` („Rufe zuerst privacy_status auf“) widersprach dem Normalweg ohne Vorabwerkzeug und war exportiert, aber unbenutzt; Tests bezeichneten die 200-Zeichen-/2-KB-Grenzen als „dokumentierte Claude-Limits“, die offiziell nicht existieren. Text entfernt, Grenzen als DataSecure-Konvention beschriftet (offiziell belegt: Kürzung der Skill-Liste bei 1.536 Zeichen). | `server/prompt-contract.js`, `tests/test-manifest.js` |
| BL-002, BL-051.1 | `test:product` ließ 27 produktrelevante Stapel-/Recovery-/Review-/Export-Tests aus (nur über `pretest:fast-path` erreichbar) und fünf Produkttests hingen in keinem npm-Skript; `tests/test-architecture-contracts.js` war veraltet und schlug fehl. Jetzt laufen die DS-022/DS-069-Kerngates in `ci` und alle übrigen Batch-Gates in `full`; ein Guard verhindert verwaiste Tests, der Git-Tracking-Guard für pfadreferenzierte Testhelfer ist in den aktuellen Test übernommen, der veraltete Vertragstest liegt unter `tests/legacy`. | `tests/run-product-suite.js`, `tests/test-test-path-separation.js`, `tests/legacy/test-architecture-contracts.js` |
| BL-002, DS-098 | `test:golden` war fälschlich zugleich ein Updatebefehl und konnte eine unbeabsichtigte Erwartungsänderung vor dem Vergleich selbst bestätigen. Die Prüfung ist jetzt read-only; `update:golden` ist der ausdrückliche, diffpflichtige Pflegeweg. Der deterministische 15-DOCX-Korpus läuft zusätzlich im Produktgate über echte OOXML-Extraktion und die zweckabhängige Kopf-/Fußzeilenprojektion. | `package.json`, `tests/test-test-path-separation.js`, `tests/test-complex-docx-uat-corpus.mjs`, `docs/TESTING.md` |
| BL-040.5 | Abgeschlossene Export-Records wurden bei jedem MCP-Start und jedem Ordnerwechsel erneut ausgeführt: vom Anwender gelöschte sichtbare Ergebnisse wurden wiederhergestellt (gegen DS-023), die gesamte Historie wurde in jeden später gewählten Cowork-Ordner gespiegelt (über DS-069 hinaus, auch in Cloud-Sync-Ziele), und der Start re-hashte alle je exportierten Dateien synchron. Jetzt ist ein abgeschlossener Record endgültig; nur ein fehlgeschlagener Export wird genau einmal nachgeholt. | `gateway/result-export.js`; `tests/test-result-folder-export.js` (Nutzerlöschung bleibt bestehen, Startup-Replay überspringt abgeschlossene Records, Zielwechsel spiegelt nichts, fehlgeschlagener Export wird genau einmal nachgeholt und ist danach endgültig); `CURRENT_STATE.md`, `BACKLOG.md`, `BACKLOG_EVIDENCE_MATRIX.md` angepasst |
| BL-011, BL-011.3 | „Genau ein aktiver Stapel“ (DS-022) war nur je Journal durchgesetzt: `continue_most_recent_document_batch` prüfte weder laufende Aufnahme noch laufende Verarbeitung, und `claimLocalBatchExecutor` sah nur die eigene Lease; zwei Worker auf zwei Stapeln konnten gleichzeitig leben, bis einer am Item-Lock mit irreführender „angehalten“-Notiz scheiterte. Jetzt lehnt die Fortsetzung bei aktiver Aufnahme/Verarbeitung mit `batch_active` ab, und jeder Claim scheitert fail-closed, solange irgendein anderes Journal einen lebenden Executor hält. | `server/index.js`, `gateway/batch-executor-lease.js`, `gateway/batch.js`; `tests/test-batch-executor-lease.js` (fremder lebender Executor blockiert den Claim ohne Journalschreibzugriff, freier Fall bleibt möglich) |
| BL-022.1 | OPC-Partnamen in nicht kanonischer Groß-/Kleinschreibung (`word/Comments.xml`, `word/FOOTNOTES.xml`) passierten die Inventarprüfung per `/i`, wurden aber weder gerendert noch gemeldet – eine stille Story-Auslassung mit Grad „vollständig“; `Word/Document.xml` neben `word/document.xml` galt als zweiter unabhängiger Eintrag. Jetzt gelten nur kanonische Schreibweisen als unterstützte Parts (sonst Coverage-Warnung), und ZIP-Einträge, die sich nur in der Schreibweise unterscheiden, stoppen als mehrdeutiger Container. | `server/ooxml.js`, `server/zip-reader.js`; `tests/test-docx-structure.js` (Case-Varianten für Kommentare/Fußnoten, Case-Duplikat des Hauptteils, kanonischer Positivfall) |
| BL-021.1 | Unterredaktion: `CONTACT_URI_RE` enthielt kein `@` und keine Unicode-Zeichen; der höher priorisierte Kontakt-URI-Span endete bei `mailto:erika@…` vor dem `@`, der überlappende E-Mail-Span wurde verworfen und die persönliche Domain blieb in `general`/`contract`/`customer` im freigegebenen Markdown, ohne Residual-Befund. Jetzt deckt der URI-Span die vollständige Adresse einschließlich Unicode-Domains ab. | `privacy/base.js`; `tests/test-pii-regression.js` (Markdown-Link, Autolink, nackter `mailto:`, `?subject=`, Unicode-Domain, `sip:` über alle fünf Profile; Residual leer) |
| BL-040.5, BL-043.1 | Das „Worker-IPC-ACK“ der Startantwort war nur der `send`-Callback des Elternprozesses (Nachricht hat den Prozess verlassen), keine Bestätigung des Workers; ein vor dem Lesen sterbender oder hängender Worker lieferte trotzdem `local_intake_handoff_confirmed`. Jetzt sendet der Intake-Worker unmittelbar nach Validierung der Nachricht die inhaltsfreie Hülle `local-intake-accepted`; nur sie bestätigt den Handoff, weiterhin auf 5 s begrenzt, ein Worker-Exit vor der Bestätigung lehnt sofort ab, verspätete oder doppelte Hüllen sind inert. | `gateway/batch-worker.js`, `gateway/batch-executor.js`, `tests/lib/detached-batch-worker.js`; `tests/test-batch-executor-startup.js` (Send-Callback allein → Timeout/Stopp; Bestätigung → kein Kill, Timer inert; Exit vor Bestätigung → sofortige Ablehnung), `test-direct-picker-intake-worker.js` (realer Worker) |
| BL-040.5 | Ein beschädigter oder mit dem Journal konfligierender privater Export-Record sowie ein unterbrochener Record-Schreibvorgang (`.tmp`) ließen `exportCompletedState` werfen bzw. zählten als Replay-Fehler; der Batch-/Review-Worker hätte einen vollständig abgeschlossenen Stapel dadurch als „Lokale Verarbeitung angehalten“ präsentiert. Jetzt bleibt der sichtbare Export fail-closed `pending`/`available:false`, interne Pakete bleiben unberührt, Worker binden den Export über `terminalVisibleExport` konsistent an die terminale Zählerhülle. | `gateway/result-export.js`, `gateway/batch-worker.js`, `gateway/review-worker.js`; `tests/test-result-folder-export.js` (beschädigter Record, Record-/Journalkonflikt, liegengebliebene Temporärdatei, fremder Eintrag, inkonsistente Exporterantwort) |

## E0-Bugrunde 01.09.2026

| Story | Korrektur / Befund | Code- und Testnachweis |
|---|---|---|
| BL-022.1 | XML-Entities, Relationship-Namespaces, direkte Fremdnamespace-Texte sowie referenzierte Kopf-/Fußzeilen fail-closed bzw. kanonisch gebunden | `server/ooxml.js`, `gateway/opc-source-validator.js`; Parser-, OPC-Preflight- und DOCX-Strukturtests |
| BL-010.30, BL-022.1, DS-098 | Vollständig validierte DOCX-Kopf/-Fußzeilen werden nur im Anonymisierungszweck samt ausschließlich dort referenzierten Bildern aus der Ergebnisprojektion entfernt; reine Konvertierung erhält sie. | `server/ooxml.js`, Parser-/Conversion-Worker, `core/markdown-first-privacy.js`, `gateway/orchestrator.js`; DOCX-Struktur-, Workergrenz-, Wide-Privacy- und Real-DOCX-Tests |
| BL-024.2 | Portable-/SEA-Engineering-OCR-Bundle, geschlossene Manifest-/Inventar-/Modusgates, Leerzeichenpfade und reservierter Staging-Ausgabepfad | Portable-/SEA-Buildskripte; OCR-Adapter-, Bundle-, Assembler- und Paketverifikationstests |
| BL-042.3 | Beide zulässigen `batch_active`-Statusformen werden als bereits laufender Stapel dargestellt | Statusmodell-/UI-/Server-/Artefakttests |
| BL-042.3 | Der default-off Pilot bleibt eine unveränderliche Start-Momentaufnahme. Ein mit `playwright-core` an den installierten Edge gebundener lokaler Browserlauf prüft sieben Zustände in DE/EN, axe, ausschließlich den SDK-Handshake und 320-px-/400%-Reflow; eine fachlich falsche Abschlussprojektion wird nicht eingeführt. | `tests/test-status-app-browser.mjs`, `test:status-app` |
| BL-010.22/24 | Beide echten Produktprojektionen laufen parallel in getrennten Prozessen/Wurzeln. Fremde kopierte Journale und bidirektionale Cross-Reads stoppen vor Quellen-/Artefaktzugriff; elf native Netzwerk-/Proxy-Canaries je Produkt bleiben offline. | `tests/test-product-isolation-offline.mjs`, `tests/lib/product-isolation-worker.cjs`, `tests/lib/loopback-network-canaries.mjs` |
| BL-010.23 | TXT/Markdown/CSV/DOCX, fünf Profile, Reviewentscheidungen sowie Abbruch und Fortsetzung in frischen Produktprozessen besitzen semantisch gleiche Personen-/Unternehmensbijektion in Cowork und Standalone. | `tests/test-core-policy-binding.mjs`, `tests/lib/core-policy-product-scenarios.js` |
| BL-011.10 | Kollisionsfreie rekursive Mappinglabels sowie atomare prozessübergreifende Intake-Reservierung von Pickerstart bis dauerhaftem Worker-Checkpoint einschließlich Delegation und Recovery | `gateway/mapping.js`, `gateway/batch-intake-reservation.js`, `gateway/batch-executor.js`; Mapping-, Picker-, Startup- und echter Zwei-Prozess-Reservierungstest |
| BL-047.1 | Bounded Handoff mit asynchronem, größenbegrenztem Snapshot-Read, SHA-256 und UTF-8-Index außerhalb langer synchroner MCP-Arbeit | `gateway/local-only-handoff.js`, `gateway/package-store.js`; Handoff-/Capability- und 6-MiB-Event-Loop-Yield-Test |
| BL-040.5 | Erst nach Output-Prüfung dauerhaft gewählter dedizierter lokaler Ergebnisordner, zielidentitätsgebundener neutraler Markdown-Export, Rootwechsel-/Manipulations-Replay, Output-als-Quelle-Gate, begrenztes Worker-ACK und inhaltsfreier Abschluss mit Öffnen-Aktion | `gateway/result-folder-config.js`, `gateway/result-export.js`, `gateway/batch-executor.js`, `companion/source-folder.js`, `companion/completion-summary.js`; Ergebnisordner-, Export-, Worker-, MCP-, Source-Folder- und Picker-Lifecycle-Tests |
| BL-002, BL-040.5, DS-080 | Explizite Netzwerk-Ergebnisordner bleiben zulässig, erzeugen aber einmalig einen pfadfreien Hinweis in Cowork und Standalone. Standalone benennt zusätzlich, dass seine laufbezogene Zuordnungsdatei über das Netzlaufwerk übertragen werden kann; es entsteht keine weitere Bestätigung. | `gateway/result-folder-config.js`, `mcp-server.js`, `normal-path-response.js`, `prompt-contract.js`, `standalone/application-service.js`, `frontend/app.js`; Ergebnisordner-, Normalantwort-, Standalone-Service-, Renderer- und Manifesttests |
| BL-010.28, DS-085 | Aktuelle reine Markdown-Konvertierung exportiert ohne Zuordnung. Nur ein bereits angelegter Legacy-Exportplan `/3` beendet beim Replay die damals zugesagte `DataSecure-Zuordnung.csv`; die Ausnahme kann keine neuen Legacy-Pläne erzeugen. | `gateway/result-export.js`; `tests/test-result-folder-export.js` mit unvollständigem `/3`-Plan, vorhandener Markdown-Datei, Replay, Zuordnung und finalem Record |

## Reviewfortführung PH-20260923

| Story | Umsetzung / Vertrag | Nachweisgrenze |
|---|---|---|
| DS-110 | Prototyp v2 als verbindliche visuelle Referenz; Standalone-Katalog mit serverbesessenen IDs und Revision, integrierte aktive Prüffläche mit geschlossenem Befehlssatz. Pause, Dokumentrevisionen und ausdrücklicher KI-Export sind eigene Backend-Arbeit. | BL-010.53; `docs/frontend-migration.md`, Workspace-/Service-/Quellen-/Desktop-/Rusttests und gekennzeichnete synthetische Browserprüfung. Noch keine Aktivierung als Standardoberfläche oder native Paketabnahme. |
| DS-109 | Revalidierte Schichtentrennung ohne MVC-Neubau; Gesprächsnamen, OCR-Malreihenfolge, gestreamte Identitätsdatei, OS-Metadaten, geschlossene DTO-/Fehlerverträge, native Startdiagnose/Reaper und stabile History-Knoten. | BL-010.52; gezielte echte Publikations-/Worker-/Rust-Gegenproben; Gesamtgate-Stand in der Evidence-Matrix, neue bediente Zielhostkampagne und Qualitätsmetriken separat offen. |
| DS-108 | Mehrdimensionale Gegenbeispiele und unabhängiger Nachreview: Markerherkunft/Credentials, tatsächliches Reviewbudget, Renderer-/Fenster-/Spawnrennen, Fristen, OS-Ursachen und vollständige Paket-/Gateevidenz. Offizielle Methodenrecherche trennt adaptierte Reparaturen von späteren Erweiterungen. | BL-010.49–.51; genaue Test-/Paketbindung und Grenzen in der Evidence-Matrix; bediente neue Tauri-/Mac-Kampagne separat, keine Release- oder Signierevidenz. |
| DS-107 | Reale Desktop-IPC-Unternehmensentscheidung, lauf-/startversuchsgebundene Fehler, einheitliches Reviewbudget, Deadline-/Shutdown-Grenzen, konkrete Dateifehler und ehrliche Native-Smoke-/Skip-Evidenz. | BL-010.48; gezielte positive/negative JS-/Rust-Tests, echte Sidecar-/Reviewworker-Integration, getrennter lokaler Windows-Engineering-Bau; keine neue Mac-Bedien- oder Signierevidenz. |
| DS-106 | Standalone-Unternehmenswahl bis ORG, authentifizierte laufweite Wiederverwendung exakter vollständiger Schreibweisen, lokale konkrete Fehlerdateien und konservative Grafik-/OCR-Grenzen. | BL-010.46; gezielte positive/negative E0-Tests, reale PDF-Gegenproben und Quellschutz; Desktop-IPC-Nachbesserung unter DS-107. Kolleginnen-Komplettausfall ohne Windows-Diagnose nicht zugeordnet. |
| DS-101 | Ausdrückliche Wiederverwendung abgeschlossener Cowork-Stapel, ohne Originalzugriff oder neue Anonymisierung | BL-041.21; verpflichtende native Auswahl, erneute Generation-/Integritätsprüfung, dauerhaftes ACK unverändert; `test-local-handoff-reuse.js` |
| DS-102 | Passive Standalone-Markdown-Konvertierung darf nicht ausgeführte PDF-/PPTX-Objekte mit unvollständiger Quellabdeckung übergehen; Privacy und Cowork bleiben strikt. Intel-/ARM-DMG ergänzt ZIP ohne Gatekeeper-Zusage. | BL-010.36; isolierter Konverter, OPC-Admission, fünf reale gepackte Windows-Quellen, Windows-PKG-04/INT-13 und grüner Mac-Intel-/ARM-Lauf `36562812021` aus Commit `c0ddd11`; sichtbare UAT offen. |
| DS-103 | Präzisiert DS-102: Auch Standalone-Privacy darf passiv ausgelassene PDF-/PPTX-Objekte akzeptieren, anonymisiert aber ausschließlich den extrahierten Markdown-Text mit separater unvollständiger Quellabdeckung. Cowork und die Grenzen für unsichere Quellen bleiben unverändert. | BL-010.39; `core/markdown-first-privacy.js`, `gateway/source-format-inspector.js`, realer isolierter PDF-/PPTX-Worker, Positiv-/Negativtests und UAT S16c; noch kein gebundener Release. |
| DS-104 | Standalone-eigener integrierter Review als veröffentlichter RC157-Produktadapter; der inhaltsfreie Haupt-Renderer und Coworks eigener Review bleiben unverändert. Bewusstes Vertagen hält den exakten Lauf im Verlauf offen und nach Neustart fortsetzbar; keine Freigabe ungeprüfter Dateien. | BL-010.44; Fenster-/Broker-/IPC-Code und gezielte JS-/Rust-Tests vorhanden. RC152 zeigte einen Windows-White-Screen beim synchronen Fensterbau; ab RC153 asynchron. RC157 bestätigt nativ Review-Seitenladung plus Skriptstart auf allen vier Plattformen und die sichtbaren Windows-Anwenderläufe `ca4349c5`/`3d6b69b7`; menschliche Mac-/Linux-Spezialabnahmen bleiben getrennt. |
| DS-105 | Vertrauliche automatische Identitätszuordnung nur für Standalone; lesbare TXT in einem markierten Nicht-Upload-Unterordner je Lauf, private Einzelsnapshots im App-Datenbereich, kein App-Löschbutton oder automatisches Löschen. Nicht eindeutige Masken bleiben unverknüpft; der ganze Laufordner ist kein KI-Uploadpaket. | BL-010.45; veröffentlichter RC157-Code und gezielte JS-/Rust-Verträge. Isolierte Paket-Sidecar-Läufe und Windows-Anwenderläufe bestätigen die vertrauliche TXT. Vollständige Realformat-/Recovery-/A11y- und zusätzliche At-rest-Sicherheitsevidenz bleibt offen. |
| BL-041.19 | `gateway/root-boundary.js`, `root-reservations.js`, beide Konfigurationsadapter, verpflichtende Bootstrap-Injektion; keine private Dateianlage bei Rootkonflikt, feste Fehler auch bei I/O-/Close-Fehlern | `test-root-boundary.js`, `test-product-bootstrap.js`, `test-core-contracts.mjs`; historische Host-Freigaben alter Versionen nicht rekonstruierbar |
| BL-041.20 | `acceptance/CLAUDE_CODE_PILOT/contract.json` und Vorcheck `scripts/check-claude-code-pilot.mjs`; CLI und Desktop-Code-Reiter, ausschließlich enthaltene Abonutzung | `test-claude-code-pilot.mjs` prüft CLI-/Kostenvertrag; echte lokale CLI 2.1.280 und Strukturvorcheck PASS, CLI nicht angemeldet; Desktop-/Host-/Modellfälle NOT_RUN |
| BL-041.21 / DS-101 | `gateway/local-only-handoff.js`, `batch-results.js`, nativer Picker, MCP-Schema/Registry und Skillreferenz | `test-local-handoff-reuse.js`: reale Pakete/Journal/Verifier, kein Originalzugriff, tatsächliche Grantfrist auch bei RAM-Snapshots; menschliche Auswahl gezielt eingespeist, nicht als native Abnahme ausgewiesen |
| BL-050.4 | `tests/lib/adversarial-golden-oracle.mjs`, corpus-/batch-Goldenprüfungen; Produktionsfixes in `privacy/base.js`, `structured.js`, `engine.js`, `entities.js`, `personnel.js`; VECTRA-20260923: `tests/test-csv-source.js` | `npm run test:golden:adversarial-batch`: 16 Konvertate und 16 anonymisierte Ausgaben nach explizitem Titel-/Personenreview; echter Konverter/OCR/Verarbeitung/Export, Fach-/Identitätsanker einschließlich Titel, unabhängiger Pseudonymvergleich. CSV-JSON-Skalare über echten Parser/Privacy-Gateway, kein neuer Importer |
| BL-021.3 / DS-096 | `privacy/residual-person-review.js`, Residualscanner, Compliance/Orchestrator und beide lokale Reviewadapter; Policy-Fingerprint einschlägig | `test-residual-person-review.js` und `test-batch-review-model.js`: exakte lokale Inhalts-/Fundstellenbindung, CRLF-/gemischte Tabellenoffsets, wiederholte Fragmente; eine sichtbare Entscheidung für exakt gleiche Kandidaten desselben Typs innerhalb des aktuellen Reviews, aber keine persistente Wortfreigabe; native Bedienung und neuer Release noch offen |
| BL-010.42 | `privacy/engine.js`, `companion/text-review.js`, Standalone-Frontend und bestehender privater History-Endpunkt | RC149-UAT: 140 Markdown-Konvertate, 138 anonymisierte Ergebnisse, zwei `RESIDUAL_PII`-Stopps; synthetische Tabellen- und Presenter-Regression, `test-standalone-frontend.js` mit explizitem `batchId: null`. Erneuter paketierter 140er-Lauf und sichtbare Windows-/macOS-Abnahme offen. |
| DS-104 / BL-010.44 | Standalone-eigener Reviewadapter: App-eigenes, berechtigungsarmes Prüffenster und flüchtiger begrenzter Broker; gemeinsamer Core validiert alle Entscheidungen. „Jetzt prüfen“ öffnet die Prüfung direkt aus der aktuellen Laufkarte. Weitere nach einer Entscheidung entstehende Fundstellen sind nach Wartehinweis aus demselben offenen Fenster für exakt diesen Lauf fortsetzbar. Cowork-Adapter, MCP, Haupt-Renderer und dessen inhaltsfreie Projektion bleiben unverändert. | Gezielte JS-/IPC-/Rust-Vertragstests für laufgebundene Mehrphasen-Fortsetzung, direkte Prüfaktion und Ablehnung eines historischen Ersatzlaufs bestehen. Die Windows-Anwenderläufe RC156 `ca4349c5` und RC157 `3d6b69b7` samt Prüfung und Stapelverarbeitung sind bestanden; E0 ist erledigt. Weitere Zielhosts, vollständige Recovery-Matrix und Tastatur-/Screenreader-Abnahme bleiben gesondert offen. |
| BL-010.45 / DS-105 | Standalone-only Zuordnung erkannter eindeutig zuordenbarer Personen-, Unternehmens- und Projektpseudonyme vor Ergebnisveröffentlichung; private Snapshots plus lesbare TXT im markierten vertraulichen Lauf-Unterordner, Laufbindung, Unvollständigkeitsstatus und lokaler Öffnungsweg ohne App-Löschbutton. Keine automatische Löschung; generische Masken erhalten keine 1:1-Behauptung. | `standalone/identity-ledger.js`, `gateway/orchestrator.js`, Standalone-Batch-Adapter, History, privater IPC, Tauri und Frontend; `test-standalone-identity-ledger.js` sowie UI-/Desktop-Verträge bestanden. In RC157 veröffentlicht; Paket-Sidecar-Läufe und Windows-Echtläufe bestätigen die TXT mit 140/140 erfassten Ergebnissen. Vollständige Realformat-Evidence, Backup-/At-rest-Schutz und Wiederanlaufprüfung offen; keine KI-/Compliance-Freigabe. |
| BL-021.4 | `privacy/engine.js`, `entities.js`, `personnel.js`: kontextgebundene Titelhypothese vor Personen-/Kunden-/Projektbindung; keine Korpusausnahme | PII-/Residualreview-Regressionen und unabhängige Fachanker im Vollstapel-Golden: technische Titel bleiben nach Entscheidung erhalten, starke Personenanker und Folge-Dokumente geschützt; Beschäftigungskontext darf nicht über Absätze zum vorherigen Hinweis springen |

Die bisherigen Releasebindungen gelten nicht als Nachweis dieser neuen lokalen
Quelländerungen. Sie benötigen vor Auslieferung eigene Paket-/Hostgates.

## Bestehender E0-Abschluss BL-011.8 / BL-020.1 / BL-020.2 / BL-030.2

| Story | Code | Automatisierte Evidenz |
|---|---|---|
| BL-011.8 | `batch-journal-store.js`, `batch-intake-intent.js`, `batch-private-store.js`, `private-work-store.js`, `bound-private-file.js` | Journal-, Intake-, Recovery-, Discard-, Workcopy- und Negativtests |
| BL-020.1 | `content-graph.js` plus Parserbindung | Content-Graph-, Text-, CSV-, DOCX- und Parsertests |
| BL-020.2 | `source-format-inspector.js`, `zip-reader.js`, `ooxml.js` | Source-Preflight-, Parser- und DOCX-Strukturtests |
| BL-030.2 | `batch-pseudonym-context.js`, `batch-pseudonym-registry.js`, Batch-Orchestrator/Review/Publication; attestierter Startindex für aktuelle Journale und feste 50.000-Fenster-Grenze für nicht rekonstruierbare Präindex-Journale | Pseudonym-State-/Registry-, Journal-, Processing- und Review-Publication-Tests; nicht releasegebundene lokale F17-Beobachtung plus reproduzierbare Arbeitsbudgettests mit exakter Kurzfallauflösung, hochrepetitivem Text und begrenztem fail-closed Langfall |

## E0-Abschluss Prozessidentität, Receipt-Semantik und passive Anzeige 05.09.2026

| Story | Umsetzung | Automatisierter Nachweis / Evidencegrenze |
|---|---|---|
| BL-011.8, BL-043 | Worker-Receipt und dauerhafter erster Journalcheckpoint sind getrennte Zustände; die unmittelbare Antwort lautet `local_intake_accepted_checkpoint_pending` und behauptet noch keine laufende Verarbeitung. | `normal-path-response.js`, `prompt-contract.js`, Skillvertrag; Normal-Path-, MCP-, Status- und Picker-Lifecycle-Tests |
| BL-011.11 | Executor-Lease bindet PID plus gehashte OS-Prozessstartidentität. Nur Tod oder nachweislich andere Startidentität erlaubt Recovery; unbekannte Identität blockiert fail-closed. | `gateway/process-identity.js`, `gateway/batch-executor-lease.js`, `gateway/batch-active-lock.js`; `test-process-identity.js`, `test-batch-executor-lease.js`, Active-Lock- und 100-Dateien-Recoverytests; echte macOS-Intel-/ARM-Beobachtung bleibt E1 |
| BL-012.6, BL-042.3 | Standalone zeigt `preparing` sowie passive inhaltsfreie `completed/selected`-Zähler im bestehenden Fenster, ohne zusätzlichen Dialog oder Claude-Polling. | `standalone/application-service.js`, kombinierter öffentlicher Statussnapshot, Standalone-Frontend; Standalone- und Desktop-Vertragstests; UX/A11y bleibt E2 |
| BL-041.10, BL-012.2 | Standalone bestätigt einen terminalen Hinweis erst nach zwei Renderer-Frames und mit der exakt zugehörigen inhaltsfreien Generationsnummer; verspätete oder doppelte ACKs sind inert, ohne passendes ACK greift genau der Worker-Fallback. Windows-Cowork bindet Bestätigung an WinForms-`Shown`, macOS an AppKit-`SHOWN`, jeweils statt an den bloßen Prozessstart. | `batch-executor.js`, `standalone/application-service.js`, `desktop-sidecar.js`, `desktop-ipc.js`, Tauri-Command/Capability, `completion-summary.js`; Startup-, Worker-Presentation-, Standalone-, Desktop- und Confirmed-Presentation-Tests. Nur reale Zielhostanzeige bleibt E1/E2. |
