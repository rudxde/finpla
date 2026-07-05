# Projektidee: Finanzplattform für Freikirchen, Ortsgemeinden und Vereinigungen

## Ziel

Entwicklung einer multi-mandantenfähigen Finanzplattform für Freikirchen.

Die Plattform soll Ortsgemeinden und eine übergeordnete Vereinigung dabei unterstützen, Finanzen operativ zu verwalten:

- Ausgaben erfassen
- Belege GoBD-nah sichern
- Budgets und Zweckbindungen verwalten
- Ausgaben regelbasiert freigeben
- SEPA-XML und CSV exportieren
- Bankkonten synchronisieren und Umsätze anzeigen
- Spenden erfassen, zuordnen und quittieren
- Bargeld und Barspenden verwalten
- Sachspenden erfassen
- getrennte Sichten für Gemeinde und Vereinigung ermöglichen

Die Plattform ist in Version 1 keine vollständige Buchhaltungssoftware, sondern ein vorgelagertes operatives Finanzsystem mit Export in Buchhaltungssysteme oder für Steuerberater.

---

## Organisationsmodell

### Rechtliche Struktur

- Die Vereinigung ist der juristische Rechtsträger.
- Ortsgemeinden sind operative Untereinheiten.
- Bankkonten laufen rechtlich auf die Vereinigung.
- Bankkonten sind operativ einzelnen Ortsgemeinden zugeordnet.
- Jede Ortsgemeinde hat eigene Rollen, Budgets, Zwecke, Kassen, Konten und Sichten.
- Die Daten der Ortsgemeinden sind grundsätzlich getrennt.

### Sichtbarkeit der Vereinigung

Die Vereinigung sieht standardmäßig nur aggregierte Daten.

Sie sieht zum Beispiel:

- Kontostände pro Gemeinde
- Spendensummen pro Gemeinde
- Budgetstatus
- offene Nachweise
- Regelverstöße
- offene Klärfälle
- Status von Monatsabschlüssen
- Vorgänge mit Vereinigungsgeld
- Vorgänge mit gemeinsamen Budgets

Detailzugriff ist nur mit Anlass erlaubt, zum Beispiel:

- Prüfung
- Eskalation
- Jahresabschluss
- Monatsabschluss
- Vereinigungstopf
- gemeinsames Budget
- Regelverstoß

Jeder Detailzugriff wird protokolliert.

---

## Kernentscheidung Version 1

Version 1 ist nicht die führende Buchhaltung.

Version 1 macht:

- Belege
- Ausgaben
- Freigaben
- Budgets
- Zwecke
- Spenden
- Bank-Sync
- Bargeld
- Kassenbuch
- SEPA-XML
- CSV-Export
- Reports
- Audit-Log

Version 1 macht nicht:

- vollständige doppelte Buchhaltung
- Jahresabschluss
- direkte Bankzahlungsauslösung
- automatischen Versand von Zahlungsaufträgen an Banken

---

## Kontenmodell

Eine Gemeinde oder die Vereinigung kann beliebig viele Konten haben.

Beispiele:

- Spendeneingangskonto
- Gemeindekonto
- Projektkonto
- Baukonto
- Jugendkonto
- Vereinigungskonto
- Rücklagenkonto

Eine Gemeinde kann auch nur ein einziges Konto haben.

Konten werden nicht hart verdrahtet, sondern konfiguriert.

### Kontofähigkeiten

Ein Konto kann mehrere Fähigkeiten haben:

- Spenden empfangen
- Ausgaben zahlen
- Rücklagen halten
- Bargeldeinzahlungen empfangen
- Erstattungen auszahlen
- Projektgelder halten
- interne Umbuchungen empfangen oder senden

### Bank-Sync

Bank-Sync ist in Version 1 lesend.

Die Plattform soll:

- Bankumsätze anzeigen
- Eingänge und Ausgänge getrennt behandeln
- Umsätze automatisch klassifizieren
- Umsätze Spenden, Ausgaben, Erstattungen oder Umbuchungen zuordnen
- unklare Umsätze in Klärlisten stellen
- SEPA-XML für Auszahlungen erzeugen
- CSV-Exporte bereitstellen

Die Plattform soll keine Zahlungsaufträge direkt an Banken senden.

---

## Rollenmodell

### Mitglied

Kann:

- Ausgaben einreichen
- Belege hochladen
- Erstattungsstatus sehen
- eigene Vorgänge sehen

### Budgetverantwortlicher

Kann:

- Ausgaben für zugewiesene Budgets prüfen
- Ausgaben freigeben oder ablehnen
- Zweckzuordnung nach Regeln prüfen oder ändern
- Budgetstatus sehen

### Kassenwart

Kann:

- Auszahlungen vorbereiten
- SEPA-XML erzeugen
- Bankumsätze bearbeiten
- Ausgaben mit Bankumsätzen abgleichen
- Kassenbuch verwalten
- Exporte erstellen
- Zweckzuordnungen korrigieren

### Spendenverantwortlicher

Kann:

- einzelne Spenden sehen
- Spenderdaten sehen
- Überweisungen und PayPal-Spenden prüfen
- Barspenden prüfen
- Sachspenden prüfen
- Zwecke zuordnen
- Spendenquittungen erstellen
- Klärfälle bearbeiten

Nur Spendenverantwortliche dürfen einzelne Spenderdaten sehen.

### Gemeindeleitung

Sieht:

- aggregierte Spendendaten
- Budgetübersichten
- offene Freigaben
- offene Ausgaben
- aggregierte Reports
- keine einzelnen Spenderdaten

### Vereinigung

Sieht standardmäßig:

- aggregierte Daten über Gemeinden
- offene Risiken
- Status der Nachweise
- Status der Monatsabschlüsse
- Daten zu Vereinigungstöpfen
- Daten zu gemeinsamen Budgets

Detailzugriff nur bei Anlass und Protokollierung.

### Prüfer

Kann lesend auf freigegebene Prüfbereiche zugreifen.

### Admin

Verwaltet:

- Organisationen
- Rollen
- Rechte
- Konten
- Templates
- Systemeinstellungen

---

## Datenschutz und Sichtbarkeit bei Spenden

Spenden sind ein besonders geschützter Bereich.

Grundregel:

- Einzelspenden und Spenderdaten sieht nur der Spendenverantwortliche.
- Gemeindeleitung sieht nur aggregierte Spenden.
- Budgetverantwortliche sehen keine Spenderdaten.
- Die Vereinigung sieht standardmäßig nur aggregierte Spendendaten.
- Detailzugriff auf Spenden ist nur bei berechtigtem Anlass möglich.
- Bankumsätze mit Spenderdaten dürfen nicht unkontrolliert für alle sichtbar sein.

Aggregierte Daten für Gemeinde:

- Summe der Spenden pro Zeitraum
- Summe der Spenden pro Zweck
- Summe der Spenden pro Budgetbezug
- Anteil, der an die Vereinigung weitergeleitet wird

---

## Zweckmodell

### Zweck

Ein Zweck beschreibt die Herkunft und Zweckbindung von Geld.

Der Zweck beantwortet:

> Warum ist Geld eingegangen und wofür ist es gebunden?

Beispiele:

- Gemeindehaushalt
- Zehnten
- Allgemeine Spende
- Jugendspende
- Bauprojekt
- Mission
- Sondersammlung
- Vereinigung
- Kollekte Gottesdienst
- Barspende
- Sachspende

Ein Zweck hat den echten Mittelbestand.

Ein Zweck kann haben:

- Name
- Beschreibung
- Synonyme
- Sichtbarkeit auf Landing Page
- Quittungsfähigkeit
- Zweckbindung
- zuständige Spendenverantwortliche
- Matching-Regeln
- Gültigkeitszeitraum
- Version

---

## Budgetmodell

### Budget

Ein Budget ist keine Geldquelle, sondern eine Ausgabenerlaubnis.

Das Budget beantwortet:

> Wofür darf Geld ausgegeben werden, wer muss freigeben und aus welchen Zwecken darf Geld gezogen werden?

Ein Budget hat:

- Name
- Eigentümer, Gemeinde oder Vereinigung
- Zuständige
- Freigaberegel
- Ausgabelimit
- Zeitraum
- erlaubte Zwecke
- bevorzugte Zwecke
- Prioritätslogik für Zweckverbrauch
- optionale Unterbudgets
- Status
- Version

Beispiele:

- Jugend
- Technik
- Miete
- Gemeindebetrieb
- Bau
- Mission
- Veranstaltung
- Verwaltung

### Verhältnis Zweck zu Budget

- Zwecke halten Mittelbestände.
- Budgets ziehen Geld aus erlaubten Zwecken.
- Ein Budget kann mehrere Zwecke verwenden.
- Ein Budget kann bevorzugte Zwecke definieren.
- Das System entscheidet automatisch, welcher Zweck verwendet wird.
- Kassenwart und Budgetverantwortlicher können die Zweckzuordnung nachträglich ändern.
- Änderungen nach Export oder Abschluss erfolgen nur als Korrekturbewegung.

Beispiel:

Budget `Jugend` darf Geld ziehen aus:

1. Jugendspende
2. Allgemeine Spende
3. Gemeindehaushalt

Wenn eine Ausgabe über 300 Euro für Jugendmaterial kommt, prüft das System automatisch, aus welchem Zweck bezahlt werden soll.

---

## Zweckzuordnung bei Ausgaben

Das System entscheidet automatisch anhand der Budgetregeln.

Ein Budget kann bevorzugte Zwecke definieren.

Beispiel:

Budget `Jugend`:

1. Jugendspende
2. Allgemeine Spende
3. Gemeindehaushalt

Wenn Zweck `Jugendspende` nicht ausreicht, kann das System splitten.

Beispiel:

- Ausgabe: 300 Euro
- Jugendspende verfügbar: 120 Euro
- Allgemeine Spende verfügbar: 500 Euro

System verwendet:

- 120 Euro aus Jugendspende
- 180 Euro aus Allgemeine Spende

### Nachträgliche Änderung

Kassenwart und Budgetverantwortlicher dürfen den verwendeten Zweck ändern.

Wichtig:

- Es wird nichts still überschrieben.
- Jede Änderung erzeugt eine Korrekturbewegung.
- Alte Zuordnung bleibt nachvollziehbar.
- Neue Zuordnung wird mit Nutzer, Datum und Begründung gespeichert.

Nach Buchhaltungsexport, Monatsabschluss, Jahresabschluss oder Spendenquittung sind keine stillen Änderungen mehr erlaubt.

Dann sind nur noch Korrekturen oder Umbuchungen möglich.

---

## Freigabe-Engine

Die Freigabe-Engine ist regelbasiert.

Regeln können abhängig sein von:

- Gemeinde
- Vereinigung
- Budget
- Zweck
- Betrag
- Zahlungsart
- Konto
- Bargeld
- Sachspende
- Ausgabeart
- Antragsteller
- gemeinsamer Finanzierung
- Vereinigungsgeld
- Härtefallgrenzen

### Regelarten

#### Gemeinderegeln

- Standardfall
- gelten für gemeindeeigene Budgets und Konten
- werden von der Gemeinde gepflegt

#### Vereinigungsregeln

- gelten für Budgets der Vereinigung
- gelten für gemeinsame Budgets
- gelten wenn Vereinigungsgeld betroffen ist

#### Härtefallregeln

Können zentral definiert werden.

Beispiel:

- Vier-Augen-Prinzip ab 1.000 Euro
- zusätzliche Freigabe bei sehr hohen Beträgen
- zusätzliche Prüfung bei Sachspenden
- zusätzliche Prüfung bei Barentnahmen

### Templates

Die Vereinigung kann Regel-Templates bereitstellen.

Gemeinden können:

- das Template verwenden
- oder einen eigenen Override nutzen

Template und Override müssen versioniert sein.

---

## Ausgabenworkflow

1. Mitglied kauft etwas.
2. Mitglied reicht Ausgabe ein.
3. Mitglied lädt Beleg hoch.
4. OCR erkennt Betrag, Datum, Händler und weitere Daten.
5. Mitglied wählt Budget.
6. System prüft Budgetregeln.
7. System bestimmt automatisch den zu verwendenden Zweck.
8. Freigaberegel wird angewendet.
9. Budgetverantwortliche geben frei.
10. Kassenwart prüft optional.
11. Plattform erzeugt Zahlungsvorschlag.
12. Plattform erzeugt SEPA-XML oder CSV.
13. Kassenwart führt Zahlung im Banking aus.
14. Bank-Sync erkennt Zahlungsausgang.
15. Ausgabe wird als bezahlt markiert.
16. Vorgang wird exportierbar.

---

## Belege und GoBD-nahe Archivierung

Jede Ausgabe braucht nachvollziehbare Dokumentation.

Anforderungen:

- Originaldatei speichern
- Hash der Datei speichern
- Upload-Zeitpunkt speichern
- Uploader speichern
- Änderungsprotokoll
- Versionierung
- keine stille Löschung
- Korrekturen statt Überschreiben
- Exportfähigkeit
- Audit-Log
- Verfahrensdokumentation vorbereiten

Belege können über:

- Web
- mobile App
- E-Mail
- Upload
- Scan

erfasst werden.

---

## Spendenworkflow über Landing Page

Die Landing Page erzeugt zuerst eine Spendenabsicht.

### Ablauf

1. Spender öffnet Landing Page.
2. Spender wählt Zweck.
3. Spender gibt Betrag ein.
4. Spender gibt optional Daten für Spendenquittung ein.
5. System erzeugt eindeutige Spendenreferenz.
6. Spender erhält:
   - Überweisungsdaten
   - oder PayPal-Weiterleitung
7. Bank-Sync oder PayPal meldet Zahlung.
8. System matched Zahlung gegen Spendenabsicht.
9. Bei eindeutigem Match wird automatisch eine bestätigte Spende erzeugt.
10. Bei Abweichung entsteht ein Klärfall.

### Spendenabsicht

Status:

- wartet auf Zahlung
- bezahlt
- abgelaufen
- abweichender Betrag
- unklar
- storniert

Eine echte Spende entsteht erst bei bestätigtem Zahlungseingang.

---

## Spenden ohne Formular

Zahlungen ohne Landing Page werden trotzdem verarbeitet.

Das System versucht den Zweck zu erkennen anhand von:

- Verwendungszweck
- Konto
- Betrag
- Absender
- historischer Spendenmuster
- Synonymen
- Kampagnenreferenzen
- Zweckkatalog
- Zahlungsrhythmus
- bekannten Daueraufträgen

### Confidence-Modell

#### Eindeutig

Beispiele:

- exakte Kampagnenreferenz
- exakter Zweckname
- Konto ist eindeutig einem Zweck zugeordnet
- bekannter Dauerauftrag mit identischem Muster

Aktion:

- automatische Zuordnung erlaubt

#### Wahrscheinlich

Beispiele:

- Zwecktext ist ähnlich
- Synonym passt
- Spender hat historisches Muster
- mehrere Zwecke möglich, aber einer ist wahrscheinlich

Aktion:

- Vorschlag an Spendenverantwortlichen

#### Unklar

Beispiele:

- leerer Verwendungszweck
- nur "Spende"
- widersprüchliche Angaben
- mehrere mögliche Zwecke
- Betrag passt nicht zur Spendenabsicht

Aktion:

- Klärliste

---

## Zweckkatalog und Templates

Jede Gemeinde pflegt ihren eigenen Zweckkatalog.

Die Vereinigung stellt Templates bereit.

Eine Gemeinde kann:

- Template der Vereinigung verwenden
- oder eigenen Override nutzen

Templates können enthalten:

- Standardzwecke
- Synonyme
- Quittungsregeln
- Matching-Regeln
- Vorschläge für Budgets
- Standard-Freigaberegeln

Wichtig:

- lokale Overrides überschreiben nicht rückwirkend alte Vorgänge
- Regeln sind versioniert
- alte Spenden behalten die damalige Zweckversion
- Konflikte zwischen lokalem und zentralem Zweck erzeugen Klärfälle

---

## Spendenquittungen

Spendenquittungen können durch berechtigte Spendenverantwortliche erstellt werden.

Möglich auf:

- Gemeindeebene
- Vereinigungsebene

Die Plattform muss speichern:

- Spender
- Adresse
- Betrag
- Zahlungsdatum
- Zweck
- Quittungsstatus
- ausstellende Einheit
- rechtlicher Zuwendungsempfänger
- Belegnummer
- PDF
- Versandstatus
- Korrekturstatus

Quittungen dürfen nur für bestätigte Spenden erstellt werden.

Sachspenden brauchen eigene Prüfung.

---

## Bargeld und Kassenbuch

Bargeld ist in Version 1 ein vollwertiger Finanzbestand.

Jede Gemeinde kann eine oder mehrere Kassen haben.

Beispiele:

- Hauptkasse
- Jugendkasse
- Veranstaltungskasse
- Kollektenkasse

Die Plattform braucht:

- Kassenbuch
- Barspenden
- Barausgaben
- Barerstattungen
- Bareinlagen
- Barentnahmen
- Kassensturz
- Zählprotokolle
- Kassenverantwortliche
- Abgleich mit Bankeinzahlungen
- Audit-Log
- Export

Barspenden müssen einem Zweck zugeordnet werden.

---

## Sachspenden

Sachspenden sollen unterstützt werden.

Eine Sachspende braucht:

- Spenderdaten
- Beschreibung
- geschätzter Wert
- Bewertungsgrundlage
- Zweck
- Empfänger
- Prüfung durch Spendenverantwortlichen
- Quittungsfähigkeit
- Nachweise
- Status
- Audit-Log

Sachspenden sollten nicht automatisch quittiert werden.

---

## Exporte

Version 1 muss Exporte bereitstellen.

### Exportformate

- CSV
- SEPA-XML
- später optional DATEV-kompatibel

### Exportbereiche

- Ausgaben
- Belege
- Spenden
- Bankumsätze
- Kassenbuch
- Sachspenden
- Korrekturen
- Umbuchungen
- Freigaben
- Audit-Logs

Nach Export dürfen Daten nicht still verändert werden.

Änderungen nach Export erzeugen Korrekturbewegungen im nächsten Export.

---

## Monatsabschluss

Offene Entscheidung, aber empfohlen.

Jede Gemeinde sollte einen Monatsabschluss haben.

Der Monatsabschluss prüft:

- alle Bankumsätze klassifiziert
- alle Spenden geprüft oder bewusst offen markiert
- alle Barbewegungen erfasst
- Kassensturz vorhanden
- Belege vorhanden
- Ausgaben freigegeben
- SEPA-Zahlungen abgeglichen
- Exporte erstellt
- Klärfälle dokumentiert

Nach Monatsabschluss:

- keine stillen Änderungen mehr
- nur Korrekturen im nächsten offenen Zeitraum

Die Vereinigung sieht aggregiert, welche Gemeinden abgeschlossen haben und wo es offene Punkte gibt.

---

## Zentrale Datenobjekte

### OrganizationUnit

- id
- name
- type: association | local_church
- parent_id
- legal_entity_id
- visibility_policy
- settings

### BankAccount

- id
- legal_owner_id
- operated_by_unit_id
- iban
- name
- account_type
- capabilities
- sync_provider
- status

### CashRegister

- id
- organization_unit_id
- name
- responsible_user_ids
- status

### Purpose

- id
- organization_unit_id
- name
- description
- synonyms
- is_public
- is_donation_receipt_eligible
- balance
- valid_from
- valid_to
- version
- template_source_id
- override_mode

### Budget

- id
- organization_unit_id
- parent_budget_id
- name
- description
- limit_amount
- period_start
- period_end
- responsible_user_ids
- approval_rule_id
- allowed_purpose_ids
- preferred_purpose_order
- status
- version

### Expense

- id
- organization_unit_id
- submitted_by_user_id
- budget_id
- amount
- currency
- vendor
- expense_date
- description
- status
- receipt_ids
- approval_state
- payout_state
- export_state

### ExpensePurposeAllocation

- id
- expense_id
- purpose_id
- amount
- allocation_type: automatic | manual | correction
- created_by_user_id
- reason
- created_at

### DonationIntent

- id
- organization_unit_id
- purpose_id
- amount
- payment_method
- reference
- donor_data
- receipt_requested
- status
- expires_at

### Donation

- id
- organization_unit_id
- purpose_id
- amount
- payment_date
- payment_source
- donor_id
- receipt_status
- match_confidence
- source_transaction_id
- status

### BankTransaction

- id
- bank_account_id
- amount
- booking_date
- value_date
- counterparty_name
- counterparty_iban
- remittance_information
- direction: incoming | outgoing
- classification
- visibility_level
- matched_object_type
- matched_object_id
- status

### ApprovalRule

- id
- organization_unit_id
- template_id
- name
- rule_definition
- version
- active_from
- active_to
- mode: template | override

### Approval

- id
- object_type
- object_id
- approver_user_id
- decision
- comment
- decided_at

### Receipt

- id
- uploaded_by_user_id
- file_id
- hash
- original_filename
- mime_type
- uploaded_at
- extracted_data
- status

### AuditEvent

- id
- actor_user_id
- organization_unit_id
- object_type
- object_id
- action
- before
- after
- reason
- created_at

### ExportRun

- id
- organization_unit_id
- export_type
- period_start
- period_end
- format
- status
- created_by_user_id
- created_at
- file_id

### PeriodClose

- id
- organization_unit_id
- period_start
- period_end
- status
- checklist
- closed_by_user_id
- closed_at

---

## MVP 1 Umfang

MVP 1 sollte enthalten:

- Organisationsstruktur
- Gemeinden als getrennte Untermandanten
- Rollen und Rechte
- Kontenverwaltung
- lesender Bank-Sync
- Bankumsatzanzeige
- Klassifizierung von Eingängen und Ausgängen
- Belegupload
- OCR-Grundlage
- Ausgaben einreichen
- regelbasierte Freigaben
- Budgets
- Zwecke
- automatische Zweckzuordnung bei Ausgaben
- SEPA-XML Export
- CSV Export
- Kassenbuch
- Barspenden
- Kassensturz
- Spenden-Landing-Page
- Spendenabsichten
- PayPal-Weiterleitung
- Überweisungsreferenzen
- automatische Spendenzuordnung bei eindeutiger Referenz
- Klärliste
- Spendenquittung als vorbereiteter Prozess
- Audit-Log

---

## Spätere Erweiterungen

- direkte Bankzahlungsauslösung
- DATEV-Export
- vollständige Buchhaltung
- Jahresabschluss
- E-Rechnungsverarbeitung
- erweiterte KI-Erkennung für Belege
- mobile App
- wiederkehrende Spendenprofile
- automatisierte Spendenquittungen
- Prüferportal
- Verfahrensdokumentation Generator
- Fördermittelverwaltung
- Intercompany-Logik zwischen Gemeinde und Vereinigung
- komplexe Rücklagenverwaltung

---

## Wichtige technische Prinzipien

- Multi-Tenant Architektur
- strikte Datenisolation pro Gemeinde
- rollenbasierte und objektbasierte Berechtigungen
- keine stillen Überschreibungen
- append-only Audit-Log für kritische Vorgänge
- Versionierung von Regeln, Zwecken und Budgets
- Korrekturen statt Mutationen nach Export oder Abschluss
- Zwecksalden dürfen nicht unkontrolliert negativ werden
- Bankdaten und Spenderdaten getrennt absichern
- Detailzugriffe protokollieren
- Exporte reproduzierbar machen
- Regeln testbar machen
- Klärfälle explizit modellieren

---

## Offene Produktfragen

1. Soll der Monatsabschluss verpflichtend sein?
2. Welche Buchhaltungssoftware soll zuerst exportiert werden?
3. Welche Bank-Sync-Anbieter sollen unterstützt werden?
4. Wie genau soll PayPal integriert werden?
5. Wie werden Sachspenden bewertet und geprüft?
6. Welche Mindestregeln für Härtefälle darf die Vereinigung vorgeben?
7. Welche Daten darf ein Prüfer auf Gemeindeebene sehen?
8. Welche Daten darf ein Prüfer auf Vereinigungsebene sehen?
9. Welche Reports sind für Gemeindeleitung in MVP 1 zwingend?
10. Welche Reports sind für Vereinigung in MVP 1 zwingend?
11. Wie wird mit negativen Zwecksalden oder Vorfinanzierungen umgegangen?
12. Wie wird eine falsche Spendenquittung korrigiert?
13. Gibt es zentrale Umlagen von Gemeinde an Vereinigung?
14. Gibt es automatische Weiterleitung bestimmter Zwecke an die Vereinigung?
15. Soll es Daueraufträge und wiederkehrende Spendenprofile geben?