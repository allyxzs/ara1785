# ARA 1785 — Olympic Games Explorer

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="96" alt="ARA 1785 logo">

> Five rings, one timeline: editions, host cities and sports across the Games.

## What it does

Explores a built-in atlas of Olympic editions from Athens 1896 to Los Angeles 2028. Filter by year range and season to see host cities, approximate sports counts, summer/winter balance and how the programme grew — Rio 2016 and Paris 2024 included.

![print](assets/print.png)

![grafico](assets/grafico.svg)

## Demo (offline, deterministic)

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

## Run it

```console
./bin/ara1785 serve        # http://127.0.0.1:17850
./bin/ara1785 explore exemplo/jogos.json
./bin/ara1785 grafico assets/grafico.svg
make check
```

Local only: the server binds to `127.0.0.1:17850`. No network calls, no telemetry, no dependencies — TypeScript standard library only. The web UI is fully trilingual (EN/PT/ES selector, preference saved in your browser, English by default).

## API

`GET /api/health` → `{"ok":true,"agente":"ara1785","porta":17850}` · `GET /api/demo` · `POST /api/explore` with the example JSON.

## Tests

`make check` runs the test suite (including trilingual UI/README coverage), regenerates the chart and diffs it byte-for-byte, and runs the demo plus the main command on the bundled example.

## Privacy

Everything runs on your machine. Your data never leaves `127.0.0.1`; the only stored preference is the UI language in localStorage.

## Honest limits

Summary atlas, not an official IOC record: sports counts are approximate, cancelled editions (1916, 1940, 1944) are omitted, Tokyo 2020 was held in 2021, and future editions are planned, not held. No medal tables.

## License

MIT © 2026 allyxzs
