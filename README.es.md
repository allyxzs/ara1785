# ARA 1785 — Explorador de los Juegos Olímpicos

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="96" alt="ARA 1785 logo">

> Cinco anillos, una línea de tiempo: ediciones, ciudades sede y deportes de los Juegos.

## Qué hace

Explora un atlas interno de ediciones olímpicas de Atenas 1896 a Los Ángeles 2028. Filtra por periodo y temporada para ver ciudades sede, número aproximado de deportes, equilibrio verano/invierno y cómo creció el programa, incluidos Río 2016 y París 2024.

![print](assets/print.png)

![grafico](assets/grafico.svg)

## Demo (sin conexión, determinista)

```console
$ ./bin/ara1785 demo
ARA 1785 Five rings, one timeline: editions, host cities and sports across the Games.
Editions: 28
Summer: 23
Winter: 5
Avg sports ≈: 20.0
- 1896 Athens (summer) — ~9 sports
- 1900 Paris (summer) — ~19 sports
- 1912 Stockholm (summer) — ~14 sports
- 1924 Paris (summer) — ~17 sports
- 1924 Chamonix (winter) — ~6 sports
- 1936 Berlin (summer) — ~19 sports
- 1948 London (summer) — ~17 sports
- 1960 Rome (summer) — ~17 sports
- 1964 Tokyo (summer) — ~19 sports
- 1968 Mexico City (summer) — ~18 sports
- 1972 Munich (summer) — ~21 sports
- 1980 Moscow (summer) — ~21 sports
- 1984 Los Angeles (summer) — ~21 sports
- 1988 Seoul (summer) — ~23 sports
- 1992 Barcelona (summer) — ~25 sports
- 1994 Lillehammer (winter) — ~6 sports
- 1996 Atlanta (summer) — ~26 sports
- 2000 Sydney (summer) — ~28 sports
- 2004 Athens (summer) — ~28 sports
- 2008 Beijing (summer) — ~28 sports
- 2012 London (summer) — ~26 sports
- 2014 Sochi (winter) — ~7 sports
- 2016 Rio de Janeiro (summer) — ~28 sports
- 2020 Tokyo (held 2021) (summer) — ~33 sports
- 2022 Beijing (winter) — ~7 sports
- 2024 Paris (summer) — ~32 sports
- 2026 Milano Cortina (winter) — ~8 sports
- 2028 Los Angeles (summer) — ~36 sports
* The programme grew from 9 sports in 1896 to about 32 in Paris 2024.
* Editions after 2024 in this atlas are planned future Games.
```

## Cómo ejecutarlo

```console
./bin/ara1785 serve        # http://127.0.0.1:17850
./bin/ara1785 explore exemplo/jogos.json
./bin/ara1785 grafico assets/grafico.svg
make check
```

Solo local: el servidor escucha en `127.0.0.1:17850`. Sin red, sin telemetría, sin dependencias: solo biblioteca estándar de TypeScript. La interfaz web es trilingüe completa (selector EN/PT/ES, preferencia guardada en el navegador, inglés por defecto).

## API

`GET /api/health` → `{"ok":true,"agente":"ara1785","porta":17850}` · `GET /api/demo` · `POST /api/explore` with the example JSON.

## Pruebas

`make check` ejecuta las pruebas (incluida la cobertura trilingüe de UI/READMEs), regenera el gráfico y lo compara byte a byte, y ejecuta la demo más el comando principal con el ejemplo incluido.

## Privacidad

Todo corre en tu máquina. Tus datos nunca salen de `127.0.0.1`; la única preferencia guardada es el idioma de la interfaz en localStorage.

## Límites honestos

Atlas resumido, no es registro oficial del COI: los conteos de deportes son aproximados, las ediciones canceladas (1916, 1940, 1944) se omiten, Tokio 2020 fue en 2021 y las ediciones futuras son planificadas. Sin medallero.

## Licencia

MIT © 2026 allyxzs
