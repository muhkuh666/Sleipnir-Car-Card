# 🐎 Sleipnir Car Card

**Fahrzeugkarte für Home Assistant** – mit deinem eigenen Autofoto, echter **3D-Ansicht** (WebGL, drehbar), Türen/Fenster/Schlössern, Füllständen, Service-Intervallen, Fahrten und Aktionen (Lichthupe, Aktualisieren, Verriegeln).
Teil der Kartenfamilie [Helios Compass](https://github.com/muhkuh666) · Thor · Aura · Sol & Luna · Battery Day.

[![hacs_badge](https://img.shields.io/badge/HACS-Custom-41BDF5.svg)](https://hacs.xyz)
[![Buy Me a Coffee](https://img.shields.io/badge/Buy%20me%20a%20coffee-muhkuh666-FFDD00?logo=buymeacoffee&logoColor=black)](https://buymeacoffee.com/muhkuh666)

| Übersicht & Füllstände | Türen & Fenster |
|---|---|
| ![Füllstände](images/preview-levels.png) | ![Türen](images/preview-doors.png) |

## Funktionen

- **Foto-Bühne** mit Studiolicht, Spiegelung am Boden und 3D-Neigung beim Überfahren mit der Maus
- **3D-Modell aus deinem Foto**: Die Karte erzeugt aus der Silhouette deines Autobilds automatisch ein drehbares 3D-Modell (ziehen zum Drehen, dreht sich sonst von allein)
- Offene **Türen, Fenster, Motorhaube, Heckklappe** leuchten rot – im Foto/3D-Modell und in der Draufsicht (Türen klappen auf)
- **Lichthupe** lässt Scheinwerfer und Rücklichter im Bild blinken, Standlicht leuchtet dauerhaft
- **Fährt** → Fahrtwind-Animation
- **Füllstände**: Kraftstoff, AdBlue, Öl, 12-V-Batterie (% oder Volt), Kühlmittel, Wischwasser, Bremsflüssigkeit, Reifendruck
- **Service**: Inspektion & Ölwechsel mit Restkilometern/-tagen als Balken und Fälligkeitsdatum
- **Fahrten**: km heute / Monat / Jahr, Ø pro Tag
- **Warnungen** (blinkend): offen, entriegelt, Tank/AdBlue/Batterie niedrig, Service bald fällig
- **Alle Werte**: jede Entität deiner Fahrzeug-Geräte, ein Klick öffnet den HA-Dialog
- **Automatische Erkennung** der Sensoren (deutsch & englisch, z. B. audiconnect) – einfach Gerät(e) auswählen
- Alles im **grafischen Editor** einstellbar, inkl. Farben; Deutsch & Englisch

## Installation

**HACS** → ⋮ → *Benutzerdefinierte Repositories* → `https://github.com/muhkuh666/Sleipnir-Car-Card` (Typ *Dashboard*) → installieren.

**Manuell**: `dist/sleipnir-car-card.js` nach `/config/www/sleipnir-car-card.js` kopieren und als Ressource `/local/sleipnir-car-card.js` (JavaScript-Modul) hinzufügen.

## Autofoto

Lege ein **freigestelltes PNG (transparenter Hintergrund)** deines Autos in der **Seitenansicht, Front nach links** nach `/config/www/sleipnir/auto.png`.
Für die 3D-Ansicht wird genau dieses Bild verwendet. Die Position der Lichtpunkte (Scheinwerfer/Rücklicht) stellst du im Editor unter *Lichtpunkte im Bild* ein (in % von Breite/Höhe des Bildes).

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
tabs: [overview, doors, service, trips, details]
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
| `tabs` / `default_tab` | alle / `overview` | `overview`, `doors`, `service`, `trips`, `details` |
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
