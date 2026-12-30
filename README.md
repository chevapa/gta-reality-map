# GTA Reality Map

Интерактивная карта: районы и места GTA 6 (Вайс-Сити, Леонида) на реальной карте Майами и Флориды, с прототипом для каждой точки.

Сайт: https://chevapa.github.io/gta-reality-map/

## Как устроено

Настоящая карта OpenStreetMap и спутник Esri на Leaflet, с кластерами. Подход и стиль взяты из [travel-around](https://github.com/chevapa/travel-around).

- `places.js`: список мест, сюда добавляются новые
- `districts.js`: контуры районов
- `app.js`, `styles.css`, `index.html`: карта и оформление

Сборка не нужна.

## Источники

У каждого места в `places.js` обязательны поля `source` (ссылка на источник прототипа) и `sourceName`:

```json
{"group": "Вайс-Сити: места", "name": "Sahara Arena", "real": "Kaseya Center", "q": "", "lat": 25.7814, "lng": -80.187, "sure": 1, "note": "", "source": "https://map.gtadb.org/#VI,-304.000,457.000,1.000,L187", "sourceName": "gtadb, L187"}
```

`sure`: 1, если источник называет прототип, 2, если это собирательный образ.

Источники фанатские, Rockstar прототипы официально не подтверждала.

## Данные

- Здания, прототипы и координаты: участники [gtadb.org](https://gtadb.org), CC BY 4.0
- Районы и города: [GTA Wiki](https://gta.wiki)
- Отдельные места: thegta6map, photoscout, vice6map
- Карта: © [OpenStreetMap](https://www.openstreetmap.org/copyright) (ODbL), спутник: Esri
- Контуры островов: GSHHG
- Районы Майами: [click_that_hood](https://github.com/codeforgermany/click_that_hood)

Фанатский проект, не связан с Rockstar Games и Take-Two.
