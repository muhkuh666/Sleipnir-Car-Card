# Changelog

## v1.5.0
- **Eingebautes Auto:** Ist kein Bild eingetragen oder lässt sich das Bild nicht laden (falscher Pfad, nach HACS-Update gelöscht), zeigt die Karte automatisch ein eingebautes, selbst gezeichnetes Kombi-Modell – im Foto- und im 3D-Modus. Abschaltbar mit `default_car: false`.
- Hinweis in der Browser-Konsole, welcher Bildpfad nicht gefunden wurde.
- Der Außentemperatur-Chip wird ausgeblendet, wenn der Sensor keinen Wert liefert.

## v1.4.0
- **Ersatz-Sensoren (Fallback):** Liefert ein Sensor gerade keinen Wert (nicht verfügbar / unbekannt), nimmt die Karte automatisch den passenden Sensor eines anderen ausgewählten Geräts – z. B. VW-Integration ausgefallen → Werte aus audiconnect. Sobald der eigentliche Sensor wieder Werte liefert, wird zurückgeschaltet.
- Gilt auch für fest eingetragene Entitäten unter `entities:` – sie haben Vorrang, solange sie verfügbar sind.
- Neue Option `fallback` (Standard: an), im Editor unter *Darstellung*.

## v1.3.0
- Farbschemata der Kartenfamilie

## v1.2.0
- Farbschema-Option (auto / dunkel / hell)

## v1.1.3
- Neuveröffentlichung

## v1.1.2
- CARTO-API-Key und Kartenstil im Editor, Hinweis wenn der Key fehlt

## v1.1.1
- Standort-Karte nutzt CARTO-Kacheln (OSM blockiert Dashboards), echte Dark-Map

## v1.1.0
- 3D: drehende Felgen, aufschwingende Türen, Licht; Tag/Nacht-Kulisse
- Verbrauch & Kosten, Tankstopps, km-pro-Tag-Diagramm, Standort-Karte
- Warnungen: Frost, Regen bei offenem Fenster, nachts entriegelt, Batterie-Trend; Blueprint

## v1.0.0
- Erste Version
