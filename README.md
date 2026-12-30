# GTA Reality Map

Интерактивная карта: районы и места GTA 6 (Вайс-Сити, Леонида) на реальной карте Майами и Флориды, с прототипом для каждой точки.

Сайт: https://chevapa.github.io/gta-reality-map/

## Как устроено

Настоящая карта OpenStreetMap и спутник Esri на Leaflet, с кластерами. Подход и стиль взяты из [travel-around](https://github.com/chevapa/travel-around).

- `places.js`: список мест, сюда добавляются новые
- `districts.js`: контуры районов
- `app.js`, `styles.css`, `index.html`: карта и оформление

Сборка не нужна.

## Точность

Прототипы собраны по фанатским источникам, Rockstar их официально не подтверждала. Координаты зданий сверены с OpenStreetMap, где они нашлись; остальные точки приблизительные.

## Данные

- Совпадения мест: участники [gtadb.org](https://gtadb.org) (CC BY 4.0) и гиды, указанные на странице
- Карта и координаты: © [OpenStreetMap](https://www.openstreetmap.org/copyright) (ODbL), спутник: Esri
- Контуры островов: GSHHG
- Районы Майами: [click_that_hood](https://github.com/codeforgermany/click_that_hood)

Фанатский проект, не связан с Rockstar Games и Take-Two.
