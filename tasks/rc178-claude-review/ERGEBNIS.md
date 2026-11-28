# RC178-Review · Ergebnis und Übergabe an Codex

Gehört zum [Arbeitsauftrag](../AUFTRAG-CLAUDE-RC178-STANDALONE-REVIEW.md).
Stand 28.11.2026, nach dreiundzwanzig Übergaben; der folgende Absatz nennt sie
der Reihe nach. Befunde
und Annahmen stehen in [BEFUNDE.md](BEFUNDE.md), das Einzelregister in
[ABDECKUNG.tsv](ABDECKUNG.tsv).

Der Bericht ist über dreiundzwanzig Übergaben gewachsen. Die erste endete mit dem Remote-Stand
`d07bfced` (geprüfter Code `e1afef0f`). Danach hat der Anwender beauftragt,
die offenen Befunde zu beheben und erneut zu prüfen. Die zweite Runde umfasst
20 Codecommits bis `a0d3e340`. Eine dritte Prüfung vor der Übergabe hat in
diesem Stand eigene Fehler gefunden; sieben weitere Commits bis `ffab4fa7`
beheben sie. Dieser Stand wurde als `3908a921` übergeben. Danach hat der
Anwender beauftragt, den dabei offen gebliebenen Befund R-027 zu beheben; das
ist der Codecommit `283e6ed9`; `ebe526ec` ergänzt danach die Beschreibung im
Sicherheitsmodell. Dieser Stand wurde als `e92d5b12` übergeben. Am 24.11.
hat der Anwender beauftragt, die beiden dabei gemeldeten Beobachtungen R-028
und R-029 zu beheben und erneut zu prüfen; das sind die vier Commits
`dbf98cbf` bis `0b99529c`. Eine anschließende Messung hat gezeigt, dass die
eingebettete WebView2-Komponente regelmäßig Verbindungen zu Microsoft
aufbaut (R-031); dieser Stand wurde als `af0a1d52` übergeben. Auf Auftrag
behoben in `1c3f36af` und `56d7c744`. Zwei
weitere Commits tragen die neue Prüfung in den Release-Workflow ein
(`e881cc9c`, `0f35696e`). Dieser Stand wurde als `a1e4bc9b` übergeben. Danach
hat der Anwender beauftragt, mit den offenen Punkten weiterzumachen, die sich
hier erledigen lassen: zehn Commits von `cebc39a0` bis `e66bab8f` (Zähltexte
der Oberfläche, Härtung der Startprobe, Testbindungen, zwei Sätze im
Sicherheitsmodell). Drei Gegenprüfungen liefen dazwischen; die zweite und
die dritte haben in meiner eigenen Korrektur der Zähltexte einen Fehler
und übersehene Stellen gefunden. Ein nativer Lauf hat einen neuen Befund
ergeben (R-032): Schließen des Fensters beendete einen laufenden Stapel
nicht. Dieser Stand wurde als `aa102cb5` übergeben. Am 25.11. hat der
Anwender dazu drei Fachsichten einholen lassen und danach entschieden:
Schließen pausiert den Lauf, mit Rückfrage. Das sind die Commits `5f670a20`
und `2ce74b9f`. Dieser Stand wurde als `7de6aba6` übergeben. Danach hat der
Anwender beauftragt, alles zu erledigen, was sich hier erledigen lässt: dreizehn
Commits von `d41a042b` bis `33595449`. Fünf Gegenprüfungen liefen dabei; zwei
meiner Änderungen haben sie nicht bestanden (eine zurückgenommen, eine
nachgebessert). Ein nativer Lauf hat einen neuen, schon in RC178 vorhandenen
Befund ergeben (R-033): Aus Word-Dokumenten blieben Telefonnummern, Namen
hinter Titeln und weitere Angaben im freigegebenen Markdown stehen. Dieser
Stand wurde als `eccf9ad3` übergeben. Am Abend hat der Anwender beauftragt, die
offenen Erkennungslücken aus R-033 anzugehen: der Commit `1c8e971c`.
Drei Gegenprüfungen liefen dabei; zwei Fassungen haben sie nicht bestanden und
sind vor dem Commit umgebaut worden, die dritte hat acht weitere Punkte
ergeben (drei behoben, drei zum Teil, zwei bleiben). Dieser Stand wurde als
`ec0867a9` übergeben. Danach hat der Anwender beauftragt, den dabei häufiger
erreichten Stopp bei einem Namen zwischen Label und Nummer zu beheben: der
Commit `0bd5e26f`. Eine Gegenprüfung konnte ihn nicht widerlegen. Dieser
Stand wurde als `c612b647` übergeben. Danach hat der Anwender entschieden,
die frühere Oberfläche zu entfernen, die das Fenster nicht mehr lud: die
Commits `8cf5dd93` und `1d908311`. Dieser Stand wurde als `80d4823e`
übergeben. Danach hat der Anwender beauftragt, die 52 entfallenen Tests
einzeln abzugleichen; das Ergebnis sind zwei neue Befunde (R-035, R-036) und
die Tabelle in [ABGLEICH-ALTE-OBERFLAECHE.md](ABGLEICH-ALTE-OBERFLAECHE.md).
Dieser Stand wurde als `54c1f176` übergeben. Danach hat der Anwender
beauftragt, beide Befunde zu beheben: der Commit `d474a579`. Dieser Stand
wurde als `a3fae5b3` übergeben. Am 27.11. hat der Anwender beauftragt, die
geführte Prüfung mit den neuen Personenhinweisen anzusehen, fehlende Tests
nachzuziehen, drei nicht belegte Punkte zu klären, R-036 nativ zu beobachten
und diesen Bericht gegenzulesen: die Commits `6e10ac80` und `3b85e395` und die
Berichtigungen dieses Dokuments (`84474ffe`). Dieser Stand wurde als
`b262e8fe` übergeben. Ein Nachtrag vom selben Tag hält native Beobachtungen
zum Netzlaufwerk fest (neuer Befund R-038, übergeben als `2e8f3ad2`). Danach
hat der Anwender entschieden, die Ablehnung eines Netzordners zu belassen und
verständlich zu erklären: der Commit `8a167b09`. Dieser Stand wurde als
`144f35f9` übergeben. Am Abend hat der Anwender beauftragt, R-037 zu klären.
Der Abbruch der Suite ist ein Fehler des Tests. Die Untersuchung hat einen
neuen Befund ergeben (R-039): In der echten App kann die Sperre der
Dokumentkontrolle hängen bleiben und einen laufenden Stapel anhalten. Am
Produkt war dabei nichts geändert; dieser Stand wurde als `af550b31`
übergeben. Danach hat der Anwender beauftragt, R-039 im Core zu beheben und
die drei Testhelfer aus R-037 zu korrigieren: die Commits `8ff4979a` und
`e89069eb`; dieser Stand wurde als `4596b1f4` übergeben. Zuletzt hat der
Anwender beauftragt, zwei offene Beobachtungen zu prüfen: das Verhalten
kurz nach dem Laufende und die Stapelsperre gleicher Bauart. Daraus sind
die Befunde R-040, R-041 und R-042 entstanden; am Produkt ist dabei
nichts geändert; dieser Stand wurde als `3137077f` übergeben. Danach hat der
Anwender beauftragt, R-040 und R-041 zu beheben und die Ursache von R-042
einzugrenzen: die Commits `2795fa32`, `8399045b` und `8369f727`; dieser
Stand wurde als `885a9010` übergeben. Zuletzt hat der Anwender einen
Vorschlag zur Behebung von R-042 beauftragt. Dafür ist die Ursache in der
echten App gemessen worden; am Produkt ist dabei nichts geändert; dieser
Stand wurde als `d74f19f7` übergeben. Danach hat der Anwender Schritt 1
des Vorschlags beauftragt: die Commits `ad621ae6` und `1b4382c7`, dazu
`32536bd2` (Tests) und `d6d24ce4` (Dokument); dieser Stand wurde als
`ea7711ee` übergeben. Danach hat der Anwender gefragt, ob ein größerer Umbau
des Laufendes sinnvoll ist; dazu gibt es eine Entscheidungsvorlage mit
Messung bei 200 Dateien, am Produkt wurde dabei nichts geändert; dieser
Stand wurde als `442daf79` übergeben. Zuletzt hat der Anwender Stufe 1 der
Vorlage beauftragt: die Commits `7022bede` (Produktcode), `df160cf3` (Test)
und `c8d51618` (Dokument). Dabei kam der neue Befund R-043 hinzu. Am Abend
hat der Anwender das Testen beendet und die Übergabe an Codex verlangt; der
Abschnitt „Auftrag und tatsächlicher Umfang“ fasst dafür den ganzen Review
zusammen. Dieser Bericht beschreibt den Endstand `c8d51618`.

## Identität und Umfang

| Gegenstand | Eintrag |
| --- | --- |
| Repository | `renepuhlmannarbeit/msg_gbh_DataSecure` |
| GitHub-Arbeitsbranch | [`claude/rc178-standalone-review`](https://github.com/renepuhlmannarbeit/msg_gbh_DataSecure/tree/claude/rc178-standalone-review) |
| Eingefrorener Einstieg | `e88f1b8d100421017fb3909d77e338fd25c1b421` (`origin/codex/rc178-claude-review-handoff`) |
| RC178-Produktbaseline | `v3.2.0-rc178` → `13ed39ff979a5f5d9bb076d35021164de380b9dd`, Fingerprint `b18ce3565265ad0a7d5fff7cb6112ea050cb853c3c62f5a9b6512ca01c824655` (nachgerechnet, 400 Quellinputs) |
| Geprüfter Produktstand | `c8d516183f9aaaad5d8d0ee16ca761c4239ba0e7` (seit der zweiundzwanzigsten Übergabe drei Dateien des Core zum Laufende, vier Testdateien und ein Dokument; kein Rust-Code). Fingerprint `53e79e2ad7deab3d1d559ace49a071b9007275de1dc3b46984845ff50b9d8d2d`. Alle späteren Commits ändern nur `tasks/rc178-claude-review/`. Stand der einundzwanzigsten und zweiundzwanzigsten Übergabe: `d6d24ce4`, Fingerprint `2b410083…`; der neunzehnten und zwanzigsten: `8369f727`, Fingerprint `d5e7df68…`; der siebzehnten und achtzehnten: `e89069eb`, Fingerprint `c92aba02…`; der fünfzehnten und sechzehnten: `8a167b09`, Fingerprint `d9999cb0…`; der vierzehnten: `3b85e395`, Fingerprint `4b88b0db…`; der dreizehnten: `d474a579`, Fingerprint `6ba59a6f…`; der elften und zwölften: `1d908311`, Fingerprint `383aa344…`; der zehnten: `0bd5e26f`, Fingerprint `5c873336…`; der neunten: `1c8e971c`, Fingerprint `b8ea7acd…`; der achten: `33595449`, Fingerprint `46dd498f…`; der siebten: `2ce74b9f`, Fingerprint `ebc54e3c…`; der sechsten: `e66bab8f`, Fingerprint `bac4432a…`; der fünften: `0f35696e`, Fingerprint `9fe7076e…`; der vierten: `0b99529c`, Fingerprint `b4466f2a…`; der dritten: `ebe526ec`, Fingerprint `043e3b81…`; der zweiten: `ffab4fa7`, Fingerprint `1803bce7…`; der ersten: `e1afef0f`, Fingerprint `5496fabe…`. |
| Prüfumgebung | Claude Fable 5.2 (`claude-fable-5-2`) in Claude Code; Windows 11 Pro 10.0.26300 x64; Node 22.23.2 für alle Tests (Host-Node 24.18.0), npm 11.16.0, cargo/rustc 1.98.1, MSVC mit SDK 10.0.26100.0, WebView2 158.0.4370.45 (bis zur dreizehnten Übergabe 158.0.4370.33), Claude CLI 2.1.280 |
| Verfügbare Zielplattformen | Nur Windows x64. Kein Mac, kein Xcode, kein iOS-Simulator. |
| Abdeckung | 5 141 erfasste Einheiten in 346 Dateien: 63 `GEPRÜFT`, 2 132 `TEILGEPRÜFT`, 2 946 `OFFEN`; dazu 14 Dateigruppen (6 `TEILGEPRÜFT`, 2 `OFFEN`, 6 `AUSGENOMMEN`). Zahlen je Prüfdimension unten. |

Die Versionskennung `3.2.0-rc178` wurde nicht geändert. Der Stand ist kein
Release; ein daraus gebautes Paket trägt dieselbe Versionsnummer wie RC178,
aber den Build-Fingerprint `53e79e2a…`.

## Auftrag und tatsächlicher Umfang · Übersicht für Codex

Der [Arbeitsauftrag](../AUFTRAG-CLAUDE-RC178-STANDALONE-REVIEW.md) von Codex
war mit der ersten Übergabe erfüllt, soweit die Umgebung reichte. Alles
danach hat der Anwender im Gespräch einzeln beauftragt oder entschieden.
Dieser Abschnitt trennt beides, damit das Review nicht den ganzen Bericht
lesen muss, um den Umfang zu kennen.

### Umfang in Zahlen

- **Commits:** 137 vom Einstieg `e88f1b8d` bis zum Produktstand `c8d51618`,
  davon 46 nur am Bericht unter `tasks/rc178-claude-review/`. Vom 23. bis
  28.11.2026.
- **Geänderter Produktcode gegenüber dem Einstieg:** 20 Dateien im Core
  (`plugins/data-secure/server`, +916/−98 Zeilen), 12 der Oberfläche
  (+438/−1 682, davon 1 558 Zeilen entfernte frühere Oberfläche), 16 der
  Rust-Hülle samt erzeugter Schemas (+960/−25), 3 Skripte, 1 Workflow,
  dazu `CLAUDE.md`, `package.json` und zwei Begleitdokumente der App.
- **Tests und Dokumente:** 42 Testdateien (+3 613/−2 031), 13 Dokumente
  (+661/−15).
- **Befunde:** 43 (R-001 bis R-043): 28 behoben, 9 teilweise behoben, 1
  gelindert (R-042), 1 nach Entscheidung belassen (R-038), 1 Hypothese
  (R-022), 3 offen (R-006, R-015, R-043). 81 festgehaltene Annahmen, davon
  die widerlegten jeweils benannt.
- **Versionskennung:** unverändert `3.2.0-rc178`. Kein Release, kein Merge
  nach `main`, kein Eingriff am Tag, keine GitHub Actions gestartet.

### Der ursprüngliche Auftrag und wo er im Bericht steht

| Phase des Auftrags | Geliefert | Grenze |
| --- | --- | --- |
| A · Analyse vor Produktänderungen | Nutzerablauf, Inventar und Einzelregister ([ABDECKUNG.tsv](ABDECKUNG.tsv)), Baseline-Tests, Befundliste R-001 bis R-025 und Plan vor der ersten Änderung ([BEFUNDE.md](BEFUNDE.md), „Plan vor der Umsetzung“) | Rund 57 % der Einheiten im Register sind `OFFEN`, 41 % `TEILGEPRÜFT`; ein Einzelurteil haben nur die als `GEPRÜFT` geführten. Der Auftrag verlangte jede Einheit; das ist nicht erreicht. |
| A · iOS-Entscheidungsnachweis | Abschnitt „Entscheidung zu iOS“ | Nur aus Quelltext und Plattformdokumentation; kein Simulator, kein Gerät. |
| B · Gegenprüfung | Unabhängige Read-only-Prüfungen zu den substanziellen Änderungen; ihre Urteile und die nicht bestandenen Fassungen stehen je Runde in BEFUNDE.md | Die Prüfer haben gelesen, nicht ausgeführt. |
| C · Umsetzung | Erste Runde: Abschnitt „Ergebnis auf einen Blick“, Punkt 1; Tabelle „Änderungen je Thema“ | — |
| D · Verifikation | Tabelle „Tests und Nachweise“, je Stand mit Befehl und Ergebnis | Nur Windows x64. |
| E · Push und Übergabe | dieser Bericht, Übergabenachricht am Ende | — |
| Priorität Mac und iOS | Abschnitte „Mac-Status“ und „Entscheidung zu iOS“ | **Kein Mac, kein Xcode, kein iOS-Simulator verfügbar.** Der Auftrag nannte den Mac-Client als Priorität; geprüft ist er nur am Quelltext. Der geänderte Stand ist für macOS weder übersetzt noch auf einem Runner gelaufen (keine Actions gestartet). Alle nativen Beobachtungen stammen von Windows. |

### Über den Auftrag hinaus, jeweils auf Anweisung oder Entscheidung des Anwenders

| Übergabe | Anlass | Was dazukam | Produktcommits |
| --- | --- | --- | --- |
| 2 | Offene Befunde beheben und erneut prüfen | Zweite Runde und dritte Prüfung; dabei R-026 und R-027 gefunden | 27 Commits bis `ffab4fa7` |
| 3 | R-027 beheben | Zugangsdaten hinter einem Label mitten in der Zeile | `283e6ed9`, `ebe526ec` |
| 4, 5 | App bauen, starten, bedienen; Beobachtungen beheben | Erste Läufe in der echten Windows-App. R-028 bis R-030 (Startprobe, belegter Datenordner). R-031: WebView2 baute Verbindungen zu Microsoft auf; abgestellt und als Prüfung in den Release-Workflow eingetragen | `dbf98cbf` bis `0b99529c`, `1c3f36af`, `56d7c744`, `e881cc9c`, `0f35696e` |
| 6 | Offene Punkte erledigen | Zähltexte, Härtung der Startprobe, Testbindungen. R-032 gefunden: Schließen beendete einen laufenden Stapel nicht | `cebc39a0` bis `e66bab8f` |
| 7 | **Entscheidung:** Schließen pausiert mit Rückfrage (DS-110, Präzisierung 25.11.) | Rückfrage beim Schließen in Hülle und Oberfläche | `5f670a20`, `2ce74b9f` |
| 8 bis 10 | Alles Erledigbare; Erkennungslücken | R-033: Aus Word blieben Telefonnummern und Namen im freigegebenen Markdown. Drei Erweiterungen des Datenschutzkerns, jede mit Vergleichslauf alt gegen neu | `d41a042b` bis `33595449`, `1c8e971c`, `0bd5e26f` |
| 11 bis 13 | **Entscheidung:** frühere Oberfläche entfernen; 52 entfallene Tests einzeln abgleichen | `app.js`, `index.html`, `styles.css` entfernt; [ABGLEICH-ALTE-OBERFLAECHE.md](ABGLEICH-ALTE-OBERFLAECHE.md); R-035, R-036 gefunden und behoben | `8cf5dd93`, `1d908311`, `d474a579` |
| 14, 15 | Nachprüfung; **Entscheidung:** Netzordner bleibt abgelehnt, wird erklärt (R-038) | Geführte Prüfung nativ bedient, Tests nachgezogen, Meldung zum Netzlaufwerk | `6e10ac80`, `3b85e395`, `8a167b09` |
| 16, 17 | R-037 klären | R-039 gefunden und behoben: Die Sperre der Dokumentkontrolle konnte hängen bleiben und einen Stapel anhalten | `8ff4979a`, `e89069eb` |
| 18, 19 | Laufende und Stapelsperre prüfen | R-040 (Anzeige der Bereitstellung), R-041 (Stapelsperre gab nach 185 ms auf), beide behoben; R-042 gefunden | `2795fa32`, `8399045b`, `8369f727` |
| 20 bis 22 | Vorschlag, Schritt 1, Entscheidungsvorlage zu R-042 | Ursache gemessen; Statusabfrage von der Sperre gelöst; Vorlage mit Messung an der Produktgrenze (200 Dateien) und zwei Fachprüfern | `ad621ae6`, `1b4382c7`, `32536bd2`, `d6d24ce4` |
| 23 | „Ja, Stufe 1“ | Laufende liest jedes Ergebnis dreimal statt siebenmal; R-043 gefunden, offen | `7022bede`, `df160cf3`, `c8d51618` |

### Entscheidungen des Anwenders, die das Produkt geändert haben

- **Schließen bei laufendem Stapel** pausiert an der Dateigrenze, mit
  Rückfrage (`docs/canonical/DECISIONS.md`, Präzisierung DS-110 vom
  25.11.2026; R-032).
- **Die frühere Oberfläche ist entfernt** (R-019, R-034); 52 Tests entfielen
  mit ihr, 29 ihrer Verhalten sind an der geladenen Oberfläche nur zum Teil
  neu geprüft.
- **Ein Ergebnisordner im Netzwerk bleibt abgelehnt** und wird verständlich
  erklärt (R-038).
- **Die Statusabfrage braucht die Betriebssystemsperre nicht mehr** für
  einen entschiedenen Lauf und während einer Verarbeitung (R-042, Schritt 1).
- **Das Laufende prüft jedes Ergebnis seltener** (R-042, Stufe 1). Die
  Änderung nimmt Wiederholungen einer Schutzprüfung zurück, nicht die
  Prüfung selbst. Bitte zuerst ansehen.

### Was das Review von Codex zuerst wissen sollte

1. **Reihenfolge:** Die Übergabenachricht am Ende zählt alle Änderungen auf,
   die jüngste zuerst, jeweils mit Datei, Funktion, Test und offenen Fragen.
2. **Größtes Risiko im Diff:** der Datenschutzkern (`privacy/engine.js`,
   `privacy/structured.js`, `privacy/person-ambiguities.js`; R-001, R-002,
   R-017, R-026, R-027, R-033). Mehrere meiner Fassungen haben die
   Gegenprüfung erst im zweiten oder dritten Anlauf bestanden; Tests und
   Suite haben zwei echte Lecks nicht gezeigt, ein Vergleichslauf alt gegen
   neu schon. Bitte mit eigenem Korpus gegenprüfen.
3. **Nur unter Windows ausgeführt:** die Rust-Hülle (Rückfrage beim
   Schließen, belegter Datenordner, WebView2-Schalter) und alle
   Sperrpfade. Die macOS-Zweige sind nicht übersetzt.
4. **Vier Commit-Nachrichten nennen einen falschen Backlogposten, zwei sind
   ungenau** (`ad621ae6`: „still refuses every mutation“; `7022bede`:
   „twice instead of seven times“, richtig dreimal). Die Historie ist nicht
   umgeschrieben; maßgeblich sind dieser Bericht und
   `docs/canonical/TRACEABILITY.md`.
5. **Offen und nicht angefasst:** R-043 (neu), R-006, R-015, Stufe 2 zu
   R-042, die Reste von R-039 bis R-041, macOS und iOS.
6. **Keine menschliche Abnahme:** Alle Läufe in der echten App sind eigene
   Beobachtungen über die Automationsschnittstelle, auf einem Rechner, den
   der Anwender nebenher benutzt hat. E1 bis E3 bleiben offen.
7. **Nachprüfen ohne diese Sitzung:** Befehle je Stand in „Tests und
   Nachweise“. Ein frischer Checkout bringt die Voraussetzungen der Suite
   nicht mit; sie stehen seit diesem Review in `docs/TESTING.md`
   (Abhängigkeiten der vier Pilotordner unter `native/`, Node 22.23.2 vorn
   im Pfad, OCR-Modelle, lokal gebaute Sperre, Laufzeitziel, vorbereitete
   Standalone-Laufzeit). Danach `npm run test:product:headless` (rund 50
   Minuten), `npm run test:docs` und `git diff --check e88f1b8d HEAD`; für
   das Paket die fünf Befehle der Zeile „Windows x64 Paket, Endstand“.

## Ergebnis auf einen Blick

1. **Belegt und behoben in der ersten Runde**
   - Genitivformen bekannter Personen („Hans Müllers Auto“) blieben im
     freigegebenen Markdown; Redaktion und Restprüfung hatten dieselbe Lücke
     (R-001).
   - Eine im Dokument erkannte Telefonnummer blieb an weiteren Stellen ohne
     Label stehen (R-002).
   - Word verlor geschützte Bindestriche und positionierte Tabulatoren:
     „Müller‑Schmidt“ → „MüllerSchmidt“, „2019‑2024“ → „20192024“ (R-003).
   - Überschriften aus lokalisierten Word-Vorlagen wurden nicht erkannt
     (R-005).
   - Das Excel-Standarddatum erschien in US-Schreibweise (R-004, Teil).
   - Der Hinweis „Entscheidung nicht bestätigt“ war in der eingebetteten
     Prüfung unsichtbar; fünf Meldungen nannten nicht vorhandene
     Bedienelemente (R-008, R-009).
   - CLAUDE.md, Vertrag und Backlog beschrieben den Batchrunner als seriell
     (R-007); die paketierten Drittanbieterhinweise waren unvollständig
     (R-016).
2. **Behoben in der zweiten Runde und der dritten Prüfung**
   - Weitere Schreibweisen einer schon bekannten Person blieben stehen:
     „Hr. Müller“, „Müller, Hans“, der Name als Kennung („Hans_Müller“,
     „hans_mueller“), ohne Umlaute („Hans Mueller“) und im Ziel eines Links
     (R-017, Teil).
   - Ein Lebenslauf mit einem Link, der den Namen enthält, stoppte in den
     Profilen Personalprofil, Bewerbung und Kunde mit `RESIDUAL_PII` (R-026,
     im Differenzlauf gefunden).
   - „im Zeitraum 2019‑2024“ wurde als Straßenadresse maskiert (R-024).
   - Verwaiste Vorbereitungsordner einer abgebrochenen Veröffentlichung
     blieben dauerhaft im privaten Bereich (R-010).
   - Nach rund 512 Exporten in denselben Zielordner scheiterte jeder weitere;
     die Grenze liegt jetzt bei rund 16 000 (R-011, Teil).
   - Ein fehlgeschlagener Export meldete „Konflikt“ ohne erkennbare Ursache
     (R-012, Teil); erfolgreiche Anzeigeabfragen füllten das
     Sitzungsprotokoll (R-013, Teil).
   - Argumente der Nachbearbeitung wurden nativ nicht geprüft (R-014).
   - Eine CSV mit abweichendem Vorspann fiel ohne Hinweis in eine Spalte,
     mit Abdeckung „vollständig“ (R-018).
   - Eingefügte Word-Symbole verschwanden ohne Hinweis (R-003; der Zustand
     alter Formular-Kontrollkästchen bleibt offen).
   - Zähltexte ohne Einzahl, fehlende Handlungshinweise bei Stoppgründen,
     schwache Feldränder und Rollen in der Oberfläche (R-020 Teil, R-025).
   - Der Quelltextvertrag der Oberfläche prüfte die nicht geladene alte
     Oberfläche (R-019; die alte Oberfläche selbst ist seit `1d908311`
     entfernt, siehe Punkt 9).
   - Nach der Übergabe, auf Auftrag: Ein Passwort im Dokument blieb stehen,
     sobald sein Label nicht das erste Wort der Zeile war („WLAN-Passwort:
     …“, „Admin PIN: …“, „…, Passwort: …“). Jetzt wird das Wort hinter dem
     Label ersetzt (R-027, Teil). Die App selbst verlangt weiterhin keine
     Zugangsdaten; es geht um Inhalte der verarbeiteten Dokumente.
   - Am 24.11., auf Auftrag: Hält ein anderes Programm einen Ordner über
     dem Datenordner offen, nennt die App jetzt diese Ursache und den Weg
     zurück („kurz warten, dann Verbindung und Laufstatus prüfen“) statt
     „nicht sicher, Installation mit der IT prüfen“. Eine Belegung bis rund
     zwei Sekunden wartet sie ab. Die Schutzgrenze ist unverändert: Ohne
     gehaltene Ordnerkette startet weiterhin kein Core (R-028).
   - Die Windows-Startprobe scheiterte nicht zufällig, sondern immer dann,
     wenn sie einen UDP-Endpunkt des WebView2-Netzwerkdienstes sah: Sie
     verglich dessen Profilordner ohne den Unterordner `EBWebView`. Aus
     demselben Grund hat ihr Abbau nie auf WebView2 gewartet. Beides ist
     korrigiert; die Ursache eines Abbruchs geht nicht mehr verloren
     (R-029).
   - Das Messskript für Startzeit und Netzwerkbeobachtung brach in der
     ersten Wiederholung ab; in der Gegenprüfung gefunden und behoben
     (R-030).
   - Die eingebettete WebView2-Komponente baute regelmäßig Verbindungen zu
     Microsoft auf, entgegen der Beschreibung „kein Internet, kein
     Auto-Updater“. Gemessen, dann auf Auftrag abgestellt: Die App startet
     WebView2 jetzt ohne Hintergrundverkehr, und die Startprobe prüft auf
     ausgehende Verbindungen (R-031).
   - Nacharbeit am 24.11.: Die Oberfläche schrieb an vielen Stellen „1
     Dateien“, „1 Ergebnisse“, „1 Werte“. Jeder Zähltext der geladenen
     Oberfläche, den drei Gegenprüfungen und ein Wächtertest gefunden
     haben, hat jetzt seine Einzahl (R-025).
   - Die Kontrolle der Außenverbindungsprüfung hat den Weg nicht geprüft,
     über den die Beobachtung läuft. In der Gegenprüfung gefunden und
     behoben; sieben von neun gezielten Verfälschungen werden abgelehnt,
     die beiden übrigen ändern kein Prüfergebnis.
   - Am 25.11., auf Entscheidung des Anwenders: Wer das Fenster schließt,
     während ein Lauf arbeitet, wird gefragt. **Pausieren und schließen**
     stellt die laufende Datei fertig, pausiert den Lauf und schließt dann
     die App; der Lauf steht im Verlauf zum Fortsetzen bereit. Vorher lief
     die Verarbeitung nach dem Schließen ohne Fenster weiter (R-032).
3. **Eigene Fehler, gefunden und behoben vor der Übergabe**
   - Der vorgesehene Endstand der zweiten Runde (`a0d3e340`, nie gepusht)
     enthielt zwei Lecks aus meinen eigenen Änderungen: In „Anna Müller,
     Hans Müller“ blieb „Anna“ stehen, und bei „l.meier@laura-stein.de“ der
     Teil vor dem @. Dazu kamen neue Stopps und ein fehlschlagender Fall der
     festen Regressionssammlung (`tests/test-pii-regression.js`).
   - Gefunden haben das eine eigene Probe, ein unabhängiger Faktencheck
     dieses Berichts, ein Differenzlauf des RC178-Kerns gegen den geänderten
     Kern und zwei weitere Gegenprüfungen. Keiner meiner Tests und nicht die
     erste Gegenprüfung hatten es gezeigt.
   - Der native Lauf hat danach noch einen Fehler gezeigt, den auch diese
     Prüfungen nicht gemeldet hatten: In der vertraulichen Zuordnung fehlte
     die Person, sobald eine der neuen Schreibweisen im Dokument stand.
   - Die Korrektur ist ein Umbau, kein Flicken: Ein Link wird in den
     Profilen, die Links behalten, nicht mehr als Ganzes ersetzt, sondern nur
     der Namensteil darin. Einzelheiten in BEFUNDE.md, „Dritte Prüfung“.
   - Bei R-027 haben vier unabhängige Gegenprüfungen nacheinander vier
     Fassungen der Regel widerlegt, bevor etwas committet wurde: zwei hätten
     Namen freigegeben, zwei hätten Dokumente gestoppt, die RC178 verarbeitet
     (BEFUNDE.md, „R-027 · Umsetzung und Gegenprüfungen“). Eine fünfte
     Gegenprüfung nach dem Commit hat die umgesetzte Fassung in rund 71 000
     Fällen nicht widerlegt.
   - In der ersten Gegenprüfung der zweiten Runde hatten sechs weitere
     Änderungen nicht standgehalten (BEFUNDE.md, „Einwände der
     Gegenprüfung“). Eine davon betraf schon den Stand der ersten Übergabe:
     ein geschützter Bindestrich oder Tabulator außerhalb eines Absatzes
     stoppte ein vorher konvertierbares, ungültig aufgebautes Dokument.
   - In der Nacharbeit hat meine Korrektur der Zähltexte (`8c452ac4`)
     selbst einen Fehler erzeugt („0 von 1 Datei sind …“) und rund fünfzehn
     Texte übersehen, obwohl ihre Nachricht „jeden Zähltext“ nennt. Mein
     Wächtertest hat beides nicht gezeigt; gefunden hat es die zweite
     Gegenprüfung. Nach der Korrektur (`1126dc36`) fand die dritte noch
     zwei Stellen, eine davon bei jedem Lauf mit einer Datei sichtbar
     (`e66bab8f`). Alles vor dem Push.
4. **Widerlegte oder eingegrenzte Annahmen**
   - „Die Restprüfung fängt Unterredaktion ab“ gilt nicht, wenn sie dieselbe
     Wortgrenze nutzt wie die Redaktion (A-001).
   - „Der Batchrunner ist seriell“ gilt nur für Entscheidung, Prüfung,
     Veröffentlichung und Ausgabe; die Konvertervorbereitung ist zweispurig
     (A-004).
   - Der Checkout bringt die Voraussetzungen von
     `npm run test:product:headless` nicht mit (jetzt in `docs/TESTING.md`).
   - „Ein neuer Test je Änderung reicht als Nachweis“ gilt für den
     Datenschutzkern nicht: Die Regeln überlagern sich, und erst der
     Vergleich mit dem alten Kern über viele Satzformen hat die Fehler
     gezeigt (A-015 bis A-017).
5. **Verbleibende Grenzen**
   - Offen bleiben R-006 (Listen), R-015 (Release-Nachweis für Windows,
     Schutz von Tag und Release) und R-022 (Hypothesen für macOS), dazu die
     Reste von R-003 (Formular-Kontrollkästchen) und R-033 (Punkt 7).
   - **R-032, behoben mit Grenzen:** Die Rückfrage gilt für das Schließen
     des Fensters. Ohne Rückfrage bleibt es beim Beenden durch das
     Betriebssystem (Abmelden, Herunterfahren, **Beenden** im App-Menü
     unter macOS), bei einem Absturz, wenn die Oberfläche binnen zwei
     Sekunden nicht antwortet, und bei Arbeit, die die Oberfläche nicht
     als arbeitenden Lauf kennt. Die Pause wirkt an der Dateigrenze; bei
     einer großen Datei mit OCR kann das Fenster Minuten offen bleiben,
     der Ausweg ist eine zweite Schließanfrage mit **Jetzt schließen**.
     Nach dem Pausieren bleiben die Arbeitskopien der offenen Dateien bis
     zum Fortsetzen oder zum Ende der Aufbewahrung liegen. Nur unter
     Windows nativ bedient; die Rückfragen „nicht pausierbar“ und „Stand
     nicht bekannt“ sind nur im Test ausgelöst.
   - Die erste Fassung der Rückfrage hatte Fehler, die erst zwei
     Gegenprüfungen gezeigt haben, darunter gesperrte Antwortknöpfe bei
     laufendem Befehl und stilles Schließen direkt nach **Verarbeitung
     fortsetzen**. Behoben vor dem Push. Der letzte Commit wurde
     danach gegengeprüft; zwei weitere Fehler sind behoben (Punkt 6).
   - **R-031, behoben für das beobachtete Verhalten:** Bis einschließlich
     des vierten Übergabestands, also auch in RC178, baute die eingebettete
     WebView2-Komponente Verbindungen zu Microsoft auf: beim Start zum
     Konfigurationsdienst von Edge, danach alle 20 bis 40 Sekunden zum
     Komponenten-Updater, dazu eine automatische Proxy-Suche. Shell und Core
     hatten keine Verbindung; Dokumentinhalte habe ich im Verkehr nicht
     gefunden, die Anfragekörper sind nicht geprüft. Jetzt startet die App
     WebView2 mit Schaltern, die das abstellen; in zehn Minuten Beobachtung
     gab es keinen Endpunkt mehr. Die Schalter sind keine zugesicherte
     Schnittstelle von WebView2: Eine neue Laufzeitversion kann ihre Wirkung
     ändern, und eine Umgebungsvariable des Hosts wird angehängt. Die
     Startprobe prüft deshalb jetzt auf ausgehende Verbindungen; der
     Release-Workflow und seit `cebc39a0` auch `scripts/run-pkg-04.ps1`
     rufen sie so auf. Ausgeführt habe ich beide nicht; lokal besteht die
     Probe mit genau den Schaltern des Workflows.
   - R-028 ist kein Schutz vor einer langen Belegung: Hält ein Programm
     einen Ordner der Kette länger als rund zwei Sekunden, startet der Core
     weiterhin nicht, bis der Anwender nach der Freigabe erneut prüft. Wer
     den Temp-Ordner am 24.11. sieben Minuten lang hielt, ist unbekannt; ob
     das auf Zielhosts für `AppData\Local` vorkommt, ist nicht belegt.
   - Der UDP-Endpunkt, den R-029 sichtbar gemacht hat, gehörte zu
     DNS-Anfragen und einer Erreichbarkeitsprüfung des
     WebView2-Netzwerkdienstes (R-031). Am Endstand tritt er in der
     Beobachtung nicht mehr auf.
   - Der Abbau der Startprobe wartet jetzt erstmals wirklich auf WebView2
     (hier 0,1 bis 0,3 s von 20 s). Im Release-Workflow und in
     `scripts/run-pkg-04.ps1` ist das nicht ausgeführt worden.
   - Nur teilweise behoben sind R-004, R-011, R-012, R-013, R-017, R-020,
     R-023, R-027 und R-033. Die Gründe stehen unten und in BEFUNDE.md.
   - Zu den Zähltexten gilt: Drei Durchgänge haben jeweils weitere
     Stellen gefunden. Dass keine mehr fehlt, ist nicht belegt; der
     Wächter kennt nur eine feste Wortliste und drei Satzformen.
   - Vier Commit-Nachrichten nennen einen falschen Backlogposten:
     `907efc14` BL-050.6 statt BL-010.53; `1db8c744`, `05efbad8` und
     `7eefdcd4` BL-047.2 statt BL-010.11 und BL-010.21. Wegen der
     Projektregel gegen History-Rewrites nicht umgeschrieben; maßgeblich
     ist die Zuordnung in BEFUNDE.md. Außerdem nennt `8c452ac4` „jeden
     Zähltext“ und `1126dc36` fünf berichtigte Tests; es waren sieben.
   - R-027 ist eine zusätzliche Ersetzung, kein Schutzversprechen: Von einem
     Passwort aus mehreren Wörtern mitten in der Zeile wird nur das erste
     ersetzt, und in Dokumenten mit wiederholten gleichlautenden Zeilen und
     noch unbekannten Namen kann die Ersetzung ganz unterbleiben. Die
     Restprüfung stoppt in keinem dieser Fälle.
   - Folgen von R-027, die man kennen sollte: Einzelne Dokumente, die RC178
     an der Schlussprüfung stoppte, laufen jetzt durch, weil das beanstandete
     Wort ersetzt ist; vom Kern nicht erkannte Namen an anderer Stelle stehen
     dann im Ergebnis. Der Datenschutzkern braucht für Dokumente mit vielen
     solchen Labels 26 bis 45 % länger.
   - Seit der zweiten Runde sind acht Rust-Dateien geändert (Liste im
     Abschnitt „Mac-Status“). Übersetzt und getestet ist
     nur das Windows-Ziel; die macOS-Zweige derselben Dateien sind nicht
     übersetzt worden.
   - Kein Mac- und kein iOS-Lauf. Alle macOS-Aussagen sind Quelltext- oder
     Runner-Belege.
   - Die Einzelprüfung jeder Funktion ist nicht erreicht: 59 % der
     Einheiten sind offen.
   - Der Differenzlauf ist kein Beweis. Sein Korpus ist von mir geschrieben
     und hat die Fehler erst gezeigt, nachdem die passenden Satzformen darin
     standen.
   - Zwei Reviews der ersten Runde (Datenschutz, Laufzeit) und eine
     Gegenprüfung der dritten Prüfung endeten am Schrittlimit; die letzte
     hat ihren Bericht auf Nachfrage aus dem bis dahin Geprüften geliefert.
     Später endeten weitere Gegenprüfungen so (Testtabelle, Zeilen zu R-027
     und zu R-028 bis R-030).
   - Zwei Zwischencommits (`8c0dd30b`, `b30a6dbc`) lassen sich nicht
     übersetzen: `main.rs` ist dort syntaktisch fehlerhaft, weil beim
     Aufteilen der Änderungen Code an die falsche Stelle geriet. Ab
     `aef66f19` ist die Datei wieder korrekt. Die Commits `cfee417a` bis
     `a0d3e340` enthalten außerdem die in Punkt 3 genannten Fehler des
     Datenschutzkerns; erst ab `e07ca2e6` sind sie behoben. Wegen der
     Projektregel gegen History-Rewrites nicht umgeschrieben.
   - Abweichung vom Auftrag in der ersten Runde: Das Rust-Review hat
     vorhandene lokale Diagnoseprotokolle der installierten App gelesen (nur
     Ereignisnamen und Zähler, laut Bericht ohne Inhalte). Der Auftrag
     schließt Diagnoserohdaten aus. Nichts davon steht im Repository; die
     Befundtexte stützen sich auf den Quelltext.
6. **Runde vom 25.11. nachmittags** (Stand am Ende dieser Runde; was davon
   später behoben wurde, steht in den Punkten 7 bis 9. Einzelheiten in
   BEFUNDE.md)
   - **Neu und am wichtigsten, R-033:** Im nativen Lauf stand im
     freigegebenen Ergebnis eines Word-Formulars
     `Antragsteller: Hans Müller, Tel\. 030 1234567`. Die Umwandlung
     schreibt jeden Punkt als `\.`, und fünf Regeln des Kerns lasen das
     nicht: abgekürztes Telefonlabel, Titel, `geb.`, `z. Hd.` und
     abgekürzte Nummernlabels. Dieselbe Zeile aus einer Textdatei wurde
     ersetzt. RC178 verhält sich gleich. Behoben für diese Regeln in
     `3ba2b8fb`; weitere Formen derselben Art sind offen (maskierte Klammer,
     getippte Listen- und Hervorhebungszeichen vor einem Namen).
   - **Dabei gesehen, nicht behoben, in RC178 gleich:** ein Name hinter
     `Antragsteller:` oder `Patient:` (R-033b), eine Namenszeile hinter
     einem Aufzählungszeichen im Profil Allgemein (R-033c), ein voller
     unbekannter Name in Prosa ohne Hinweiswort und eine Telefonnummer ohne
     Label (R-033d). Die geführte Prüfung zeigt diese Stellen nicht an. Im
     Lauf mit fünf erfundenen Dateien enthielten am Ende dieser Runde drei der fünf
     Ergebnisse solchen Klartext.
   - **R-032, Gegenprüfung des letzten Commits:** zwei Fehler behoben (stilles
     Schließen, während eine Antwort der geführten Prüfung unterwegs ist;
     **Pausieren und schließen** ohne Pause nach Verbindungsverlust).
     Berichtigung zur vorigen Übergabe: Die Rückfrage „Aufbewahrung 0 Tage“
     kann im Standalone-Paket nicht auftreten, weil die Hülle die Einstellung
     nicht an den Core weiterreicht.
   - **R-023:** Die Rust-Crates sind erstmals geprüft; zwei gemeldete
     Schwachstellen (`url`, `cookie`) sind angehoben.
   - **R-013, R-020, R-027:** Diagnosepaket mit bis zu 2 048 Einträgen;
     Seitenzoom unter Windows; Zugangsdaten in Anführungszeichen ganz ersetzt.
   - **Zurückgenommen:** die Ausgabe alter Formular-Kontrollkästchen
     (`39f2b3aa`, zurück in `22c34dcb`), weil das Zeichen die Erkennung
     eines Namens dahinter verhinderte.
   - **Nicht umgesetzt:** Aufbewahrung alter Protokolle und Aufräumen alter
     Exportdatensätze (die Hülle enthält bewusst keinen Löschcode),
     Entfernen der alten Oberfläche (inzwischen erfolgt, Punkt 9),
     Bidi-Zeichen, Live-Regionen, Seitenzoom
     unter macOS und Linux.
7. **Runde vom 25.11. abends, Erkennungslücken aus R-033** (Einzelheiten in
   BEFUNDE.md, Abschnitt „R-033 · Erkennungslücken, Umsetzung am 25.11.
   abends“)
   - **Ersetzt wird jetzt** (Standalone, als Personenhinweis; der
     automatische Modus ersetzt, die geführte Prüfung fragt): ein
     namensförmiger Wert hinter einer Rolle (`Antragsteller: Hans Müller`,
     rund 80 Rollen), die Namen einer Liste unter einem Personenlabel, einer
     Rolle oder `Anwesend:`, und derselbe volle Name an bis zu 500 weiteren
     Stellen desselben Dokuments. In beiden Produkten: `Rückruf unter …` als
     Telefonlabel und der Name vor einer maskierten Klammer aus Word.
   - **Im nativen Lauf mit denselben fünf erfundenen Dateien:** vorher
     enthielten drei der fünf Ergebnisse Klartext, den ein Leser als
     personenbezogen ansieht; jetzt eines (`Petra Koch hat den Vertrag am 12.03.2026 unterschrieben`).
   - **Verworfen nach den Gegenprüfungen:** Rollen als Personenfelder
     (ersetzten Bemerkungen wie `Patient: stabil` und das Wort danach im
     ganzen Dokument), eine Regel für einen Namen vor „hat“ (hielt
     `Letzte Woche hat der Chef angerufen` für eine Person), eine Regel für
     den Geburtsnamen (neue Stopps).
   - **Neue Folge, danach behoben (`0bd5e26f`, siehe unten):** Steht ein Name, der an anderer Stelle
     Personenhinweis ist, zwischen einem Label und einer Nummer
     (`Tel. Hans Müller 030 …`), stoppt das Dokument mit `RESIDUAL_PII`.
     Vorher wurden dort Name und Nummer lesbar freigegeben. Der Mechanismus
     ist in RC178 derselbe für jeden bekannten Namen; die neuen Regeln
     erreichen ihn häufiger (im eigenen Suchlauf 1 608 von 19 440 Fällen,
     alle dieser Art).
   - **Weiter offen:** ein voller Name in Prosa ohne Hinweisverb, ein
     einzelner Nachname, eine Telefonnummer ohne Label, ein Geburtsname. Der
     Kern erkennt Namen allein an der Form; ohne Namensverzeichnis oder
     lokales Modell tauscht jede weitere Regel Unterredaktion gegen
     Überredaktion. Das ist eine Produktentscheidung.
8. **Korrektur vom 25.11. spät** (Einzelheiten in BEFUNDE.md, Abschnitt „R-033 ·
   Stopp bei Label, Name, Nummer behoben“)
   - **Ursache:** Die Schlussprüfung liest einen Platzhalter als Leerraum und
     sah in `Tel. [PERSON_001] 030 1234567` ein Label direkt vor seiner
     Nummer; die Redaktion sah den Platzhalter dazwischen und ließ die Nummer
     stehen. Das Dokument stoppte. In RC178 genauso, sobald der Name bekannt
     ist.
   - **Jetzt:** Beide lesen den Text gleich. Ergebnis
     `Tel. [PERSON_001] [PHONE_REDACTED]`, ebenso für Geburtsdatum,
     Steuer-ID, Aktenzeichen und Personalnummer, in beiden Produkten.
   - **Gemessen:** Im Suchlauf mit 19 440 Fällen kein neuer Stopp mehr gegenüber
     dem Kern der achten Übergabe (vorher 1 608); 356 Fälle, die dort schon
     stoppten, laufen jetzt durch; nichts ist sichtbarer.
   - **Nebenbei geschlossen:** Eine Nummer mit maskierter Vorwahl-Klammer aus
     Word hinter einem ersetzten Namen wurde vorher lesbar freigegeben.
   - **Zu wissen:** Ein Dokument, das vorher an einer solchen Nummer stoppte,
     wird jetzt freigegeben, auch wenn es an anderer Stelle einen Namen
     enthält, den der Kern nicht erkennt. Der Stopp hatte dort nur zufällig
     geschützt.
9. **Frühere Oberfläche entfernt** (Einzelheiten in BEFUNDE.md, Abschnitt
   „R-019 und R-034 · Frühere Oberfläche entfernt“)
   - **Entfernt auf Entscheidung des Anwenders:** `index.html`, `app.js` und
     `styles.css` im Ordner der Oberfläche, dazu der Test, der nur sie
     prüfte (52 Tests), und ihre Browser-Fixture. Das Fenster lud die Seite
     nicht mehr, das Paket enthielt sie aber weiter.
   - **Tests an die geladene Oberfläche gebunden:** rund 40 Prüfungen des
     Vertragstests der Hülle. Ein neuer Test hält fest, dass der paketierte
     Ordner nur enthält, was die Fenster laden.
   - **Dabei gefunden, R-034:** Vier Fehlercodes des Core erklärte nur die
     frühere Oberfläche; die geladene zeigte einen allgemeinen Satz. Der
     Vertragstest prüfte die Erklärungen an der falschen Datei und bestand.
     Die Texte sind ergänzt.
   - **Bleibt:** Vier native Befehle haben in der geladenen Oberfläche keinen
     Aufrufer mehr (`remove_admitted_source`, `open_review_window`,
     `open_local_ledger`, `shutdown`). Sie zu entfernen ändert die Hülle
     für drei Betriebssysteme und ist eine eigene Entscheidung.
   - **Berichtigung:** Der Backlog führt die Standardumschaltung als erledigt,
     nicht als offen, wie ich dem Anwender zuvor gesagt hatte. Veraltet war
     ein Satz in `PRODUCT.md`; er ist berichtigt.
10. **Einzelabgleich der 52 entfallenen Tests** (Tabelle in
    ABGLEICH-ALTE-OBERFLAECHE.md, Befunde in BEFUNDE.md)
    - **Zahlen:** 2 gedeckt, 29 teilweise, 9 ungeprüft, 7 entfallen durch das
      andere Bedienkonzept, 5 mit fehlendem Verhalten (2 am Code bestätigt, 3
      nicht belegt oder ohne dokumentierte Anforderung).
    - **R-035, inzwischen behoben (siehe unten):** Der Hinweis auf einen Ergebnisordner im Netzwerk
      (DS-080) fehlt in der geladenen Oberfläche. Der Core liefert ihn, die
      Oberfläche zeigt ihn nicht. In RC178 gleich.
    - **R-036, inzwischen behoben (siehe unten):** Fehlerdetails des Core (Name und Grund der
      betroffenen Datei) und fünf Erklärungen erreichen die Oberfläche nicht.
      In RC178 gleich.
    - **Einordnung:** Das Entfernen der früheren Oberfläche hat diese Lücken
      nicht geschaffen, es hat sie sichtbar gemacht. 38 der 52 Verhalten waren
      an der geladenen Oberfläche nicht oder nur zum Teil geprüft; seit
      Punkt 12 sind es 29, alle nur zum Teil.
11. **R-035 und R-036 behoben** (Einzelheiten in BEFUNDE.md, Abschnitt „R-035
    und R-036 · Umsetzung“)
    - **Netzlaufwerk:** Die Bestätigung nach der Ordnerwahl trägt jetzt den
      Hinweis nach DS-080, ohne Pfad.
    - **Abgelehnte Auswahl:** Die Meldung nennt bis zu zehn Dateien mit ihrem
      Grund und zählt den Rest, auch beim Hineinziehen. Fünf weitere Codes
      haben einen eigenen Satz. Eine angenommene Auswahl sagt, was sie
      ausgelassen hat.
    - **Grenze:** Der Core erkennt ein Netzlaufwerk nur am UNC-Pfad. Bei einem
      zugeordneten Laufwerksbuchstaben und am Mac unter `/Volumes` bleibt
      der Hinweis aus. Das war schon vorher so. Der Anwender hat nach der
      dreizehnten Übergabe entschieden, es vorerst dabei zu belassen.
    - **Nachtrag:** In Standalone unter Windows ist der Hinweis nicht
      erreichbar, weil dort kein Netzordner angenommen wird (Punkt 13,
      R-038).
    - **Nicht nativ beobachtet:** der Hinweis auf ein Netzlaufwerk (keines im
      Testprofil). Die abgelehnte Auswahl ist inzwischen nativ gesehen
      (Punkt 12).
12. **Nachprüfung am 27.11.** (Einzelheiten in BEFUNDE.md, Abschnitt
    „Nachprüfung · Geführte Prüfung, native Meldung, offene Punkte des
    Abgleichs“)
    - **Geführte Prüfung, von mir bis dahin nicht angesehen:** Seit R-033
      gilt ein Personenhinweis an bis zu 500 weiteren Stellen desselben
      Namens. Die geführte Prüfung fragt dafür je Name, nicht je Stelle: im
      nativen Lauf drei Entscheidungen für 63 Fundstellen. Nach der
      Entscheidung steht kein Name mehr im Ergebnis.
    - **Grenze dabei:** Die 500 weiteren Stellen werden in der Reihenfolge
      der Namen vergeben. In einem sehr langen Dokument kann ein später
      genannter Name an seinen weiteren Stellen lesbar bleiben, ohne Stopp.
    - **R-036 nativ gesehen:** Eine abgelehnte Auswahl mit einer
      Office-Sperrdatei zeigt Name und Grund in eigenen Zeilen. Dabei
      gefunden und behoben (`6e10ac80`): Bei einer einzelnen Datei stand der
      Satz zweimal da.
    - **Abgelehnter Prüfstart:** Lehnt der Core das Öffnen der Prüfung ab,
      nennt die Arbeitsfläche jetzt eine von vier Ursachen statt eines
      allgemeinen Satzes (`6e10ac80`). Nur getestet.
    - **Tests:** acht neue Tests für neun bis dahin ungeprüfte Verhalten der
      geladenen Oberfläche (`3b85e395`); 16 von 16 gezielten Verfälschungen
      werden erkannt. Von den 52 Verhalten des Abgleichs sind 11 gedeckt, 29
      nur zum Teil geprüft.
    - **Geklärt ohne Änderung:** Ein Wettlauf zwischen Leeren der Auswahl und
      Hineinziehen ist durch eine Sperre der Hülle ausgeschlossen. Nach einem
      erfolgreichen Öffnen gibt die Arbeitsfläche keine Rückmeldung; eine
      Anforderung dazu habe ich nicht gefunden.
    - **Neu, R-037 (damals Hypothese; am Abend geklärt, Punkt 14):** Der erste Lauf der Suite am Endstand brach
      ab: Eine Ergebnisabfrage direkt nach Laufende wurde mit „belegt“
      beantwortet, was der Test nicht zulässt. Nicht wiederholbar
      (sieben weitere Läufe der Testdatei bestanden, vier davon gleichzeitig); der zweite Lauf der Suite bestand. Der betroffene
      Code ist seit RC178 unverändert. Nichts geändert.
    - **Netzlaufwerk:** Der Anwender hat entschieden, die Erkennung nur am
      UNC-Pfad vorerst zu belassen.
    - **Dieser Bericht gegengelesen:** Ein unabhängiger Leser hat 32 Stellen
      gemeldet, an denen der Bericht einen früheren Stand beschrieb oder sich
      widersprach. Berichtigt in `84474ffe`, darunter die fehlenden
      Commit-Tabellen ab dem 25.11., vier Urteile je Prüfdimension und die
      Nummerierung der Übergabenachricht.
    - **Nicht erneut ausgeführt:** Rust-Tests, Konverter und die
      Differenzläufe des Datenschutzkerns; seit `0bd5e26f` ist kein Core- und
      seit `927fb3bd` kein Rust-Code geändert.
13. **Nachtrag am 27.11.: Netzlaufwerk und drei native Beobachtungen**
    (Einzelheiten in BEFUNDE.md, Abschnitt „Nachtrag vom 27.11. · Netzlaufwerk
    (R-038) und drei native Beobachtungen“)
    - **Entschieden und umgesetzt (`8a167b09`):** Die Ablehnung bleibt. Die
      Oberfläche nennt jetzt bei beiden Ablehnungen das Netzlaufwerk als
      mögliche Ursache und bittet um einen Ordner auf einem lokalen
      Laufwerk; `PRODUCT.md` und vier weitere Dokumente sagen, dass
      Standalone unter Windows derzeit keinen Netzordner annimmt. Nativ für
      beide Wege gesehen. Netzordner zu unterstützen bleibt eine eigene
      Entscheidung.
    - **Der Befund, R-038:** Standalone unter Windows nimmt keinen
      Ergebnisordner im Netzwerk an, obwohl `PRODUCT.md` ihn ausdrücklich
      erlaubt. Über den UNC-Pfad lehnt die Hülle ab, über einen
      zugeordneten Laufwerksbuchstaben der Core. Beide Meldungen nannten den
      Grund nicht. Nativ beobachtet mit der lokalen Freigabe
      `\\localhost\C$`; in RC178 gleich.
    - **Folge für R-035:** Der dort eingebaute Hinweis kann in Standalone
      unter Windows nicht erscheinen. Meine Behebung war nur mit einer
      nachgebildeten Antwort getestet.
    - **Ordner mit nicht unterstützten Dateien:** Der Dateibaum zeigt sie
      als nicht auswählbare Zeilen mit Grund; keine Ablehnung.
    - **Manuelle Maskierung:** Ein vom Kern nicht erkannter Name lässt sich
      in der Nachbearbeitung markieren und durch `[MANUAL_REDACTION]`
      ersetzen (per Tastatur gespeichert). Der neue Stand liegt in einem
      eigenen Ordner; die Datei des ersten Stands mit dem Namen bleibt
      liegen.
    - **Nicht geklärt:** Dasselbe Speichern über die
      Automationsschnittstelle der Schaltfläche hat nichts gespeichert und
      nichts gemeldet. Das gehört zur offenen Prüfung mit einem
      Screenreader.
    - **Nicht nachgeholt:** gemischtes Hineinziehen, die vier Sätze zum
      abgelehnten Prüfstart.
14. **Klärung von R-037 am 27.11. abends; neuer Befund R-039** (Einzelheiten
    in BEFUNDE.md, Abschnitt „Nachtrag vom 27.11. abends · R-037 geklärt,
    neuer Befund R-039“). Am Produkt ist nichts geändert.
    - **R-039, neu, hoch (damals offen; inzwischen behoben, Punkt 15):** Wer im Verlauf den Ergebnisordner eines
      fertigen Laufs öffnet, während ein anderer Lauf arbeitet, kann diesen
      Lauf anhalten. Die Abfrage nimmt die gemeinsame Sperre der
      Dokumentkontrolle, kann sie nicht wieder freigeben und lässt sie
      stehen. Danach antwortet die App auf jedes weitere Öffnen und auf
      „Fortsetzen“ mit „Ein lokaler Vorgang ist bereits aktiv. Bitte
      warten.“, und der laufende Stapel bleibt stehen. Erst ein Neustart der
      App hilft.
    - **Beobachtet:** in der echten App, zweimal in zwei Versuchen (beim
      vierten und beim zehnten Klick). Im ersten blieb der Stapel bei 65 von
      80 Dateien stehen und lief nach dem Neustart in 22 Sekunden zu Ende.
      Kein Datenverlust, Originale unverändert. In RC178 ist der Code
      derselbe.
    - **R-037, geklärt (inzwischen behoben, Punkt 15):** Der Abbruch der Suite ist ein Fehler des Tests.
      Drei Testhelfer lassen die vorgesehene Antwort „belegt“ nicht zu; der
      Arbeitsprozess nimmt die Sperre kurz nach dem gemeldeten Laufende noch
      einmal für rund 50 ms. Nachgestellt in drei von drei Durchgängen, wenn
      die Abfrage direkt beim gemeldeten Ende kommt.
    - **Auch ohne R-039:** Während ein anderer Lauf arbeitet, scheitert
      „Ergebnisordner öffnen“ für einen fertigen Lauf öfter mit „Bitte
      warten“ (am Core 25 von 74 Abfragen).
    - **Nicht gemessen:** wie oft R-039 bei anderen Stapeln eintritt; macOS.
15. **Behebung von R-039 und R-037 am 27.11. spätabends** (Einzelheiten in
    BEFUNDE.md, Abschnitt „Nachtrag vom 27.11. spätabends · R-039 und R-037
    behoben“). Auftrag des Anwenders: „Ja, beheben“.
    - **R-039, behoben (`8ff4979a`):** Die Freigabe der Sperre gibt nicht
      mehr nach 185 ms auf. Der Aufrufer wartet rund zwei Sekunden; danach
      fragt dieselbe Berechtigung im Hintergrund bis zu zehn Minuten weiter.
      Der Eintrag wird weiterhin nie ohne bestätigte eigene Freigabe
      entfernt.
    - **In der echten App nachgeprüft:** derselbe Ablauf wie bei der
      Beobachtung, 59 Klicks während des zweiten Laufs. Keine Sperre blieb
      liegen, der Stapel lief mit 80 von 80 Dateien durch, beide
      Ergebnisordner ließen sich danach öffnen.
    - **Alt gegen neu gemessen**, mit der echten Betriebssystemsperre und
      einem Prozess, der sie zu 75 % der Zeit belegt: alt 4 von 26 Einträgen
      liegen geblieben und nach 20 Sekunden nicht frei; neu 0 von 43.
    - **R-037, behoben (`e89069eb`):** Die drei Testhelfer lassen jetzt auch
      die Antwort „belegt“ zu und bleiben an ihre Frist gebunden.
    - **Unabhängig gegengeprüft:** Ein Read-only-Prüfer hat die Änderung
      gelesen. Sein wichtigster Punkt, eine zu lange Wartezeit des Aufrufers,
      ist eingearbeitet.
    - **Bleibt:** Während ein anderer Lauf arbeitet, antwortet
      „Ergebnisordner öffnen“ oft mit „Bitte warten“ (39 von 59 Klicks); das
      ist der gewöhnliche Wettbewerb um die Sperre. Die Stapelsperre
      (`gateway/batch-lock-release.js`) hat dieselbe Bauart und ist nicht
      geändert. macOS ist nicht ausgeführt.
16. **Prüfung des Laufendes und der Stapelsperre am 27.11. nachts**
    (Einzelheiten in BEFUNDE.md, Abschnitt „Nachtrag vom 27.11. nachts ·
    Laufende (R-040, R-042) und Stapelsperre (R-041) geprüft“). Auftrag des
    Anwenders: „Ja, beide prüfen“. Am Produkt ist nichts geändert.
    - **R-040, neu, mittel (damals offen; inzwischen behoben, Punkt 17):** Nach der letzten Datei stellt die App
      die Ergebnisse im Ergebnisordner bereit. Bei 80 kleinen Textdateien
      dauert das in „Nur umwandeln“ rund 20 Sekunden, beim Anonymisieren
      rund zwei Minuten. In dieser Zeit heißt der Lauf „Wird vorbereitet“,
      der Verlauf bietet „Bereitstellung erneut prüfen“ an, und Schließen
      führt zur Rückfrage „Die Dateien werden gerade vorbereitet“. Kein
      Datenverlust.
    - **Klick in dieser Zeit:** „Bereitstellung erneut prüfen“ antwortet
      mit „Die Bereitstellung konnte nicht bestätigt werden …“, obwohl die
      Bereitstellung gerade läuft. Der Lauf endete danach regulär.
    - **Herkunft:** Zustand und Schaltfläche sind in RC178 gleich. Der Satz
      der Rückfrage stammt aus meiner Änderung vom 25.11. (`5f670a20`).
    - **R-042, neu, mittel, offen (inzwischen eingegrenzt, Punkt 17):** Am Ende eines Anonymisierungslaufs mit
      80 Dateien scheitern die Statusabfragen der App über eine Minute
      lang, jede nach fünf Sekunden Wartezeit. Die Anzeige bleibt solange
      bei „79 von 80“ stehen, ohne Hinweis. In zwei von zwei Läufen
      beobachtet, einer davon ohne jede Messung im Testprofil.
    - **Ursache, soweit geklärt:** Jede Statusabfrage liest die Pausenmarke
      unter der Betriebssystemsperre und wartet darauf blockierend bis zu
      fünf Sekunden. Der Arbeitsprozess hält diese Sperre am Laufende lange.
      Welcher seiner Schritte das ist, ist nicht bestimmt. In „Nur
      umwandeln“ dauert dieselbe Stelle rund zwei Sekunden; das ist die
      lange Statusabfrage der siebzehnten Übergabe.
    - **R-041, neu, niedrig (damals offen; inzwischen behoben, Punkt 17):** Die Stapelsperre gibt ihre Freigabe
      wie R-039 vor der Behebung nach 185 ms auf. Anders als dort bleibt
      nichts dauerhaft gesperrt: Der Arbeitsprozess endet, und der nächste
      Prozess übernimmt den Eintrag. Der Lauf bleibt aber stehen und muss
      fortgesetzt werden.
    - **Wie oft:** nur in einer Probe mit der echten Betriebssystemsperre.
      Belegt ein dritter Prozess die Sperre zu 75 %, scheitern 16 von 77
      Freigaben; mit den Abfragen des Core allein 0 von 88. In der echten
      App ist in dieser Prüfung kein Lauf aus diesem Grund stehen geblieben.
    - **Berichtigt:** Zwei Aussagen der siebzehnten Übergabe waren falsch:
      dass rund acht Sekunden nach „Lauf abgeschlossen“ die Schaltfläche des
      Ergebnisordners fehle (der Lauf war noch nicht als abgeschlossen
      gemeldet), und dass die Statusabfrage im Core ohne Warten ablaufe.
    - **Nicht geprüft:** größere Stapel, andere Formate, die geführte
      Prüfung, „Trotzdem schließen“ während der Bereitstellung, Bedienung
      während der scheiternden Statusabfragen, macOS.
17. **Behebung von R-040 und R-041, Eingrenzung von R-042 am 27.11.
    spätnachts** (Einzelheiten in BEFUNDE.md, Abschnitt „Nachtrag vom 27.11.
    spätnachts · R-040 und R-041 behoben, R-042 eingegrenzt“). Auftrag des
    Anwenders: „Ja, wie empfohlen“.
    - **R-040, behoben (`8399045b`, `8369f727`):** Während die Ergebnisse
      bereitgestellt werden, heißt der Lauf jetzt „Ergebnisse werden
      bereitgestellt“. Für ihn gibt es dann weder „Bereitstellung erneut
      prüfen“ noch das Aufgeben der Bereitstellung noch „Neue
      Verarbeitung“, und Schließen fragt mit einem Satz nach, der die
      Bereitstellung nennt.
    - **Auch nach Pause und Fortsetzen:** Dort schloss die App bisher
      während der Bereitstellung ohne Rückfrage und bot „Bereitstellung im
      Verlauf prüfen“ an. Das hat erst die unabhängige Gegenprüfung
      gezeigt; im Kontrolllauf bestätigt und mit behoben. Der Core meldet
      die laufende Bereitstellung dafür jetzt ausdrücklich.
    - **In der echten App nachgeprüft:** sechs Läufe. Ein neuer
      Lauf, ein fortgesetzter Lauf und ein Anonymisierungslauf zeigen die
      neue Anzeige; die Rückfrage beim Schließen nennt die Bereitstellung.
    - **„Trotzdem schließen“ während der Bereitstellung:** Die
      Bereitstellung läuft ohne Fenster zu Ende (81 von 81 Dateien nach 15
      Sekunden); nach dem Neustart steht der Lauf fertig im Verlauf. Ein
      Lauf.
    - **R-041, behoben (`2795fa32`):** Die Freigabe der Stapelsperre wartet
      rund zwei Sekunden statt 185 ms. Gemessen mit der echten
      Betriebssystemsperre, ein dritter Prozess belegt sie zu 75 %: alt 14
      von 80 und 12 von 82 Freigaben gescheitert, neu 0 von 68 und 0 von
      64. Länger als zwei Sekunden belegt, stoppt der Lauf wie zuvor.
    - **R-042, eingegrenzt, offen:** Die Sperre hält am Ende eines
      Anonymisierungslaufs dem Code nach der Abschlussnachweis; er prüft
      jedes Ergebnis dreimal unter der Dokumentkontrolle, ohne Pause. Die
      Dauer wächst mit der Dateizahl, rund 0,86 Sekunden je Datei (34
      Sekunden bei 40 Dateien, 69 bei 80). Nicht instrumentiert (inzwischen
      gemessen und in zwei Angaben berichtigt: Punkt 18).
    - **Weitere Beobachtung zu R-042 (inzwischen geklärt und behoben, Punkt 19), altes und neues Paket gleich:** Nach
      Pause und Fortsetzen scheitert rund jede fünfte Statusabfrage sofort
      mit derselben Meldung (18 und 19 Abfragen in zwei Läufen). Nicht
      untersucht.
    - **Unabhängig gegengeprüft:** neun Punkte; drei haben die Behebung
      verändert, drei sind als Grenze festgehalten, drei treffen zu, ohne
      etwas zu ändern.
    - **Nicht geprüft:** größere Stapel, andere Formate, die geführte
      Prüfung, ein Neustart der App während der Bereitstellung, macOS.
18. **Messung und Vorschlag zu R-042 am 28.11. vormittags** (Einzelheiten in
    BEFUNDE.md, Abschnitt „Nachtrag vom 28.11. vormittags · R-042 gemessen,
    Vorschlag zur Behebung“). Auftrag des Anwenders: „Ja, Vorschlag“. Am
    Produkt ist nichts geändert.
    - **Ursache gemessen:** Die Übergabe der letzten Datei hält die
      Betriebssystemsperre über den ganzen Abschlussnachweis. Eine
      Sperrprobe bekam die Sperre 34,7 Sekunden lang kein einziges Mal (161
      Versuche, 40 Dateien); fünf Statusabfragen scheitern in dieser Zeit.
    - **Vier Prüfdurchgänge in dieser Zeit, nicht drei:** Jedes Ergebnis
      wird viermal geprüft, jede Prüfung dauert rund 0,19 Sekunden.
      Nachgemessen am fertigen Testprofil: ein Durchgang über 40 Ergebnisse
      7,7 Sekunden.
    - **Danach rund fünf weitere Durchgänge**, bevor das Kopieren beginnt;
      dabei ist die Sperre zeitweise frei. Bei 40 Dateien vergehen zwischen
      der letzten Datei und dem Kopieren rund 77 Sekunden.
    - **Vorschlag, Schritt 1 (empfohlen; inzwischen umgesetzt und ergänzt, Punkt 19):** Die Statusabfrage liest die
      Pausenmarke nur noch, solange eine Datei des Laufs offen ist
      (`gateway/batch-progress.js`, rund drei Zeilen). Die Auswertung
      verwirft die Marke bei fertigen Läufen schon heute. Im Modell
      antwortet die Statusabfrage bei belegter Sperre in 166 ms statt nach
      5 077 ms zu scheitern; für laufende Stapel bleibt alles wie bisher.
    - **Vorschlag, Schritt 2 (getrennt zu entscheiden):** zwei statt vier
      Prüfdurchgänge in der Übergabe. Gerechnet halbiert das die belegte
      Zeit; nicht gemessen.
    - **Berichtigt:** Die Aufrufstelle des Abschlussnachweises ist
      `gateway/batch-delivery.js:301`, nicht die im Punkt 17 genannte. Die
      Hochrechnung auf 1 000 Dateien war falsch; eine Verarbeitung nimmt
      höchstens 200 an, rechnerisch steht die Anzeige dann knapp drei
      Minuten.
    - **Nicht geprüft:** Schritt 1 in der echten App; größere Stapel,
      andere Formate, macOS.
19. **R-042, Schritt 1 umgesetzt am 28.11. mittags** (Einzelheiten in
    BEFUNDE.md, Abschnitt „Nachtrag vom 28.11. mittags · R-042, Schritt 1
    umgesetzt und in der echten App nachgeprüft“). Auftrag des Anwenders:
    „Ja, Schritt 1“. Commits `ad621ae6` und `1b4382c7`, dazu `32536bd2`
    (Tests) und `d6d24ce4` (Dokument).
    - **Erster Teil (`ad621ae6`):** Die Statusabfrage liest die Pausenmarke
      nur noch, solange eine Datei des Laufs offen ist
      (`gateway/batch-progress.js`).
    - **Zweiter Teil (`1b4382c7`), erst in der Nachprüfung gefunden:** Nach
      Pause und Fortsetzen braucht die Statusabfrage die Sperre an einer
      zweiten Stelle, der Prüfung auf eine reservierte Dateiannahme. Sie
      entfällt jetzt, solange ein Stapel verarbeitet wird, und wartet sonst
      bis zu einer halben Sekunde (`standalone/application-service.js`).
    - **Neuer Lauf, in der echten App:** Am Laufende scheitert noch eine
      Statusabfrage statt fünf, im ganzen Lauf eine statt sechs. Die Anzeige
      wechselt auf „40 von 40“, statt rund 35 Sekunden bei „39 von 40“ zu
      stehen.
    - **Lauf nach Pause und Fortsetzen, in der echten App:** fünf
      gescheiterte Statusabfragen statt dreizehn, davon eine mit fünf
      Sekunden Wartezeit statt sechs; während der Verarbeitung keine mehr
      (vorher vier von 181). „40 von 40“ erscheint rund 33 Sekunden früher.
    - **Unverändert:** Die Sperre ist am Laufende so lange belegt wie zuvor
      (37,5 Sekunden bei 40 Dateien).
    - **Zwei Erwartungen aus dem Vorschlag trafen nicht zu:** Eine
      Statusabfrage scheitert weiterhin, weil sie beginnt, bevor der
      Arbeitsprozess die letzte Datei eingetragen hat. Und der Titel heißt
      noch rund 29 Sekunden „Wird verarbeitet“, bevor er auf „Ergebnisse
      werden bereitgestellt“ wechselt.
    - **Mit entschieden:** Eine beschädigte Pausenmarke eines fertigen Laufs
      lässt dessen Statusabfrage nicht mehr scheitern. Eine liegen
      gebliebene Reservierung wird während einer Verarbeitung nicht mehr
      von der Statusabfrage aufgeräumt, sondern danach.
    - **Unabhängig gegengeprüft, nur lesend:** kein Blocker, beide
      Kernaussagen bestätigt; sechs Punkte. Zwei führten zu Nachbesserungen
      (Tests in `32536bd2`, Dokument in `d6d24ce4`), einer war schon
      gemessen, drei sind als Grenze festgehalten.
    - **Nicht geprüft:** 80 und 200 Dateien, „Nur umwandeln“ nach Pause und
      Fortsetzen, andere Formate, die geführte Prüfung, macOS. Schritt 2
      (die Sperre kürzer halten) ist offen.
20. **Entscheidungsvorlage zum Laufende am 28.11. nachmittags** (Einzelheiten
    in BEFUNDE.md, Abschnitt „Nachtrag vom 28.11. nachmittags · R-042: Lohnt
    ein größerer Umbau am Laufende? Entscheidungsvorlage“). Frage des
    Anwenders, ob ein größerer Umbau sinnvoll ist. Am Produkt ist nichts
    geändert.
    - **Urteil:** kein großer Umbau, aber zwei begrenzte Stufen. Meine
      frühere Empfehlung „vorerst nicht“ ist damit überholt.
    - **Grund:** Keine Anforderung verlangt die vielen Prüfdurchgänge am
      Laufende. Der Vertrag sagt „jedes Paket einmal vollständig prüfen“
      (`contracts/RESULT_GRADES_V1.md:88-100`); der Standalone-Pfad liest
      dafür dreimal voll und davor und danach weitere Male.
    - **Stufe 1, klein (Varianten A und E; inzwischen umgesetzt, Punkt 21):** die doppelten Durchgänge
      zurückbauen. Gerechnet bei 200 Dateien rund 100 statt 175 Sekunden
      gesperrt.
    - **Stufe 2, mittel (Variante B):** ein Durchgang nimmt die
      Dokumentkontrolle einmal und liest das Laufverzeichnis einmal. Am
      Prototyp gemessen 5,4 statt 38,7 Sekunden je Durchgang bei 200
      Dateien. Entspricht BL-047.6.
    - **Ausgeschlossen:** Metadaten statt erneutem Lesen (widerspricht
      DS-085/DS-110). **Nicht empfohlen:** den Nachweis außerhalb der
      Übergabe schreiben.
    - **Zwei unabhängige Fachprüfer** (Laufzeit, Datenschutz), nur lesend,
      kamen zum selben Urteil. Die Durchgänge am Laufende entscheiden nichts
      über das, was der Anwender erhält; das tun die Einzelprüfung je Datei
      und der Export.
    - **Grenzfall gemessen:** 200 Dateien, Sperre 175 Sekunden am Stück
      belegt, 7 Minuten 21 Sekunden von der letzten Datei bis zu den
      Ergebnissen, keine gescheiterte Statusabfrage. Die Dauer wächst
      gleichmäßig mit der Dateizahl (0,86 bis 0,94 Sekunden je Datei bei 40,
      80 und 200).
    - **Nicht geprüft:** andere Formate, Texterkennung, macOS; die Wirkung
      der Stufen ist bis auf den Durchgang selbst gerechnet.
21. **R-042, Stufe 1 umgesetzt am 28.11. abends; neuer Befund R-043**
    (Einzelheiten in BEFUNDE.md, Abschnitt „Nachtrag vom 28.11. abends ·
    R-042, Stufe 1 umgesetzt und gemessen; R-043 neu“). Auftrag des
    Anwenders: „Ja, Stufe 1“. Commits `7022bede` (Produktcode, Tests,
    Dokument), `df160cf3` (Test) und `c8d51618` (Dokument).
    - **Was geändert ist:** Am Ende eines Anonymisierungslaufs im Standalone
      wird jedes Ergebnis dreimal statt siebenmal gelesen: zweimal für den
      Abschlussnachweis, einmal für die abschließende Projektion
      (`gateway/batch-terminal-evidence.js`, `gateway/batch-delivery.js`,
      `gateway/batch-executor-runner.js`).
    - **Gemessen bei 200 Dateien, in der echten App:** Sperre 94 statt 175
      Sekunden am Stück belegt; von der letzten Datei bis zu den Ergebnissen
      4 Minuten 29 Sekunden statt 7 Minuten 21 Sekunden; keine gescheiterte
      Statusabfrage.
    - **Gemessen bei 40 Dateien:** Sperre 20,6 statt rund 36 Sekunden
      belegt; Ergebnisse 29 Sekunden früher. Nach Pause und Fortsetzen 35
      Sekunden früher fertig.
    - **Abschlussnachweis alt gegen neu:** inhaltlich derselbe Eintrag, auch
      nach Pause und Fortsetzen.
    - **Unverändert:** die Einzelprüfung je Datei vor der Freigabe, der
      Export, alle anderen Stapel, das Plugin.
    - **Unabhängig gegengeprüft, nur lesend, zwei Prüfer:** kein Blocker.
      Zwei Nachbesserungen (ein Test, eine genauere Formulierung im
      Dokument), vier Punkte als Grenze festgehalten.
    - **In Kauf genommen:** Ein Ergebnis, das nur während der früheren
      mittleren Lesung abwich, fällt nicht mehr auf. Eine liegen gebliebene
      Ausgangsdatei des Nachweises räumt erst der nächste Wiederanlauf auf.
    - **Eigener Fehler:** Die Überschrift von `7022bede` sagt „zweimal statt
      siebenmal“; richtig ist dreimal.
    - **Neuer Befund R-043, offen, unabhängig von der Änderung:** Mit
      aufgeklappten Laufdetails eines laufenden großen Anonymisierungslaufs
      hält jede Abfrage des Ergebnisstatus die Sperre sekundenlang.
      - **Bremswirkung, zwei von zwei gezielten Läufen:** 14 statt 9
        Sekunden je Datei bei 80 Dateien, 19,5 statt 9,6 bei 200.
      - **Stopp, zwei von drei Läufen mit 200 Dateien:** einmal in der
        Verarbeitung bei 186 von 200, einmal in der Bereitstellung mit 5
        von 200 Dateien im Ergebnisordner. Dort antwortete der Core danach
        zwei Minuten nicht und wurde von der Hülle neu gestartet.
      - **Wiederaufnahme:** Nach Neustart der App stellte „Bereitstellung
        erneut prüfen“ alle 200 Ergebnisse bereit.
      - **Herkunft:** Der Code ist seit RC178 unverändert; kein Fehler aus
        diesem Review. Nichts geändert, Entscheidung des Anwenders.
    - **Ende des Testens auf Anweisung des Anwenders.** Danach liefen nur
      noch die vom Auftrag verlangten Abschlussprüfungen. Der Rechner
      wurde während aller Läufe nebenher benutzt; Sekundenwerte sind als
      Vergleich alt gegen neu zu lesen.
    - **Nicht geprüft:** andere Formate, Texterkennung, die geführte
      Prüfung, macOS. Stufe 2 (gebündelter Durchgang) ist offen.
22. **Für Codex zuerst** – siehe Übergabenachricht am Ende.

## Änderungen je Thema

| Commit | Befund und Annahme | Betroffene Pfade und Verhalten | Test / Ergebnis | Auswirkungen auf weitere Plattformen |
| --- | --- | --- | --- | --- |
| `8cf00fa7` | R-001, A-001, A-002 | `plugins/data-secure/server/privacy/engine.js`: `findLiteralSpans` akzeptiert für Personen ein Genitivsuffix; Wörterbuchschleife, persistierte Aliase und typisierte Personen in `scanResidual` nutzen es. | `tests/test-privacy-inflected-names.js` (3 Fälle, mit Gegenfällen); am alten Kern bleibt „Müllers Auto“ stehen. | Gemeinsamer Kern: gilt auch für das Cowork-Plugin und alle Ziele. Policy-Fingerprint ändert sich; halbfertige RC178-Läufe sind damit nicht fortsetzbar. |
| `af203451` | R-002 | `privacy/structured.js`: `findStructuredSpans` übernimmt unbeschriftete Telefonkandidaten, deren Ziffern einer akzeptierten Nummer gleichen (`phoneIdentity`, `samePhone`, `acceptRepeatedPhones`). | `tests/test-privacy-repeated-phones.js` (2 Fälle); Gegenfälle: fremde Nummer, Teilnummer ohne Vorwahlnull, Kalenderdatum. | wie oben |
| `14c12ee1` | R-003, A-003 | `plugins/data-secure/server/ooxml.js`: `w:noBreakHyphen` → U+2011, `w:ptab` → Tabulator. | `tests/test-docx-inline-run-content.js` (3 Fälle) | Gemeinsamer Kern, beide Zwecke. `w:sym` und Kontrollkästchen offen. |
| `c79f3aa4` | R-005 | `ooxml.js`, `word-content-context.js`: Überschriftenebene auch über den Vorlagennamen und die `basedOn`-Kette (`wordHeadingLevel`). | `tests/test-docx-heading-style-names.js` (3 Fälle) | Gemeinsamer Kern. Nur an synthetischen Fixtures gezeigt. |
| `7f7f4d6f` | R-004, A-005 | `xlsx-number-format.js`: Format 14 → `yyyy-mm-dd`, Format 22 → `yyyy-mm-dd hh:mm`. | `tests/test-xlsx-content-projection.js` (Erwartung angepasst und erweitert) | Gemeinsamer Kern. Ausgabe weicht bewusst von der Excel-Anzeige ab. |
| `c62bb1dd` | R-008, R-009, R-020 (Label) | `apps/datasecure-standalone/frontend/review.js`, `workspace.js`, `workflow-presentation.js` | `tests/test-standalone-review-frontend.js`: Fall für eingebettet und Fenster; am alten `review.js` schlagen beide fehl. | Nur Standalone, alle Ziele. Kein WebView-Nachweis für R-008. |
| `8e18e44d` | R-007, A-004 | `CLAUDE.md`, `docs/canonical/contracts/BATCH_PARALLELISM_V1.md`, `docs/canonical/BACKLOG.md` (BL-047.5) | `npm run test:docs` | keine |
| `03c621a4` | R-016 | `apps/datasecure-standalone/THIRD_PARTY_NOTICES.md` | `npm run test:docs`; Paketbau | Datei liegt in jedem Standalone-Paket. |
| `e1afef0f` | R-021 | `apps/datasecure-standalone/MACOS-START.md`, `docs/TESTING.md`, `docs/canonical/STANDALONE_ARCHITECTURE.md` | `npm run test:docs` | `MACOS-START.md` ist Fingerprint-Eingabe. |

Zweite Runde:

| Commit | Befund | Betroffene Pfade und Verhalten | Test / Ergebnis | Auswirkungen auf weitere Plattformen |
| --- | --- | --- | --- | --- |
| `7b078d75`, Test `7693e162` | R-024 | `privacy/structured.js`: ein Zeitwort mit Jahreszahl oder Jahresspanne („im Zeitraum 2019‑2024“) gilt nicht als Straßenadresse (geschlossene Wortliste). | `tests/test-privacy-time-periods.js` (1 Fall mit vier Gegenfällen, darunter „Zeitraumstraße 12“) | Gemeinsamer Kern, auch Cowork. |
| `cfee417a`, `ac74cf71` | R-017 | `privacy/engine.js`: abgekürzte Anrede („Hr.“, „Fr.“), „Nachname, Vorname“, Kennungen mit `_` und `.`, Genitiv eines bekannten Alias im Folgedokument. Die hier eingeführte Ganzersetzung von Links und die Regel für umgestellte Namen waren fehlerhaft; siehe „Dritte Prüfung“. Grenze in `docs/canonical/STANDALONE_SECURITY_MODEL.md`. | `tests/test-privacy-name-variants.js` (am Endstand 10 Fälle, mit Gegenfällen) | Gemeinsamer Kern, auch Cowork. Policy-Fingerprint ändert sich. |
| `97a70cd0`, `f8c69fe3`, Tests `7693e162` | R-010 | `standalone/markdown-retention.js`: verwaiste `.pending-…`-Ordner werden entfernt, wenn sie älter sind als die Aufbewahrungsfrist und in jedem Fall älter als eine Stunde; ein verschwindender Eintrag bricht den Lauf nicht ab. Der Schutz einer laufenden Veröffentlichung beruht auf dem Alter, nicht auf einer Sperre. | `tests/test-markdown-retention.js` (15 Fälle) | Nur Standalone, alle Ziele; nur unter Windows ausgeführt. |
| `5f8bf47b`, `3b8fbba9`, Kommentar `d5992265` | R-011 | `tauri-contract/src/export_directory.rs`: nur verwaiste Vorbereitungen zählen gegen die Grenze von 2 048; die Gesamtzahl der Namen ist auf 65 536 begrenzt, das sind rund 16 000 Exporte je Zielordner. Windows-Listing mit einer Menge je Listing. | Rust-Test `completed_records_do_not_exhaust_the_abandoned_preparation_bound` | `write_record_bounded` ist plattformneutral; das Listing ist ein Windows-Zweig. macOS nicht übersetzt. |
| `8c0dd30b` | R-012 | `native_export_broker.rs`, `native_export_channel.rs`, `main.rs`, `diagnostic_bundle.rs`: Diagnoseereignis `native_export_failed` mit Fehlerklasse und Systemcode, ohne Pfad; `frontend/document-review.js`: Hinweistext mit möglichen Ursachen. | Rust-Tests für die Erfassung der Ursache und für die Bereinigung des Ereignisses. Kein Test zeigt, dass ein fehlschlagender Export das Ereignis tatsächlich schreibt: der Aufruf ist im Testbau abgeschaltet. | Plattformneutraler Code; macOS nicht übersetzt. Commit allein nicht übersetzbar. |
| `b30a6dbc`, `1fb7eaee` | R-013 | `main.rs`: höchstens 64 protokollierte erfolgreiche Anzeigeabfragen je Art; Fehler immer, bei Bedarf mit nachgeholter Startzeile. | Rust-Test `successful_display_polls_stop_filling_the_session_log_after_their_budget` | wie oben. `b30a6dbc` allein nicht übersetzbar. |
| `aef66f19`, `22688d75`, Kommentar `d5992265` | R-014 | `main.rs`: `validate_document_review_request` prüft Form und Grenzen aller Nachbearbeitungs-Argumente vor dem privaten Frame, mit den Grenzen und Codes von `validatePrivateMessage` im Core. Strenger als der Core ist sie nur bei JSON, das die Oberfläche nie erzeugt (Zahl als Bruch, Nicht-Zeichenkette). | Rust-Test `document_review_arguments_are_refused_natively_before_they_become_a_private_frame` | wie oben |
| `803acbb9` | R-018 | `document-parser.js`, `core/csv-table-shape.js`, `standalone/markdown-extractor.js`: Zeile nur aus Leerzeichen gilt als leer; abweichender Vorspann ergibt den Hinweis `SOURCE_COVERAGE_UNVERIFIED`. | `tests/test-markdown-extractor.js`, `tests/test-csv-source.js` | Gemeinsamer Kern. |
| `0d9e115c`, `a0d3e340` | R-003 | `ooxml.js`: `w:sym` wird zum Zeichen (Symbol-Schrift: griechische Buchstaben) oder zum Marker `[Symbol]`; lose Marken außerhalb eines Absatzes bleiben folgenlos. | `tests/test-docx-inline-run-content.js` (5 Fälle) | Gemeinsamer Kern, beide Zwecke. |
| `2726675a` | R-020, R-025, R-018 | `frontend/workspace.js`, `workflow-presentation.js`, `review.html`, `design-tokens.css`, `workspace.css`, `review-workspace.css` | `tests/test-workflow-presentation.js` (54 Fälle) | Nur Standalone, alle Ziele; kein WKWebView-Nachweis. |
| `7e9e0530` | R-019 | `tests/test-standalone-loaded-frontend-contract.js`: Vertrag gegen die tatsächlich geladenen Dateien | 4 Fälle | — |
| `871daa7f` | R-016 | `scripts/lib/standalone-conversion-runtime.mjs`: SPDX-Ausdruck für emf-converter | Paketbau und Paketprüfung | Paketmanifest aller Ziele. |
| `6a90ed16` | R-023 | `scripts/audit-standalone-dependencies.mjs`, `npm run audit:standalone` | lokal ausgeführt: paketierte Locks ohne Befund | Fragt die npm-Registry mit Paketnamen und Versionen ab; kein Bestandteil der Suite. |
| `2e34d532` | R-004, R-015, R-021 | `docs/FORMAT_COVERAGE_MATRIX.md`, `docs/TESTING.md`, `docs/RELEASE.md`, `docs/canonical/DOCUMENT_REGISTER.md`, `docs/canonical/TRACEABILITY.md` | `npm run test:docs` | keine |

Dritte Prüfung (Einzelheiten in BEFUNDE.md, „Dritte Prüfung“):

| Commit | Befund | Betroffene Pfade und Verhalten | Test / Ergebnis | Auswirkungen auf weitere Plattformen |
| --- | --- | --- | --- | --- |
| `3e4a1be1` | R-017, Regression aus `cfee417a` | `privacy/engine.js`: „Nachname, Vorname“ gilt nicht, wo es einen vollen Namen in üblicher Reihenfolge schneidet („Anna Müller, Hans Müller“). | `tests/test-privacy-name-variants.js`, Fall „an enumeration of full names …“; schlägt am Stand `a0d3e340` fehl | Gemeinsamer Kern, auch Cowork. |
| `d91462b9` | R-026 | `privacy/engine.js`: in den Profilen, die jeden Link ersetzen, weichen Namenstreffer, die ganz im Link liegen, der Ganzersetzung, sofern nichts anderes den Link berührt. | derselbe Test, Fall „profiles that replace every link …“, mit E-Mail-Domain und überstehendem Namen als Gegenfällen | wie oben |
| `d4740dd6` | R-017 | `privacy/engine.js`: „Fr.“ nach einer Wochentagsspanne bleibt stehen. | derselbe Test, Fall „abbreviated salutations …“ | wie oben |
| `e07ca2e6` | R-017, Regressionen aus `cfee417a` und `ac74cf71` | `privacy/engine.js`: keine Ganzersetzung von Links mehr; der Namensteil und eine prozentkodierte E-Mail-Adresse im Link werden an Ort und Stelle ersetzt (`linkIdentityHits`), die Restprüfung nutzt dieselbe Funktion. Voller Name ohne Umlaute als weitere Schreibweise (`asciiNameSpellings`). Zusätzliche Schreibweisen gehen nicht mehr an die Restprüfung. `docs/canonical/STANDALONE_SECURITY_MODEL.md`. | derselbe Test (9 Fälle); `tests/test-pii-regression.js` (164 Fälle, am Stand `a0d3e340` 1 Fehler); Differenzlauf | wie oben. Policy-Fingerprint ändert sich. |
| `7693e162` | R-010, R-024 | nur Tests | `tests/test-markdown-retention.js`, `tests/test-privacy-time-periods.js` | — |
| `d5992265` | R-011, R-014 | zwei Kommentare in `export_directory.rs` und `main.rs` berichtigt, kein Code | `cargo test`, Clippy | — |
| `ffab4fa7` | R-017, Regression aus `cfee417a` und `e07ca2e6` | `privacy/engine.js`: zusätzliche Schreibweisen tragen den eingeführten Namen der Person als Identität. Vorher fehlte die Person in der vertraulichen Zuordnung, sobald eine dieser Schreibweisen im Dokument stand. | `tests/test-privacy-name-variants.js` (10 Fälle), Fall „every spelling of one person …“; schlägt am Stand `d5992265` fehl. Im nativen Lauf gefunden und danach dort bestätigt. | Gemeinsamer Kern, auch Cowork. |

Nach der Übergabe (Einzelheiten in BEFUNDE.md, „R-027 · Umsetzung und
Gegenprüfungen“):

| Commit | Befund | Betroffene Pfade und Verhalten | Test / Ergebnis | Auswirkungen auf weitere Plattformen |
| --- | --- | --- | --- | --- |
| `283e6ed9` | R-027, A-018 bis A-020 | `privacy/base.js`: Muster für ein Zugangsdaten-Label mitten in der Zeile. `privacy/structured.js`: eigener Detektor und `findInlineCredentialSpans`, getrennt von der gewöhnlichen Suche. `gateway/privacy-text-operation.js`: das Wort hinter dem Label wird nach dem Kern ersetzt, wenn es zu keinem offenen Befund gehört und die Prüfung danach dieselben offenen Entscheidungen ergibt. `privacy/engine.js` ist unverändert. Dokumentiert in `docs/canonical/STANDALONE_SECURITY_MODEL.md`, `docs/FORMAT_COVERAGE_MATRIX.md`, `docs/TESTING.md`. | `tests/test-privacy-inline-credentials.js` (7 Fälle mit den Gegenfällen der vier Gegenprüfungen); `tests/test-pii-regression.js` (164 Fälle); Differenzlauf | Gemeinsamer Kern, auch Cowork. Policy-Fingerprint ändert sich. |
| `ebe526ec` | R-027 | `docs/canonical/STANDALONE_SECURITY_MODEL.md`: drei Folgen der Regel, die die fünfte Gegenprüfung gezeigt hat (das Wort reicht bis zum nächsten Leerraum; einzelne bisher gestoppte Dokumente laufen durch; die Prüfung läuft für solche Dokumente zweimal). Kein Code. | `npm run test:docs` und die beiden Dokumenttests | — |

Am 24.11. auf Auftrag (Einzelheiten in BEFUNDE.md, „R-028 bis R-030 ·
Umsetzung, Gegenprüfung und nativer Nachweis“):

| Commit | Befund | Betroffene Pfade und Verhalten | Test / Ergebnis | Auswirkungen auf weitere Plattformen |
| --- | --- | --- | --- | --- |
| `dbf98cbf` | R-029, A-021, A-022 | `tests/manual/standalone-native-windows-launch.ps1`: eine Profilregel (Ordner oder genau sein Unterordner `EBWebView`) für Netzwerkbeobachtung und Abbau; die Ursache eines nicht zuordenbaren Endpunkts wird festgehalten und im `finally` ausgegeben; `udp_processes` immer als Liste; der Abbau nennt seine Wartezeit. `docs/TESTING.md` beschreibt Regel und Zeilen. Kein Produktcode. | `tests/test-native-smoke-integrity.js` (drei neue oder erweiterte Fälle), Vertragsmodus 55 Gruppen; 14 von 14 Läufen gegen das Paket | Nur Windows. Der Abbau ist dadurch auch im Release-Workflow und in `scripts/run-pkg-04.ps1` erstmals wirksam; dort nicht ausgeführt. |
| `b11a6131`, `0b99529c` | R-030 | `tests/manual/measure-standalone-native-windows.ps1`: wertet nur die JSON-Zeile aus; eine Zeile der App auf dem Fehlerkanal beendet die Messung nicht mehr; `observed_udp_processes` immer als Liste. Kein Produktcode. | ein Fall in `tests/test-native-smoke-integrity.js` mit echter Zeilenfolge und Fehlerkanal; Messung über zehn Starts | Nur Windows. |
| `b71439b2` | R-028, A-023, A-024 | `tauri-contract/src/private_namespace.rs`: Freigabekonflikt gilt als Belegung; begrenztes Warten vor dem Anlegen. `tauri-contract/src/main.rs`: `STANDALONE_DATA_ROOT_BUSY` an den vier Stellen vor dem Start des Core; ein solcher Versuch zählt nicht gegen die 16 Startversuche. `frontend/workspace.js`: Meldung und Statustext. `docs/canonical/STANDALONE_SECURITY_MODEL.md`: neuer Abschnitt. Freigabe und Zugriffsrechte der Ordnerkette sind unverändert. | sieben Rust-Tests, `tests/test-standalone-desktop-contract.js` (ein Fall), `tests/test-standalone-workspace.js` (drei Fälle); Mutationsprobe; nativer Lauf mit Halterprozess | Nur Windows: `private_namespace` gibt es nur dort. Der neue Code steht in der gemeinsamen Oberfläche, entsteht auf macOS aber nicht. macOS nicht übersetzt. |

Danach, ebenfalls am 24.11. auf Auftrag (BEFUNDE.md, „R-031 · Umsetzung und
Gegenprüfung“):

| Commit | Befund | Betroffene Pfade und Verhalten | Test / Ergebnis | Auswirkungen auf weitere Plattformen |
| --- | --- | --- | --- | --- |
| `1c3f36af` | R-031, A-027 | `tests/manual/standalone-native-windows-launch.ps1`: `-AssertNoOutbound` beobachtet ab dem Prozessstart die TCP-Tabellen des Betriebssystems für den Prozessbaum, mit Positivkontrolle über IPv4, IPv6 und einen Kindprozess. `tests/manual/measure-standalone-native-windows.ps1` reicht den Schalter und `-AssertReviewWindow` durch. `docs/TESTING.md`. Kein Produktcode. | `tests/test-native-smoke-integrity.js` (zwei neue Fälle, einer erweitert); Vertragsmodi mit 66 Gruppen und `-ValidateOutboundOnly`; Probe gegen neues und bisheriges Paket | Nur Windows. |
| `e881cc9c`, `0f35696e` | R-031 | `.github/workflows/release-evidence.yml`: Der Windows-Standalone-Job ruft die Startprobe zusätzlich mit `-AssertNoOutbound` auf. `tests/manual/standalone-native-windows-launch.ps1`: Die IPv6-Positivkontrolle entfällt nur auf einem Host ohne IPv6; der Evidenzsatz nennt das. Kein Produktcode. | `tests/test-runtime-release-path.mjs` hält den Schalter im Workflow fest; `tests/test-native-smoke-integrity.js`; Probe lokal mit den Schaltern des Workflows | Nur Windows. Der Workflow ist nicht ausgeführt worden. `scripts/run-pkg-04.ps1` ruft die Probe seit `cebc39a0` ebenfalls mit dem Schalter auf. |
| `56d7c744` | R-031, A-025, A-026 | `tauri-contract/tauri.conf.json` (`additionalBrowserArgs` des Hauptfensters) und `tauri-contract/src/main.rs` (`WEBVIEW2_BROWSER_ARGS` für das Prüffenster): WebView2 startet ohne Hintergrundverkehr, Komponenten-Update, Proxy, QUIC und fremde Namensauflösung. `docs/canonical/STANDALONE_SECURITY_MODEL.md` beschreibt Schalter, Rest und Grenzen. | `tests/test-standalone-desktop-contract.js` (ein Fall, hält die genaue Zeichenkette für beide Fenster fest); Rust-Tests und Clippy; zehn Minuten Messung, Probe, Bedienung | Der Wert steht in der gemeinsamen Konfiguration, wirkt aber nur unter Windows; macOS nutzt WKWebView und ist nicht gemessen. Build-Fingerprint ändert sich. |

Nacharbeit am 24.11. auf Auftrag (BEFUNDE.md, „Nacharbeit nach R-031“):

| Commit | Befund | Betroffene Pfade und Verhalten | Test / Ergebnis | Auswirkungen auf weitere Plattformen |
| --- | --- | --- | --- | --- |
| `cebc39a0` | R-031 | `scripts/run-pkg-04.ps1`: Das lokale Freigabeskript ruft die Startprobe zusätzlich mit `-AssertNoOutbound` auf. Kein Produktcode. | `tests/test-standalone-package.js` hält den Schalter fest. Das Skript selbst ist nicht ausgeführt worden. | Nur Windows. |
| `907efc14`, `8c452ac4`, `1126dc36`, `e66bab8f` | R-025, A-030, A-031 | `frontend/review.js`, `workspace.js`, `document-review.js`, `workflow-presentation.js`: Jeder Zähltext entscheidet über die Einzahl oder nutzt `counted`; wo die Einzahl einen anderen Satzbau braucht, steht ein eigener Satz. Nur Texte, kein Ablauf. | `tests/test-standalone-workspace.js` (519, darunter der Wächter über die vier Dateien: 71 Stellen am Stand vor R-025), `tests/test-standalone-review-frontend.js` (74), `tests/test-workflow-presentation.js` (55), `tests/test-standalone-document-review-frontend.js` (308, darunter die Zählsätze für 0, 1 und 2); zehn Testfälle hielten falsche Formen fest und sind berichtigt; vier zurückgedrehte Korrekturen werden vom Wächter gemeldet; nativer Lauf | Nur Standalone, alle Ziele; kein WKWebView-Nachweis. Build-Fingerprint ändert sich. Die alte Oberfläche `app.js` blieb dabei unverändert (seit `1d908311` entfernt). |
| `1db8c744`, `98b426dd` | R-031, A-028 | `tests/manual/standalone-native-windows-launch.ps1`: Die Positivkontrolle läuft zusätzlich über den Hintergrundthread der Beobachtung (`…_OBSERVER_WORKER_INVALID`) und verlangt, dass nach dem Stopp nichts mehr abtastet; die IPv6-Tabelle bleibt nur dort ungelesen, wo es kein IPv6 gibt und sie nicht lesbar ist. `tests/manual/measure-standalone-native-windows.ps1`: `review_window_asserted` in der Zusammenfassung. `docs/TESTING.md`. Kein Produktcode. | `tests/test-native-smoke-integrity.js` (83); sieben von neun verfälschten Kopien der Probe abgelehnt; Probe am Paket des Endstands | Nur Windows. Der Zweig für Hosts ohne IPv6 ist nicht ausgeführt. |
| `05efbad8`, `4c98d621` | R-028 | `tests/test-standalone-desktop-contract.js`: gemeinsames Wartebudget, kein Warten nach dem Anlegen, Bindung der zurückgegebenen Generation. Nur Test. | 41 Fälle | — |
| `7eefdcd4` | R-028, R-031 | `docs/canonical/STANDALONE_SECURITY_MODEL.md`: Herkunft der Aussage zum UDP-Socket; ein nach dem Anlegen gescheiterter Start hinterlässt einen leeren Datenroot. Kein Code. | `npm run test:docs` | — |

Am 25.11. auf Entscheidung des Anwenders (BEFUNDE.md, „R-032 · Umsetzung,
Gegenprüfungen und nativer Nachweis“):

| Commit | Befund | Betroffene Pfade und Verhalten | Test / Ergebnis | Auswirkungen auf weitere Plattformen |
| --- | --- | --- | --- | --- |
| `5f670a20` | R-032, A-029, A-033, A-034 | `tauri-contract/src/close_prompt.rs` (neu), `main.rs` (`request_native_close`, drei Befehle), `ipc_transport.rs` (`ExitGate::begun`), `capabilities/main.json`, `permissions/commands.toml`, `gen/schemas/*`: Die Hülle reicht das Schließen des Hauptfensters an die Oberfläche weiter und schließt ohne Antwort nach zwei Sekunden wie bisher. `frontend/workspace.js`, `workspace.html`, `workspace.css`: Rückfrage, Pausieren über `pause_batch`, Schließen nach der Pause. `docs/canonical/DECISIONS.md` (Präzisierung DS-110), `PRODUCT.md`, `STANDALONE_ARCHITECTURE.md`, `STANDALONE_SECURITY_MODEL.md`, `BACKLOG.md` (BL-010.14). | fünf Rust-Tests, `tests/test-standalone-workspace.js`, `tests/test-standalone-desktop-contract.js`, `tests/test-standalone-linux-sandbox-workflow.js`; `cargo test`, Clippy | Der Rust-Code hat keine plattformabhängigen Zweige; übersetzt und bedient ist nur Windows. Beenden über das App-Menü unter macOS geht nicht über die Rückfrage. Der gemeinsame Core und Cowork sind unverändert. Build-Fingerprint ändert sich. |
| `2ce74b9f` | R-032, A-032 | `frontend/workspace.js`: Nach jedem Befehl, der Arbeit startet oder fortsetzt, gilt der Stand als unbekannt, bis ein danach begonnener Status gelesen ist; eine gesetzte Pause zählt sofort. Dokumente nachgezogen. | `tests/test-standalone-workspace.js` (534, darunter 15 Abläufe der Rückfrage); 42 Verfälschungen erkannt; nativer Lauf am Paket `721512f0…` | Nur Standalone, alle Ziele; nur unter Windows bedient. |

Runde vom 25.11. nachmittags (BEFUNDE.md, „Runde vom 25.11. nachmittags“ und die Abschnitte zu R-033):

| Commit | Befund | Betroffene Pfade und Verhalten | Test / Ergebnis | Auswirkungen auf weitere Plattformen |
| --- | --- | --- | --- | --- |
| `d41a042b`, `34de4509` | R-032 | `frontend/workspace.js`: Die Rückfrage beim Schließen bleibt bestehen, solange eine Antwort der geführten Prüfung unterwegs ist oder die Verbindung zum Core fehlt; eine Antwort wird unmittelbar vor ihrem Versand gezählt (`workBegins`, `workReturns`). | `tests/test-standalone-workspace.js` | Nur Standalone, alle Ziele; nur unter Windows bedient. |
| `49add216`, `b755e208` | R-013 | `tauri-contract/src/diagnostic_bundle.rs`, `export_directory.rs`: Das Diagnosepaket listet bis zu 2 048 statt 128 Einträge des Protokollordners; ein Test hält die Grenze fest. | Rust-Tests | Rust; nur für Windows übersetzt und getestet. |
| `52dee47c` | R-023 | `tauri-contract/Cargo.lock`: `url` 2.5.9 und `cookie` 0.18.3. | `cargo test`, Paketbau | Alle Ziele; nur für Windows übersetzt. |
| `fc10973e`, `927fb3bd` | R-023 | `scripts/audit-standalone-dependencies.mjs`, `docs/TESTING.md`: `npm run audit:standalone` prüft auch die Rust-Crates der Lock-Datei und lehnt einen Bericht ab, der die Lock-Datei nicht beschreibt. | lokal ausgeführt | Kein Bestandteil der Suite. |
| `39f2b3aa`, zurückgenommen in `22c34dcb` | R-003 | `ooxml.js`, `word-content-context.js`: Ausgabe alter Formular-Kontrollkästchen; zurückgenommen, weil das Zeichen die Erkennung eines Namens dahinter verhinderte. | `tests/test-docx-inline-run-content.js` (wieder wie vor dem Versuch) | Am Endstand keine. |
| `405eb370` | R-020 | `tauri-contract/src/main.rs`: Seitenzoom des Hauptfensters unter Windows über WebView2, ohne neue Berechtigung; `docs/canonical/STANDALONE_SECURITY_MODEL.md`. | `tests/test-standalone-desktop-contract.js`; nativ beobachtet | Nur Windows; macOS und Linux offen (Entscheidung). |
| `3ba2b8fb`, Test `997b55bc` | R-033, R-027 | `privacy/base.js`, `entities.js`, `engine.js`, `gateway/privacy-text-operation.js`: Die Regeln für abgekürzte Labels und Titel lesen den Punkt auch in der Schreibweise `\.`; Zugangsdaten in Anführungszeichen werden ganz ersetzt. Dokumente nachgezogen. | `tests/test-privacy-office-markdown-abbreviations.js`, `tests/test-privacy-inline-credentials.js`, `tests/test-sensitive-field-coverage.js` | Gemeinsamer Kern, beide Produkte. |
| `33595449` | R-032 | `docs/canonical/STANDALONE_SECURITY_MODEL.md`: Eine Aufbewahrung von 0 Tagen tritt im Standalone-Paket nicht auf. Kein Code. | `npm run test:docs` | — |

Runden vom 25.11. abends bis zur vierzehnten Übergabe (BEFUNDE.md, Abschnitte zu R-033, „R-019 und R-034 · Frühere Oberfläche entfernt“, „R-035 und R-036 · Umsetzung“ und „Nachprüfung · Geführte Prüfung, native Meldung, offene Punkte des Abgleichs“):

| Commit | Befund | Betroffene Pfade und Verhalten | Test / Ergebnis | Auswirkungen auf weitere Plattformen |
| --- | --- | --- | --- | --- |
| `1c8e971c` | R-033 (b bis d) | `privacy/person-ambiguities.js`: Name hinter einer Rolle, Namensliste unter einem Label, derselbe Name an weiteren Stellen (`ROLE_CUE`, `roleLabelNameSpans`, `labelledNameListSpans`); `gateway/privacy-text-operation.js`; `privacy/base.js` (`Rückruf unter`); `privacy/entities.js` (maskierte Klammer). Dokumente nachgezogen. | `tests/test-privacy-role-labels-and-name-lists.js` (am Endstand 9 Fälle); Differenzläufe | Personenhinweise nur Standalone; Telefonlabel und maskierte Klammer in beiden Produkten. |
| `0bd5e26f` | R-033 | `privacy/structured.js`: `findStructuredSpans` liest Platzhalter ein zweites Mal so, wie die Schlussprüfung sie liest; `gateway/privacy-text-operation.js`. Behebt den Stopp bei `Label Name Nummer`. | derselbe Test; Suchlauf mit 19 440 Fällen | Gemeinsamer Kern, beide Produkte. |
| `8cf5dd93` | R-034 | `frontend/workspace.js`: vier Fehlercodes des Core haben einen eigenen Satz. | `tests/test-standalone-workspace.js` | Nur Standalone, alle Ziele. |
| `1d908311` | R-019 | Entfernt: `frontend/index.html`, `app.js`, `styles.css`, `tests/test-standalone-frontend.js`, `tests/manual/standalone-ui-browser.mjs`. Die Vertragstests lesen die geladenen Skripte; `package.json`, `tests/run-product-suite.js` und vier Dokumente nachgezogen. | Suite mit 366 Dateien; `tests/test-standalone-loaded-frontend-contract.js` (5) | Der eingebettete Ordner ändert sich für alle Ziele; Rust-Quellen unverändert; nur für Windows gebaut. |
| `d474a579` | R-035, R-036 | `frontend/workspace.js`, `workspace.css`: Hinweis auf ein Netzlaufwerk nach der Ordnerwahl; Name und Grund abgelehnter Dateien; fünf weitere Fehlertexte. `docs/canonical/TRACEABILITY.md`. | `tests/test-standalone-workspace.js` (540) | Nur Standalone, alle Ziele; nur für Windows gebaut. |
| `6e10ac80` | R-036 | `frontend/workspace.js`: vier Sätze für einen abgelehnten Prüfstart (`LOCAL_REVIEW_START_MISSING`, `_DENIED`, `_ARCHITECTURE`, `_FAILED`); eine einzelne abgelehnte Datei mit dem Code der Meldung wird nur mit Namen genannt. | `tests/test-standalone-workspace.js` (Tests in `3b85e395`); die zweite Änderung nativ beobachtet | Nur Standalone, alle Ziele; nur für Windows gebaut. |
| `3b85e395` | R-019 | `tests/test-standalone-workspace.js`: acht Tests für Verhalten der geladenen Oberfläche, die keinen eigenen Test hatten; das Testgerüst kann mit einer vom Core gehaltenen Auswahl beginnen und einen Empfänger scheitern lassen. Nur Test. | 548 Tests; 16 von 16 Verfälschungen erkannt | — |
| `8a167b09` | R-038 | `frontend/workspace.js`: Eine mit `AI_EXPORT_CONFLICT` oder `STANDALONE_OPERATION_FAILED` abgelehnte Wahl des Ergebnisordners nennt das Netzlaufwerk als mögliche Ursache. `docs/canonical/PRODUCT.md`, `DECISIONS.md` (Präzisierung DS-080), `CURRENT_STATE.md`, `TRACEABILITY.md`, `docs/ANLEITUNG.md`: Standalone unter Windows nimmt derzeit keinen Ergebnisordner im Netzwerk an. Hülle und Core unverändert. | `tests/test-standalone-workspace.js` (549); beide Meldungen nativ beobachtet | Nur Standalone. Der Text erscheint auf allen Zielen und nennt Windows; macOS nicht geprüft. |
| `8ff4979a` | R-039 | `gateway/standalone-document-control.js`: Die Freigabe der Dokumentkontrolle wartet rund zwei Sekunden statt 185 ms und fragt danach mit derselben Berechtigung bis zu zehn Minuten weiter; der synchrone Weg erhält dieselbe Fortsetzung. `docs/canonical/TRACEABILITY.md`. | `tests/test-standalone-document-control.js` (27; vier neu oder geändert, am alten Code rot); Probe mit echter Betriebssystemsperre alt gegen neu; zwei native Versuche | Core, alle Ziele und beide Produkte laden die Datei; der Weg ist nur in Standalone erreichbar. Nur unter Windows ausgeführt. |
| `e89069eb` | R-037 | `tests/helpers/standalone-packaged-markdown.mjs`, `standalone-packaged-anonymized-ocr.mjs`, `standalone-packaged-ocr-review.mjs`: Die Warteschleife auf den Ergebnisordner lässt auch `STANDALONE_BUSY` zu. Nur Test. `docs/canonical/TRACEABILITY.md`. | Headless-Suite am Endstand | — |
| `2795fa32` | R-041 | `gateway/batch-lock-release.js`: Die Freigabe der Stapelsperre wartet bei belegter Betriebssystemsperre durch 22 Pausen (1 985 ms) statt durch vier (185 ms). `docs/canonical/TRACEABILITY.md`. | `tests/test-batch-epoch-release-busy.js` (21), `tests/test-batch-review-orchestrator.js` (47), `tests/test-native-ownership-epoch-release.js` (280 Prüfungen); Probe mit echter Betriebssystemsperre alt gegen neu | Core, alle Ziele und beide Produkte laden die Datei; belegt meldet die Sperre nur mit nativer Sperre (Standalone unter Windows und macOS). Nur unter Windows ausgeführt. |
| `8399045b` | R-040 | `standalone/application-service.js` (`status`): neues Merkmal `delivering`. `frontend/workspace.js`: Laufkarte, Verlaufszeile und Rückfrage beim Schließen benennen die laufende Bereitstellung; für diesen Lauf keine Reparatur, kein Aufgeben, keine neue Verarbeitung. `docs/canonical/TRACEABILITY.md`. | `tests/test-standalone.js` (92, einer neu), `tests/test-standalone-workspace.js` (552, drei neu); fünf native Läufe | Nur Standalone, alle Ziele. Nur unter Windows ausgeführt. |
| `8369f727` | R-040 | `frontend/workspace.js`: Die Verlaufszeile bietet die Reparatur auch dann nicht an, wenn der letzte Status den Lauf noch in Verarbeitung sah. | `tests/test-standalone-workspace.js` (552; der Test der Verlaufszeile ist erweitert); ein nativer Lauf | Nur Standalone, alle Ziele. Nur unter Windows ausgeführt. |
| `ad621ae6` | R-042 | `gateway/batch-progress.js` (`publicProgress`): Die Pausenmarke wird nur noch gelesen, solange der Stapel nicht vollständig entschieden ist. `docs/canonical/TRACEABILITY.md`. | `tests/test-standalone-pause-control.js` (32, zwei neu, der zweite aus `32536bd2`); native Sperrprüfung der Pause; drei native Läufe | Core, beide Produkte laden die Datei; die Stelle wirkt nur für Standalone-Stapel. Nur unter Windows ausgeführt. |
| `1b4382c7` | R-042 | `standalone/application-service.js` (`observeIntakePending`): Die Statusabfrage liest die Reservierung der Dateiannahme nicht, solange ein Stapel verarbeitet wird, und wiederholt sonst einen abgelehnten Zugriff bis zu einer halben Sekunde. `docs/canonical/TRACEABILITY.md`. | `tests/test-standalone.js` (93, einer neu, erweitert in `32536bd2`); zwei native Läufe, ein Vergleichslauf am alten Paket | Nur Standalone, alle Ziele; belegt meldet die Sperre nur mit nativer Sperre (Windows und macOS). Nur unter Windows ausgeführt. |
| `32536bd2`, `d6d24ce4` | R-042 | Nur Tests und `docs/canonical/TRACEABILITY.md`, nach der unabhängigen Gegenprüfung: Die Tests vergleichen den ganzen Ausgang mit und ohne die beiden ausgelassenen Lesevorgänge; das Dokument sagt genau, was eine beschädigte Pausenmarke weiter sperrt und was weiterhin scheitert. Kein Produktcode. | die beiden Testdateien selbst | — |
| `7022bede` | R-042 | `gateway/batch-terminal-evidence.js` (`captureIdentities`, `capturedResolver`, `createBoundRecord`, `existingIdentitiesRemainStable`), `gateway/batch-delivery.js` (`finishLocalDelivery`), `gateway/batch-executor-runner.js` (Ende von `runLocalBatchExecutor`, `boundContentAnonymization`): Für Anonymisierungsstapel mit Inhaltsoptionen wird am Laufende jedes Ergebnis dreimal statt siebenmal gelesen. `docs/canonical/TRACEABILITY.md`. | `tests/test-batch-terminal-evidence.js` (19, vier neu, der vierte aus `df160cf3`), `tests/test-batch-delivery.js` (24, einer neu), `tests/test-batch-executor-runner.js` (16, einer neu); vier native Sperrprüfungen; sieben Läufe (zwei mit 40, zwei mit 80, drei mit 200 Dateien) und ein Neustart, ein Vergleichslauf am alten Paket; Abschlussnachweise alt gegen neu verglichen | Core; die drei Dateien lädt auch das Plugin, die geänderten Stellen wirken nur für Standalone-Stapel. Nur unter Windows ausgeführt. |
| `df160cf3`, `c8d51618` | R-042 | Nur ein Test und `docs/canonical/TRACEABILITY.md`, nach der unabhängigen Gegenprüfung: Der Test zeigt mit der echten Projektion, dass ein gefälschter, veralteter oder abweichender Nachweis nicht als geprüft gemeldet wird; das Dokument nennt die Zahl der Lesungen genau und sagt, was der Rückbau aufgibt. Kein Produktcode. | die Testdatei selbst | — |

Nicht umgesetzt und begründet (Einzelheiten in BEFUNDE.md, „Entscheidungen je
Befund“):

- **R-032, Rest** – kein harter Abbruch der Arbeitsprozesse und kein
  Eingriff in ihren losgelösten Start: Das gehört zum gemeinsamen Core, und
  ein Abbruch führte in den Absturzpfad. Beenden durch das Betriebssystem
  bleibt deshalb ohne Rückfrage.
- **R-031, Vorgaben des Hosts** – das Produkt entfernt
  `WEBVIEW2_ADDITIONAL_BROWSER_ARGUMENTS` nicht aus seiner Umgebung. Das
  wäre eine eigene Härtung und betrifft auch andere Schalter.
- **R-028, lange Belegung** – nicht behebbar, ohne die Schutzgrenze zu
  ändern; die App nennt jetzt Ursache und Ausweg.
- **R-027, Rest** – mehrwortige Geheimnisse hinter einem Label mitten in der
  Zeile, Labels in Überschriften, Tabellen und Links, `PW`/`Pwd`, Wert in der
  Folgezeile. Jede breitere Fassung hat in der Gegenprüfung Namen freigegeben
  oder Dokumente gestoppt.
- **R-003, Zustand alter Formular-Kontrollkästchen** – liegt im Feldmodell
  des Word-Lesers, nicht im Lauftext; nicht bearbeitet.

- **R-006 (Listen als Tabellen)** – die Tabellenform schützt die erzeugte
  Listennummer vor der Anonymisierung und ist durch einen Test
  festgeschrieben. Eine lesbare Form nur für „Nur umwandeln“ braucht eine
  Darstellungsoption im Konvertervertrag.
- **R-004, Zahlentrennzeichen** – de-DE wäre für englische Dokumente ebenso
  falsch; als feste Schreibweise dokumentiert, Umstellung ist
  Produktentscheidung.
- **R-017, einzelner Nachname ohne Personenkontext im Folgedokument** –
  bewusste Abwägung des Kerns; als Grenze dokumentiert.
- **R-012, öffentlicher Fehlercode** – unverändert, weil Core und Oberfläche
  auf den bekannten Codes aufbauen.
- **R-013, alte Protokolldateien; R-020, Seitenzoom** – nativer Löschcode
  und eine zusätzliche macOS-Berechtigung sind ohne Mac nicht verantwortbar.
- **R-015, R-023 (Rest)** – Freigabe- und Repository-Einstellungen.
- **R-022** – Hypothesen für macOS; nur auf einem Zielgerät zu klären.
- **R-033, Rest** – voller Name in Prosa ohne Hinweisverb, einzelner
  Nachname, Telefonnummer ohne Label, Geburtsname. Der Kern erkennt Namen an
  der Form; jede weitere Regel tauscht Unterredaktion gegen Überredaktion.
  Produktentscheidung.
- **R-038, Ergebnisordner im Netzwerk** – die Ablehnung bleibt nach
  Entscheidung des Anwenders und ist seit `8a167b09` erklärt. Netzordner in
  Standalone zu unterstützen hieße, die Schutzprüfung des Ergebnisordners in
  Hülle und Core zu ändern, mit Tests auf einem echten Netzlaufwerk und auf
  macOS; nicht beauftragt.
- **R-035, Netzlaufwerk nur am UNC-Pfad** – vorbestehendes Verhalten des
  Core; nach Entscheidung des Anwenders vorerst belassen. Durch R-038 neu zu
  bewerten.
- **Vier native Befehle ohne Aufrufer** (`remove_admitted_source`,
  `open_review_window`, `open_local_ledger`, `shutdown`) – sie zu entfernen
  ändert die Hülle für drei Betriebssysteme; eigene Entscheidung.
- **Tests der geladenen Oberfläche** – 29 der 52 Verhalten aus dem Abgleich
  sind nur zum Teil geprüft (ABGLEICH-ALTE-OBERFLAECHE.md); nicht
  nachgezogen.
- **R-043** – Offene Laufdetails eines laufenden großen
  Anonymisierungslaufs bremsen ihn auf rund die halbe Geschwindigkeit und
  können ihn stoppen, in der Verarbeitung oder in der Bereitstellung
  (Punkt 21). Nichts geändert. Der kleinste Eingriff wäre, den
  Ergebnisstatus eines noch laufenden Laufs nicht bei jedem Neuaufbau des
  Verlaufs neu zu laden. Entscheidung.
- **R-042, Rest** – Seit Stufe 1 (Punkt 21) liest das Laufende jedes
  Ergebnis dreimal statt siebenmal. Die Betriebssystemsperre bleibt dort
  trotzdem am Stück belegt, bei 200 Dateien 94 Sekunden und weitere 34 in
  der Bereitstellung. Eine Statusabfrage kann am Beginn der Strecke weiter
  scheitern; nach Pause und Fortsetzen scheitern in der Bereitstellung
  vier kurze. Stufe 2 der Entscheidungsvorlage (ein gebündelter Durchgang,
  Punkt 20) ist nicht umgesetzt. Entscheidung.
- **R-040, Rest** – Der Core weiß nicht, zu welchem Lauf ein lebender
  Arbeitsprozess gehört, und kennt nach einem Neustart der App keinen
  mehr. In beiden Fällen kann die Anzeige der Bereitstellung fehlen oder
  einem anderen Lauf mit offener Bereitstellung gelten. Nicht nachgestellt.
- **R-041, Rest** – Ist die Betriebssystemsperre länger als rund zwei
  Sekunden am Stück belegt, stoppt der Lauf weiterhin und muss fortgesetzt
  werden.
- **R-039, Rest** – „Ergebnisordner öffnen“ antwortet während eines anderen
  Laufs weiterhin oft mit „Bitte warten“. Entscheidung.
- **Rückmeldung nach erfolgreichem Öffnen** – die Arbeitsfläche meldet nur
  Fehler; keine dokumentierte Anforderung gefunden, Entscheidung.
- **R-033, Vergabe der 500 weiteren Stellen** – in der Reihenfolge der
  Namen; eine gleichmäßige Verteilung wäre eine Änderung am Datenschutzkern
  mit eigenem Vergleichslauf und ist nicht beauftragt.
- **Erledigt, früher hier geführt: R-019, Tests der alten Oberfläche** – am
  25.11. nachts auf Entscheidung des Anwenders mit der Oberfläche entfernt
  (`1d908311`).

## Tests und Nachweise

Alle Läufe auf Windows 11 x64 mit Node 22.23.2. Logs liegen lokal. Die
ersten Zeilen gelten dem Endstand `c8d51618`, die nächsten der
zweiundzwanzigsten Übergabe (Messung ohne Änderung am Produkt) und dem Stand
`d6d24ce4` der einundzwanzigsten, dann der zwanzigsten
Übergabe (Messung ohne Änderung am Produkt) und dem Stand `8369f727` der
neunzehnten, dann der achtzehnten
Übergabe (Prüfung ohne Änderung am Produkt) und dem Stand `e89069eb` der
siebzehnten, die folgenden halten die
früheren Stände fest. Die elfte und die zwölfte Übergabe haben denselben
Produktstand (`1d908311`); die zwölfte hat nur den Bericht ergänzt.

| Bereich | Exakter Befehl und Teststand | Umgebung und Architektur | Ergebnis und Exitcode | Beobachtung |
| --- | --- | --- | --- | --- |
| Headless, Endstand | `npm run test:product:headless` auf `c8d51618` | Windows x64 | `PASS`, 0 | „Product headless suite passed (366 headless files, no native GUI executed).“ 18:12 bis 19:03 Uhr am 28.11., im ersten vollständigen Lauf auf diesem Stand. Einen Start eine halbe Minute davor habe ich angehalten, weil er mit Node 24 statt Node 22.23.2 lief. Auf `7022bede` und `df160cf3` ist die Suite nicht gelaufen. |
| Rust / Clippy, Endstand | nicht erneut ausgeführt | — | — | Rust-Quellen sind seit `927fb3bd` unverändert; zuletzt am Stand `1d908311` ausgeführt (339 bestanden). Der Release-Build mit `--locked` ist für das Paket dieser Runde neu gelaufen. |
| Datenschutzkern und Konverter, Endstand | nicht erneut ausgeführt | — | — | Im Core sind seit `d6d24ce4` nur `gateway/batch-terminal-evidence.js`, `gateway/batch-delivery.js` und `gateway/batch-executor-runner.js` geändert (`git diff --stat d6d24ce4 c8d51618 -- plugins native apps`); Datenschutzkern und Konverter sind unverändert. Statt eines Vergleichslaufs am Kern: Abschlussnachweise alt gegen neu aus drei nativen Läufen verglichen, inhaltlich gleich. |
| Gezielt, Endstand | `tests/test-batch-terminal-evidence.js` (19, vier neu), `tests/test-batch-delivery.js` (24, einer neu), `tests/test-batch-executor-runner.js` (16, einer neu), `tests/test-batch-local-delivery-diagnostics.js` (19), `tests/test-batch-evidence.js` (20), `tests/test-standalone-anonymized-artifact.js` (38), `tests/test-batch-recovery.js` (36), `tests/test-batch-processing-composition.js` (14), `tests/test-batch-executor-boundaries.js` (23), `tests/test-standalone-continuation.js` (30), `tests/test-batch-session.js` (72), `tests/test-batch-item-processor.js` (27), `tests/test-batch-processing-orchestrator.js` (15), `tests/test-batch-review-orchestrator.js` (47), `tests/test-standalone.js` (93), `tests/test-standalone-history.js`, `tests/test-standalone-sidecar.js`, `tests/test-batch-user-status.js` (11), `tests/test-batch-result-projection.js` (6), `tests/test-markdown-batch-export.js` (22), `tests/test-test-path-separation.js` (18) | Windows x64 | je `PASS`, 0 | Fünf der sechs neuen Tests schlagen am Code von `442daf79` fehl; der sechste (abschließende Projektion) besteht an beiden Ständen und hält die Eigenschaft fest, auf die sich der Rückbau stützt. `tests/test-batch-local-delivery-diagnostics.js` brauchte die neue Abhängigkeit `core/content-options` in seiner Liste erlaubter Module. |
| Native Sperrprüfungen, Endstand | `node tests/test-native-ownership-guard.js <build-manifest>`, `tests/test-native-ownership-integration.js`, `tests/test-native-ownership-epoch-release.js`, `tests/test-native-standalone-pause-control.js` (dieselbe Angabe) | Windows x64, lokal gebaute Sperre `6d851daf…` | je `PASS`, 0 | 114, 261 und 280 Prüfungen; die Pausenprüfung mit 25 Proben. Am Stand `7022bede` ausgeführt; die beiden späteren Commits ändern nur einen Test und ein Dokument. Die Profile `native-lease-finish` und `native-processing-admission` nicht ausgeführt; ihr Code ist unverändert. |
| Dokumentation, Endstand | `npm run test:docs` auf `c8d51618` | Windows x64 | `PASS`, 0 | Fünf Testdateien bestanden (31, 3, 6, 5 und 3 Tests); nach dem Berichtscommit wiederholt. |
| Windows x64 Paket, Endstand | `node scripts/prepare-standalone-runtime.mjs`, `cargo build --release --locked`, `node scripts/build-standalone-package.mjs`, `node scripts/verify-standalone-package.mjs`, `node tests/test-standalone-package-smoke.mjs` auf `7022bede` | Windows x64 | je `PASS`, 0 | Die Commits `df160cf3` und `c8d51618` ändern nur einen Test und ein Dokument; der Build-Fingerprint ist derselbe. Paket `b8f7b0711c33249674e7bf18e0b467016f2816749464f5ce1e49145102954ba1`, 113 622 136 Bytes, 1 203 Einträge, Build `53e79e2a`. |
| Windows x64 Start mit Außenverbindungsprüfung, Endstand | `tests/manual/standalone-native-windows-launch.ps1 -Archive … -AssertReviewWindow -AssertWorkspace -AssertNoListeners -AssertNoOutbound -EmitEvidence` gegen das Paket `b8f7b071…` | Windows x64, isoliertes Profil | `PASS`, 0 | Start 1 701 ms; 76 652 ms beobachtet, 4 848 Stichproben, 0 Verbindungen, 0 TCP-Listener, 0 UDP-Endpunkte, 10 Prozesse. |
| Windows x64 Oberfläche, Endstand | eigene Mess- und Startskripte, Bedienung per Windows-UI-Automation; sieben Läufe (zwei mit 40, zwei mit 80, drei mit 200 Dateien) und ein Neustart am Paket `b8f7b071…`, ein Vergleichslauf am alten Paket `5bbfbb21…` | Windows x64, isoliertes Profil | beobachtet, keine Abnahme | siehe „Runde zu R-042, Stufe 1, und R-043“ unter dem nativen Lauf. |
| Cowork-Plugin, Endstand | `npm run build`, `npm run test:plugin-zip`, `npm run validate:claude-local` | Windows x64 | je `PASS`, 0 | Ausgeführt auf `6fee3798` (Stand `c8d51618`, dazu nur der Bericht). Plugin-ZIP 319 Einträge, SHA-256 `dc83672f…`. Der Bau verlangt einen sauberen Arbeitsbaum und lief deshalb nach dem Berichtscommit. Die drei geänderten Dateien unter `gateway/` gehören auch zum Plugin; die geänderten Stellen wirken nur für Standalone-Stapel mit Inhaltsoptionen. |
| `git diff --check`, Endstand | `git diff --check 442daf79 HEAD` und `git diff --cached --check` für den Bericht | — | `PASS`, keine Ausgabe | — |
| Windows x64 Oberfläche, zweiundzwanzigste Übergabe | eigenes Messskript, Bedienung per Windows-UI-Automation, Paket `5bbfbb21…` (Build `2b410083`); zwei Läufe „Anonymisieren“ mit 40 und 200 erfundenen Textdateien, der zweite mit Sperrprobe und Aufzeichnung der Dateinamen | Windows x64, isoliertes Profil | beobachtet, keine Abnahme | siehe „Messläufe zur Entscheidungsvorlage“ unter dem nativen Lauf; 40 von 40 und 200 von 200. |
| Nachmessung und Prototyp zum Laufende | eigenes Skript mit dem Produktcode von `d6d24ce4` und der echten Betriebssystemsperre, auf den fertigen Testprofilen beider Läufe; der Prototyp ändert den Quelltext nur im Speicher | Windows x64, lokal gebaute Sperre `6d851daf…` | Messung, kein Test | Ein Durchgang wie ausgeliefert 7 677 ms (40 Ergebnisse) und 38 670 ms (200); Prototyp mit einer Dokumentkontrolle und einem Laufverzeichnis 1 142 und 5 407 ms; dieselbe Erwartung für alle Ergebnisse. |
| Dokumentation, zweiundzwanzigste Übergabe | `npm run test:docs` am Arbeitsstand mit diesem Bericht | Windows x64 | `PASS`, 0 | Fünf Testdateien bestanden (31, 3, 6, 5 und 3 Tests). |
| `git diff --check`, zweiundzwanzigste Übergabe | `git diff --check ea7711ee` und `git diff --cached --check` | — | ohne Meldung, 0 | Nur `tasks/rc178-claude-review/` ist geändert. |
| Headless, Rust, Paket, Cowork-Plugin, zweiundzwanzigste Übergabe | nicht erneut ausgeführt | — | — | Am Produkt ist seit `d6d24ce4` nichts geändert; es gelten die Zeilen des Endstands darunter. |
| Headless, Stand der einundzwanzigsten Übergabe | `npm run test:product:headless` auf `d6d24ce4` | Windows x64 | `PASS`, 0 | „Product headless suite passed (366 headless files, no native GUI executed).“ 11:54 bis 12:44 Uhr am 28.11., im ersten Lauf auf diesem Stand. Am Stand `ad621ae6` zuvor ebenfalls bestanden (09:41 bis 10:35 Uhr). Einen Lauf auf `1b4382c7` habe ich nach sechs Minuten angehalten, um die Nachbesserungen aus der Gegenprüfung einzutragen. |
| Rust / Clippy, Stand der einundzwanzigsten Übergabe | nicht erneut ausgeführt | — | — | Rust-Quellen sind seit `927fb3bd` unverändert; zuletzt am Stand `1d908311` ausgeführt (339 bestanden). Der Release-Build mit `--locked` ist für beide Pakete dieser Runde neu gelaufen. |
| Datenschutzkern und Konverter, Stand der einundzwanzigsten Übergabe | nicht erneut ausgeführt | — | — | Im Core sind seit `8369f727` nur `gateway/batch-progress.js` und `standalone/application-service.js` geändert (`git diff --stat 8369f727 d6d24ce4 -- plugins native`); Datenschutzkern und Konverter sind unverändert. |
| Gezielt, Stand der einundzwanzigsten Übergabe | `tests/test-standalone.js` (93, einer neu), `tests/test-standalone-pause-control.js` (32, zwei neu), `tests/test-batch-intake-reservation.js` (5), `tests/test-standalone-history.js`, `tests/test-standalone-continuation.js` (30), `tests/test-standalone-sidecar.js`, `tests/test-standalone-desktop-contract.js` (43), `tests/test-batch-processing-composition.js` (14), `tests/test-test-path-separation.js` (18); am Stand `ad621ae6` außerdem `tests/test-batch-local-delivery-diagnostics.js` (19), `tests/test-batch-user-status.js` (11), `tests/test-batch-result-projection.js` (6), `tests/test-batch-review-state.js` (8), `tests/test-batch-continuation.js` (12), `tests/test-batch-recovery.js` (36), `tests/test-batch-delivery.js` (23), `tests/test-batch-terminal-evidence.js` (15) | Windows x64 | je `PASS`, 0 | Der neue Test der Pausenmarke schlägt am Code von `d74f19f7` fehl (30 bestanden, einer nicht); der neue Test der Annahme braucht eine Funktion, die es vor `1b4382c7` nicht gibt. Die Zahlen gelten für `d6d24ce4`. |
| Native Sperrprüfungen, Stand der einundzwanzigsten Übergabe | `node tests/test-native-ownership-guard.js <build-manifest>`, `tests/test-native-ownership-integration.js`, `tests/test-native-ownership-epoch-release.js`, `tests/test-native-standalone-pause-control.js` (dieselbe Angabe) | Windows x64, lokal gebaute Sperre `6d851daf…` | je `PASS`, 0 | 114, 261 und 280 Prüfungen; die Pausenprüfung mit 25 Proben. An beiden Ständen dieser Runde ausgeführt. Die Profile `native-lease-finish` und `native-processing-admission` nicht ausgeführt; ihr Code ist unverändert. |
| Dokumentation, Stand der einundzwanzigsten Übergabe | `npm run test:docs` auf `d6d24ce4` | Windows x64 | `PASS`, 0 | Fünf Testdateien bestanden (31, 3, 6, 5 und 3 Tests); nach dem Berichtscommit wiederholt. |
| Windows x64 Paket, Stand der einundzwanzigsten Übergabe | `node scripts/prepare-standalone-runtime.mjs`, `cargo build --release --locked`, `node scripts/build-standalone-package.mjs`, `node scripts/verify-standalone-package.mjs`, `node tests/test-standalone-package-smoke.mjs` auf `1b4382c7` | Windows x64 | je `PASS`, 0 | Die Commits `32536bd2` und `d6d24ce4` ändern nur Tests und ein Dokument; der Build-Fingerprint ist derselbe. Paket `5bbfbb2113d99409661914412c67c03384454417a5009b1c606ef45f40f50a37`, 113 621 282 Bytes, 1 203 Einträge, Build `2b410083`. Davor am Stand `ad621ae6` dasselbe mit Paket `d25c6394…` (Build `aeff9d48`), ebenfalls `PASS`. |
| Windows x64 Start mit Außenverbindungsprüfung, Stand der einundzwanzigsten Übergabe | `tests/manual/standalone-native-windows-launch.ps1 -Archive … -AssertReviewWindow -AssertWorkspace -AssertNoListeners -AssertNoOutbound -EmitEvidence` gegen das Paket `5bbfbb21…` | Windows x64, isoliertes Profil | `PASS`, 0 | Start 1 717 ms; 76 648 ms beobachtet, 3 983 Stichproben, 0 Lesefehler, IPv6-Kontrolle, 0 Verbindungen, 0 Loopback-Versuche, 0 TCP-Listener, 0 UDP-Endpunkte, 10 Prozesse. |
| Windows x64 Oberfläche, Stand der einundzwanzigsten Übergabe | eigene Mess- und Startskripte, Bedienung per Windows-UI-Automation; drei Läufe am Paket `d25c6394…`, zwei am Paket `5bbfbb21…`, ein Vergleichslauf am alten Paket `aa93cefb…` | Windows x64, isoliertes Profil | beobachtet, keine Abnahme | siehe „Runde zu R-042, Schritt 1“ unter dem nativen Lauf. |
| Cowork-Plugin, Stand der einundzwanzigsten Übergabe | `npm run build`, `npm run test:plugin-zip`, `npm run validate:claude-local` | Windows x64 | je `PASS`, 0 | Ausgeführt auf `7fd07cd0` (Stand `d6d24ce4`, dazu nur der Bericht). Plugin-ZIP 319 Einträge, SHA-256 `f70b364d…`. Der Bau verlangt einen sauberen Arbeitsbaum und lief deshalb nach dem Berichtscommit. Die geänderte Datei `gateway/batch-progress.js` gehört auch zum Plugin; die geänderte Stelle wirkt nur für Standalone-Stapel. `standalone/application-service.js` ist im Plugin-ZIP nicht enthalten. |
| `git diff --check`, Stand der einundzwanzigsten Übergabe | `git diff --check d74f19f7 HEAD` und `git diff --cached --check` für den Bericht | — | `PASS`, keine Ausgabe | — |
| Windows x64 Oberfläche, zwanzigste Übergabe | eigenes Messskript, Bedienung per Windows-UI-Automation, Paket `aa93cefb…` (Build `d5e7df68`); ein Lauf „Anonymisieren“ mit 40 erfundenen Textdateien, daneben Aufzeichnung der Dateinamen und Sperrprobe | Windows x64, isoliertes Profil | beobachtet, keine Abnahme | siehe „Messlauf zu R-042“ unter dem nativen Lauf; 40 von 40 Ergebnissen. |
| Nachmessung und Modell zu R-042 | eigene Skripte mit dem Produktcode von `8369f727` und der echten Betriebssystemsperre, auf dem fertigen Testprofil des Messlaufs | Windows x64, lokal gebaute Sperre `6d851daf…` | Messung, kein Test | Ein Prüfdurchgang über 40 Ergebnisse 7 716 ms. Statuspfad bei belegter Sperre: wie ausgeliefert `OWNERSHIP_GUARD_BUSY` nach 5 077 ms; mit der vorgeschlagenen Änderung (nur im Speicher) 166 ms. |
| Dokumentation, zwanzigste Übergabe | `npm run test:docs` am Arbeitsstand mit diesem Bericht | Windows x64 | `PASS`, 0 | Fünf Testdateien bestanden (31, 3, 6, 5 und 3 Tests). |
| `git diff --check`, zwanzigste Übergabe | `git diff --check 885a9010` und `git diff --cached --check` | — | ohne Meldung, 0 | Nur `tasks/rc178-claude-review/` ist geändert. |
| Headless, Rust, Paket, Cowork-Plugin, zwanzigste Übergabe | nicht erneut ausgeführt | — | — | Am Produkt ist seit `8369f727` nichts geändert; es gelten die Zeilen des Endstands darunter. |
| Headless, Stand der neunzehnten Übergabe | `npm run test:product:headless` auf `8369f727` | Windows x64 | `PASS`, 0 | „Product headless suite passed (366 headless files, no native GUI executed).“ 00:18 bis 01:08 Uhr am 28.11., im ersten Lauf. |
| Rust / Clippy, Stand der neunzehnten Übergabe | nicht erneut ausgeführt | — | — | Rust-Quellen sind seit `927fb3bd` unverändert; zuletzt am Stand `1d908311` ausgeführt (339 bestanden). Der Release-Build mit `--locked` ist für beide Pakete dieser Runde neu gelaufen. |
| Datenschutzkern und Konverter, Stand der neunzehnten Übergabe | nicht erneut ausgeführt | — | — | Im Core sind seit `e89069eb` nur `gateway/batch-lock-release.js` und `standalone/application-service.js` geändert (`git diff --stat e89069eb 8369f727 -- plugins native`); Datenschutzkern und Konverter sind unverändert. |
| Gezielt, Stand der neunzehnten Übergabe | `tests/test-standalone.js` (92, einer neu), `tests/test-standalone-workspace.js` (552, drei neu), `tests/test-batch-epoch-release-busy.js` (21), `tests/test-batch-review-orchestrator.js` (47), `tests/test-standalone-history.js`, `tests/test-standalone-continuation.js` (30), `tests/test-standalone-sidecar.js`, `tests/test-standalone-desktop-contract.js` (43), `tests/test-standalone-loaded-frontend-contract.js` (5), `tests/test-workflow-presentation.js` (55), `tests/test-test-path-separation.js` (18) | Windows x64 | je `PASS`, 0 | Der neue Core-Test schlägt am Core von `3137077f` fehl, die neuen Oberflächentests an der Oberfläche von `3137077f`; dort bricht die Datei beim ersten Fehler ab, die beiden anderen sind deshalb nicht einzeln am alten Stand gelaufen. |
| Native Sperrprüfungen, Stand der neunzehnten Übergabe | `node tests/test-native-ownership-guard.js <build-manifest>`, `tests/test-native-ownership-integration.js`, `tests/test-native-ownership-epoch-release.js`, `tests/test-native-standalone-pause-control.js` (dieselbe Angabe) | Windows x64, lokal gebaute Sperre `6d851daf…` | je `PASS`, 0 | 114, 261 und 280 Prüfungen; die Pausenprüfung mit 25 Proben. Die Prüfung der Freigabe hält die Sperre jetzt durch alle 22 Pausen belegt. Die Profile `native-lease-finish` und `native-processing-admission` nicht ausgeführt; ihr Code ist unverändert. |
| Probe mit echter Betriebssystemsperre, R-041 alt gegen neu | eigenes Skript wie in der achtzehnten Übergabe; einmal mit `gateway/batch-lock-release.js` von `3137077f`, einmal mit `2795fa32`; dritter Prozess belegt die Sperre zu 75 %, je 40 s, zwei Durchgänge | Windows x64, lokal gebaute Sperre | beobachtet | Alt: 14 von 80 und 12 von 82 Freigaben gescheitert. Neu: 0 von 68 und 0 von 64, längste Freigabe 1 315 ms. Sperre zu 86 % belegt, neu: 0 von 51. Sperre vier Sekunden am Stück belegt, neu: gescheitert nach 2 187 ms und 23 Versuchen, danach übernimmt ein neuer Prozess den Eintrag. |
| Dokumentation, Stand der neunzehnten Übergabe | `npm run test:docs` auf `8369f727` | Windows x64 | `PASS`, 0 | Fünf Testdateien bestanden (31, 3, 6, 5 und 3 Tests); nach dem Berichtscommit wiederholt. |
| Windows x64 Paket, Stand der neunzehnten Übergabe | `node scripts/prepare-standalone-runtime.mjs`, `cargo build --release --locked`, `node scripts/build-standalone-package.mjs`, `node scripts/verify-standalone-package.mjs`, `node tests/test-standalone-package-smoke.mjs` auf `8369f727` | Windows x64 | je `PASS`, 0 | Paket `aa93cefb6962420ddcc63c6fa062f8e29c21d6913a2e9f33e4adc3f7b9dd0fcb`, 113 620 447 Bytes, 1 203 Einträge, Build `d5e7df68`. Davor am Arbeitsstand von `8399045b` dasselbe mit Paket `41429878…` (Build `cdef0dc3`), ebenfalls `PASS`. |
| Windows x64 Start mit Außenverbindungsprüfung, Stand der neunzehnten Übergabe | `tests/manual/standalone-native-windows-launch.ps1 -Archive … -AssertReviewWindow -AssertWorkspace -AssertNoListeners -AssertNoOutbound -EmitEvidence` gegen das Paket `aa93cefb…` | Windows x64, isoliertes Profil | `PASS`, 0 | Start 1 678 ms; 76 777 ms beobachtet, 4 813 Stichproben, 0 Lesefehler, IPv6-Kontrolle, 0 Verbindungen, 0 Loopback-Versuche, 0 TCP-Listener, 0 UDP-Endpunkte, 10 Prozesse. |
| Windows x64 Oberfläche, Stand der neunzehnten Übergabe | eigene Mess- und Startskripte, Bedienung per Windows-UI-Automation; zwei Läufe am alten Paket `5f347413…`, fünf am Paket `41429878…`, einer am Paket `aa93cefb…` | Windows x64, isoliertes Profil | beobachtet, keine Abnahme | siehe „Runde zur Behebung von R-040 und R-041“ unter dem nativen Lauf. |
| Cowork-Plugin, Stand der neunzehnten Übergabe | `npm run build`, `npm run test:plugin-zip`, `npm run validate:claude-local` | Windows x64 | je `PASS`, 0 | Ausgeführt auf `7331165e` (Stand `8369f727`, dazu nur der Bericht). Plugin-ZIP 319 Einträge, SHA-256 `cf9e480b…`. Der Bau verlangt einen sauberen Arbeitsbaum und lief deshalb nach dem Berichtscommit. Die geänderte Datei `gateway/batch-lock-release.js` gehört auch zum Plugin; ohne native Sperre meldet die Betriebssystemsperre dort nie „belegt“ (`core/ownership-control.js:56-61`), die längere Wartezeit kommt also nicht vor. |
| `git diff --check`, Stand der neunzehnten Übergabe | `git diff --check 3137077f HEAD` und `git diff --cached --check` für den Bericht | — | `PASS`, keine Ausgabe | — |
| Windows x64 Oberfläche, achtzehnte Übergabe | eigenes Messskript, Bedienung per Windows-UI-Automation, Paket `5f347413…` (Build `c92aba02`); fünf Läufe mit je neuem Testprofil (drei „Nur umwandeln“, zwei „Anonymisieren“ mit automatischer Maskierung) | Windows x64, isoliertes Profil | beobachtet, keine Abnahme | siehe „Runde zum Laufende“ unter dem nativen Lauf; Befunde R-040 und R-042. |
| Probe mit echter Betriebssystemsperre, R-041 | eigenes Skript: ein Arbeitsprozess nimmt und gibt die Stapelsperre mit dem unveränderten `gateway/batch-lock-release.js` frei; Gegenspieler nach Lauf | Windows x64, lokal gebaute Sperre `6d851daf…` | beobachtet | Abfragen des Core alle 50 ms: 0 von 88 Freigaben gescheitert. Dritter Prozess belegt die Sperre zu 75 %: 16 von 77. Zu 86 %: 22 von 67. Nach einem gescheiterten Versuch und dem Ende des Prozesses nimmt ein neuer Prozess die Sperre sofort. |
| Dokumentation, achtzehnte Übergabe | `npm run test:docs` am Arbeitsstand mit diesem Bericht | Windows x64 | `PASS`, 0 | Fünf Testdateien bestanden (31, 3, 6, 5 und 3 Tests). |
| `git diff --check`, achtzehnte Übergabe | `git diff --check 4596b1f4` und `git diff --cached --check` | — | ohne Meldung, 0 | Nur `tasks/rc178-claude-review/` ist geändert. |
| Headless, Rust, Paket, Cowork-Plugin, achtzehnte Übergabe | nicht erneut ausgeführt | — | — | Am Produkt ist seit `e89069eb` nichts geändert; es gelten die Zeilen des Endstands darunter. |
| Headless, Stand der siebzehnten Übergabe | `npm run test:product:headless` auf `e89069eb` | Windows x64 | `PASS`, 0 | „Product headless suite passed (366 headless files, no native GUI executed).“ 19:36 bis 20:26 Uhr, im ersten Lauf. |
| Rust / Clippy, Stand der siebzehnten Übergabe | nicht erneut ausgeführt | — | — | Rust-Quellen sind seit `927fb3bd` unverändert; zuletzt am Stand `1d908311` ausgeführt (339 bestanden). Der Release-Build mit `--locked` ist für das Paket neu gelaufen. |
| Datenschutzkern und Konverter, Stand der siebzehnten Übergabe | nicht erneut ausgeführt | — | — | Im Core ist seit `0bd5e26f` nur `gateway/standalone-document-control.js` geändert (`git diff --stat 0bd5e26f e89069eb -- plugins native`); Datenschutzkern und Konverter sind unverändert. |
| Gezielt, Stand der siebzehnten Übergabe | `tests/test-standalone-document-control.js` (27, davon zwei neu, einer ersetzt, einer geändert), `tests/test-batch-epoch-release-busy.js` (21), `tests/test-batch-review-orchestrator.js` (47), `tests/test-mapping-diagnostics.js` (62), `tests/test-ownership-control.js` (20), `tests/test-test-path-separation.js` (18) | Windows x64 | je `PASS`, 0 | Diese vier schlagen am Code von `8a167b09` fehl. |
| Native Sperrprüfungen, Stand der siebzehnten Übergabe | `node tests/test-native-ownership-guard.js <build-manifest>`, `tests/test-native-ownership-integration.js`, `tests/test-native-ownership-epoch-release.js`, `tests/test-native-standalone-pause-control.js` (dieselbe Angabe) | Windows x64, lokal gebaute Sperre `6d851daf…` | je `PASS`, 0 | 114, 261 und 190 Prüfungen; die Pausenprüfung mit 25 Proben. Sie führt `withDocumentControl` mit der echten Sperre aus (ein belegter Freigabeversuch, dann frei). Die Profile `native-lease-finish` und `native-processing-admission` nicht ausgeführt; ihr Code ist unverändert. |
| Probe mit echter Betriebssystemsperre, R-039 | eigenes Skript mit drei Prozessen (Abfrage, Arbeit, Belegung der Sperre zu 75 %); einmal gegen `standalone-document-control.js` von `8a167b09`, einmal gegen `8ff4979a` | Windows x64, lokal gebaute Sperre | beobachtet | Alt: 4 von 26 Einträgen blieben liegen, keiner war nach 20 s frei. Neu: 0 von 43, längste Freigabe 1 872 ms. Sperre 7 s am Stück belegt (neu): Aufrufer nach 2,2 s abgewiesen, Eintrag 5,0 s später von selbst frei. Synchroner Weg: alt 2 von 6 liegen geblieben, neu 2 von 19 zunächst abgewiesen und von selbst frei. |
| Dokumentation, Stand der siebzehnten Übergabe | `npm run test:docs` auf `e89069eb` | Windows x64 | `PASS`, 0 | Fünf Testdateien bestanden (31, 3, 6, 5 und 3 Tests); nach dem Berichtscommit wiederholt. |
| Windows x64 Paket, Stand der siebzehnten Übergabe | `node scripts/prepare-standalone-runtime.mjs`, `cargo build --release --locked`, `node scripts/build-standalone-package.mjs`, `node scripts/verify-standalone-package.mjs`, `node tests/test-standalone-package-smoke.mjs` am Arbeitsstand, der als `e89069eb` committet ist | Windows x64 | je `PASS`, 0 | Paket `5f347413ab52ec6c590be5d9ecc85262ba7a44ccd3dccf9ed045a67c092f7a80`, 113 619 550 Bytes, 1 203 Einträge, Build `c92aba02`. Der Fingerprint von `e89069eb` ist derselbe. |
| Windows x64 Start mit Außenverbindungsprüfung, Stand der siebzehnten Übergabe | `tests/manual/standalone-native-windows-launch.ps1 -Archive … -AssertReviewWindow -AssertWorkspace -AssertNoListeners -AssertNoOutbound -EmitEvidence` gegen das Paket `5f347413…` | Windows x64, isoliertes Profil | `PASS`, 0 | Start 1 717 ms; 76 657 ms beobachtet, 4 857 Stichproben, 0 Lesefehler, IPv6-Kontrolle, 0 Verbindungen, 0 Loopback-Versuche, 0 TCP-Listener, 0 UDP-Endpunkte, 10 Prozesse. |
| Windows x64 Oberfläche, Stand der siebzehnten Übergabe | eigenes Startskript, Bedienung per Windows-UI-Automation, Paket `5f347413…`; zwei gezählte Versuche mit je neuem Testprofil | Windows x64, isoliertes Profil | beobachtet, keine Abnahme | siehe „Runde zur Behebung von R-039“ unter dem nativen Lauf. |
| Cowork-Plugin, Stand der siebzehnten Übergabe | `npm run build`, `npm run test:plugin-zip`, `npm run validate:claude-local` | Windows x64 | je `PASS`, 0 | Ausgeführt auf `9712aac8` (Stand `e89069eb`, dazu nur der Bericht). Plugin-ZIP 319 Einträge, SHA-256 `6ee170b7…`. Der Bau verlangt einen sauberen Arbeitsbaum und lief deshalb nach dem Berichtscommit. Die geänderte Datei `gateway/standalone-document-control.js` gehört zum gemeinsamen Core und ist im Plugin enthalten. Ohne den nativen Kanal der Desktop-App meldet die Betriebssystemsperre nie „belegt“ (`core/ownership-control.js:56-61`), die geänderte Wiederholung greift dort also nicht. |
| `git diff --check`, Stand der siebzehnten Übergabe | `git diff --check af550b31 HEAD` und `git diff --cached --check` für den Bericht | — | `PASS`, keine Ausgabe | — |
| Headless, Stand der fünfzehnten Übergabe | `npm run test:product:headless` auf `8a167b09` | Windows x64 | `PASS`, 0 | „Product headless suite passed (366 headless files, no native GUI executed).“ 14:48 bis 15:38 Uhr, im ersten Lauf; der Abbruch aus R-037 trat nicht auf. |
| Rust / Clippy, Stand der fünfzehnten Übergabe | nicht erneut ausgeführt | — | — | Rust-Quellen sind seit `927fb3bd` unverändert; zuletzt am Stand `1d908311` ausgeführt (339 bestanden). Der Release-Build mit `--locked` ist für das Paket neu gelaufen. |
| Datenschutzkern und Konverter, Stand der fünfzehnten Übergabe | nicht erneut ausgeführt | — | — | Seit `0bd5e26f` ist kein Core-Code geändert (`git diff --stat 0bd5e26f 8a167b09 -- plugins native` ist leer). |
| Gezielt, Stand der fünfzehnten Übergabe | `tests/test-standalone-workspace.js` (549, davon einer neu, einer angepasst), `tests/test-standalone-desktop-contract.js` (43), `tests/test-standalone-loaded-frontend-contract.js` (5), `tests/test-standalone.js` (91), `tests/test-standalone-document-review-frontend.js` (308), `tests/test-standalone-review-frontend.js` (74), `tests/test-workflow-presentation.js` (55) | Windows x64 | je `PASS`, 0 | Der neue und der angepasste Test schlagen an der Oberfläche von `3b85e395` fehl. |
| Dokumentation, Stand der fünfzehnten Übergabe | `npm run test:docs` auf `8a167b09` | Windows x64 | `PASS`, 0 | Fünf Testdateien bestanden (31, 3, 6, 5 und 3 Tests); nach dem Berichtscommit wiederholt. |
| Windows x64 Paket, Stand der fünfzehnten Übergabe | `node scripts/prepare-standalone-runtime.mjs`, `cargo build --release --locked`, `node scripts/build-standalone-package.mjs`, `node scripts/verify-standalone-package.mjs`, `node tests/test-standalone-package-smoke.mjs` auf `8a167b09` | Windows x64 | je `PASS`, 0 | Paket `28c6f7ceb12d20b1af4be8702b25e9cf9fd2f16f4219ed625e87ce68477fe25d`, 113 618 969 Bytes, 1 203 Einträge, Build `d9999cb0`. |
| Windows x64 Start mit Außenverbindungsprüfung, Stand der fünfzehnten Übergabe | `tests/manual/standalone-native-windows-launch.ps1 -Archive … -AssertReviewWindow -AssertWorkspace -AssertNoListeners -AssertNoOutbound -EmitEvidence` gegen das Paket `28c6f7ce…` | Windows x64, isoliertes Profil | `PASS`, 0 | Start 1 685 ms; 76 776 ms beobachtet, 4 616 Stichproben, 0 Lesefehler, IPv6-Kontrolle, 0 Verbindungen, 0 Loopback-Versuche, 0 TCP-Listener, 0 UDP-Endpunkte, 10 Prozesse. |
| Windows x64 Oberfläche, Stand der fünfzehnten Übergabe | eigenes Startskript, Bedienung per Windows-UI-Automation, Paket `28c6f7ce…`; vorübergehend `net use Z: \\localhost\C$` | Windows x64, isoliertes Profil | beobachtet, keine Abnahme | siehe „Runde zu R-038“ unter dem nativen Lauf. |
| Cowork-Plugin, Stand der fünfzehnten Übergabe | `npm run build`, `npm run test:plugin-zip`, `npm run validate:claude-local` | Windows x64 | je `PASS`, 0 | Ausgeführt auf `85d2c0a6` (Stand `8a167b09`, dazu nur der Bericht). Plugin-ZIP 319 Einträge, SHA-256 `a72cc09a…`. Der Bau verlangt einen sauberen Arbeitsbaum und lief deshalb nach dem Berichtscommit. Die Oberfläche gehört nicht zum Plugin; die geänderte Anleitung ist ein Dokument. |
| `git diff --check`, Stand der fünfzehnten Übergabe | `git diff --check 2e8f3ad2 HEAD` und `git diff --cached --check` für den Bericht | — | `PASS`, keine Ausgabe | — |
| Probe zu R-037, gehaltene Sperre | vorübergehende Kopie von `tests/test-standalone-sidecar.js` (Ablauf „content-format-workflow“) und des Markdown-Helfers; ein zweiter Prozess hält `control.lock` mit `acquireActiveLock` | Windows x64, projizierter Core ohne nativen Kanal | beobachtet, 1 Durchgang | 5 von 5 Abfragen `STANDALONE_BUSY`; nach der Freigabe `RESULT_PUBLICATION_PENDING`, dann der Ordner. |
| Probe zu R-037, Abfrage beim gemeldeten Laufende | dieselbe Kopie; `get_run_history` alle 5 ms, Abfrage ohne `get_run_failures` davor; ein dritter Prozess beobachtet `control.lock` | wie oben | beobachtet, 3 Durchgänge | 3 von 3 `STANDALONE_BUSY`; der Arbeitsprozess hält die Sperre dabei bis 38 bis 64 ms nach dem gemeldeten Ende. Im Rhythmus des Tests (1 Durchgang) endete seine letzte Belegung 193 ms vor der ersten Abfrage. |
| Probe zu R-037, dichte Abfrage | dieselbe Kopie, Abfrage ohne Pause | wie oben | beobachtet, 6 Durchgänge | 0 von 175 Antworten `STANDALONE_BUSY`; die Abfrage hält die Sperre dann selbst fast durchgehend. Für die Frage ungeeignet. |
| Probe, Abfrage während eines zweiten Laufs | dieselbe Kopie; zweiter Lauf 0,5 und 2 s nach dem ersten, währenddessen Abfrage für den ersten | wie oben | beobachtet, 2 Durchgänge | 25 von 74 Abfragen `STANDALONE_BUSY`; der zweite Lauf lief durch (12 von 12). Ohne Abstand zwischen den Läufen (3 Durchgänge, einer ohne Abfrage) endete der zweite Lauf als fehlgeschlagen. |
| Windows x64 Oberfläche, R-039 | eigenes Startskript, Bedienung per Windows-UI-Automation, Paket `28c6f7ce…`; zwei Versuche mit je neuem Testprofil | Windows x64, isoliertes Profil | beobachtet, keine Abnahme | siehe „Runde zu R-037 und R-039“ unter dem nativen Lauf. |
| Sechzehnte Übergabe, nicht erneut ausgeführt | Headless-Suite, Rust, Paket, Plugin-Gates | — | — | Kein Produkt- und kein Testcode geändert; es gelten die Zeilen zum Endstand. `npm run test:docs` und `git diff --check` für den Bericht: siehe Übergabe. |
| Headless, Stand der vierzehnten Übergabe | `npm run test:product:headless` auf `3b85e395` | Windows x64 | `PASS`, 0 | „Product headless suite passed (366 headless files, no native GUI executed).“ 12:39 bis 13:29 Uhr. Es ist der zweite Lauf am Endstand; der erste brach ab (nächste Zeile). |
| Headless, erster Lauf am Stand der vierzehnten Übergabe | derselbe Befehl auf `3b85e395`, 12:15 bis 12:27 Uhr | Windows x64 | abgebrochen, 1 | `tests/test-standalone-sidecar.js`: „initial readiness never retries a conflict“, Antwort `STANDALONE_BUSY` (R-037). Die Suite bricht beim ersten Fehler ab; der zweite Lauf am selben Stand (Zeile darüber) bestand. |
| Sidecar-Test allein und unter Last, Stand der vierzehnten Übergabe | `node tests/test-standalone-sidecar.js` dreimal nacheinander, danach viermal gleichzeitig | Windows x64 | je `PASS`, 0 | Sieben Läufe, kein `STANDALONE_BUSY`: je rund 205 s nacheinander, 257 s für vier gleichzeitige. Der Abbruch ließ sich nicht wiederholen. |
| Rust / Clippy, Stand der vierzehnten Übergabe | nicht erneut ausgeführt | — | — | Rust-Quellen sind seit `927fb3bd` unverändert; zuletzt am Stand `1d908311` ausgeführt (339 bestanden). Der Release-Build mit `--locked` ist für das Paket neu gelaufen. |
| Datenschutzkern, Differenzläufe und Suchlauf, Stand der vierzehnten Übergabe | nicht erneut ausgeführt | — | — | Seit `0bd5e26f` ist kein Core-Code geändert (`git diff --stat 0bd5e26f 3b85e395 -- plugins native` ist leer). |
| Geführte Prüfung, Messung am Kern, Stand der vierzehnten Übergabe | Scratch-Skripte: `prepareTextPrivacyReview` und `buildReviewDraft` (`core/local-review-model.js`) über erfundene Protokolle, in denen zwei Namen 0- bis 800-mal vorkommen | Windows x64 | gemessen | Ein Name, der 200-mal vorkommt, ergibt 201 Personenhinweise (vor `1c8e971c` einen). Der Prüfentwurf fasst sie je Schreibweise zusammen: 403 Hinweise, 3 Entscheidungen. Ab rund 500 Vorkommen erhält der zuerst genannte Name alle weiteren Stellen, der zweite keine. |
| Gezielt, Stand der vierzehnten Übergabe | `tests/test-standalone-workspace.js` (548, davon acht neu) | Windows x64 | `PASS`, 0 | Die übrigen Testdateien der Oberfläche liefen in der Suite. |
| Verfälschungsprobe der neuen Tests, Stand der vierzehnten Übergabe | Scratch-Skript: 16 gezielte Änderungen an einer Kopie von `frontend/workspace.js`, je `tests/test-standalone-workspace.js` | Windows x64 | 16 von 16 erkannt | Darunter: Fokus wird nicht versetzt, 50 statt 5 Verlaufszeilen, Zuordnung ohne Lauf-ID, späte Antwort nach dem Schließen wird gezeigt, Hinweis auf ein Netzlaufwerk immer, keine Obergrenze der Namen. |
| Dokumentation, Stand der vierzehnten Übergabe | `npm run test:docs` auf `3b85e395` | Windows x64 | `PASS`, 0 | Fünf Testdateien bestanden (31, 3, 6, 5 und 3 Tests). |
| Konverter, Stand der vierzehnten Übergabe | nicht erneut ausgeführt | — | — | Kein Konverter- und kein Core-Code geändert; zuletzt am Stand `1d908311` ausgeführt. |
| Windows x64 Paket, Stand der vierzehnten Übergabe | `node scripts/prepare-standalone-runtime.mjs`, `cargo build --release --locked`, `node scripts/build-standalone-package.mjs`, `node scripts/verify-standalone-package.mjs`, `node tests/test-standalone-package-smoke.mjs` auf `3b85e395` | Windows x64 | je `PASS`, 0 | Paket `a4f7a0e6a89f8dcf2e6afae3f6c02e3095dc5a119d8865f7e97de29921ba03c7`, 113 618 797 Bytes, 1 203 Einträge, Build `4b88b0db`. Der Smoke-Test lief ungestört. |
| Windows x64 Start mit Außenverbindungsprüfung, Stand der vierzehnten Übergabe | `tests/manual/standalone-native-windows-launch.ps1 -Archive … -AssertReviewWindow -AssertWorkspace -AssertNoListeners -AssertNoOutbound -EmitEvidence` gegen das Paket `a4f7a0e6…` | Windows x64, isoliertes Profil | `PASS`, 0 | Start 1 846 ms; 76 874 ms beobachtet, 4 868 Stichproben, 0 Lesefehler, IPv6-Kontrolle, 0 Verbindungen, 0 Loopback-Versuche, 0 TCP-Listener, 0 UDP-Endpunkte, 10 Prozesse. Die WebView2-Laufzeit des Hosts ist inzwischen 158.0.4370.45; die Probe besteht auch damit. |
| Windows x64 Oberfläche, Nachtrag zur vierzehnten Übergabe | eigene Startskripte, Bedienung per Windows-UI-Automation und Tastatur, Paket `a4f7a0e6…`; für einen Teil vorübergehend `net use Z: \\localhost\C$` | Windows x64, isoliertes Profil | beobachtet, keine Abnahme | siehe „Nachtrag vom 27.11.“ unter dem nativen Lauf: Ergebnisordner über UNC-Pfad und über Laufwerksbuchstaben abgelehnt (R-038); Ordner mit nicht unterstützten Dateien; manuelle Maskierung. Dazu eine Gegenprobe an `inspectRoot` des Core ohne App. Kein Suite-Lauf, weil nur `tasks/rc178-claude-review/` geändert ist. |
| Windows x64 Oberfläche, Stand der vierzehnten Übergabe | eigene Startskripte, Bedienung per Windows-UI-Automation, Pakete `a4f7a0e6…` und `f641f720…` | Windows x64, isoliertes Profil | beobachtet, keine Abnahme | siehe „Runde vom 27.11.“ unter dem nativen Lauf. |
| Gegenlesen des Berichts, Stand der vierzehnten Übergabe | ein unabhängiger Read-only-Lauf über ERGEBNIS.md gegen das Repository und BEFUNDE.md | — | 32 Meldungen | Am Schrittlimit beendet, Bericht auf Nachfrage geliefert. Jede Meldung nachgeprüft; Berichtigungen in `84474ffe`. |
| Cowork-Plugin, Stand der vierzehnten Übergabe | `npm run build`, `npm run test:plugin-zip`, `npm run validate:claude-local` | Windows x64 | je `PASS`, 0 | Ausgeführt auf `56eb9881` (Stand `3b85e395`, dazu nur der Bericht). Plugin-ZIP 319 Einträge, SHA-256 `80b67a94…`. Der Bau verlangt einen sauberen Arbeitsbaum und lief deshalb nach dem Berichtscommit. Die Oberfläche gehört nicht zum Plugin. |
| `git diff --check`, Stand der vierzehnten Übergabe | `git diff --check a3fae5b3 HEAD` und `git diff --cached --check` für den Bericht | — | `PASS`, keine Ausgabe | — |
| Headless, Stand der dreizehnten Übergabe | `npm run test:product:headless` auf `d474a579` | Windows x64 | `PASS`, 0 | „Product headless suite passed (366 headless files, no native GUI executed).“ 23:55 bis 00:45 Uhr. |
| Rust / Clippy, Stand der dreizehnten Übergabe | nicht erneut ausgeführt | — | — | Rust-Quellen sind seit `927fb3bd` unverändert; zuletzt am Stand `1d908311` ausgeführt (339 bestanden). Der Release-Build mit `--locked` ist für das Paket neu gelaufen. |
| Datenschutzkern, Differenzläufe und Suchlauf, Stand der dreizehnten Übergabe | nicht erneut ausgeführt | — | — | Seit `0bd5e26f` ist kein Core-Code geändert (`git diff --stat 0bd5e26f d474a579 -- plugins native` ist leer). |
| Gezielt, Stand der dreizehnten Übergabe | `tests/test-standalone-workspace.js` (540, davon fünf neu), `tests/test-standalone-desktop-contract.js` (43), `tests/test-standalone-loaded-frontend-contract.js` (5), `tests/test-standalone.js` (91), `tests/test-standalone-document-review-frontend.js` (308), `tests/test-standalone-review-frontend.js` (74) | Windows x64 | je `PASS`, 0 | Die fünf neuen Tests schlagen an der Oberfläche von `1d908311` fehl. Ein erster Lauf endete ohne Ergebniszeile, weil `workspace.js` durch wörtlich geschriebene Steuerzeichen nicht lesbar war; vor dem Commit behoben. |
| Dokumentation, Stand der dreizehnten Übergabe | `npm run test:docs` auf `d474a579` | Windows x64 | `PASS`, 0 | Fünf Testdateien bestanden (31, 3, 6, 5 und 3 Tests); nach dem Berichtscommit wiederholt. |
| Konverter, Stand der dreizehnten Übergabe | nicht erneut ausgeführt | — | — | Kein Konverter- und kein Core-Code geändert; zuletzt am Stand `1d908311` ausgeführt. |
| Windows x64 Paket, Stand der dreizehnten Übergabe | `node scripts/prepare-standalone-runtime.mjs`, `cargo build --release --locked`, `node scripts/build-standalone-package.mjs`, `node scripts/verify-standalone-package.mjs`, `node tests/test-standalone-package-smoke.mjs` auf `d474a579` | Windows x64 | je `PASS`, 0 | Paket `f641f720058cfee66842430d9bd1058dd33ed87e71ea7e7dc5940f1a4b688dd9`, 113 618 432 Bytes, 1 203 Einträge, Build `6ba59a6f`. Der Smoke-Test lief ungestört. |
| Windows x64 Start mit Außenverbindungsprüfung, Stand der dreizehnten Übergabe | `tests/manual/standalone-native-windows-launch.ps1 -Archive … -AssertReviewWindow -AssertWorkspace -AssertNoListeners -AssertNoOutbound -EmitEvidence` gegen das Paket `f641f720…` | Windows x64, isoliertes Profil | `PASS`, 0 | Start 1 832 ms; 76 896 ms beobachtet, 4 844 Stichproben, 0 Lesefehler, IPv6-Kontrolle, 0 Verbindungen, 0 Loopback-Versuche, 0 TCP-Listener, 0 UDP-Endpunkte, 10 Prozesse. |
| Windows x64 Oberfläche, Stand der dreizehnten Übergabe | eigenes Startskript, Bedienung per Windows-UI-Automation, Paket `f641f720…` | Windows x64, isoliertes Profil | beobachtet, keine Abnahme | siehe „Runde zu R-035 und R-036“ unter dem nativen Lauf. |
| Cowork-Plugin, Stand der dreizehnten Übergabe | `npm run build`, `npm run test:plugin-zip`, `npm run validate:claude-local` | Windows x64 | je `PASS`, 0 | Ausgeführt auf `67d60834` (Stand `d474a579`, dazu nur der Bericht). Plugin-ZIP 319 Einträge, SHA-256 `8c8f2bc4…`. Der Bau verlangt einen sauberen Arbeitsbaum und lief deshalb nach dem ersten Berichtscommit. Die Oberfläche gehört nicht zum Plugin. |
| `git diff --check`, Stand der dreizehnten Übergabe | `git diff --check 54c1f176 HEAD` und `git diff --cached --check` für den Bericht | — | `PASS`, keine Ausgabe | — |
| Headless, Stand der elften und zwölften Übergabe | `npm run test:product:headless` auf `1d908311` | Windows x64 | `PASS`, 0 | „Product headless suite passed (366 headless files, no native GUI executed).“ 21:48 bis 22:38 Uhr. Eine Datei weniger: `tests/test-standalone-frontend.js` ist mit der früheren Oberfläche entfernt. |
| Rust / Clippy, Stand der elften und zwölften Übergabe | `cargo test --locked` und `cargo clippy --all-targets --locked -- -D warnings` in `apps/datasecure-standalone/tauri-contract` auf dem Stand von `1d908311` | Windows x64 | je `PASS`, 0 | 339 bestanden, 0 fehlgeschlagen, 3 ignoriert. Rust-Quellen sind unverändert; ausgeführt, weil der eingebettete Ordner der Oberfläche kleiner geworden ist. |
| Datenschutzkern, Differenzläufe und Suchlauf, Stand der elften und zwölften Übergabe | nicht erneut ausgeführt | — | — | Seit `0bd5e26f` ist kein Core-Code geändert (`git diff --stat 0bd5e26f 1d908311 -- plugins native` ist leer); es gelten die Läufe der zehnten Übergabe. |
| Gezielt, Stand der elften und zwölften Übergabe | 53 Testdateien der Suite, die Oberfläche, Paket oder die geänderten Dokumente berühren, darunter `tests/test-standalone-desktop-contract.js` (43), `tests/test-standalone-workspace.js` (535), `tests/test-standalone-loaded-frontend-contract.js` (5), `tests/test-standalone.js` (91), `tests/test-native-smoke-integrity.js` (83) | Windows x64 | 51 `PASS`; 2 nur mit den Parametern des Suite-Runners | Die zwei übrigen (`test-macos-core-artifact-provenance.mjs`, `test-native-macos-static-core.mjs`) brauchen ein Node-Flag beziehungsweise einen Mac; in der Suite laufen sie wie vorgesehen. |
| Dokumentation, Stand der elften und zwölften Übergabe | `npm run test:docs` auf `1d908311` | Windows x64 | `PASS`, 0 | Fünf Testdateien bestanden (31, 3, 6, 5 und 3 Tests); nach dem Berichtscommit wiederholt. |
| Konverter, Stand der elften und zwölften Übergabe | `npm run test:standalone:conversion` auf `1d908311` | Windows x64 | `PASS`, 0 | echte isolierte Konverterkinder; 21 passive PDF-Gruppen. Kein Konvertercode geändert; ausgeführt, weil es zum Standardumfang gehört. |
| Windows x64 Paket, Stand der elften und zwölften Übergabe | `node scripts/prepare-standalone-runtime.mjs`, `cargo build --release --locked`, `node scripts/build-standalone-package.mjs`, `node scripts/verify-standalone-package.mjs`, `node tests/test-standalone-package-smoke.mjs` auf `1d908311` | Windows x64 | je `PASS`, 0 | Paket `e309421320dbaa79dcb734a598924c6abe60236e5f501a437b19a0738f0fb91b`, 113 616 680 Bytes, 1 203 Einträge, Build `383aa344`. Der Smoke-Test lief ungestört. |
| Windows x64 Start mit Außenverbindungsprüfung, Stand der elften und zwölften Übergabe | `tests/manual/standalone-native-windows-launch.ps1 -Archive … -AssertReviewWindow -AssertWorkspace -AssertNoListeners -AssertNoOutbound -EmitEvidence` gegen das Paket `e3094213…` | Windows x64, isoliertes Profil | `PASS`, 0 | Start 1 855 ms; 76 820 ms beobachtet, 4 877 Stichproben, 0 Lesefehler, IPv6-Kontrolle, 0 Verbindungen, 0 Loopback-Versuche, 0 TCP-Listener, 0 UDP-Endpunkte, 10 Prozesse. |
| Windows x64 Oberfläche, Stand der elften und zwölften Übergabe | eigenes Startskript, Bedienung per Windows-UI-Automation, Paket `e3094213…` | Windows x64, isoliertes Profil | beobachtet, keine Abnahme | siehe „Runde vom 25.11. nachts“ unter dem nativen Lauf. |
| Cowork-Plugin, Stand der elften und zwölften Übergabe | `npm run build`, `npm run test:plugin-zip`, `npm run validate:claude-local` | Windows x64 | je `PASS`, 0 | Ausgeführt auf `440da4d3` (Stand `1d908311`, dazu nur der Bericht). Plugin-ZIP 319 Einträge, SHA-256 `d30bb0f7…`. Der Bau verlangt einen sauberen Arbeitsbaum und lief deshalb nach dem ersten Berichtscommit. Die Oberfläche gehört nicht zum Plugin; ausgeführt, weil `package.json` und gemeinsame Tests geändert sind. |
| `git diff --check`, Stand der elften und zwölften Übergabe | `git diff --check c612b647 HEAD` und `git diff --cached --check` für den Bericht | — | `PASS`, keine Ausgabe | — |
| Headless, Stand der zehnten Übergabe | `npm run test:product:headless` auf `0bd5e26f` | Windows x64 | `PASS`, 0 | „Product headless suite passed (367 headless files, no native GUI executed).“ 19:44 bis 20:40 Uhr. |
| Rust / Clippy, Stand der zehnten Übergabe | nicht erneut ausgeführt | — | — | Seit `927fb3bd` ist keine Rust-Quelle geändert (`git diff --stat 927fb3bd 0bd5e26f -- apps/datasecure-standalone/tauri-contract` ist leer); es gilt der Lauf der achten Übergabe. Der Release-Build mit `--locked` ist für das Paket neu gelaufen. |
| Datenschutzkern, Differenzläufe, Stand der zehnten Übergabe | Scratch-Skripte: RC178-Kern gegen `0bd5e26f`, 18 600 Fälle in fünf Profilen, einmal wie geschrieben, einmal mit jedem Punkt als `\.`; Kern von `33595449` gegen `0bd5e26f`, 1 230 Zeilen mit Schützenswertem und 240 personenfreie Zeilen | Windows x64 | 0 neue Stopps in allen drei Läufen; „mehr sichtbar“ nur die zehn gewollten Fälle von R-024 | Dieselben Zahlen wie am Stand der neunten Übergabe. |
| Datenschutzkern, Suchlauf „derselbe Name an zwei Stellen“, Stand der zehnten Übergabe | dasselbe Scratch-Skript wie am Stand der neunten Übergabe; Kern von `33595449` gegen `0bd5e26f`, fünf Profile, dazu Profil Allgemein mit maskierten Zeichen | Windows x64 | 19 440 Fälle: **0 neue Stopps**, 0 mehr sichtbar, 11 096 weniger sichtbar | 356 Fälle, die am Kern von `33595449` stoppten, laufen jetzt durch. Maskiert: 3 888 Fälle, 0 neue Stopps, 40 behobene. Am Stand der neunten Übergabe waren es 1 608 neue Stopps. |
| Gezielt, Stand der zehnten Übergabe | 106 Testdateien der Suite, die den Datenschutzkern laden, dazu `tests/test-pii-regression.js` (164 Fälle) und `tests/test-privacy-role-labels-and-name-lists.js` (9) | Windows x64 | je `PASS`, 0 | Vor der Suite einzeln ausgeführt, drei nebeneinander. Der neue neunte Test schlägt am Kern von `1c8e971c` fehl. |
| Dokumentation, Stand der zehnten Übergabe | `npm run test:docs` auf `0bd5e26f` | Windows x64 | `PASS`, 0 | Fünf Testdateien bestanden (31, 3, 6, 5 und 3 Tests); nach dem Berichtscommit wiederholt. |
| Konverter, Stand der zehnten Übergabe | `npm run test:standalone:conversion` auf `0bd5e26f` | Windows x64 | `PASS`, 0 | echte isolierte Konverterkinder; 21 passive PDF-Gruppen; hinterlässt `.tmp-standalone-package-*`-Ordner im Repository-Root, danach entfernt. |
| Windows x64 Paket, Stand der zehnten Übergabe | `node scripts/prepare-standalone-runtime.mjs`, `cargo build --release --locked`, `node scripts/build-standalone-package.mjs`, `node scripts/verify-standalone-package.mjs`, `node tests/test-standalone-package-smoke.mjs` auf `0bd5e26f` | Windows x64 | je `PASS`, 0 | Paket `9ea88aab7fdf576535246ed5b7e066974cc9c48a8b843b47a3228ae64fb5ac4c`, 113 638 825 Bytes, 1 203 Einträge, Build `5c873336`. Der Smoke-Test lief ungestört. |
| Windows x64 Start mit Außenverbindungsprüfung, Stand der zehnten Übergabe | `tests/manual/standalone-native-windows-launch.ps1 -Archive … -AssertReviewWindow -AssertWorkspace -AssertNoListeners -AssertNoOutbound -EmitEvidence` gegen das Paket `9ea88aab…` | Windows x64, isoliertes Profil | `PASS`, 0 | Start 1 982 ms; 76 913 ms beobachtet, 4 650 Stichproben, 0 Lesefehler, IPv6-Kontrolle, 0 Verbindungen, 0 Loopback-Versuche, 0 TCP-Listener, 0 UDP-Endpunkte, 10 Prozesse. |
| Windows x64 Oberfläche, Stand der zehnten Übergabe | eigenes Startskript, Bedienung per Windows-UI-Automation, Paket `9ea88aab…` | Windows x64, isoliertes Profil | beobachtet, keine Abnahme | siehe „Runde vom 25.11. spät“ unter dem nativen Lauf. |
| Cowork-Plugin, Stand der zehnten Übergabe | `npm run build`, `npm run test:plugin-zip`, `npm run validate:claude-local` | Windows x64 | je `PASS`, 0 | Ausgeführt auf `3d0697f2` (Stand `0bd5e26f`, dazu nur der Bericht). Plugin-ZIP 319 Einträge, SHA-256 `25cd1e36…`. Der Bau verlangt einen sauberen Arbeitsbaum und lief deshalb nach dem ersten Berichtscommit. Die Korrektur an `findStructuredSpans` ist im Plugin enthalten und wirkt dort ebenso. |
| `git diff --check`, Stand der zehnten Übergabe | `git diff --check ec0867a9 HEAD` und `git diff --cached --check` für den Bericht | — | `PASS`, keine Ausgabe | — |
| Headless, Stand der neunten Übergabe | `npm run test:product:headless` auf `1c8e971c` | Windows x64 | `PASS`, 0 | „Product headless suite passed (367 headless files, no native GUI executed).“ 17:58 bis 18:52 Uhr. Die neue Testdatei `tests/test-privacy-role-labels-and-name-lists.js` ist die 367. Datei. |
| Rust / Clippy, Stand der neunten Übergabe | nicht erneut ausgeführt | — | — | Seit `927fb3bd` ist keine Rust-Quelle geändert (`git diff --stat 927fb3bd 1c8e971c -- apps/datasecure-standalone/tauri-contract` ist leer); es gilt der Lauf der achten Übergabe. Der Release-Build mit `--locked` ist für das Paket neu gelaufen. |
| Datenschutzkern, Differenzläufe, Stand der neunten Übergabe | Scratch-Skripte: RC178-Kern gegen `1c8e971c`, 18 600 Fälle in fünf Profilen, einmal wie geschrieben, einmal mit jedem Punkt als `\.`; Kern von `33595449` gegen `1c8e971c`, 1 230 Zeilen mit Schützenswertem und 240 personenfreie Zeilen | Windows x64 | 0 neue Stopps in allen drei Läufen; „mehr sichtbar“ nur die zehn gewollten Fälle von R-024 | Gegen RC178 5 356 Fälle mit weniger Klartext (maskiert 5 396), 420 behobene Stopps. Gegen den Kern der achten Übergabe 774 Fälle mit weniger Klartext, 288 bleiben sichtbar, 6 von 240 personenfreien Zeilen zusätzlich ersetzt. |
| Datenschutzkern, Suchlauf „derselbe Name an zwei Stellen“, Stand der neunten Übergabe | Scratch-Skript: sechs Hinweiszeilen mal 54 Umgebungen mal vier Namen, als ein Dokument in beiden Reihenfolgen und als zwei Dokumente eines Stapels; Kern von `33595449` gegen `1c8e971c`, fünf Profile, dazu Profil Allgemein mit maskierten Zeichen | Windows x64 | 19 440 Fälle: 0 mehr sichtbar, 9 488 weniger sichtbar, **1 608 neue Stopps** | Alle neuen Stopps sind `RESIDUAL_PII` in sieben Umgebungen der Form Label, Name, Nummer (`Tel. Hans Müller 030 …`). Vorher liefen diese Fälle durch und gaben Name und Nummer frei. Maskiert: 3 888 Fälle, 0 mehr sichtbar, 284 neue Stopps derselben Art. Siehe BEFUNDE.md. |
| Gezielt, Stand der neunten Übergabe | 106 Testdateien der Suite, die den Datenschutzkern laden, dazu `tests/test-pii-regression.js` (164 Fälle) und `tests/test-privacy-role-labels-and-name-lists.js` (8) | Windows x64 | je `PASS`, 0 | Vor der Suite einzeln ausgeführt, vier nebeneinander. Die neue Testdatei schlägt am Kern von `33595449` in 5 von 8 Tests fehl; die drei übrigen sind Gegenfälle. Ein früherer Lauf am Zwischenstand hatte einen Ausfall (`test-office-image-ocr.mjs`, `CONVERSION_RUNTIME_UNAVAILABLE`), während eine Gegenprüfung parallel lief; am Endstand bestanden. |
| Dokumentation, Stand der neunten Übergabe | `npm run test:docs` auf `1c8e971c` | Windows x64 | `PASS`, 0 | Fünf Testdateien bestanden (31, 3, 6, 5 und 3 Tests). |
| Konverter, Stand der neunten Übergabe | `npm run test:standalone:conversion` auf `1c8e971c` | Windows x64 | `PASS`, 0 | echte isolierte Konverterkinder; 21 passive PDF-Gruppen; hinterlässt zwei `.tmp-standalone-package-*`-Ordner im Repository-Root, danach entfernt. |
| Windows x64 Paket, Stand der neunten Übergabe | `node scripts/prepare-standalone-runtime.mjs`, `cargo build --release --locked`, `node scripts/build-standalone-package.mjs`, `node scripts/verify-standalone-package.mjs`, `node tests/test-standalone-package-smoke.mjs` auf `1c8e971c` | Windows x64 | je `PASS`, 0 | Paket `24a510dfc596ba5ae55b88c8d3068b77ec0502b95751d3b3658c0e8e950b3fa5`, 113 638 455 Bytes, 1 203 Einträge, Build `b8ea7acd`. Der Smoke-Test lief ungestört. |
| Windows x64 Start mit Außenverbindungsprüfung, Stand der neunten Übergabe | `tests/manual/standalone-native-windows-launch.ps1 -Archive … -AssertReviewWindow -AssertWorkspace -AssertNoListeners -AssertNoOutbound -EmitEvidence` gegen das Paket `24a510df…` | Windows x64, isoliertes Profil | `PASS`, 0 | Start 1 876 ms; 76 787 ms beobachtet, 4 594 Stichproben, 0 Lesefehler, IPv6-Kontrolle, 0 Verbindungen, 0 Loopback-Versuche, 0 TCP-Listener, 0 UDP-Endpunkte, 10 Prozesse. |
| Windows x64 Oberfläche, Stand der neunten Übergabe | eigenes Startskript, Bedienung per Windows-UI-Automation, Paket `24a510df…` | Windows x64, isoliertes Profil | beobachtet, keine Abnahme | siehe „Runde vom 25.11. abends“ unter dem nativen Lauf. |
| Cowork-Plugin, Stand der neunten Übergabe | `npm run build`, `npm run test:plugin-zip`, `npm run validate:claude-local` | Windows x64 | je `PASS`, 0 | Ausgeführt auf `0a4da43a` (Stand `1c8e971c`, dazu nur der Bericht). Plugin-ZIP 319 Einträge, SHA-256 `1bdec13d…`. Der Bau verlangt einen sauberen Arbeitsbaum und lief deshalb nach dem ersten Berichtscommit. Die Änderungen am Datenschutzkern sind im Plugin enthalten; dort wirken das Telefonlabel `Rückruf unter` und die maskierte Klammer, die Personenhinweise hinter Rollen und in Listen nur im Standalone. |
| `git diff --check`, Stand der neunten Übergabe | `git diff --check eccf9ad3 HEAD` und `git diff --cached --check` für den Bericht | — | `PASS`, keine Ausgabe | — |
| Headless, Stand der achten Übergabe | `node tests/run-product-suite.js headless` auf `997b55bc` (entspricht `npm run test:product:headless`) | Windows x64 | `PASS`, 0 | „Product headless suite passed (366 headless files, no native GUI executed)“; 15:12–16:02 am 25.11. Parallel lief nichts außer dem Schreiben dieses Berichts in Scratch-Dateien. Ein erster Lauf auf `3ba2b8fb` stoppte an einer festgeschriebenen Prüfsumme (übernächste Zeile). `33595449` ändert danach nur einen Dokumentabsatz. |
| Rust / Clippy, Stand der achten Übergabe | `cargo test --locked` und `cargo clippy --all-targets --locked -- -D warnings` in `apps/datasecure-standalone/tauri-contract`, Rust-Quellen von `927fb3bd` | Windows x64 | je `PASS`, 0 | 339 bestanden, 0 fehlgeschlagen, 3 ignoriert. Spätere Commits ändern keine Rust-Datei. Nur das Windows-Ziel. |
| Datenschutzkern, Differenzläufe, Stand der achten Übergabe | Scratch-Skripte: RC178-Kern gegen `3ba2b8fb`, 18 600 Fälle in fünf Profilen, einmal wie geschrieben, einmal mit jedem Punkt als `\.`; Kern von `927fb3bd` gegen `3ba2b8fb`, 9 600 Fälle mit Zugangsdaten in Anführungszeichen | Windows x64 | 0 neue Stopps in allen drei Läufen | „Mehr sichtbar“ nur die zehn gewollten Fälle von R-024; 420 behobene Stopps wie zuvor; mit maskiertem Punkt 5 314 Fälle mit weniger Klartext; bei den Zugangsdaten 2 700. Kein Bestandteil des Repositorys; erfundene Sätze aus wenigen Bausteinen. |
| R-033, Text gegen Word | Scratch-Skript: 24 Zeilen je einmal als Text und aus einem erzeugten DOCX, Extraktor und Kern am RC178-Stand und am Endstand; im Repository `tests/test-privacy-office-markdown-abbreviations.js` | Windows x64 | RC178: 7 von 24 anders; Endstand: 0 | Der neue Test schlägt am Stand vor `3ba2b8fb` fehl. |
| Gezielt, Stand der achten Übergabe | 106 Testdateien der Suite, die den Datenschutzkern laden, dazu `tests/test-standalone-workspace.js` (535), `tests/test-standalone-desktop-contract.js` (43) | Windows x64 | je `PASS`, 0 | Der erste Suite-Lauf auf `3ba2b8fb` stoppte nach zwei Minuten an `tests/test-sensitive-field-coverage.js`: Der Test schreibt die Prüfsumme der Label-Ausdrücke fest, die `3ba2b8fb` bewusst geändert hat. `997b55bc` trägt die neuen Werte ein. Danach liefen diese 106 Dateien vorab, vier gleichzeitig. |
| Verfälschungsprobe R-032, Stand der achten Übergabe | zwei Scratch-Skripte: 42 und 13 gezielte Änderungen der Schließ-Logik in `frontend/workspace.js`, je `tests/test-standalone-workspace.js` | Windows x64 | 53 von 55 erkannt | Nicht erkannt: ein Absicherungszweig nach fehlgeschlagener Pause und die Laufbindung der übernommenen Pause. |
| Gegenprüfungen dieser Runde | fünf unabhängige Read-only-Läufe (Schließ-Logik; Hülle, Diagnosepaket, Zoom und Prüfskript; Kontrollkästchen; Zugangsdaten in Anführungszeichen; maskierter Punkt) | Windows x64 | Einwände in jedem Lauf, zwei davon schwer (Kontrollkästchen verhindert Namenserkennung; offener Personenhinweis im Wert) | Ergebnis je Lauf in BEFUNDE.md. Die letzte Ergänzung des Kerns (`z. Hd.`, Nummernlabels) ist nicht erneut gegengeprüft. |
| Abhängigkeiten, Stand der achten Übergabe | `npm run audit:standalone` mit `cargo-audit 0.23.0` im Pfad | Windows x64, online | `PASS`, 0 | 445 Crates gegen 1 568 Advisories, 0 Befunde, 10 Hinweise; vier paketierte JavaScript-Lockfiles 0 Befunde; Entwicklungsabhängigkeiten 10 Befunde wie zuvor. Am Lock der vorigen Übergabe: `FAIL` mit `url` und `cookie`. |
| Dokumentation, Stand der achten Übergabe | `npm run test:docs` auf dem Stand von `33595449` | Windows x64 | `PASS`, 0 | Fünf Testdateien bestanden; die beiden Dokumenttests nach dem Dokumentcommit wiederholt. |
| Konverter, Stand der achten Übergabe | `npm run test:standalone:conversion` auf dem Stand von `33595449` | Windows x64 | `PASS`, 0 | echte isolierte Konverterkinder; 21 passive PDF-Gruppen; hinterlässt zwei `.tmp-standalone-package-*`-Ordner, die ich entfernt habe. |
| Windows x64 Paket, Stand der achten Übergabe | `node scripts/prepare-standalone-runtime.mjs`, `cargo build --release --locked`, `node scripts/build-standalone-package.mjs`, `node scripts/verify-standalone-package.mjs`, `node tests/test-standalone-package-smoke.mjs` auf `3ba2b8fb` | Windows x64 | je `PASS`, 0 | ZIP-SHA-256 `0d6bccd0313acb29935d3708094edf7bc8cac511b9fcaa695d36849b10150549`, 113 635 134 Bytes, 1 203 Einträge, Build `46dd498f`. Der Smoke-Test eines vorläufigen Pakets schlug fehl, weil ich währenddessen seinen Arbeitsordner gelöscht hatte. |
| Windows x64 Start mit Außenverbindungsprüfung, Stand der achten Übergabe | `tests/manual/standalone-native-windows-launch.ps1 -Archive … -AssertReviewWindow -AssertWorkspace -AssertNoListeners -AssertNoOutbound -EmitEvidence` gegen das Paket `0d6bccd0…` | Windows x64, online mit IPv6 | `PASS`, 0 | Start 1 800 ms, Beobachtungsfenster 77 s, 4 873 Stichproben, kein Lesefehler, keine Verbindung, 0 TCP-Listener, 0 UDP-Endpunkte. |
| Windows x64 Oberfläche, Stand der achten Übergabe | eigenes Startskript, Bedienung per Windows-UI-Automation, Paket `0d6bccd0…`; davor ein vorläufiges Paket (`a7b443a2…`) | Windows x64, isoliertes Profil | beobachtet, keine Abnahme | siehe „Nativer Windows-Lauf“, Abschnitt „Runde vom 25.11. nachmittags“ |
| Cowork-Plugin, Stand der achten Übergabe | `npm run build`, `npm run test:plugin-zip`, `npm run validate:claude-local` | Windows x64 | je `PASS`, 0 | Ausgeführt auf `9dc22477` (Stand `33595449`, dazu nur der Bericht). Plugin-ZIP 319 Einträge, SHA-256 `d18f690d…`. Der Bau verlangt einen sauberen Arbeitsbaum und lief deshalb nach dem ersten Berichtscommit. Die Änderung am Datenschutzkern (`3ba2b8fb`) ist im Plugin enthalten. |
| `git diff --check`, Stand der achten Übergabe | `git diff --check 7de6aba6 HEAD` und `git diff --cached --check` für den Bericht | — | `PASS`, keine Ausgabe | — |
| Headless, Stand der siebten Übergabe | `node tests/run-product-suite.js headless` auf `2ce74b9f` (entspricht `npm run test:product:headless`) | Windows x64 | `PASS`, 0 | „Product headless suite passed (365 headless files, no native GUI executed)“; 09:58–10:51 am 25.11. Parallel liefen nur das Abdeckungswerkzeug und kleine Prüfskripte für diesen Bericht. |
| Rust / Clippy, Stand der siebten Übergabe | `cargo test --locked` und `cargo clippy --all-targets --locked -- -D warnings` in `apps/datasecure-standalone/tauri-contract`, Rust-Quellen von `5f670a20` | Windows x64 | je `PASS`, 0 | 338 bestanden, 0 fehlgeschlagen, 3 ignoriert (fünf neue Tests der Schließanfrage). `2ce74b9f` ändert keine Rust-Datei. Nur das Windows-Ziel. |
| Gezielt, Stand der siebten Übergabe | `tests/test-standalone-workspace.js` (534), `tests/test-standalone-desktop-contract.js` (42), `tests/test-standalone-linux-sandbox-workflow.js`, dazu die übrigen zehn Testdateien, die die Standalone-Oberfläche lesen | Windows x64 | je `PASS`, 0 | Neu: 15 Abläufe der Rückfrage beim Schließen, ein Quelltextvertrag der Hülle. |
| Verfälschungsprobe R-032 | Scratch-Skript: 42 gezielte Änderungen der Schließ-Logik in `frontend/workspace.js`, je `tests/test-standalone-workspace.js`; die Datei wird danach wiederhergestellt | Windows x64 | alle 42 erkannt | Kein Bestandteil des Repositorys. Vier absichernde Zeilen haben keinen eigenen Test (BEFUNDE.md). Die Frist der Hülle ist nur am Quelltext festgehalten. |
| Fachsichten und Gegenprüfungen R-032 | drei unabhängige Read-only-Läufe vor der Entscheidung (Laufzeit, Datenschutz, Bedienung); zwei auf dem Arbeitsstand vor `5f670a20`; einer auf `5f670a20` | Windows x64 | vor der Entscheidung übereinstimmend „Schließen an das vorhandene Pausieren binden“; danach 13 Einwände, zuletzt kein Zustand ohne Schließmöglichkeit | Einwände und ihr Ergebnis in BEFUNDE.md. Die Änderungen nach der letzten Gegenprüfung (`2ce74b9f`) sind nicht erneut gegengeprüft. |
| Dokumentation, Stand der siebten Übergabe | `npm run test:docs` auf `2ce74b9f` | Windows x64 | `PASS`, 0 | Fünf Testdateien bestanden; nach dem Berichtscommit wiederholt. |
| Konverter, Stand der siebten Übergabe | nicht erneut ausgeführt | — | — | Seit `56d7c744` ist kein Konverter- und kein Core-Code geändert (`git diff --stat 56d7c744 2ce74b9f -- plugins native` ist leer); es gilt der Lauf auf `56d7c744`. |
| Windows x64 Paket, Stand der siebten Übergabe | `node scripts/prepare-standalone-runtime.mjs`, `cargo build --release --locked`, `node scripts/build-standalone-package.mjs`, `node scripts/verify-standalone-package.mjs`, `node tests/test-standalone-package-smoke.mjs` auf `2ce74b9f` | Windows x64 | je `PASS`, 0 | ZIP-SHA-256 `721512f002c7f51c8080024805492744c5bf4ea3718741a99fbfe40c67e4963d`, 113 633 747 Bytes, 1 203 Einträge, Build `ebc54e3c`. Die Pakete der Vorstände wurden vorher aus `dist/` verschoben. |
| Windows x64 Start mit Außenverbindungsprüfung, Stand der siebten Übergabe | `tests/manual/standalone-native-windows-launch.ps1 -Archive … -AssertReviewWindow -AssertWorkspace -AssertNoListeners -AssertNoOutbound -EmitEvidence` gegen das Paket `721512f0…` | Windows x64, online mit IPv6 | `PASS`, 0 | Start 2 127 ms, Beobachtungsfenster 77 s mit Haupt- und Prüffenster, 2 841 Stichproben, kein Lesefehler, keine Verbindung, 0 TCP-Listener, 0 UDP-Endpunkte. Der Abbau der Probe schließt das Fenster über die neue Schließanfrage; Wartezeit 154 ms von 20 000 ms. |
| Windows x64 Oberfläche, R-032 | eigenes Startskript, Bedienung per Windows-UI-Automation, Paket `721512f0…`; davor ein vorläufiges Paket der ersten Fassung (`a89c9a5d…`) | Windows x64, isoliertes Profil | beobachtet, keine Abnahme | siehe „Nativer Windows-Lauf“, Abschnitt „R-032“ |
| Cowork-Plugin, Stand der siebten Übergabe | `npm run build`, `npm run test:plugin-zip`, `npm run validate:claude-local` | Windows x64 | je `PASS`, 0 | Ausgeführt auf `3ff9fc07` (Produktstand `2ce74b9f`, dazu nur der Bericht). Plugin-ZIP 319 Einträge, SHA-256 `5b98d468…`. Der Bau verlangt einen sauberen Arbeitsbaum und lief deshalb nach dem ersten Berichtscommit. Die Änderung berührt das Plugin nicht (Standalone-Hülle und -Oberfläche, Tests, Dokumente). |
| `git diff --check`, Stand der siebten Übergabe | `git diff --check aa102cb5 HEAD` und `git diff --cached --check` für den Bericht | — | `PASS`, keine Ausgabe | — |
| Headless, Stand der sechsten Übergabe | `node tests/run-product-suite.js headless` auf `e66bab8f` (entspricht `npm run test:product:headless`) | Windows x64 | `PASS`, 0 | „Product headless suite passed (365 headless files, no native GUI executed)“; 19:33–20:24 am 24.11. Parallel lief kurz `npm run test:docs`. Zwei frühere Läufe dieser Nacharbeit, auf `7eefdcd4` und `4c98d621`, habe ich abgebrochen, als die zweite und die dritte Gegenprüfung weitere Änderungen nötig machten; für diese Zwischenstände gibt es kein Suite-Ergebnis. |
| Rust / Clippy, Stand der sechsten Übergabe | nicht erneut ausgeführt | — | — | Seit `56d7c744` ist keine Rust-Datei geändert (`git diff --stat 56d7c744 e66bab8f -- apps/datasecure-standalone/tauri-contract` ist leer); es gilt der Lauf auf `56d7c744`. Der Release-Bau für das Paket lief durch. |
| Gezielt, Stand der sechsten Übergabe | `tests/test-standalone-workspace.js` (519), `tests/test-standalone-review-frontend.js` (74), `tests/test-workflow-presentation.js` (55), `tests/test-standalone-document-review-frontend.js` (308), `tests/test-standalone-frontend.js` (52), `tests/test-standalone-loaded-frontend-contract.js` (4), `tests/test-native-smoke-integrity.js` (83), `tests/test-standalone-desktop-contract.js` (41); `tests/manual/standalone-native-windows-launch.ps1 -ValidateOutboundOnly` | Windows x64 | je `PASS`, 0 | Neu: der Wächter über die Zähltexte, je ein Fall für Einzahl und Mehrzahl der Statusdarstellung und der Dokumentnachbearbeitung, die Bindungen für den Beobachtungsweg, das Messskript und das Wartebudget. |
| Mutationsprobe der Startprobe | Scratch-Skript: neun verfälschte Kopien von `tests/manual/standalone-native-windows-launch.ps1`, je `-ValidateOutboundOnly` | Windows x64 | sieben abgelehnt, zwei bestehen (`Stop` ohne Warten, `Start` ohne Zurücksetzen); die unveränderte Kopie besteht | Kein Bestandteil des Repositorys. Die beiden bestehenden ändern in diesem Skript kein Prüfergebnis. Nicht erfasst: dass ein einzelner Fehler der Abtastung gezählt wird; der Zweig für Hosts ohne IPv6. |
| Wächterregel gegen alte Stände | Scratch-Skript mit der ersten Regel des Wächtertests gegen `cebc39a0`, `907efc14`, `7eefdcd4` und den Endstand; dazu vier einzeln zurückgedrehte Korrekturen im Arbeitsbaum (danach wiederhergestellt), je `tests/test-standalone-workspace.js` | Windows x64 | 71, 56, 15 und 0 Stellen; alle vier Rückfälle gemeldet | Belegt, dass der Test die bekannte Textklasse erkennt, nicht, dass sie vollständig ist. |
| Gegenprüfungen der Nacharbeit | drei unabhängige Read-only-Läufe, auf `907efc14`, `7eefdcd4` und `4c98d621`, mit eigenen Skripten und Mutationen | Windows x64 | erste: neun Einwände, zum Produkt nur die Zähltexte; zweite: ein von mir erzeugter Textfehler, rund fünfzehn übersehene Zähltexte, drei bestehende Verfälschungen der Probe; dritte: zwei weitere Zähltexte, die in `1126dc36` geänderten Sätze ohne Fund | Einwände und ihr Ergebnis in BEFUNDE.md. Die Änderung nach der dritten Gegenprüfung (`e66bab8f`) ist nicht erneut gegengeprüft. |
| Dokumentation, Stand der sechsten Übergabe | `npm run test:docs` auf `e66bab8f` | Windows x64 | `PASS`, 0 | Fünf Testdateien bestanden; nach dem Berichtscommit wiederholt. |
| Konverter, Stand der sechsten Übergabe | nicht erneut ausgeführt | — | — | Seit `56d7c744` ist kein Konverter- und kein Core-Code geändert; es gilt der Lauf auf `56d7c744`. |
| Windows x64 Paket, Stand der sechsten Übergabe | `node scripts/prepare-standalone-runtime.mjs`, `cargo build --release --locked`, `node scripts/build-standalone-package.mjs`, `node scripts/verify-standalone-package.mjs`, `node tests/test-standalone-package-smoke.mjs` auf `e66bab8f` | Windows x64 | je `PASS`, 0 | ZIP-SHA-256 `1c6c505d345237c1afd82257e0d9d48dbec27c4505ef9802e58d54c70118141c`, 113 629 295 Bytes, 1 203 Einträge, Build `bac4432a`. Die Pakete der Vorstände (`1c672ef4…`, `30bdd541…`, `ba19bb7d…`, `0aa6b130…`) wurden vorher aus `dist/` verschoben. |
| Windows x64 Start mit Außenverbindungsprüfung, Stand der sechsten Übergabe | `tests/manual/standalone-native-windows-launch.ps1 -Archive … -AssertReviewWindow -AssertWorkspace -AssertNoListeners -AssertNoOutbound -EmitEvidence` gegen das Paket `1c6c505d…` | Windows x64, online mit IPv6 | `PASS`, 0 | Start 1 891 ms, Beobachtungsfenster 77 s mit Haupt- und Prüffenster, 2 872 Stichproben, kein Lesefehler, IPv6-Kontrolle und Kontrolle über den Hintergrundthread ausgeführt, keine Verbindung, kein Versuch zum lokalen Hostnamen, 0 TCP-Listener, 0 UDP-Endpunkte; Abbau-Wartezeit 313 ms von 20 000 ms. Dieselbe Probe bestand zuvor an den Paketen der Zwischenstände `7eefdcd4` und `4c98d621` (3 729 und 3 953 Stichproben). |
| Windows x64 Oberfläche, Stand der sechsten Übergabe | eigenes Startskript, Bedienung per Windows-UI-Automation, Pakete `30bdd541…` (Stand `907efc14`), `ba19bb7d…` (Stand `7eefdcd4`), `0aa6b130…` (Stand `4c98d621`) und `1c6c505d…` | Windows x64, isoliertes Profil | beobachtet, keine Abnahme | siehe „Nativer Windows-Lauf“, Abschnitt „Nacharbeit“ |
| Cowork-Plugin, Stand der sechsten Übergabe | `npm run build`, `npm run test:plugin-zip`, `npm run validate:claude-local` | Windows x64 | je `PASS`, 0 | Ausgeführt auf `aeb9d0c0` (Produktstand `e66bab8f`, dazu nur der Bericht). Plugin-ZIP 319 Einträge, SHA-256 `af4e50ae…`. Der Bau verlangt einen sauberen Arbeitsbaum und lief deshalb nach dem ersten Berichtscommit. Die Nacharbeit berührt das Plugin nicht (Texte der Standalone-Oberfläche, Prüfskripte, Tests, ein Dokument). |
| `git diff --check`, Stand der sechsten Übergabe | `git diff --check a1e4bc9b HEAD` und `git diff --cached --check` für den Bericht | — | `PASS`, keine Ausgabe | — |
| Headless, Stand der fünften Übergabe | `node tests/run-product-suite.js headless` auf `56d7c744` (entspricht `npm run test:product:headless`) | Windows x64 | `PASS`, 0 | „Product headless suite passed (365 headless files, no native GUI executed)“; 14:05–14:57 am 24.11. Parallel liefen die Startproben, die Messungen und der Verarbeitungslauf am neuen Paket. |
| Rust / Clippy, Stand der fünften Übergabe | `cargo test --locked` und `cargo clippy --all-targets --locked -- -D warnings` in `apps/datasecure-standalone/tauri-contract` auf `56d7c744` | Windows x64 | je `PASS`, 0 | 333 bestanden, 0 fehlgeschlagen, 3 ignoriert. Nur das Windows-Ziel. |
| Gezielt, Stand der fünften Übergabe | `tests/test-native-smoke-integrity.js` (83), `tests/test-standalone-desktop-contract.js` (41), Vertragsmodi der Startprobe: `-ValidateReadinessOnly` (66 Gruppen), `-ValidateOutboundOnly` | Windows x64 | je `PASS`, 0 | Neu: drei Fälle zur Außenverbindungsprüfung, ein Fall zur genauen Schalterzeichenkette beider Fenster. |
| Gegenprüfung R-031 | ein unabhängiger Read-only-Lauf (Datenschutz-Prüfer) auf dem Arbeitsstand vor den Commits, mit eigenen Skripten und Mutationen des Beobachters | Windows x64 | Schalter und Verdrahtung nicht widerlegt; sechs Einwände | Einwände und ihr Ergebnis in BEFUNDE.md. Die danach eingearbeiteten Änderungen sind nicht erneut gegengeprüft. |
| Dokumentation, Stand der fünften Übergabe | `npm run test:docs`, `node tests/test-current-document-links.js`, `node tests/test-current-documentation-contract.js` auf `56d7c744` | Windows x64 | je `PASS`, 0 | — |
| Konverter, Stand der fünften Übergabe | `npm run test:standalone:conversion` auf `56d7c744` | Windows x64 | `PASS`, 0 | hinterlässt Ordner `.tmp-standalone-package-*` im Repository-Root, von mir entfernt |
| Windows x64 Paket, Stand der fünften Übergabe | `node scripts/prepare-standalone-runtime.mjs`, `cargo build --release --locked`, `node scripts/build-standalone-package.mjs`, `node scripts/verify-standalone-package.mjs`, `node tests/test-standalone-package-smoke.mjs` auf `56d7c744` | Windows x64 | je `PASS`, 0 | ZIP-SHA-256 `1c672ef4be13f55858a580d2b73782b0b627bfbcfcac31761ded7ec0f86c4495`, 113 628 275 Bytes, 1 203 Einträge, Build `9fe7076e`. Das Paket des vorherigen Stands (`cec20d6e…`) wurde vorher aus `dist/` verschoben. |
| Windows x64 Start mit Außenverbindungsprüfung, Stand der fünften Übergabe | `tests/manual/standalone-native-windows-launch.ps1 -Archive … -AssertWorkspace -AssertNoListeners -AssertNoOutbound -EmitEvidence`; dasselbe mit `-AssertReviewWindow`; dasselbe gegen das Paket `cec20d6e…` | Windows x64, online mit IPv6 | neues Paket `PASS`, 0 (Haupt- und Prüffenster); bisheriges Paket `FAIL` wie verlangt (`STANDALONE_NATIVE_NETWORK_OUTBOUND_DETECTED`) | Neues Paket: Fenster 77 s, 3 165 und 2 477 Stichproben, kein Lesefehler, keine Verbindung, 0 TCP-Listener, 0 UDP-Endpunkte. Bisheriges Paket: WebView2, IPv6, Port 443. |
| Windows x64 Messung, Stand der fünften Übergabe | `tests/manual/measure-standalone-native-windows.ps1 -Archive … -ExpectedSha256 1c672ef4… -Iterations 3 -AssertNoListeners -AssertNoOutbound` | Windows x64 | `PASS`, 0 | p50 1 948 ms, 0 TCP-Listener, kein UDP-Endpunkt, keine Verbindung nach außen in drei Starts mit je 77 s Beobachtung. |
| Netzverkehr, Stand der fünften Übergabe | Scratch-Skript wie beim vorherigen Stand: Paket `1c672ef4…`, 600 s Betriebssystemtabellen mit einem Verarbeitungslauf; 100 s mit Netzprotokoll von Chromium | Windows x64, online mit IPv6, WebView2 158.0.4370.33 | beobachtet, keine Abnahme | 20 814 Stichproben, kein TCP- und kein UDP-Endpunkt. Netzprotokoll: keine Anfrage nach außen; aufgelöst nur `tauri.localhost`; ein UDP-Socket ohne gesendetes Paket; ein Versuch zu `localhost:80`. Kein Bestandteil des Repositorys. |
| Windows x64 Oberfläche, R-031 | eigenes Startskript, Bedienung per Windows-UI-Automation, Paket `1c672ef4…` und ein Paket gleichen Schalterstands davor | Windows x64, isoliertes Profil | beobachtet, keine Abnahme | siehe „Nativer Windows-Lauf“, Abschnitt „Nach R-031“ |
| Cowork-Plugin, Stand der fünften Übergabe | `npm run build`, `npm run test:plugin-zip`, `npm run validate:claude-local` | Windows x64 | je `PASS`, 0 | Ausgeführt auf `d2da4689` (Produktstand `56d7c744`, dazu nur der Bericht). Plugin-ZIP 319 Einträge, SHA-256 `832397b1…`. Der Bau verlangt einen sauberen Arbeitsbaum und lief deshalb nach dem ersten Berichtscommit. Die Änderung berührt das Plugin nicht (Fensterkonfiguration der Standalone-App, Prüfskripte). |
| Headless nach dem Workflow-Eintrag | `node tests/run-product-suite.js headless` auf `0f35696e` | Windows x64 | `PASS`, 0 | 365 Dateien; 15:44–16:34 am 24.11. Geändert sind gegenüber `56d7c744` nur Startprobe, Workflow, zwei Tests und ein Dokument. |
| Release-Workflow, Probenaufruf | `tests/manual/standalone-native-windows-launch.ps1 -Archive … -AssertReviewWindow -AssertWorkspace -EmitEvidence -AssertNoOutbound` lokal gegen das Paket `1c672ef4…`; dazu `tests/test-runtime-release-path.mjs`, `tests/test-test-path-separation.js`, `tests/test-windows-native-contract.mjs`, `tests/test-native-smoke-integrity.js` (83) | Windows x64 | je `PASS`, 0 | Fenster 77 s, 4 246 Stichproben, IPv6-Kontrolle ausgeführt, keine Verbindung. Der Workflow `release-evidence.yml` selbst ist nicht gestartet worden (Projektregel); auf dem gehosteten Runner ist der Schritt damit unbelegt. |
| `git diff --check`, Stand der fünften Übergabe | `git diff --check af0a1d52 HEAD` und `git diff --cached --check` für den Bericht | — | `PASS`, keine Ausgabe | — |
| Headless, Stand der vierten Übergabe | `node tests/run-product-suite.js headless` auf `0b99529c` (entspricht `npm run test:product:headless`) | Windows x64 | `PASS`, 0 | „Product headless suite passed (365 headless files, no native GUI executed)“; 09:33–10:30 am 24.11. Parallel liefen der native Lauf zu R-028, ein Verarbeitungslauf in der App und `npm run test:docs`, dazu weiter der hängengebliebene Python-Prozess. |
| Rust / Clippy, Stand der vierten Übergabe | `cargo test --locked` und `cargo clippy --all-targets --locked -- -D warnings` in `apps/datasecure-standalone/tauri-contract`, Rust-Quellen von `b71439b2` | Windows x64 | je `PASS`, 0 | 333 bestanden, 0 fehlgeschlagen, 3 ignoriert (sieben neue Tests). Nur das Windows-Ziel. |
| Mutationsprobe R-028 | Scratch-Skript: acht gezielte Verfälschungen von `private_namespace.rs` und `main.rs`, je `cargo test --locked <Filter>`, danach Dateien zurückgesetzt und verglichen | Windows x64 | alle acht erkannt | Kein Bestandteil des Repositorys. Nicht erfasst: die Zahl der Wiederholungen um eins, und ob die vier Aufrufstellen in `spawn_sidecar` einzeln zurückgedreht werden (dafür der Quelltextvertrag). |
| Gezielt, Stand der vierten Übergabe | `tests/test-native-smoke-integrity.js` (81), `tests/test-standalone-desktop-contract.js` (40), `tests/test-standalone-workspace.js` (518), `tests/test-standalone-frontend.js` (52) | Windows x64 | je `PASS`, 0 | Neu oder erweitert: vier Fälle zur Startprobe und zum Messskript, ein Quelltextvertrag der Shell, drei Fälle der Oberfläche. |
| Gegenprüfung R-028 bis R-030 | zwei unabhängige Read-only-Läufe (Datenschutz- und Laufzeit-Prüfer) auf dem Arbeitsstand vor den Commits, mit eigenen Skripten und einzelnen Node-Tests | Windows x64 | keine Aufweichung der Schutzgrenze, nichts durchgelassen; neun Einwände | Beide am Schrittlimit beendet, Berichte auf Nachfrage. Einwände und ihr Ergebnis in BEFUNDE.md. Die danach eingearbeiteten Änderungen sind nicht erneut gegengeprüft. |
| Dokumentation, Stand der vierten Übergabe | `npm run test:docs`, `node tests/test-current-document-links.js`, `node tests/test-current-documentation-contract.js` auf `0b99529c` | Windows x64 | je `PASS`, 0 | — |
| Konverter, Stand der vierten Übergabe | `npm run test:standalone:conversion` auf `0b99529c` | Windows x64 | `PASS`, 0 | echte isolierte Konverterkinder; hinterlässt Ordner `.tmp-standalone-package-*` im Repository-Root, von mir entfernt |
| Windows x64 Paket, Stand der vierten Übergabe | `node scripts/prepare-standalone-runtime.mjs`, `cargo build --release --locked`, `node scripts/build-standalone-package.mjs`, `node scripts/verify-standalone-package.mjs` auf `b71439b2`; `node tests/test-standalone-package-smoke.mjs` auf `0b99529c` gegen dasselbe Paket | Windows x64 | je `PASS`, 0 | ZIP-SHA-256 `cec20d6e528dec4e039f8dac058b036a2e5fa5e1c574ad363e4b94d8d38b2346`, 113 627 095 Bytes, 1 203 Einträge, Build `b4466f2a`. Das Paket des vorherigen Stands (`b30c5511…`) wurde vorher aus `dist/` verschoben. |
| Windows x64 Start, alte Probe | instrumentierte Kopie von `tests/manual/standalone-native-windows-launch.ps1` am Stand `e92d5b12`, `-Archive … -AssertWorkspace -AssertNoListeners -EmitEvidence`, 11 Läufe gegen das Paket `b30c5511…` | Windows x64 | 8 `FAIL` (`STANDALONE_NATIVE_NETWORK_ENDPOINT_UNATTRIBUTED`), 3 `PASS` | In allen acht Fällen dieselben Merkmale: WebView2-Netzwerkdienst, gültige Microsoft-Signatur, `own_profile: false` wegen `…\webview\main\EBWebView` (R-029). Die Kopie liegt außerhalb des Repositorys. |
| Windows x64 Start, Stand der vierten Übergabe | dieselbe Probe am Stand `0b99529c`, 14 Läufe gegen das Paket `cec20d6e…`; davor 12 Läufe einer Vorfassung gegen `b30c5511…` | Windows x64 | 14 von 14 `PASS`, 0; Vorfassung 12 von 12 | Kein TCP-Listener (er hätte die Probe abgebrochen); in 4 der 14 Läufe ein zugeordneter UDP-Endpunkt (`["msedgewebview2.exe"]`), sonst keiner. Abbau-Wartezeit 138 bis 273 ms von 20 000 ms. |
| Windows x64 Messung, Stand der vierten Übergabe | `tests/manual/measure-standalone-native-windows.ps1 -Archive … -ExpectedSha256 cec20d6e… -Iterations 10 -AssertNoListeners` am Stand `0b99529c` | Windows x64 | `PASS`, 0; am Stand `b11a6131` `FAIL` in Wiederholung 1 | p50 1 993 ms, p95 2 015 ms, 0 TCP-Listener, kein UDP-Endpunkt in dieser Serie. Der Fehlschlag davor ist der zweite Teil von R-030 (Zeile der App auf dem Fehlerkanal). Die Messung mit 30 Starts habe ich nicht ausgeführt. |
| Windows x64 Oberfläche, R-028 | eigenes Startskript nach dem Muster von `tests/manual/standalone-native-workspace-gui.ps1` mit einem Halterprozess (Löschzugriff auf einen Ordner des Testprofils), Bedienung per Windows-UI-Automation, Pakete `b30c5511…` und `cec20d6e…` | Windows x64, isoliertes Profil | beobachtet, keine Abnahme | siehe „Nativer Windows-Lauf“, Abschnitt „Nach R-028 bis R-030“ |
| Cowork-Plugin, Stand der vierten Übergabe | `npm run build`, `npm run test:plugin-zip`, `npm run validate:claude-local` | Windows x64 | je `PASS`, 0 | Ausgeführt auf `14e3d87b` (Produktstand `0b99529c`, dazu nur der Bericht). Plugin-ZIP 319 Einträge, SHA-256 `5c669b7c…`. Der Bau verlangt einen sauberen Arbeitsbaum und lief deshalb nach dem ersten Berichtscommit. Die Änderungen dieser Runde berühren das Plugin nicht (Rust-Shell, Standalone-Oberfläche, Prüfskripte). |
| Netzverkehr, Stand der vierten Übergabe | Scratch-Skript: Paket `cec20d6e…` im isolierten Profil, Betriebssystemtabellen für TCP und UDP je Prozess rund alle 23 ms, Positivkontrolle je Lauf; 600 s unverändert, 280 s mit Netzprotokoll von Chromium, je ein Versuch mit zwei und mit fünf zusätzlichen Startschaltern (100 s und 150 s) | Windows x64, online mit IPv6, WebView2 158.0.4370.33 | beobachtet, keine Abnahme | Unverändert: HTTPS zu `config.edge.skype.com` (2 Anfragen beim Start) und `edge.microsoft.com` (8 Anfragen des Komponenten-Updaters in 280 s), Auflösung von `wpad`; Shell und Core ohne Verbindung. Mit den Schaltern keine Anfrage nach außen, App arbeitsbereit, mit fünf Schaltern ein Verarbeitungslauf abgeschlossen. Kein Bestandteil des Repositorys. R-031. |
| `git diff --check`, Stand der vierten Übergabe | `git diff --check e92d5b12 HEAD` und `git diff --cached --check` für den Bericht | — | `PASS`, keine Ausgabe | — |
| Headless, Stand der dritten Übergabe | `node tests/run-product-suite.js headless` auf `283e6ed9` (entspricht `npm run test:product:headless`) | Windows x64 | `PASS`, 0 | „Product headless suite passed (365 headless files, no native GUI executed)“; 23:19–00:13. Parallel liefen zeitweise der Differenzlauf, `cargo test`, Clippy und die Zufallsläufe der fünften Gegenprüfung, dazu durchgehend ein hängengebliebener Python-Prozess aus dieser Sitzung (gestartet 18:49, vermutlich von einer früheren Gegenprüfung; belegt einen von 16 Kernen und läuft noch, weil mir das Beenden nicht erlaubt wurde). `ebe526ec` kam danach und ändert nur ein Dokument; die Dokumenttests liefen darauf erneut. |
| Headless, Stand der zweiten Übergabe | derselbe Befehl auf `ffab4fa7` | Windows x64 | `PASS`, 0 | 364 Dateien; 20:25–21:19, parallel lief der Differenzlauf |
| Headless auf `d5992265` | derselbe Befehl auf `d5992265` | Windows x64 | `PASS`, 0 | 364 Dateien. Die Suite meldete den Fehler der Zuordnung nicht, den `ffab4fa7` behebt. |
| Headless auf `a0d3e340` | derselbe Befehl | Windows x64 | abgebrochen, kein Ergebnis | Von mir nach rund elf Minuten gestoppt, als die Regressionen sichtbar wurden. Für diesen Stand gibt es keinen vollständigen Lauf. |
| Feste Regressionssammlung, Stand der dritten Übergabe | `node tests/make-fixtures.js && node tests/test-pii-regression.js` auf dem Stand von `283e6ed9` | Windows x64 | `PASS`, 0 | 164 Fälle. Am Stand `a0d3e340`: 163 bestanden, 1 fehlgeschlagen. |
| Gezielt, Stand der dritten Übergabe | `tests/test-privacy-inline-credentials.js` (7), `test-privacy-name-variants.js` (10), `test-privacy-time-periods.js` (1), `test-privacy-inflected-names.js` (3), `test-privacy-repeated-phones.js` (2), `test-markdown-retention.js` (15) | Windows x64 | je `PASS`, 0 | Die erste Datei enthält die Gegenfälle der vier widerlegten Fassungen von R-027. Sechs der zehn Fälle der zweiten Datei schlagen am Stand `a0d3e340` fehl, einer am Stand `d5992265`; geprüft an Kopien dieser Stände. |
| Differenzlauf, Stand der dritten Übergabe | Scratch-Skript: Kern von RC178 gegen den Kern von `283e6ed9`, 18 600 synthetische Fälle (93 Satzmuster, darunter 16 mit Zugangsdaten), fünf Profile, einzeln und als Zwei-Dokument-Lauf | Windows x64 | kein neuer Stopp, 10 gewollte Abweichungen (R-024) | 420 Fälle, die RC178 stoppte, laufen durch. Zahlen in BEFUNDE.md. Kein Bestandteil des Repositorys. |
| Fünfte Gegenprüfung zu R-027 | unabhängiger Read-only-Lauf mit eigenen Skripten auf `283e6ed9`: 3 915 handgeschriebene Fälle, 66 000 Zufallsläufe, 1 050 gezielte Fälle | Windows x64 | kein zusätzlich sichtbarer Klartext, kein neuer Stopp, keine Ausnahme | Am Schrittlimit beendet, Bericht auf Nachfrage. Drei Beobachtungen und die nicht mehr geprüften Punkte in BEFUNDE.md; vier davon habe ich selbst nachgeprüft (1 500, 400 und 400 Fälle, Laufzeit). |
| Dokumentation, Stand der dritten Übergabe | `npm run test:docs`, `node tests/test-current-document-links.js`, `node tests/test-current-documentation-contract.js` auf `ebe526ec` | Windows x64 | je `PASS`, 0 | — |
| Konverter, Stand der dritten Übergabe | `npm run test:standalone:conversion` auf `ebe526ec` | Windows x64 | `PASS`, 0 | echte isolierte Konverterkinder; hinterlässt zwei `.tmp-standalone-package-*`-Ordner im Repository-Root, von mir entfernt |
| Rust / Clippy, Stand der dritten Übergabe | `cargo test --locked` und `cargo clippy --all-targets --locked -- -D warnings` in `apps/datasecure-standalone/tauri-contract` auf `283e6ed9` | Windows x64 | je `PASS`, 0 | 326 bestanden, 0 fehlgeschlagen, 3 ignoriert. Nur das Windows-Ziel. R-027 ändert keinen Rust-Code. |
| macOS-Typcheck | `cargo check --locked --all-targets --target aarch64-apple-darwin` auf `a0d3e340` | Windows x64 als Host | `BLOCKED` | 42 Abhängigkeiten geprüft; das Build-Skript des Projekts verlangt den freigegebenen statischen macOS-Core, der hier fehlt. Nicht umgangen. |
| Cowork-Plugin, Stand der dritten Übergabe | `npm run build`, `npm run test:plugin-zip`, `npm run validate:claude-local` | Windows x64 | je `PASS`, 0 | Ausgeführt auf `85fdecf2` (Produktstand `ebe526ec`, dazu nur der Bericht). Plugin-ZIP 319 Einträge, SHA-256 `6d9bc082…`. Der Bau verlangt einen sauberen Arbeitsbaum und lief deshalb nach dem ersten Berichtscommit. |
| Windows x64 Paket, Stand der dritten Übergabe | `node scripts/prepare-standalone-runtime.mjs`, `cargo build --release --locked`, `node scripts/build-standalone-package.mjs`, `node scripts/verify-standalone-package.mjs`, `node tests/test-standalone-package-smoke.mjs` auf `ebe526ec` | Windows x64 | je `PASS`, 0 | ZIP-SHA-256 `b30c5511405bfc05fc09b2f14a04f5ff7155f3d54f281411853cc17cb5e37ffc`, 113 625 220 Bytes, 1 203 Einträge, Build `043e3b81`. Der Paketbau überschreibt nie; das Paket des vorherigen Stands (`bddfe85a…`) wurde vorher aus `dist/` verschoben. |
| Windows x64 Start, Stand der dritten Übergabe | `tests/manual/standalone-native-windows-launch.ps1 -Archive … -AssertWorkspace -AssertNoListeners -EmitEvidence`, sieben Versuche am 24.11. zwischen 00:24 und 00:37 | Windows x64 | Versuche 1 und 2 `FAIL` (`STANDALONE_NATIVE_NETWORK_ENDPOINT_UNATTRIBUTED`), 3 `FAIL` (Entpacken: Pfad nicht gefunden), 4 und 5 `FAIL` (`STANDALONE_NATIVE_WEBVIEW_INITIALIZATION_TIMEOUT`), 6 und 7 `PASS`, 0 | Versuche 1 und 2: R-029, ohne Parallelbetrieb; die Ursache ist seit `dbf98cbf` bekannt und behoben. Versuche 3 bis 5: In dieser Zeit hielt ein fremder Prozess den Temp-Ordner mit Löschzugriff offen; auch das Paket vom Vortag startete dann nicht (R-028). Versuche 6 und 7 nach Ende der Sperre: Start 1,9 s und 1,8 s, 9 Prozesse, 0 TCP-Listener, 0 UDP-Endpunkte. Am Vortag: `d5992265` im ersten Versuch bestanden, `ffab4fa7` im zweiten. |
| Windows x64 Oberfläche, Stand der dritten Übergabe | `tests/manual/standalone-native-workspace-gui.ps1 -Archive …`, Bedienung per Windows-UI-Automation, Builds `0dac7e18`, `1803bce7` und `043e3b81` | Windows x64, isoliertes Profil | beobachtet, keine Abnahme | siehe „Nativer Windows-Lauf“ |
| macOS Apple Silicon | — | — | `BLOCKED` (kein Mac) | Baseline-Beleg RC178: [Lauf 44744144419](https://github.com/renepuhlmannarbeit/msg_gbh_DataSecure/actions/runs/44744144419), Runner `macos-15`, Commit `13ed39ff` |
| macOS Intel | — | — | `BLOCKED` (kein Mac) | derselbe Lauf, Runner `macos-15-intel` |
| iOS-Simulator | — | — | `BLOCKED` (kein Xcode) | — |
| `git diff --check`, Stand der dritten Übergabe | `git diff --check 3908a921 HEAD` und `git diff --cached --check` für den Bericht | — | `PASS`, keine Ausgabe | — |
| Baseline Dokumentation | `npm run test:docs` auf `e88f1b8d` | Windows x64 | `PASS`, 0 | — |
| Baseline Headless | `node tests/run-product-suite.js headless` auf `e88f1b8d` | Windows x64 | `PASS` in zwei Abschnitten: Dateien 1–294 von 357 im Runner, 295–357 fortgesetzt; je Exit 0 | Erster Abschnitt brach an `tests/test-standalone-native-export.js` ab, weil die vorbereitete Laufzeit fehlte. Kein Produktfehler. |
| Reproduktion vor Fix | Scratch-Skripte gegen eine Kopie des Kerns von `dfed2d4e` | Windows x64 | Befunde reproduziert | „Müllers Auto“ und die zweite Telefonnummer bleiben stehen. |
| Erste Runde | Headless auf `e1afef0f` (361 Dateien), Konverter, Rust (321 bestanden), Plugin-Gates, Paket (`42965f3d…`), Start, Oberfläche | Windows x64 | je `PASS`, 0 | Stand der ersten Übergabe |

### Voraussetzungen der Headless-Suite

Der Checkout allein reicht für `npm run test:product:headless` nicht. Hergestellt
wurden, jeweils mit Projektskripten und hash-geprüften Eingaben:

| Voraussetzung | Weg | Bindung |
| --- | --- | --- |
| Node 22.23.2 | offizielles Archiv, lokal vorhanden | Archiv-SHA-256 `1177b413…` aus `native/runtime/runtime-contract.json`; `node.exe` `0d0f5e39…` |
| vier Pilot-Laufzeiten | `npm ci --prefix native/{markdown,ocr,pdfjs,graphics}/pilot --ignore-scripts --no-audit --no-fund` | Lockfiles |
| OCR-Modelle | lokale Kopie | SHA-256 aus `native/ocr/pilot/models.lock.json` |
| Ownership-Guard | `node scripts/build-ownership-guard.mjs --output … --fetch-official-inputs` | Artefakt `6d851daf…`, identisch zum RC178-Bau |
| gebündelte Laufzeit | `node scripts/build-runtime-target.mjs --target windows-x64 …` | wie Node |
| vorbereitete Standalone-Laufzeit | `node scripts/prepare-standalone-runtime.mjs` | — |

In RC178 nannte `docs/TESTING.md` nur die Markdown-Laufzeit. Seit `2e34d532`
stehen dort alle sechs Voraussetzungen.

### Nativer Windows-Lauf über die Oberfläche

Vom Anwender am 23.11.2026 ausdrücklich freigegeben. Technische Beobachtung,
keine E1/E2/E3-Abnahme. Nur erfundene Dateien. In den Runden bis zum 24.11.
meint „Endstand“ den Stand am Ende der jeweiligen Runde (Paket und Build in
der Überschrift), nicht den Endstand dieses Berichts.

**Erste Runde** (Build `5496fabe`, vier Dateien: TXT, DOCX, XLSX)

- **Start** – Kein Zweck vorbelegt, Start gesperrt mit „Bitte Aufgabe und
  Dateien auswählen.“. Der Dateidialog füllt nur den Katalog.
- **Nur umwandeln** – 3 Markdown-Dateien unter `DataSecure-Markdown`.
  Überschriften aus der deutschen Vorlagen-ID erkannt, „2019‑2024“ und
  „Nord‑West“ mit Strich, Datum `2023-03-15`. Keine automatische Navigation.
- **Automatisch maskieren** – 3 Dateien unter `DataSecure-Output`, daneben
  `Vertraulich` mit Dateizuordnung (CSV) und Pseudonym-Zuordnung (TXT, XLSX).
  „Hans Müllers Auto“ → „[PERSON_001] Auto“; drei Telefonvorkommen ersetzt,
  auch `0049`; „Müllerstraße“ bleibt.
- **Selbst entscheiden** – Ohne Rückfrage abgeschlossen. Die eingebettete
  Prüfung wurde deshalb nicht beobachtet.
- **Neu gefunden** – R-024 (Überredaktion eines Zeitraums als Ort) und R-025
  (Zähltexte ohne Einzahl).

**Stand der zweiten Übergabe** (Build `1803bce7` aus `ffab4fa7`, fünf Dateien: ein Lebenslauf
mit zwei Links, die den Namen enthalten; eine Teilnehmerliste mit zwei
Personen gleichen Nachnamens; eine Notiz mit allen neuen Schreibweisen; ein
Word-Dokument mit eingefügten Symbolen; eine CSV mit Vorspann)

- **Start** – wie oben; Fußzeile „Version 3.2.0-rc178 · Build 1803bce7“.
- **Automatisch maskieren, fünf Dateien** – „Anonymisierungslauf
  abgeschlossen mit Hinweisen. 5 technisch geprüfte anonymisierte Ergebnisse
  verfügbar.“
  - Lebenslauf: läuft durch. Beide Links als `[URL_REDACTED]`,
    „Unterschrift: [PERSON_001], [PERSON_001]“, „Im Zeitraum 2019-2024“
    bleibt stehen. Am Kern von RC178 stoppt dieselbe Datei mit
    `RESIDUAL_PII` (R-026; am Kern geprüft, nicht mit dem RC178-Paket).
  - Teilnehmerliste: „Anwesend: [PERSON_003], [PERSON_002]. Entschuldigt:
    [PERSON_002], [PERSON_003].“ Kein Vorname bleibt stehen. „Mo. bis Fr.“
    bleibt; der Nachname allein wird bei zwei gleichnamigen Personen zu
    `[PERSON_UNKLAR_001]`.
  - Notiz: „Hr. Müller“, „Müller, Hans“, `hans_mueller`, `hans.mueller` und
    der Name in zwei Links werden zu `[PERSON_002]`; im Link bleibt der Rest
    der Adresse (`https://example.org/team/[PERSON_002]`). „Müllerstraße“
    bleibt.
  - Word-Dokument: „Winkel α bis β, erledigt [Symbol].“
  - CSV: eine Spalte, mit Inhaltshinweis statt „vollständig“.
- **Vertrauliche Zuordnung** – Im Build des vorletzten Stands (`0dac7e18`)
  fehlte „Hans Müller“ in der Pseudonym-Zuordnung der Notiz; alle sieben
  Vorkommen galten als mehrdeutig. Im Endstand steht dort „[PERSON_002] ·
  PERSON · 7 Vorkommen → Hans Müller / Hr. Müller / Müller, Hans /
  hans-mueller / hans.mueller / hans_mueller“.
- **Nur umwandeln, zwei Dateien** – 2 Markdown-Dateien unter
  `DataSecure-Markdown`, „Lauf abgeschlossen mit Hinweisen“. Die CSV
  erscheint einspaltig; Leerzeichen der ersten Zeile stehen dort als
  `&#32;` (bestehende wörtliche Darstellung, im Rohtext schwer lesbar).
- **Einzahl** – Ein Lauf mit einer Datei: „1 Datei wird lokal verarbeitet.“,
  „1 technisch geprüftes anonymisiertes Ergebnis verfügbar.“, im Verlauf
  „1 Datei · 1 Ergebnis“.
- **Verlauf** – „Die letzten 5 Verarbeitungen · neueste zuerst“, drei Läufe
  mit eigener Kennung und eigenen Laufdetails. Keine automatische Navigation.
- **Originale** – SHA-256 und Änderungszeit der fünf Eingaben nach allen
  Läufen unverändert.
- **Diagnose** – zwei Dateien im Diagnoseordner; Suche nach Namen,
  Dateinamen und Ordnernamen ohne Treffer.
- **Beenden** – Fenster normal geschlossen; fünf Sekunden später kein
  Prozess aus dem Paketordner. Im Leerlauf geprüft, nicht während eines
  Stapels.
- **Nicht beobachtet** – „Selbst entscheiden“ und die eingebettete Prüfung,
  PDF, Scan und Bild, ein Exportfehler (das neue Diagnoseereignis trat nicht
  auf), Abbruch während eines Laufs, mehr als ein Fenster.

**Nach R-027** (Build `043e3b81` aus `ebe526ec`, 24.11.2026 ab 00:37; sechs
Dateien im automatischen Lauf: die fünf von oben und eine Textdatei mit
erfundenen Zugangsdaten; danach eine Textdatei im geführten Lauf)

- **Start** – Fußzeile „Version 3.2.0-rc178 · Build 043e3b81“; Start gesperrt,
  bis Aufgabe und Dateien gewählt sind. Vorher zwei Startversuche mit
  Fehlermeldung statt Arbeitsfläche (R-028).
- **Automatisch maskieren, sechs Dateien** – „Anonymisierungslauf
  abgeschlossen mit Hinweisen. 6 technisch geprüfte anonymisierte Ergebnisse
  verfügbar.“
  - Datei mit Zugangsdaten: `WLAN-Passwort: [CREDENTIAL_REDACTED]`, `Zugang
    Portal: Benutzer sepp, Passwort: [CREDENTIAL_REDACTED] und PIN:
    [CREDENTIAL_REDACTED]`, das Feld am Zeilenanfang wie bisher. Derselbe
    Text durch den RC178-Kern lässt die drei Werte stehen (am Kern geprüft,
    nicht mit dem RC178-Paket).
  - Grenzen im selben Dokument, wie dokumentiert: „Hinweis zum Token: läuft
    morgen ab.“ verliert „läuft“; die Adresse `…/login?token=abc123def`
    bleibt stehen; „Benutzer sepp“ ohne Doppelpunkt bleibt stehen.
  - Eine Textdatei ist kein Markdown: Die Zeilen `| VPN | Token: … |` und
    `# Token: Aufbau und Validierung` kommen maskiert als gewöhnlicher Text
    an. Der Wert in der Tabellenzeile wird dadurch ersetzt (in RC178 blieb er
    stehen), die Überschrift verliert „Aufbau“.
  - Die Überschrift „Übergabe Arbeitsplatz“ wird als Person ersetzt und
    steht so in der vertraulichen Zuordnung; in RC178 gleich.
  - Die fünf übrigen Dateien haben dieselben Ergebnisse wie im Lauf davor;
    die Zuordnung nennt „Hans Müller“ mit sieben Vorkommen.
- **Selbst entscheiden, eine Datei** – erstmals mit Rückfrage: „Prüfung
  erforderlich. 1 Datei benötigt eine lokale Entscheidung.“
  - „Jetzt prüfen“ öffnet die eingebettete Prüfung mit einer Fundstelle (die
    Überschrift „Notiz zur Übergabe“ als mögliche Person), Quellkontext und
    vorgesehener Ausgabe. In der vorgesehenen Ausgabe sind die Zugangsdaten
    schon ersetzt.
  - Zeile angehakt, „Beibehalten“ gewählt, angewendet, „1 Entscheidung
    speichern und fortfahren“: „Fundstellenprüfung abgeschlossen“, danach
    „Anonymisierungslauf abgeschlossen. 1 technisch geprüftes anonymisiertes
    Ergebnis verfügbar.“
  - Ergebnis: Überschrift erhalten, `[PERSON_001] sagte zu.`, `Anna Schmidt,
    Passwort: [CREDENTIAL_REDACTED]`, `Der Admin PIN: [CREDENTIAL_REDACTED]
    gilt.`, `Kontakt: [FIELD_REDACTED]`.
  - „Anna Schmidt“ bleibt stehen, und die App fragt nicht danach: Das Profil
    Allgemein erkennt einen Namen ohne Personenkontext nicht (dokumentierte
    Grenze, in RC178 gleich).
  - Zähltexte der Prüfung ohne Einzahl, zum Beispiel „1 Zeilen vorgemerkt“
    (R-025, Rest; behoben in der Nacharbeit, `907efc14`).
  - Damit ist eine von Hand getroffene Entscheidung auf einem Text mit
    ersetzten Zugangsdaten einmal durchgelaufen. Nur „Beibehalten“ bei einer
    Fundstelle; „Ersetzen“, „Später entscheiden“ und mehrere Fundstellen
    habe ich nicht bedient.
- **Verlauf** – zwei Läufe, neueste zuerst, je mit eigener Kennung.
- **Originale** – SHA-256 und Änderungszeit der sechs Eingaben des
  automatischen Laufs danach unverändert.
- **Diagnose und Protokolle** – 59 Diagnose- und 7 Audit-Dateien sowie die
  beiden Sitzungsprotokolle ohne Treffer für Namen, Passwörter, Datei- und
  Ordnernamen. Die Passwörter stehen erwartungsgemäß in den privaten
  Arbeitskopien der App, nicht im Ergebnisordner (dort nur die Adresse mit
  `token=`).
- **Beenden** – Fenster normal geschlossen; fünf Sekunden später kein Prozess
  aus dem Paketordner.
- **Nicht beobachtet** – PDF, Scan und Bild, ein Exportfehler, Abbruch
  während eines Laufs, mehr als ein Fenster, der Hinweis aus R-008.

**Nach R-028 bis R-030** (Build `b4466f2a` aus `b71439b2`, Paket
`cec20d6e…`, 24.11.2026 zwischen 09:27 und 09:38; Vergleich mit dem Paket
`b30c5511…` des vorherigen Stands)

- **Sperre nachgestellt** – Ein eigener Hilfsprozess öffnet einen Ordner des
  Testprofils mit Löschzugriff und voller Freigabe und hält ihn, bis eine
  Freigabedatei erscheint. Der echte Temp-Ordner und echte Profilordner
  wurden nicht gehalten.
- **Vorheriger Stand, Ordner über dem Datenordner gehalten** – Meldung wie am 24.11.
  beobachtet: „Der interne App-Datenordner konnte nicht sicher geöffnet oder
  neu angelegt werden … Installation mit der IT prüfen
  (STANDALONE_DATA_ROOT_UNSAFE)“. Nach Freigabe und **Verbindung und
  Laufstatus prüfen**: „Lokale Verbindung wiederhergestellt“.
- **Endstand, Ordner über dem Datenordner gehalten** – „Ein anderes Programm
  hält gerade den internen App-Datenordner oder einen Ordner darüber
  geöffnet … Das ist meist vorübergehend: bitte kurz warten und dann
  ‚Verbindung und Laufstatus prüfen‘ wählen … (STANDALONE_DATA_ROOT_BUSY)“;
  darunter der Statustext mit „ein Neustart der App ist dafür nicht nötig“.
  Dateiauswahl gesperrt, Datenordner nicht angelegt.
- **20 erneute Prüfungen bei gehaltenem Ordner** – jedes Mal dieselbe
  Meldung, keine Erschöpfung der Startversuche, nichts angelegt. Die
  Diagnose zählt 21-mal `STANDALONE_DATA_ROOT_BUSY`, ohne Pfad und ohne
  Betriebssystemtext.
- **Freigabe, dann eine Prüfung** – „Lokale Verbindung wiederhergestellt“;
  Datenordner und Arbeitsbereich angelegt.
- **Vorhandener Datenordner selbst gehalten** (zweiter Start im selben
  Profil) – dieselbe Meldung; nach Freigabe und Prüfung wiederhergestellt.
- **Sperre von rund einer Sekunde** – die App startet ohne Meldung.
- **Ohne Sperre, automatische Maskierung einer erfundenen Datei** –
  „Anonymisierungslauf abgeschlossen. 1 technisch geprüftes anonymisiertes
  Ergebnis verfügbar.“ Ergebnis, Dateizuordnung und Pseudonym-Zuordnung
  liegen im Ergebnisordner, das Original ist unverändert, die Diagnose
  enthält weder Dateinamen noch Passwörter noch Pfade.
- **Geklärt, kein Befund** – Im ersten Durchgang der 20 Prüfungen hat sich
  das Fenster nach der elften geordnet beendet (`sidecar_shutdown ready`).
  Der Anwender hat bestätigt, dass er es selbst geschlossen hat. Die
  Wiederholung lief ohne Beenden durch.
- **Startprobe und Messung** – 14 von 14 Läufen der korrigierten Probe
  bestehen, 4 davon mit einem zugeordneten WebView2-Endpunkt; Abbau-Wartezeit
  138 bis 273 ms. Messung über zehn Starts: p50 1 993 ms, p95 2 015 ms,
  0 TCP-Listener, kein UDP-Endpunkt in dieser Serie. Die unkorrigierte Probe
  scheiterte zuvor in 8 von 11 Läufen gegen das Paket des vorherigen Stands.
- **Nicht beobachtet** – eine Belegung durch ein echtes Sicherungs- oder
  Schutzprogramm; eine Belegung während eines laufenden Stapels oder einer
  Ergebnisbereitstellung; mehr als ein Fenster; „Selbst entscheiden“ in
  diesem Paket.

**Nach R-031** (Paket `1c672ef4…`, Build `9fe7076e` aus `56d7c744`,
24.11.2026 zwischen 14:00 und 14:30; Vergleich mit dem Paket `cec20d6e…` des
vorherigen Stands)

- **Vorheriger Stand, zehn Minuten** – Nur der Netzwerkdienst von WebView2 hat
  Verbindungen: HTTPS zu Microsoft-Adressen bei 0,3 s, 1,3 s, 60 s, 150 s
  und 220 s. Das Netzprotokoll von Chromium nennt `config.edge.skype.com`
  (zwei Anfragen beim Start) und `edge.microsoft.com/componentupdater`
  (acht Anfragen in 280 s), dazu die Auflösung von `wpad`.
- **Endstand, zehn Minuten** – 20 814 Stichproben der
  Betriebssystemtabellen, kein TCP- und kein UDP-Endpunkt im Prozessbaum.
  Fußzeile „Version 3.2.0-rc178 · Build 9fe7076e“.
- **Endstand, Schalter** – Der Browserprozess von WebView2 trägt alle
  fünf Schalter und die Standardliste von wry.
- **Endstand, Bedienung** – automatische Maskierung einer erfundenen
  Datei: ein Ergebnis mit Zuordnung, Original unverändert. Geführter Lauf
  (am Paket gleichen Schalterstands vor der Gegenprüfung): „Prüfung
  erforderlich“, eingebettete Prüfung geladen, Entscheidung „Als Person /
  sensible Angabe ersetzen“ angewendet und gespeichert, „Anonymisierungslauf
  abgeschlossen“. Damit ist nach „Beibehalten“ auch „Ersetzen“ einmal nativ
  bedient.
- **Startprobe mit `-AssertNoOutbound`** – Endstand besteht mit Haupt- und
  mit Prüffenster; der vorherige Stand scheitert mit
  `STANDALONE_NATIVE_NETWORK_OUTBOUND_DETECTED` (WebView2, IPv6, Port 443).
- **Umgebungsvariable** – Mit gesetztem
  `WEBVIEW2_ADDITIONAL_BROWSER_ARGUMENTS` trägt der Browserprozess die
  Schalter des Produkts und die der Variablen.
- **Nicht beobachtet** – ein Lauf über Stunden, ein tatsächliches
  Komponenten-Update, eine andere WebView2-Version, ein Host ohne IPv6,
  PDF, Scan und Bild in diesem Paket.

**Nacharbeit** (Paket `30bdd541…`, Build `eedc7eec` aus `907efc14`, und
Paket `1c6c505d…`, Build `bac4432a` aus `e66bab8f`; 24.11.2026 abends)

- **Geführte Prüfung mit vier Fundstellen** (Build `eedc7eec`) – eine
  Entscheidung vorgemerkt: „1 Zeile vorgemerkt. 3 Prüfzeilen noch offen.“
  **Später entscheiden** führt zu „Fundstellenprüfung vertagt“ und zurück zu
  „Prüfung erforderlich“. Beim Wiederaufnehmen sind 0 von 4 vorgemerkt; die
  vorgemerkte Entscheidung ist verworfen, wie der Dialog es ankündigt.
  Danach alle vier belassen, Lauf abgeschlossen.
- **Geführte Prüfung mit einer Fundstelle** (Build `eedc7eec`) – alle
  Zähltexte in der Einzahl.
- **Sechs Formate mit OCR** (Build `eedc7eec`; DOCX, XLSX, PPTX, Text-PDF,
  Scan-PDF, PNG aus den Generatoren der Paket-Tests) – „6 technisch geprüfte
  anonymisierte Ergebnisse“ nach 76 s. Name, Firma und IBAN der Vorlagen
  stehen in keinem Ergebnis; die Originale sind unverändert. Damit sind PDF,
  Scan und Bild einmal nativ durchlaufen.
- **Fenster rund 14 s nach dem Start schließen** (Build `eedc7eec`) – die
  Hülle endet, Arbeitsprozesse laufen rund 75 s weiter und legen alle sechs
  Ergebnisse ab; nach dem Neustart steht der Lauf als abgeschlossen im
  Verlauf (R-032).
- **Endstand, eine Datei, automatische Maskierung** (Build `bac4432a`) –
  Fußzeile „Version 3.2.0-rc178 · Build bac4432a“. Gesehen: „1 Datei“, „0 von 1 Datei abgeschlossen. Bitte warten; die Verarbeitung bleibt lokal.“, „1 technisch geprüftes anonymisiertes Ergebnis verfügbar“, im Verlauf „1 Datei · 1 Ergebnis · 0 ohne OCR nicht umgewandelt · 0 technische Fehler“ und „1 Ergebnisdatei · Nachbearbeitung freiwillig“, in der geöffneten Nachbearbeitung „1 Markdown-Datei verfügbar“ und „1 angezeigt · 1 Ergebnisdatei verfügbar“. Kein Text mit der Zahl 1 und einer Mehrzahl. Ergebnisordner mit Markdown und Zuordnungen; Name und Telefonnummer der Vorlage stehen nicht im Markdown; Original unverändert. Derselbe Lauf ohne die Nachbearbeitung verlief an den Paketen der beiden Zwischenstände gleich.
- **Startprobe am Endstand** – Start 1 891 ms, Beobachtungsfenster 77 s mit Haupt- und Prüffenster, 2 872 Stichproben, kein Lesefehler, IPv6-Kontrolle und Kontrolle über den Hintergrundthread ausgeführt, keine Verbindung, kein Versuch zum lokalen Hostnamen, 0 TCP-Listener, 0 UDP-Endpunkte; Abbau-Wartezeit 313 ms von 20 000 ms. Dieselbe Probe bestand zuvor an den Paketen der Zwischenstände `7eefdcd4` und `4c98d621` (3 729 und 3 953 Stichproben).
- **Nicht beobachtet** – die Einzahltexte der Dokumentnachbearbeitung, des
  abgebrochenen Exports und der Statusdarstellung mit genau einer nicht
  verfügbaren Datei (nur über Tests); Schließen während einer geführten
  Prüfung; ein zweiter Start, während ein Stapel ohne Fenster weiterläuft.

**R-032** (Paket `721512f0…`, Build `ebc54e3c` aus `2ce74b9f`, 25.11.2026
vormittags; sechs erfundene Dateien, „Automatisch maskieren“ mit OCR)

- **Schließen ohne Lauf** – Fenster zu nach 0,2 s, wie vorher.
- **Schließen im Lauf** – die Rückfrage erscheint: „Die Verarbeitung ist noch
  nicht fertig. 0 von 6 Dateien sind fertig. Wenn du jetzt schließt, wird
  nach der laufenden Datei pausiert. …“ Die App lebt über die Zwei-Sekunden-
  Frist der Hülle hinaus.
- **Weiter verarbeiten** – Rückfrage weg, der Lauf arbeitet weiter.
- **Pausieren und schließen** – Laufbeschreibung „Pause angefordert. …
  DataSecure schließt danach von selbst.“ Fenster zu nach 6,5 s; danach kein
  Arbeitsprozess mehr, im Ergebnisordner keine Datei, auch 12 s später.
- **Neustart** – Verlauf „6 Dateien · 2 Ergebnisse“ mit **Fortsetzen**;
  danach „6 technisch geprüfte anonymisierte Ergebnisse“, kein Klartext von
  Name, Firma oder IBAN der Vorlagen, Originale unverändert.
- **Jetzt schließen** in der Wartezeit – zweite Rückfrage „Die laufende
  Datei wird noch fertiggestellt. …“; Fenster zu nach 0,2 s; fünf
  Arbeitsprozesse laufen 3,3 s weiter und enden; danach entsteht nichts
  mehr. Fortsetzen nach dem Neustart ergibt sechs Ergebnisse.
- **Am vorläufigen Paket der ersten Fassung** (`a89c9a5d…`) – derselbe
  Ablauf mit Pausieren (Fenster zu nach 6,3 s). Dort fiel auf, dass die
  fertigen Dateien nach dem Pausieren noch nicht im Ergebnisordner liegen;
  die Rückfrage sagt das seitdem.
- **Nicht beobachtet** – die Rückfragen „nicht pausierbar“ und „Stand nicht
  bekannt“, Esc, eine stumme Oberfläche (Frist der Hülle), ein Klick während
  des Beendens, eine große Datei mit langer Wartezeit, „Nur in Markdown
  umwandeln“, geführte Prüfung, macOS.

#### Runde vom 25.11. nachmittags (Paket `0d6bccd0…`, Build `46dd498f`)

Isoliertes Testprofil, Bedienung per Windows-UI-Automation, fünf erfundene
Dateien: ein Scan mit 40 Seiten, ein Word-Formular, eine Notiz mit
Zugangsdaten in Anführungszeichen, zwei kurze Texte. Beobachtung, keine
Abnahme.

- **Seitenzoom** – Strg mit Mausrad, als Fensternachricht an die
  Zeichenfläche gesendet: Die Breite der Schaltfläche **Dateien wählen**
  geht von 284 auf 426 Pixel, nach sechs Schritten zurück auf 214 und wieder
  auf 284. Am Paket der vorigen Übergabe gab es keinen Zoom. Das Layout bei
  starker Vergrößerung habe ich nicht beurteilt.
- **Schließen im Lauf** – Rückfrage erscheint; **Esc** schließt sie, die App
  läuft weiter. Erneut schließen, **Pausieren und schließen**: Fenster zu
  nach 7,9 s, kein Prozess mehr, keine Datei im Ergebnisordner. Neustart:
  Verlauf „5 Dateien · 2 Ergebnisse“, **Fortsetzen** endet nach 49 s mit
  fünf Ergebnissen. Originale unverändert.
- **Aufbewahrung 0 Tage** – mit `EU_PRIVACY_RETENTION_DAYS=0` in der
  Startumgebung wurde die Pause angenommen (zweimal). Die Einstellung
  erreicht den Core im Paket nicht; die Rückfrage „nicht pausierbar“ ist
  dort nicht auslösbar.
- **Ergebnisse gelesen** – am vorläufigen Paket dieser Runde (vor der
  Korrektur) stand im Ergebnis des Formulars
  `Antragsteller: Hans Müller, Tel\. 030 1234567`; das ist R-033. Am
  endgültigen Paket: `Antragsteller: Hans Müller, Tel\. [PHONE_REDACTED]`.
  Die Telefonnummer ist ersetzt, der Name hinter dem unbekannten Label bleibt
  (R-033b). Weiter unverändert im Klartext: `Petra Koch hat den Vertrag am
  12.03.2026 unterschrieben`, `Rückruf unter 030 7654321` (R-033d) und
  `Benutzer hmueller` (kein Doppelpunkt hinter dem Label, dokumentierte
  Grenze von R-027). Beide Passwörter in Anführungszeichen sind ganz ersetzt.
  Der Zustand der beiden Formular-Kästchen fehlt im Ergebnis (Rest von R-003).
- **Startprobe** – `PASS`: Start 1 800 ms, Beobachtungsfenster 77 s mit
  Haupt- und Prüffenster, 4 873 Stichproben, kein Lesefehler, keine
  Verbindung, 0 TCP-Listener, 0 UDP-Endpunkte.
- **Nicht beobachtet** – **Jetzt schließen** in dieser Runde (die Pause war
  nach acht Sekunden erreicht, bevor die zweite Schließanfrage kam; in der
  vorigen Runde beobachtet), die Rückfrage „Stand nicht bekannt“, eine
  stumme Oberfläche, eine wirklich große Datei, geführte Prüfung, „Nur in
  Markdown umwandeln“, macOS.

#### Runde vom 25.11. abends (Paket `24a510df…`, Build `b8ea7acd`)

Dasselbe isolierte Testprofil und dieselben fünf erfundenen Dateien wie in
der Runde davor, Bedienung per Windows-UI-Automation. Beobachtung, keine
Abnahme.

- **Schließen im Lauf** – Rückfrage erscheint; **Esc** schließt sie, die App
  läuft weiter. Erneut schließen, **Pausieren und schließen**: Fenster zu
  nach 11 s, kein Prozess mehr, keine Datei im Ergebnisordner. Neustart:
  Verlauf „5 Dateien · 2 Ergebnisse“, **Fortsetzen** endet nach 52 s mit
  fünf Ergebnissen. Originale unverändert.
- **Ergebnisse gelesen** – alle fünf Dateien Zeile für Zeile:
  - Formular (Word): `Antragsteller: [PERSON_001], Tel\. [PHONE_REDACTED]`.
    Vorher stand dort `Antragsteller: Hans Müller`. Die E-Mail-Adresse ist
    ersetzt.
  - Kurzer Text: `[PERSON_003] leitet die Sitzung. Rückruf unter
    [PHONE_REDACTED].` Vorher stand die Nummer im Klartext.
  - Notiz mit Zugangsdaten: `[PERSON_001] übernimmt den Raum.` Dasselbe
    Pseudonym wie im Formular; der Name aus der Rollenzeile des ersten
    Dokuments gilt im Stapel. Beide Passwörter und die PIN sind ersetzt.
    Unverändert lesbar: `Benutzer hmueller` (kein Doppelpunkt hinter dem
    Label, dokumentierte Grenze von R-027).
  - Scan mit 40 Seiten: Name und Unternehmen auf jeder Seite ersetzt.
  - Vermerk: `Petra Koch hat den Vertrag am 12.03.2026 unterschrieben.`
    bleibt im Klartext. Das ist die verbleibende Lücke (voller Name in Prosa
    ohne Hinweisverb).
  Der Zustand der beiden Formular-Kästchen fehlt weiterhin (Rest von R-003).
- **Startprobe** – `PASS`: Start 1 876 ms, Beobachtungsfenster 77 s mit
  Haupt- und Prüffenster, 4 594 Stichproben, kein Lesefehler, keine
  Verbindung, 0 TCP-Listener, 0 UDP-Endpunkte.
- **Nicht beobachtet** – die geführte Prüfung mit den neuen Personenhinweisen
  (der Lauf nutzt den automatischen Modus), Seitenzoom und **Jetzt
  schließen** in dieser Runde (unverändert seit der Runde davor), „Nur in
  Markdown umwandeln“, macOS.

#### Runde vom 25.11. spät (Paket `9ea88aab…`, Build `5c873336`)

Dasselbe isolierte Testprofil, dieselben fünf erfundenen Dateien und eine
sechste: ein Kontaktblatt mit `Zeuge: Clara Winter` und danach
`Tel. Clara Winter 030 5551234`, `Geburtsdatum Clara Winter: 03.04.1985` und
`Personalnr. Clara Winter 4711`. Bedienung per Windows-UI-Automation.
Beobachtung, keine Abnahme.

- **Schließen im Lauf** – Rückfrage, **Esc**, erneut schließen, **Pausieren
  und schließen**: Fenster zu nach 10,8 s, keine Datei im Ergebnisordner.
  Neustart: Verlauf „6 Dateien · 2 Ergebnisse“, **Fortsetzen** endet nach 61 s
  mit sechs Ergebnissen. Originale unverändert.
- **Ergebnisse gelesen** – alle sechs Dateien Zeile für Zeile:
  - Kontaktblatt: `Zeuge: [PERSON_003]`,
    `Tel. [PERSON_003] [PHONE_REDACTED]`,
    `Geburtsdatum [PERSON_003]: [DATE_REDACTED]`, `Personalnr. [ID_REDACTED]`.
    Kein Stopp. Im Kernlauf nachgestellt, nicht nativ: Am Kern der vorigen
    Übergabe stoppt dieser Text mit `RESIDUAL_PII`; der RC178-Kern gibt ihn
    mit Name, Telefonnummer und Geburtsdatum im Klartext frei und ersetzt nur
    die Personalnummer.
  - Kurzer Text: `[PERSON_003] leitet die Sitzung. Rückruf unter
    [PHONE_REDACTED].` Dasselbe Pseudonym wie im Kontaktblatt.
  - Formular, Notiz mit Zugangsdaten und Scan wie in der Runde davor
    (`Antragsteller: [PERSON_001], Tel\. [PHONE_REDACTED]`; 40 Seiten).
  - Vermerk: `Petra Koch hat den Vertrag am 12.03.2026 unterschrieben.`
    bleibt im Klartext, ebenso `Benutzer hmueller`. Unverändert.
- **Startprobe** – `PASS`: Start 1 982 ms, Beobachtungsfenster 77 s mit
  Haupt- und Prüffenster, 4 650 Stichproben, kein Lesefehler, keine
  Verbindung, 0 TCP-Listener, 0 UDP-Endpunkte.
- **Nicht beobachtet** – die geführte Prüfung, Seitenzoom und **Jetzt
  schließen** in dieser Runde, „Nur in Markdown umwandeln“, macOS.

#### Runde vom 25.11. nachts (Paket `e3094213…`, Build `383aa344`)

Erstes Paket ohne die frühere Oberfläche. Dasselbe isolierte Testprofil und
dieselben sechs erfundenen Dateien wie in der Runde davor, Bedienung per
Windows-UI-Automation. Beobachtung, keine Abnahme.

- **Start und Bedienung** – Das Hauptfenster startet mit der Arbeitsfläche wie
  bisher; Auswahl, Start, Rückfrage beim Schließen, **Esc**, **Pausieren und
  schließen** (Fenster zu nach 7,9 s), Neustart, Verlauf „6 Dateien ·
  2 Ergebnisse“, **Fortsetzen** (55 s), sechs Ergebnisse. Originale
  unverändert.
- **Ergebnisse gelesen** – alle sechs Dateien Zeile für Zeile; inhaltlich
  gleich der Runde davor (Kontaktblatt vollständig ersetzt, `Petra Koch hat
  den Vertrag …` und `Benutzer hmueller` weiter lesbar).
- **Startprobe** – `PASS`: Start 1 855 ms, Beobachtungsfenster 77 s mit
  Haupt- und Prüffenster, 4 877 Stichproben, kein Lesefehler, keine
  Verbindung, 0 TCP-Listener, 0 UDP-Endpunkte. Die Programmdatei der Hülle
  hat 5 479 936 Bytes (vorher 5 505 024).
- **Nicht beobachtet** – die vier neuen Fehlertexte (R-034) im Fenster; ihre
  Codes habe ich nativ nicht ausgelöst. Außerdem wie bisher: geführte Prüfung,
  Seitenzoom, **Jetzt schließen**, „Nur in Markdown umwandeln“, macOS.

#### Runde zu R-035 und R-036 (Paket `f641f720…`, Build `6ba59a6f`)

Dasselbe isolierte Testprofil und dieselben sechs erfundenen Dateien,
Bedienung per Windows-UI-Automation. Beobachtung, keine Abnahme.

- **Start und Bedienung** – Auswahl, Start, Rückfrage beim Schließen, **Esc**,
  **Pausieren und schließen** (Fenster zu nach 7,7 s), Neustart, Verlauf
  „6 Dateien · 2 Ergebnisse“, **Fortsetzen** (55 s), sechs Ergebnisse.
  Originale unverändert.
- **Ergebnisse gelesen** – alle sechs Dateien Zeile für Zeile; inhaltlich
  gleich der Runde davor.
- **Startprobe** – `PASS`: Start 1 832 ms, Beobachtungsfenster 77 s mit
  Haupt- und Prüffenster, 4 844 Stichproben, kein Lesefehler, keine
  Verbindung, 0 TCP-Listener, 0 UDP-Endpunkte.
- **Im Browser gesehen, nicht nativ** – die echten Dateien `workspace.html`,
  `.css` und `.js` in einem fensterlosen Edge mit nachgebildeten Befehlen:
  Eine abgelehnte Auswahl mit drei Dateien erscheint als rote Meldung in fünf
  Zeilen, je Datei eine Zeile mit Name und Grund; die Ordnerwahl mit
  Netzlaufwerk-Antwort zeigt den Hinweis ohne Pfad. Keine Skriptfehler. Das
  belegt die Darstellung, nicht den Weg durch Hülle und Core.
- **Nicht beobachtet** – genau das, was diese Runde geändert hat: der Hinweis
  auf ein Netzlaufwerk (kein Netzlaufwerk im Testprofil), die Namen einer
  abgelehnten Auswahl, die Hinweise auf übersprungene Begleitdateien und die
  Darstellung der Zeilenumbrüche in der Meldung. Der Lauf zeigt nur, dass die
  geänderte Oberfläche startet und der gewohnte Ablauf unverändert läuft.
  Außerdem wie bisher: geführte Prüfung, Seitenzoom, **Jetzt schließen**,
  „Nur in Markdown umwandeln“, macOS.

#### Runde vom 27.11. (Paket `a4f7a0e6…`, Build `4b88b0db`; davor Paket `f641f720…`, Build `6ba59a6f`)

Isolierte Testprofile, nur erfundene Dateien, Bedienung per
Windows-UI-Automation. Beobachtung, keine Abnahme.

- **Geführte Prüfung mit oft genannten Namen** (Paket `f641f720…`) – ein
  Protokoll mit `Zeuge: Hans Müller`, einer Liste unter `Anwesend:` und 30
  Sätzen mit zwei der Namen; Art der Prüfung **Selbst entscheiden**. Das
  Prüffenster zeigt „0 von 63 Fundstellen vorgemerkt“ und drei Zeilen:
  `Hans Müller 31 Fundstellen`, `Anna Sommer 31 Fundstellen`,
  `Erika Beispiel 1 Fundstelle`, mit dem Hinweis „Diese Entscheidung gilt für
  31 nachweislich gleiche Fundstellen in diesem Stapel“. Alle drei angehakt,
  **Als Person / sensible Angabe ersetzen**, **63 Entscheidungen speichern und
  fortfahren**. Im Ergebnis steht keiner der Namen mehr; jede Person trägt an
  allen Stellen dasselbe Pseudonym. Original unverändert.
- **Abgelehnte Auswahl** (beide Pakete) – eine Office-Sperrdatei
  `~$Bericht.docx` neben einem gültigen Word-Dokument, im Dateidialog zusammen
  mit einer Textdatei gewählt. Meldung in drei Zeilen: „Diese Dateiauswahl
  konnte nicht übernommen werden. Die bisherige Auswahl bleibt unverändert.
  (SOURCE_SELECTION_REJECTED)“, „Nicht aufgenommen (1):“, „• ~$Bericht.docx:
  Temporäre Office-Sperrdateien sind keine Dokumente. Bitte die eigentliche
  Word-, Excel- oder PowerPoint-Datei auswählen.“ Nur die Sperrdatei gewählt:
  am Paket `f641f720…` stand der Satz zweimal da, am Paket `a4f7a0e6…` einmal,
  darunter „Nicht aufgenommen (1):“ und „• ~$Bericht.docx“.
- **Gewohnter Ablauf** (Paket `a4f7a0e6…`) – sechs Dateien, Start, Rückfrage
  beim Schließen, **Esc**, **Pausieren und schließen** (Fenster zu nach 7,7 s),
  Neustart, Verlauf „6 Dateien · 2 Ergebnisse“, **Fortsetzen** (58 s), sechs
  Ergebnisse. Alle sechs gelesen; inhaltlich gleich der Runde davor
  („Petra Koch hat den Vertrag …“ und „Benutzer hmueller“ bleiben lesbar).
  Originale unverändert.
- **Startprobe** – `PASS`: Start 1 846 ms, Beobachtungsfenster 77 s mit Haupt-
  und Prüffenster, 4 868 Stichproben, kein Lesefehler, keine Verbindung,
  0 TCP-Listener, 0 UDP-Endpunkte.
- **Nicht beobachtet** – der Hinweis auf ein Netzlaufwerk (kein Netzlaufwerk
  im Testprofil), ein Ordner mit nicht unterstützten Dateien, gemischtes
  Hineinziehen, die vier Sätze zum abgelehnten Prüfstart, in der geführten
  Prüfung **Beibehalten** und **Als Unternehmen anonymisieren** sowie mehr als
  ein Dokument. Außerdem wie bisher: „Nur in Markdown umwandeln“ in dieser
  Runde, macOS.

#### Nachtrag vom 27.11. (Paket `a4f7a0e6…`, Build `4b88b0db`)

Ein isoliertes Testprofil, nur erfundene Dateien, Bedienung per
Windows-UI-Automation und Tastatur. Beobachtung, keine Abnahme.

- **Ergebnisordner über UNC-Pfad** – Einstellungen, **Ordner ändern**,
  `\\localhost\C$\…\netz-unc`: „Der gewählte Ergebnisordner konnte nicht
  sicher vorbereitet werden. Die bisherige Einstellung bleibt unverändert. …
  (AI_EXPORT_CONFLICT)“. Kein Hinweis auf ein Netzlaufwerk.
- **Ergebnisordner über Laufwerksbuchstaben** – dieselbe Freigabe
  vorübergehend als `Z:` zugeordnet, `Z:\…\netz-buchstabe`: „Der lokale
  Vorgang konnte nicht abgeschlossen werden. Bitte Diagnose und aktuellen
  Laufstatus prüfen. (STANDALONE_OPERATION_FAILED)“. Der bisherige Ordner
  bleibt in beiden Fällen eingestellt (R-038).
- **Ordner mit nicht unterstützten Dateien** – **Ordner auswählen** mit
  einer Textdatei, einer `.xyz` und einer `.zip`: „1 von 1 ausgewählt“, die
  beiden anderen als Zeilen mit „Dieses Dateiformat wird nicht
  unterstützt.“
- **Manuelle Maskierung** – automatischer Lauf über einen Vermerk, in dem
  „Petra Koch“ lesbar bleibt; **Nachbearbeitung öffnen (optional)**,
  **Vermerk.txt: vergleichen**, Name rechts markiert („10 Zeichen in dieser
  Datei ausgewählt“), mit Tab und Leertaste **Maskierung speichern**:
  „Zusätzliche Maskierung in Stand 1 gespeichert“. Neuer Ordner
  `DataSecure-KI-Export\Ergebnisse-…` mit `[MANUAL_REDACTION]`; die Datei
  des ersten Stands unter `DataSecure-Output\Lauf-…` enthält den Namen
  weiter. Original unverändert.
- **Nicht gelungen** – das Speichern über die Automationsschnittstelle der
  Schaltfläche (zweimal) und über einen nachgestellten Mausklick: nichts
  gespeichert, keine Meldung. Ursache nicht geklärt.
- **Nicht beobachtet** – gemischtes Hineinziehen, die vier Sätze zum
  abgelehnten Prüfstart, ein echter Dateiserver, macOS.

#### Runde zu R-038 (Paket `28c6f7ce…`, Build `d9999cb0`)

Ein isoliertes Testprofil, zwei leere erfundene Ordner. Beobachtung, keine
Abnahme.

- **Ergebnisordner über UNC-Pfad** – „Der gewählte Ergebnisordner konnte
  nicht sicher vorbereitet werden. Die bisherige Einstellung bleibt
  unverändert. Durch diese Ordnerwahl wurde kein Dokumentlauf und kein Export
  gestartet. Bitte Diagnose und aktuellen Laufstatus prüfen; keinen Lauf oder
  Export blind wiederholen. Mögliche Ursache: Der Ordner liegt auf einem
  Netzlaufwerk oder wird über einen Netzwerkpfad erreicht. Unter Windows nimmt
  DataSecure Standalone als Ergebnisordner nur einen Ordner auf einem lokalen
  Laufwerk an; ein Netzlaufwerk mit Laufwerksbuchstaben gehört nicht dazu.
  Bitte einen Ordner auf einem lokalen Laufwerk wählen. (AI_EXPORT_CONFLICT)“
- **Ergebnisordner über Laufwerksbuchstaben** (vorübergehend `Z:` auf
  `\\localhost\C$`) – „Der lokale Vorgang konnte nicht abgeschlossen werden.
  Bitte Diagnose und aktuellen Laufstatus prüfen. Mögliche Ursache: …
  (STANDALONE_OPERATION_FAILED)“, mit demselben Hinweis.
- **In beiden Fällen** bleibt der bisherige Ordner eingestellt.
- **Startprobe** – `PASS`: Start 1 685 ms, Beobachtungsfenster 77 s mit Haupt- und
  Prüffenster, 4 616 Stichproben, kein Lesefehler, keine Verbindung,
  0 TCP-Listener, 0 UDP-Endpunkte.
- **Nicht wiederholt** – der Ablauf mit sechs Dateien und die geführte
  Prüfung; die Änderung betrifft nur den Text einer Fehlermeldung. Nicht
  beobachtet: ein echter Dateiserver, macOS.

#### Runde zu R-037 und R-039 (Paket `28c6f7ce…`, Build `d9999cb0`)

Zwei Versuche mit je einem neuen isolierten Testprofil, 81 erfundene
Textdateien. Beobachtung, keine Abnahme.

- **Ablauf** – „Nur umwandeln“ mit einer Datei; danach „Nur umwandeln“ mit
  einem Ordner von 80 Dateien. Während der zweite Lauf arbeitet, im Verlauf
  „Ergebnisordner öffnen“ des ersten Laufs.
- **Erster Versuch** – Klick 2 öffnet den Ordner. Klick 1 und 3: „Ein
  lokaler Vorgang ist bereits aktiv. Bitte warten. (STANDALONE_BUSY)“.
  Klick 4: „Ein anderer lokaler Vorgang sichert gerade seinen Zustand. …
  (STANDALONE_OWNERSHIP_CONTROL_BUSY)“. Danach 94 Klicks in zwei Minuten,
  alle „Bitte warten“. Der zweite Lauf bleibt bei „65 von 80 Dateien
  abgeschlossen“ und zeigt 109 Sekunden nach dem vierten Klick „Fortsetzung
  möglich“.
- **„Fortsetzen“ ohne Neustart** – dieselbe Meldung „Bitte warten“; nach
  drei Minuten unverändert 65 Ergebnisse.
- **Nach Schließen und neuem Start** – „Fortsetzen“ verarbeitet die 15
  offenen Dateien in 22 Sekunden („80 Dateien · 80 Ergebnisse · 0
  Probleme“); beide Ergebnisordner öffnen sich.
- **Zweiter Versuch** – Klicks im Abstand von rund 3 Sekunden: zwei öffnen
  den Ordner, sechs „Bitte warten“, einer öffnet, der zehnte meldet
  `STANDALONE_OWNERSHIP_CONTROL_BUSY`. Danach liegt die Sperrdatei, und
  Dateien des laufenden Stapels tragen im Journal `STANDALONE_BUSY`.
- **Originale** – unverändert; Prüfsummen verglichen, während der zweite
  Lauf arbeitete.
- **Nicht beobachtet** – andere Formate und Zwecke, die geführte Prüfung,
  Klicks von Hand, macOS.

#### Runde zur Behebung von R-039 (Paket `5f347413…`, Build `c92aba02`)

Zwei gezählte Versuche mit je einem neuen isolierten Testprofil, dieselben 81
erfundenen Textdateien wie bei der Beobachtung von R-039. Beobachtung, keine
Abnahme.

- **Ablauf** – „Nur umwandeln“ mit einer Datei; danach „Nur umwandeln“ mit
  einem Ordner von 80 Dateien. Während der zweite Lauf arbeitet, im Verlauf
  alle rund zwei Sekunden „Ergebnisordner öffnen“ des ersten Laufs. Was der
  Core geantwortet hat, steht in seinem Protokoll; die Anzeige unter dem
  Klick zeigte teils noch die Meldung des vorigen Klicks.
- **Sauberer Versuch** – 59 Klicks während der Verarbeitung: 20 öffneten
  den Ordner (279 bis 951 ms), 39 meldeten „Ein lokaler Vorgang ist bereits
  aktiv. Bitte warten. (STANDALONE_BUSY)“. Keine Meldung
  `STANDALONE_OWNERSHIP_CONTROL_BUSY`. Nach keinem Klick lag die Sperre des
  ersten Laufs noch.
- **Der zweite Lauf** – nach 108 Sekunden „80 Dateien · 80 Ergebnisse ·
  0 Probleme“, „Lauf abgeschlossen“; keine Sperrdatei am Ende; beide
  Ergebnisordner öffnen sich.
- **Erster Versuch, gestört** – Mein Skript brach nach 21 Klicks ab und
  versuchte das Fenster zu schließen; die App fragte nach („Die Verarbeitung
  ist noch nicht fertig.“), ich wählte „Weiter verarbeiten“. Der Lauf
  arbeitete währenddessen weiter: 24 Abfragen, 9 geöffnet (252 bis 1 515
  ms), 15 „Bitte warten“, am Ende „80 Dateien · 80 Markdown-Dateien“ und
  keine Sperrdatei.
- **Am Laufende, altes und neues Paket gleich** (je ein Vergleichslauf ohne
  Klicks, dazu zwei weitere mit dem alten Paket `28c6f7ce…`):
  - Rund acht Sekunden nach „Lauf abgeschlossen“ zeigt die Zeile „80 Dateien
    · 80 Ergebnisse · 0 Probleme“, aber noch keine Schaltfläche für den
    Ergebnisordner. Ein Schließen des Fensters führt dann zur Rückfrage
    „Dieser Lauf lässt sich gerade nicht pausieren.“ Knapp eine Minute
    später schließt das Fenster sofort.
  - Eine Statusabfrage am Laufende dauert einmal 1,5 bis 2,9 Sekunden (alt:
    1 494, 2 847 und 2 862 ms; neu: 1 904, 2 074 und 2 225 ms), sonst rund
    90 ms.
  - Beides ist nicht untersucht und nicht als Befund geführt.
  - Nachtrag: inzwischen untersucht, siehe „Runde zum Laufende“. Die erste
    Beobachtung war falsch gelesen; der Lauf war noch nicht als
    abgeschlossen gemeldet (R-040).
- **Originale** – unverändert; Prüfsummen verglichen, als der zweite Lauf
  anlief.
- **Startprobe** – `PASS`: Start 1 717 ms, Beobachtungsfenster 77 s mit Haupt- und
  Prüffenster, 4 857 Stichproben, kein Lesefehler, keine Verbindung,
  0 TCP-Listener, 0 UDP-Endpunkte.
- **Nicht beobachtet** – andere Formate und Zwecke, die geführte Prüfung,
  Klicks von Hand, eine länger als zwei Sekunden belegte Sperre, macOS.

#### Runde zum Laufende (Paket `5f347413…`, Build `c92aba02`)

Fünf Läufe mit je einem neuen isolierten Testprofil, dieselben 81 erfundenen
Textdateien. Beobachtung, keine Abnahme. Am Produkt nichts geändert.

- **Ablauf** – ein Lauf mit einer Datei, danach ein Lauf mit einem Ordner
  von 80 Dateien. Ein Skript liest rund einmal je Sekunde die Anzeige, die
  Prozesse des Testprofils, die Sperrdateien und die Zahl der
  Markdown-Dateien im Ergebnisordner. Der Kontrolllauf (e) liest nur alle
  15 Sekunden die Anzeige.
- **Nach der letzten Datei, „Nur umwandeln“** (Läufe a bis c) – rund 20
  Sekunden lang stellt der Arbeitsprozess die Ergebnisse bereit (19,1, 20,8
  und 19,9 s). In dieser Zeit:
  - Statusmeldung und Titel der Laufkarte: „Wird vorbereitet“.
  - Verlaufszeile: „80 Dateien · 80 Ergebnisse · 0 Probleme“ mit der
    Schaltfläche „Bereitstellung erneut prüfen“.
  - Die Markdown-Dateien erscheinen nach und nach im Ergebnisordner.
  - Danach: „Lauf abgeschlossen“ und „Ergebnisordner öffnen“.
- **Schließen in dieser Zeit** – neun Versuche in zwei Läufen, jedes Mal die
  Rückfrage „Dieser Lauf lässt sich gerade nicht pausieren. Die Dateien
  werden gerade vorbereitet …“; ich habe „Fenster offen lassen“ gewählt.
  Der erste Versuch nach dem Ende der Bereitstellung schließt das Fenster
  in 0,2 Sekunden.
- **Nach der letzten Datei, „Anonymisieren“** (Lauf d) – dieselbe Phase
  dauert 120,9 Sekunden; die Ergebnisdateien erscheinen erst nach 98
  Sekunden. Ein Klick auf „Bereitstellung erneut prüfen“ gleich zu Beginn:
  Der Core lehnt nach 73 ms mit `STANDALONE_BUSY` ab, die App meldet „Die
  Bereitstellung konnte nicht bestätigt werden. Den aktuellen Laufstatus
  und die Diagnose prüfen; keinen zweiten Lauf oder Export blind starten.“
  Der Lauf endet danach mit „Anonymisierungslauf abgeschlossen“, 80 von 80.
- **Statusabfragen, „Nur umwandeln“** – in jedem Lauf dauert genau eine
  rund zwei Sekunden (2 560, 2 211 und 1 945 ms in den Läufen a bis c),
  sonst meist rund 93 ms. Sie fällt auf den Übergang von der Verarbeitung
  zur Bereitstellung.
- **Statusabfragen, „Anonymisieren“** (Lauf d) – in den rund 70 Sekunden
  vor dem angezeigten „80 von 80“ scheitern elf Statusabfragen nacheinander
  nach je rund fünf Sekunden mit `STANDALONE_OWNERSHIP_CONTROL_BUSY`; zwei
  weitere kurz vor dem Erscheinen der Ergebnisdateien. Die Anzeige steht 78
  Sekunden bei „79 von 80“.
- **Kontrolllauf (e)**, „Anonymisieren“ ohne Klick und ohne Messung im
  Testprofil – dasselbe: elf gescheiterte Statusabfragen nacheinander
  (rund 69 Sekunden), zwei weitere später; von „80 Ergebnisse“ bis
  „Ergebnisordner öffnen“ rund 120 Sekunden; 80 von 80.
- **Ergebnis der Läufe** – jeweils 80 von 80 Dateien; am Ende keine
  Sperrdatei der Dokumentkontrolle oder des Stapels.
- **Nicht beobachtet** – „Trotzdem schließen“ während der Bereitstellung,
  Bedienung während der scheiternden Statusabfragen, größere Stapel, andere
  Formate, die geführte Prüfung, Klicks von Hand, macOS.

#### Runde zur Behebung von R-040 und R-041 (Pakete `41429878…`, Build `cdef0dc3`, und `aa93cefb…`, Build `d5e7df68`)

Je Lauf ein neues isoliertes Testprofil, dieselben erfundenen Textdateien.
Beobachtung, keine Abnahme.

- **Eingrenzung zu R-042** (Lauf f, altes Paket `5f347413…`,
  „Anonymisieren“ mit 40 Dateien) – fünf gescheiterte Statusabfragen
  nacheinander, rund 34 Sekunden. In dieser Zeit ändert sich im Datenordner
  nur die Sperre der Dokumentkontrolle, rund zehnmal je Sekunde.
- **Kontrolllauf zum fortgesetzten Lauf** (Lauf g, altes Paket) – nach
  Pause und Fortsetzen heißt die Laufkarte nach der letzten Datei
  „Bereitstellung offen“ mit „Bereitstellung im Verlauf prüfen“ und „Neue
  Verarbeitung“; Schließen beendet die App ohne Rückfrage. Die
  Bereitstellung lief ohne Fenster zu Ende.
- **Neuer Lauf, Laufkarte** (n1, Paket `41429878…`) – nach der letzten
  Datei Titel „Ergebnisse werden bereitgestellt“, nur „Weitere Aktionen“.
  Drei Schließversuche zeigen die neue Rückfrage; der vierte nach 20,7
  Sekunden schließt.
- **Neuer Lauf, Verlauf** (n2) – 19,1 Sekunden lang keine Schaltfläche
  „Bereitstellung erneut prüfen“, danach „Ergebnisordner öffnen“.
- **Fortgesetzter Lauf** (n3) – derselbe Titel, keine Schaltfläche zum
  Prüfen der Bereitstellung, keine für eine neue Verarbeitung; vier
  Schließversuche zeigen die Rückfrage, der fünfte nach 26,6 Sekunden
  schließt.
- **„Anonymisieren“ mit 40 Dateien, Verlauf** (n4) – die Zeile heißt 59,6
  Sekunden lang „Ergebnisse werden bereitgestellt“ ohne Schaltfläche zum
  Prüfen; danach „Anonymisierungslauf abgeschlossen“. In den ersten 1,6
  Sekunden stand dort noch „Bereitstellung offen“ mit der Schaltfläche.
- **„Trotzdem schließen“** (n5) – Rückfrage mit dem neuen Satz, danach
  „Trotzdem schließen“: Die App endet in 0,4 Sekunden, der Arbeitsprozess
  läuft weiter, die Markdown-Dateien wachsen in 15 Sekunden von 1 auf 81,
  dann endet er. Nach dem Neustart mit demselben Testprofil zeigt der
  Verlauf den Lauf mit „80 Markdown-Dateien“ und „Ergebnisordner öffnen“.
- **Kontrolllauf am Endstand** (n6, Paket `aa93cefb…`, „Nur umwandeln“,
  Verlauf) – der neue Titel steht ab der ersten Anzeige von „80 von 80“,
  20,9 Sekunden lang, ohne die Schaltfläche zum Prüfen.
- **Statusabfragen** – unverändert: je Lauf in „Nur umwandeln“ eine von 1,6
  bis 2,8 Sekunden; im Anonymisierungslauf n4 fünf gescheiterte
  nacheinander (R-042). Nach Pause und Fortsetzen scheitern zusätzlich 18
  (altes Paket) und 19 (neues Paket) Abfragen sofort mit
  `STANDALONE_OWNERSHIP_CONTROL_BUSY`; nicht untersucht.
- **Originale** – in dieser Runde nicht verglichen; das Startskript
  schreibt die erfundenen Eingabedateien vor jedem Lauf neu.
- **Startprobe** – `PASS`: Start 1 678 ms, Beobachtungsfenster 77 s mit Haupt- und
  Prüffenster, 4 813 Stichproben, kein Lesefehler, keine Verbindung,
  0 TCP-Listener, 0 UDP-Endpunkte.
- **Nicht beobachtet** – größere Stapel, andere Formate, die geführte
  Prüfung, die Schaltfläche zum Aufgeben unter „Weitere Aktionen“, ein
  Neustart während der Bereitstellung, Klicks von Hand, macOS.

#### Messlauf zu R-042 (Paket `aa93cefb…`, Build `d5e7df68`)

Ein Lauf (p) mit einem neuen isolierten Testprofil, 40 erfundene
Textdateien, „Anonymisieren“ mit automatischer Maskierung. Beobachtung,
keine Abnahme. Am Produkt nichts geändert.

- **Aufzeichner neben der App** – die Dateinamen im Datenordner wie in Lauf
  f; dazu eine Sperrprobe, die alle 200 ms mit der echten
  Betriebssystemsperre fragt, ob sie frei ist.
- **Verarbeitung** – 39 von 40 nach rund 345 Sekunden; die Probe bekommt
  die Sperre in dieser Zeit bei 903 von 1 581 Versuchen.
- **Nach der letzten Datei** – 34,7 Sekunden lang bekommt die Probe die
  Sperre kein einziges Mal (161 Versuche). Fünf Statusabfragen scheitern
  nacheinander nach je rund 5 055 ms; die Anzeige steht bei „39 von 40“.
  In dieser Zeit 163 Zyklen der Sperre der Dokumentkontrolle, 4,1 je Datei.
- **Danach** – rund 195 weitere Sperrzyklen in 42 Sekunden, die Sperre
  zeitweise frei, die Statusabfragen gelingen.
- **Bereitstellung** – einmal 7,4 Sekunden ohne freie Sperre, eine
  Statusabfrage scheitert. Danach „Ergebnisordner öffnen“; 40 von 40.
- **Nachmessung am fertigen Testprofil**, App geschlossen – ein
  Prüfdurchgang über 40 Ergebnisse dauert 7,7 Sekunden; der Fortschritt
  ohne Ergebnisprüfung 8 ms.
- **Modell zum Vorschlag** – ein Hilfsprozess hält die Sperre 16 Sekunden
  am Stück: Der Statuspfad scheitert wie ausgeliefert nach 5 077 ms und
  antwortet mit der vorgeschlagenen Änderung in 166 ms mit „40 von 40“.
- **Nicht beobachtet** – ein Kontrolllauf ohne Sperrprobe in dieser Runde
  (Lauf f der Vorrunde lief ohne und zeigt dieselbe Dauer), größere Stapel,
  andere Formate, macOS.

#### Runde zu R-042, Schritt 1 (Pakete `d25c6394…`, Build `aeff9d48`, und `5bbfbb21…`, Build `2b410083`)

Je Lauf ein neues isoliertes Testprofil, 40 erfundene Textdateien,
„Anonymisieren“ mit automatischer Maskierung. Beobachtung, keine Abnahme.

- **Lauf q** (Paket `d25c6394…`, nur der erste Teil; mit Aufzeichnung der
  Dateinamen und Sperrprobe) – nach der letzten Datei 37,5 Sekunden ohne
  freie Sperre (174 Versuche). Die erste Statusabfrage in dieser Strecke
  scheitert nach 5 052 ms, die folgenden 20 gelingen in 58 bis 64 ms. Im
  ganzen Lauf eine gescheiterte Statusabfrage von 297.
- **Anzeige in Lauf q** – „39 von 40“, 14,3 Sekunden später „Wird
  verarbeitet · 40 von 40 Dateien abgeschlossen“, weitere 29 Sekunden
  später „Ergebnisse werden bereitgestellt“, danach „Ergebnisordner
  öffnen“. 40 von 40.
- **Kontrolllauf r** (dasselbe Paket, ohne Aufzeichner) – dasselbe Bild:
  eine gescheiterte Statusabfrage von 293 (5 056 ms), dieselben Abstände.
- **Lauf s** (dasselbe Paket, Pause nach acht Dateien und Fortsetzen) – 52
  gescheiterte Statusabfragen von 420, alle sofort, die meisten am
  Laufende; „40 von 40“ erscheint nicht, die Anzeige wechselt nach 375
  Sekunden auf „Ergebnisse werden bereitgestellt“. Daraus der zweite Teil
  der Änderung.
- **Vergleichslauf t** (altes Paket `aa93cefb…`, Pause und Fortsetzen) – 13
  gescheiterte Statusabfragen von 396, davon sechs nach rund fünf Sekunden;
  „40 von 40“ erstmals nach 378 Sekunden.
- **Lauf u** (Endstand, Pause und Fortsetzen) – fünf gescheiterte
  Statusabfragen von 344: eine nach 5 057 ms am Laufende, vier nach je rund
  0,55 Sekunden in der Bereitstellung. Während der Verarbeitung nach dem
  Fortsetzen keine (0 von 182; am alten Paket 4 von 181). „40 von 40“
  erstmals nach 345 Sekunden, „Ergebnisse werden bereitgestellt“ nach 374,
  „Anonymisierungslauf abgeschlossen“ nach 436. 40 von 40.
- **Lauf v** (Endstand, neuer Lauf ohne Aufzeichner) – eine gescheiterte
  Statusabfrage von 297 (5 052 ms); „39 von 40“, 12,3 Sekunden später „40
  von 40“, weitere 29 Sekunden später „Ergebnisse werden bereitgestellt“.
  40 von 40.
- **Startprobe am Endstand** – `PASS`: Start 1 717 ms, Beobachtungsfenster 77 s mit Haupt- und
  Prüffenster, 3 983 Stichproben, kein Lesefehler, keine Verbindung,
  0 TCP-Listener, 0 UDP-Endpunkte.
- **Nicht beobachtet** – 80 und 200 Dateien, „Nur umwandeln“ nach Pause und
  Fortsetzen, andere Formate, die geführte Prüfung, Klicks auf andere Läufe
  während der belegten Strecke, macOS.

#### Messläufe zur Entscheidungsvorlage (Paket `5bbfbb21…`, Build `2b410083`)

Je Lauf ein neues isoliertes Testprofil, erfundene Textdateien,
„Anonymisieren“ mit automatischer Maskierung. Beobachtung, keine Abnahme.
Am Produkt nichts geändert.

- **Lauf w, 40 Dateien, ohne Aufzeichner** – liefert das fertige Testprofil
  für die Nachmessung; 40 von 40.
- **Lauf x, 200 Dateien, mit Sperrprobe und Aufzeichnung der Dateinamen** –
  Verarbeitung rund 31 Minuten. Nach der letzten Datei 175,1 Sekunden ohne
  freie Sperre (808 Versuche); in dieser Strecke 803 Zyklen der Sperre der
  Dokumentkontrolle, 4,0 je Datei. In der Bereitstellung eine zweite Strecke
  von 33,9 Sekunden. Von der letzten Datei bis „Ergebnisordner öffnen“ 441
  Sekunden. 200 von 200.
- **Statusabfragen in Lauf x** – 1 516, keine gescheitert, Median 73 ms,
  längste 903 ms.
- **Anzeige in Lauf x** – „200 von 200“ mit dem Titel „Wird verarbeitet“
  rund drei Minuten, danach „Ergebnisse werden bereitgestellt“ rund
  viereinhalb Minuten.
- **Nachmessung auf beiden fertigen Testprofilen**, App geschlossen – ein
  Durchgang wie ausgeliefert 7 677 ms (40) und 38 670 ms (200); als Prototyp
  mit einer Dokumentkontrolle und einem Laufverzeichnis 1 142 und 5 407 ms.
  Der Prototyp besteht nur im Speicher des Messskripts.
- **Nicht beobachtet** – ein Kontrolllauf mit 200 Dateien ohne Sperrprobe,
  Pause und Fortsetzen bei 200 Dateien, andere Formate, macOS.

#### Runde zu R-042, Stufe 1, und R-043 (Paket `b8f7b071…`, Build `53e79e2a`; Vergleich am Paket `5bbfbb21…`, Build `2b410083`)

Je Lauf ein neues isoliertes Testprofil, erfundene Textdateien,
„Anonymisieren“ mit automatischer Maskierung. Beobachtung, keine Abnahme.

- **Lauf y** (neu, 40 Dateien, mit Aufzeichnung der Dateinamen und
  Sperrprobe) – nach der letzten Datei 20,6 Sekunden ohne freie Sperre (96
  Versuche); 280 Statusabfragen, keine gescheitert. „39 von 40“, 10,2
  Sekunden später „40 von 40“, weitere 18,4 Sekunden später „Ergebnisse
  werden bereitgestellt“; fertige Ergebnisse 73,7 Sekunden nach „39 von
  40“. 40 von 40.
- **Vergleichslauf z** (altes Paket, 40 Dateien, ohne Aufzeichner) – 292
  Statusabfragen, eine gescheitert; fertige Ergebnisse 102,7 Sekunden nach
  „39 von 40“. 40 von 40.
- **Lauf v2** (neu, 40 Dateien, Pause nach acht Dateien und Fortsetzen) –
  327 Statusabfragen, vier gescheitert, alle in der Bereitstellung nach je
  rund 0,55 Sekunden. „40 von 40“ nach 341,5 Sekunden, „Ergebnisse werden
  bereitgestellt“ nach 360,8, „Anonymisierungslauf abgeschlossen“ nach
  401,0 (Lauf u am alten Paket: 345,0, 374,4 und 435,5). 40 von 40.
- **Lauf x3** (neu, 200 Dateien, mit Sperrprobe) – nach der letzten Datei
  94,0 Sekunden ohne freie Sperre (434 Versuche), danach 84 Sekunden mit
  zeitweise freier Sperre, 33,9 Sekunden ohne, dann das Kopieren. „200 von
  200“ um 17:11:07, „Ergebnisse werden bereitgestellt“ um 17:12:38,
  Ergebnisse um 17:15:35; von der letzten Datei bis zu den Ergebnissen 269
  Sekunden. 1 402 Statusabfragen, keine gescheitert. 200 von 200.
- **Abschlussnachweise** der Läufe y, z und v2 – bis auf Beleg-ID und
  Zeitpunkte gleich: 40 freigegeben, 40 „vollständig“, Ergebnis `complete`.
  Lauf x3: 200 und 200.
- **Lauf x2** (neu, 200 Dateien, mit Sperrprobe) – blieb bei 186 von 200
  stehen. Im Core-Protokoll ab 15:40:45 neun Abfragen des Ergebnisstatus
  dieses Laufs: sechs gelingen nach 8,7 bis 9,6 Sekunden, drei scheitern
  sofort mit `STANDALONE_BUSY`. Um 15:41:47 und 15:41:57 meldet der
  Arbeitsprozess `STANDALONE_OWNERSHIP_CONTROL_BUSY` beim Freigeben
  (`item_epoch_release`, `executor_lease_release`). Das Messskript klappt
  die Laufdetails nicht auf; nach eigener Angabe tat es wahrscheinlich der
  Anwender im sichtbaren Testfenster. R-043.
- **Kontrolllauf r1** (neu, 80 Dateien, nichts aufgeklappt, ohne Sperrprobe)
  – keine Abfrage des Ergebnisstatus; 543 Statusabfragen, keine
  gescheitert; „80 von 80“ um 16:21:18, „Ergebnisse werden bereitgestellt“
  um 16:21:52, Ergebnisse um 16:23:20. 80 von 80.
- **Lauf r2** (neu, 80 Dateien, Laufdetails per Automation bei 60 von 80
  aufgeklappt) – 43 Abfragen des Ergebnisstatus in 5 Minuten 13 Sekunden:
  33 gelingen nach 3,1 bis 4,2 Sekunden, zehn scheitern sofort mit
  `STANDALONE_BUSY`. Die Verarbeitung braucht danach rund 14 statt rund 9
  Sekunden je Datei. Kein Stopp; eine gescheiterte Statusabfrage von 495
  (5 053 ms). 80 von 80.
- **Lauf r3** (neu, 200 Dateien, Laufdetails per Automation bei 150 von 200
  aufgeklappt, ohne Sperrprobe) – in der Verarbeitung 57 Abfragen des
  Ergebnisstatus nach 8,0 bis 12,3 Sekunden, 48 sofort abgewiesen; 19,5
  statt 9,6 Sekunden je Datei; kein Stopp bis „200 von 200“ um 17:57:36.
  „Ergebnisse werden bereitgestellt“ um 17:59:14. Um 18:02:12, am Ende
  einer Abfrage von 10,0 Sekunden, meldet der Arbeitsprozess
  `STANDALONE_OWNERSHIP_CONTROL_BUSY` in `result_export_copy` und
  `result_export_claim_release`; im Ergebnisordner 5 von 200 Dateien. Die
  nächste Statusabfrage bleibt 120 Sekunden ohne Antwort
  (`STANDALONE_IPC_TIMEOUT` in der Hülle), die Hülle startet den Core neu
  (40,6 Sekunden). Anzeige ab 18:04:57 „Bereitstellung offen“.
- **Lauf r3, Neustart** (dasselbe Testprofil) – Start des Core 39,4
  Sekunden; „Bereitstellung erneut prüfen“ um 18:08:37 ausgelöst, um
  18:11:45 „Anonymisierungslauf abgeschlossen“ und „Ergebnisordner
  öffnen“. Im Ergebnisordner 200 Ergebnisse und drei Zuordnungsdateien;
  Nachweis 200 freigegeben, 200 „vollständig“. Die Wiederholung lief als
  eine Anfrage von 185,7 Sekunden.
- **Hinweis zu allen Läufen** – Der Rechner wurde währenddessen vom
  Anwender benutzt. Nach Lauf r3 hat der Anwender das Testen beendet.
- **Startprobe am Endstand** – `PASS`: Start 1 701 ms, Beobachtungsfenster 77 s mit Haupt- und
  Prüffenster, 4 848 Stichproben, keine Verbindung, 0 TCP-Listener, 0
  UDP-Endpunkte.
- **Nicht beobachtet** – andere Formate, Texterkennung, die geführte
  Prüfung, „Nur umwandeln“ mit aufgeklappten Laufdetails, macOS.

## Urteil je Prüfdimension

Zahlen aus ABDECKUNG.tsv am Stand `c8d51618`, nur Einzeleinheiten. Das
Register zählte in der ersten Runde Produktivcode hinter einem
`#[cfg(test)]` irrtümlich als Rust-Testmodul und damit als offen. Die
Erkennung ist korrigiert; dadurch gelten rund 460 Rust-Einheiten jetzt als
teilgeprüft, weil ihre Datei im Rust-Review vollständig gelesen wurde. Das
ist eine Korrektur der Zählung, keine zusätzliche Prüfung.

| Dimension | Urteil | Befunde | Abdeckung (geprüft / teilgeprüft / offen) und Grenze |
| --- | --- | --- | --- |
| Fachlichkeit und Formatqualität | Text und CSV solide; die belegten stillen Verluste in DOCX, XLSX und CSV sind behoben oder als Hinweis sichtbar, bis auf den Zustand alter Formular-Kontrollkästchen. Listen bleiben Tabellen. Ein Lebenslauf mit Namenslink ist jetzt automatisch verarbeitbar. | R-003 bis R-006, R-018, R-026, R-038 | 5 / 277 / 603. PDF, Scan-PDF, Bild-OCR und Office-OCR im Review nicht ausgeführt; Diagramme, SmartArt, Formeln nur über die Suite. |
| Anonymisierung und Zuordnungen | Neu am 25.11. abends: Name hinter einer Rolle, Namensliste unter einem Label und derselbe Name an weiteren Stellen werden ersetzt (R-033b bis d); der dadurch häufiger erreichte Stopp bei `Label Name Nummer` ist behoben (`0bd5e26f`): Redaktion und Schlussprüfung lesen Platzhalter jetzt gleich. Neu am 25.11.: Aus Word blieben Telefonnummern, Namen hinter Titeln, Geburtsdaten und Kennungen stehen, weil der Kern den maskierten Punkt nicht las (R-033, für fünf Regeln behoben). Offen bleiben vier Formen unabhängig vom Format: voller Name in Prosa ohne Hinweisverb, einzelner Nachname, Telefonnummer ohne Label, Geburtsname. Mehrere Leckmuster und eine Überredaktion behoben; zwei eigene Lecks der zweiten Runde vor der Übergabe gefunden und behoben. Gegenüber RC178 zeigt der Differenzlauf am Endstand keine Verschlechterung außer den zehn gewollten Fällen von R-024. Zugangsdaten mitten in der Zeile werden für ein Wort ersetzt (R-027, Teil). Offen: die dokumentierten Grenzen von R-027 und der Namenserkennung. Zuordnungen und CSV-/XLSX-Escaping ohne Befund. | R-001, R-002, R-017, R-024, R-026, R-027, R-033 | 10 / 252 / 442. Geführte Entscheidungen nur in einzelnen nativen Läufen, zuletzt am 27.11. drei Entscheidungen für 63 Fundstellen oft genannter Namen; `privacy/entities.js`, `credentials.js` und `person-ambiguities.js` nur in Teilen gelesen (laut Register 23 von 113 Einheiten teilgeprüft). |
| Oberfläche, UX und Accessibility | Ablauf entspricht DS-086; kein kritischer Befund. Texte und Rollen nachgebessert. Die eingebettete Prüfung ist mehrfach nativ bedient (Ersetzen, Beibehalten, Später entscheiden und Wiederaufnahme); die Zähltexte haben ihre Einzahl. Schließen während eines Laufs führt über eine Rückfrage zur Pause; nativ bedient sind die Rückfrage, Bleiben, Pausieren und Jetzt schließen (R-032). Fehlermeldungen der geladenen Oberfläche nennen seit `8cf5dd93` und `d474a579` die Ursache und die betroffenen Dateien; der Hinweis auf einen Ergebnisordner im Netzwerk (DS-080) ist eingebaut (R-034 bis R-036), in Standalone unter Windows aber nicht erreichbar, weil dort kein Netzordner angenommen wird (R-038); die Ablehnung nennt seit `8a167b09` das Netzlaufwerk als mögliche Ursache. | R-008, R-009, R-020, R-025, R-032, R-034 bis R-036 | 11 / 245 / 0. Die 46 offenen Einheiten waren die frühere Oberfläche; sie sind entfernt, nicht geprüft. Quelltext plus Windows-Läufe; kein Screenreader, kein WKWebView; Seitenzoom nur unter Windows beobachtet. |
| Architektur und Plattform | Grenzen Oberfläche → Rust → Core → Worker nachvollzogen; Produkttrennung in der Projektion wirksam. Fünf Befunde der Rust-Shell behoben oder eingegrenzt, zuletzt die Startverweigerung bei belegter Ordnerkette. | R-011 bis R-014, R-022, R-028, R-032 | 25 / 755 / 546. Rust-Tests nur für Windows; macOS-Zweige siehe Mac-Status. |
| Implementierung und Wartbarkeit | `main.rs` (rund 4 500 Zeilen), `ooxml.js` (226 KB) und `privacy/engine.js` sind zu groß für sichere Einzeländerungen; im Datenschutzkern überlagern sich Regeln über Ränge, sodass eine neue Regel an entfernten Stellen wirkt. Dreifache NtCreateFile-Hüllen; toter Code (`adaptive-resource-policy.js`, vier native Befehle ohne Aufrufer in der geladenen Oberfläche). Seit RC178 ist `main.rs` um rund 420 Zeilen gewachsen. | — (Verbesserungen, nicht als Befund geführt) | 6 / 231 / 649. Kein systematischer Durchgang. |
| Datenschutz und Sicherheitsgrenzen | Export überschreibt nie, Pfade handle-relativ, Diagnose mit geschlossenem Vokabular, keine Listener. Das neue Diagnoseereignis trägt nur Fehlerklasse und Systemcode. Shell und Core bauen keine Verbindungen auf. Die WebView2-Komponente meldete sich bis zum vierten Übergabestand regelmäßig bei Microsoft; am Endstand ist in zehn Minuten keine Verbindung mehr zu beobachten. | R-010, R-012, R-031 | 0 / 20 / 168. JS-Diagnose, Ergebnisexport und Prüfspeicher nicht gelesen. |
| Nebenläufigkeit, Zustandsmodell und Betrieb | Serielle Veröffentlichung belegt, zweispurige Vorbereitung belegt. Verwaiste Vorbereitungen werden bereinigt; eine laufende Veröffentlichung schützt allein ihr Alter. Neu am 27.11.: Eine Leseaktion im Verlauf konnte die gemeinsame Sperre der Dokumentkontrolle stehen lassen und damit einen laufenden Stapel bis zum Neustart anhalten (R-039); behoben in `8ff4979a` und in der echten App nachgeprüft. Dass das Öffnen während eines anderen Laufs oft mit „Bitte warten“ antwortet, bleibt. Geprüft am 27.11. nachts: Nach der letzten Datei hieß der Lauf bis zum Ende der Bereitstellung „Wird vorbereitet“ (R-040); behoben in `8399045b` und `8369f727`, auch für fortgesetzte Läufe, und in der echten App nachgeprüft. Die Stapelsperre gleicher Bauart beendete bei kurz belegter Betriebssystemsperre den Lauf (R-041); sie wartet seit `2795fa32` rund zwei Sekunden. Am Ende eines Anonymisierungslaufs mit 80 Dateien scheitern die Statusabfragen über eine Minute lang, weil sie auf die Betriebssystemsperre warten, die der Arbeitsprozess hält; die Anzeige steht solange (R-042; gemessen am 28.11.: Die Übergabe der letzten Datei hält die Sperre über den Abschlussnachweis, rund 0,87 Sekunden je Datei. Seit `ad621ae6` und `1b4382c7` braucht die Statusabfrage die Sperre für einen entschiedenen Lauf und während einer Verarbeitung nicht mehr: Am Laufende scheitert noch eine Abfrage statt fünf, die Anzeige läuft weiter, auch nach Pause und Fortsetzen. Die Sperre selbst blieb so lange belegt, bei 200 Dateien gemessen 175 Sekunden. Seit `7022bede` (Stufe 1 der Entscheidungsvorlage) liest das Laufende jedes Ergebnis dreimal statt siebenmal: gemessen 94 Sekunden, bis zu den Ergebnissen 4 Minuten 29 Sekunden statt 7 Minuten 21 Sekunden; am Stück belegt bleibt sie weiterhin). Neu am 28.11. abends: Offene Laufdetails eines laufenden großen Anonymisierungslaufs lassen die Oberfläche den Ergebnisstatus rund zweimal je Datei neu laden; jede Abfrage hält die Sperre bei 200 Dateien 8 bis 12 Sekunden, die Verarbeitung wird halb so schnell, und in zwei von drei solchen Läufen stoppte der Lauf (R-043, offen, in RC178 schon vorhanden). | R-007, R-010, R-022 (Hypothese), R-032, R-039 | 6 / 283 / 321. Wiederaufnahme nach „Später entscheiden“ einmal, nach „Pausieren und schließen“ und nach „Jetzt schließen“ je einmal nativ beobachtet; Absturzpfade, Beenden durch das Betriebssystem und voller Datenträger nicht untersucht. |
| Leistung und Ressourcen | Keine Lastmessung, nur Vorher-nachher-Vergleiche des Datenschutzkerns: nach der zweiten Runde 109 KB Prosa 0,86 s zu 0,89 s und 328 KB 5,9 s zu 5,7 s; seit R-027 für Dokumente mit vielen Zugangsdaten-Labels 26 bis 45 % länger; seit `0bd5e26f` bei vielen Platzhaltern das 1,3- bis 1,6-Fache. Der Kern skaliert schon in RC178 überlinear. | — | Dazu Startzeit und Suite-Laufzeiten. BL-047.5 bleibt ohne Zielhostmessung. |
| Tests und Orakel | Breite Suite mit realen Aufrufpfaden, aber teuer und mit blinden Flecken. Für den Datenschutzkern fehlt ein Vergleichsorakel: die Regressionen der zweiten Runde zeigte erst der Differenzlauf gegen den alten Kern. Die Windows-Startprobe konnte einen WebView2-Endpunkt nicht zuordnen, ihr Abbau wartete auf keinen Prozess, und ihr Messskript lief auf diesem Host nicht durch, ohne dass ein Test es zeigte; behoben. Die Tests der früheren Oberfläche prüften Code, den kein Fenster lud, und verdeckten R-034 bis R-036; sie sind entfernt. Von ihren 52 Verhalten sind an der geladenen Oberfläche 29 nur zum Teil geprüft; neun bis dahin ungeprüfte haben seit `3b85e395` einen Test (ABGLEICH-ALTE-OBERFLAECHE.md). Drei Testhelfer ließen eine vorgesehene Antwort des Core nicht zu und brachen deshalb selten ab (R-037, behoben in `e89069eb`). Ein Test schrieb das Verhalten hinter R-039 fest, ohne dessen Folge zu prüfen; er ist ersetzt. Die native Prüfung der Dokumentkontrolle belegt die Betriebssystemsperre nur für einen einzelnen Freigabeversuch; anhaltender Wettbewerb kam erst in einer eigenen Probe vor. | R-019, R-029, R-030, R-034, R-037 | Gruppe `TEILGEPRÜFT`; Bewertung im nächsten Abschnitt. |
| Abhängigkeiten, CI und Lieferkette | Locks, Pins und Rechte sauber; paketierte JavaScript-Abhängigkeiten lokal ohne bekannten Befund. Nachweis für Windows und Schutz von Tag und Release fehlen. | R-015, R-016, R-023 | 0 / 73 / 219. Paketinhalte der Release-Assets nicht geprüft; `cargo audit` am 25.11. ausgeführt, zwei Befunde angehoben, zehn Hinweise bleiben. |
| Dokumentation und Nachvollziehbarkeit | Mehrere Drifts korrigiert, darunter Testvoraussetzungen, Formatverhalten und Release-Herkunft. | R-007, R-015, R-016, R-021 | Gruppe `TEILGEPRÜFT`. BACKLOG, CURRENT_STATE und TRACEABILITY nur über Suche. |

## Bewertung der Testsuite

Auf Nachfrage des Anwenders. Zahlen per Mustersuche, also Größenordnungen.
Umfang und Laufzeit wurden am Stand der ersten Runde (`e1afef0f`, 361
Dateien) erhoben; die zweite Runde ergänzt drei Dateien auf 364, R-027 eine
weitere auf 365. Am Endstand sind es 366: Zwei Testdateien für R-033
kamen hinzu, der Test der früheren Oberfläche entfiel.

- **Umfang** – 361 Dateien im Headless-Profil, rund 124 000 Testzeilen,
  5 400 Testfälle, 31 000 Prüfaussagen. Der Produktcode (Server und
  Standalone-App mit Rust) hat rund 95 000 Zeilen.
- **Zuordnung** – etwa 142 Dateien Standalone, 143 gemeinsamer Kern, 18 nur
  Cowork, 23 Build und Dokumente, 35 Infrastruktur oder unklar.
- **Laufzeit** – Ein zusätzlicher Durchlauf mit Zeitmessung je Datei auf
  `e1afef0f` (gleicher Plan, eigene Messhilfe, 361 von 361 Dateien mit
  Exit 0) dauerte 2 990 Sekunden, also knapp 50 Minuten. Während der ersten
  Minuten lief parallel ein Rust-Testlauf; die Einzelzeiten sind
  Größenordnungen.
  - Eine Datei, `tests/test-result-generations.js`, braucht 707 Sekunden und
    damit 24 % der Gesamtzeit.
  - Die zehn langsamsten Dateien brauchen 63 %, die zwanzig langsamsten 81 %.
  - 241 der 361 Dateien laufen unter einer Sekunde; der Median liegt bei
    0,46 Sekunden.
  - Nach Zuordnung: Standalone 74 % der Zeit, gemeinsamer Kern 17 %, nur
    Cowork 5 %, Build und Dokumente 3 %.
- **Was trägt** – Die meisten Dateien rufen echte Module, Worker oder
  Kindprozesse auf. Die Suite hat in diesem Review bis zum 27.11. keine falsche
  Fehlermeldung produziert (dort ein seltener Abbruch durch einen Fehler in drei Testhelfern, R-037) und meine Fehlersuche bei der XLSX-Änderung
  sofort auf die richtige Stelle geführt.
- **Was nicht trägt**
  - Sie hat keinen der neun behobenen Befunde gezeigt. Für Genitiv,
    Telefonwiederholung, Word-Striche und lokalisierte Überschriften gab es
    keinen einzigen Fall.
  - `tests/test-standalone-frontend.js` (461 Prüfaussagen) und Teile von
    `tests/test-standalone-desktop-contract.js` prüften die alte Oberfläche
    `app.js`, die das Hauptfenster nicht lud. Seit `1d908311` ist beides
    bereinigt; dabei kam R-034 heraus, den diese Tests verdeckt hatten.
  - Die Oberfläche wird nie in einer WebView ausgeführt; der einzige Befund
    dieser Art (R-025) kam aus dem nativen Lauf.
  - Die Suite bricht beim ersten Fehler ab und braucht sechs
    Voraussetzungen, die erst seit der zweiten Runde dokumentiert sind.
  - Auch die Befunde der zweiten Runde hat sie nicht gezeigt; zwei davon
    (R-024, R-025) kamen aus dem nativen Lauf, die übrigen aus dem Lesen.
  - Von meinen eigenen Fehlern der zweiten Runde hätte sie einen gemeldet
    (ein Fall von `tests/test-pii-regression.js`). Die beiden Lecks, die neuen Stopps und
    die fehlende Person in der Zuordnung meldet sie nicht: Sie bestand am
    Stand `d5992265` vollständig, obwohl die Zuordnung dort fehlerhaft war.
- **Urteil** – Die Zahl der Dateien ist nicht das Problem: zwei Drittel
  kosten zusammen unter vier Minuten. Teuer sind rund zwanzig
  Prozess- und Lebenszyklustests, und die prüfen vor allem Abläufe (Export,
  Sidecar, Paket, Protokoll), weniger den fachlichen Inhalt. Die
  fachliche Seite – was im Markdown steht und was maskiert wird – ist
  dagegen dünn mit unabhängigen Sollwerten belegt.
- **Empfehlung** – Nicht die Zahl der Tests erhöhen, sondern vier Dinge:
  die zwanzig langsamsten Dateien in ein eigenes Profil legen und
  `tests/test-result-generations.js` untersuchen; ein schnelles Profil für
  den gemeinsamen Kern anbieten; einen kleinen fachlichen Korpus mit
  unabhängigen Sollwerten je Format aufbauen (BL-049.2); die Tests der alten
  Oberfläche auf `workspace.js` umstellen oder entfernen (erledigt: seit
  `1d908311` entfernt; was dabei ungeprüft blieb, steht in
  ABGLEICH-ALTE-OBERFLAECHE.md). Für den letzten
  Punkt bindet `tests/test-standalone-loaded-frontend-contract.js` seit der
  zweiten Runde den Quelltextvertrag an die geladenen Dateien. Dazu kommt
  aus der dritten Prüfung ein fünfter Punkt: ein Vergleichslauf des
  Datenschutzkerns gegen den jeweils letzten freigegebenen Kern über ein
  festes Korpus gehört in die Suite. Mein Skript dafür liegt nicht im
  Repository; als Vorlage beschreibt BEFUNDE.md Aufbau und Zählweise.

## Mac-Status

| Ebene | Apple Silicon | Intel |
| --- | --- | --- |
| Quelltext in diesem Review | gelesen und seit der zweiten Runde geändert, nicht übersetzt | gelesen und geändert, nicht übersetzt |
| CI-Runner (RC178, `13ed39ff`) | `macos-15`: Paket, Start, Konvertierung aus dem ZIP | `macos-15-intel`: ebenso |
| CI-Runner für den geänderten Stand | `NOT_RUN` (keine Actions gestartet) | `NOT_RUN` |
| Reales Gerät | `NOT_RUN` | `NOT_RUN` |

Die erste Runde änderte nur den gemeinsamen JavaScript-Kern und das Frontend.
Die zweite Runde ändert zusätzlich fünf Rust-Dateien (`main.rs`,
`export_directory.rs`, `native_export_broker.rs`, `native_export_channel.rs`,
`diagnostic_bundle.rs`). Spätere Runden ändern drei weitere:
`private_namespace.rs` (R-028, Code unter `cfg(windows)`), `close_prompt.rs`
(neu) und `ipc_transport.rs` (beide R-032); dazu `tauri.conf.json`,
`capabilities/main.json`, `permissions/commands.toml`, die erzeugten Schemas
und `Cargo.lock` (`git diff --stat e1afef0f d474a579 --
apps/datasecure-standalone/tauri-contract`). Der Code der zweiten Runde ist
plattformneutral geschrieben, mit einer Ausnahme: `parse_names_seen` liegt im Windows-Zweig des
Verzeichnislistings. Den macOS-Zweig desselben Listings habe ich nicht
angefasst; er hat dieselbe Signatur und prüft Duplikate schon bisher linear
(`export_directory.rs:1005-1038`).

Ein Typcheck für `aarch64-apple-darwin` von Windows aus (`cargo check
--locked --all-targets --target aarch64-apple-darwin`) kam bis zum eigenen
Crate: 42 Abhängigkeiten wurden geprüft, dann stoppte das Build-Skript des
Projekts, weil der freigegebene statische macOS-Core
(`dist/macos-static-core/macos-arm64`) auf diesem Host fehlt. Diese Prüfung
ist gewollt; ich habe sie nicht umgangen. Der Rust-Code der Shell ist damit
für macOS weder übersetzt noch typgeprüft. Ob der Stand auf macOS übersetzt
und die Rust-Tests dort bestehen, ist der erste Prüfpunkt für einen
Mac-Runner, und zwar für die Änderungen aller Runden: Der Typcheck oben lief
auf `a0d3e340`. Ob die zweispurige
Vorbereitung auf macOS aktiv wird, hängt an `os.freemem()` (R-022) und ist
nur auf einem Zielgerät zu klären.

## Entscheidung zu iOS

Kein iOS im Zielvertrag: `apps/datasecure-standalone/desktop-targets.json:9-42`
nennt vier Desktopziele; `tauri-contract/Cargo.toml:19` baut Tauri 2.11.5 ohne
Mobile-Merkmale, es gibt weder `src/lib.rs` noch `gen/apple`; kein Workflow
hat einen iOS-Job.

| Ansatz | Wiederverwendbarer Core | Plattformbindung und Grenzen | Prüfbarer Nachweis | Aufwand und Entscheidung |
| --- | --- | --- | --- | --- |
| Native Aufnahme mit portierbarem Fachkern (SwiftUI-Hülle, JS-Kern in verstecktem WKWebView) | `privacy/*` (21 Dateien, am Endstand rund 400 KB, nur SHA-256 und `net.isIP` als Node-Bindung), reine `core`-Teile (rund 170 KB), OOXML-Leser mit Adaptern für `zlib`, `path`, `Buffer` | Dateiaufnahme über Dokumentpicker und zugriffsgebundene URLs; OCR über Apple Vision oder Tesseract-WASM; ein Prozess statt Sandbox-Kind; Speicher- und Hintergrundgrenzen des Systems | Simulator: gleicher Markdown-Hash wie am Desktop für ein synthetisches Korpus | mittel; bevorzugt für eine Voruntersuchung |
| Wiederverwendung der UI über Tauri v2 iOS | Frontend und derselbe JS-Kern | Kein Sidecar (Shell-Plugin erlaubt auf iOS nur das Öffnen von URLs), kein Ordnerpicker im Dialog-Plugin, Signierung verlangt laut Tauri das Developer Program; von der Rust-Shell bleibt praktisch nichts übersetzbar | `tauri ios dev` im Simulator | hoch, ohne Vorteil gegenüber dem ersten Ansatz; nicht verfolgen |

Verworfen: nodejs-mobile (Node-18-Basis) und eine Portierung nach Rust oder
Swift (zweite Core-Kopie, widerspricht CLAUDE.md).

- **Empfehlung** – iOS nicht in den Zielvertrag aufnehmen. Wenn überhaupt,
  eine eng begrenzte Voruntersuchung.
- **Kleinster Schritt ohne Apple** – Den JS-Kern (Datenschutz, reine
  Core-Teile, OOXML) ohne Node-Bausteine bündeln und in einer Browser-Engine
  gegen ein synthetisches Korpus laufen lassen. Messgröße: Byte-Gleichheit
  des anonymisierten Markdowns zum Node-Lauf und die Liste der nötigen
  Adapter.
- **Nächster Schritt** – Mac mit Xcode, nur Simulator: Dokumentpicker,
  WKWebView mit dem Bündel, Vision-OCR auf einem synthetischen deutschen Scan.
- **Abbruchkriterien** – mehr Adapter nötig als SHA-256, `isIP`, `path`,
  `zlib`, `Buffer`; abweichende Ausgabe; Vision ohne Deutsch oder unter den
  OCR-Qualitätsgrenzen; zweite Core-Kopie nötig.
- **Simulator, Gerät, Distribution** – Simulator: hier `BLOCKED`, auf einem
  Mac ohne Mitgliedschaft denkbar (nicht verifiziert). Gerät: verlangt eine
  Apple-Anmeldung, vom Team ausgeschlossen. Distribution: nur mit Developer
  Program, nicht geplant.
- **Folgen für macOS** – keine. Die macOS-Arbeit (statischer Core,
  Ad-hoc-Signatur, Finder/TCC) ist nicht übertragbar.
- **Quellen (abgerufen 23.11.2026)** –
  [Tauri-Voraussetzungen](https://v2.tauri.app/start/prerequisites/),
  [Tauri-Shell-Plugin](https://v2.tauri.app/plugin/shell/),
  [Tauri-Dialog-Plugin](https://v2.tauri.app/plugin/dialog/),
  [Tauri-iOS-Signierung](https://v2.tauri.app/distribute/sign/ios/),
  [Apple-Mitgliedschaften](https://developer.apple.com/support/compare-memberships/),
  [Apple: Zugriff auf Verzeichnisse](https://developer.apple.com/documentation/uikit/providing-access-to-directories),
  [Apple Vision](https://developer.apple.com/documentation/vision/vnrecognizetextrequest).
  Nicht verifiziert: Simulator ohne Konto, Deutsch in der Vision-API,
  JavaScriptCore ohne JIT, konkrete Speichergrenzen.

## Übergabenachricht zum Weiterreichen

```text
Claude-Code-Review für DataSecure RC178, Stand nach dreiundzwanzig Übergaben (Befunde R-001 bis R-043), abgeschlossen.
Branch: https://github.com/renepuhlmannarbeit/msg_gbh_DataSecure/tree/claude/rc178-standalone-review
Einstiegscommit: e88f1b8d100421017fb3909d77e338fd25c1b421
Geprüfter Produktstand: c8d516183f9aaaad5d8d0ee16ca761c4239ba0e7 (spätere Commits nur tasks/rc178-claude-review/)
Veröffentlichter Remote-HEAD mit Bericht: siehe Nachricht des Anwenders
Ergebnisbericht: tasks/rc178-claude-review/ERGEBNIS.md am Remote-HEAD
Umfang (Einzelheiten: ERGEBNIS.md, Abschnitt "Auftrag und tatsächlicher Umfang · Übersicht für Codex"):
Der ursprüngliche Auftrag (Phasen A bis E) war mit der ersten Übergabe erfüllt, soweit die Umgebung reichte
(nur Windows x64; kein Mac, kein iOS-Simulator; das Einzelregister ist zu rund 57 % offen). Die 22 weiteren
Übergaben hat der Anwender einzeln beauftragt oder entschieden: Behebung und Nachprüfung der Befunde, Läufe in
der echten Windows-App, daraus 18 weitere Befunde (R-026 bis R-043) und ihre Behebung.
137 Commits seit dem Einstieg bis zum Produktstand, 46 davon nur am Bericht. Geändert: 20 Dateien im Core,
12 der Oberfläche (frühere Oberfläche entfernt), 16 der Rust-Hülle, 42 Testdateien, 13 Dokumente.
43 Befunde: 28 behoben, 9 teilweise, 1 gelindert (R-042), 1 nach Entscheidung belassen (R-038), 1 Hypothese
(R-022), 3 offen (R-006, R-015, R-043).
Produktentscheidungen des Anwenders in dieser Zeit: Schließen pausiert mit Rückfrage (DS-110, 25.11.);
frühere Oberfläche entfernt; Netzordner bleibt abgelehnt und wird erklärt; Statusabfrage ohne
Betriebssystemsperre für entschiedene Läufe; weniger Wiederholungen der Ergebnisprüfung am Laufende.
Am 28.11. abends hat der Anwender das Testen beendet und die Übergabe an Codex verlangt. Alle Läufe in der
echten App sind eigene Beobachtungen auf einem nebenher benutzten Rechner, keine Abnahme.
Für Codex zuerst prüfen (die jüngste Änderung zuerst):
1. R-042, Stufe 1 umgesetzt (Commits 7022bede Produktcode, Tests und docs/canonical/TRACEABILITY.md; df160cf3 nur
   ein Test; c8d51618 nur docs/canonical/TRACEABILITY.md), vom 28.11. abends auf Auftrag des Anwenders. Dazu
   der neue offene Befund R-043. Einzelheiten: BEFUNDE.md, "Nachtrag vom 28.11. abends".
   Geändert, nur für Inhaltsstapel der Anonymisierung (contentOptionsForBatch und nicht isMarkdownBatch), also
   nur Standalone:
   gateway/batch-delivery.js:303-304, finishLocalDelivery: publicProgress(state, { skipResultProjection: true })
   statt der vollen Projektion; die Schleife des Arbeitsprozesses liest aus dieser Antwort nur Zähler, die
   Abschlussmeldung (gateway/batch-worker.js:179-188) nimmt ihre Grade aus dem Rückgabewert von
   runLocalBatchExecutor.
   gateway/batch-terminal-evidence.js: captureIdentities (:72) führt für Inhaltsstapel den gelesenen Record
   mit und vergleicht publication_binding und document_result; capturedResolver (:87) gibt makeRecord die
   Records der ersten Lesung; createBoundRecord (:100) und existingIdentitiesRemainStable (:110) lesen
   davor und danach, die mittlere Lesung durch makeRecord entfällt. Eine nicht erfasste Kennung ergibt
   { state: 'unsafe' }.
   gateway/batch-executor-runner.js:247-262, Ende von runLocalBatchExecutor: Vollständigkeit ohne
   Ergebnisprojektion; writeTerminalEvidence entfällt, wenn terminal_evidence.status schon 'exported' ist;
   danach eine volle Projektion. boundContentAnonymization (:264) fängt Fehler der Erkennung ab und fällt
   dann auf den alten Ablauf zurück.
   Lesungen je Ergebnis am Laufende: drei statt sieben (zwei für den Nachweis, eine abschließende
   Projektion). Die Überschrift von 7022bede sagt ungenau "twice instead of seven times".
   Tests: tests/test-batch-terminal-evidence.js (19, vier neu), tests/test-batch-delivery.js (24, einer neu),
   tests/test-batch-executor-runner.js (16, einer neu); tests/test-batch-local-delivery-diagnostics.js nur die
   Liste erlaubter Module. Fünf der sechs neuen Tests sind am Code von 442daf79 rot; der sechste
   (abschließende Projektion gegen acht gefälschte oder veraltete Nachweise) ist an beiden Ständen grün.
   In der echten App (Paket b8f7b071…, Build 53e79e2a, Anonymisieren, erfundene
   Textdateien; Vergleich Paket 5bbfbb21…): 200 Dateien: Sperre 94,0 s statt 175,1 s am Stück belegt, 269 s
   statt 441 s von der letzten Datei bis zu den Ergebnissen, 1 402 Statusabfragen ohne Fehlschlag. 40
   Dateien: 20,6 s statt 34,7 bis 37,5 s belegt, 73,7 s statt 102,7 s. Sperrzyklen der Dokumentkontrolle in
   der Strecke: 2,0 bis 2,2 je Datei statt 4,0 bis 4,2. Abschlussnachweis (DataSecure-Batch-Nachweis.json)
   aus drei Läufen alt, neu und neu nach Pause und Fortsetzen bis auf Beleg-ID und Zeitpunkte gleich.
   Ablauf am Laufende bei 200 Dateien jetzt: 94 s Übergabe mit Nachweis (Sperre durchgehend), 84 s
   abschließende Projektion und Exportplanung (Sperre zeitweise frei), 34 s zweite belegte Strecke im Export,
   55 s Kopieren.
   Zwei unabhängige Prüfer, nur lesend (Datenschutz; Laufzeit): kein Blocker.
   Zu prüfen: (a) Ob der Verzicht auf die mittlere Lesung recht ist: Ein Ergebnis, das nur dort abwich und
   davor und danach stimmte, fällt nicht mehr auf. (b) Bei Marker 'exported' läuft am Ende des
   Arbeitsprozesses kein removePending mehr; eine liegen gebliebene Ausgangsdatei des Nachweises räumt erst
   repairPendingEvidenceOutbox beim nächsten Wiederanlauf auf. Ohne Test. (c) Der Kommentar im Runner sagt
   "same results"; der entfallene exportedMarkerMatchesState verglich außerdem Profil, Bildbehandlung und
   Schema, sein Rückgabewert wurde an dieser Stelle nie verwendet. (d) Kein Test fährt den ganzen Ablauf mit
   dem echten Leser und zählt drei Lesungen. (e) Stufe 2 (ein Durchgang unter einer Dokumentkontrolle,
   BL-047.6) ist offen; die Sperre bleibt am Laufende am Stück belegt. (f) Geprüft mit kleinen Textdateien
   unter Windows; andere Formate, Texterkennung, die geführte Prüfung und macOS nicht.
   R-043 (neu, offen, nichts geändert; Code seit v3.2.0-rc178 unverändert): Sind im Verlauf die
   "Ausführlichen Laufdetails" (history-<id>-disclosure-toggle) eines laufenden Anonymisierungslaufs offen,
   lädt frontend/workspace.js bei jedem Neuaufbau des Verlaufs jede offene Zusammenfassung neu
   (reopenedSummaries, :1664, :2011, :2107-2112; historySummary :1421, invoke
   get_document_review_history_summary :1460), rund zweimal je fertiger Datei. Im Core liest
   gateway/standalone-document-review-store.js:1152-1179 (historySummary -> locked -> listLocked) unter
   Betriebssystemsperre und Dokumentkontrolle alle fertigen Dokumente neu, rund 50 ms je Dokument.
   Gemessen (Paket b8f7b071…, erfundene Textdateien): 80 Dateien, aufgeklappt bei 60: 33 Abfragen zu 3,1
   bis 4,2 s, zehn sofort STANDALONE_BUSY, 14 statt 9 s je Datei, kein Stopp. 200 Dateien, aufgeklappt bei
   150: 57 Abfragen zu 8,0 bis 12,3 s, 48 sofort abgewiesen, 19,5 statt 9,6 s je Datei; kein Stopp in der
   Verarbeitung, aber in der Bereitstellung: batch_worker_failed mit STANDALONE_OWNERSHIP_CONTROL_BUSY in
   result_export_copy und result_export_claim_release (gateway/result-export.js:1700-1719), 5 von 200 Dateien
   im Ergebnisordner. Danach beantwortet der Core get_public_state 120 s nicht (Hülle:
   STANDALONE_IPC_TIMEOUT), die Hülle startet ihn neu, product_bootstrap dauert 40,6 s, Anzeige
   "Bereitstellung offen". Nach Neustart der App (Bootstrap 39,4 s) stellt "Bereitstellung erneut prüfen"
   alle 200 Ergebnisse bereit; das läuft als eine get_run_history-Anfrage von 185,7 s. In einem dritten Lauf
   mit 200 Dateien (Details vom Anwender im Testfenster aufgeklappt, mit Sperrprobe) stoppte der Lauf bei 186
   von 200: batch_worker_failed in item_epoch_release und executor_lease_release (Rest von R-041: die
   Freigabe wartet rund 2 s, die Abfrage hält die Sperre 9 s). Kontrollläufe ohne offene Details: 80 von 80
   und 200 von 200, keine solche Abfrage.
   Zu prüfen: (g) kleinster Eingriff wäre, den Ergebnisstatus eines noch verarbeitenden Laufs nicht über
   reopenedSummaries neu zu laden (Schaltfläche "Ergebnisstatus aktualisieren" bleibt); (h) warum der Core
   nach dem gescheiterten Export 120 s nicht antwortet, und warum der Bootstrap mit einem unfertigen
   200-Dateien-Lauf rund 40 s dauert (ein Prüfdurchgang über 200 Ergebnisse dauert gemessen 38,7 s; Vermutung,
   nicht belegt); (i) ob "Bereitstellung erneut prüfen" ohne Neustart genügt (nicht geprüft); (j) die Anzeige
   sagt zwischen Stopp und Neustart des Core knapp drei Minuten weiter "Ergebnisse werden bereitgestellt".
   Der Stopp in der Bereitstellung ist einmal beobachtet. Der Anwender hat das Testen danach beendet; der
   Rechner wurde während aller Läufe nebenher benutzt, Zeiten sind als Vergleich alt gegen neu zu lesen.
2. Entscheidungsvorlage zum Laufende (R-042, Rest), vom 28.11. nachmittags auf Frage des Anwenders, ob ein
   größerer Umbau sinnvoll ist. Am Produkt damals nichts geändert (Stufe 1 inzwischen umgesetzt: Punkt 1). Einzelheiten: BEFUNDE.md,
   "Nachtrag vom 28.11. nachmittags".
   Urteil: kein großer Umbau, zwei begrenzte Stufen. Keine Anforderung verlangt die Durchgänge am Laufende;
   contracts/RESULT_GRADES_V1.md:88-100 sagt "einmal vollständig geprüft", gateway/batch-terminal-evidence.js
   :106-108 ebenso. Für Inhaltsstapel liest createBoundRecord (:87-94) dreimal voll, publicProgress in
   gateway/batch-delivery.js:299 einmal, danach gateway/batch-executor-runner.js:240-244 dreimal und zwei
   weitere, nicht zugeordnete Durchgänge.
   Stufe 1 (A und E, klein, nur Inhaltsstapel): (A) in finishLocalDelivery den Fortschritt ohne
   Ergebnisprojektion berechnen (der Abschlussumschlag des Arbeitsprozesses, gateway/batch-worker.js:181-188,
   nimmt die Zähler aus dem Rückgabewert von runLocalBatchExecutor, der sie in :244 neu berechnet) und in
   createBoundRecord den Nachweis aus der Erfassung "davor" bauen; captureIdentities muss dafür das
   document_result mitführen. (E) für einen Stapel mit Marker "exported" am Ende des Arbeitsprozesses ein
   Durchgang statt drei; der Abgleich für fehlenden oder angefangenen Marker bleibt.
   Stufe 2 (B, mittel, eigener Auftrag unter BL-047.6): ein Durchgang nimmt die Dokumentkontrolle einmal und
   liest das Laufverzeichnis einmal (Muster readOperationContext,
   gateway/standalone-document-review-store.js:84-95). Prototyp nur im Speicher: 1 142 statt 7 677 ms bei 40
   Ergebnissen, 5 407 statt 38 670 ms bei 200; dieselbe Erwartung für alle Ergebnisse. 63 % der rund 2 400
   lstat-Aufrufe je Einzelprüfung kommen aus gateway/common.js (storageStatus, hasReparseComponent).
   Ausgeschlossen: Metadaten statt erneutem Lesen (docs/canonical/TRACEABILITY.md:1004-1009, DS-085/DS-110,
   "statt altem Stat-Cache"). Nicht empfohlen: Nachweis außerhalb der Übergabe (schreibt den ganzen
   Laufzustand; neuer Zwischenzustand).
   Gemessen (Paket 5bbfbb21…, 200 Dateien, Anonymisieren): Sperre 175,1 s am Stück belegt (808 Versuche),
   441 s von der letzten Datei bis zu den Ergebnissen, 1 516 Statusabfragen ohne Fehlschlag. Wachstum
   gleichmäßig: 0,86 bis 0,94 s je Datei bei 40, 80 und 200.
   Zwei unabhängige Prüfer, nur lesend (Laufzeit; Datenschutz), mit demselben Urteil. Der
   Datenschutz-Prüfer: maßgeblich sind die Einzelprüfung je Datei (gateway/batch-delivery.js:282-287) und
   der Export (gateway/result-export.js liest, vergleicht die Prüfsumme und liest zurück); die Durchgänge am
   Laufende speisen Zähler, Anzeige und Nachweis.
   Zu prüfen: (a) batch-executor-runner.js:240-244 schreibt den Laufzustand, falls der Nachweis in der
   Übergabe gescheitert war, ohne die Stapelsperre; nicht untersucht. (b) Kein Test zählt die Prüfungen je
   Ergebnis am Laufende; tests/test-batch-terminal-evidence.js:163 gilt nur für eine eingesetzte Prüffunktion.
3. R-042, Schritt 1 umgesetzt (Commits ad621ae6 und 1b4382c7; dazu 32536bd2 nur Tests, d6d24ce4 nur
   docs/canonical/TRACEABILITY.md), vom 28.11. mittags auf Auftrag des Anwenders.
   ad621ae6, gateway/batch-progress.js, publicProgress: deps.observePauseRequested wird nur noch aufgerufen,
   wenn core.progressFacts(state, …).complete nicht true ist. core/batch-progress.js verwirft die
   Pausenmarke bei "complete" ohnehin. Für jeden Stapel mit einer offenen Datei bleibt alles wie bisher. Mit
   entschieden: Eine beschädigte Pausenmarke eines vollständig entschiedenen Stapels lässt dessen
   Statusabfrage nicht mehr scheitern (STANDALONE_PAUSE_CONTROL_INVALID); sie bleibt unberührt und sperrt
   weiter claim/request/resume; Abschlussnachweis und Bereitstellung eines entschiedenen Stapels scheitern an
   ihr ebenfalls nicht mehr. Die Commit-Nachricht von ad621ae6 sagt dazu ungenau "still refuses every
   mutation". Tests: tests/test-standalone-pause-control.js (32, zwei neu; der erste am Code von d74f19f7 rot).
   1b4382c7, standalone/application-service.js, neu observeIntakePending, benutzt von lightweightStatus und
   publicStatusSnapshot: intakeReservation.intakeReservationActive() (ein Versuch an der Betriebssystemsperre,
   ohne Warten) entfällt, solange batch_processing_active true ist; sonst wird eine bestätigte Ablehnung vor
   dem Lesen (isConfirmedOwnershipBusy) bis zu 500 ms in Schritten von 10 ms wiederholt. Grund: Für einen
   fortgesetzten Lauf (keine offene Annahme im Core) lief diese Prüfung bei jeder Statusabfrage und
   scheiterte am Laufende sofort; mit ad621ae6 allein waren es im Lauf mit Pause und Fortsetzen 52
   gescheiterte Statusabfragen statt 13. Das erklärt auch die früher beobachteten sofort scheiternden
   Abfragen nach Pause und Fortsetzen. Mit entschieden: Eine liegen gebliebene Reservierung räumt die
   Statusabfrage während einer Verarbeitung nicht mehr auf. Test: tests/test-standalone.js (93, einer neu);
   er hält auch fest, dass alle zehn Verwendungen von local_intake_pending das Ergebnis mit
   batch_processing_active verknüpfen.
   In der echten App (Paket 5bbfbb21…, Build 2b410083, 40 Dateien, Anonymisieren): neuer
   Lauf eine gescheiterte Statusabfrage statt sechs; nach Pause und Fortsetzen fünf statt dreizehn, davon
   eine nach fünf Sekunden statt sechs, während der Verarbeitung 0 von 182 statt 4 von 181. Die Anzeige
   wechselt auf "40 von 40". Die Betriebssystemsperre ist weiter 37,5 s am Stück belegt (Sperrprobe, 174
   Versuche, am Paket d25c6394… mit nur ad621ae6).
   Zu prüfen: (a) Die eine verbliebene Abfrage mit fünf Sekunden beginnt, nachdem finishLocalDelivery die
   Sperre genommen, aber bevor es den Laufzustand geschrieben hat (gateway/batch-delivery.js:271-297); sie
   sieht den Stapel noch offen. Schluss aus Code und Zeitlage, nicht gemessen. (b) Nach Pause und
   Fortsetzen scheitern in der Bereitstellung vier Abfragen nach je rund 0,55 s: Dort ist die Sperre 7,4 s am
   Stück belegt und nichts wird verarbeitet. (c) Der Titel heißt in der belegten Strecke "Wird verarbeitet ·
   40 von 40 Dateien abgeschlossen" und wechselt erst rund 29 s später auf "Ergebnisse werden
   bereitgestellt"; im Vorschlag (Punkt 4) hatte ich den sofortigen Wechsel vorhergesagt. (d) Ob das
   Auslassen der Reservierungsprüfung während einer Verarbeitung und die halbe Sekunde Wartezeit recht
   sind. (e) Schritt 2 aus Punkt 4 (zwei statt vier Prüfdurchgänge in der Übergabe) ist offen. (f) Geprüft
   mit 40 kleinen Textdateien unter Windows; 80 und 200 Dateien, "Nur umwandeln" nach Pause und Fortsetzen,
   andere Formate, die geführte Prüfung und macOS nicht.
   (g) Unabhängige Gegenprüfung, nur lesend: kein Blocker. Festgehalten, nicht geändert: lightweightStatus
   liest erst die Stapel, dann die Annahme; wechselt ein Arbeitsprozess, der nicht zu diesem Core gehört,
   dazwischen von der Annahme in die Verarbeitung, sieht eine Abfrage keins von beiden. publicProgress
   berechnet die Fakten eines Standalone-Stapels jetzt zweimal.
4. R-042 gemessen, Vorschlag zur Behebung, vom 28.11. vormittags auf Auftrag des Anwenders. Am Produkt
   damals nichts geändert (Schritt 1 inzwischen umgesetzt: Punkt 3).
   Ursache, gemessen in der echten App (Paket aa93cefb…, 40 Dateien, Anonymisieren): finishLocalDelivery
   (gateway/batch-delivery.js:259-315) läuft im Standalone als eine synchrone Transaktion unter einer
   Betriebssystemsperre (gateway/batch.js:430-432 und :900, gateway/batch-active-lock.js:475-483). Bei der
   letzten Datei berechnet sie darin den Fortschritt mit voller Ergebnisprüfung (:299, ein Durchgang) und
   schreibt den Abschlussnachweis (:301; gateway/batch-terminal-evidence.js:87-94, drei Durchgänge). Eine
   Sperrprobe (dritter Prozess, alle 200 ms) bekam die Sperre 34,7 s lang kein einziges Mal (161 Versuche);
   fünf Statusabfragen scheitern in dieser Zeit; 163 Zyklen von document-reviews\control.lock = 4,1 je
   Datei. Nachmessung am fertigen Testprofil mit dem Produktcode: ein Durchgang über 40 Ergebnisse 7 716 ms
   (193 ms je Ergebnis, rund 2 400 lstat-Aufrufe je Prüfung); publicProgress mit skipResultProjection 8 ms.
   Danach rund fünf weitere Durchgänge vor dem Kopieren (gateway/batch-executor-runner.js:240-244 und zwei
   nicht zugeordnete), Sperre dabei zeitweise frei.
   Vorschlag Schritt 1 (empfohlen, nicht umgesetzt): gateway/batch-progress.js, publicProgress, liest die
   Pausenmarke (deps.observePauseRequested) nur, wenn der Stapel nicht vollständig entschieden ist.
   core/batch-progress.js:78 verwirft sie bei "complete" schon heute. Modell (Änderung nur im Speicher,
   Hilfsprozess hält die echte Sperre 16 s): productStatusSnapshot wie ausgeliefert OWNERSHIP_GUARD_BUSY nach
   5 077 ms, mit Änderung 40 von 40 nach 166 ms; mit einer im Speicher auf "pending" gesetzten Datei weiter
   OWNERSHIP_GUARD_BUSY nach 5 049 ms. Zu entscheiden: Eine beschädigte Pausenmarke eines fertigen Laufs
   lässt die Statusabfrage dann nicht mehr scheitern. Nicht in der echten App geprüft.
   Vorschlag Schritt 2 (getrennt): (2a) im Standalone-Pfad von finishLocalDelivery den Fortschritt ohne
   Ergebnisprüfung berechnen, wie gateway/batch.js:765-771 es für die Bereitstellung schon tut; (2b)
   createBoundRecord erstellt den Nachweis aus der Erfassung "davor", der Vergleich davor/danach bleibt;
   zusammen zwei statt vier Durchgänge, gerechnet die halbe belegte Zeit. (2c) ein Durchgang unter einer
   Dokumentkontrolle und (2d) Nachweis außerhalb der Übergabe: zurückgestellt.
   Berichtigt gegenüber Punkt 5: Die Aufrufstelle ist batch-delivery.js:301, nicht
   batch-processing-orchestrator.js:69-79; es sind vier Durchgänge, nicht drei; eine Verarbeitung nimmt
   höchstens 200 Dateien an (resource-limits.js:12), die Hochrechnung auf 1 000 war falsch.
5. R-040 und R-041 behoben, R-042 eingegrenzt (offen), vom 27.11. spätnachts auf Auftrag des Anwenders.
   R-040 (Commits 8399045b und 8369f727): standalone/application-service.js, status, trägt jetzt
   "delivering: true", wenn der beobachtete Lauf vollständig entschieden ist, der Zustand "preparing" oder
   "export_pending" lautet und die Annahme noch offen ist oder ein Arbeitsprozess dieses Core noch lebt
   (deps.localWorkerActive). Zustandsnamen und die Annahmeprüfung der Hülle (main.rs:482-510) sind
   unverändert. apps/datasecure-standalone/frontend/workspace.js richtet sich nach dem Merkmal (delivering,
   deliveryOwner): Laufkarte und Verlaufszeile heißen "Ergebnisse werden bereitgestellt"; für diesen Lauf
   gibt es weder "Bereitstellung erneut prüfen" noch "Unvollständige Bereitstellung aufgeben …" noch "Neue
   Verarbeitung"; Schließen zeigt die Rückfrage mit dem Grund "delivering". Ein Lauf ohne ein einziges
   Ergebnis behält die bisherige Anzeige. Der fortgesetzte Lauf war vorher gar nicht erfasst: Dort lautet der
   Zustand in der Bereitstellung "export_pending", die App schloss ohne Rückfrage (Kontrolllauf am alten
   Paket). Tests: tests/test-standalone.js (ein neuer Test, am alten Core rot),
   tests/test-standalone-workspace.js (drei neue Tests, an der alten Oberfläche rot). In der echten App
   (Paket aa93cefb…, Build d5e7df68; die ersten fünf Läufe am Paket 41429878…, Build
   cdef0dc3): neuer Lauf, fortgesetzter Lauf und Anonymisierungslauf zeigen die neue Anzeige;
   "Trotzdem schließen" während der Bereitstellung lässt sie ohne Fenster zu Ende laufen (81 von 81).
   R-041 (Commit 2795fa32): gateway/batch-lock-release.js, EPOCH_RELEASE_BACKOFF_MS jetzt 22 Pausen, zusammen
   1 985 ms, statt vier mit 185 ms. Keine Fortsetzung im Hintergrund. Gemessen mit der echten
   Betriebssystemsperre (dritter Prozess belegt sie zu 75 %): alt 14 von 80 und 12 von 82 Freigaben
   gescheitert, neu 0 von 68 und 0 von 64; vier Sekunden am Stück belegt: scheitert nach 2 187 ms wie zuvor,
   der nächste Prozess übernimmt den Eintrag. tests/test-batch-epoch-release-busy.js,
   tests/test-batch-review-orchestrator.js und tests/test-native-ownership-epoch-release.js (jetzt 280
   Prüfungen) erwarten die neue Folge.
   R-042 (offen, eingegrenzt): Am Ende eines Anonymisierungslaufs hält dem Code nach der Abschlussnachweis die
   Betriebssystemsperre: gateway/batch-processing-orchestrator.js:69-79 ruft writeTerminalEvidence,
   gateway/batch-terminal-evidence.js:87-94 (createBoundRecord) prüft jedes Ergebnis dreimal
   (captureIdentities :67-77 vor und nach makeRecord), jeweils über die Dokumentkontrolle, synchron und ohne
   Pause. Gemessen: 40 Dateien fünf gescheiterte Statusabfragen (rund 34 s), 80 Dateien elf (rund 69 s),
   also rund 0,86 s je Datei; in dieser Zeit ändert sich im Datenordner nur document-reviews\control.lock,
   rund zehnmal je Sekunde. Nicht instrumentiert. Zusätzlich beobachtet, altes und neues Paket gleich: Nach
   Pause und Fortsetzen scheitern 18 und 19 Statusabfragen sofort (75 bis 330 ms) mit
   STANDALONE_OWNERSHIP_CONTROL_BUSY; nicht untersucht.
   Zu prüfen: (a) Ob "delivering" als Merkmal der Statusantwort recht ist oder ein eigener Zustand gewünscht
   ist. (b) Der Core weiß nicht, zu welchem Lauf ein lebender Arbeitsprozess gehört: Wird ein anderer Lauf
   mit offener Bereitstellung beobachtet, während ein Arbeitsprozess lebt, gilt er bis zu dessen Ende als
   "in Bereitstellung"; ebenso dauerhaft, wenn eine ungültige Annahme-Reservierung liegen bleibt
   (gateway/batch-intake-reservation.js). Beides nicht nachgestellt. (c) Nach einem Neustart der App mit
   noch laufendem Arbeitsprozess kennt der Core diesen nicht; dort gilt die bisherige Anzeige. (d) R-042:
   ob die Statusabfrage die Pausenmarke unter der Betriebssystemsperre lesen muss
   (gateway/standalone-pause.js:90-114) und ob der Abschlussnachweis dreimal prüfen und die Sperre dabei
   durchgehend belegen muss. (e) R-041 ist gelindert, nicht beseitigt. (f) Geprüft mit 80 und 40 kleinen
   Textdateien unter Windows; größere Stapel, andere Formate, die geführte Prüfung und macOS nicht.
6. R-040, R-041 und R-042 wie am 27.11. nachts gefunden, damals ohne Änderung am Produkt (R-040 und R-041
   inzwischen behoben, R-042 eingegrenzt: Punkt 5). Auftrag des
   Anwenders: zwei offene Beobachtungen aus Punkt 7 prüfen.
   R-040 (mittel): Nach der letzten Datei stellt der Arbeitsprozess die Ergebnisse bereit
   (gateway/batch-worker.js:172) und endet erst danach (:215). Der Core meldet in dieser Zeit den Zustand
   "preparing", weil die Annahme bis zum Ende des Arbeitsprozesses als offen gilt und nichts mehr verarbeitet
   wird (standalone/application-service.js:665-688; gateway/batch-executor.js:667-672, :688, :1014). In der
   echten App (Paket 5f347413…, Build c92aba02, 80 kleine Textdateien) dauert das in "Nur umwandeln" 19 bis
   21 Sekunden (drei Läufe), beim Anonymisieren rund 120 Sekunden (zwei Läufe): Titel und Statusmeldung "Wird
   vorbereitet" (workspace.js:8), im Verlauf die Schaltfläche "Bereitstellung erneut prüfen"
   (workspace.js:1878-1879, weil der gespeicherte Stand export_pending lautet), beim Schließen die Rückfrage
   "Dieser Lauf lässt sich gerade nicht pausieren. Die Dateien werden gerade vorbereitet ..."
   (workspace.js:2417-2426, :2463-2464). Ein Klick auf "Bereitstellung erneut prüfen" in dieser Zeit: Core
   antwortet STANDALONE_BUSY, die App meldet "Die Bereitstellung konnte nicht bestätigt werden ..."
   (workspace.js:2077); der Lauf endete danach regulär. Die Core-Dateien sind seit v3.2.0-rc178 unverändert;
   die Rückfrage stammt aus 5f670a20 dieses Reviews (DS-110).
   R-042 (mittel): Jede Statusabfrage liest für einen laufenden Standalone-Stapel die Pausenmarke unter der
   Betriebssystemsperre (gateway/batch-progress.js:20, gateway/standalone-pause.js:90-114) und wartet darauf
   blockierend bis zu fünf Sekunden; danach OWNERSHIP_GUARD_BUSY, nach außen
   STANDALONE_OWNERSHIP_CONTROL_BUSY (core/desktop-error-contract.js:49). Am Ende eines Anonymisierungslaufs
   mit 80 Dateien (automatische Maskierung) scheiterten elf get_public_state nacheinander nach je rund
   5 050 ms, rund 69 Sekunden ohne erfolgreiche Antwort, zwei weitere kurz vor dem Erscheinen der
   Ergebnisdateien. Die Anzeige blieb 78 Sekunden bei "79 von 80" stehen; die Oberfläche fragt bei dieser
   Antwort still erneut (workspace.js:2203-2213). Zwei von zwei Läufen, einer ohne Messung im Testprofil.
   In "Nur umwandeln" dauert dieselbe Stelle einmal je Lauf 1,5 bis 2,9 Sekunden. Welcher Schritt des
   Arbeitsprozesses die Sperre so lange hält, ist nicht bestimmt.
   R-041 (niedrig): gateway/batch-lock-release.js:25-50, releaseOwnedEpochWithBusyRetry, gibt nach vier
   Pausen (185 ms) auf; Aufrufer gateway/batch-processing-orchestrator.js:140-148 und
   gateway/batch-review-orchestrator.js:295-302, beide nur in Arbeitsprozessen. Folge dem Code nach:
   STANDALONE_OWNERSHIP_CONTROL_BUSY beendet die Schleife (gateway/batch-executor-runner.js:198-206) und den
   Arbeitsprozess; der Eintrag active-processing.json bleibt mit dessen Prozessnummer liegen und wird vom
   nächsten Prozess als verwaist übernommen (gateway/batch-active-lock.js:369-377). Kein Neustart nötig, aber
   der Lauf steht und muss fortgesetzt werden. Gemessen mit der echten Betriebssystemsperre: Abfragen des
   Core alle 50 ms 0 von 88 Freigaben gescheitert; dritter Prozess belegt die Sperre zu 75 % 16 von 77; zu
   86 % 22 von 67. In der echten App nicht aufgetreten.
   Zu prüfen: (a) Ob "preparing" während der Bereitstellung gewollt ist oder ein eigener Zustand fehlt;
   betroffen sind Laufkarte, Verlaufszeile und Rückfrage. (b) Ob die Statusabfrage die Pausenmarke unter der
   Betriebssystemsperre lesen muss, und welcher Schritt des Arbeitsprozesses die Sperre am Ende eines
   Anonymisierungslaufs über eine Minute hält. (c) Ob die Stapelsperre dieselbe längere Wartezeit bekommen
   soll wie die Dokumentkontrolle in 8ff4979a; der Arbeitsprozess hat keine Frist der Hülle.
   (d) Berichtigt: Die Aussage in Punkt 7, rund acht Sekunden nach "Lauf abgeschlossen" fehle die
   Schaltfläche des Ergebnisordners, war falsch gelesen; der Lauf war noch nicht als abgeschlossen gemeldet.
   Die Aussage in BEFUNDE.md, get_public_state laufe ohne Warten ab, war falsch. (e) Geprüft nur mit 80
   kleinen Textdateien unter Windows; größere Stapel, andere Formate und die geführte Prüfung nicht.
7. R-039 behoben (Commit 8ff4979a) und R-037 behoben (Commit e89069eb), vom 27.11. spätabends auf Auftrag des
   Anwenders. R-039: gateway/standalone-document-control.js, withDocumentControl. releaseAsync wartet bei
   OWNERSHIP_GUARD_BUSY jetzt rund zwei Sekunden (RELEASE_BACKOFF_MS: 10, 25, 50, 100, danach 18-mal 100 ms)
   statt 185 ms. Danach erhält der Aufrufer wie bisher seine Ablehnung, und recoverRelease fragt mit derselben
   vor der Aktion erfassten Berechtigung alle 250 ms weiter, höchstens 2400-mal (zehn Minuten), mit Zeitgebern,
   die den Prozess nicht am Leben halten. Der synchrone Weg (release; einziger Aufrufer
   gateway/standalone-history-store.js:160-170, notice-summary.lock) meldet weiter sofort und bekommt dieselbe
   Fortsetzung. Der Eintrag wird nie ohne bestätigte eigene Freigabe entfernt; falsch, harte Ablehnung,
   verlorene Berechtigung und gescheiterter Zeitgeber beenden die Versuche. Tests:
   tests/test-standalone-document-control.js (27; der Test zum Stehenlassen nach vier Pausen ist ersetzt, vier
   neu oder geändert, am Code von 8a167b09 rot). Gemessen mit der echten Betriebssystemsperre und einem
   Prozess, der sie zu 75 % belegt: alt 4 von 26 Einträgen liegen geblieben, neu 0 von 43. In der echten App
   (Paket 5f347413…, Build c92aba02): 59 Klicks auf "Ergebnisordner öffnen" während eines Laufs mit 80 Dateien,
   20 geöffnet, 39 STANDALONE_BUSY, keine Sperre blieb liegen, Lauf 80 von 80. Eine unabhängige
   Read-only-Gegenprüfung ist eingearbeitet (Wartezeit von fünf auf zwei Sekunden gekürzt, weil der Core der
   Desktop-App Anfragen nacheinander beantwortet: standalone/desktop-sidecar.js:330-335, main.rs:1614-1623).
   R-037: tests/helpers/standalone-packaged-markdown.mjs, -anonymized-ocr.mjs und -ocr-review.mjs lassen in
   der Warteschleife auf den Ergebnisordner auch STANDALONE_BUSY zu; jede Schleife endet weiter an ihrer Frist.
   Zu prüfen: (a) Ob die Fortsetzung zum Besitzschutz passt: Sie verwendet nur releaseOwnedEpoch mit der
   erfassten Berechtigung (gateway/batch-active-lock.js:401-408, :329-338). (b) gateway/batch-lock-release.js
   gibt die Stapelsperre nach denselben vier Pausen auf und ist nicht geändert;
   tests/test-batch-epoch-release-busy.js, tests/test-batch-review-orchestrator.js und
   tests/test-native-ownership-epoch-release.js schreiben die vier Pausen fest. (c) Unverändert antwortet
   "Ergebnisordner öffnen" während eines anderen Laufs oft mit "Bitte warten" (acquireActiveLock ohne
   Wiederholung, standalone-document-control.js). (d) Wer die Betriebssystemsperre hielt, als die Freigabe in
   der echten App scheiterte, ist nicht festgestellt; die Aussage dazu in Punkt 8 ist nicht belegt.
   (e) macOS nicht ausgeführt. (f) Geprüft nur mit 80 kleinen Textdateien in "Nur umwandeln".
   (g) An altem und neuem Paket gleich beobachtet, nicht untersucht: Rund acht Sekunden nach "Lauf
   abgeschlossen" eines Laufs mit 80 Dateien fehlt die Schaltfläche des Ergebnisordners noch, und ein Schließen
   führt zur Rückfrage "Dieser Lauf lässt sich gerade nicht pausieren."; eine Statusabfrage dauert am Laufende
   einmal 1,5 bis 2,9 s.
8. R-039 und R-037 wie am 27.11. abends gefunden, damals ohne Änderung am Produkt (beide inzwischen behoben, Punkt 7). R-039: In der
   echten App kann die Sperre der Dokumentkontrolle hängen bleiben. Ablauf: Ein Lauf arbeitet, der Anwender
   wählt im Verlauf "Ergebnisordner öffnen" eines fertigen Laufs (frontend/workspace.js:1883-1885, :1926;
   main.rs:2819-2859 reicht ohne Wiederholung durch). resolveResultsGeneration
   (gateway/standalone-document-review-store.js:2352-2373) nimmt control.lock über withDocumentControl;
   releaseAsync (gateway/standalone-document-control.js:9, :62-81) gibt nach vier Wartezeiten von zusammen
   185 ms mit OWNERSHIP_GUARD_BUSY auf und lässt den Eintrag stehen. Der Eintrag trägt die Prozessnummer der
   Hülle (standalone-document-review-store.js:129) und gilt als belegt, solange die App läuft
   (gateway/batch-active-lock.js:369-372); erst der nächste Start räumt ihn (:410-423). Folge, zweimal in
   zwei Versuchen beobachtet (vierter und zehnter Klick): Jede weitere Abfrage und auch "Fortsetzen"
   antworten STANDALONE_BUSY, der laufende Stapel bleibt stehen (65 von 80 Dateien, im Journal error_code
   STANDALONE_BUSY); nach dem Neustart läuft er durch. Kein Datenverlust. Der Test
   tests/test-standalone-document-control.js:241-258 schreibt das Stehenlassen fest. Zu prüfen: (a) Die
   Behebung ist eine Entscheidung am Besitzschutz des Core (Freigabe länger oder im Hintergrund wiederholen,
   den eigenen Eintrag derselben Sitzung zurücknehmen oder die Abfrage ohne Sperre lesen lassen). (b) Vier
   weitere Abläufe nutzen dieselbe Freigabe (:2241, :2375, :2437, :2454); nur gelesen. (c) Auch ohne hängende
   Sperre scheitert das Öffnen während eines anderen Laufs oft mit "Bitte warten" (am Core 25 von 74
   Abfragen). (d) macOS nicht geprüft. (e) Häufigkeit bei anderen Stapeln nicht gemessen. R-037:
   tests/helpers/standalone-packaged-markdown.mjs:125-136, standalone-packaged-anonymized-ocr.mjs:100-109 und
   standalone-packaged-ocr-review.mjs:118-129 lassen STANDALONE_BUSY nicht zu; der Arbeitsprozess nimmt
   control.lock bis rund 60 ms nach dem gemeldeten Laufende noch einmal. Nachgestellt in drei von drei
   Durchgängen (Abfrage direkt beim gemeldeten Ende). Vorschlag: Die drei Helfer fragen bei STANDALONE_BUSY
   innerhalb ihrer Frist erneut. Weitere Beobachtung: Ein zweiter Lauf, der ohne Abstand nach dem ersten
   gestartet wird, endet als fehlgeschlagen und nicht fortsetzbar; mit 0,5 s Abstand nicht; über die
   Oberfläche nicht erreichbar.
9. R-038, Commit 8a167b09, vom 27.11. auf Entscheidung des Anwenders (docs/canonical/DECISIONS.md, Präzisierung
   DS-080 vom 27.11.2026): frontend/workspace.js (showError: folderHint, wenn configure_results mit
   AI_EXPORT_CONFLICT oder STANDALONE_OPERATION_FAILED scheitert) nennt das Netzlaufwerk als mögliche Ursache.
   Test: tests/test-standalone-workspace.js, letzter Test der Datei, dazu der angepasste Test "unknown configure
   failure never becomes a preparation diagnosis or raw text". Dokumente: PRODUCT.md, DECISIONS.md,
   CURRENT_STATE.md, TRACEABILITY.md, docs/ANLEITUNG.md. Hülle und Core sind unverändert; der Befund selbst
   steht in Punkt 10 unter (g). Zu prüfen: (a) Der Hinweis ist eine mögliche Ursache und erscheint bei jeder
   Ablehnung der Ordnerwahl mit diesen beiden Codes, auch ohne Netzlaufwerk und auch unter macOS. (b) Ob
   Standalone Netzordner unterstützen soll (export_directory.rs: open_directory lässt nur Prefix::Disk zu;
   result-folder-config.js: inspectRoot vergleicht mit fs.realpathSync.native); dann mit einem echten
   Dateiserver und unter macOS testen. (c) Das Cowork-Plugin ist nicht geändert; der Core lehnt dort ein
   Netzlaufwerk mit Laufwerksbuchstaben nach einer Gegenprobe ebenfalls ab. (d) Nativ beobachtet nur mit
   \\localhost\C$.
10. Nachprüfung vom 27.11., Commits 6e10ac80 und 3b85e395. 6e10ac80: frontend/workspace.js (reasons: vier
   Sätze für LOCAL_REVIEW_START_MISSING, _DENIED, _ARCHITECTURE und _FAILED; sourceDetailText nennt eine
   einzelne Datei mit dem Code der Meldung nur mit Namen). 3b85e395: tests/test-standalone-workspace.js
   (acht Tests am Dateiende; das Testgerüst kennt initialCatalogue und listenFails und gibt windowEvents
   und timers zurück). Zu prüfen: (a) Geführte Prüfung nach 1c8e971c: decisionGroups in
   core/local-review-model.js fasst Personenhinweise gleicher Schreibweise zu einer Entscheidung zusammen
   (nativ: 63 Fundstellen, drei Entscheidungen). Die 500 weiteren Stellen je Dokument werden in der
   Reihenfolge der Namen vergeben; ein später genannter Name kann an seinen weiteren Stellen lesbar
   bleiben, ohne Stopp. (b) Die Sätze zum abgelehnten Prüfstart sind nur getestet. (c) Nach erfolgreichem
   Öffnen gibt die Arbeitsfläche keine Rückmeldung (perform meldet nur Fehler, handoff_confirmed wird
   nicht ausgewertet); keine dokumentierte Anforderung gefunden. (d) Einen Wettlauf zwischen Leeren der
   Auswahl und Drop schließt selection_guard in main.rs aus, die Oberfläche allein nicht. (e) Ein
   unabhängiger Leser hat ERGEBNIS.md gegengelesen; die Berichtigungen stehen in 84474ffe, die Punkte
   dieser Nachricht sind seitdem fortlaufend nummeriert. (f) R-037, damals Hypothese (inzwischen geklärt, Punkt 8): Der erste Lauf der Suite
   am Endstand brach in tests/test-standalone-sidecar.js ab (tests/helpers/standalone-packaged-markdown.mjs:126-130,
   "initial readiness never retries a conflict"): resolve_history_results antwortete direkt nach Laufende
   mit STANDALONE_BUSY (resolveResultsGeneration nimmt die Sperre des Laufs; standalone-document-control.js:41-42).
   Nicht reproduziert (sieben weitere Läufe der Testdatei bestanden, vier davon gleichzeitig); zweiter Lauf der Suite bestanden; Code seit RC178 unverändert.
   (g) R-038 (Meldung inzwischen verbessert, Punkt 9), aus einem Nachtrag vom selben Tag, nativ beobachtet: Standalone unter Windows nimmt
   keinen Ergebnisordner im Netzwerk an, entgegen docs/canonical/PRODUCT.md:270-274. UNC-Pfad:
   tauri-contract/src/export_directory.rs:1146-1149 (open_directory lässt nur Prefix::Disk zu) ergibt
   AI_EXPORT_CONFLICT. Zugeordneter Laufwerksbuchstabe: gateway/result-folder-config.js:53-63 (inspectRoot
   vergleicht mit fs.realpathSync.native, das den UNC-Namen liefert) ergibt RESULT_ROOT_UNSAFE, sichtbar als
   STANDALONE_OPERATION_FAILED. Der Hinweis aus Punkt 11 ist dort deshalb nicht erreichbar. Der Core-Teil
   gilt auch für das Cowork-Plugin (dort nicht ausgeführt). Geprüft mit \\localhost\C$, nicht mit einem
   Dateiserver; macOS nicht geprüft. (h) Manuelle Maskierung in der Nachbearbeitung nativ per Tastatur
   gespeichert; über UI-Automation Invoke und einen nachgestellten Mausklick wurde nichts gespeichert und
   nichts gemeldet (Ursache offen, document-review.js: currentTextSelection, Klick auf document-redact).
11. R-035 und R-036, Commit d474a579: frontend/workspace.js (configure: Hinweis bei
   network_folder_notice; errorDetails, sourceDetailText, admissionHints, showError mit drittem
   Argument; fünf Texte in reasons) und workspace.css (.notice mit white-space:pre-line). Test:
   tests/test-standalone-workspace.js, fünf Tests am Dateiende. Zu prüfen: (a) der Core erkennt ein
   Netzlaufwerk nur am UNC-Pfad (gateway/result-folder-config.js, isNetworkResultFolder); zugeordnete
   Laufwerksbuchstaben und /Volumes lösen den Hinweis nicht aus; der Anwender hat entschieden, das
   vorerst so zu belassen. (b) Nativ beobachtet ist nur die abgelehnte Auswahl mit einer
   Office-Sperrdatei (Punkt 10), nicht der Hinweis auf ein Netzlaufwerk.
   (c) Die Meldung nennt höchstens zehn Namen; Namen mit Richtungs- oder
   Zeilentrennzeichen werden gezählt, nicht gezeigt (im Dateibaum weiterhin gezeigt, Rest von R-020).
   (d) Die Korrekturen nach der Gegenprüfung sind nur getestet.
   Die Befunde stammen aus dem Einzelabgleich der 52 entfallenen Tests
   (tasks/rc178-claude-review/ABGLEICH-ALTE-OBERFLAECHE.md) und gelten auch für den Tag v3.2.0-rc178.
   Die drei nicht belegten Punkte des Abgleichs und die neun ungeprüften Verhalten behandelt Punkt 10;
   29 Verhalten bleiben an der geladenen Oberfläche nur zum Teil geprüft.
12. R-019 und R-034, Commits 8cf5dd93 und 1d908311, vom 25.11. nachts, auf Entscheidung des Anwenders:
   frontend/index.html, app.js und styles.css sind entfernt, ebenso tests/test-standalone-frontend.js
   (52 Tests nur für app.js) und tests/manual/standalone-ui-browser.mjs. Das Fenster lud nur
   workspace.html. tests/test-standalone-desktop-contract.js liest jetzt die geladenen Skripte;
   tests/test-standalone-loaded-frontend-contract.js verlangt, dass der paketierte Ordner nichts
   anderes enthält. R-034: workspace.js erklärt jetzt SOURCE_FOLDER_UNSUPPORTED_FILES,
   STANDALONE_NO_ADMISSION, BATCH_PSEUDONYM_CAPACITY_EXCEEDED und
   STANDALONE_RESULT_BINDING_UNAVAILABLE (vorher nur app.js). Zu prüfen: (a) ob von den 52
   entfallenen Tests ein Verhalten für die neue Oberfläche ungeprüft bleibt (nicht Test für Test
   abgeglichen; nachgeholt, siehe Punkt 11); (b) die vier nativen Befehle ohne Aufrufer in der geladenen Oberfläche
   (remove_admitted_source, open_review_window, open_local_ledger, shutdown) samt dem getrennten
   Prüffenster und capabilities/review.json; (c) der Mac- und Linux-Build (der eingebettete Ordner
   ändert sich dort ebenso; Rust-Quellen sind unverändert); (d) docs/canonical/TRACEABILITY.md nennt
   die entfernten Dateien an 18 älteren Stellen, die nicht einzeln nachgezogen sind.
13. R-033, Commit 0bd5e26f, vom 25.11. spät: privacy/structured.js (findStructuredSpans: zweiter Blick
   über maskPlaceholders, wie scanResidual den Text liest; Spannen, die einen Platzhalter oder eine
   Spanne des ersten Blicks berühren, werden verworfen) und gateway/privacy-text-operation.js
   (weitere Stellen eines Kandidatennamens werden wieder reserviert). Behebt den Stopp RESIDUAL_PII
   bei "Label Name Nummer" ("Tel. [PERSON_001] 030 …"), den RC178 für jeden bekannten Namen hat und
   den 1c8e971c häufiger erreichte. Beide Produkte. Zu prüfen: (a) findStructuredSpans hat weitere
   Aufrufer (canonicalizeRenderedText in privacy/base.js, protectedEvidenceRanges in
   privacy/person-ambiguities.js); die Schlussprüfung wird dadurch in seltenen Fällen selbst strenger
   (ein Zufallsfall von 6 000 auf Kernebene, kein neuer Stopp im Ablauf der Operation). (b) Ein
   Dokument, das vorher an einer solchen Nummer stoppte, wird jetzt freigegeben, auch wenn es an
   anderer Stelle einen dem Kern unbekannten Namen enthält. (c) Quelltexte, die selbst Platzhalter
   enthalten, werden an diesen Stellen stärker ersetzt ("Telefon: [FIELD_REDACTED] [PHONE_REDACTED]").
   (d) Laufzeit des Kerndurchlaufs bei vielen Platzhaltern 1,3- bis 1,6-fach. Eine Gegenprüfung mit
   rund 1 800 gezielten und 30 000 Zufallsfällen fand keinen Fall mit mehr Klartext und keinen neuen
   Stopp.
14. R-033b bis d, Commit 1c8e971c, vom 25.11. abends: privacy/person-ambiguities.js (ROLE_CUE,
   roleLabelNameSpans, withoutFollowingWords, labelledNameListSpans, die Ausweitung in
   personProseCandidateSpans mit der Marke "further" und ihr Überspringen in personProseAmbiguities),
   gateway/privacy-text-operation.js (weitere Stellen werden nicht reserviert; reviewOf liest erst die
   Restfunde), privacy/base.js (Rückruf unter/an), privacy/entities.js (contactAfter). Nur Standalone,
   bis auf das Telefonlabel und die maskierte Klammer. Test: tests/test-privacy-role-labels-and-name-lists.js. Drei
   Gegenprüfungen; verworfen wurden Rollen als Personenfelder, eine Regel für "Name hat … Partizip"
   und eine für den Geburtsnamen. Zu prüfen: (a) [behoben in 0bd5e26f, siehe Punkt 13] der Stopp RESIDUAL_PII bei "Label Name Nummer"
   ("Tel. Hans Müller 030 …", auch Steuer-ID, Aktenzeichen, Geburtsdatum, Personalnr., Notfallkontakt,
   Mobil), sobald der Name an anderer Stelle Personenhinweis ist; vorher gab der Kern dort Name und
   Nummer frei, und RC178 stoppt bei "Name: Hans Müller" plus dieser Zeile genauso. Die Ursache liegt
   in den Telefon- und Nummernregeln (Redaktion ersetzt die Nummer hinter "Label Name" nicht, die
   Schlussprüfung findet sie). (b) Überredaktion: namensförmige Organisationen, Orte und Bemerkungen
   hinter einer Rolle oder in einer Liste werden im automatischen Modus als Person ersetzt und in
   Dokument und Stapel weitergetragen. (c) Die Grenze von 500 weiteren Stellen je Dokument lässt den
   Rest lesbar, ohne Stopp. (d) Halbe Ersetzungen ("Hans Peter Im Hof", "Anna Sommer-Meier").
   (e) Die Korrekturen nach der dritten Gegenprüfung sind nicht mehr unabhängig gegengeprüft.
   Offen bleibt die eigentliche Lücke: voller Name in Prosa ohne Hinweisverb, einzelner Nachname,
   Telefonnummer ohne Label, Geburtsname. Der Kern kennt Namen nur an der Form.
15. R-033, Commit 3ba2b8fb, neu am 25.11. und schon in RC178 vorhanden: Markdown aus Office- und
   PDF-Quellen schreibt jeden Punkt als "\."; die Regeln für "Tel."/"Fax.", Titel ("Dr."), "geb.",
   "z. Hd." und abgekürzte Nummernlabels ("Personalnr.", "Az.") lasen das nicht. Aus einem
   Word-Dokument blieben Telefonnummer, Name hinter dem Titel, Geburtsdatum und Kennung im
   freigegebenen Markdown stehen. Jetzt lesen diese Regeln den Punkt mit und ohne Backslash
   (privacy/base.js: PHONE_LABEL_RE, DATE_OF_BIRTH_LABEL_RE, ID_LABELS, DE_TAX_LABEL_RE;
   privacy/entities.js: DOT in den Titelmustern, before/contactAfter; privacy/engine.js: z. Hd.).
   Test: tests/test-privacy-office-markdown-abbreviations.js (Zeile aus Word gegen dieselbe Zeile als
   Text). Die maskierte Klammer hinter einem Namen liest seit 1c8e971c contactAfter. Offen: getippte
   maskierte Listen- und Hervorhebungszeichen, XLSX/PPTX/PDF nicht einzeln ausgeführt. Tragfähig
   wäre eine einheitliche unmaskierte Sicht des Kerns auf solches Markdown statt Regel für Regel.
   R-033b bis d: siehe Punkt 14. Derselbe Commit enthält R-027: Zugangsdaten in
   Anführungszeichen werden ganz ersetzt, mit Rückfall auf das erste Wort.
16. R-027, Commit 283e6ed9: privacy/base.js (CREDENTIAL_INLINE_FIELD_RE), privacy/structured.js
   (findInlineCredentialSpans, getrennt von findStructuredSpans) und gateway/privacy-text-operation.js
   (prepareTextPrivacyReview: Ersetzung nach dem Kern, nur wenn die Prüfung danach dieselben offenen
   Entscheidungen ergibt). Vier frühere Fassungen haben Namen freigegeben oder Dokumente gestoppt;
   die Gegenfälle stehen in tests/test-privacy-inline-credentials.js. Bewusst eng: ein Wort je Label
   (seit 3ba2b8fb ein Wert in Anführungszeichen ganz, Punkt 15).
17. privacy/engine.js, Commits cfee417a bis ffab4fa7 als Ganzes, nicht einzeln: Die Zwischenstände
   bis a0d3e340 enthalten zwei Lecks (Aufzählung voller Namen, E-Mail-Adresse mit Namen in der Domain).
   Endstand: linkIdentityHits, asciiNameSpellings, matchOnly, forwardFullNames und die Link-Schleife
   der drei strengen Profile. Neu bekannt: „Meier, Anna Schmidt“ bei bekannter Anna Meier wird als
   umgestellter Name gelesen. Ein eigener Vergleich RC178-Kern gegen diesen Kern mit fremdem Korpus
   wäre der beste Gegenbeleg.
18. Rust-Shell (5f8bf47b bis 22688d75, d5992265): nur für Windows übersetzt und getestet. Auf einem
   Mac-Runner zuerst cargo test und clippy; 8c0dd30b und b30a6dbc übersetzen für sich nicht.
19. R-028, Commit b71439b2: private_namespace.rs (is_contention, open_waiting) und main.rs
   (namespace_bootstrap_code, release_unspawned_generation). Die Freigabe der Ordnerkette ist
   unverändert; neu sind die Ursache STANDALONE_DATA_ROOT_BUSY, ein Warten von höchstens rund zwei
   Sekunden vor dem Anlegen und dass ein solcher Versuch nicht gegen die 16 Startversuche zählt.
   Zu prüfen: ob ein Rückgeben der Generation an anderer Stelle der Wiederanlauf-Logik stört, und
   der Mac-Build (der Code ist cfg(windows), übersetzt wurde nur Windows).
20. R-029 und R-030, Commits dbf98cbf, b11a6131, 0b99529c: Die Startprobe verglich den WebView2-
   Profilordner ohne den Unterordner EBWebView; ihr Abbau hat deshalb nie auf WebView2 gewartet und
   tut es jetzt. Im Release-Workflow und in scripts/run-pkg-04.ps1 läuft das zum ersten Mal wirklich.
   Der UDP-Endpunkt, an dem die alte Probe scheiterte, gehört zum Verkehr aus Punkt 21.
21. R-031, Commits 1c3f36af und 56d7c744: Bis 0b99529c (also auch in RC178) fragte die WebView2-
   Komponente beim Start config.edge.skype.com ab und meldete sich danach alle 20 bis 40 Sekunden bei
   edge.microsoft.com/componentupdater, dazu eine Proxy-Suche (wpad). Jetzt starten beide Fenster
   WebView2 mit --disable-background-networking --disable-component-update --no-proxy-server
   --disable-quic und einer --host-resolver-rules-Regel (tauri.conf.json und WEBVIEW2_BROWSER_ARGS in
   main.rs, gleichlautend). Die Startprobe prüft mit -AssertNoOutbound; der Release-Workflow ruft sie
   seit 0f35696e so auf, ist aber nicht ausgeführt worden. Zu prüfen: der Mac-Build (der Wert steht in
   der gemeinsamen Konfiguration), ein Lauf des Windows-Jobs von release-evidence.yml, derselbe
   Schalter in scripts/run-pkg-04.ps1 (seit cebc39a0 eingetragen, nicht ausgeführt) und ob das Produkt
   WEBVIEW2_ADDITIONAL_BROWSER_ARGUMENTS aus seiner Umgebung entfernen soll. Die Kontrolle des
   Beobachters läuft seit 1db8c744 und 98b426dd auch über seinen Hintergrundthread; der Zweig für
   Hosts ohne IPv6 ist nicht ausgeführt.
22. R-032, Commits 5f670a20 und 2ce74b9f, auf Entscheidung des Anwenders (DECISIONS.md, Präzisierung
   DS-110 vom 25.11.2026): Schließen des Hauptfensters fragt bei arbeitendem Lauf und pausiert über
   das vorhandene pause_batch. Hülle: close_prompt.rs, main.rs (request_native_close,
   acknowledge_close_request, decline_close_request, confirm_close), ipc_transport.rs (ExitGate::begun),
   Frist zwei Sekunden. Oberfläche: workspace.js (closeQuestion, presentClose, receiveCloseRequest,
   settleClose, workStarting). Der gemeinsame Core und der losgelöste Start der Arbeitsprozesse sind
   unverändert; kein Prozess wird abgebrochen. Zu prüfen: Mac-Build und Bedienung unter macOS (das
   App-Menü Beenden geht über ExitRequested an der Rückfrage vorbei), die Frist bei einer stummen
   Oberfläche, eine große Datei mit langer Pausenwartezeit, Schließen während einer geführten Prüfung
   mit ungespeicherten Eingaben (unverändert sofort), und ob workStarting jeden Befehl erfasst, der
   Arbeit anstößt. 2ce74b9f ist inzwischen gegengeprüft: zwei Fehler, behoben in d41a042b und 34de4509
   (workBegins/workReturns statt markWorkStarting; Klick auf "Pausieren und schließen" nach
   Verbindungsverlust). Die Rückfrage "Aufbewahrung 0 Tage" ist im Paket nicht erreichbar, weil
   configure_core_environment EU_PRIVACY_RETENTION_DAYS nicht weiterreicht.
23. R-025, Commits 907efc14, 8c452ac4, 1126dc36 und e66bab8f: nur Texte der Oberfläche. 8c452ac4 hatte
   eine Verbform verdorben und rund fünfzehn Texte übersehen (zweite Gegenprüfung), danach fehlten
   noch zwei (dritte Gegenprüfung).
   Zu prüfen: ob weitere Zähltexte fehlen (der Wächter in tests/test-standalone-workspace.js kennt
   nur eine Wortliste und drei Satzformen), die Einzahlsätze in workspace.js und document-review.js auf
   Lesbarkeit;
   app.js (alte Oberfläche) ist seit 1d908311 entfernt.
Weitere Commits der Runde vom 25.11. nachmittags: 49add216 und b755e208 (Diagnosepaket listet bis 2 048 Einträge),
52dee47c (Cargo.lock: url 2.5.9, cookie 0.18.3 nach cargo audit; nur für Windows übersetzt), fc10973e und
927fb3bd (audit:standalone prüft die Rust-Crates), 405eb370 (Seitenzoom unter Windows über WebView2,
ohne neue Berechtigung), 39f2b3aa mit 22c34dcb (Formular-Kontrollkästchen ausgegeben und wieder
zurückgenommen, weil das Zeichen die Erkennung eines Namens dahinter verhinderte).
Offen oder blockiert: macOS arm64/x64 und iOS-Simulator (keine Geräte); R-006 (Listen als Tabellen),
R-015, R-022; R-032 beim Beenden durch das Betriebssystem und bei Absturz; R-028 bei langer Belegung; R-031 hängt an nicht zugesicherten WebView2-Schaltern; Grenzen von R-027 (mehrwortige Geheimnisse, Labels in
Überschriften, Tabellen und Links); vier Commit-Nachrichten mit falschem Backlogposten (siehe Bericht);
Rest von R-003 (Kontrollkästchen) und von R-033 (siehe Punkte 13 und 14); Entscheidungen zu Protokollaufbewahrung, den vier nativen Befehlen ohne Aufrufer
(remove_admitted_source, open_review_window, open_local_ledger, shutdown) und Seitenzoom unter macOS/Linux;
die Erkennung eines Netzlaufwerks nur am UNC-Pfad (nach Entscheidung des Anwenders vorerst belassen);
29 Verhalten der geladenen Oberfläche mit nur teilweisem Test; keine Rückmeldung nach erfolgreichem Öffnen
(Entscheidung); Vergabe der 500 weiteren Stellen eines Namens in Reihenfolge der Namen (Punkt 10); R-043 (aufgeklappte Laufdetails eines laufenden großen Laufs, Punkt 1); Rest von R-039 (Stapelsperre gleicher Bauart unverändert; "Bitte warten" beim Öffnen während eines anderen Laufs; Punkt 7); R-038 (Standalone unter Windows nimmt weiter keinen
Ergebnisordner im Netzwerk an; jetzt erklärt, echte Unterstützung ist eine Entscheidung); rund 57 % der Einheiten im Register offen.
```
