# ARA 1785 — Explorador dos Jogos Olímpicos

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="96" alt="ARA 1785 logo">

> Cinco anéis, uma linha do tempo: edições, cidades-sede e modalidades dos Jogos.

## O que faz

Explora um atlas interno de edições olímpicas de Atenas 1896 a Los Angeles 2028. Filtre por período e estação para ver cidades-sede, número aproximado de modalidades, equilíbrio verão/inverno e como o programa cresceu — incluindo Rio 2016 e Paris 2024.

![print](assets/print.png)

![grafico](assets/grafico.svg)

## Demo (offline, determinística)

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

## Como rodar

```console
./bin/ara1785 serve        # http://127.0.0.1:17850
./bin/ara1785 explore exemplo/jogos.json
./bin/ara1785 grafico assets/grafico.svg
make check
```

Só local: o servidor escuta em `127.0.0.1:17850`. Sem rede, sem telemetria, sem dependências — só biblioteca padrão de TypeScript. A interface web é trilíngue completa (seletor EN/PT/ES, preferência salva no navegador, inglês padrão).

## API

`GET /api/health` → `{"ok":true,"agente":"ara1785","porta":17850}` · `GET /api/demo` · `POST /api/explore` with the example JSON.

## Testes

`make check` roda os testes (incluindo cobertura trilíngue de UI/READMEs), regenera o gráfico e compara byte a byte, e roda a demo mais o comando principal no exemplo incluído.

## Privacidade

Tudo roda na sua máquina. Seus dados nunca saem de `127.0.0.1`; a única preferência guardada é o idioma da interface no localStorage.

## Limites honestos

Atlas resumido, não é registro oficial do COI: contagens de modalidades são aproximadas, edições canceladas (1916, 1940, 1944) ficam fora, Tóquio 2020 foi em 2021 e edições futuras são planejadas. Sem quadro de medalhas.

## Licença

MIT © 2026 allyxzs
