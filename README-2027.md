# Aktualisiert: Version 1.2

Die aktuelle Anleitung ist START-1.2.md. Die nachfolgenden historischen Angaben zur Vorschau gelten nur, soweit nicht durch diese Anleitung ersetzt.

# Freitagsliga 2027 – Website Vorschau

Basis: geliefertes React/Vite/Firebase-Projekt. Bestehende matchdays und events werden weiter gelesen. Neue Collections leagueMembers (Name) und leagueMatchdays (Datum, scores, participants, source) werden gelesen. Website liest neue Daten alle 30 Sekunden; Rangliste ist nach Kalenderjahr filterbar. Neue Mitglieder erscheinen mit null Punkten. App-Spieltag mit 0 Siegen zählt als Teilnahme. Bei gleichem Datum wird der App-Spieltag statt des alten manuellen Spieltags in der Rangliste berücksichtigt (kein Löschen). Mehrere App-Spieltage desselben Datums werden separat gezählt. Manuelle Nachbearbeitung von App-Spieltagen auf der Website wird blockiert.

## Einrichtung – nicht direkt produktiv veröffentlichen
- npm ci, npm run build; anschließend Vercel Preview, nicht sofort Production.
- Firebase Authentication E-Mail/Passwort aktivieren und Admin-Konto einrichten. Das alte feste Website-Passwort wurde entfernt. Admin-Anmeldung allein ersetzt keine Firestore-Zugriffsregeln.
- firestore.rules.example ist ein Teilbeispiel, KEIN vollständiger Regelsatz. UID ersetzen, bestehende Regeln für matchdays und events erhalten und prüfen, insbesondere breit gefasste Allow-Regeln entfernen; sonst könnten die neuen Bereiche trotz engerer Regel öffentlich beschreibbar sein. Zugriff für manuelle Spieltage auf autorisierte UID begrenzen. Mit Emulator bzw. Testprojekt prüfen.
- Mitgliedsnamen vor Import exakt abgleichen; Namensänderung und zentrales ID-Mapping noch nicht implementiert. Website liest vorhandene Initialliste plus neue Mitglieder; kein Löschen alter Daten. Nur ein Tablet synchronisiert.
- TypeScript-Syntaxtranspilierung war erfolgreich. Vollständiges npm ci/build nicht möglich, weil Abhängigkeiten hier nicht im Cache lagen; keine Firebase-Live-Abfrage oder Bereitstellung durchgeführt.
