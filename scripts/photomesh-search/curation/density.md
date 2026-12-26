<!-- density.md: written 2026-12-26 by work/round6/report.cjs from public layer, tileset and node-page reads; a report for the owner, nothing applied -->
# Density of the town-, city- and county-wide lidar in open and world (2026-12-26)

The 599 entries round 5 put back in `open` and `world` (round 4's regional flags it took off, less those dropped or moved since) and Houston's 8 `complete_WSL` layers; 589 measured, 10 not.

How each was measured:

- **I3S paths**: 8 walks from the root to a leaf through the node pages (each step picks a child in proportion to its points), summing along each walk every node's points over its box area (I3S 1.x layers: `pointCount`, pages named by their first node), since a point-cloud node holds points no other node holds: the density at the spot the walk ends on. The median of the 8. Web Mercator areas are corrected by cos²(latitude); one layer in US feet was converted.
- **3D Tiles paths**: the same walk through the tileset, the points read in each tile's header (`pnts` `POINTS_LENGTH`, or the glb's point count) over the area of its bounding volume; summed along the walk for `ADD`, the leaf alone for `REPLACE`. 6 walks, the median.
- **Potree, EPT, COPC**: the points the format states (cloud.js or metadata.json `points`, ept.json `points`, the COPC header) over the baked footprint. The footprint is a convex outline, larger than the covered area, so this is a lower bound.
- Point spacing is 1/√density. Year: the entry's date or the year in its name.
- Check of the I3S paths: on the 33 layers whose node pages could all be read (100 pages or fewer), the path median over the full count ÷ footprint has a median ratio of 1.15, half of them between 0.89 and 2.1, 19 of 33 within 0.67–1.5; the paths read higher where the points cover a small part of the footprint (Rīga's bridges, Hvaler's trees), where count ÷ footprint is far below the density at the points. Expect ±50 % on one layer: the band is reliable, the decimal is not.

Grenada (`Grenada_Lidar_Colorized`, `vendor-scans`, flagged regional: the national lidar), for comparison: at least 6.9 billion points (the first 16,000 node pages, 1.02 million nodes, not the end), so at least 6.0 points/m² over its 1,159 km² footprint, which is the convex outline of Grenada, Carriacou and the sea between them; over the islands' land (about 344 km²) at least 20 points/m², spacing 0.22 m or less. Its 40 paths give 4.8 (0.1 to 59): paths ending on the coast pull it down. RGB, intensity, classes and returns: airborne lidar, the year is not stated.

## Bands

| points/m² | spacing | entries | area (km²) | main ones |
|---|---|--:|--:|---|
| < 5 | 0.45–∞ m | 128 | 26,362 | ArcGIS for 3D Cities (3.1), ArcGIS Online account (4.6), Applications Prototype Lab (0.0), 埼玉県GIS（地理情報システム） (4.8), Esri Imagery Virtual Team (4.7), Esri Finland (1.0), Ordnance Survey (2.8), City of Fairfield, CA (1.1) |
| 5–10 | 0.32–0.45 m | 92 | 40,929 | NOAA Office for Coastal Management, Oregon Lidar Consortium (6.3), NOAA Office for Coastal Management (5.4), Canterbury Regional Council (9.8), SIG du Cotentin (5.9), St. Lucie GIS (5.3), ArcGIS Online account (9.5), Local Government (7.9), Aero Asahi (7.2) |
| 10–16 | 0.25–0.32 m | 63 | 14,120 | Prefeitura de São Paulo (13.3), ArcGIS Online account (11.6), Metropole Europeenne de Lille (15.1), Ishikawa Prefecture (12.8), Dinoco (11.7), Clemson University (13.3), Eagle Labs (13.1), Tallinn (13.2) |
| 16–20 | 0.22–0.25 m | 31 | 15,143 | Dinoco (16.6), Esri Australia (16.1), web search (19.3), Ishikawa Prefecture (19.3), Kangasala, Lempäälä, Sastamala ja Hämeenkyrö (18.2), Urząd Miasta Łodzi / MODGiK (19.2), Eagle Labs (17.7), Dąbrowa Górnicza (18.6) |
| 20–25 | 0.20–0.22 m | 37 | 8,173 | ArcGIS Online account (22.4), Auckland Council (20.7), Servicios Profesionales - Esri España (21.5), City of Salem, Oregon (21.3), Eagle Labs (20.3), Maa- ja Ruumiamet (23.6), Miasto Wrocław / Wrocławski SIP (22.2), Esri France (24.9) |
| 25 + | ≤ 0.20 m | 238 | 57,363 | ArcGIS Online | DAERA (123.3), Ishikawa Prefecture (44.0), ArcGIS Online account (144.9), Shizuoka Prefecture (49.6), Yamanashi Prefecture (37.9), Fairfax County GIS (36.0), web search (42.2), ArcGIS for 3D Cities (50.4) |
| not measured | | 10 | 7,336 | Tokyo Metropolitan Government, Shizuoka Prefecture, PODGiK Poznań / MESIP, produced by MGGP Aero, Merri-bek City Council, Sopot municipality |

## What a floor would take out of open and world

- **16 points/m² (0.25 m spacing)**: 283 leave (81,410 km²), 306 stay (of 589 measured). By publisher: ArcGIS Online account 104, ArcGIS Living Atlas Team 13, ArcGIS for 3D Cities 12, Chesapeake Geoplatform 9, Esri Imagery Virtual Team 6, City of Houston GIS 6, 埼玉県GIS（地理情報システム） 5, Esri UK 5, Xunta de Galicia 4, Maa- ja Ruumiamet 4, Digitaler Kartenschrank der Kreisverwaltung Steinfurt 4, ESRI 3 and 86 more. The largest: Portland, Oregon, lidar 2014 (6.3, 10,171 km²); Sonoma County 2013 lidar — NOAA Digital Coast co (7.8, 7,725 km²); Mill Valley — CA GoldenGate 2010 (2.1, 3,165 km²); Ashburton — Ashburton FPFA1204 (9.8, 3,101 km²); São Paulo, city lidar 2017 (13.3, 2,379 km²); Vancleave — Jackson County MS LiDAR (4.4, 2,128 km²); MNS_las_Ortho_2021_CAC (5.9, 1,962 km²); Fort Pierce — 2014 Colorized Lidar (5.3, 1,946 km²); Geyserville — SONOMA AREA4 LiDAR (14.4, 1,872 km²); Gulfport — HarrisonCnt colorLAS (5.4, 1,783 km²); Gulfport — Harrison County MS LiDAR (5.8, 1,774 km²); Alburnett — Colorized Lidar Linn County 2014 (2.4, 1,747 km²); MEL LiDAR SCoT 2018 colour point cloud (COPC, si (15.1, 1,500 km²); Seward — Nebraska LIDAR (0.0, 1,493 km²); Helena — Part 1 Zoning Audit - Lidar Point Cloud (7.9, 1,458 km²); 能登中部３次元点群データ（発災後、RGB） (12.8, 1,217 km²).
- **20 points/m² (0.22 m spacing)**: 314 leave (96,554 km²), 275 stay (of 589 measured). By publisher: ArcGIS Online account 109, ArcGIS Living Atlas Team 13, ArcGIS for 3D Cities 12, Chesapeake Geoplatform 9, Esri Imagery Virtual Team 7, City of Houston GIS 7, Xunta de Galicia 5, 埼玉県GIS（地理情報システム） 5, Esri UK 5, Maa- ja Ruumiamet 4, Digitaler Kartenschrank der Kreisverwaltung Steinfurt 4, ESRI 4 and 100 more. The largest: Portland, Oregon, lidar 2014 (6.3, 10,171 km²); Sonoma County 2013 lidar — NOAA Digital Coast co (7.8, 7,725 km²); Healdsburg — SONOMA AREA3 LiDAR 1116 (16.6, 5,015 km²); Mill Valley — CA GoldenGate 2010 (2.1, 3,165 km²); Ashburton — Ashburton FPFA1204 (9.8, 3,101 km²); Cabonne — Lidar Scene Full (16.1, 2,996 km²); São Paulo, city lidar 2017 (13.3, 2,379 km²); Vancleave — Jackson County MS LiDAR (4.4, 2,128 km²); MNS_las_Ortho_2021_CAC (5.9, 1,962 km²); Fort Pierce — 2014 Colorized Lidar (5.3, 1,946 km²); Geyserville — SONOMA AREA4 LiDAR (14.4, 1,872 km²); Gulfport — HarrisonCnt colorLAS (5.4, 1,783 km²); Gulfport — Harrison County MS LiDAR (5.8, 1,774 km²); Alburnett — Colorized Lidar Linn County 2014 (2.4, 1,747 km²); Strasbourg IGN LiDAR HD 2022 over Strasbourg, co (16.6, 1,699 km²); MEL LiDAR SCoT 2018 colour point cloud (COPC, si (15.1, 1,500 km²).
- **25 points/m² (0.20 m spacing)**: 351 leave (104,727 km²), 238 stay (of 589 measured). By publisher: ArcGIS Online account 114, ArcGIS Living Atlas Team 13, ArcGIS for 3D Cities 12, Chesapeake Geoplatform 11, Maa- ja Ruumiamet 8, City of Houston GIS 8, Esri Imagery Virtual Team 7, Xunta de Galicia 6, Esri France 5, Eagle Labs 5, 埼玉県GIS（地理情報システム） 5, Esri UK 5 and 112 more. The largest: Portland, Oregon, lidar 2014 (6.3, 10,171 km²); Sonoma County 2013 lidar — NOAA Digital Coast co (7.8, 7,725 km²); Healdsburg — SONOMA AREA3 LiDAR 1116 (16.6, 5,015 km²); Mill Valley — CA GoldenGate 2010 (2.1, 3,165 km²); Ashburton — Ashburton FPFA1204 (9.8, 3,101 km²); Cabonne — Lidar Scene Full (16.1, 2,996 km²); São Paulo, city lidar 2017 (13.3, 2,379 km²); Vancleave — Jackson County MS LiDAR (4.4, 2,128 km²); MNS_las_Ortho_2021_CAC (5.9, 1,962 km²); Fort Pierce — 2014 Colorized Lidar (5.3, 1,946 km²); Geyserville — SONOMA AREA4 LiDAR (14.4, 1,872 km²); Gulfport — HarrisonCnt colorLAS (5.4, 1,783 km²); Gulfport — Harrison County MS LiDAR (5.8, 1,774 km²); Alburnett — Colorized Lidar Linn County 2014 (2.4, 1,747 km²); Strasbourg IGN LiDAR HD 2022 over Strasbourg, co (16.6, 1,699 km²); MEL LiDAR SCoT 2018 colour point cloud (COPC, si (15.1, 1,500 km²).

## By publisher

| publisher | entries | median points/m² | range | area (km²) | years | how |
|---|--:|--:|---|--:|---|---|
| Auckland Council | 6 | 397.1 | 20.7–457.1 | 1,162 | 2023, 2024 | I3S paths |
| Riga City Council | 6 | 200.7 | 0.6–306.1 | 757 |  | I3S paths |
| NV5 Geospatial | 4 | 189.0 | 35.7–232.8 | 39 |  | I3S paths |
| Eurométropole de Strasbourg | 1 | 155.0 | 155.0–155.0 | 500 | 2025 | Potree 2 points / footprint |
| Kuldīgas novada pašvaldība | 2 | 97.2 | 8.6–97.2 | 25 |  | I3S paths |
| Gdynia municipality | 2 | 95.5 | 46.1–95.5 | 408 | 2020, 2024 | points of the 2026-12 crawl (the file is gone now) / footprint |
| Shizuoka Prefecture | 32 | 90.1 | 23.5–357.8 | 7,721 |  | 3D Tiles, 4 paths (ADD) |
| Šiaulių miesto savivaldybės administracija | 2 | 83.6 | 20.6–83.6 | 191 | 2017, 2021 | I3S paths |
| Amt fur Geoinformation Basel-Landschaft | 1 | 71.3 | 71.3–71.3 | 776 | 2024 | 3D Tiles, 4 paths (ADD) |
| Järvenpään kaupunki | 2 | 68.3 | 1.6–68.3 | 106 | 2019, 2024 | I3S paths |
| Stalowa Wola municipality | 1 | 68.1 | 68.1–68.1 | 27 | 2024 | Potree 1 cloud.js points / footprint |
| Système d'Information du Territoire à Genève | 1 | 65.7 | 65.7–65.7 | 422 | 2019 | I3S paths |
| ArcGIS Online | DAERA | 3 | 58.0 | 29.4–123.3 | 10,880 | 2021, 2022 | I3S paths |
| Esri JSAPI | 1 | 56.1 | 56.1–56.1 | 65 |  | I3S paths |
| Klaipėdos miesto savivaldybės administracija | 1 | 54.9 | 54.9–54.9 | 118 |  | I3S paths |
| Radom municipality | 1 | 52.4 | 52.4–52.4 | 166 | 2025 | Potree 1 cloud.js points / footprint |
| Gliwice municipality | 1 | 52.2 | 52.2–52.2 | 193 | 2025 | Potree 1 cloud.js points / footprint |
| Canterbury Regional Council | 2 | 51.4 | 9.8–51.4 | 3,684 | 2021 | I3S paths |
| Western Illinois University | 1 | 51.3 | 51.3–51.3 | 33 |  | I3S paths |
| Miasto Żory | 1 | 50.6 | 50.6–50.6 | 85 | 2025 | Potree 1 cloud.js points / footprint |
| Tokyo Metropolitan Government | 61 | 49.2 | 25.5–434.8 | 3,255 |  | 3D Tiles, 4 paths (ADD) |
| Leszno municipality | 1 | 48.4 | 48.4–48.4 | 62 | 2021 | Potree 1 cloud.js points / footprint |
| Kołobrzeg | 1 | 48.0 | 48.0–48.0 | 69 | 2021 | Potree 1 cloud.js points / footprint |
| Krosno municipality | 2 | 46.4 | 40.9–46.4 | 134 | 2022, 2026 | Potree 1 cloud.js points / footprint |
| Rybnik municipality | 1 | 42.6 | 42.6–42.6 | 212 | 2026 | Potree 1 cloud.js points / footprint |
| Ishikawa Prefecture | 5 | 40.1 | 12.8–44.0 | 8,131 |  | 3D Tiles, 4 paths (ADD) |
| Město Český Krumlov | 1 | 38.8 | 38.8–38.8 | 42 | 2022 | I3S paths |
| Esri Nederland | 1 | 38.3 | 38.3–38.3 | 3 |  | I3S paths |
| Yamanashi Prefecture | 6 | 37.0 | 29.7–38.7 | 6,156 |  | 3D Tiles, 4 paths (ADD) |
| Dijon métropole | 1 | 36.3 | 36.3–36.3 | 290 |  | I3S paths |
| Fairfax County GIS | 1 | 36.0 | 36.0–36.0 | 1,602 | 2022 | I3S paths |
| Esri Finland | 4 | 36.0 | 1.0–57.1 | 887 |  | I3S paths |
| Miasto Poznań / GEOPOZ | 1 | 35.8 | 35.8–35.8 | 350 | 2021 | 3D Tiles, 4 paths (ADD) |
| Złotów | 1 | 33.3 | 33.3–33.3 | 18 | 2022 | Potree 1 cloud.js points / footprint |
| Esri Schweiz | 2 | 33.1 | 21.9–33.1 | 59 | 2018 | I3S paths |
| Esri R&D Center Zurich | 1 | 33.0 | 33.0–33.0 | 20 |  | I3S paths |
| Maa- ja Ruumiamet | 38 | 32.8 | 5.0–71.6 | 2,542 | 2023, 2024 | I3S paths |
| Communauté d'Agglomération de Lens-Liévin | 1 | 30.2 | 30.2–30.2 | 160 |  | I3S paths |
| Zabrze municipality | 2 | 29.0 | 18.3–29.0 | 245 | 2022, 2024 | Potree 1 cloud.js points / footprint |
| Xunta de Galicia | 13 | 28.9 | 8.3–45.9 | 731 |  | I3S paths |
| QSpatial Live | 5 | 28.6 | 9.4–41.0 | 435 | 2019, 2022, 2023 | I3S paths |
| Urząd Miasta Łodzi / MODGiK | 3 | 28.5 | 19.2–49.9 | 1,478 | 2021, 2024, 2026 | points of the 2026-12 crawl (the file is gone now) / footprint |
| Kreis Lippe | 1 | 28.0 | 28.0–28.0 | 2 | 2022 | I3S paths |
| Alpha AI Technology Limited | 1 | 26.6 | 26.6–26.6 | 1 |  | I3S paths |
| web search | 5 | 26.6 | 16.6–67.9 | 4,809 | 2016–2022 | Potree 2 points / footprint |
| National Emergency Management Agency | 1 | 26.4 | 26.4–26.4 | 30 | 2024 | I3S paths |
| Esri Portugal | 2 | 25.9 | 16.3–25.9 | 33 |  | I3S paths |
| Miasto Wrocław / Wrocławski SIP | 2 | 25.4 | 22.2–25.4 | 829 | 2022, 2025 | Potree 1 cloud.js points / footprint |
| Esri France | 9 | 24.9 | 3.8–281.2 | 755 | 2015 | I3S paths |
| Tarnów municipality | 3 | 24.1 | 2.4–26.3 | 460 | 2021, 2023, 2025 | Potree 1 cloud.js points / footprint |
| Jaworzno | 2 | 23.8 | 19.4–23.8 | 423 | 2019, 2022 | Potree 1 cloud.js points / footprint |
| Arizona State University | 1 | 23.4 | 23.4–23.4 | 27 |  | I3S paths |
| SIG au collège dans l'Aisne | 2 | 21.8 | 18.0–21.8 | 21 | 2026 | I3S paths |
| Liechtensteinische Landesverwaltung, Amt fuer Tiefbau und Geoinformation | 1 | 21.6 | 21.6–21.6 | 277 | 2024 | Potree 2 points / footprint |
| City of Salem, Oregon | 1 | 21.3 | 21.3–21.3 | 580 | 2024 | I3S paths |
| Liechtensteinische Landesverwaltung | 1 | 20.9 | 20.9–20.9 | 275 | 2019 | Potree 2 points / footprint |
| Map GeoGeeks from Spain | 3 | 20.9 | 0.2–60.4 | 187 |  | I3S paths |
| ARCDATA PRAHA, s.r.o. | 1 | 20.8 | 20.8–20.8 | 4 |  | I3S paths |
| Starostwo Powiatowe w Bieruniu | 4 | 20.6 | 13.9–57.7 | 667 | 2019–2024 | Potree 1 cloud.js points / footprint |
| GDi Online Zagreb | 1 | 20.2 | 20.2–20.2 | 37 |  | I3S paths |
| Aeres Hogeschool | 1 | 20.2 | 20.2–20.2 | 188 |  | I3S paths |
| Gemeente Capelle aan den IJssel | 1 | 19.7 | 19.7–19.7 | 18 |  | I3S paths |
| Chrzanów municipality | 1 | 19.4 | 19.4–19.4 | 98 | 2022 | Potree 1 cloud.js points / footprint |
| Miasto Rzeszów | 1 | 19.1 | 19.1–19.1 | 165 | 2022 | Potree 1 cloud.js points / footprint |
| City of Aspen GIS AGOL | 1 | 18.6 | 18.6–18.6 | 31 |  | I3S paths |
| Dąbrowa Górnicza | 3 | 18.6 | 9.8–21.1 | 641 | 2019, 2022, 2024 | Potree 1 cloud.js points / footprint |
| Câmara Municipal de Valongo | 1 | 18.5 | 18.5–18.5 | 173 | 2025 | I3S paths |
| City of Akron GIS | 1 | 18.2 | 18.2–18.2 | 55 |  | I3S paths |
| Kangasala, Lempäälä, Sastamala ja Hämeenkyrö | 1 | 18.2 | 18.2–18.2 | 1,046 |  | I3S paths |
| Eagle Labs | 5 | 17.7 | 13.1–21.4 | 1,553 | 2018–2022 | I3S paths |
| Suomen ympäristökeskus | 2 | 17.4 | 3.8–17.4 | 11 | 2022 | I3S paths |
| Grand Belfort | 1 | 16.7 | 16.7–16.7 | 21 |  | I3S paths |
| Dinoco | 2 | 16.6 | 11.7–16.6 | 5,965 |  | I3S paths |
| Esri Australia | 2 | 16.1 | 14.4–16.1 | 3,000 |  | I3S paths |
| Metropole Europeenne de Lille | 1 | 15.1 | 15.1–15.1 | 1,500 | 2018 | COPC header / footprint |
| Bluesky International Limited | 1 | 14.5 | 14.5–14.5 | 23 |  | I3S paths |
| ArcGIS Tutorials | 1 | 14.3 | 14.3–14.3 | 11 |  | I3S paths |
| City of Houston GIS | 8 | 14.3 | 10.8–23.4 | 324 |  | I3S paths |
| Esri Imagery Virtual Team | 10 | 14.1 | 0.7–114.4 | 1,399 | 2020, 2021 | I3S paths |
| Prefeitura de São Paulo | 1 | 13.3 | 13.3–13.3 | 2,379 | 2017 | EPT points / footprint |
| Clemson University | 2 | 13.3 | 5.3–13.3 | 771 | 2020 | I3S node pages, 8 paths (ft); I3S paths |
| Stadt Karlsruhe | 1 | 13.3 | 13.3–13.3 | 203 | 2024 | I3S paths |
| Tallinn | 1 | 13.2 | 13.2–13.2 | 338 | 2020 | I3S paths |
| Montclair State University | 1 | 11.9 | 11.9–11.9 | 34 |  | I3S paths |
| Esri Professional Services | 3 | 11.7 | 3.1–466.9 | 31 |  | I3S paths |
| Centro de Estudios de Materiales y Control de Obra | 1 | 11.4 | 11.4–11.4 | 4 | 2024 | I3S paths |
| Esri Geo Experience Center | 1 | 10.8 | 10.8–10.8 | 201 |  | I3S paths |
| Esri Israel | 3 | 10.5 | 7.8–82.2 | 84 |  | I3S paths |
| ESRI | 5 | 10.4 | 0.6–306.9 | 573 | 2012, 2018, 2019 | I3S paths |
| City of Johns Creek, GA | 2 | 10.1 | 1.0–10.1 | 224 | 2006 | I3S paths |
| ArcGIS for 3D Cities | 14 | 9.2 | 1.0–50.4 | 8,489 | 2010–2018 | I3S paths |
| Esri Ireland | 1 | 8.9 | 8.9–8.9 | 16 |  | I3S paths |
| ArcGIS Online account | 136 | 8.9 | 0.0–144.9 | 25,043 | 2008–2024 | I3S paths |
| RMIT University | 1 | 8.2 | 8.2–8.2 | 328 |  | I3S paths |
| Local Government | 1 | 7.9 | 7.9–7.9 | 1,458 | 2022 | I3S paths |
| Riga City Council / LĢIA | 1 | 7.9 | 7.9–7.9 | 349 | 2022 | I3S paths |
| Zintegrowana Platforma GIS - Gmina Miejska Kraków | 2 | 7.9 | 4.3–7.9 | 1,036 | 2021 | I3S paths |
| NOAA Office for Coastal Management | 2 | 7.8 | 5.4–7.8 | 8,425 | 2012, 2013 | EPT points / footprint |
| Chesapeake Geoplatform | 11 | 7.6 | 3.2–21.5 | 258 |  | I3S paths |
| Eagle Technology Group Ltd | 2 | 7.6 | 4.1–7.6 | 42 | 2018 | I3S paths |
| Esri Ocean and Coastal Environments | 2 | 7.6 | 6.2–7.6 | 510 | 2013 | I3S paths |
| Queenstown Lakes District Council ArcGIS Enterprise | 1 | 7.4 | 7.4–7.4 | 187 | 2021 | I3S paths |
| Aero Asahi | 1 | 7.2 | 7.2–7.2 | 885 | 2018 | 3D Tiles, 4 paths (REPLACE/ADD) |
| University of South Florida GIS | 1 | 6.9 | 6.9–6.9 | 26 | 2011 | I3S paths |
| NOAA Office for Coastal Management, Oregon Lidar Consortium | 1 | 6.3 | 6.3–6.3 | 10,171 | 2014 | EPT points / footprint |
| 埼玉県GIS（地理情報システム） | 5 | 6.0 | 2.0–9.6 | 2,837 |  | I3S paths |
| SIG du Cotentin | 1 | 5.9 | 5.9–5.9 | 1,962 | 2021 | I3S paths |
| HDR ArcGIS Online | 1 | 5.8 | 5.8–5.8 | 33 |  | I3S paths |
| ArcGIS Living Atlas Team | 13 | 5.6 | 2.8–13.1 | 1,713 | 2013, 2022, 2024 | I3S paths |
| East Carolina University | 1 | 5.5 | 5.5–5.5 | 269 |  | I3S paths |
| Stadt Heidelberg | 1 | 5.4 | 5.4–5.4 | 4 |  | 3D Tiles, 4 paths (ADD) |
| Brøndby Kommune | 1 | 5.4 | 5.4–5.4 | 9 |  | I3S paths |
| Eurometropole de Strasbourg | 3 | 5.3 | 0.6–89.4 | 1,227 | 2004, 2008, 2018 | Potree 2 points / footprint |
| St. Lucie GIS | 2 | 5.3 | 0.9–5.3 | 2,489 | 2014, 2019 | I3S paths |
| LUC | 1 | 5.2 | 5.2–5.2 | 4 |  | I3S paths |
| Nearmap | 1 | 4.7 | 4.7–4.7 | 9 | 2021 | I3S paths |
| Indiana ArcGIS Online | 1 | 3.9 | 3.9–3.9 | 10 |  | I3S paths |
| City of Rocky Mount NC | 1 | 3.9 | 3.9–3.9 | 227 |  | I3S paths |
| TN Dept of Environment and Conservation | 1 | 3.7 | 3.7–3.7 | 11 |  | I3S paths |
| Environment Agency | 1 | 3.6 | 3.6–3.6 | 26 |  | I3S paths |
| Digitaler Kartenschrank der Kreisverwaltung Steinfurt | 4 | 3.6 | 3.1–4.2 | 1,954 |  | I3S paths |
| City of Doraville | 1 | 3.5 | 3.5–3.5 | 16 |  | I3S paths |
| Learning Services | 2 | 3.5 | 2.1–3.5 | 41 |  | I3S paths |
| Esri Hydrographic Office | 1 | 3.5 | 3.5–3.5 | 308 |  | I3S paths |
| City of Lewisville, Texas | 2 | 3.2 | 2.0–3.2 | 319 |  | I3S paths |
| Esri Sverige | 1 | 3.2 | 3.2–3.2 | 26 |  | I3S paths |
| KyGovMaps | 1 | 3.2 | 3.2–3.2 | 221 | 2019 | I3S paths |
| Esri Milano | 1 | 3.2 | 3.2–3.2 | 227 | 2024 | I3S paths |
| UWE Spatial | 1 | 3.1 | 3.1–3.1 | 10 |  | I3S paths |
| SIG - urbalyon | 1 | 3.0 | 3.0–3.0 | 5 |  | I3S paths |
| Ordnance Survey | 2 | 2.8 | 2.8–2.8 | 722 |  | I3S paths |
| North Carolina State University | 1 | 2.6 | 2.6–2.6 | 15 |  | I3S paths |
| not stated | 1 | 2.6 | 2.6–2.6 | 61 | 2019 | I3S paths |
| Esri UK | 5 | 2.5 | 2.4–2.9 | 129 |  | I3S paths |
| City of Cambridge | 1 | 2.5 | 2.5–2.5 | 41 |  | I3S paths |
| Shetland Islands Council | 2 | 2.3 | 0.9–2.3 | 26 |  | I3S paths |
| Esri-Net GmbH | 1 | 2.1 | 2.1–2.1 | 6 |  | I3S paths |
| Binghamton University Web Mapping | 1 | 1.9 | 1.9–1.9 | 221 |  | I3S paths |
| Servicios Profesionales - Esri España | 3 | 1.9 | 0.7–21.5 | 618 |  | I3S paths |
| Tromsø kommune | 1 | 1.4 | 1.4–1.4 | 483 |  | I3S paths |
| Preventas | 2 | 1.4 | 0.3–1.4 | 289 |  | I3S paths |
| Ayuntamiento de Toledo | 1 | 1.4 | 1.4–1.4 | 366 |  | I3S paths |
| Town of Blackfalds | 1 | 1.4 | 1.4–1.4 | 24 | 2026 | I3S paths |
| The Evergreen State College | 1 | 1.3 | 1.3–1.3 | 11 | 2008 | I3S paths |
| Ajuntament de Viladecans | 1 | 1.1 | 1.1–1.1 | 25 |  | I3S paths |
| Fredrikstad kommune | 1 | 1.1 | 1.1–1.1 | 173 |  | I3S paths |
| City of Fairfield, CA | 1 | 1.1 | 1.1–1.1 | 609 |  | I3S paths |
| Spatial Sciences Institute | 1 | 1.0 | 1.0–1.0 | 4 |  | I3S paths |
| University of Maryland | 1 | 0.9 | 0.9–0.9 | 148 | 2019 | I3S paths |
| Concello de Vigo | 1 | 0.6 | 0.6–0.6 | 334 | 2015 | I3S paths |
| ETH Group of Researchers using GIS | 2 | 0.6 | 0.3–0.6 | 47 |  | I3S paths |
| City of Launceston | 1 | 0.3 | 0.3–0.3 | 17 | 2013 | I3S paths |
| Applications Prototype Lab | 1 | 0.0 | 0.0–0.0 | 1,493 |  | I3S paths |
| Tyréns ArcGIS Online | 1 | 0.0 | 0.0–0.0 | 328 |  | I3S paths |

<details><summary>Every entry</summary>

| entry | set | points/m² | spacing (m) | area (km²) | year | how |
|---|---|--:|--:|--:|---|---|
| Montevallo — NS Alabama Lidar Coverage 3D | vendor-scans | 466.9 | 0.05 | 0.8 |  | I3S paths |
| Making Space for Water Point Cloud - Pakuranga Creek | pointclouds-world | 457.1 | 0.05 | 13.3 | 2024 | I3S paths |
| Making Space for Water Point Cloud - Whau | pointclouds-world | 445.6 | 0.05 | 29.5 | 2024 | I3S paths |
| 御蔵島村 (御蔵島)（LP点群） — colour aerial point cloud | japan-pointclouds | 434.8 | 0.05 | 25.1 |  | 3D Tiles, 4 paths (ADD) |
| Making Space for Water Point Cloud - Howick Beach | pointclouds-world | 397.1 | 0.05 | 4.3 | 2024 | I3S paths |
| Making Space for Water Point Cloud - Cockle Bay | pointclouds-world | 393.0 | 0.05 | 4.5 | 2024 | I3S paths |
| 川根本町（LP点群） — colour aerial point cloud | japan-pointclouds | 357.8 | 0.05 | 606.7 |  | 3D Tiles, 4 paths (ADD) |
| Detroit — 20190401 Detroit Lida, point cloud | vendor-scans | 306.9 | 0.06 | 32.7 |  | I3S paths |
| Rīga — Koki 2, point cloud | esri-pointclouds-intensity | 306.1 | 0.06 | 92.3 |  | I3S paths |
| GPSO données LiDAR (EPSG 3857) : Meudon  (colour point cloud) | restricted-meshes | 281.2 | 0.06 | 11.3 |  | I3S paths |
| Rīga — Tilti, point cloud | esri-pointclouds-intensity | 257.0 | 0.06 | 90.0 |  | I3S paths |
| Austin — Austin, point cloud | vendor-scans | 232.8 | 0.07 | 4.9 |  | I3S paths |
| 青ヶ島村 (青ヶ島)（LP点群） — colour aerial point cloud | japan-pointclouds | 225.5 | 0.07 | 8.1 |  | 3D Tiles, 4 paths (ADD) |
| 利島村 (利島)（LP点群） — colour aerial point cloud | japan-pointclouds | 223.6 | 0.07 | 6.1 |  | 3D Tiles, 4 paths (ADD) |
| 河津町（LP点群） — colour aerial point cloud | japan-pointclouds | 215.4 | 0.07 | 124.5 |  | 3D Tiles, 4 paths (ADD) |
| Rīga — Koki 1, point cloud | esri-pointclouds-intensity | 200.7 | 0.07 | 32.8 |  | I3S paths |
| 青梅市（LP点群） — colour aerial point cloud | japan-pointclouds | 197.6 | 0.07 | 125.3 |  | 3D Tiles, 4 paths (ADD) |
| Palm Springs — PalmSprings PointCloud | vendor-scans | 189.0 | 0.07 | 1.7 |  | I3S paths |
| Making Space for Water Point Cloud - Mellons Bay | pointclouds-world | 167.9 | 0.08 | 3.1 | 2024 | I3S paths |
| 東伊豆町（LP点群） — colour aerial point cloud | japan-pointclouds | 167.7 | 0.08 | 98.4 |  | 3D Tiles, 4 paths (ADD) |
| 富士山周辺（LP点群） — colour aerial point cloud | japan-pointclouds | 164.9 | 0.08 | 83.9 |  | 3D Tiles, 4 paths (ADD) |
| 奥多摩町（LP点群） — colour aerial point cloud | japan-pointclouds | 156.9 | 0.08 | 260.2 |  | 3D Tiles, 4 paths (ADD) |
| Strasbourg, the cathedral, lidar 2025 | world-sampler | 155.0 | 0.08 | 500.1 | 2025 | Potree 2 points / footprint |
| 静岡市（LP点群） — colour aerial point cloud | japan-pointclouds | 150.9 | 0.08 | 1797.2 |  | 3D Tiles, 4 paths (ADD) |
| Allston — cambridge classified scene, point cloud | vendor-scans | 144.9 | 0.08 | 2.1 |  | I3S paths |
| 三島市（LP点群） — colour aerial point cloud | japan-pointclouds | 133.9 | 0.09 | 77.7 |  | 3D Tiles, 4 paths (ADD) |
| Red Springs — LumbeeRiverLidarPointCloud | vendor-scans | 127.3 | 0.09 | 2075.4 |  | I3S paths |
| 小笠原村（父島及び母島）（LP点群） — colour aerial point cloud | japan-pointclouds | 126.7 | 0.09 | 440.8 |  | 3D Tiles, 4 paths (ADD) |
| Cambridge — CambridgeUK Lidar | vendor-scans | 126.3 | 0.09 | 6.2 |  | I3S paths |
| 伊東市（LP点群） — colour aerial point cloud | japan-pointclouds | 124.5 | 0.09 | 159.4 |  | 3D Tiles, 4 paths (ADD) |
| Post_Storm_Recovery_LiDAR_Survey_Point_Cloud_ (colour point cloud) | pointclouds-world | 123.3 | 0.09 | 83.4 |  | I3S paths |
| 伊豆市（LP点群） — colour aerial point cloud | japan-pointclouds | 119.1 | 0.09 | 439.1 |  | 3D Tiles, 4 paths (ADD) |
| 熱海市（LP点群） — colour aerial point cloud | japan-pointclouds | 116.4 | 0.09 | 154.7 |  | 3D Tiles, 4 paths (ADD) |
| 伊豆の国市（LP点群） — colour aerial point cloud | japan-pointclouds | 114.5 | 0.09 | 116.4 |  | 3D Tiles, 4 paths (ADD) |
| Bliss — VeriDaas WesternNY, point cloud | vendor-scans | 114.4 | 0.09 | 12.7 |  | I3S paths |
| 函南町（LP点群） — colour aerial point cloud | japan-pointclouds | 112.1 | 0.09 | 84.5 |  | 3D Tiles, 4 paths (ADD) |
| 西伊豆町（LP点群） — colour aerial point cloud | japan-pointclouds | 105.3 | 0.10 | 135.8 |  | 3D Tiles, 4 paths (ADD) |
| Kuldīga — 3D Kuldīgas punktu mākonis | esri-pointclouds | 97.2 | 0.10 | 18.7 |  | I3S paths |
| 島田市（LP点群） — colour aerial point cloud | japan-pointclouds | 96.9 | 0.10 | 384.4 |  | 3D Tiles, 4 paths (ADD) |
| 檜原村（LP点群） — colour aerial point cloud | japan-pointclouds | 95.7 | 0.10 | 125.8 |  | 3D Tiles, 4 paths (ADD) |
| Gdynia ALS 2020 colour point cloud (Potree, ObliView) | pointclouds-world | 95.5 | 0.10 | 206.4 | 2020 | points of the 2026-12 crawl (the file is gone now) / footprint |
| 裾野市（LP点群） — colour aerial point cloud | japan-pointclouds | 91.8 | 0.10 | 185.1 |  | 3D Tiles, 4 paths (ADD) |
| 八王子市（LP点群） — colour aerial point cloud | japan-pointclouds | 91.3 | 0.10 | 227.1 |  | 3D Tiles, 4 paths (ADD) |
| 日の出町（LP点群） — colour aerial point cloud | japan-pointclouds | 90.7 | 0.10 | 40.9 |  | 3D Tiles, 4 paths (ADD) |
| 御殿場市（LP点群） — colour aerial point cloud | japan-pointclouds | 90.3 | 0.11 | 237.0 |  | 3D Tiles, 4 paths (ADD) |
| 松崎町（LP点群） — colour aerial point cloud | japan-pointclouds | 90.1 | 0.11 | 109.9 |  | 3D Tiles, 4 paths (ADD) |
| Eurometropole de Strasbourg LiDAR Polder NE 2018 colour point cloud (Potree 2) | pointclouds-world | 89.4 | 0.11 | 28.8 | 2018 | Potree 2 points / footprint |
| 小山町（LP点群） — colour aerial point cloud | japan-pointclouds | 88.3 | 0.11 | 170.7 |  | 3D Tiles, 4 paths (ADD) |
| Red Wing — Colorized Red Wing, point cloud | vendor-scans | 88.3 | 0.11 | 38.8 |  | I3S paths |
| 沼津市（LP点群） — colour aerial point cloud | japan-pointclouds | 84.9 | 0.11 | 267.2 |  | 3D Tiles, 4 paths (ADD) |
| 富士宮市（LP点群） — colour aerial point cloud | japan-pointclouds | 84.0 | 0.11 | 453.1 |  | 3D Tiles, 4 paths (ADD) |
| Siauliai_pointcloud_2017_wgs (colour point cloud) | pointclouds-world | 83.6 | 0.11 | 47.9 | 2017 | I3S paths |
| Be'er Sheva colour LiDAR point cloud | vendor-scans | 82.2 | 0.11 | 37.2 |  | I3S paths |
| 新島村 (新島・式根島)（LP点群） — colour aerial point cloud | japan-pointclouds | 81.6 | 0.11 | 77.5 |  | 3D Tiles, 4 paths (ADD) |
| 昭島市（LP点群） — colour aerial point cloud | japan-pointclouds | 79.9 | 0.11 | 22.4 |  | 3D Tiles, 4 paths (ADD) |
| 富士市（LP点群） — colour aerial point cloud | japan-pointclouds | 77.2 | 0.11 | 294.8 |  | 3D Tiles, 4 paths (ADD) |
| 藤枝市（LP点群） — colour aerial point cloud | japan-pointclouds | 75.8 | 0.11 | 234.4 |  | 3D Tiles, 4 paths (ADD) |
| 三宅村 (三宅島)（LP点群） — colour aerial point cloud | japan-pointclouds | 75.1 | 0.12 | 66.5 |  | 3D Tiles, 4 paths (ADD) |
| 長泉町（LP点群） — colour aerial point cloud | japan-pointclouds | 74.3 | 0.12 | 39.6 |  | 3D Tiles, 4 paths (ADD) |
| 日野市（LP点群） — colour aerial point cloud | japan-pointclouds | 72.0 | 0.12 | 36.4 |  | 3D Tiles, 4 paths (ADD) |
| Paide linn — Paide punktipilv | esri-pointclouds | 71.6 | 0.12 | 17.1 |  | I3S paths |
| Basel-Landschaft LiDAR 2024 coloured from SWISSIMAGE 2024 (3D Tiles pnts) | pointclouds-world | 71.3 | 0.12 | 775.9 | 2024 | 3D Tiles, 4 paths (ADD) |
| Branford — Colorized New Lidar CT | vendor-scans | 71.1 | 0.12 | 8.4 |  | I3S paths |
| 森町（LP点群） — colour aerial point cloud | japan-pointclouds | 71.0 | 0.12 | 170.0 |  | 3D Tiles, 4 paths (ADD) |
| Järvenpää — Jarvenpaa laz 2019, point cloud | esri-pointclouds-intensity | 68.3 | 0.12 | 61.4 | 2019 | I3S paths |
| Stalowa Wola ALS 2024 colour point cloud (Potree, ObliView) | pointclouds-world | 68.1 | 0.12 | 26.7 | 2024 | Potree 1 cloud.js points / footprint |
| Tapa — Tapa punktipilv | esri-pointclouds | 68.0 | 0.12 | 30.9 |  | I3S paths |
| Lille MEL SCoT LiDAR 2020, colourised (Potree 2) | photomeshes-world | 67.9 | 0.12 | 1488.7 | 2020 | Potree 2 points / footprint |
| OpatijaOblak_lasd (colour point cloud) | pointclouds-world | 67.7 | 0.12 | 90.7 |  | I3S paths |
| 南伊豆町（LP点群） — colour aerial point cloud | japan-pointclouds | 66.9 | 0.12 | 178.0 |  | 3D Tiles, 4 paths (ADD) |
| 立川市（LP点群） — colour aerial point cloud | japan-pointclouds | 66.3 | 0.12 | 34.7 |  | 3D Tiles, 4 paths (ADD) |
| 下田市（LP点群） — colour aerial point cloud | japan-pointclouds | 66.1 | 0.12 | 205.4 |  | 3D Tiles, 4 paths (ADD) |
| NUAGES DE POINTS LIDAR 2019 (colour point cloud) | pointclouds-world | 65.7 | 0.12 | 422.0 | 2019 | I3S paths |
| 掛川市（LP点群） — colour aerial point cloud | japan-pointclouds | 63.7 | 0.13 | 335.4 |  | 3D Tiles, 4 paths (ADD) |
| Utrecht — Scene AHN4 c31hz2 classed, point cloud | esri-pointclouds-intensity | 63.5 | 0.13 | 32.4 |  | I3S paths |
| Ladomerská Vieska — ZNH LIDAR mesto | esri-pointclouds | 62.2 | 0.13 | 59.8 |  | I3S paths |
| 港区（LP点群） — colour aerial point cloud | japan-pointclouds | 60.8 | 0.13 | 39.6 |  | 3D Tiles, 4 paths (ADD) |
| Écouflant — LIDAR2021 Ecouflant projet vege2 | esri-pointclouds | 60.5 | 0.13 | 18.5 | 2021 | I3S paths |
| PointCloud_Cantabria_IGN (colour point cloud) | pointclouds-world | 60.4 | 0.13 | 24.6 |  | I3S paths |
| 北区（LP点群） — colour aerial point cloud | japan-pointclouds | 59.8 | 0.13 | 29.1 |  | 3D Tiles, 4 paths (ADD) |
| 八丈町 (八丈島)（LP点群） — colour aerial point cloud | japan-pointclouds | 59.4 | 0.13 | 136.4 |  | 3D Tiles, 4 paths (ADD) |
| 焼津市（LP点群） — colour aerial point cloud | japan-pointclouds | 59.4 | 0.13 | 96.6 |  | 3D Tiles, 4 paths (ADD) |
| 台東区（LP点群） — colour aerial point cloud | japan-pointclouds | 59.2 | 0.13 | 14.5 |  | 3D Tiles, 4 paths (ADD) |
| 多摩市（LP点群） — colour aerial point cloud | japan-pointclouds | 58.9 | 0.13 | 29.5 |  | 3D Tiles, 4 paths (ADD) |
| あきる野市（LP点群） — colour aerial point cloud | japan-pointclouds | 58.3 | 0.13 | 100.5 |  | 3D Tiles, 4 paths (ADD) |
| 大島町 (伊豆大島)（LP点群） — colour aerial point cloud | japan-pointclouds | 58.0 | 0.13 | 109.1 |  | 3D Tiles, 4 paths (ADD) |
| 2021 NI 3D Coastal Survey - Topographic LiDAR - LiDAR Point Cloud (colour point  | pointclouds-world | 58.0 | 0.13 | 10677.5 | 2021 | I3S paths |
| Powiat bieruńsko-lędziński ALS 2024 colour point cloud (Potree, ObliView) | pointclouds-world | 57.7 | 0.13 | 237.7 | 2024 | Potree 1 cloud.js points / footprint |
| Turku_keskusta_pistepilvi_wm (colour point cloud) | pointclouds-world | 57.1 | 0.13 | 19.4 |  | I3S paths |
| 小金井市（LP点群） — colour aerial point cloud | japan-pointclouds | 57.0 | 0.13 | 15.5 |  | 3D Tiles, 4 paths (ADD) |
| 町田市（LP点群） — colour aerial point cloud | japan-pointclouds | 56.8 | 0.13 | 100.1 |  | 3D Tiles, 4 paths (ADD) |
| Beach Haven — BARNEGAT BAY LiDAR UTM | esri-pointclouds | 56.1 | 0.13 | 64.5 |  | I3S paths |
| 千代田区（LP点群） — colour aerial point cloud | japan-pointclouds | 55.1 | 0.13 | 16.1 |  | 3D Tiles, 4 paths (ADD) |
| Klaipėda_pointcloud (colour point cloud) | pointclouds-world | 54.9 | 0.13 | 117.7 |  | I3S paths |
| Lidar HD IGN Colorisé (colour point cloud) | pointclouds-world | 54.8 | 0.14 | 42.4 |  | I3S paths |
| 新宿区（LP点群） — colour aerial point cloud | japan-pointclouds | 54.5 | 0.14 | 26.4 |  | 3D Tiles, 4 paths (ADD) |
| 墨田区（LP点群） — colour aerial point cloud | japan-pointclouds | 54.5 | 0.14 | 19.8 |  | 3D Tiles, 4 paths (ADD) |
| East Hartford — HartfordPartialLidarColorized | vendor-scans | 53.2 | 0.14 | 14.2 |  | I3S paths |
| 品川区（LP点群） — colour aerial point cloud | japan-pointclouds | 53.0 | 0.14 | 40.9 |  | 3D Tiles, 4 paths (ADD) |
| Radom ALS 2025 colour point cloud (Potree, ObliView) | pointclouds-world | 52.4 | 0.14 | 165.8 | 2025 | Potree 1 cloud.js points / footprint |
| Angers — LIDAR SLPK VEGE | esri-pointclouds | 52.4 | 0.14 | 818.6 |  | I3S paths |
| Gliwice ALS 2025 colour point cloud (Potree, ObliView) | pointclouds-world | 52.2 | 0.14 | 192.7 | 2025 | Potree 1 cloud.js points / footprint |
| 中野区（LP点群） — colour aerial point cloud | japan-pointclouds | 52.2 | 0.14 | 24.5 |  | 3D Tiles, 4 paths (ADD) |
| Valga linn — Valga punktipilv | esri-pointclouds | 51.7 | 0.14 | 26.9 |  | I3S paths |
| Christchurch — 2021 Christchurch LiDAR (Elevation Data) - High Density | esri-pointclouds-intensity | 51.4 | 0.14 | 582.8 | 2021 | I3S paths |
| Pearl City — Jo Daviess LAS | esri-pointclouds | 51.3 | 0.14 | 33.3 |  | I3S paths |
| 湖西市（LP点群） — colour aerial point cloud | japan-pointclouds | 50.8 | 0.14 | 90.3 |  | 3D Tiles, 4 paths (ADD) |
| 荒川区（LP点群） — colour aerial point cloud | japan-pointclouds | 50.8 | 0.14 | 15.1 |  | 3D Tiles, 4 paths (ADD) |
| Räpina linn — Räpina punktipilv | esri-pointclouds | 50.7 | 0.14 | 9.5 |  | I3S paths |
| Żory ALS 2025 colour point cloud (Potree, ObliView) | pointclouds-world | 50.6 | 0.14 | 84.9 | 2025 | Potree 1 cloud.js points / footprint |
| 中央区（LP点群） — colour aerial point cloud | japan-pointclouds | 50.6 | 0.14 | 13.8 |  | 3D Tiles, 4 paths (ADD) |
| Brooklyn — New York 2017 Bathymetric LiDAR | vendor-scans | 50.4 | 0.14 | 1238.9 | 2017 | I3S paths |
| Łódź ALS 2021 colour point cloud (Potree, ObliView) | pointclouds-world | 49.9 | 0.14 | 492.8 | 2021 | points of the 2026-12 crawl (the file is gone now) / footprint |
| 磐田市（LP点群） — colour aerial point cloud | japan-pointclouds | 49.8 | 0.14 | 208.7 |  | 3D Tiles, 4 paths (ADD) |
| 清水町（LP点群） — colour aerial point cloud | japan-pointclouds | 49.6 | 0.14 | 13.1 |  | 3D Tiles, 4 paths (ADD) |
| 目黒区（LP点群） — colour aerial point cloud | japan-pointclouds | 49.2 | 0.14 | 21.7 |  | 3D Tiles, 4 paths (ADD) |
| 練馬区（LP点群） — colour aerial point cloud | japan-pointclouds | 49.2 | 0.14 | 60.2 |  | 3D Tiles, 4 paths (ADD) |
| Leszno ALS 2021 colour point cloud (Potree, ObliView) | pointclouds-world | 48.4 | 0.14 | 61.9 | 2021 | Potree 1 cloud.js points / footprint |
| Kołobrzeg ALS 2021 colour point cloud (Potree, ObliView) | pointclouds-world | 48.0 | 0.14 | 69.0 | 2021 | Potree 1 cloud.js points / footprint |
| 葛飾区（LP点群） — colour aerial point cloud | japan-pointclouds | 47.9 | 0.14 | 47.3 |  | 3D Tiles, 4 paths (ADD) |
| Chamaloc — Zone IGN SLPK, point cloud | vendor-scans | 47.5 | 0.15 | 25.4 |  | I3S paths |
| 世田谷区（LP点群） — colour aerial point cloud | japan-pointclouds | 47.4 | 0.15 | 72.0 |  | 3D Tiles, 4 paths (ADD) |
| 豊島区（LP点群） — colour aerial point cloud | japan-pointclouds | 47.3 | 0.15 | 19.6 |  | 3D Tiles, 4 paths (ADD) |
| 板橋区（LP点群） — colour aerial point cloud | japan-pointclouds | 47.0 | 0.15 | 40.8 |  | 3D Tiles, 4 paths (ADD) |
| 杉並区（LP点群） — colour aerial point cloud | japan-pointclouds | 46.7 | 0.15 | 42.5 |  | 3D Tiles, 4 paths (ADD) |
| Türi punktipilv (colour point cloud) | pointclouds-world | 46.6 | 0.15 | 838.2 |  | I3S paths |
| 文京区（LP点群） — colour aerial point cloud | japan-pointclouds | 46.5 | 0.15 | 17.2 |  | 3D Tiles, 4 paths (ADD) |
| Krosno ALS 2026 colour point cloud (Potree, ObliView) | pointclouds-world | 46.4 | 0.15 | 66.9 | 2026 | Potree 1 cloud.js points / footprint |
| 神津島村 (神津島)（LP点群） — colour aerial point cloud | japan-pointclouds | 46.2 | 0.15 | 55.1 |  | 3D Tiles, 4 paths (ADD) |
| Gdynia ALS 2024 colour point cloud (Potree, ObliView) | pointclouds-world | 46.1 | 0.15 | 201.8 | 2024 | points of the 2026-12 crawl (the file is gone now) / footprint |
| Pontevedra — Pontevedra thin clip2, point cloud | esri-pointclouds | 45.9 | 0.15 | 34.9 |  | I3S paths |
| 大田区（LP点群） — colour aerial point cloud | japan-pointclouds | 45.8 | 0.15 | 130.8 |  | 3D Tiles, 4 paths (ADD) |
| 小平市（LP点群） — colour aerial point cloud | japan-pointclouds | 45.7 | 0.15 | 29.3 |  | 3D Tiles, 4 paths (ADD) |
| 東大和市（LP点群） — colour aerial point cloud | japan-pointclouds | 45.6 | 0.15 | 17.9 |  | 3D Tiles, 4 paths (ADD) |
| 江東区（LP点群） — colour aerial point cloud | japan-pointclouds | 45.4 | 0.15 | 71.8 |  | 3D Tiles, 4 paths (ADD) |
| Elva linn — Elva punktipilv | esri-pointclouds | 45.3 | 0.15 | 20.7 |  | I3S paths |
| 渋谷区（LP点群） — colour aerial point cloud | japan-pointclouds | 44.8 | 0.15 | 22.1 |  | 3D Tiles, 4 paths (ADD) |
| 足立区（LP点群） — colour aerial point cloud | japan-pointclouds | 44.8 | 0.15 | 67.4 |  | 3D Tiles, 4 paths (ADD) |
| 調布市（LP点群） — colour aerial point cloud | japan-pointclouds | 44.3 | 0.15 | 29.8 |  | 3D Tiles, 4 paths (ADD) |
| 武蔵村山市（LP点群） — colour aerial point cloud | japan-pointclouds | 44.2 | 0.15 | 20.0 |  | 3D Tiles, 4 paths (ADD) |
| 能登南部３次元点群データ（発災後、RGB） — colour aerial point cloud | japan-pointclouds | 44.0 | 0.15 | 1022.0 |  | 3D Tiles, 4 paths (ADD) |
| 清瀬市（LP点群） — colour aerial point cloud | japan-pointclouds | 43.5 | 0.15 | 12.8 |  | 3D Tiles, 4 paths (ADD) |
| 国分寺市（LP点群） — colour aerial point cloud | japan-pointclouds | 43.2 | 0.15 | 17.3 |  | 3D Tiles, 4 paths (ADD) |
| Saue linn — Saue punktipilv | esri-pointclouds | 42.8 | 0.15 | 18.5 |  | I3S paths |
| Haapsalu — Haapsalu punktipilv | esri-pointclouds | 42.7 | 0.15 | 23.5 |  | I3S paths |
| Rybnik ALS 2026 colour point cloud (Potree, ObliView) | pointclouds-world | 42.6 | 0.15 | 212.3 | 2026 | Potree 1 cloud.js points / footprint |
| 東久留米市（LP点群） — colour aerial point cloud | japan-pointclouds | 42.4 | 0.15 | 17.6 |  | 3D Tiles, 4 paths (ADD) |
| Strasbourg LiDAR 2021, colourised (Potree 2) | photomeshes-world | 42.2 | 0.15 | 484.9 | 2021 | Potree 2 points / footprint |
| 羽村市（LP点群） — colour aerial point cloud | japan-pointclouds | 41.3 | 0.16 | 14.0 |  | 3D Tiles, 4 paths (ADD) |
| Põltsamaa linn — Põltsamaa punktipilv | esri-pointclouds | 41.3 | 0.16 | 13.5 |  | I3S paths |
| 能登北部３次元点群データ（発災後、RGB） — colour aerial point cloud | japan-pointclouds | 41.3 | 0.16 | 2917.5 |  | 3D Tiles, 4 paths (ADD) |
| Brisbane — Brisbane CBD 2019 Filter, point cloud | restricted-meshes | 41.0 | 0.16 | 49.8 | 2019 | I3S paths |
| Krosno ALS 2022 colour point cloud (Potree, ObliView) | pointclouds-world | 40.9 | 0.16 | 66.9 | 2022 | Potree 1 cloud.js points / footprint |
| 能登東部 点群 RGB — colour aerial point cloud | japan-pointclouds | 40.1 | 0.16 | 1691.3 |  | 3D Tiles, 4 paths (ADD) |
| 西東京市（LP点群） — colour aerial point cloud | japan-pointclouds | 40.0 | 0.16 | 20.3 |  | 3D Tiles, 4 paths (ADD) |
| Abja-Paluoja — Abja-Paluoja punktipilv | esri-pointclouds | 39.3 | 0.16 | 11.0 |  | I3S paths |
| Põlva linn — Põlva punktipilv | esri-pointclouds | 39.2 | 0.16 | 14.5 |  | I3S paths |
| 国立市（LP点群） — colour aerial point cloud | japan-pointclouds | 39.2 | 0.16 | 12.7 |  | 3D Tiles, 4 paths (ADD) |
| 瑞穂町（LP点群） — colour aerial point cloud | japan-pointclouds | 39.1 | 0.16 | 19.3 |  | 3D Tiles, 4 paths (ADD) |
| Český Krumlov — LS data z roku 2022, point cloud | esri-pointclouds-intensity | 38.8 | 0.16 | 41.9 | 2022 | I3S paths |
| Yamanashi Prefecture point cloud 東部 Tobu — colour aerial point cloud | japan-pointclouds | 38.7 | 0.16 | 862.0 |  | 3D Tiles, 4 paths (ADD) |
| Baltimore_LiDAR | vendor-scans | 38.7 | 0.16 | 29.1 |  | I3S paths |
| SanxenxoThinLasClip (colour point cloud) | pointclouds-world | 38.7 | 0.16 | 55.2 |  | I3S paths |
| Kehra — Kehra punktipilv | esri-pointclouds | 38.7 | 0.16 | 8.4 |  | I3S paths |
| 袋井市（LP点群） — colour aerial point cloud | japan-pointclouds | 38.6 | 0.16 | 139.8 |  | 3D Tiles, 4 paths (ADD) |
| Chicago Color Lidar Central | vendor-scans | 38.4 | 0.16 | 270.7 |  | I3S paths |
| Utrecht — Utrecht3D, point cloud | vendor-scans | 38.3 | 0.16 | 2.8 |  | I3S paths |
| Yamanashi Prefecture point cloud 富士北麓 Fuji-Hokuroku — colour aerial point cloud | japan-pointclouds | 37.9 | 0.16 | 662.0 |  | 3D Tiles, 4 paths (ADD) |
| Yamanashi Prefecture point cloud 峡東 Kyoto — colour aerial point cloud | japan-pointclouds | 37.0 | 0.16 | 865.1 |  | 3D Tiles, 4 paths (ADD) |
| 稲城市（LP点群） — colour aerial point cloud | japan-pointclouds | 36.9 | 0.16 | 21.2 |  | 3D Tiles, 4 paths (ADD) |
| Oleiros_thin_clip (colour point cloud) | pointclouds-world | 36.4 | 0.17 | 85.4 |  | I3S paths |
| LIDAR_SLPK_DIJON (colour point cloud) | pointclouds-world | 36.3 | 0.17 | 289.9 |  | I3S paths |
| 府中市（LP点群） — colour aerial point cloud | japan-pointclouds | 36.2 | 0.17 | 39.6 |  | 3D Tiles, 4 paths (ADD) |
| Fairfax County LiDAR point cloud 2022 (colorized) | pointclouds-world | 36.0 | 0.17 | 1601.6 | 2022 | I3S paths |
| Helsinki — Helsinki LAS | esri-pointclouds | 36.0 | 0.17 | 5.1 |  | I3S paths |
| Poznań point cloud 2021 | pointclouds-world | 35.8 | 0.17 | 349.7 | 2021 | 3D Tiles, 4 paths (ADD) |
| Pittsburgh — BB PA LiDAR | vendor-scans | 35.7 | 0.17 | 3.6 |  | I3S paths |
| Võru — Võru punktipilv | esri-pointclouds | 35.5 | 0.17 | 44.0 |  | I3S paths |
| Sindi linn — Sindi punktipilv | esri-pointclouds | 35.5 | 0.17 | 14.7 |  | I3S paths |
| 東村山市（LP点群） — colour aerial point cloud | japan-pointclouds | 35.0 | 0.17 | 22.0 |  | 3D Tiles, 4 paths (ADD) |
| Maardu punktipilv (colour point cloud) | pointclouds-world | 34.4 | 0.17 | 79.0 |  | I3S paths |
| Rīga — Sliedes, point cloud | esri-pointclouds-intensity | 34.1 | 0.17 | 118.0 |  | I3S paths |
| Tartu colour LiDAR point cloud 2024 (Maa- ja Ruumiamet) | pointclouds-world | 33.8 | 0.17 | 62.3 | 2024 | I3S paths |
| Tallinn_punktipilv_2023_06_29_09_05 (colour point cloud) | pointclouds-world | 33.7 | 0.17 | 385.9 | 2023 | I3S paths |
| Pärnu colour LiDAR point cloud 2024 (Maa- ja Ruumiamet) | pointclouds-world | 33.5 | 0.17 | 62.5 | 2024 | I3S paths |
| Złotów ALS 2022 colour point cloud (Potree, ObliView) | pointclouds-world | 33.3 | 0.17 | 17.8 | 2022 | Potree 1 cloud.js points / footprint |
| Emmen — Willisau_LIDAR_RGB2 (colour point cloud) | vendor-scans | 33.1 | 0.17 | 4.5 | 2018 | I3S paths |
| Helsinki point cloud (colour point cloud) | pointclouds-world | 33.0 | 0.17 | 20.0 |  | I3S paths |
| Kunda linn — Kunda punktipilv | esri-pointclouds | 32.8 | 0.17 | 24.0 |  | I3S paths |
| Viljandi linn — Viljandi punktipilv | esri-pointclouds | 32.3 | 0.18 | 27.0 |  | I3S paths |
| Pärnu_punktipilv_2023_06_29_09_04 (colour point cloud) | pointclouds-world | 31.9 | 0.18 | 62.8 | 2023 | I3S paths |
| Cambre_thinLAS_clip3D (colour point cloud) | pointclouds-world | 31.8 | 0.18 | 65.0 |  | I3S paths |
| Yamanashi Prefecture point cloud 峡中 Kyochu (Kofu) — colour aerial point cloud | japan-pointclouds | 31.4 | 0.18 | 1683.8 |  | 3D Tiles, 4 paths (ADD) |
| Marana — Kilingi-Nõmme punktipilv | esri-pointclouds | 31.3 | 0.18 | 13.1 |  | I3S paths |
| 三鷹市（LP点群） — colour aerial point cloud | japan-pointclouds | 31.3 | 0.18 | 24.5 |  | 3D Tiles, 4 paths (ADD) |
| Wellington — Wellington I3S, point cloud | esri-pointclouds-intensity | 30.9 | 0.18 | 275.5 |  | I3S paths |
| Yamanashi Prefecture point cloud 峡北 Kyohoku — colour aerial point cloud | japan-pointclouds | 30.7 | 0.18 | 875.0 |  | 3D Tiles, 4 paths (ADD) |
| Carballo — CarballoNucleoPNOA10 3D, point cloud | esri-pointclouds | 30.6 | 0.18 | 18.7 |  | I3S paths |
| LugoThinLas (colour point cloud) | pointclouds-world | 30.4 | 0.18 | 72.4 |  | I3S paths |
| Lom-Et-Djerem — City of Huntington LiDAR | esri-pointclouds-intensity | 30.4 | 0.18 | 5.4 |  | I3S paths |
| Paldiski linn — Paldiski punktipilv | esri-pointclouds | 30.2 | 0.18 | 50.5 |  | I3S paths |
| Lidar_HD_colorisé (colour point cloud) | pointclouds-world | 30.2 | 0.18 | 159.7 |  | I3S paths |
| Noosa — Noosa Clip 2022, point cloud | restricted-meshes | 30.0 | 0.18 | 75.8 | 2022 | I3S paths |
| Ozone Park — Bathymetric Point Cloud | esri-pointclouds-intensity | 29.9 | 0.18 | 192.4 |  | I3S paths |
| CINTREELIDARHD_3D (colour point cloud) | pointclouds-world | 29.8 | 0.18 | 19.3 |  | I3S paths |
| Yamanashi Prefecture point cloud 峡南 Kyonan — colour aerial point cloud | japan-pointclouds | 29.7 | 0.18 | 1208.5 |  | 3D Tiles, 4 paths (ADD) |
| Dübendorf — LIDAR 2021 191 | esri-pointclouds-intensity | 29.6 | 0.18 | 16.8 | 2021 | I3S paths |
| Rakvere linn — Rakvere punktipilv | esri-pointclouds | 29.5 | 0.18 | 23.3 |  | I3S paths |
| March 2022 - North Coast Post-Storm Survey - LiDAR Point Cloud | esri-pointclouds-intensity | 29.4 | 0.18 | 118.9 | 2022 | I3S paths |
| 狛江市（LP点群） — colour aerial point cloud | japan-pointclouds | 29.1 | 0.19 | 8.0 |  | 3D Tiles, 4 paths (ADD) |
| Zabrze ALS 2024 colour point cloud (Potree, ObliView) | pointclouds-world | 29.0 | 0.19 | 122.6 | 2024 | Potree 1 cloud.js points / footprint |
| Chicago Color Lidar West | vendor-scans | 28.9 | 0.19 | 495.7 |  | I3S paths |
| ThinLAS_OLEIROS (colour point cloud) | pointclouds-world | 28.9 | 0.19 | 77.3 |  | I3S paths |
| União das Freguesias de Santiago e São Simão de Litém e Albergaria dos Doze — Da | esri-pointclouds | 28.8 | 0.19 | 94.4 |  | I3S paths |
| Hexagon Houston PhoDAR | pointclouds-world | 28.7 | 0.19 | 11.6 | 2021 | I3S paths |
| Jõgeva linn — Jõgeva punktipilv | esri-pointclouds | 28.7 | 0.19 | 25.7 |  | I3S paths |
| Glass House Mountains — glasshouse mountains 2022 lidar | restricted-meshes | 28.6 | 0.19 | 62.6 | 2022 | I3S paths |
| Łódź ALS 2026 colour point cloud (Potree, ObliView) | pointclouds-world | 28.5 | 0.19 | 492.7 | 2026 | points of the 2026-12 crawl (the file is gone now) / footprint |
| Otepää küla — Otepää punktipilv | esri-pointclouds | 28.2 | 0.19 | 26.6 |  | I3S paths |
| Detmold — Detmold_gesamt (colour point cloud) | pointclouds-world | 28.0 | 0.19 | 2.0 | 2022 | I3S paths |
| Suure-Jaani linn — Suure-Jaani punktipilv | esri-pointclouds | 28.0 | 0.19 | 9.0 |  | I3S paths |
| Karksi-Nuia linn — Karksi-Nuia punktipilv | esri-pointclouds | 27.3 | 0.19 | 8.5 |  | I3S paths |
| Antsla linn — Antsla punktipilv | esri-pointclouds | 27.2 | 0.19 | 8.8 |  | I3S paths |
| 福生市（LP点群） — colour aerial point cloud | japan-pointclouds | 27.1 | 0.19 | 16.8 |  | 3D Tiles, 4 paths (ADD) |
| ZG_multisenz_LASD_2022 (colour point cloud) | pointclouds-world | 26.8 | 0.19 | 938.2 | 2022 | I3S paths |
| Cayucos — SAN SIMEON LiDAR | vendor-scans | 26.8 | 0.19 | 1420.8 |  | I3S paths |
| Mafra — DadosLiDAR Mafra | esri-pointclouds | 26.7 | 0.19 | 50.6 |  | I3S paths |
| Brooklyn — topobathymetric point cloud 3857 | esri-pointclouds-intensity | 26.7 | 0.19 | 1171.5 |  | I3S paths |
| Clear Water Bay — Clearwaterbay June Mountain complete, point cloud | esri-pointclouds | 26.6 | 0.19 | 0.7 |  | I3S paths |
| Strasbourg LiDAR 2020, colourised (Potree 2) | photomeshes-world | 26.6 | 0.19 | 660.2 | 2020 | Potree 2 points / footprint |
| Rapla — Rapla punktipilv | esri-pointclouds | 26.5 | 0.19 | 11.7 |  | I3S paths |
| lismore_lidar_scene_layer | pointclouds-world | 26.4 | 0.19 | 30.0 | 2024 | I3S paths |
| Tarnów ALS 2025 colour point cloud (Potree, ObliView) | pointclouds-world | 26.3 | 0.20 | 165.0 | 2025 | Potree 1 cloud.js points / footprint |
| Lisbon Benfica colour point cloud | pointclouds-world | 25.9 | 0.20 | 28.6 |  | I3S paths |
| Kerava — Kerava Puut LAS 2024 | esri-pointclouds | 25.9 | 0.20 | 34.8 | 2024 | I3S paths |
| 武蔵野市（LP点群） — colour aerial point cloud | japan-pointclouds | 25.5 | 0.20 | 15.8 |  | 3D Tiles, 4 paths (ADD) |
| Venice — 3DEP Venice Tiles 3857 lasd | esri-pointclouds-intensity | 25.4 | 0.20 | 36.0 |  | I3S paths |
| Wrocław ALS 2025 colour point cloud (Potree, ObliView) | pointclouds-world | 25.4 | 0.20 | 401.1 | 2025 | Potree 1 cloud.js points / footprint |
| Châtenay-Malabry — Scene Chatenay Malabry, point cloud | vendor-scans | 24.9 | 0.20 | 15.0 |  | I3S paths |
| Sillamäe — Sillamäe punktipilv | esri-pointclouds | 24.8 | 0.20 | 24.4 |  | I3S paths |
| Tallinn punktipilv (colour point cloud) | pointclouds-world | 24.6 | 0.20 | 428.9 |  | I3S paths |
| StrasbourgLidar (colour point cloud) | pointclouds-world | 24.1 | 0.20 | 417.6 |  | I3S paths |
| Tarnów ALS 2021 colour point cloud (Potree, ObliView) | pointclouds-world | 24.1 | 0.20 | 110.0 | 2021 | Potree 1 cloud.js points / footprint |
| Yerseke — Scene Layer lidar | esri-pointclouds-intensity | 24.1 | 0.20 | 26.3 |  | I3S paths |
| Estonian towns colour LiDAR point clouds (26 towns, Maa- ja Ruumiamet) | pointclouds-world | 23.9 | 0.20 | 32.7 | 2023 | I3S paths |
| Jaworzno ALS 2019 colour point cloud (Potree, ObliView) | pointclouds-world | 23.8 | 0.21 | 211.9 | 2019 | Potree 1 cloud.js points / footprint |
| Carballo — CarballoCostaPNOA10clip, point cloud | esri-pointclouds | 23.7 | 0.21 | 12.1 |  | I3S paths |
| Lihula linn — Lihula punktipilv | esri-pointclouds | 23.6 | 0.21 | 11.3 |  | I3S paths |
| 吉田町（LP点群） — colour aerial point cloud | japan-pointclouds | 23.5 | 0.21 | 29.7 |  | 3D Tiles, 4 paths (ADD) |
| Tempe — Urban Core Lidar | esri-pointclouds-intensity | 23.4 | 0.21 | 27.4 |  | I3S paths |
| complete_WSL7 | pointclouds-world | 23.4 | 0.21 | 25.1 |  | I3S paths |
| AHN3 Limburg_WSL1 (colour point cloud) | pointclouds-world | 23.1 | 0.21 | 481.9 |  | I3S paths |
| Bay Saint Louis — Hancock County MS LiDAR | esri-pointclouds-intensity | 22.9 | 0.21 | 1463.2 |  | I3S paths |
| Paris_LidarHD (colour point cloud) | pointclouds-world | 22.9 | 0.21 | 182.6 |  | I3S paths |
| Arlington — FairfaxCoLidarSubset NAIP | vendor-scans | 22.4 | 0.21 | 10.1 |  | I3S paths |
| Wrocław ALS 2022 colour point cloud (Potree, ObliView) | pointclouds-world | 22.2 | 0.21 | 427.5 | 2022 | Potree 1 cloud.js points / footprint |
| Willisau — KT LU, point cloud | vendor-scans | 21.9 | 0.21 | 54.1 |  | I3S paths |
| Venette — Compiègne Lidar | esri-pointclouds | 21.8 | 0.21 | 4.0 |  | I3S paths |
| New York — Topographic Point Cloud | esri-pointclouds-intensity | 21.7 | 0.21 | 18.9 |  | I3S paths |
| Liechtenstein national airborne LiDAR 2024, RGB-coloured (Potree 2.0) | pointclouds-world | 21.6 | 0.21 | 276.6 | 2024 | Potree 2 points / footprint |
| ColorizeCloudMadrid (colour point cloud) | pointclouds-world | 21.5 | 0.22 | 592.0 |  | I3S paths |
| Blk27j_LiDARColorized | pointclouds-world | 21.5 | 0.22 | 38.9 |  | I3S paths |
| canterbury_christchurch_lidar_2021_colorized | pointclouds-world | 21.4 | 0.22 | 579.4 | 2022 | I3S paths |
| OLC Willamette 2023 LiDAR Scene | pointclouds-world | 21.3 | 0.22 | 580.3 | 2024 | I3S paths |
| Dąbrowa Górnicza ALS 2019 colour point cloud (Potree, ObliView) | pointclouds-world | 21.1 | 0.22 | 272.7 | 2019 | Potree 1 cloud.js points / footprint |
| Blk27i_LiDARColorized | pointclouds-world | 21.0 | 0.22 | 30.5 |  | I3S paths |
| Liechtenstein national airborne LiDAR 2018/2019, RGB-coloured (Potree 2.0) | pointclouds-world | 20.9 | 0.22 | 274.6 | 2019 | Potree 2 points / footprint |
| Madrid — LidarChamartinRGB WM | esri-pointclouds | 20.9 | 0.22 | 6.3 |  | I3S paths |
| Český Krumlov — Krumlov LAS | esri-pointclouds-intensity | 20.8 | 0.22 | 4.1 |  | I3S paths |
| Specified Auckland Areas Post Cyclone LiDAR Point Cloud | pointclouds-world | 20.7 | 0.22 | 1107.7 | 2023 | I3S paths |
| Šiauliai — Šiaulių miesto 2021 metų taškų masyvas WM, point cloud | esri-pointclouds-intensity | 20.6 | 0.22 | 142.7 | 2021 | I3S paths |
| Powiat bieruńsko-lędziński ALS 2023 colour point cloud (Potree, ObliView) | pointclouds-world | 20.6 | 0.22 | 12.5 | 2023 | Potree 1 cloud.js points / footprint |
| Auckland — AKL 2018, point cloud | esri-pointclouds-intensity | 20.3 | 0.22 | 14.8 | 2018 | I3S paths |
| Zapresic_LAS_color_lasd (colour point cloud) | pointclouds-world | 20.2 | 0.22 | 37.1 |  | I3S paths |
| Puntenwolk_Almere (colour point cloud) | pointclouds-world | 20.2 | 0.22 | 188.2 |  | I3S paths |
| complete_WSL1 | pointclouds-world | 19.7 | 0.23 | 22.6 |  | I3S paths |
| Capelle Aan Den Ijssel — points slpk capelle, point cloud | restricted-meshes | 19.7 | 0.23 | 18.4 |  | I3S paths |
| Betanzos — ThinLAS BETANZOS, point cloud | esri-pointclouds | 19.7 | 0.23 | 49.1 |  | I3S paths |
| Jaworzno ALS 2022 colour point cloud (Potree, ObliView) | pointclouds-world | 19.4 | 0.23 | 211.2 | 2022 | Potree 1 cloud.js points / footprint |
| Chrzanów ALS 2022 colour point cloud (Potree, ObliView) | pointclouds-world | 19.4 | 0.23 | 98.5 | 2022 | Potree 1 cloud.js points / footprint |
| 能登西部 点群 RGB — colour aerial point cloud | japan-pointclouds | 19.3 | 0.23 | 1282.7 |  | 3D Tiles, 4 paths (ADD) |
| Strasbourg LiDAR 2015-16, colourised (Potree 2) (2016) | photomeshes-world | 19.3 | 0.23 | 476.3 | 2016 | Potree 2 points / footprint |
| Łódź ALS 2024 colour point cloud (Potree, ObliView) | pointclouds-world | 19.2 | 0.23 | 492.7 | 2024 | points of the 2026-12 crawl (the file is gone now) / footprint |
| Wilmington — NJ Sample Lidar Colorized Point Cloud (colour point cloud) | vendor-scans | 19.1 | 0.23 | 61.9 | 2020 | I3S paths |
| Rzeszów ALS 2022 colour point cloud (Potree, ObliView) | pointclouds-world | 19.1 | 0.23 | 164.7 | 2022 | Potree 1 cloud.js points / footprint |
| Großweil — Bayern LPC, point cloud | esri-pointclouds | 18.7 | 0.23 | 4.2 |  | I3S paths |
| Aspen — LASdatasetCLoud, point cloud | esri-pointclouds | 18.6 | 0.23 | 31.4 |  | I3S paths |
| Dąbrowa Górnicza ALS 2022 colour point cloud (Potree, ObliView) | pointclouds-world | 18.6 | 0.23 | 272.7 | 2022 | Potree 1 cloud.js points / footprint |
| Valongo — LiDAR DGT 2025 VLG | esri-pointclouds | 18.5 | 0.23 | 172.6 | 2025 | I3S paths |
| Zabrze ALS 2022 colour point cloud (Potree, ObliView) | pointclouds-world | 18.3 | 0.23 | 122.6 | 2022 | Potree 1 cloud.js points / footprint |
| Amsterdam — Cloud of points, point cloud | esri-pointclouds-intensity | 18.3 | 0.23 | 32.2 |  | I3S paths |
| Peninsula — Hines Hill Lidar | esri-pointclouds-intensity | 18.2 | 0.23 | 54.6 |  | I3S paths |
| LASRGB_lasd (colour point cloud) | pointclouds-world | 18.2 | 0.23 | 1046.4 |  | I3S paths |
| Lively — LiDAR AboveSurface | esri-pointclouds-intensity | 18.1 | 0.24 | 142.7 |  | I3S paths |
| Colares — DadosLiDAR Sintra Cascais | esri-pointclouds | 18.1 | 0.24 | 141.6 |  | I3S paths |
| Tergnier — Chauny2026_point_cloud_3857_slpk (colour point cloud) | pointclouds-world | 18.0 | 0.24 | 16.5 | 2026 | I3S paths |
| Hamilton — hamilton 2019 lidar | esri-pointclouds-intensity | 17.7 | 0.24 | 403.7 | 2019 | I3S paths |
| LIDAR_2018_Bl_swissSURFACE_farbig (colour point cloud) | pointclouds-world | 17.7 | 0.24 | 33.0 | 2018 | I3S paths |
| Porvoo — LAS MML 5 p points (3.6.2019) (colour point cloud) | pointclouds-world | 17.4 | 0.24 | 5.6 | 2022 | I3S paths |
| Helena — 2018 LewisClarkCounty Helena Lidar selected | vendor-scans | 17.2 | 0.24 | 12.3 | 2018 | I3S paths |
| Belfort — Vegetation3D, point cloud | esri-pointclouds-intensity | 16.7 | 0.24 | 21.0 |  | I3S paths |
| Strasbourg IGN LiDAR HD 2022 over Strasbourg, colourised (Potree 2) | photomeshes-world | 16.6 | 0.25 | 1699.4 | 2022 | Potree 2 points / footprint |
| Lyon — LidarLyon2015 | esri-pointclouds-intensity | 16.6 | 0.25 | 37.7 | 2015 | I3S paths |
| Healdsburg — SONOMA AREA3 LiDAR 1116 | esri-pointclouds | 16.6 | 0.25 | 5015.0 |  | I3S paths |
| Lisbon — LiDAR RGB - Lisboa | vendor-scans | 16.3 | 0.25 | 4.2 |  | I3S paths |
| Cabonne — Lidar Scene Full | esri-pointclouds-intensity | 16.1 | 0.25 | 2995.7 |  | I3S paths |
| complete_WSL4 | pointclouds-world | 15.7 | 0.25 | 24.9 |  | I3S paths |
| Cairns_2021_LiDAR_RGB | pointclouds-world | 15.4 | 0.25 | 138.6 | 2023 | I3S paths |
| Powiat bieruńsko-lędziński ALS 2022 colour point cloud (Potree, ObliView) | pointclouds-world | 15.3 | 0.26 | 198.3 | 2022 | Potree 1 cloud.js points / footprint |
| Bratislava_lidar_Bpv (colour point cloud) | pointclouds-world | 15.1 | 0.26 | 45.0 |  | I3S paths |
| MEL LiDAR SCoT 2018 colour point cloud (COPC, single file) | pointclouds-world | 15.1 | 0.26 | 1499.8 | 2018 | COPC header / footprint |
| Nashville — DowntownNashvilleLidar2022 | vendor-scans | 14.9 | 0.26 | 13.8 | 2022 | I3S paths |
| Chicago Color LiDAR East | vendor-scans | 14.7 | 0.26 | 261.9 |  | I3S paths |
| Annapolis Neck — Blk27k LiDARColorized | vendor-scans | 14.6 | 0.26 | 49.4 |  | I3S paths |
| Port Republic — PC2LiDARColorized2 | vendor-scans | 14.5 | 0.26 | 45.4 |  | I3S paths |
| Colorized lidar Harris County TX | vendor-scans | 14.5 | 0.26 | 43.5 |  | I3S paths |
| Bristol_LAS_RGB__las (colour point cloud) | pointclouds-world | 14.5 | 0.26 | 23.1 |  | I3S paths |
| Canberra — ACT LiDAR Point cloud viewer | esri-pointclouds-intensity | 14.4 | 0.26 | 4.2 |  | I3S paths |
| Geyserville — SONOMA AREA4 LiDAR | esri-pointclouds | 14.4 | 0.26 | 1871.6 |  | I3S paths |
| Rotterdam — PointCloud RotterdamCityCenter | vendor-scans | 14.3 | 0.26 | 10.9 |  | I3S paths |
| complete_WSL9 | pointclouds-world | 14.3 | 0.26 | 67.3 |  | I3S paths |
| Orlando — Hosted Point Cloud Scene Layer | vendor-scans | 14.1 | 0.27 | 21.7 |  | I3S paths |
| CofStCharles2020Lidar2018ImageryColorized | vendor-scans | 14.0 | 0.27 | 117.0 | 2020 | I3S paths |
| Powiat bieruńsko-lędziński ALS 2019 colour point cloud (Potree, ObliView) | pointclouds-world | 13.9 | 0.27 | 218.7 | 2019 | Potree 1 cloud.js points / footprint |
| ThinLAS_TEO (colour point cloud) | pointclouds-world | 13.5 | 0.27 | 84.5 |  | I3S paths |
| Waikanae — kapiti coast 2021 lidar | esri-pointclouds-intensity | 13.4 | 0.27 | 368.4 | 2021 | I3S paths |
| São Paulo, city lidar 2017 | world-sampler | 13.3 | 0.27 | 2378.7 | 2017 | EPT points / footprint |
| Clemson — CUF and Surrounding LiDAR Point Cloud WSL1, 2020 | restricted-meshes | 13.3 | 0.27 | 732.6 | 2020 | I3S paths |
| Karlsruhe photogrammetric point cloud from aerial images, spring 2024 (RGB) | pointclouds-world | 13.3 | 0.27 | 203.1 | 2024 | I3S paths |
| Maaamet_lidar_2020 (colour point cloud) | pointclouds-world | 13.2 | 0.28 | 338.2 | 2020 | I3S paths |
| Sydney — liverpoolCBD, point cloud | esri-pointclouds-intensity | 13.1 | 0.28 | 63.0 |  | I3S paths |
| Lynchburg — Lynchburg Colorized ML LAS | esri-pointclouds | 13.1 | 0.28 | 54.4 |  | I3S paths |
| Lower Hutt — hutt city 2021 lidar | esri-pointclouds-intensity | 13.1 | 0.28 | 186.9 | 2021 | I3S paths |
| Düsseldorf — DUSSELDORF LiDAR | vendor-scans | 13.1 | 0.28 | 336.6 |  | I3S paths |
| 能登中部３次元点群データ（発災後、RGB） — colour aerial point cloud | japan-pointclouds | 12.8 | 0.28 | 1217.5 |  | 3D Tiles, 4 paths (ADD) |
| complete_WSL10 | pointclouds-world | 12.5 | 0.28 | 49.7 |  | I3S paths |
| Sebastopol — SONOMA AREA2 LiDAR | vendor-scans | 12.4 | 0.28 | 61.4 |  | I3S paths |
| Rīga — Tilti, point cloud | esri-pointclouds | 12.4 | 0.28 | 279.7 |  | I3S paths |
| União das Freguesias de Lousã e Vilarinho — DadosLiDAR Serras Lousa | esri-pointclouds | 12.2 | 0.29 | 220.0 |  | I3S paths |
| Jersey City — JerseyCityPointClouds | esri-pointclouds-intensity | 11.9 | 0.29 | 33.9 |  | I3S paths |
| complete_WSL6 | pointclouds-world | 11.8 | 0.29 | 38.6 |  | I3S paths |
| Salt Lake City — Urban SLC lasd | vendor-scans | 11.7 | 0.29 | 4.2 |  | I3S paths |
| Petaluma — SONOMA AREA1 LiDAR | esri-pointclouds | 11.7 | 0.29 | 949.5 |  | I3S paths |
| Monterey — EnglandCove2164613NE, point cloud | esri-pointclouds-intensity | 11.6 | 0.29 | 2.8 |  | I3S paths |
| Sparta — EnglandCove2164613SE, point cloud | esri-pointclouds-intensity | 11.6 | 0.29 | 2.7 |  | I3S paths |
| União das Freguesias de Pensalvos e Parada de Monteiros — DadosLiDAR VPA | esri-pointclouds | 11.6 | 0.29 | 111.6 |  | I3S paths |
| Monterey — Calfkiller2164629NW, point cloud | esri-pointclouds-intensity | 11.5 | 0.29 | 2.8 |  | I3S paths |
| Álora — PNOA 2024 ALORA las | vendor-scans | 11.4 | 0.30 | 4.1 | 2024 | I3S paths |
| complete_WSL2 | pointclouds-world | 11.4 | 0.30 | 52.9 |  | I3S paths |
| Cookeville — SpringCreek2136677SE, point cloud | esri-pointclouds-intensity | 11.1 | 0.30 | 2.8 |  | I3S paths |
| Roanoke — Roanoke Colorized ML LAS | esri-pointclouds | 11.1 | 0.30 | 151.8 |  | I3S paths |
| AmesThinLas3 (colour point cloud) | pointclouds-world | 11.1 | 0.30 | 99.6 |  | I3S paths |
| Cookeville — SpringCreek2150677SW, point cloud | esri-pointclouds-intensity | 10.9 | 0.30 | 2.8 |  | I3S paths |
| OmahaLAS | vendor-scans | 10.9 | 0.30 | 22.1 |  | I3S paths |
| Friendswood — LAS Color Friendswood 2018 USGS TNRIS | vendor-scans | 10.8 | 0.30 | 11.0 | 2018 | I3S paths |
| GreaterRedlandsLAScolorizedMercator | vendor-scans | 10.8 | 0.30 | 200.8 |  | I3S paths |
| complete_WSL8 | pointclouds-world | 10.8 | 0.30 | 42.7 |  | I3S paths |
| Chicago Lidar Color NAIP | vendor-scans | 10.8 | 0.30 | 819.3 |  | I3S paths |
| Monterey — Calfkiller2164637SW, point cloud | esri-pointclouds-intensity | 10.7 | 0.31 | 2.8 |  | I3S paths |
| Netanya colour LiDAR point cloud | vendor-scans | 10.5 | 0.31 | 1.7 |  | I3S paths |
| Sparta — EnglandCove2178613NW, point cloud | esri-pointclouds-intensity | 10.5 | 0.31 | 2.8 |  | I3S paths |
| Whitehall — 2019 JeffersonCounty selected, point cloud | vendor-scans | 10.4 | 0.31 | 4.6 | 2019 | I3S paths |
| Toril — Extremadura LAS DATASET | esri-pointclouds | 10.3 | 0.31 | 46.9 |  | I3S paths |
| Cookeville — SpringCreek2150677NW, point cloud | esri-pointclouds-intensity | 10.3 | 0.31 | 2.8 |  | I3S paths |
| Wülfrath — WULFRATH LiDAR | vendor-scans | 10.3 | 0.31 | 58.6 |  | I3S paths |
| Fene — FeneThinLas2, point cloud | esri-pointclouds | 10.1 | 0.31 | 51.0 |  | I3S paths |
| Carmel — HamiltonCountyInSubsetLidar2024bldgonly | esri-pointclouds | 10.1 | 0.31 | 34.8 | 2024 | I3S paths |
| ColorizedLAS2006 | pointclouds-world | 10.1 | 0.31 | 125.6 | 2006 | I3S paths |
| Monterey — Calfkiller2150637SE, point cloud | esri-pointclouds-intensity | 10.1 | 0.31 | 2.7 |  | I3S paths |
| Ashburton — Ashburton FPFA1204, point cloud | esri-pointclouds-intensity | 9.8 | 0.32 | 3101.5 |  | I3S paths |
| Dąbrowa Górnicza ALS 2024 colour point cloud (Potree, ObliView) | pointclouds-world | 9.8 | 0.32 | 96.1 | 2024 | Potree 1 cloud.js points / footprint |
| Monterey — EnglandCove2178621SW, point cloud | esri-pointclouds-intensity | 9.8 | 0.32 | 2.8 |  | I3S paths |
| Sparta — Calfkiller2164621NW, point cloud | esri-pointclouds-intensity | 9.6 | 0.32 | 2.8 |  | I3S paths |
| Saitama — 東松山県土整備事務所管内, point cloud | esri-pointclouds | 9.6 | 0.32 | 473.6 |  | I3S paths |
| Monterey — EastForkObey2192653NE, point cloud | esri-pointclouds-intensity | 9.6 | 0.32 | 2.8 |  | I3S paths |
| Monterey — Calfkiller2178645SW, point cloud | esri-pointclouds-intensity | 9.5 | 0.32 | 2.8 |  | I3S paths |
| Monterey — Calfkiller2164645NE, point cloud | esri-pointclouds-intensity | 9.5 | 0.32 | 2.7 |  | I3S paths |
| Santa Fe — Santa Fe Lidar | esri-pointclouds-intensity | 9.5 | 0.33 | 9.6 |  | I3S paths |
| Isna — DadosLiDAR Proenca Oleiros | esri-pointclouds | 9.4 | 0.33 | 223.5 |  | I3S paths |
| Norfolk Island 2019 LiDAR | pointclouds-world | 9.4 | 0.33 | 108.3 | 2023 | I3S paths |
| Boulder — USGS LiDAR 2013 Boulder CO | vendor-scans | 9.3 | 0.33 | 9.3 | 2013 | I3S paths |
| Cookeville — SpringCreek2150685NW, point cloud | esri-pointclouds-intensity | 9.2 | 0.33 | 2.8 |  | I3S paths |
| Kopenhagen (colour point cloud) | pointclouds-world | 9.2 | 0.33 | 772.3 |  | I3S paths |
| Bryan — LAS Master | esri-pointclouds-intensity | 9.1 | 0.33 | 874.5 |  | I3S paths |
| Monterey — Calfkiller2150621NE, point cloud | esri-pointclouds-intensity | 9.0 | 0.33 | 2.8 |  | I3S paths |
| Cookeville — SpringCreek2136677NE, point cloud | esri-pointclouds-intensity | 9.0 | 0.33 | 2.8 |  | I3S paths |
| Belfast — Belfast, point cloud | vendor-scans | 8.9 | 0.33 | 16.0 |  | I3S paths |
| Cookeville — SpringCreek2150677NE, point cloud | esri-pointclouds-intensity | 8.9 | 0.34 | 2.8 |  | I3S paths |
| Sparta — Calfkiller2164621SW, point cloud | esri-pointclouds-intensity | 8.9 | 0.34 | 2.8 |  | I3S paths |
| Monterey — Calfkiller2164645SW, point cloud | esri-pointclouds-intensity | 8.9 | 0.34 | 2.8 |  | I3S paths |
| Monterey — Calfkiller2178645NW, point cloud | esri-pointclouds-intensity | 8.8 | 0.34 | 2.8 |  | I3S paths |
| Monterey — Calfkiller2164629SW, point cloud | esri-pointclouds-intensity | 8.8 | 0.34 | 2.8 |  | I3S paths |
| Monterey — Calfkiller2164637NE, point cloud | esri-pointclouds-intensity | 8.6 | 0.34 | 2.8 |  | I3S paths |
| Kuldīga — 3D LGIA LiDAR (c4122-41-11) | esri-pointclouds-intensity | 8.6 | 0.34 | 6.3 |  | I3S paths |
| Monterey — Calfkiller2164637SE, point cloud | esri-pointclouds-intensity | 8.6 | 0.34 | 2.8 |  | I3S paths |
| Christchurch — Christchurch City Center LiDAR 2018 | vendor-scans | 8.5 | 0.34 | 19.8 | 2018 | I3S paths |
| Vilagarcía de Arousa — Lidar IR VilaGarcia ETRS | esri-pointclouds | 8.3 | 0.35 | 25.8 |  | I3S paths |
| Redlands Lidar 2018 USGS colorized with NAIP | vendor-scans | 8.3 | 0.35 | 222.0 | 2018 | I3S paths |
| Colorized_DowntownMemphis2024 | vendor-scans | 8.2 | 0.35 | 43.1 | 2024 | I3S paths |
| Central Highlands — scenelayermerged, point cloud | esri-pointclouds-intensity | 8.2 | 0.35 | 328.4 |  | I3S paths |
| Monterey — Calfkiller2164637NW, point cloud | esri-pointclouds-intensity | 8.2 | 0.35 | 2.8 |  | I3S paths |
| Church Creek — DO LiDARColorized3 | vendor-scans | 8.2 | 0.35 | 13.0 |  | I3S paths |
| Cuatro Vientos Lidar (colour point cloud) | pointclouds-world | 8.2 | 0.35 | 12.8 |  | I3S paths |
| Monterey — Calfkiller2164613NW, point cloud | esri-pointclouds-intensity | 8.1 | 0.35 | 2.8 |  | I3S paths |
| Helena — Part 1 Zoning Audit - Lidar Point Cloud (USGS 2022) | esri-pointclouds-intensity | 7.9 | 0.36 | 1458.2 | 2022 | I3S paths |
| Rīga LiDAR point cloud 2022 with RGB (classified layers) | pointclouds-world | 7.9 | 0.36 | 348.8 | 2022 | I3S paths |
| Kraków — zielen 2021, point cloud | esri-pointclouds | 7.9 | 0.36 | 620.7 | 2021 | I3S paths |
| Cookeville — SpringCreek2150685SW, point cloud | esri-pointclouds-intensity | 7.8 | 0.36 | 2.8 |  | I3S paths |
| Cardiff — Cardiff LiDAR Scene | esri-pointclouds-intensity | 7.8 | 0.36 | 37.2 |  | I3S paths |
| Jõhvi linn — Jõhvi punktipilv | esri-pointclouds | 7.8 | 0.36 | 18.9 |  | I3S paths |
| Hod HaSharon colour LiDAR point cloud | vendor-scans | 7.8 | 0.36 | 44.6 |  | I3S paths |
| Sonoma County 2013 lidar — NOAA Digital Coast colour EPT | pointclouds-world | 7.8 | 0.36 | 7725.4 | 2013 | EPT points / footprint |
| LIDAR 3ª Cobertura | esri-pointclouds | 7.7 | 0.36 | 27.5 |  | I3S paths |
| Yucaipa — USGS LPC CA SoCal Wildfires 2018 LAScolorSubset, point cloud | vendor-scans | 7.7 | 0.36 | 69.9 | 2018 | I3S paths |
| AltonILAreaLidar2014 | vendor-scans | 7.7 | 0.36 | 187.4 | 2014 | I3S paths |
| BaconRidgeColorLAS | pointclouds-world | 7.6 | 0.36 | 26.9 |  | I3S paths |
| Point cloud Canterbury (Beta) | restricted-meshes | 7.6 | 0.36 | 6.5 | 2018 | I3S paths |
| Charleston — Charleston LAS Colorized | esri-pointclouds | 7.6 | 0.36 | 135.5 |  | I3S paths |
| Birmingham_LAS_Colorized | vendor-scans | 7.5 | 0.36 | 283.2 |  | I3S paths |
| Narva-Jõesuu — Narva-Jõesuu punktipilv | esri-pointclouds | 7.4 | 0.37 | 20.7 |  | I3S paths |
| Oakland — AlamedaCounty SceneLayer, point cloud | vendor-scans | 7.4 | 0.37 | 9.8 |  | I3S paths |
| Wakatipu 2021 LiDAR point cloud (Queenstown) | pointclouds-world | 7.4 | 0.37 | 186.8 | 2021 | I3S paths |
| Indianapolis — SampleLidarIndianapolisMarionCO | vendor-scans | 7.3 | 0.37 | 28.9 |  | I3S paths |
| good-3D DSM point cloud 2018 (Tokyo area), Aero Asahi / Aero Toyota | pointclouds-world | 7.2 | 0.37 | 885.2 | 2018 | 3D Tiles, 4 paths (REPLACE/ADD) |
| Norfolk — Norfolk Point Cloud version 2 | vendor-scans | 7.2 | 0.37 | 9.0 |  | I3S paths |
| Saitama — 本庄県土整備事務所管内, point cloud | esri-pointclouds | 7.1 | 0.38 | 252.6 |  | I3S paths |
| Norfolk_VA_2013_Lidar_Colorized | vendor-scans | 7.0 | 0.38 | 101.7 | 2013 | I3S paths |
| Fort Collins — FtCollins LAS | esri-pointclouds-intensity | 6.9 | 0.38 | 19.1 |  | I3S paths |
| TampaPalms2011_fl2011_SWFWMD_hillsborough_J1270553tR0_C0_colorized_las | pointclouds-world | 6.9 | 0.38 | 26.1 | 2011 | I3S paths |
| Biloxi — harrison subset, point cloud | esri-pointclouds-intensity | 6.7 | 0.39 | 12.2 |  | I3S paths |
| Baltimore — BaltCity Colorized, point cloud | vendor-scans | 6.6 | 0.39 | 9.2 |  | I3S paths |
| Monterey — Calfkiller2164645SE, point cloud | esri-pointclouds-intensity | 6.5 | 0.39 | 2.8 |  | I3S paths |
| LittleRock2016ColorNAIP2021 | vendor-scans | 6.5 | 0.39 | 494.6 | 2016 | I3S paths |
| kupittaa_keskusta_karsittu_las (colour point cloud) | pointclouds-world | 6.5 | 0.39 | 3.6 |  | I3S paths |
| Portland, Oregon, lidar 2014 | world-sampler | 6.3 | 0.40 | 10171.4 | 2014 | EPT points / footprint |
| LASfromSLPKRaymoreMOColorNAIP | vendor-scans | 6.2 | 0.40 | 55.7 |  | I3S paths |
| Norfolk Region Lidar 2013 | pointclouds-world | 6.2 | 0.40 | 374.1 | 2013 | I3S paths |
| Greater Sudbury / Grand Sudbury — LiDAR Water | esri-pointclouds-intensity | 6.1 | 0.40 | 137.7 |  | I3S paths |
| Saitama — 熊谷県土整備事務所管内, point cloud | esri-pointclouds | 6.0 | 0.41 | 475.6 |  | I3S paths |
| San Francisco — SanFran Area2 SceneLayer, point cloud | vendor-scans | 6.0 | 0.41 | 7.3 |  | I3S paths |
| MNS_las_Ortho_2021_CAC (colour point cloud) | pointclouds-world | 5.9 | 0.41 | 1962.3 | 2021 | I3S paths |
| Kansas City — KCMO LAS Dataset | esri-pointclouds-intensity | 5.8 | 0.41 | 33.2 |  | I3S paths |
| Gulfport — Harrison County MS LiDAR | esri-pointclouds-intensity | 5.8 | 0.42 | 1774.1 |  | I3S paths |
| Cookeville — SpringCreek2136685SE, point cloud | esri-pointclouds-intensity | 5.7 | 0.42 | 2.8 |  | I3S paths |
| Mc Henry — GA Colorized LAS | vendor-scans | 5.7 | 0.42 | 9.0 |  | I3S paths |
| Kiviõli — Kiviõli punktipilv | esri-pointclouds | 5.6 | 0.42 | 24.7 |  | I3S paths |
| Boston — Boston LAS | esri-pointclouds-intensity | 5.6 | 0.42 | 9.3 |  | I3S paths |
| JeffCity Post Tornado 2019 Lidar Point Cloud CommunityMaps | pointclouds-world | 5.6 | 0.42 | 206.3 | 2019 | I3S paths |
| Greenville — QL2 LiDAR Greenville Winterville ETJ | esri-pointclouds-intensity | 5.5 | 0.43 | 268.9 |  | I3S paths |
| Richmond_Colorized_ML_LAS | vendor-scans | 5.5 | 0.43 | 164.5 |  | I3S paths |
| Oregon 2012 West Metro lidar (Portland west) — NOAA Digital Coast colour EPT | pointclouds-world | 5.4 | 0.43 | 699.6 | 2012 | EPT points / footprint |
| Heidelberg Altstadt colour aerial point cloud (LGL survey) | pointclouds-world | 5.4 | 0.43 | 4.1 |  | 3D Tiles, 4 paths (ADD) |
| Gulfport — HarrisonCnt colorLAS, point cloud | esri-pointclouds | 5.4 | 0.43 | 1782.7 |  | I3S paths |
| Brøndby Strand — 3D Brøndby Strand med vegetation minus de fem højhuse, point cl | esri-pointclouds-intensity | 5.4 | 0.43 | 9.1 |  | I3S paths |
| Charleston — Charleston LiDAR | restricted-meshes | 5.3 | 0.43 | 38.5 |  | I3S node pages, 8 paths (ft) |
| Eurometropole de Strasbourg LiDAR 2008 colour point cloud (Potree 2) | pointclouds-world | 5.3 | 0.43 | 637.2 | 2008 | Potree 2 points / footprint |
| Fort Pierce — 2014 Colorized Lidar | esri-pointclouds | 5.3 | 0.44 | 1946.2 | 2014 | I3S paths |
| Glasgow — Glasgow Hillhead 3d point cloud | esri-pointclouds-intensity | 5.2 | 0.44 | 4.1 |  | I3S paths |
| Saint Charles — City of StCharles LIdar 2020 | vendor-scans | 5.1 | 0.44 | 126.5 | 2020 | I3S paths |
| Püssi linn — Püssi punktipilv | esri-pointclouds | 5.0 | 0.45 | 8.4 |  | I3S paths |
| Norfolk_Colorized_LAS | vendor-scans | 5.0 | 0.45 | 537.0 |  | I3S paths |
| 飯能県土整備事務所管内, point cloud | esri-pointclouds | 4.8 | 0.46 | 601.5 |  | I3S paths |
| Fort Wayne — FortWayneIAPartialLidar | vendor-scans | 4.8 | 0.46 | 29.0 |  | I3S paths |
| Mcallen — hidalgo lasd | esri-pointclouds-intensity | 4.8 | 0.46 | 35.6 |  | I3S paths |
| 3DEP LiDAR Colorized 2013 | pointclouds-world | 4.7 | 0.46 | 9.5 | 2021 | I3S paths |
| Warrenton — Warrenton Classified Lidar | esri-pointclouds-intensity | 4.7 | 0.46 | 38.6 |  | I3S paths |
| Savannah — Savannah LAS 2022 | esri-pointclouds-intensity | 4.6 | 0.46 | 128.9 | 2022 | I3S paths |
| Monterey — EastForkObey2192661SE, point cloud | esri-pointclouds-intensity | 4.6 | 0.46 | 2.8 |  | I3S paths |
| Honolulu — oahu usgs lidar | esri-pointclouds-intensity | 4.6 | 0.47 | 9.3 |  | I3S paths |
| Evansville — EvansvilleINLidar | vendor-scans | 4.6 | 0.47 | 14.5 |  | I3S paths |
| StLouis_Dec2016_Lidar_Colorizednew | vendor-scans | 4.4 | 0.48 | 321.9 | 2016 | I3S paths |
| South Padre Island — South Padre Island Lidar | vendor-scans | 4.4 | 0.48 | 65.6 |  | I3S paths |
| Vancleave — Jackson County MS LiDAR | esri-pointclouds-intensity | 4.4 | 0.48 | 2127.9 |  | I3S paths |
| Kraków — LIDAR ZIELEN | esri-pointclouds | 4.3 | 0.48 | 415.1 |  | I3S paths |
| Steinfurt — Kreis Steinfurt 3dm 1, point cloud | esri-pointclouds-intensity | 4.2 | 0.49 | 445.9 |  | I3S paths |
| Denver — Denver LidarPointCloud DRCOG 2020 | vendor-scans | 4.1 | 0.49 | 251.4 | 2020 | I3S paths |
| Flintstone — AL LiDARColorized WM | vendor-scans | 4.1 | 0.49 | 22.4 |  | I3S paths |
| Point cloud Auckland - Demo | restricted-meshes | 4.1 | 0.49 | 35.6 | 2018 | I3S paths |
| Redlands LiDAR Colorized | vendor-scans | 4.0 | 0.50 | 193.2 |  | I3S paths |
| Brooklyn — Brooklyn LAS | esri-pointclouds-intensity | 4.0 | 0.50 | 14.2 |  | I3S paths |
| Indianapolis — IndyElevation, point cloud | esri-pointclouds-intensity | 3.9 | 0.50 | 9.5 |  | I3S paths |
| Rocky Mount — RM CityLimit LasD Step2 lasd | esri-pointclouds-intensity | 3.9 | 0.51 | 227.4 |  | I3S paths |
| Porvoo — LAS MML 0,5 p points (3.4.2008) (colour point cloud) | pointclouds-world | 3.8 | 0.51 | 5.6 | 2022 | I3S paths |
| Cergy — Cergy Lidar | esri-pointclouds | 3.8 | 0.51 | 4.0 |  | I3S paths |
| MilwaukeeCountyDowntownLidarColor | vendor-scans | 3.8 | 0.51 | 82.6 |  | I3S paths |
| Birmingham — JeffersonCountyALLidar | vendor-scans | 3.8 | 0.52 | 24.9 |  | I3S paths |
| Lebanon — Map 3D, point cloud | esri-pointclouds-intensity | 3.7 | 0.52 | 10.9 |  | I3S paths |
| London — London Point Cloud Scene Layer Package | esri-pointclouds-intensity | 3.6 | 0.53 | 26.0 |  | I3S paths |
| Ibbenbüren — Kreis Steinfurt 3dm 3, point cloud | esri-pointclouds-intensity | 3.6 | 0.53 | 492.5 |  | I3S paths |
| Topeka — TopekaSampleLidar2015 | vendor-scans | 3.6 | 0.53 | 26.2 | 2015 | I3S paths |
| Atlanta — DoravilleSceneLayerPackage, point cloud | esri-pointclouds-intensity | 3.5 | 0.54 | 15.9 |  | I3S paths |
| Sollentuna — Scen, point cloud | esri-pointclouds-intensity | 3.5 | 0.54 | 6.4 |  | I3S paths |
| Stockholm — Scen, point cloud | esri-pointclouds-intensity | 3.5 | 0.54 | 6.5 |  | I3S paths |
| Liverpool — LiverpoolPoints EM, point cloud | vendor-scans | 3.5 | 0.54 | 36.6 |  | I3S paths |
| Seattle — SeattleCityPointCloud | esri-pointclouds-intensity | 3.5 | 0.54 | 308.1 |  | I3S paths |
| Westerkappeln — Kreis Steinfurt 3dm 4, point cloud | esri-pointclouds-intensity | 3.3 | 0.55 | 418.5 |  | I3S paths |
| LiDAR Colored Lewisville TX | pointclouds-world | 3.2 | 0.56 | 177.1 |  | I3S paths |
| Harpers Ferry — HF Colorized, point cloud | vendor-scans | 3.2 | 0.56 | 4.7 |  | I3S paths |
| Österåker — LM NNH Skaren, point cloud | esri-pointclouds-intensity | 3.2 | 0.56 | 26.3 |  | I3S paths |
| Whitesburg — LeafOff2019 Colorized, point cloud | esri-pointclouds | 3.2 | 0.56 | 220.7 | 2019 | I3S paths |
| Stockholm — Scen, point cloud | esri-pointclouds-intensity | 3.2 | 0.56 | 6.5 |  | I3S paths |
| milano_LasDataset_2024_WSL1 (colour point cloud) | pointclouds-world | 3.2 | 0.56 | 227.1 | 2024 | I3S paths |
| Helena — HelenaMT lidar 2012 | vendor-scans | 3.1 | 0.56 | 28.1 | 2012 | I3S paths |
| St Andrews LiDAR | vendor-scans | 3.1 | 0.56 | 52.5 |  | I3S paths |
| Bristol_PointCloud_V2_WSL1 (colour point cloud) | pointclouds-world | 3.1 | 0.57 | 10.3 |  | I3S paths |
| Sundbyberg — Scen, point cloud | esri-pointclouds-intensity | 3.1 | 0.57 | 6.5 |  | I3S paths |
| Bristol — Bristol LiDAR Scene | vendor-scans | 3.1 | 0.57 | 25.8 |  | I3S paths |
| Emsdetten — Kreis Steinfurt 3dm 2, point cloud | esri-pointclouds-intensity | 3.1 | 0.57 | 597.5 |  | I3S paths |
| Branson — Branson Lidar NAIP Imagery | vendor-scans | 3.0 | 0.58 | 4.0 |  | I3S paths |
| Givors — Givors Las clip lasd | esri-pointclouds | 3.0 | 0.58 | 5.3 |  | I3S paths |
| Northampton — SP6060 P 10721 20181204 20181204 zlas, point cloud | vendor-scans | 2.9 | 0.58 | 25.7 |  | I3S paths |
| San Diego — USGS PC SanDiego lownoise v2, point cloud | esri-pointclouds-intensity | 2.9 | 0.58 | 99.9 |  | I3S paths |
| Kista — Scen, point cloud | esri-pointclouds-intensity | 2.9 | 0.59 | 6.5 |  | I3S paths |
| Montréal — outremont 2015 arbre, point cloud | esri-pointclouds | 2.9 | 0.59 | 5.9 | 2015 | I3S paths |
| Mobile — Mobile LAS | esri-pointclouds-intensity | 2.8 | 0.59 | 21.0 |  | I3S paths |
| Smooth Rock Falls — Building, point cloud | esri-pointclouds-intensity | 2.8 | 0.59 | 9.6 |  | I3S paths |
| Rugby — SP5575 P 10722 20181130 20181204 zlas, point cloud | vendor-scans | 2.8 | 0.60 | 25.9 |  | I3S paths |
| Vercator_IOW_23_classification_export (colour point cloud) | pointclouds-world | 2.8 | 0.60 | 52.4 |  | I3S paths |
| IOW_23 (colour point cloud) | pointclouds-world | 2.8 | 0.60 | 669.5 |  | I3S paths |
| Paris — LAS Paris 15 lasd | esri-pointclouds-intensity | 2.8 | 0.60 | 20.9 |  | I3S paths |
| Florence — Lidar Collection Lauderdale Colbert | vendor-scans | 2.8 | 0.60 | 881.3 |  | I3S paths |
| Morgantown — SLPK morgantown LAZ, point cloud | vendor-scans | 2.7 | 0.61 | 7.0 |  | I3S paths |
| Princeville — LiDAR Point Cloud | esri-pointclouds-intensity | 2.6 | 0.62 | 15.0 |  | I3S paths |
| Tromsø trees colour point cloud 2019 | restricted-meshes | 2.6 | 0.62 | 61.0 | 2019 | I3S paths |
| Solna — Scen, point cloud | esri-pointclouds-intensity | 2.6 | 0.62 | 6.5 |  | I3S paths |
| Bedford — TL0030 P 10754 20200306 20200316 zlas, point cloud | vendor-scans | 2.5 | 0.63 | 25.8 |  | I3S paths |
| Cambridge — PointCloudSceneLayerContent | esri-pointclouds-intensity | 2.5 | 0.64 | 41.3 |  | I3S paths |
| Luton — TL0525 P 10754 20200306 20200316 zlas, point cloud | vendor-scans | 2.5 | 0.64 | 25.7 |  | I3S paths |
| Alburnett — Colorized Lidar Linn County 2014 | vendor-scans | 2.4 | 0.64 | 1746.6 | 2014 | I3S paths |
| Leighton Buzzard — SP9025 P 10737 20201215 20210117 zlas, point cloud | vendor-scans | 2.4 | 0.64 | 25.9 |  | I3S paths |
| Tarnów ALS 2023 colour point cloud (Potree, ObliView) | pointclouds-world | 2.4 | 0.65 | 184.6 | 2023 | Potree 1 cloud.js points / footprint |
| Grimes — Grimes3DLidar2008 | vendor-scans | 2.4 | 0.65 | 12.6 | 2008 | I3S paths |
| Toab — HU31SE scene, point cloud | esri-pointclouds-intensity | 2.3 | 0.65 | 23.1 |  | I3S paths |
| Leichlingen — LAS Daten | esri-pointclouds-intensity | 2.1 | 0.69 | 6.3 |  | I3S paths |
| Mill Valley — CA GoldenGate 2010, point cloud | vendor-scans | 2.1 | 0.69 | 3164.9 | 2010 | I3S paths |
| Liverpool — Liverpool SceneLayer Ed, point cloud | vendor-scans | 2.1 | 0.69 | 4.9 |  | I3S paths |
| Mayfield — Mayfield Subset Colorized LAS | vendor-scans | 2.1 | 0.70 | 28.9 |  | I3S paths |
| Kerrville — VLA 3D, point cloud | esri-pointclouds-intensity | 2.0 | 0.70 | 99.1 |  | I3S paths |
| 秩父県土整備事務所管内, point cloud | esri-pointclouds | 2.0 | 0.71 | 1033.2 |  | I3S paths |
| The Colony — LwsLidar lasd | esri-pointclouds-intensity | 2.0 | 0.72 | 141.8 |  | I3S paths |
| Harpursville — Colesville Town Demo, point cloud | esri-pointclouds-intensity | 1.9 | 0.72 | 220.6 |  | I3S paths |
| ColorizedBlgsRoundRock | vendor-scans | 1.9 | 0.72 | 239.6 |  | I3S paths |
| Zarautz — NubePuntosZarautz | esri-pointclouds | 1.9 | 0.73 | 9.4 |  | I3S paths |
| Steelville — SteelvilleLASColorizedFromEPT USGS Service, point cloud | vendor-scans | 1.7 | 0.77 | 10.1 |  | I3S paths |
| Helena Valley Northeast — 2012 LewisClarkCounty Helena Lidar selected | vendor-scans | 1.6 | 0.80 | 59.1 | 2012 | I3S paths |
| Järvenpää — Korkea kasvillisuus2024 LasDataset lasd edit | esri-pointclouds | 1.6 | 0.80 | 44.3 | 2024 | I3S paths |
| Tromsø — Trær, point cloud | restricted-meshes | 1.4 | 0.83 | 483.2 |  | I3S paths |
| NubePuntos_Azca (colour point cloud) | pointclouds-world | 1.4 | 0.84 | 11.4 |  | I3S paths |
| Toledo — Cloud Point, point cloud | esri-pointclouds | 1.4 | 0.84 | 366.4 |  | I3S paths |
| Blackfalds — Blackfalds LiDAR 2026 | esri-pointclouds-intensity | 1.4 | 0.85 | 24.4 | 2026 | I3S paths |
| LIDAR 2ª Cobertura | esri-pointclouds | 1.4 | 0.86 | 37.7 |  | I3S paths |
| Baltimore — MD Baltimore 2008 LasDataset, point cloud | esri-pointclouds-intensity | 1.3 | 0.86 | 10.7 | 2008 | I3S paths |
| MADRID_LiDAR (colour point cloud) | pointclouds-world | 1.2 | 0.91 | 970.4 |  | I3S paths |
| Girona — GIRONA LiDAR | vendor-scans | 1.2 | 0.91 | 89.1 |  | I3S paths |
| BARCELONA_LiDAR (colour point cloud) | pointclouds-world | 1.2 | 0.92 | 198.9 |  | I3S paths |
| Vantaa — LAS scene PKS | esri-pointclouds-intensity | 1.1 | 0.94 | 852.9 |  | I3S paths |
| LASDataset_Viladecans_lasd (colour point cloud) | pointclouds-world | 1.1 | 0.94 | 25.2 |  | I3S paths |
| Hvaler — Hvaler 3D trær v2, point cloud | esri-pointclouds | 1.1 | 0.96 | 173.4 |  | I3S paths |
| Auckland — CL3 BB32 2016 1000 2736 LasD lasd | esri-pointclouds-intensity | 1.1 | 0.96 | 131.3 | 2016 | I3S paths |
| Fairfield — LasColor, point cloud | esri-pointclouds | 1.1 | 0.97 | 608.5 |  | I3S paths |
| Queenstown — qtowm all lidar color | vendor-scans | 1.0 | 0.98 | 6.8 |  | I3S paths |
| Helsinki — Suutarila skene, point cloud | esri-pointclouds-intensity | 1.0 | 0.98 | 9.8 |  | I3S paths |
| Naperville — LiDAR All Points | esri-pointclouds | 1.0 | 0.98 | 3.6 |  | I3S paths |
| Johns Creek — NAIPLASTrees, point cloud | esri-pointclouds | 1.0 | 1.00 | 98.8 |  | I3S paths |
| Bilbao — BILBAO LiDAR | vendor-scans | 1.0 | 1.01 | 95.6 |  | I3S paths |
| Mc Gregor — PointCloud | esri-pointclouds-intensity | 0.9 | 1.03 | 4.2 |  | I3S paths |
| Christchurch — Chch2019 quickbuilding, point cloud | esri-pointclouds-intensity | 0.9 | 1.05 | 147.7 | 2019 | I3S paths |
| Clibberswick — HU31NWscene, point cloud | esri-pointclouds-intensity | 0.9 | 1.05 | 3.0 |  | I3S paths |
| Hutchinson Island South — 2019 Coastal Lidar | esri-pointclouds | 0.9 | 1.06 | 542.6 | 2019 | I3S paths |
| NAIP Colorized JohnsCreek | vendor-scans | 0.8 | 1.11 | 156.7 |  | I3S paths |
| Yellowhead County — Group 16 Surface Model, point cloud | esri-pointclouds | 0.8 | 1.12 | 148.5 |  | I3S paths |
| Toledo_lasd (colour point cloud) | pointclouds-world | 0.7 | 1.20 | 16.6 |  | I3S paths |
| Rochester — Rochester LPC, point cloud | vendor-scans | 0.7 | 1.21 | 72.8 |  | I3S paths |
| Nube puntos Lidar 2015 (colour point cloud) | pointclouds-world | 0.6 | 1.27 | 334.1 | 2015 | I3S paths |
| Eurometropole de Strasbourg LiDAR 2004 colour point cloud (Potree 2) | pointclouds-world | 0.6 | 1.27 | 561.3 | 2004 | Potree 2 points / footprint |
| Rīga — gaisvadi kopa, point cloud | esri-pointclouds | 0.6 | 1.28 | 144.0 |  | I3S paths |
| Mammoth Lakes — ASO Lidar | vendor-scans | 0.6 | 1.30 | 463.9 |  | I3S paths |
| Baden — LAS LiDAR Gebaeude over68dB lasd | esri-pointclouds-intensity | 0.6 | 1.33 | 21.5 |  | I3S paths |
| Saint Louis — LAS USGS LPC MO Saint Louis Lidar 2017 B17colorRoof | vendor-scans | 0.4 | 1.49 | 9.3 | 2017 | I3S paths |
| Baden — LAS LiDAR Gebaeude over65dB lasd | esri-pointclouds-intensity | 0.3 | 1.70 | 25.4 |  | I3S paths |
| Badajoz_LasDataset (colour point cloud) | pointclouds-world | 0.3 | 1.91 | 277.3 |  | I3S paths |
| Launceston — Launceston LiDAR las 2013 1 | esri-pointclouds-intensity | 0.3 | 1.97 | 16.5 | 2013 | I3S paths |
| La Serrada — LasDataScene, point cloud | esri-pointclouds | 0.2 | 2.26 | 85.6 |  | I3S paths |
| Gdańsk — wysoka roslinnosc las | esri-pointclouds | 0.2 | 2.39 | 88.1 |  | I3S paths |
| Barcelona — Barcelona Lidar | esri-pointclouds-intensity | 0.2 | 2.43 | 155.8 |  | I3S paths |
| Seward — Nebraska LIDAR | esri-pointclouds-intensity | 0.0 | 4.67 | 1493.1 |  | I3S paths |
| Vilnius — TriuksmasPramones, point cloud | esri-pointclouds | 0.0 | 4.77 | 93.6 |  | I3S paths |
| Vilnius — TriuksmasOroUosto, point cloud | esri-pointclouds | 0.0 | 4.81 | 61.3 |  | I3S paths |
| Stockholm — K14 leq dygn tag vag las | esri-pointclouds-intensity | 0.0 | 6.29 | 327.6 |  | I3S paths |
| 江戸川区（LP点群） — colour aerial point cloud | japan-pointclouds | – | – | 61.1 |  | no tileset |
| 御前崎市（LP点群） — colour aerial point cloud | japan-pointclouds | – | – | 89.3 |  | no tileset |
| 菊川市（LP点群） — colour aerial point cloud | japan-pointclouds | – | – | 118.4 |  | no tileset |
| 牧之原市（LP点群） — colour aerial point cloud | japan-pointclouds | – | – | 146.4 |  | no tileset |
| 浜松市（LP点群） — colour aerial point cloud | japan-pointclouds | – | – | 1801.1 |  | not measured: the bucket does not serve its deeper tiles |
| Poznań county ALS 2021 colour point cloud (Potree, MGGP ObliView) | pointclouds-world | – | – | 4929.2 | 2021 | no count |
| VM3D - Public - LIDAR July 2023 - Complete | pointclouds-world | – | – | 80.8 | 2025 | not a point cloud |
| Sopot ALS 2020 colour point cloud (Potree, ObliView) | pointclouds-world | – | – | 40.3 | 2020 | no count |
| Sopot ALS 2022 colour point cloud (Potree, ObliView) | pointclouds-world | – | – | 40.3 | 2022 | no count |
| Sopot ALS 2024 colour point cloud (Potree, ObliView) | pointclouds-world | – | – | 28.7 | 2024 | no count |

</details>
