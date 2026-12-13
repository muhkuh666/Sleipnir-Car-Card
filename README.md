# 🐎 Sleipnir Car Card

**Fahrzeugkarte für Home Assistant** – mit deinem eigenen Autofoto, echter **3D-Ansicht** (WebGL, drehbar), Türen/Fenster/Schlössern, Füllständen, Service-Intervallen, Fahrten und Aktionen (Lichthupe, Aktualisieren, Verriegeln).
Teil der Kartenfamilie [Helios Compass](https://github.com/muhkuh666) · Thor · Aura · Sol & Luna · Battery Day.

[![hacs_badge](https://img.shields.io/badge/HACS-Custom-41BDF5.svg)](https://hacs.xyz)
[![Buy Me a Coffee](https://img.shields.io/badge/Buy%20me%20a%20coffee-muhkuh666-FFDD00?logo=buymeacoffee&logoColor=black)](https://buymeacoffee.com/muhkuh666)

| Übersicht & Füllstände | Türen & Fenster |
|---|---|
| ![Füllstände](images/preview-levels.png) | ![Türen](images/preview-doors.png) |
| **Verbrauch & Tankstopps** | **Kilometer pro Tag** |
| ![Verbrauch](images/preview-consumption.png) | ![Fahrten](images/preview-trips.png) |

## Funktionen

- **Foto-Bühne** mit Studiolicht, Spiegelung am Boden und 3D-Neigung beim Überfahren mit der Maus
- **3D-Modell aus deinem Foto**: Die Karte erzeugt aus der Silhouette deines Autobilds automatisch ein drehbares 3D-Modell (ziehen zum Drehen, dreht sich sonst von allein)
- Offene **Türen, Fenster, Motorhaube, Heckklappe** leuchten rot – im Foto/3D-Modell und in der Draufsicht (Türen klappen auf)
- **Lichthupe** lässt Scheinwerfer und Rücklichter im Bild blinken, Standlicht leuchtet dauerhaft
- **Fährt** → Fahrtwind-Animation
- **Füllstände**: Kraftstoff, AdBlue, Öl, 12-V-Batterie (% oder Volt), Kühlmittel, Wischwasser, Bremsflüssigkeit, Reifendruck
- **3D-Details**: Räder mit echten Felgen aus deinem Foto drehen sich beim Fahren, offene Türen schwenken auf (Innenraum wird sichtbar), Scheinwerfer/Rücklichter leuchten bei Lichthupe, Standlicht und Nachtfahrt
- **Tag/Nacht-Kulisse** nach Sonnenstand (`sun.sun`): Himmel am Tag, Abendrot, Sternenhimmel nachts
- **Verbrauch & Kosten**: Ø l/100 km aus Tankfüllstand und Kilometerstand, Kosten der letzten 30 Tage und pro 100 km, **günstigste Tankstelle** über die Tankerkönig-Integration
- **Tankstopps** werden automatisch erkannt (Datum, km-Stand, ≈ Liter, ≈ Kosten)
- **Kilometer pro Tag** als Balkendiagramm mit Durchschnittslinie (aus dem HA-Verlauf)
- **Standort-Karte** (OpenStreetMap) mit Auto und Zuhause, Entfernung nach Hause, geparkt seit, Links zu OSM/Google Maps
- **Service**: Inspektion & Ölwechsel mit Restkilometern/-tagen als Balken und Fälligkeitsdatum, **12-V-Batterie-Trend** (Verlauf + Abbau pro Woche)
- **Fahrten**: km heute / Monat / Jahr, Ø pro Tag
- **Warnungen** (blinkend): offen, entriegelt (nachts mit Dauer), **Frost** (Außentemperatur oder Vorhersage), **Regen angesagt bei offenem Fenster**, Batterie baut ab, Tank/AdBlue/Batterie niedrig, Service bald fällig
- **Blueprint** für Push-Nachrichten aufs Handy (siehe unten)
- **Alle Werte**: jede Entität deiner Fahrzeug-Geräte, ein Klick öffnet den HA-Dialog
- **Ersatz-Sensoren**: Fällt eine Integration aus (z. B. VW), nimmt die Karte automatisch die passenden Werte eines anderen Geräts (z. B. audiconnect)
- **Automatische Erkennung** der Sensoren (deutsch & englisch, z. B. audiconnect) – einfach Gerät(e) auswählen
- Alles im **grafischen Editor** einstellbar, inkl. Farben; Deutsch & Englisch

## Installation

**HACS** → ⋮ → *Benutzerdefinierte Repositories* → `https://github.com/muhkuh666/Sleipnir-Car-Card` (Typ *Dashboard*) → installieren.

**Manuell**: `dist/sleipnir-car-card.js` nach `/config/www/sleipnir-car-card.js` kopieren und als Ressource `/local/sleipnir-car-card.js` (JavaScript-Modul) hinzufügen.

## Autofoto

Ohne eigenes Bild zeigt die Karte ein eingebautes Kombi-Modell. **Wichtig:** Eigene Bilder nicht in `/config/www/community/…` ablegen – diesen Ordner überschreibt HACS bei Updates.

Lege ein **freigestelltes PNG (transparenter Hintergrund)** deines Autos in der **Seitenansicht, Front nach links** nach `/config/www/sleipnir/auto.png`.
Für die 3D-Ansicht wird genau dieses Bild verwendet. Die Position der Lichtpunkte (Scheinwerfer/Rücklicht) stellst du im Editor unter *Lichtpunkte im Bild* ein (in % von Breite/Höhe des Bildes).

## Blueprint: Warnungen aufs Handy

[![Blueprint importieren](https://my.home-assistant.io/badges/blueprint_import.svg)](https://my.home-assistant.io/redirect/blueprint_import/?blueprint_url=https%3A%2F%2Fgithub.com%2Fmuhkuh666%2FSleipnir-Car-Card%2Fblob%2Fmain%2Fblueprints%2Fautomation%2Fsleipnir_car_alerts.yaml)

Push-Nachricht, wenn das Auto nachts länger entriegelt ist, wenn Regen angesagt ist und ein Fenster offen steht, und morgens bei Frost.

## Hinweise

- Verbrauch, Tankstopps, Diagramm und Batterietrend nutzen den **HA-Verlauf**. Standardmäßig hält der Recorder 10 Tage Rohdaten; für längere Zeiträume nutzt die Karte die Langzeitstatistik (Sensoren mit `state_class`).
- Die Liter sind **geschätzt** aus Tank-% × Tankinhalt.
- Die Standort-Karte nutzt CARTO-Kacheln (Kartendaten © OpenStreetMap). CARTO verlangt dafür einen **kostenlosen API-Key** ohne Konto: [carto.com/basemaps/apikey](https://carto.com/basemaps/apikey/) → im Editor unter *Standort-Karte* eintragen. Tipp: Den Key bei CARTO auf deine HA-Adresse beschränken. Die direkten OSM-Server blockieren Dashboards.

## Beispiel (YAML)

```yaml
type: custom:sleipnir-car-card
devices:
  - 1a2b3c...   # Gerät der Auto-Integration (z. B. audiconnect)
  - 4d5e6f...   # optional zweites Gerät (weitere Integration)
name: Audi A4 Avant
image: /local/sleipnir/auto.png
view: photo          # photo | 3d
stage_height: 230
tabs: [overview, doors, consumption, trips, location, service, details]
tank_capacity_l: 54
fuel_type: diesel        # Tankerkönig-Preise werden automatisch gefunden
weather_entity: weather.forecast_home
inspection_interval_km: 30000
inspection_interval_days: 730
oil_interval_km: 30000
oil_interval_days: 730
# Einzelne Entitäten nur bei Bedarf überschreiben:
entities:
  fuel: sensor.a4_tank_level
  battery: sensor.audi_batterie
```

### Optionen

| Option | Standard | Beschreibung |
|---|---|---|
| `devices` | – | Fahrzeug-Gerät(e), aus denen die Sensoren automatisch erkannt werden |
| `name` / `subtitle` | Gerätename / Kilometerstand | Titel im Bild |
| `image` | – | Autofoto (PNG, transparent, Front links) |
| `view` | `photo` | Startansicht `photo` oder `3d` |
| `show_view_toggle` | `true` | Umschalter Foto/3D |
| `auto_rotate` | `true` | 3D-Modell dreht sich von selbst |
| `show_tilt` | `true` | 3D-Neigung des Fotos mit der Maus |
| `stage_height` | `230` | Höhe der Bildbühne in px |
| `show_actions` / `show_alerts` | `true` | Aktionsknöpfe / Warnungen |
| `confirm_actions` | `true` | Lichthupe/Verriegeln vorher bestätigen |
| `default_car` | `true` | Eingebautes Auto zeigen, wenn kein Bild eingetragen ist oder es nicht lädt |
| `fallback` | `true` | Nicht verfügbare Sensoren automatisch durch passende Sensoren anderer Geräte ersetzen |
| `tabs` / `default_tab` | alle / `overview` | `overview`, `doors`, `consumption`, `trips`, `location`, `service`, `details` |
| `day_night` | `true` | Hintergrund nach Sonnenstand |
| `theme` | `auto` | Farbschema: `auto` (HA-Theme), `light` (hell), `dark` (dunkel), `gold`, `aurora` (Nordlicht), `ember` (Glut), `inferno`, `muspel` (Muspelheim), `frost` (hell), `glacier` (Frost blau), `midnight` – gilt nur für diese Karte |
| `tank_capacity_l` | `54` | Tankinhalt für die Liter-Berechnung |
| `fuel_type` | `diesel` | `diesel`, `e5`, `e10` – für die automatische Preissuche |
| `fuel_price_entities` | automatisch | Eigene Preissensoren (Liste) |
| `history_days` | `30` | Zeitraum für Verbrauch, Tankstopps, Diagramm, Batterietrend |
| `refuel_threshold` | `5` | Tankstopp ab Anstieg um x % |
| `weather_entity` | erste `weather.*` | Für Frost- und Regenwarnung |
| `frost_temp` / `rain_probability` | `3` / `50` | Warnschwellen |
| `night_unlocked_minutes` | `10` | Nachts entriegelt – Warnung nach x Minuten |
| `battery_trend_warn` | `2` | Batterie-Abbau-Warnung ab x % pro Woche (bei Volt: 0,05 V) |
| `map_api_key` | – | **Kostenloser CARTO-API-Key** – [hier anfordern](https://carto.com/basemaps/apikey/) |
| `map_style` | `dark` | `dark` (Dark Matter), `light` (Positron), `voyager` |
| `map_zoom`, `map_height`, `map_tiles` | 15 / 200 / – | Zoom, Höhe, eigene Kachel-URL (`{z}/{x}/{y}`, optional `{key}`) |
| `zoom_3d`, `rotate_speed` (°/s), `door_angle` (°) | 1 / 20 / 55 | 3D-Ansicht |
| `wheel_front_x`, `wheel_rear_x`, `wheel_y`, `wheel_radius` | 17.5 / 79.4 / 76.3 / 7 | Radpositionen im Foto (%) |
| `door_front_start`, `door_split`, `door_rear_end`, `door_top`, `door_bottom`, `belt_line` | 30 / 54.5 / 77.5 / 7 / 83 / 33 | Türbereiche im Foto (%) |
| `accent_color`, `warn_color`, `ok_color`, `body_color` | | Farben (`[r,g,b]` oder CSS-Farbe) |
| `inspection_interval_km/_days`, `oil_interval_km/_days` | 30000 / 730 | Intervalle für die Balken |
| `low_fuel` (%), `low_adblue_km`, `adblue_max_km`, `low_battery` (%) | 15 / 1500 / 15000 / 30 | Warnschwellen |
| `warn_service_km` / `warn_service_days` | 1500 / 30 | Ab wann Service-Warnung |
| `headlight_x/_y`, `taillight_x/_y` | 5/51.6, 95/40.7 | Lichtpunkte im Foto (%) |
| `entities` | – | Überschreibt die automatische Zuordnung (Schlüssel siehe Editor) |

**Entitätsschlüssel:** `fuel, range, range_primary, adblue, mileage, km_day, km_month, km_year, oil_level, oil_ok, battery, battery_v, coolant, washer, brake_fluid, tyres, insp_km, insp_days, insp_next, oil_km, oil_days, oil_next, outside_temp, parking_brake, moving, park_time, last_update, last_seen, service_state, position, lock_main, doors_all, windows_all, hood, hood_lock, trunk, trunk_lock, parking_lights, flash, refresh, door_fl/fr/rl/rr, window_fl/fr/rl/rr, winpos_fl/fr/rl/rr, lock_fl/fr/rl/rr`

---

## English

Vehicle card for Home Assistant with your own car photo, an auto-generated rotatable **3D model**, doors/windows/locks, fluid levels (fuel, AdBlue, oil, 12 V battery, coolant, washer), service intervals, trips and actions. Select your vehicle device(s) in the visual editor – sensors are detected automatically (German & English names). Use a transparent side-view PNG with the front facing left.

## Lizenz

MIT © muhkuh666 · ☕ [Buy Me a Coffee](https://buymeacoffee.com/muhkuh666)
