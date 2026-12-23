# koulukyyti-docs

Koulukyyti-sovelluksen ohjeet. Sovellus hakee ne tästä reposta, joten ohjeita voi päivittää ilman sovelluksen päivitystä.

## Haarat

- `main`: tuotannon ohjeet. **Muutos näkyy käyttäjille heti.**
- `dev`: kehitysversion ohjeet. Tee tänne ohjeet näkymistä, jotka eivät ole vielä tuotannossa, ja yhdistä ne `main`-haaraan julkaisun yhteydessä. Sovelluksen kehitysversio lukee tätä haaraa vasta, kun tuki on lisätty siihen.

## Tiedostot

- Polku on `<kieli>/<tunnus>.md`, esimerkiksi `fi/_0001.md`. Älä siirrä tai nimeä tiedostoja uudelleen, koska asennetut sovellukset hakevat ne näillä nimillä.
- Roolin oma versio on `<tunnus>-<versio>.md`, esimerkiksi `_0002-readonly.md` niille, jotka eivät voi muokata sopimuksia.
- `guides.json` luettelee ohjeet, joita sovellus käyttää. Lisää uusi ohje myös sinne. Kohdassa `knownMissing` ovat puutteet, joista tarkistus vain varoittaa.
- Kielet ovat suomi (`fi`), englanti (`en`) ja ruotsi (`sv`).

## Tarkistus

GitHub tarkistaa jokaisesta pull requestista, että ohjeet löytyvät kaikilla kielillä. Saman voi ajaa itse:

```bash
node scripts/check-guides.mjs
```
