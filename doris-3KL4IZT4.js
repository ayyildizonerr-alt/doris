import {
  classify,
  guard,
  photoLevel,
  photoRegions,
  scanSequence
} from "./doris-chunk-NKZJPNI2.js";

// dist/photo-result.js
function photoEvidence(last2, t2, el2, root) {
  const { models, origin, visualLevel, count: count2, dim, unavailable } = last2;
  const summary2 = [], rows = el2("div", "photoModels");
  const explanations2 = last2.findings.filter((k) => k !== "metadataNote").map(t2);
  if (unavailable) {
    root.append(el2("p", "partialRun", t2("partialRun")));
    summary2.push(t2("partialRun"));
  }
  if (origin.declared) {
    const record = t2(origin.action ? "credentialAI" : "metadataNote");
    const visual = t2("visualOnly") + " · " + t2(visualLevel);
    root.append(el2("p", "", record), el2("h3", "", visual));
    summary2.push(record, visual);
  }
  for (const txt of explanations2) root.append(el2("p", "", txt));
  summary2.push(...explanations2);
  if (count2 > dim) {
    const group2 = el2("section", "viewEvidence");
    group2.append(el2("h3", "", t2("viewCounts")));
    summary2.push(t2("viewCounts"));
    for (const [i, m] of models.entries()) {
      const model = i ? "PE-Small" : "PE-Tiny", n = m.wideCount + m.detailCount, hits = m.wideHits + m.detailHits;
      const section = el2("div", "detector"), head = el2("div", "line");
      const total = hits + " / " + n;
      head.append(el2("b", "", model), el2("strong", hits ? "some" : "", total));
      section.append(head);
      const bars = el2("div", "viewBars");
      bars.setAttribute("aria-hidden", "true");
      for (let j = 0; j < n; j++) bars.append(el2("span", j < hits ? "active" : ""));
      section.append(bars);
      const details = [];
      for (const key of ["wide", "detail"]) {
        if (!m[key + "Count"]) continue;
        const value = m[key + "Hits"] + " / " + m[key + "Count"], name2 = t2(key + "Count");
        const line = el2("div", "line");
        line.append(el2("span", "", name2), el2("b", "", value));
        section.append(line);
        details.push(name2 + " " + value);
      }
      rows.append(section);
      summary2.push(model + " · " + total + " (" + details.join(", ") + ")");
    }
    group2.append(rows, el2("p", "note", t2("countsNote")));
    root.append(group2);
    summary2.push(t2("countsNote"));
  }
  if (dim) {
    const valid = t2("regionCount") + " · " + (count2 - dim) + " / " + count2;
    root.append(el2("p", "note", valid));
    summary2.push(valid);
  }
  const file = el2("details", "moreDetails");
  const name = [t2("fileDetails"), origin.format].filter(Boolean).join(" · ");
  file.append(el2("summary", "", name));
  const statements = [];
  if (origin.c2pa) statements.push(t2(origin.action ? "credentialAI" : "credentialOnly"));
  if (origin.declared && !origin.action) statements.push(t2("metadataNote"));
  if (origin.limited) statements.push(t2("notReadable"));
  else if (!origin.declared) statements.push(t2("noRecord"));
  for (const txt of statements) file.append(el2("p", "note", txt));
  root.append(file);
  summary2.push(name, ...statements.filter((txt) => !summary2.includes(txt)));
  return summary2;
}

// dist/p09-catalog.js
var library = [
  {
    "id": "F01",
    "name": "F01.jpg",
    "kind": "photo",
    "topic": "FP09",
    "sha256": "f478fb592897b78cd0308530456b4a0dad835f951177e36ed9fe347da1ffdf16",
    "bytes": 517026,
    "width": 1280,
    "height": 853,
    "ai": true,
    "generator": "DALL·E 3",
    "author": "Dalle 3.0",
    "page": "https://commons.wikimedia.org/wiki/File:Khasir_Rejala_Bangladesh.jpg",
    "license": "Public domain (PD-algorithm, Wikimedia Commons)",
    "url": "https://commons.wikimedia.org/wiki/File:Khasir_Rejala_Bangladesh.jpg#Licensing",
    "views": [
      "u2cI0I8/zqBfxXkdz3cT4HMu3G002oNE1XQ10oA72LiX7uDI1cSx2c650Mq/yJVjs1oE68aA/O6y3JpRrEUg0UcP0lAplCkOzlAbrkcgtlZB1a+ZlHxsoIpzu4tczZBgrV82plsjzoBAmjEVpiEB2FIZ1E8I8XseykkW52krtSwH1VYiyHlOyohG3ruT6bR92niF3YOMqUInnhYAhRACkR0FwkgSzU4exkQa21QYylMfnioN01om46OAyY9Z9dy9+qK6wWZQoxcCzDsIcA8CfA4BzkoK6GobqR8I0EIU4GAm4F0S43IvtEYj4rue4Mq75n+Goi0Slg0Agg0DkxYEcAQAfRQGxkYLzUwKyUsaqigQ2VEcxk0dwlEXwWZJ+vftxGJNsBgAviwEryEKuioCv0oZzlEL5FoO3lEX3mAibhIErS0JyFcbykoiyGk7vJd/ulU7sxcAuCsGxzAMkwwAuy0J30gG10sS1E4etCsSuCsE4Vke4mkwlh4MoUwy765xtUw2rhUA2EUK1joHqRgCnxgByjUI0UMSrCoQmioS1UYB83ke6XlD2WMznj4k+8CNtEs5sxkCvCEA20gNyjwTmREBnhYC4lgS22Eovy0KmyME2VoK4lYZ5GwyrEow+LeenU06sz0bxCoEwCcIzTEJxSgBxS4D8msW8n82ti0PqjQR11kLzUQUzkckwF5H66Gll2hTsUMYyS4I0i0B0zUFxjEExjAE20kR6GcrvUIWwT0EyzwH0EgmvD4i44uI4Yqkk0xDgB0PtkoZzTMJySYBqBYAuikFjBEDxkAX00cetiQIzj0dzkER1XNG5oqfw4OW0WF5mGJXhxIDtUUYz1MixSYEshkAyDAO2Ekg4kIO30QO01gqzGs30XNmxpKirJabw11tymx6ckItihABmBwFsUwixlgj010l01ok0V4pwloss0EQsE0wtY2akHh/v6GsplkbljoppW1WYy4ffg8AggsAfwgAhgwAjhIAkxsAnCQAo0EtoX2Ih3J64Ku9yoFs"
    ]
  },
  {
    "id": "F02",
    "name": "F02.jpg",
    "kind": "photo",
    "topic": "FP06",
    "sha256": "7a9e659d3edd1a2ad507075364e47761fc0aa2e688a984ff52ef0c58e5c1879d",
    "bytes": 502235,
    "width": 1280,
    "height": 1205,
    "ai": false,
    "generator": null,
    "author": "Dominicus Johannes Bergsma",
    "page": "https://commons.wikimedia.org/wiki/File:Bergtocht_van_Peio_Paese_naar_Lago_Covel_(1,839_m)_in_het_Nationaal_park_Stelvio_(Itali%C3%AB)._Lago_Covel_(1,841_m).jpg",
    "license": "CC BY-SA 4.0",
    "url": "https://creativecommons.org/licenses/by-sa/4.0",
    "views": [
      "hYRws7Cr0s7M4NzY7+zp+Pb05OLj6OTi9vTy8fHx9vX14uXq9fT03uTu0dvrxNTpT0wlVVQ1q6eY8+/t9vPw8O3p7uvn9vPx9/b029/m2+Dn09vnwtLlzdnov9Dn0t3rRUccVlMkSkcofnpk1M7F2dPN29XQ8Ozo9vTyy9bkqcPercbhssnjt8zl0Nzq5OrwLSwWOzwaTk0hTEsjXFY6sayc1tLL4uTkzNjjus7gr8nhssvju9DlxNXn0d3rztvqLSwVKysULi8XSkkeTEsiUE4pWlpAkZ2duM/gz9zm0t3nzNrm0Nzn9PPy7/Dx4ujuHxwSLikaLywWNDIYOzsaTkwiSkklSEcnZmhSnammzNvkvMfK0dTR6erq1NLOk5aXNi8aOTIfPDEdTkMjPDUdPzwbUU8iSkggQUAiQ0IjWVg4VllHdXhmfH9yfX5yYmlvTEsZT0seTUceVUojVEwhYVQ5PDchQ0EcSEQfQD0dOTgcOTYdXFYjX102XWBOSUo+k3cymX0xlHwujHcvkHkvjXYulnozjXMwkHQvknYvgmkqgWQpd10mg2YqhWksclknQj0eQTsfQTodTEUhUUgjR0IeSUcfTkofRUEeQ0AfWFQ1UlE5amRHenVicnBcWFtXJScULS4ZLS8XNDUaKS4VNzsaODwbNjodSlA5fI+OtcjRp7S3xcfB3dzaubexdXp3JSoTJisTJSwUMTcYMjgZNTocP0Usa4CBj7LItcjTtMjUq8LTvszW6eXg3N7g09neKC8UKzEVLzYXMTgYPkEnk5B7s6+hx8jDn7TBg6W+daC/eqLCiKrGlrPLpr3QqL/UKzEVMjgXMDcZaWpRsquYpZ+QraeZ1M3A29XLgJmtY4qrZo6wapK0cpi5tMHMucTPMzgXOj8jjIlzzMOx08q6zcS1yMCx0Mi6z8i9lZ2jsbS0lKGte5Oqh52ydJSynay8bGxXdnZpgn9zlo+AuK+dy8KylJGKuK+gzsW3tLGrpaemsrCtu7u5iZmoYYCeqLK6"
    ]
  },
  {
    "id": "F03",
    "name": "F03.jpg",
    "kind": "photo",
    "topic": "FP01",
    "sha256": "bb4ce79c1396c736ea31a5d6f9a46859215d1f7d14c19e71ce1e8cfbcac3427b",
    "bytes": 539534,
    "width": 1280,
    "height": 811,
    "ai": false,
    "generator": null,
    "author": "Peter Trimming from Croydon, England",
    "page": "https://commons.wikimedia.org/wiki/File:%27Andrew%27_(5720284368).jpg",
    "license": "CC BY 2.0",
    "url": "https://creativecommons.org/licenses/by/2.0",
    "views": [
      "XI4ZYYUXaZYmXJosUpAiXZEfaZcjX50lX5siZp0eVo0XU3kSUHcVY50wVJYeQHwNZZ0pWYAYZJslUo0VTYgZYJEqTY0RTJAOVZUXV5EVYpUWcpMjfZk1Vo8XUowXS4oZbKEvcKM1a6ErZJIlZ58vWoolW5IcWIwaYJolYpMecZwnZpAgeY4wUogRVo4XYqMfaaAlaqEibKgxZaAobqE1XZkfXJsXV48dZaAicZ4ogqk1e6kqbIcbVYkabZ0sZ58lXpsZXqEhXJgccqk1Y6Mma645b6YxjaFWmppsoZhzmJFrjZBlcYs3X5Unc64kZZokWJomToseVpcfaqMtYZ4pb5o6zcGd0buZx6+MuaWEqZVzlIFjioNeZZgtZKEqX5AgZaIrXZsqW6AfTZEaV5YZjJ9R1MWvx7OZw62RoJJ6pJF0l4JihXJSd5FKWponWZchaKMqYaApYKIhY5snZJkmoaBxv7GnX05Dq45zmIZrtqKHuamOinpZe3tSVY8jWJIqaKUqV5YdaKccbKAyYJorjIBkdmljcFZDtJRzrpZ1uqGCtJlvlollfXBRV4krVoszZKAjWZYeaaMgXpMfWpQhjoZdVk05bVk7kndLs5pzs5p3s5Vrq5ZsjYFUi4ZcXYg2ap8lbqMtaaIlbKMsVIwbmpBhTkYdPjcUSEAWgW5IpIpksZVwnZddl5RSn6VlYZQpdJkrb6AkZ581VpEoSYEWgZBKamsxPD8PUUsdZlcwpZJwrp14jJ9KgZxBiKtJcqEua6IqbJQpZpctWo8pRnoZYYoqYHcqTGccVFgmWU4mkYtgkJBieKM1bKAmdKs1Zp4nh7cri7g9eKUxcKMtWpAqY5AwYoYrWX4kXoEuW3wvXGEwc4k+caAwZ50bcqMsXZYbZqAeXJodaJggd6gwb6czdJ8weaY9e7A6frs5d60zWYAxV3smcZ0lYZYUb5spY5EkWpQcV48jZZwgfKs2d6sqe7MvfrJIcq8xdK4vaqAkYIkvcpg5c6EqYJQUa50rbJcx"
    ]
  },
  {
    "id": "F04",
    "name": "F04.jpg",
    "kind": "photo",
    "topic": "FP10",
    "sha256": "e5ebf9ebf7c84af3cbc9a1bb736dc6bf0d3e63f95c82a2d53c9a95faa663a220",
    "bytes": 45728,
    "width": 1024,
    "height": 1024,
    "ai": true,
    "generator": "Craiyon",
    "author": "Craiyon algorithm",
    "page": "https://commons.wikimedia.org/wiki/File:Leek_on_a_white_background.png",
    "license": "Public domain (PD-algorithm, Wikimedia Commons)",
    "url": "https://commons.wikimedia.org/wiki/File:Leek_on_a_white_background.png#Licensing",
    "views": [
      "8/Dz8/H08/H08/H08/H08vDz8vHz8vL08vL08/P19fX39vb49PT1qrytws/Hy9bR8/Dz8/H09PL19PL18/Dz8vDy8/H08/P18/P19fX39vb39fX1mrCMRW82NWRLOVpJ8+7y9fD09vH19PHz8vDx8/Dx9fP09fP29fT39vb29PX0pb2KXogbW4NMESoi1NTN8+7y9vH09/L09/P09vLz9vP09/X2+PX3+Pb39vX0u9KTcqcCdZwoI0QuaXBUxca58+7y9O/y9vHz9vLz9/Hy9/Py+PTz+PT09vTx1eOfjL8Ej7sFVHIje4BToaWGvr6v8+7y9fDy9/Hz9/Hy9/Hx9vLv9vHu8+/q4OmbuNUIrsgogpQ5nJ5zv72f0c694+DY8+/x9vHy9/Hx9vDv9vDu9e/q8u3n6ue+3uZjyNVInqZTrq6H0c614d3P7Onj8e7r9O/w9fDw9e/v9e7s8u3o7+rj6+fD7Ouk3+GGrK5kvbuY3dnF6+bc8e3p8u/s8+/u9O7u9O7u8u3q8Ovm7unh7unS8OzI2tiVsa9wzMin5N7O7urh8+/s9PDu9PDv8+/u8Ovp8Ovn7efh7efc9O7h8u3b2dSsv7mM2dO35uHQ7+ri9fDr9fHu9fHv9PDv8+/u6+bk7Ojk4taw69y68OrW2dOyyMGc39fA6eLV8evk9e/r9vHt9vHu9vDw9PDv8+/u5N7X3smn4cqk6dSw0ciZycGe3NW96OHT8evk9fDr9vHt9vHt9vHt9e/v9e/v8+7u2tHF1r2X38Wh3cii0cep3NO85NzN7+nh8+7p9vDs9/Dt9u/u9e/v9e/v9O7u8+3sxb2xzLym18Ch286739XF5t7S7+ni8+7p9e7r9u/s9+7t9u/u9e/v9e/v9O7u8u3s39jU5t/b6+Pf7OPf7OPe7unk8ezo8+7r8+3q9e3r9e7t9e/u9e/v9O7u8+3t8ezr7Ofn7ujo7ujo7+jn7+nn7+rm8evn8ezn8ezo8ezo8ezo8uzq8uzr8uzr8evp8Orq"
    ]
  },
  {
    "id": "F05",
    "name": "F05.jpg",
    "kind": "photo",
    "topic": "FP10",
    "sha256": "9f9c33136b07231294d4cf214890c03959a3d53bf98c3e4b2bac7192abbe57e9",
    "bytes": 96981,
    "width": 1280,
    "height": 801,
    "ai": false,
    "generator": null,
    "author": "Webi174",
    "page": "https://commons.wikimedia.org/wiki/File:Banderolierter_Lauch.jpg",
    "license": "CC BY-SA 4.0",
    "url": "https://creativecommons.org/licenses/by-sa/4.0",
    "views": [
      "////////////////////////////////////////////////////rruw4+ji////////////////////////////////////////////////////2uDahZyC/P38////////////////////////////////////////////////6e3qdI5xyNHH/P38+fr5////////////////////////////////////////+/v7mayaUm1Qrbevq7ytt8a5////////////////////////////////////////xM/DaIRjN0o6gZiDfZiCs8K4////////////////////////////////////8fTwgJxwQllBboRvdZJ7ZYFviaGU///////////////////////////////////+xdWnZYBQd411dJF4ZIVxbox4nLCh/////////////////////////////v7+2+a6h6FUhJ19fZmAZYFsmKid6+7r/v7+/////////////////////////f784erBnLJlfZlmfJh8m6qd7O7s////////////////////////////////+vz23ui6ssR2i6VagJ5tnq6g////////////////////////////////////8fXh1eOowNCKscZsucyb7PDq////////////////////////////////+vv06+7m2eSyw9SKxNaN6O7X/////////////////////////////////Pv49/Xu8vHi3+PNz9mp0d+m9fju////////////////////////////////////9e/l6+bR19mrytGs0tbF/f37////////////////////////////////////////7d3J8e3c5unK8PTj////////////////////////////////////////////////9/Dn8u3i+/z4////////////////////////////////////////////////////"
    ]
  },
  {
    "id": "F06",
    "name": "F06.jpg",
    "kind": "photo",
    "topic": "FP07",
    "sha256": "42f85770e13630d29632fa6abd23f95284a5ccfce0f80310fa593f1b1e852d03",
    "bytes": 388857,
    "width": 1280,
    "height": 549,
    "ai": true,
    "generator": "FLUX 1.1 Pro Raw",
    "author": "VulcanSphere",
    "page": "https://commons.wikimedia.org/wiki/File:Sunset_Valley_(FLUX_1.1_Pro_Raw).webp",
    "license": "CC0 1.0",
    "url": "https://creativecommons.org/publicdomain/zero/1.0/",
    "views": [
      "S0pPKSw0Ky0yLi83ZltT+s6E98eL/MyM26RxyJJt1KOArKilnaOmip6pjaGsV15nQjYnKSsyQ0VQNzg9NzdC7dOP/OOg+clyyI1k6qdW25lowZ+Ku52HoJeQvKyaSEJARjokS0M5Ozo8VlJSOjtGoZV7/Oao+9mL971w+cRO6aJOzJVtV1diN0VgQkZSPjktLCscKyobPzgmRjkjSkI5TkhQoY5546Rf6a5Z4JxTy5BhTFBiSFVxYGFsUktDNjIeMzAeHiEXPTYjST0jUUMrNzU3eWltxK1158dykYNwZ2l5SVdzTVlwWFZVNzYjKCgVNDEdKyobUkMkVkUnUUQnPjw4bmNmeXN7aG+FaXCHTFdyWWB1RUhEQD4tKywYIiMUOzYjIiQZOzMgbVAtPTYiNTMmU05HhXd5j4mSbW59am19em5lKSocJSkeHyMaHB8UIiQdKyoeQDstUEIsODMlKyoeLS0kXFRMnYd+hnl4b2ZfNjYmICIWOTIrFiIrGB8dJygZSkMkWlE1ZVlBXFE4VkoySz8oQDoqSUU9XFVONzcnKy0cHyAWb00vNyUdKikaISMUHiEVKCkaNDMfMzUhWlQ0Y1g3WFAyVUwrTUUpOzkjQT4gVEgob1k2SUMoTEUiGx4TKSsaMjcnKjAhKjEjMTcnX1snTUw7aGNPgXx1SkY3XE4zUkcrUUYdVkkgWEkdNjs6NjkwS0UlV1IzUEsnUkkmODozMjY4aHGBiI+hXmZwRkA0MS0jV0YqSEIfSUUjQD0rJiUcLywbMTIkMjQtKCsqQ0ZOWFxlm5WWvKORUVVfT0xMSD4qYU8rTUokREEkNTUpXFRAOj0/NDpBQ0RIXVteuamjxrSiv6eOrZaFamdtVFFPSD0eUEEsLi0ZQD4fLjM0JioxPkFHPkVObXeFiI2Ypp+eu6eXlImDZ2doUVBOZFhARjsdRzseQjMZRjweGh8kJCsvTFRZfYGIkJKesKGbu6ORfXp7hYKHV1VXREUuRjsYIyAWNy8aT0QgMSgY"
    ]
  },
  {
    "id": "F07",
    "name": "F07.jpg",
    "kind": "photo",
    "topic": "FP03",
    "sha256": "021f5be0bd38fb00bf8af160eac73d680d5818c94ecfff20dfea793bc5bf8193",
    "bytes": 165241,
    "width": 1024,
    "height": 1024,
    "ai": true,
    "generator": "DALL·E 2",
    "author": "DALL·E 2 artificial intelligence",
    "page": "https://commons.wikimedia.org/wiki/File:A_Shiba_Inu_dog_wearing_a_beret_and_black_turtleneck_DALLE2.jpg",
    "license": "Public domain (PD-algorithm, Wikimedia Commons)",
    "url": "https://commons.wikimedia.org/wiki/File:A_Shiba_Inu_dog_wearing_a_beret_and_black_turtleneck_DALLE2.jpg#Licensing",
    "views": [
      "upyQybKmzKyd3c3C3tjS28u/3My/4tHD6N/Wx7mv0sG218a85NnP0ca9z7itzq6fu6ymxLewy8G629XP4N3Z187H2dLL3NXP49/a2NXQ087Jz8nC3tnU2tbR2tTO187IzsC419LP0sK639XN3NTNyLyy2cW64dTN1tHN1cK51L6118C02sa63M3C5uLd0r6xzL20yb+5vqKXyLauybmxe3BrXlNPJiclGR0dJCQiRz04nYFz0riq1cS43dfRwKaY2NbV29bT3NjU3dnVhYiFFxoaCwwMDg8QExUXERMVclhNZko60cvF493Y4t3X3tjTuqGVwaWXwqOTaVlQDA0NDxESDxESDg8QFhIQOCIWjWxdclRCpZWI1Lut0LWlzrOhwbu2w7y5k46LDAwMCQoJEQ4MXUMzbkk0nW5TkVQzgFQ9nHVezMS+z8XAyb64x7qzxLewwa+mLi4sBgYGFQ0IMSQaZkMxvoFjcFdOkm9eyHxNy49p0ripyK+h1svHxLWsqZOKm4Z+BgYGBwUFc086j2RLVjwuo3xn3aeE7sms89Cv3ZdjvpuLvaCSz8O/uKWZx765zMbDjo6Ll5GMl3BXpYdzJSMhcnFy59XJ+/Xs8te8qW9HsKqm1MrF0MXByby4rpSGw7OpsqKarY+FjmlWlntpU0xJdnBvy8G+797NypVqKSAcbGFbw6aZpoN4mnhtraSfu7e0vLi1uLKvLywojnJfqZSFyb2z49fLrJmHLiUfFRgaHiEiwbOwv7Guv7KuiXNqjXhupIh8sZaKICAeDwwLVUtDYVtVMzEvERIUEBEUEhQWJhsex5qVvq6pvaiegXJqi3t0mIiApJWQhIGABQUFBgcHCQkKCgsLDA4ODhASERMWgAsm1BM9wJqbs6CcjXZtj3t0oZCJrJ+Ypp2ZEQoKBQUFBwcHCQkJDQ4PERASZQsgxQIw2gE1wz5WrZmUcltSdl5VeWNajXVqk3JtTQMPEAYHCAgHFAkLNggRggUfnQIjxgIw3wE3vhcwkH14"
    ]
  },
  {
    "id": "F08",
    "name": "F08.jpg",
    "kind": "photo",
    "topic": "FP09",
    "sha256": "4debb08e377fd06a4a55cea12a14f82cf786b7b8b8031f2c04f16e3d84248c2b",
    "bytes": 317909,
    "width": 1280,
    "height": 813,
    "ai": false,
    "generator": null,
    "author": "Marajozkee",
    "page": "https://commons.wikimedia.org/wiki/File:Mutton_Roghan_Josh.jpg",
    "license": "CC BY-SA 4.0",
    "url": "https://creativecommons.org/licenses/by-sa/4.0",
    "views": [
      "Z15Ns5+FrZh9oY92ppyNxb6w1dDE1NDJzci/v7OippR7ppaCpJB4xquNxq+QmYVsfXFdpZN6nZKApJR4sZZOq4c9rYZDn3VFnXlGzbWC1c3BtKqbk35mqJN4zreY0ruchXZgjIFtiWlGj1UcYjcbXzMZeEYfckcjYjkbaz4doHVB39SmvrGfvKmPz7uew6yPkIBqc19IeUIXUSwYWDIccUEdfEwjdkglckQfglAgeUYiaDodoIFLpJaEvKaLu6KFh3xoUzYfWTUcTikSVS4VZTscfU8qbkIih1MkjFcqbjwWZjQXWzAahFsyjIBwp5F2dmdNYzYZVTYYYTMWXDIZUzQidkkkc0cimV4qiFAfdEMZYjEUVisVVSwVclMyh3toe144ZDUYZTYXaDkbYzgabUIic0QaiFMlnGQxhE4feEYcazgYVioUTycVakUeh3pni31rYDUZYzUXZTscaD8bZUAZekoghFEhkl4sgkweeUcdZjcbYzMZSSUUVjMbfmhKc2tfZkQuZjoebD4dYTYUfk0hfk8mdkcffUsjc0MfiVEjazwaZTQYSyUURiMSf2VDUUtBal1Qaz0ga0EkXzgaUzcWg1QyYT0bdksrklwydkwleUcfd0MhSyoXRSUTfGVCYFdJRUM/bE44YkEmYkAlXEMscFM+YzwWfk0kdEsndE4zbkQnTScTRTIkeGlVdWVThHZiMzItXFpXak44fU8wbUEjd00ve0kdc0QfckEacEswXjUWPCATNyMVYl5WioN2pJN8S0Q5QT87e3x5hm1XgE8rflAseU0qZjoYZTYUZDoeYTUWXT0dfV0vcm5lfnt0o5J7j39qOzYtQkI+mZ+crKqkm4NvhF5Be0smgkwhhlEeg2AskH5ij46JlY+CpZiEsqCItKGIkIBsQTsxPj02eHx7ucLE5+vr6Ojl1dTSzdDNwMbFj5SSXlxUeWxZnIpytKCIuKOKrZqEu6mWd3BlVVNLTU1Gb29rf4B/jY6MeHl2UE9Jj4BtgXJgYVdIk4Fp"
    ]
  },
  {
    "id": "F09",
    "name": "F09.jpg",
    "kind": "photo",
    "topic": "FP08",
    "sha256": "1598ac5db4ba2e4cb33feccd44fa3d01edcfdcba655a2e7f3e10462057dccbed",
    "bytes": 144768,
    "width": 768,
    "height": 768,
    "ai": true,
    "generator": "Perchance AI",
    "author": "Author: Perchance AI; prompted by John Doe",
    "page": "https://commons.wikimedia.org/wiki/File:Flourdumplingsoup.jpg",
    "license": "CC0 1.0",
    "url": "https://creativecommons.org/publicdomain/zero/1.0/",
    "views": [
      "LSQgLyckNCsoOTArTkQ9OC0jPDAlPjImPTImQzgsRTouRTsvTEE2VktAWU1CU0c9JBoVKiEcMykjNy4nTUI6Ukc9ZFdKeGpbg3Vlin1ui35vh3xug3htdWpeYldMVEk/IxcRLCAYPTEpZFdKlYZ0rJuHrp2IsKCKtKOMtaaPtKeRtKeTtqqZtqucsqeZnZKFNSggVEc9lIRzpZSAppV/rZuAuqaFwq6JxbCHyLWQybWSyLWUx7aXv7CVuKyYtqycWk5ImYl3no15opB4tKGEuqaEv6qEtJpvqpBktJ11xrWSyLaRxa+HwKiBy7eUx7mfkod8m4t6nYx2t6eRtqWIsZx4r5hwt6SCtKOAnZNxp5x6vq6Otp93pYtitp12yLGNl4h6m4x6rJyFwbemqpqAoI5wsJx4vah/uaJ0q5RoqZt3wbCNuKJ6t6B3uqF5vaN7mIp+nY99sqONv7Ofv7ShwLaisp96o41iqZBgnIBRs5tv0cCa0sGdyrWOxKyCwah+lo2JoJKCrZ6JuKqUt6iPvK6Wu6yPrZp0oYhbtp92zbuVxa+Dxq+DzLeP0b2Y0L2eq6ernJWTopSEtaeQu62Tw7SXw7KTwK2Iv6qDyLSN0L+ZxrGLwqyDyLSRy7qb0sWtramtwsbRjYuOl46GrqKPwLKYx7ibybiXybeTy7iUzr2bz72dzbucy7yftKiSjoJzs66xoqCjhYGBhYOEdnNyfnl1o52ViYBzj4RzkYZzj4Ryh3xtb2VXUUg9TUQ6UUg9tbGyd3N0lo+Lgn58eXVzeHRxdnNvU1FMNzQwNTItLysmJiIcIx8ZNS4lQzowa2BUnZeYgXl3m5KNjoeDe3Vzd3JvdXFtc29pZmNeSEQ/My4pMislPDQsQTgvXFFGg3VodG5skomFmpGLm5GLf3h1eXRwd3JueHNud3Jsd3Jrd3FsaWJdW1NNa2FWhHdphHZpe3JulYyGlYyGm5GKi4N9g3t3e3Zyd3JtdnBrd3FseHFshH11nJKIo5iMnZKHlop+"
    ]
  },
  {
    "id": "F10",
    "name": "F10.jpg",
    "kind": "photo",
    "topic": "FP07",
    "sha256": "f30be598ffdf1b4d9f7403dac565c32c28f92c0b90a941a53a8bddfa91f6d4cd",
    "bytes": 602460,
    "width": 1280,
    "height": 853,
    "ai": false,
    "generator": null,
    "author": "Brocken Inaglory",
    "page": "https://commons.wikimedia.org/wiki/File:Fall_in_Yosemite_4.jpg",
    "license": "CC BY-SA 4.0",
    "url": "https://creativecommons.org/licenses/by-sa/4.0",
    "views": [
      "HCQRTFddMj4/NEA/V2NtT2iMJG/tJnHtJ3LtKHLtKHLtKHHsJ3DtJm7sJGvsImfrFBsMPUhIOkM3OkZJOkdIX2psLXPbL3vsMH3sMX3sMn3sMn3sMXvsL3nsLXbsKnLsHCIPSlJWKzIlLjs0PUlCP0pBRWODO4brPIjtPYjtWJDei6XJXI3UPYPnN4HrNH3rGRsKICUfFx0QLDkrO0hAOkVBR1JLY4Cjd5W7h5+8tba3vLu5oaexcoOXRYvpP4ntERMHHSEZGBwUMjgtTlZOQkxIfoOFg4qQpqmsm5+juru7vby7qq60kJefZ428SpXxFBYJExcNGx0WLDAsXmZqOURBWGFbanJwkpaVn5+YuLWww8PCoqaslp2jiJGcY291Cw0FFBYLFBUOHiEba3FwVF1haG9yb3VmbGo+g4FjoZyQmJeNmJ2giI+ScHBhaFEiGRkJFhgLDA0JGRoWV1xVU1tSVl5MbW5BYFsqfHldjIh7iYV3hYJzfIOCcW1YX1ErHBsMFhkMDQ8JFBYRNjwtTFJETlU0cmwzWVUpgXpdioV1oZR+jHhUgX93bmI8XlU5CAoEDQ8HGBYHCgoIJisZQkgyU1YzdG5Ac2g3fHBPcWlNjHthfGlTdF9KUk81R0IxCQkDExMGEA8EBAUCGR0NKSUPWFAogHVJc25DZF86ZFs2Wk8zblg/YEsySEgsRUIsDAsFMi8SGBUIFBEHDQ4IDg0HZFYxeWtFZV49VE4tSkAmMysXXUcva1UxdWU5WlI7CwkEGhQJEA4IBwYDCQoDOTQjVU0yiXtccGJAVUs0OTMnIBsTXUkxeGE+fmZGdGZTAQEBCgkDFhIHCgsCExgFHB8JSEIjeGhDopJZinlOemdKWUoyYlI/dmFJdmNKlH1jGBIBLCQIKCIGFRYCJikOKywUSkEdXU8rgXI7jntSmIBRnYtPmYVSa143YlhAdWVAQDIYPjASOC4VHRUBKCUMMS8ZPTYVSD0bQDgYVEUjhGlBmoRPloFMkHxGloFJkH5P"
    ]
  },
  {
    "id": "F11",
    "name": "F11.jpg",
    "kind": "photo",
    "topic": "FP03",
    "sha256": "9e8c3d3843cf7ef13333f22eb1d2d8691a075663078c0746f5ab1ec7a19df772",
    "bytes": 202224,
    "width": 1280,
    "height": 851,
    "ai": false,
    "generator": null,
    "author": "peno4",
    "page": "https://commons.wikimedia.org/wiki/File:Shiba_Inu_cream_portrait.jpg",
    "license": "CC BY-SA 2.0",
    "url": "https://creativecommons.org/licenses/by-sa/2.0",
    "views": [
      "a2NYcmxhdW9kaGFYd2lZamJZYlpScGpgc2tha2JYe3Rvgnp2gnp1cGdemZCFq6KgdW5jenNoenRpa2JZcVJCo4pzhn92l5CFnZWLloV0jWxTh354jIN9qJ6UxrqvhHZyenNnfXZrd3FmamJZaUM7d1dL6eXd7+rh39jPelZHd0Y4jIN7vLKn2829q56WeXJ1cWxgeHJmdnBjYVtTYkxGaWFrwL+/zMnFwLy4ZEpJfFVH1cq75NS+3sy2ppyXf3yEZ2JWZmFWZ2NXU05GaGdrdX6Rg4iWkpWfnZqddXF7oY574tO+x7Og2sevoZuagoCKcGtfcWxhcGteaWJZd3uEYGVyS05Xd36PW1ZagoOMxb+52sOpzLemyLWilpKVg4CHe3VpeHFlZV9TamNaeX2HbHOEh4mQxMPEWFJVgH+GwLy51cW3x6WbqpiOjYiNgn2EeHJmd3JmaGNYbWZcdHZ6c3uLraeo5djMlZedf3uCqKGe6uLVq359m3d2dmptbmpvXlpQXllQVVBHZ2JZbW1tcHN8SD9Fb1hSjYuNdW5vkouH1cu9k3F0XC43bWNme3R5cmxgdG5hX1pQYltSaWVgb3F5PTQ7QDI0bmRhcGhlhX97tKqfak9STi82ODM3enJ2b2lddG5hZF9ScmtgdW5kb3F5Vk9UVEhIaWJgcWllfXh3hXh2a2FrQSovMiclenN1dG5hb2ldZmFVd3BjenJndHJycG5ybmhobGRicWlleXV3ZktQeXZ/Xk1SX1RUe3N1UU1EXFZMT0tCc2xheXJmeHNtcW5ybmdlbWVgcGlnZlNVbmNufXqDZlVZa19ceG5lZF1TZ19VVlBGbGZbYFtSU09IY2FjbmlobWViWVVWRj5Bd3R8gX2GV1RXXlVOY1lOZ2BVaWJYXldLXVdNbmZbdGxiXlhQc3F3amJiWFFVcWtyd3B3gnyDcGtuY1lOf3JjamJXamJXYFhOdm1heXBmfXNoYVlPdXaAcmxudG1wcmtvdW51gXqBgnt8b2RZem1e"
    ]
  },
  {
    "id": "F12",
    "name": "F12.jpg",
    "kind": "photo",
    "topic": "FP04",
    "sha256": "7b8d9ae788dca1132df7467545e1843b42f3b022d7e9fa603e963c75770a9eaf",
    "bytes": 126546,
    "width": 960,
    "height": 1280,
    "ai": false,
    "generator": null,
    "author": "Angelcruz15",
    "page": "https://commons.wikimedia.org/wiki/File:Coco_sleeping.jpg",
    "license": "CC BY-SA 4.0",
    "url": "https://creativecommons.org/licenses/by-sa/4.0",
    "views": [
      "IA8QIhAPIhAPMSMddmlWdmdSUz8rQysZb2BLWk48HBgULSgfPjcpS0QzU0w4T0s1JhMSKBMQJxIOPC4ne2xYempWVDklTS4Zc2JMUUU1FgoKFgoKEwkKDwkKS0Y0PjkpLxoYMBgTLxUQSTkwfm5afWxYTzIfTjckdmVOSDotHAsJHAsJGQoKGA8OV1E9KyUcPB8ZQBsQTBwNW0Y4gm9dhHFgeW9okYiDiXxyU0Y+MR8cIAwJJBMQJB0YXFZELCgdX0ZDXTUpgDoeeWVboZiVtLC2s6+2r6arsaiuqKClqqWrj4WJhHl6RD45WlNHMS4kinp+o46Ru7G3xcDJxb7GxbvDwLe+uq2yuK60sqSrk3l6mYKAs6aprKGklo2PaGVhaV1hk4WKr6iuura/xL/IxLm/wLa8s6Klqpidm319i15Rnn1yqJOSrqKlr6OntKuuFBQYnZ+nq6u1r6u0t7S8ubC2uK6zqJSYqJifo42Qj21jln9+koCCno2PpZmdr6SoDQ0QYmtzpKu3oJ6okYOLoZ6mm4mNkXp/qZqimX17hFtMeV1WTj46Pzc4bV5dn4yJCgsOFhodUFpjl5+qqay4oae1l4qTpJmimoqOiWliZk1GDwwMBwcIBwYJCAgKOjMyBQUHBQUHCgsOLDM6i5qpjY2bf2pzgHB1inl7eWNhFRERBQUGBQQGBQUHBQUHBgYIBQUHBQUHBQUHBQUHDA4RIycsKiktFhQWKCYqDgwOBAQGBAQFBAQGBAQGBAQGBQQHBQUHBQQHBQQHBAQGBQQHBAQGBAQGBAQGBAQGBAQGBAQGBAQGBAQGBAQGBAQGBAQGBQQHBAQGBAQGBAQGBAQGBAQGBAQGBAQGBAQGBAQGBAQGBAMFBAQGBAQGBAQGBAQGBQQHBQQGBAQGBAQGBAQGBAQGBAQGBAQGBAQGBAMFBAQGBAQGBAQGBAQGBAQGBAQGBQQIBQQHBAQGBAQGBAQGBAQGBAQGBAQGBAQGBAQGBAQGBAQGBAQGBAQGBAQGBAQG"
    ]
  },
  {
    "id": "F13",
    "name": "F13.jpg",
    "kind": "photo",
    "topic": "FP04",
    "sha256": "9bae09fcf01b39e3f320a71190a325017ae5f3959082714cbe98dc4f491294b2",
    "bytes": 257050,
    "width": 1024,
    "height": 1024,
    "ai": true,
    "generator": "DALL·E / ChatGPT",
    "author": "Dall-E via ChatGPT",
    "page": "https://commons.wikimedia.org/wiki/File:DALL%C2%B7E_2025-03-26_15.59.28_-_A_realistic_image_of_a_wine_glass_filled_with_red_wine,_placed_on_a_wooden_table._A_fluffy_cat_with_green_eyes_and_a_playful_expression_is_sitting_nex.webp",
    "license": "CC0 1.0",
    "url": "https://creativecommons.org/publicdomain/zero/1.0/",
    "views": [
      "5r+MzZxsrXlUkF5CdUk1ez0os0cb4n0qx1UZhCsXQCAcJxsbKRwbJRoaIRgZGhYYx5ptt4dhtpBxj2BFcko2bz4tnkIgw2owuU8dgS8aVikdTCceTyYcUCUbRyIaNB0Z0JxrupZ107yoqINneFpLiXVrUzEoaEY7WTUsSCcgSScgTScfZyscgzEZhC8XXyYXnHFQvJl/t5V+lW1VZFFIcmljT0E8ppF7wJl4l4Z3WUM5fWFSrYdvypBww0oPlzYWrHNNuaGNjmlVeko5WT43ZmBdg3lw2dPC8M2qa1JGin5xraGRxayZi1RC1oRDrGg7nWdGpYp6UTc1UyAmgwwj4RE5bFdT5d7O2MOuoZOFPjg0JyQlV0E7Wz03ai8hQx4ZeEo1eVNAJSAkKhIeiwEi/AE3rHt56+jbraSTf3prTTgvPjIsMCoqMisrYUlAHxodYzstjVQ2aD4rKxkfdwYf7Rk739DE3NTFgHdqt7inVUpDLC8rKCcpPjEum39vMS8vUDAoaTspXTwsYzQrYiMubU1K5eLWyLGav6SLyKmShlxGdlE9flRDTTcxQTQwPzYyPSgiSy0kTzs1hGdet6Kbp5WJ5N7R7+vayquK1LSRzp9wvodikmJNakk9NSopTjIplVMtmVs3uJF3s5+SkH91rqCU5N7R+fzw39S+r4hlroZiu5FvjGRQakxBPCwpnlUw8r1o3J5XwqCElYJ3WE1GTUpJy8C05uPXy8CvmYBohmxWjXhjbFhMQTg1OSonhkgou45Z78l85bNutYRcs5Ntn3pSw6eRy8Gzo5eHZ19TYlpPWFNKLzEyHyImFhogEBMaxIdLxIhOvYJTmWZGvpRlzI9Wq3JH1rmY1NDAeWdUzsi2raKPREREERgfERYcERQan21DkF4+Zks6R0I8s722wbmlk2hB47Z2w51tbEktuKWLTTkuHx8hMyEfPyUgJRobc003aj8teFhEZkw+oH9hmXhYcEcwiFg5nmZApWI1qmw+q2U2kF46e1E4pFYzkUgr"
    ]
  },
  {
    "id": "F14",
    "name": "F14.jpg",
    "kind": "photo",
    "topic": "FP02",
    "sha256": "294af945f5a98344a7aabf0c32edbd31cdc2b893a370e1832f692a16c9ebe2c6",
    "bytes": 477588,
    "width": 1280,
    "height": 1280,
    "ai": true,
    "generator": "Midjourney",
    "author": "Midjourney; prompted by The masketta man",
    "page": "https://commons.wikimedia.org/wiki/File:Green_apple_gen.png",
    "license": "Public domain (PD-algorithm, Wikimedia Commons)",
    "url": "https://commons.wikimedia.org/wiki/File:Green_apple_gen.png#Licensing",
    "views": [
      "Oy4cPTAePzEeQzIfSjkmUT0rVD4rVUAtWEAtUDklWkMxY0w5ZE07Y007XEYzVj8tPzIhQjUjQDIfRTQiUDwpVkEuUz0qWEEuX0c0XEMvaVE+a1RAY0w5X0g1V0AsVD0qQTUjQzYlRTYjTDsoVkAuXEUzYUs4YEk3alM/Z047a1M/ZEw5XUQxWD8rTzgkUjsnQTQiQTIfSjckVD8rXUc1Z1A+cFhDcVlDcFhCZUk1XUEtVj4rUTomTzcjSzUhTzgkQjIgRTEeUjwoXkYzZE47dV5If2ZPcVZAXkItVDgjUzomTjspTDkmTTkmTTglUDomTjwqVj8sXkYzZU47cFlEemFKfWc6fWYpZFUWc2UhXkwuSzckSzUiUj0qUTwpVD4rYko3Z1A9ZU47Zk89bFVAY1IieGoVnI8okoIrq6A4x8VpUD0kTTYjVT4sUz0qVkAsa1RAZlA9ZE07Y0w6YUo0TEsKU1QLZmUNnZgqxMVT3OKId2s2TjgkVUAtUjsoVj0oYUs4WEMxVUAtVUEvUD4lS04KT1MSSk4KcXAQra4v0NVRfnEvUTklVD8rUz4rVj8sgmlQiG5Vh21Uim9VjnNZT04QSE0IRUYEVlMGi4gUubcumoJViW1Ui29XjXJaim9Yl3ldmXteknRXjHBUknRYaFsxPkUGSUgEVlAEf3cNqZs3qYppo4Rmm31gmn1hlnpfcFg/alM5YUsyVUAoSjceQDAYMzIQOTwNYFQXkXs1tJVmtJNprY1nqIlmp4lpn4FjgWhOgWhNg2lPh21SjXJVk3hbnYBjpIdoqYxrq41srI5srI5sp4pqpIdpoYVnoIRnWUMuW0YxalI8ZU45Y0w1X0gyYEkzWkQwXUYvVkErVD4oWkQtW0UuUj0oTjomVD8qQC4dQjAfWkUwZk84Y0w1TDgmTzooRTMiQC8eRjMfPSwaPiwaQjAcPy4aPi4bQC8cPy4cQS8eTzwpaFA4ZE01WEItUTwoTzsnQjAfPSwaPCsZOCgXOSkXOioZOysZPy8b"
    ]
  },
  {
    "id": "F15",
    "name": "F15.jpg",
    "kind": "photo",
    "topic": "FP06",
    "sha256": "3143487da42992aa085b9b65f2fa0451e44509c69da0f549508009c6764a2870",
    "bytes": 618933,
    "width": 1280,
    "height": 1280,
    "ai": true,
    "generator": "Adobe Firefly Image 3",
    "author": "Adobe Firefly Image 3, prompted by Jiří Vedral",
    "page": "https://commons.wikimedia.org/wiki/File:Adobe_Firefly_generated_landscape_photography.jpg",
    "license": "Public domain (PD-algorithm, Wikimedia Commons)",
    "url": "https://commons.wikimedia.org/wiki/File:Adobe_Firefly_generated_landscape_photography.jpg#Licensing",
    "views": [
      "F5PSLpjVVKDXbKfYlrfd0drpx9Dkl7bcWprSHYnKAILGAH3DAHrDAXjCAXbAAXTAOJ3ZRqDZXqXafLDdp8Li4+Ts8e3wtsfhb6XXNZLQBojLAIPJAIDHAH7HAHzGAXrFXaneYqreZ6vdd7HemLzg1Nnn9/T1ws/kfK3aTJzUJ5PRCYzPAojOAYbNAITMAILLdrTjd7TjdrPherTfi7ngscrkxtLlpMHggLLbZKfZT6HYPZzXMJjXJpTWEZDUCI7Tnsbnm8XnlsPmksDjk8DimsHho8Thkrzegrbcd7LbcLDda67eZqzfXqnfUqbeSaTc3eDj2d/l093lzdrkx9biwNPguc7dssrbqcjcpcfencTeYqDJcq7Wl8PjlcLijb3emLTKiq7Ih63Hj7HFrr/Is8DIusTKkKm4ZZCqUIGjPW2SHl2JFF2NNnahYoysTneZTI20RYuxR4uwWJO1U4emQHKPP2yJNWB9c4eYkIOEWldgGURkEFJ+CEVwHk5zXnCEMnyjPYCmRH2fMWB/LlNuL1FpUWJyqJuZqYp7WUI6X1JULk5qG0hqD1B9CkhzCjxhLW+SJll5SFppS1llQ1ptVGBxVUtKcFVHWUA1TDcxeWRfa4afJEtpIVyDDVB8CUNrJFFrVVhdSVloP0lVSUlOLiwzIiElIyUtS0A/p4qAsI+AwKSbbXuKI1Z7H0FaET5dTVNXO0RNPkZRRUVFJCUqGx0jFhQZGBYaHyIqdVlKtYVcqntRrohue2ZaPmF6JD1QOUVLLjY7Jy42PD9BMjIzHSUtFxcbHiEoKTlIc1E3qXxZt4RRrXg1nnVHu5uDVGlzJTI2HykuGycwIy42HSMoIiwyGBcYLUJSLEBRZkMjoW47tIher31CuXwknnIuinBWHy4wGCIlHi82HSwzFBYZJzdCJDU+NFBiHR4iPSoXdk4glF8Zt41fuIxZvYEjwpJIGCgsERwfJkBNEhocGCEkJDZAQ26HFhwfMygaOSwaRTEWhVkWlGMWuZBhvJVlvYcq"
    ]
  },
  {
    "id": "F16",
    "name": "F16.jpg",
    "kind": "photo",
    "topic": "FP08",
    "sha256": "441ad37cdcc8667e2ac95d30ba67a3f3aaa207243509195942fee62c78b9a248",
    "bytes": 226408,
    "width": 1280,
    "height": 937,
    "ai": false,
    "generator": null,
    "author": "Robert Judge",
    "page": "https://commons.wikimedia.org/wiki/File:Cream_of_potato_soup_(1).jpg",
    "license": "CC BY 2.0",
    "url": "https://creativecommons.org/licenses/by/2.0",
    "views": [
      "FBgaERANRTQlkoCAnIqIk3lsoIh9wri3xr6/wri6wLS1u62stKKerZePp4yAoINzERAORzUmkoKEsaawioGDVk5JQTw3QD46SEdCY19bh4B9sqOgsZ2ZqpKJpYt/nYJzRjUljoCFmZGZQkNDFhoaFxoZFxgWGRoWFRcVFRcVFBYUHx8caF9aqJGIo4l8mn5ud2Vgk4qTLS8vEBcaHicrOTgsUEkzWlA0Vk00SkUwNDElGhsYExQSQDs2moF1mXxqeGhkQUFEEhkbJi0sXFc/hHtinJaGp6GUr6mfpJ2Ni4NqZl5EKikhEBMUVExIl3tpZ1lWHCUmLDQ1dHNkoaGWvsLAvMC+u76+vby4xcTBu7u5q6edhoBrNjs7HB8fjXVmVk1IGCMleoSIzdXcq62lwMPBsrKqv769w7+6w7+6wby0tLOssa6jjI2FISksfmlaTEE8KztCusPM197lp6umqK2svLu2wsK+xcK/wLu3vbauvLitrKqgmpiMSlVafGZTSz00RFRfsbrBxcrOr7OyrbGttLWvtbSuubm0sq2iuLSqu7esrKaWop+SYW56fmNNXkk7MTg+maOlsrrBnp2RsbOrtbewtLaxvr23wr+5urWsuLOlraaVo6SbTk1MjG1VX0k4PjMoSE5VsLnDpqmiqKmerK6ls7Wuvr+5vry2r62kqaaapqGRam9yalVCimtSWUMxZVJHJR8XHB4gUlhYipCMnaCZra+os7avtbSsrKmcjIuGUVNVTT4xjXBYiGlOVUAqYk9CWk1HGBMMEQ0IEA8NJykpSUpIU1RSQEA+IiIgFhMPNSodhWtYimtThmVJUDwnVUM3VkpHMywoExALEQ8KEA0JEA4KEhALExENFhMPHxkQVD8sc1tMgGNMgF9DSjchSDgqRTkzKSEZFxEHFA8IEw8HFBAIFBEKFRIMHhgNNiULSzQYZEw5cVVBd1g8SDUeRDMjOS0hIxoOGhIHFxAGFRAHGBMIHhcKJhwKLyEKNiULPysQVT0oZks2blA1"
    ]
  },
  {
    "id": "F17",
    "name": "F17.jpg",
    "kind": "photo",
    "topic": "FP05",
    "sha256": "fbabfaea41b9f62b304f383e6b59fb10fb1889dfe5096feed304ceb9eb6cd48f",
    "bytes": 187865,
    "width": 1024,
    "height": 1024,
    "ai": true,
    "generator": "DALL·E",
    "author": "non",
    "page": "https://commons.wikimedia.org/wiki/File:DALL%C2%B7E_2022-11-07_19.47.06_-_A_robin_keeps_watch_over_encyclopedia.png",
    "license": "Public domain (PD-algorithm, Wikimedia Commons)",
    "url": "https://commons.wikimedia.org/wiki/File:DALL%C2%B7E_2022-11-07_19.47.06_-_A_robin_keeps_watch_over_encyclopedia.png#Licensing",
    "views": [
      "8fn88/n8ws/QwMS7kJSIuqSJmn1pZ2FQrJB+k4JtX1ZGqa2dUl1hnjI1rTY5p2BQ7vj83vL5d5CRu7apmpqJu6uUl4B0cnduuqSVo5aCdnRpsbeoeWNfozQ3sDg8qWNS2fH51vH6c5OYu7Onm5uJv7ahn4FxcXpzu6qboJF9dm1etrytcGVopDM4szk9q2hXtt7lxujybJKbvrSpkZKFwb2rnntnZXRyvrOmsqaVcWhat76uMWuHpjQ8tzk+rGpZoc7OrdjYeqCmwrerk5SIxMS1pnpgVW10vLGlt6KSfXJitbmqNXCQpzdBujo/rmtamMnJrtjVhZycppSAhHtnx8e4sn5fW3aAt7Kmv6qbgnhnsLOlPnmapzhFvDpBsG1cgru0mMvFZXBneWhLkmIlt6SBt4BiXXmGsa6jxa6fjINyqqueRnmVqjtKvjtBsm9edrazf6qgclw9e2FAfWE/x7aaxIlnYYGRq6uiyLOjlop5pKKTW4meq0JQwTlBtHBgl8bRbm5ffGRLh3BYj39kx7GN1I9hjZGLnp+UxqyZk4RwnZSClYx+sEhLwjg/tIiCpn5LZk0wgXxwpJNzwLSZvY1SvYNDuodKuIVIvodIuYRGuoZItoNHun5DxoVIxpBQglwxelYrdlk6el9BelEje08ce1AfflYog140iGRAjGhIkWhLlmVHlWE4fE0QeksQmoJepYtwpopnq45srY9ssZR1tZV3uJZ2upd1vZt6v558u598xKCDk25Ge08Ud0wSr4xur4trsY1utZN0tpR3tZN2tJF1spB1spB1sY50rohtrIVpon5kqn1cimMwf1kmybWOx7OMybWQybeTy7iUzbmV0L2Y0r+a1cKd2MSe2sWe2MKb382szauNc2BHfV41sIxvsIxvsItusIpvsYpwsotxsYtxsoxxs4twtItxtIpvtYtvtIlurWpafGtokYqExqCEyaaJyaaFyKSCzquL0LKRzq2PzKmMy6aJzKWMyJuBxpZ/v498tXNmg2FZl5mV"
    ]
  },
  {
    "id": "F18",
    "name": "F18.jpg",
    "kind": "photo",
    "topic": "FP01",
    "sha256": "0a3571992ba4b74ad326f69ffd281b21054394144a07392577062e75065058f6",
    "bytes": 172408,
    "width": 1152,
    "height": 896,
    "ai": true,
    "generator": "FLUX.1 [schnell]",
    "author": "FLUX.1 [schnell]; prompted by Emdosis",
    "page": "https://commons.wikimedia.org/wiki/File:Cute_Hedgehog.jpg",
    "license": "Public domain (PD-algorithm, Wikimedia Commons)",
    "url": "https://commons.wikimedia.org/wiki/File:Cute_Hedgehog.jpg#Licensing",
    "views": [
      "LDEhLzclJiseMTgpNj4rPEA0QUY8MjYnNjYnQEUsR0k7QTw0KCQcOjgsKiwjKjEjKy0iLTAmKjAhMDcpNDopQEI4SU1FMzYpOzssP0IxSko+SkM7KiYeNzUqMTAoJSseKy4hMTcjOUUpMTooNTosQEE3R0lBNTgrOj0tOkEwTE1BU01EKSYeODYtNDEoJyogKCseMDUgLjUhMDcjOEAqPEIxRks+P0I3P0EyO0MqS048T0pCNDApOzkxMjEoLC0jLzMhND0lNTciNzwmRks3dXxwnaOfpqqnpKuojZiPVVhCRD84PTgxODorNDYmMjsmNTcjPUgrQk0vRVU2d352ioR8d29mc2tkZGBglJqbl6CdPDgwNTEpNjwnPksjP0knQkswRFExQk8uSFAvdHp1nqesl6OpanF1TklJbWtpkZmbYGJfNzMrOjwqS1UtP08YRE0tSkktREMpUE00ho6Lj5KUfHp7NDU3YGlrgoqMgIWGhIqNTERDQkI7Sk5HNzUpTElBSEA2V0xEdWdgrLrAcG9zUktMWlZWjJ6kgpGTeoWJgoqNT0xJNDYgMzQeMC4bQjk0SD4nRT42bFdJlqCkTEtJKiEdMismPj45R0pIdoSIb3d6dYdpWm9GQkc2Ny4rPDg0VmNVXXFgUUlGe4OFSkdGGBQRDg0HLCgnNC8vQkVDZXF0b2dZT08xemRPRDstN0UmTWxWbVxPLSgiVlNNcGtkaGFYUUpBS0A7Mi4pLCsmRktKaWRRfmBTTzkxNzgqO0I2QEs4NDMpLCUeRkI6fnpucGheX1dMXVRIX1ZLXVVLVU5FVU9DZVBEY0xCfGBSU2BSV1pHXlhEZVtPbWJTZ15QaVxNV05BRD0zOTMoPTcrPTctOzYuQTsyR0I5TEY9RjoyRj83TEQ7SUE3QjowPDUrOjQqMSshKiQaKCMaLCYeKycdLCkhKSYfJyQdJiQeHBkVIR0WIh8ZIR4XIx8XJyIZHxoSHBgPGBQMFhMNFRMMFxUNFhQNFBIMGRgRGBcR"
    ]
  },
  {
    "id": "F19",
    "name": "F19.jpg",
    "kind": "photo",
    "topic": "FP02",
    "sha256": "4441ff3e12b83176ea472fccc138cb18ee00e9f03508388d548b0f310bce0406",
    "bytes": 219155,
    "width": 960,
    "height": 1280,
    "ai": false,
    "generator": null,
    "author": "P. Lameiro",
    "page": "https://commons.wikimedia.org/wiki/File:Maz%C3%A1_granny_smith_2.jpg",
    "license": "Public domain",
    "url": "https://commons.wikimedia.org/wiki/File:Maz%C3%A1_granny_smith_2.jpg#Licensing",
    "views": [
      "Xog1gaZdg6hecptEWX4uV3MfdJApe4ZFdokzQ1UdFhwaKzVENUFUNkJWKzVEERQUSWspb5NEe5xJX3wvTGcihao0m7dQkZtrlLFac5Y0OkwkKDE9KC44KjNAICYuExYYJDAZSGUeUnAfOk4bQlIWnLlGqc1psNJ4mr1cZoszNEQkKjUhQ1EyPUYkLC8bFBYVao4oeqE2faJCdJk5aoota4coocJbqMlghak/RVsuQFomcpc7cpY5dpE+aH00UlYmhKhBm79hnMFyibFZa5I3MUUaWnQjfJYuYnomIisbS2sijKtKmLdelrZpg6NSZX4xb5E4krRelrxkcptFSGkuaIgvj6w8laxAl6pEhJU6U2wldZEumrdcjLJcZ486M1UbL0AfXH00Z4w1PFshS2kmmLhOqsddr8popsBfobdZkahMM0caVXMuYYQ2NFMZMEsTSFcpdYk8eY8/WXQuOlEfjKxHu9R1v9h/sM15lLNffJxMSGYiW38gYIIiV3QhRVwdd5A/i6NMiqJReZBGUnotVXEpmLRVrMdjo79ZdpNJPVskbpsweKI7fZxEcJY1aoorfZxGmLVcor1xkK5YcJQ3QFgiQFQiZ4osYoIuMUAfNlgebJgzoK9xrKqRia5gbIw1dJU/krJblLVWia1LaY03Um8seZg9f5dKfqBCeppDYX82SnQfgqpRkLVjfKRNUnEuKDgZUHQhVXkhNEoeMEQbia9Fm6VsmKpzmLxxhahXephIKjobPFkiYYY3UG4wHisVT2EvZ3Y8cpgjZ40gRmMZjLFLp8lzpsh2ncFviq5eZYU5SWsmZowva44vXXooMkMZd50xgahAgKg7f6cxcZgmTWcnkbRbnr5qlLhidphKWoQmZYkwc5Y/fZ9Fc480Y34ijrFNmr1qi7JWf6c2d5oqIy8TP1geY4guVHQsHSsVYo4nia9MjbBWjKlVgZlBcoUthaNJhqZDdJcxVnYhOUsWYocjbpctdJw0cpoyYIUlQGgZbZc6gqZMg6FIfZI9coEx"
    ]
  },
  {
    "id": "F20",
    "name": "F20.jpg",
    "kind": "photo",
    "topic": "FP05",
    "sha256": "18ee7a1f7d7e975bfa38154b31d772da7fca2679ec1834d3fc1c8e70aac86485",
    "bytes": 254992,
    "width": 1280,
    "height": 853,
    "ai": false,
    "generator": null,
    "author": "Pierre-Selim",
    "page": "https://commons.wikimedia.org/wiki/File:European_robin_in_japanese_garden_in_Toulouse_-_facing_left.jpg",
    "license": "CC BY-SA 2.0",
    "url": "https://creativecommons.org/licenses/by-sa/2.0",
    "views": [
      "TFg7UmRAU2VBW2pOXmpUanJjb3Vqen16fYCBe39+hoeLgYOFfoCDfoCBgIOChoaLSU44U2M7T2M4WGhIUmQ/WWdEXWpJaHJbZnBdZ3NcbnhobXVkZ2pcZW9aa3VgdHtxXWVDX2tFXm5DY3BSXGxEX29EYXBEY29KWmRIY3FMbXpWa3RQamtNWWZBVmVAX2xLcnlManNMbnlTanVLZ3VIZ3RJZXJGZ2JES0VAUVNBg4pben9XcXFSZGtKWWg8XWxCbndObHVNZXNIa3hHb3pPb3hPZ3FIV0swPzMiQD5AaHBEa3JGYmdCb3ROa3dHa3dSbHpHbXhIb3hMc4BRdoJcdIBWbntMgm46X0IcUT8qV1pIanBVZG9IaHNFaXRDYnBCbHxGbHlIb3tNdIBNbXlJdX1MeIBTjXBCZkkbVkAWU05Df396ZGFXZ21TX25CYm9CdoFRa3pCcX9JbHhGbHZIbndOc3hTcl05VT4RRzUMQ0E2YWlIZmhNZWhSZHFIaXNLeoVVbXxEcX9NcXxScn1ReYJVe4JZYVtNUEkvRT8jQ0Q8cntObXpKa3lIbHdLcH1Ldnpab31LeYRVeYZadIFQc35TeYJTYWNYUFRKTVFEUFM6eINLd4JUcIBDcX5SmpuUbHZGfodceINReodTdoNSdoNSeohZbXlPV1pCVFc6cndMeIVNfYdSeoVOfn9kfHh9amVUZm1CcnxKdn9Mc4JPeIdSeoVRfIhQbXlMcXVKdX1LiI5je4hRd4NMfoRWeIBiWFhIYm48b3VQd4JPdoJIgYpTgYZVhYlVcXhJdXRJbWxIdHdXd4JQbntFbXtGbH1Lb3pNbnhLdHRbd3tZcXZSg4dQenxFfoFIbGxEcndJX2BIbHJNZ29HYmw2ZnVBaHdHgIRlgIVedXpUfX1YfHtVgIJSdnpMfXxPeHhMdn1DaXVBb31PaXJNY3M9ZnRAYG86fXR/ZWJVf4Zhioxod3ZNY2U/fYRUgIFPeHxJi45agodTdYBRb3tKanxDZHRCa3lG"
    ]
  },
  {
    "id": "V01",
    "name": "V01.mp4",
    "kind": "video",
    "topic": "VP02",
    "sha256": "68aaf5f4b7444d7b8cc6f8dd35f5ca19c72463608430a6af477fa9888657d41d",
    "bytes": 499949,
    "width": 854,
    "height": 480,
    "ai": true,
    "generator": "Amazon Nova",
    "author": "Amazon Web Services",
    "page": "https://commons.wikimedia.org/wiki/File:Amazon_Nova_Dog_Example%EF%BD%9CAmazon_Web_Services.webm",
    "license": "Public domain (PD-algorithm, Wikimedia Commons)",
    "url": "https://commons.wikimedia.org/wiki/File:Amazon_Nova_Dog_Example%EF%BD%9CAmazon_Web_Services.webm#Licensing",
    "views": [
      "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"
    ]
  },
  {
    "id": "V02",
    "name": "V02.mp4",
    "kind": "video",
    "topic": "VP01",
    "sha256": "6276e02282baa4d7702d63f25e668d4f0187abe46375ca6debf305beaa4d9fec",
    "bytes": 1380294,
    "width": 854,
    "height": 480,
    "ai": false,
    "generator": null,
    "author": "F ASTILY",
    "page": "https://commons.wikimedia.org/wiki/File:One_Year_Old_Siamese-Tabby_Cat_17_2015-05-09.ogv",
    "license": "CC BY-SA 4.0",
    "url": "https://creativecommons.org/licenses/by-sa/4.0",
    "views": [
      "PjY5aWRll5WWgn14hoB7jX56kHx5sLS9naCrr66yoox7mXtlooJpmIBxj3twnYl7SkFCa2Rjko+Pf3dvhHt0jYN8lYyGk42KkI+VsrO8q5yRw8DAknJcj3hrjHdnmYV4jIWAjoeCkYmEk4yFkoqEl46JmpCLnJOOnZSPnZSOp5iPw7+/l3llpaGgm5GMnoR1l5GLlo+KlY2Ik4uFlYyGenJwfnZyfnVymZGMm4yAj39zo5CDjnBcqqyzopqYn39smJGMlIyGkomDkoqEjIJ8aWVna2Vkgnp6jIKBi3pug3NoknlogGdWiIB7mo6ImnZfj4iDj4d/jYV9j4Z+joV9cmlnfnd4f3BsZlhUfG1jf29igWNQfG5jf3RrhnFjlHFXkZOciH94hnxxiH5zgHRsa19epp6efWxmXE1JeW1memtffGRUfnFnhXpyh3JkimpUdneCc3F9enFpf3RqfHBoY1lalIyNgXRwXk9LfnJscmNXfG5ihHZthntzjHRifGVVb257ZGFsbGJcfXJpaV1ZUEhLd3BwdmtpSz49W0xGcWNYe21if3JohXlwhWtad2ZcbWp1TkNAem9oal9eTUZJTUZJYVhZVk1PPTEyZVdRbF1SeWxifXFogHVrhXlwiX53Sj87eG1laWBfKiUvKSUsOjY7TEJCNS0vST0+cGVjfHBqcWNZeGtgfnJogHNrgndveW5qbmVjQz1HS0ZQNTM6U1Facm1wKiIiQzk5YFdYdG5uY1dUcWRadmlgfHBnf3JsgndxamFfPzlDUEpWPjlDh4SIenR1YFVPcmhgXlRQW1RTj4uRgnhzdWlge25mf3JsgXZxg3pyf3VwU0tOS0NGhXxzeW5lfnJqd21jdGljaGBanp2gko2OdGhhem1nfXFqg3hyhXpzgnhxg3hxg3hxf3NrenBngHVtenBmenBoc2lidWtmeXBsdWpjeGtlf3JtgHVwhHp0hn13gXZwfnRsfHJpfXJpfXJqe3FneXBnc2lhdWtkcWZedmtjdmpke25p",
      "NzA0YVxclpSUgnx5hH55iH13jHNyr7O9mp6prq6yo41+lHZeooFol3xtjnlum4R1RDw8YVpako+QfnZtgnhxioB6k4mEkouIjIuRr7K6q5qQxMPGlXNcjHRlinZnl4FziYJ9i4V/joaBkoqDkIiClYyHl46Jm5KNm5OOm5KOo5OJxMHDmntmopyamZGNmoFxlZCKlI6Ik4uGkoqDk4qEiYF9Zl1bfXJxmI+LmYyBjXpuoY+CjG1YpqeuopycnHtolpCLkouFkIiBkomCjIN8amVnaWFhf3Z4ioB/i3tvf25hkHhngGRRhXx3mIyImnZdjoeCjYV9jIN6jYR7gXZxcGdmioKCfW9qZFZSd2lffGxff2BOe2pdfXJog3BilG9TjY+ZiIB5g3pvhnxxfnNuhnx+pZ2diHhzWktGeW1nd2hae2JTe21hg3hwhHBkimhPenyHbWx5enFrfHFmeG5pd3BxpJ2dj4J+WkpHfHBrb19TempfgXRqhHlwinJhfmNQbGp4YV5sZ15ZeW5lc2tse3JyoJygi4B+Sj48VkdBbV5TeGpffW9mg3ZuhWxadWJYc3F9Rz49c2lhaWBcYVlXaF9kkY6XY1peOi8vXk9KZ1lOd2lee25lfXJpg3dth3t0QTkzcmZfbWRhKCQtLScvSUJGcWtsNS0yQDY2bmJgeW1mb2BVdWhdfXBmfnJof3Rsd21pcmhlPjhCR0RNODU9TUpUeXN2Jx4fQDY1VkxNenN0X1NQb2JYdGZcfG5kfnBqgHRubGNgPDY/S0ZRPzpDeXZ5gXx9WlBLcWdfXlVPV09PbGVqiYJ+cmVdeWtjfXBqgXVwgndwfnRuV09RQjo/hHpzeG1je3Fnd2xjcmlfZl1Xh4OEpqSocGNcd2ljfG1ngXZvgnhxgXdwgXVugndwfHFpeG5lf3RreW5leXBmcWdgcWdiiIOCcWVedWdifXBpgHRugXlxhXp1gHVufnNsem9nem9mfHFnem9meG5lcGdedGpibWNbcmhgdWhgem1m",
      "NjAzYFpalpSTgn55hH55iH15jXJwr7S9mp6prq6zo4+AlHZgo4Jpln1rj3lumoNzQzs8X1hYk5CRfnZugnhxioF6k4mDkouIi4qRsLK7qpqPxMXIl3VejHRli3dnl4BxiIF8i4R/joaBkoqDkYiBkYmEeXBtm5KNm5OOm5KNo5KHw8HGnX1po5uZmZKPm4FylpCKlI6IlIyGk4qDk4uEdGxqgXh0e3Ful4+KmYyCjXptoZCDjm1Ypqaso56fnHxnl5GLk4yGkYiBkomDjYR9bmhqcmtpfHV2ioCAjHxygG1hj3hngGRRhHt1l4yIm3Zej4iDjoV+jYR7jYR8hnx5cGZkgHl6fXBsZFdSeGlgfG1ffmFOe2ldfXJog3BilXBVjY+ZiYB6hHpuhnxxhnx7kYiKqqGhiHl0WkpFeGtmd2dafGNTfG1ihHlwhHFljGlOfX6Kbmx4fHJsfHBmeXFxmZSYpp+ejYB7WktIfnNub19SempfgXNqhXlwinNif2RQbGp4Yl9tZ11aeW5lfXZ1mZeckI2RjIF/Sz49WEhCbF1SeGpffW9mg3duhW5ddmNYeHaDSD4+c2hgamJeZl1bend+k5OaZV1gOi8wYVJMaFlPdmlee29lf3Jpg3duh3xzQTg1cWVdcGdjKSUuLCkwUElJgHh1Ny8yQTY3cWVjd2pjb2FVd2lffXFof3NpgXRseG5qdWpnPjhCR0RNPjxET05YfHd6KCAhQjc2WU9Pe3R0Y1dQcGJYdWddfG9mf3JpgHVubmVhPDY+TEdSQ0FLd3J2hoKEWlBKcWdfYFZQXFVVYltcenBqc2VceGxjf3BqgXZvgnhwfnRtWVFSQDk9hnt0eW1lfHFneG1kc2lgZFtVjImKnJibb2Jbd2lie25ngnZwg3hxgnhwgXZtg3hwfnJqeW5lf3Vrem9lenBncWdge3Nwl5SWb2NddWdhfXBpgHVug3lxhHxzgHVvf3Rse3Foe3BmfHBne29meG9kcWdfdWtkbGFZc2dgdGhhem1m",
      "ODE0YlxclpOUgn16hH56iX14jXR0r7S+m52prq2xoo19lXdgoYFol31tjnhtnIR3Qzk8YVpbko+RfXVtgXhxioF6k4mEkouIjIySr7K7q5uQxMPFlXRdjHRli3dol4FziIB8i4R/joaBkoqDkYiClY2HmI+Km5KNm5OOm5KNpJOJw8DDmntmo56bmpKOm4FylY+KlI2IlIyHkoqDk4qFg3p2cWhlfHNwmY+LmoyCjXttoY+CjWxYp6iuo5ydnHtolpGLk4yGkYiCkoqDjYN+a2doamNifnV3ioB/jHtxf25ij3dmf2RShHt2mIuGm3Vej4iDjoZ+jIN8joR8hHp5ZVtbg3x7fG5qY1ZSeGlgfG1ffmBOempdfXFog25hlG9UjY+ZiIB5hHpvhnxyhn14g3p7pZybh3dzWktHeW5oeGdae2JTfG1jhHhwhXFkimhPfX6Kb215e3FrfHBmcmtqh4GDqqKii356WktIfHBqb19TempfgXNqhHhwinJhfWJQamh2Yl9saF5aeW5ldGxqj4yRk4+SjIB9Sj09VkZBbF5SeWlefW9mgnZthWxcdmNZd3aCSD4+c2dhamFdZ15cdnN5kI+WZVxfOi8wYVJNaFlPdmlefG9lfnFpg3dth3t0QTg0cGRecGZjKCQtLCgvTUVGfnVzNy8yQTY2b2NieW1nb2BVdmhefXBmf3JogHNsdm1odGtmPjlCRkNMOzhBSkhTenZ4KCAhQTc2V01OeXN0X1RPb2JXc2Vce21lfnBqgHRvbGNhOzY+TUhTQj5JdnJ2h4OFWU9JcWdfYFZQV1BQamRniIB9cmVceWpjfW9pgHVwgndwfnRtV09QQDg9hXtzeW1jfHFod2xjc2hhZl1XiISFp6Wqb2Jbd2lie21ogXZvgnlxgnhwgXVug3hwfnJqeW5lgHRreW5leW9mcWdgcWhijIaHcWRedGdifW9qgXVvgnlxhXtzgXVufnRse3Boe3BnfHBoem9meG5lcGdfdGpjbmNbcmdgdGdheWxm",
      "NzA0XllZlpKTg357hX96h3x2jHFwsbW/m56prq6yo49/lndho4Jql3xsjnlvm4R1PTU3XFZWk5GSfHRsgHdviYB5k4mEk4uKjYySsLK7qpqQw8LFlXNcjHNlinVmmIByhn56iYJ+jYWAkYmCkIeBkYiDk4qEmpKNm5KNm5OPpJOKxMHFm3xnopyZmZGOmoBxlY+KlI2IlIyHkoqEk4qEc2tohHp1fnVymI+KmoyCjnptoZGEjW1Yp6etopydnHtolpGLkoyGkIiCkomDi4J8bGhpcmpoe3N0ioGBjHxyf21hkHhof2NQhHx3l42JmnVekImDjoZ+jIR7jYR8jIOEZlxcenNzfXBsZllVeGphfGxffmFOempcfHFnhG9ilG9Ui42WiIB6hHpvhnxyh397joSGpZyahXVwW0tHem1nd2daemFRe2xhg3hvg3BkimhNgYOPcXB7fHFsfHBmfXZ2mJOWpp6dinx4XExIfXJsbl9TeWpegHNphHhwiXJifWNRaGV0YF9sal9deW1ke3NzlZSbkI2Ri399Sj49VkZBbF1SeGlffG5lg3ZthWxbdWFWfXyJSD9Ab2Vdb2Vhb2lseHZ7nZ6lZl5gOi4vYFJMZ1lNdWlde25kfnFog3dthntzQDc1bWFadGpmKyUuLioyVk9PiH9+ODA0QDU1cGVkeGxnbmBUdmhdfG9lfnFnf3NsdGpmeG5pQDpCQ0BIPTtERkROd3J0KCAgPjQzVEtLe3V2XlRQb2FXc2VbemxkfW9of3Vta2JfOTQ9UExWSEROc29zj4qNVUtGcGZeXlRQVU5OZ2FjjoiHcmRceGpifW9pf3RvgXdwfHJsVEtOOTI4hHlyeGxke3Bnd2xjcmdgZl1Xfnl5sLG2bmJcdmliemxngXZwgnlxgXdvgHRtg3hvf3JqeW5kgHRreW9leW9mcWdgbmVeiYSEcGRedGdgfG9pgHVvgnhxhHt0gHVtfnNre3Bpe3BnfHFmem9md25kcWdedGpibmNccmdfdGdgemxm"
    ]
  },
  {
    "id": "V03",
    "name": "V03.mp4",
    "kind": "video",
    "topic": "VP03",
    "sha256": "ba2e1d4518a09cdf90f02113bdd4db6be82a0c728e29fd96e0eb58f2d93e6638",
    "bytes": 568928,
    "width": 720,
    "height": 480,
    "ai": true,
    "generator": "CogVideoX",
    "author": "VulcanSphere",
    "page": "https://commons.wikimedia.org/wiki/File:Late_Afternoon_Swans_(CogVideoX).webm",
    "license": "CC0 1.0",
    "url": "https://creativecommons.org/publicdomain/zero/1.0/",
    "views": [
      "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"
    ]
  },
  {
    "id": "V04",
    "name": "V04.mp4",
    "kind": "video",
    "topic": "VP02",
    "sha256": "231b495791e917be364468d81242ad471adaf791dcbcdbd1b5ce14f4770122b3",
    "bytes": 940545,
    "width": 856,
    "height": 480,
    "ai": false,
    "generator": null,
    "author": "Subhashish Panigrahi",
    "page": "https://commons.wikimedia.org/wiki/File:Puppy_playing.webm",
    "license": "CC BY-SA 3.0",
    "url": "https://creativecommons.org/licenses/by-sa/3.0",
    "views": [
      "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"
    ]
  },
  {
    "id": "V05",
    "name": "V05.mp4",
    "kind": "video",
    "topic": "VP04",
    "sha256": "da268f0167c2639b88e9fbb55797fd53147b959a137ceb26b16d7975831053f3",
    "bytes": 664799,
    "width": 854,
    "height": 480,
    "ai": true,
    "generator": "Sora",
    "author": "Sora/OpenAI",
    "page": "https://commons.wikimedia.org/wiki/File:Photoreal-train.webm",
    "license": "Public domain (PD-algorithm, Wikimedia Commons)",
    "url": "https://commons.wikimedia.org/wiki/File:Photoreal-train.webm#Licensing",
    "views": [
      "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"
    ]
  },
  {
    "id": "V06",
    "name": "V06.mp4",
    "kind": "video",
    "topic": "VP01",
    "sha256": "9603a61da5d417eff62627acf27d888d25eb5aa8fe86e5746b0b587ccc4dd23e",
    "bytes": 2023188,
    "width": 848,
    "height": 480,
    "ai": true,
    "generator": "Sora",
    "author": "Sora/OpenAI",
    "page": "https://commons.wikimedia.org/wiki/File:Cat-on-bed.webm",
    "license": "Public domain (PD-algorithm, Wikimedia Commons)",
    "url": "https://commons.wikimedia.org/wiki/File:Cat-on-bed.webm#Licensing",
    "views": [
      "tFgoslUns1Unq0wlpEgknkQlmUEllT8lijcigTIggTIgezAgeDsrfVtLZTAi58GNlUooqGpGnlg2kV1GpmhNgFA6s4Rod0Qxw51/fEk0oIxzmH5mqJl7indgZTQl8cuWgkoyq5N8sHVUn4Zwxpp8gl9L2rmZi2ZQ0LuduqiNtKaKrJ6DlohuaVtNaDor9M6be1hGjHhmrIFnj3pny6uMyqSBzr+nxrmjuKuVuKuTq56EkoRseWpTXFFDXz4x8c6dhXdnkINyiXxt17mXy4pbk1gxsJ2HrqSSlYt6mo57qJ2Ih3pnZlRDSTsyVDkzkG1Wk4l5iX5uiX9w0oZD4J5VmWo/ak87YlVIaF1OlYt4k4l3iX9vZlNFYDo1v4Jre0xBiYBxgHZnlnxh35JD8bltt4piXUc4WU5DenBgn5aFjoZ3iH9ydWNZe0hC4pyCpGNQh35wfnVooH5Z455O6q9mqmNPW0Q0pJyMrqWUkop8kYp+dnFoi4N6r3tp4KCIw5F9TEZCYFZOj3NV2pNI6q9gzphbVUU6y8S1rKSYdnBrfH57q6ujoaOdfHtzZVxTbWpiQz49SUA7eV1FyodB15xXwZdkYFRLp5CGrZOImJeTZWpsoqWim6Cda3FzS01NV1dTTUhFSD06WDwwpW08qnxMm3RKa1tTzKSUwbKpp6ijWFxflJiYfYKDcnl8qKqkeXp1RkRFJycuiISAeGdbbFRAfG9gt7axubq3paalkZaXoKWmcHV2X2duo6ioqa6rnKKicW9rPzw7dW9pdGthXldSfnt3s7e4wcPAtri2qKuskZeab3V6a3FzjZGRiI2Nd3+CNDg/ODg5ioJ7Yl1WZ2JdaGVij5KUqayutbe3mZ6fiY6RdHqAmJ6gpKutjZKSNjxELC4ySkpLe3ZxUVBMYl1ZbmtnlZSUlpiaj5KWeoCEiI2QaG93gYqRg46VmZ6fdnp7LjE1bmxramdhWFVQcm9sgH16WFpbf4GBg4SEeHt9goiMlp2goqeqkpeae4SKmp6c",
      "nEsmols1plk0iEw1omJHf0QurXxif0QtqoBniU84hGtYlnZenYxxmotvViQbzap8k1k9lH5txYxniG1c1a6Qb0Qy58eliFU8xa6QuaGFsqWJraCEjoBmdWlVTyMc2LSEiV1IeGZYuottfWZX07aawKSP08Gox7mjvK+ZtqiRqZuCl4pxcGFLWE5APx8c3bqLhHZlj4FwinlpwrKb49O80aqLuoxp1cm0y8CurKGQn5SDhHhoZ1VCPzUuNSEfuJVuk4p6h3tqi4J0ybuk05xs4JtalV42qZeFjYR4dGpea2FVcGdaZVZJRTAsoW1ec0Y8jIJzgXZnenRouIti03844qhhmWtEXko7TEE8WE5FYVlPbmVaaFpQgEZC14x3j1pLiYByg3lrfHNnvXM34JFC7bhzpXZiUj80WU1EY1pQc2phVE9Lcm5ojFlTz4p2t3RfTkZCaWBWc2FS1Yg/3JJG251Xg007RTcympGDYVpWgH55qKeelJKLj4F4l3dpkXxwPzo6Qz06c1E615NKyYFD3qFajWdEJycvh3t2fnp5fH9/lpiXn6Kfio2KPD0+QUJDVVFOQDo5Uz0zyY1LsnA+vopTQzYyMSgykXp0qaikVlpeh4qLlZqZXmVskJKOb21nXFdVNDI1bGhmpYtwjl88kmdAdXN2uLm1qquplZiYnqKhfoKDeH6Cj5SVq6+rmp+dm5aPNDU3YVtXgnpxb19TV0Q6s7a3wcPAuLq3qaurjpSXfYKGUllgjZOVnqOjmJ+hUlNUMTI2gXlzZ2FZZ2FbY19blJaXpqqsubu6oqSkipCSeX+Ff4OFpaemfoKENz5HMzU5NDU4ioV/U1BNYFxXbGhkjYuLmpydk5ebgIaKio+SY2lwg4yUgYyVmJ2dY2ZrKS0yV1ZXe3VuV1VRbWppiYWBZmZmgIKDh4eJeHt9gYaKlJqen6apkZebipGWk5eWhX92b2dbWFNLRkVENjw/Ji44KjE5TlBQd3t/YWVoYmlvio6QlpmbjpOWYGtxlZqa",
      "iFE2o4x3vIFdkXhmzqSHeVE/4sKgd0Qu0LSUonhesaSLr6OGqJuBh4J3WDgxz66Ag2FOjXppt4ZqrZqE1b6k08Cpx7Sbr6GNnpB6joFtua2U0cWs2M21V1xdTj04yqh5iXxrkoVzh3pryLuj4MOmnWdCs5J1v7OcdWhZf3Nk3NC339O71863Q0lOOiwqvZxsk4p5hntqiIBxyLyn4ruNx39De1ZBlYd1IhQbyLqk49e/29G8y8WyVFZUPjAqnYRdjIJygXdmf3ltk4x+6sGH1JhWYkIwTz82WDc438233NO+z8q4v7utYmFcRj43aVdAfXNngHdnfHNlcF1J4p9W1ZRqhlpDQjYyc01F0bmmxcGzvbuuqaqjY2ZkS0ZBS0U9QDs6ZFpQamVdj2lF56VZ0ZRUmGhCTkdDnXRr262bu7itgIOBjY6HeHx2g4J4a2pkUUtIPTc3XVBHpXdK25dOxIdNfVE2cmNTsKSXvYZ7raqhpKSag4WAlpaQZmhnh4mEPzw7Pzo5VEtHlWc+zYdBo3RId1M6mIBklY+Kemtrj4J+trSniYyJlJeTmpuVen98gHp0JictdXJwhHRneFI4h148aFxXoJmMh4eGqammaWxusrGojZGPo6ahhYuJio6LT1FUREA+gXpxZF1VZFtVT0E6nZ6ev8LAoaSjcXV2e3+BqaynmJ6cm52aZGxuoKSgLTA1RURGe3VuWlZRaWJaamZhkJCOoaSlrbGvkZaWcnZ2cnh7lpmYkYqIbWpul5uZNTc6dXJuYF1YWFZScW1pe3hzcHBwmpydd3x/lJeYcXZ4WF5jUVdfpHxzm3JvhIqMjYN2X1lRUU9KREVFMzg9JCw3PkFFXF5gjJCSWl9jX2VqOD5GPkJKp2xkWkNMf4aKWFFIRURBPT9AOj4/NDk9Y2RkTk1NYmRmgIOFfYKGY2pwh4yOenx+dGJkY19nfYGFUkpBPT49ODs9ODs+U1NQWFZTbWlmgIGBdXZ4Z2hnNTtDi42PdXd3h4uMfoCAZ2xv",
      "oHVbc1ND162McEk36cqok2VQwqqQsYVpnot1upx9lYJrp5mAkYNqfG9YYD0zimpOh3ZlhXRlq493qZR/2cat4tG7zqyHu56EqZuFdWNTJBkeIRkhMicoV0s8QSomjnBRlot7in1skYV0s6eU39C55MGX1IpRcEg4YlVLTCsoMxodCgcUDwwYcWBLQjIsi25OlIp7hnpqjYR1ppyM1K6K2pVS0YhEf0ouIRgduXhlpGhTSSUnbWZga2JWS0A3fmZKjIJ0iH5vgnlrdGldyXw93ZFCxYhKeVE4XDgqxYBo2ZJ1pGxdraSTXVRJR0A4VUg4TUZAd21ge3JmiGpN1YY80IE4pm9CcVlKpYt3xXRk5p6EuZqFhX90UEtETUg/Wk9CQTw7RT48WU9IpXpQ2ZBDs2czl2pFl42DxrysnWNc3qWJl45/XVpTYFpSU1JPWlhTX1pXQjs6Qjg2kWQ60ItDp2c7QS4qkYuFu7Sqa1xaxLOdjod6cG5nMThAS05TZGVkk42GOTY4UExMjXNfp2k3sH1NIx0kOiwzkmths6OVvbSja2tmMDpEGyEvioyJiImFkoyGNDQ3U0xJhXx0cV9ScFdEYVtcqqqogXl4v7quubSoHSc1Iiw6R01UnZ6ZdHl4WFhXKywygXlyZ2BXYFlUU01KiIWApqmpmpuah4qKu7mwMzpDP0ZMhYiGioyKbHN2MDI2OTk7f3pzUE1JY1xWaGJbhoOAmJqan6KjmZucd36Dcnl+bHF1lY+OiHVyg4eJWVhXc2xkbmdfWFRPV1VUdXFuXV5dioqLenx/gYSIfH6AbnJ1WF1ifW5unVpYfXp+gnlrUkxFRkVCPD8+Njo+Ji02ODxCVFRWhYaJaW1xZWpwSExUP0NKjmxnUik2Y2NsX1ZKR0M+Ojw9Oj0+ODs+cG1qVVFPYF9geHh6hIeLXmNsgYWIf4CDf3t9alphj5GRYVpQQD88ODs7P0FAVVRSYl9aXVtahoSFhYWHbWxsR0pQeHt9goKDd3l7j5CQX2Fi",
      "pHRVeFtM1qmEdE896smndEEuzK+QpWlJpo52vo5tiHdks6SHnY5yjH5kXDYsl3ZXi29adl9Rx6CCh2xb38Wox66XzLqjwa6YrJyFinplSjw3XVBJW01BY1ZDRykknHxajoJxjX9uhndnwbKc4M+549O81rCIpoRshGtVRzAtHBAZCwcUFA8YY1RANyYkm3xYlYx7iX1sj4R1rJ6Mvo1y0J1y35dShE42KRoen2BQbkE3KRQdTkhIc2lbRjgxkXVTkIZ2hHpqhHxulmRCsFUozXg04JVJoV4zMR4gyoVxyohrilNKppyNYFdMSUE5blpDaWBXgnhpf3ZovXM5umcu14U5u31Fo3pYeltQz35o3Zd9rot3lo6BVk5FTUQ8UEQ4PDc3VExFX1ZNwnc3sGkyw3Q1gVE1lIR4uq6gsGNc36GEpZiHVlNOVVBKWVVOWlVPWlRRPTc3RTc0vnw+vHg8ikcrTTYuqJ+WsaiefmJdybGZj4Z6eXRrQkRHPUFIWlpZaGNfPjk5PTc7jmVDtGk0ZTMnJh4kc2JhknJrppeLvbOhfnlzNz5EFx0seXt7iYmGpaCYLy8zTktMkYZ9gWBKek45U0pKj4KBiXJswbmrz8i6KzM9ISo4NTtGl5iUdHh3WllXLi8zeG9oZV5XZl5VSj8/g4B+s7a2iouKkZORysW6SU1TNDtDdnl5iouKbHJ1MzU4MjI1g312V1JMZl1VZl9YiYaDlZeYrK6vlJaXfoSJa3B2c3d7mZSSenFyeH6CPT5BZ2JdcmxjVVFMYFxYfnhzd3RxoqKifX+Dk5aZdHh6cXZ6VVthem1uqGJcfX2AioBzVlBHSkhCQUE/NTk9LDI4LjM7VVZYgIGEZmpueXx/UVVaRUlQimdiVys2bGpyXlRJRkI9OTs7Nzs8MTY6WFhaT01NVVVXgYKEfH+CUldfbHB1ZGZqgXV3Vj9KgYWIWVFHPj46Nzo6PD4+Q0REYFxXXVpXgH5+dXZ3cHBwR0xTdnp9gIKEcnV4i4yMZGdp"
    ]
  },
  {
    "id": "V07",
    "name": "V07.mp4",
    "kind": "video",
    "topic": "VP05",
    "sha256": "1bafaa660d1d11760bf12ecb6a18e46001f4b33ba327b3fae9ce9fc4a5add0c7",
    "bytes": 3359539,
    "width": 848,
    "height": 480,
    "ai": true,
    "generator": "Sora",
    "author": "Sora / OpenAI",
    "page": "https://commons.wikimedia.org/wiki/File:Borneo_wildlife_on_the_Kinabatangan_River.webm",
    "license": "Public domain (PD-algorithm, Wikimedia Commons)",
    "url": "https://commons.wikimedia.org/wiki/File:Borneo_wildlife_on_the_Kinabatangan_River.webm#Licensing",
    "views": [
      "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"
    ]
  },
  {
    "id": "V08",
    "name": "V08.mp4",
    "kind": "video",
    "topic": "VP05",
    "sha256": "032e96b15c249265368e0b64fb39606f5610cac7c13e367d09c428a4323382a5",
    "bytes": 2824344,
    "width": 854,
    "height": 480,
    "ai": false,
    "generator": null,
    "author": "Bernard DUPONT",
    "page": "https://commons.wikimedia.org/wiki/File:Red-billed_hornbill_(Tockus_erythrorhynchus)_feeding.webm",
    "license": "CC BY-SA 2.0",
    "url": "https://creativecommons.org/licenses/by-sa/2.0",
    "views": [
      "fGtXhXRfhHJcppN9jXtkpZN9o5J9no12koRsiHxhoJh3o6ZznJByno13iXhkn417hXNfZFM/jXtpiXdhmIdwkoJqhHJbloRufnFXg3RjnY97hXFZloppqZeDo5J+gnFejHtjiHZio5F/nox6h3RfkX9qfmxVhXJZjn1ropqaqI2CeF5JjXtklYNukoBsjn5qo5N9lINsnYx3no16o5B8oI54qpmEpZN9em1eu7i4no6Aoo98f2xYemlWbl1Ifm1amot4qpmHno15nYx8jHtrk4Rwl4d0nY5/cGVdop+ajH5rk4Bsi3tpiXlnfGpZcF5Mm4p2lYVyg3RglINylodzk4Juj4Bvm5SSlY2NnpmbgXJgindjlYFwgG5dhXRbl4NsgG5cg3FekYBtjXpjh3horJ2Lt6yjtKmmp52cpJ+iempVaFdFalhMaVhJg3Neg3Nhe2pdempWiHdijHtoqpyLlYd2raajoJiXm5mcp6Gdf2pRc2JShXNllYNxdmRTfW1dhHFggnBfhHFhhHNih3ljoJSMs66tsa+z1dTWgXVnVkIrZ1RFc2BRY1JEjnxuhnVmbl9QaFlKeWhYgnFghnVgmJCIV1ZbpKCd6ePaWUw+WkQvcV5RfmxbkX9wh3Voh3Vof3Fhfm5chHJikYBxdmVTfHFqf32FoJWIoZaJVEU4a1lKfGlckoBwbVpMhXJjfm5eaFdIfm5edmVVZlVHallMhYGFaWRiZ1pMal5VcGFQiHZllIFwiXZliHVmgm9ihHJihnFgeGZVY1RKemhYeGhZiYyUWUs8PjElTjwvblxMj39qfGtZeWhXhXNegW9geWdZg2xSdF5FgmtPdl5EdWledXR4Pi0bKB0URDIkYU9BfWpZfGpVfmxagG5chHFidWFUaFI6gGpUeF05XEo2eHV3b2ZbWEIqXkk0ZU41bVdAeGJNgm9ba1tMjX9tcmFQiHZneWlWe2hXX0szbF1QcHJ5X1JDXUcsTTgiZE01b1k/kHphmIRviHVifW9gg3RjfGxX",
      "jHtnmYdwn415hHJdinlmnYt3rJyHqpuGlZBtoJB4oqZnpJh6pp+Im413hHNcjn9ocmFOfmxVno14nYx1ppV+qpiFmYhzmYpzgnZcmYl0nqRzmIlqoJJ5l4ZxkH5rkH5rdGNOeGlWk4RxkH5qiHdedmVPgG5Wh3lgdGVQiHpmdGdNgW9VnI1zsaCMkYBskIBsjnxmmYhzoI97l4Vvl4RsjXxlgm9WlINwjXtog3Zic2ZOg3FblYRwj31pjn1qiXpnoI96oI97n458no18pZR/qpqFrp2JlIVvl4l5nJSJnYp3loNwf21bcmBMZ1VDi3poqJiDl4l1oJB+iHdmk4JujH5pk4Z3h3tvzMa/xsPAl4h6kYBtjXxofGlXgG5agnBdi3tneGhUiXdgfW1dkYBvpJSAqJ+doJiXp6Kjb2hkloBxiXZjfmxchnRgkHxklYNzf29binpmiHNbo5SBq52KsaWbsKekoZeWpJ+hj4Byc0MybVxMVkY2gG9biXVmbV5Nj35pgHBchnRjoJF8n5F+pZ6aqqWkpKKlqKSkgGtTcE47hHFhl4Z2gm9ffWpdjH1uaFhGdmZUe2hZe2xXopiOnpqak5OV3Nzch395X0kyTjosdGBRVEU3fm1hjnxte2pcemtZfW5cgG9egXFef3JkW1thqKWh5t7SYllQX0w5ZFJEhXNkkoBvhnNlgnBjkYByc2RTe2dSgG9gfGtZf3Rvf36Cf3Rmuq6fXk9BY1NEfGtejnxtcV5SeWZZhXNkjHpqfm1beGVTbV5RaFdLioqPW1VQWk1BWExAYFNHgnFhlYRxiXdlh3Rjg3FifWxdeWhYdF5LbltNcmBRgHFigoOJTj4rNSkeOy0hdGFScmFSkH9rcWFSiXZifmtchHFjYlBFaVQ9gmlLe2JFgnx4dW5nUj4nOSwfTDomVkQ2c2BOeWdVfWtZcWBMi3hogm5galdLh3RmaVQ9Tz0tdnl/ZFhHXUkwVkEqTDkkaVY/e2ZNkn5oaVtNgXNjd2lZf25fhnZk",
      "fm1bhXNbn416iHdhk4FuoI56qZiCo5N+ioNhoJB6pKtnq56BpZqEmop1inhikIFsaFdFe2pVmIdzlIRspZJ6l4ZzloVwkYNrgHFal4ZylJNujX1dn5F4o5J/inhnjXtognBakIBsloZzkH9rhHJcfm1Xc2FJinpjdmVShnhjdWZMfWtTmYhxpZSAl4Zxk4NwlIJslYNuoZB8m4lzn4x1mIdxm4hxjn9rkIBrgHNdf3BZhXNekoBsjnxohHNhgXFeo5J+n457m4p5k4Nyn457m4x3o5OAlIVwppmCgXNcmoZ0l4ZxgG9eZ1VDZ1ZFjHtpno97jH1pmYh3k4NxkYBsi3tnk4h8iH51hnxrd2lVlIFtkH5tjX1ohnNgg29bgm9ehnZignJejntidWZWo5KBrJ2Kr6amsaenpqKjnpmPe2pWgW1abltNhnRekXxplYN0e2pXg3NehnJcqpyJm415qZ+VsKemmpCPqqantLGrcWRUalhJaFdGfWxZg3BibFxMjn1ofm1agW9flodxjX1qrKSgsqysp6appKGgiIB5d2FRinZok4Byf21egm9ikIFyY1NCd2ZVgG5efG1Xo5aHtK+tmZia6unnhX53VkAtUz4yc2FTVkY5h3ZriXhoemlcdWVShnRihHNifm1cf3JlVlZcrqmk39bKa2FYW0o6cV9SkoBxlIFwfmtfgm9lkH9wfm9ddWFNbVxOb15Oe3V0e3h6dmpctquda1xPcF9Rh3ZoiHVncl9TfmtfiXZokH5te2lZZlVIcmJVcGFTiouTXVRMTUAzSDswZVVIinloj31rf21cgW5cg3FheGZYbFtNcFhDhW9YdmBLd2tcf4CGRDQiJx0UPS4ialhLc2JTjHpngnBfi3hjd2RWfWpeZlRJdGBOfGNCZ1E5f3x7fHNsWkUsSjssWUQsYlFAcV5LeGRSalpKd2ZTi3lninVoalhMgG1iWEYxYVNIdXiAb2BSYk0zSzcjUT0pZlI/iHNamYZxbV5PfnJidmhahXRli3po",
      "fW1bbl1KiHZjno51no13ppR/pZOAl4VxkINqhXdenZRyoJ50mo5wnYx3iHdjnYx4hXRbeGdUmIl2iXhlhnRdhHNdcWBJj31oem1VcGFSgXRcdmZLlIZpp5WCoI99gG5coY95j35onIt2n416kX9lloRviHZgjnpjjoN3ysS9aF5HgG5ZjXtmkX9rj31qjn5rmIdzpJR/nIt4oZB9opB/oJB7q5qGpZSArqSan5aOmIVxoY98emhUemlWbFpHf21boZF8n497mIh0loV1jHxpj4Bsintnj4N7g31+h3ZvjXxmkn9tjHxpg3Jfe2lYblxJgHBbgnJefm1Zh3VhgnJinYx5oZODl5GSopydiXh0e2tWhnRfj31re2lYhXJZkXxqhHVke2pWlIFsjnxnq5yKoJF8saehr6WjnZOSm46FhnReX1A/YVBDbFtJhXNhhHFigXFdg3JegW9el4Zxm4t2gXBcs66ul46Nl5SWmo6Df2lReGdYiXhpk4FwcmBSemtebl5OZ1ZEemhYeGdSf2xRiXhnm5WSvLq83dzeintsQzMmZVJFbFtNY1NIjnxwhHNkgHBegHBffWtainhmbFpHiX55kY2QsKum5N/YeGtYWko5fm5hhnRkk4FyhnNniHdoalpKfGpXeWZVfGpZc2JUfnd1enl8oJWFmI1+cWFQeWhag3JkgnFlbVpNhXJkemhaiHZlfGpXZ1dJbVxOcmNYhoeQYFhSVEY5W09IdGNUiXdnjnxqi3lpg3FhgG5fhHFihG9XeWRNdGJQdmJMfG9ienp/RDUmLCAYXEo8Z1ZJjHtpeWlYfm1bgm9cgm9hcV5TZ1I6fWhQeV87bVc9end5bmZhRDMiQjQjTzwrZlVGdmNTfGlVbl1Nh3VjhHBia1dNfm9gdWNUXEcvU0c9e32GY1NEXkgwTzkmWkUya1ZBjXlkc2JRd2lYiXxrdF9Rh3RmaVtNeWVOdmFKgHt4ZmdralhDUz8nV0IpbllCcFk7iXVci3ljhnRjh3xrfmxafGpY",
      "kH9rW0w5g3Jfi3tkl4Zvnot0j35ql4VxjH9kf29akoVrkoxukINhoZF8mol3jXtpjn1ki3plno16nIx4iXdhiXhiemhReGZOiXpke2tXf3NcdWVMiHdenIp3no15j39soJJ8lYNtmol1m4p3oI54nYx1oI55oI14iXlmloVueWxWiXhkh3VgjHpmkoBsgG9dnIx3qZmEno17no59i3pomIh0mop1n497mIp1oZN9hnRfmoh1jn5rf25bYlA+cF5Nk4RvkoJvg3NflYNylIRxk4Jvinxnn5OGfnVudm9gioSBgXNnjn1rjnxohnNgfWlWfGxYgHBakYFtjXpjfW5eq5qIo5OBraamraWlsKuuvru5j4qFfm1bbVpLh3RdloFvdGRUfW1Zh3ZjinhjqpyJkoJvqp+Vr6emnpORop2eYlpXcVtRcVlKeGZUdmRTfWtch3ZjfWxYhHJgh3Zkinlji3dhr6ejraiopKGjoJybaVVCemFSdVVHlYJzf21ggHBicGJRaVtJdGFRgG5cgW1TiXhmsquroZ+i4ODfnZOITDwtWEg8Zkw+bFpPkX5zgW9hfG9df29ag3FgjnxqdGJRbWJbW1xkqaWg4NjOh3prYlBAcmFUlIN0jntrf2xgg3BjaldHgG9ceWdVZVRFallMfnd0cW9zbWBRmY2AZVVFfGtdh3Vnf21hcV5Tg3BjiXZohHJheGRRY1NHemhXd2ZXh4iQY1lSPjElQTQqbl1OkoBvgnFfgnFgf21agm9fdGJVfmdKeGJHgGpOdV5Ec2daenuBOiwcIxoSRzYpYVBEgW9gg3FehXNhindkd2RXcl9Va1lFgm5adVo4Xko2end7cGdgVEAoVUQwX0oyaVdFb1tLfGlVXU4/hXJhjHdmgW5hd2lYd2VZXkk0cWRbcXV9XE5BYEswSjciW0YyZ1M9lX9oiXdmeWlagnhnblxPjXtraVtQd2FKbVg9dW1lYGFjc2JQVkIrX0kya1dAc1w8cl1EemhSkH1ojX1siHZkYE49"
    ]
  },
  {
    "id": "V09",
    "name": "V09.mp4",
    "kind": "video",
    "topic": "VP03",
    "sha256": "e65a2924535500fefb60d439bbf1bcb9de5f12c4c1c86f12e639c6762ddbaf6c",
    "bytes": 2074564,
    "width": 854,
    "height": 480,
    "ai": false,
    "generator": null,
    "author": "NaIzletuSi ™",
    "page": "https://commons.wikimedia.org/wiki/File:2022-10-18_VRHNIKA_Ribniki_pri_stari_opekarni_ANSERIFORMES_Cygnus_olor_LABOD_GRBEC_2.webm",
    "license": "CC BY 3.0",
    "url": "https://creativecommons.org/licenses/by/3.0",
    "views": [
      "XldafHF10MjI08vK18zMraWjbmtoYV9ecm5wUlBTW1lboZqa2s7L2c7L2M3L2M3KaWVmlY2Qy8fGxL6+z8fHioWEVFFQcG1tXVtdUU9SWFZYq6Wk1cvK1MnI2M3K2M3Jc29wi4aIsrCxtLKztbGymZSUXFtbamhpU1JVWFVYZGNljYmIm5qdkpaer66ywLu9TEhIcm1vs7K2rauvg4GBraqreXh3WFdYSEdKUlBUSUhKamZogoSMhIuUhoyVh42WREFAjYuNr660mJiccnN2bWtuWVhZTExOSUhMVlZZSkpMX1lWcG5ybm1zdHd/foOMQ0BBXVhaeHV4amVnaWpsU1FTTk5QR0dKRUNHSUlKSUhKUU5OVE9QSkdJVFJWcWpjPzs7S0ZGSERDVVBNU1FRR0VGSkdKSEVHQkBEQ0NFQ0NFSEZHSUZHSEVGS0ZHZFlOODY4PTo7QT49RkRBTUlGQj9ARkNDQz5CPzs/Pz5BPDxARUNER0RDRUBBT0VFX1NINjU3PDo5OTg6Qj49PTs9PDo9Q0A+OTk9Ozs9PTw+Ojo9PTw+REFASENDTUVEUUhEMDA1MDE2NjU5ODY5OjY6Ojg8PDs7ODg8Ojo9OTg8Ozk7Rz8+RT8+QT4/QD0+RUE/MTE1MjI3MjI3MzM4NjY7NTU5PDo7Qz49MjM7MjM6OTc9Pzo8NjY7Njc8Nzc6Ojg6MjI2MjM4Li81LzA2MjM6NDY7NDU7NTY6NDQ8NDQ8ODY9NjY8MzQ7Nzc9NDU7NDU6MTI2NTY6OTo+OzxAPz9EPz9EPz5CPT1BSUlNPD1COzpAPTtAQ0FGSEdLSEdLSklMQUFBYV1di4aGn5qZl5STioaFfHV2eXZ1enZ1YF1cVFNTaWZmlZGRqaWlqqalsaysQD89X1tYe3V0gXp5jYiHfXl4c21scWxrZ2NgWFVUSEdGWFZUg318npiYnpqZqqSjPTw4W1dUfHZ1ioOBg317dXBvYVxbU1FQTEpJV1RSTUtJXFlYg318mZKRnJWVqqOh",
      "xMLLx8XOx8bOx8bPpaSnc3FwZ2ZoZmVnWltiX19iZmFiaWVkZGNfYmFfX15cV1ZUwMHJr6+2oKGmmZmfcXFyaWloZ2VmZWRmaGdnZmFjZF9eZ2FhXltdZ2NfZmJfXVtYq6ilfHp4YF9eW1tbXFxeXl1famdkdG5md3RpbGZiYF1eZGBhZ2NhfHFmeG1jcmpgiIJ6dm5jYFxcVFVXXF1dYGBfdHJldHRogH1qjIBpcmpjZWJgdG1leG5jdWthcWdfbWhgdW1gYl9aUlNWXV1abmlhdnFidnNlenRjeXBhd3BjamljbWpic2lgamReYVxZZmBcZmFcW1pZVVZYa2ZhdGtgdGxgcmxeb2lfZ2FcZGFdWlpaWVhYYVxaXlpYXVlYYl9bXl5bUlNVT1FUbGdgbWVbaGNdY19Za2RbXlxZVFRVT1FVT1BUWVhYWldWYV1aW1xZVVZVU1RUW1taX1xaYl5ZX11aWFZUZmBYWVdUUlNUSkxSSEpRUE9TVlNUWlhWUlNTUFFSVVZWVFNVTU1RT1BTWFZXUlFST09RdXJzSUpRWllfS0xSR0hPR0lPTExRTU5SUFFUVldYV1dZWlpbYF9eYmFfX15baGVhgHx4Xl1bj4mIfHl4YV9dZGBcYmBbd3ZxeHdyc3Jubm5td3Rxm5KOgn13b2xjcW1kZl9aaGRek46KgX14xMC+c25pZmNbenhzf3t3cnBrb21rcW5snpmVcWxmb2xhcG1hbWtgamVeYmFdZWRgop+caWReZ2JckY6JlZCMh4SAiIWEiYeFfnl0bmtib2xhbmxibWpfa2VfYmFdZGJfamZgamRcZmFas62strCwsq6ssa6tqaelnpmWenZvcG1kb2xjbmlibGZhcm5qaWZheXRta2VcZmFZwbu8w7y+vbm5vrq5uba1t7KxjoiDdnNsdXJrdnBqb2hjhX96e3Vvq6WicGtgZWFYxL7BxsHCw8C/wr++wr+/ubSzlZCMfnt1fnp0gnx1eHFqhHx2gnlxqKGdcmxgZWFX",
      "Pj9BQUFDU05OV1BNXldTbWJaeGxjYV1dW1VXXllaXVpbXFlZWlhXXltZYmJfWlpYPD1AP0BCQkJEXFJPXFJPW1NSaF9aW1dWUk9SVVJVXFZXVlNWUlBTUlJSWFlXUlNUPT5BPkBCPT5DPDxCSkdJU05NVVFSUlBRUU5STkxQU09SU1BUT01RSktPTU1RTU1ROTo+Ojw/OzxCOjtCRUVHUE5NSklMT01QT0xQSEdNS0pQTk1RSkpOTUxQT01SSkpPNTc9ODk/Njg/PD1DPkBETkxMR0dJSUlMRUZLR0dNRkZNSkpPRUZLRkdMSktOREZLPDw+ODk+Njc/OjtBOzxCRURISUdLTkxQRERJT0pOY11hU1NZQ0VLQkRMPUFIOj5HS0hAQD8+NTc+ODpBNzhAOTtDP0BGRkZKSkpOdW1wbmhpZmJkTU5UPUFIPEBIQERKOzo7Nzg8MjQ9NTc/MzY+NjhBTU5Tcm9xa2ZobGNnVVFWgHx9rqyuREVMQEJJRkdMPT4/PD0/Nzk+OTtBOjxCQUJHXVlbcWxsTExMUE1PTkxPTEtOT05RSktOSktOSkxPQUFAQEFAOTs/PT5CP0BEREVHTEtMUU5QUE5RUU9RUE5RUU9SUE9STk5QUE9RUVFTPj8/QEJAPj5BQEBCQkJFTEtKVVNTX1xeXVpbWFZWWFVYW1pcX15gV1ZVWFdWZGJjQkRDQkRCR0hHTEtLTUtMW1hWcm9tfHl4gn9+aWhmc3FxhoSEjoyOeXd2bWxrjYyLVlVUVVRTW1pZYWBeZGFgd3RxiIOAjoqIk5GPeHd1iomHrKmor62tnJqYiIeEqKalb25raWhmc3Jxfn18hIF/iYaDl5SPmJOQlJCOfHt5kpCOrqqptbGvqKWkkY6Lq6enfXx5dHNwenl4fXx7i4mInJiWoZuam5WSkI2Kfnp4ko+NuLS0ubW1ramqlpOQrqupj46JjYyKh4WDmJeVmZeVoZyaraeknpiWlI+Mg357m5aTwLy7wr69t7OyqKWjsq+t",
      "Xl1WZGRaW11XVVNUXFhYXVdWbWJfZ19dXllZWlVYYVxeX1xgW1dYUFFTVlVXTUxOXVtUW1xVWlhVX1lZXVhZWlZZYFhaZl5cV1RXWFRXYFtdYlxcX1tZUFFTT1FTSUpMWVhTU1NRVFRRXFhXXFlZW1dZXFhZaGNgW1daWVVZWVVYWFVYTE1RSktQSkpORUZLUlJPTk5MUFFPT01PTk1OW1hXY19ceXBmgXlyjIaIYV5hVFNXRkdPREVNRUdNRUZMUVFNTEpLUk1QVE9RTUxOU09SXlpabWVfeXBpurGwYl5eVFNWSktSRUZNQ0VMQ0VKT01MSEZHUExMYldTVlJSUE1RXFtdfnd2bWZli4OBc29uTU5RSktQREdNQkRLP0NJT05LQkNGR0ZKV1BQVFFTTkxRa2dqp56eaGJliYaFk5GTSUlQSUpQSkpPSUlOR0dOTktMRkVKVE9TX1hYV1JUTk1SbWpvU1BUVVJUUE5SVVRYV1VYVlVWUVFTTExOSUlMSktNSUpLVlRVYFpaW1ZWX15eZmRnWldZWlhaWlhZXVxdU1RWT1BSS0xOSUpNSktNVFNSTExNUFBRXFdVW1dVVlVTVlZVY19dZmJfY2BfYWBfWlpZVFVUTU5RTE5PTE1PV1ZRUlFPVFJRW1dUW1hUWFdVW1lXZWFdaGRgY2BfYmBfYF9eWVtZUlRTUlRSUlRSW1pTWllSW1pUX1xXXl1XXVtXZWFcamReamZiamhmbGppbm1saGhmY2VjXV9bXl9cX15SX2BTYF9VYmBXYmBXZGJbe3Zwf3lzeXRtgHx3h4WChIOBfXx7cXBtbm5rbGtmY2NVZGRWY2RXaGdbaWdcZmNbeXRujYd+hX92npmTpKKfkpCOjIuIfXx5enl0dnVvamdYaGdXZmZZaGhbbWtgbWpienVujId9h4F4pJ6ZrquoqKakoaCekY+NiYiFgoF6cm9fbmxcbWxdaGhaamlca2hedHBniYN4hX91nZeRqKajpKOhmJiWmpeVj42KiIeC",
      "c2pobGdncmxsdG9siX91hnp1c2xrbGdodWxtbmZpbWdqbGZmdGtrc21rfXdsdG9mcWlpbWdnb2tpdW5sfnRxeG9ua2ZmcGpqf3NydWlqd2hrcGRnc2dpbWdoeG1odm9nenBsdGxrcGtqcmxrcmxrcGpqZWBic2tqfHFvcGZncmVocmJobWNmc2lpdWloeW9pd21rb2ZmbWdocGlpcmtrZ2NjY19gd21rfHBva2NkaWBjaV9jaWBkb2ZnbmVlb2dmdGpoamNjZ2FhaWNkamVlYF1fY11fcWhnc2pqZmBhYl1gZF1iZF1iY15hY19gb2hlbGVkaWNjYl1fY15gaWRkWVhaYF1ehH18bmhpYlxgXlpdXltfW1hdW1dbZ2Fic2tnZl9fYlxdXVpdXlteX15hk5CSdHFxaWZoeHJyYl1hXFpcXlxfWVdcV1VZXVldYFxeZF1dYFpcWldaXVpdXFpddXByamdneHd4XVtcWFVZWlhaVVZaVlZZWFZZWldaXlxcUlFTXVlbUlFVT1BUU1NXXFhZgoGDvrq8ZGJnU1FWZmFfWFdZU1NWVVVYW1dbXl1fUU9UVFJWSkpQTExTdHJ1e3d7enl8Y2NmV1ZcUVBXVlRXU1NXVlVaVVRYX1peVVNYT09TUVBUUVFWTE1SamlrY2BjU1RYWFlbV1dbV1dbXFlbWllbWVlcW1tdYF1eXFtcWlhZXVtbV1dXWFhZW1xbWVlaW1tbX19eXVxdW1pcYl9eXl9dXFxdXV1cX15dYmFgY2BdY2BeX15cX15dYWBfXlxbXVxcZWNhZmJhYl9eZGFfYWBfYF5dYF9eYmFfaWZhamZhaWNfZWJfZWNgcW5qb2tpZGJgaWZibmlmaGNiZ2RhZWJhZmNiaGRha2ZibmlibGhgZ2VfZmRfZmVhfnp0g316hIB9ioaDd3FtbGdkamdjaWZibGlkbWljdnFqdXBpbGphZ2ZfZmVgaGdhendwioV/kYuIoJyZgn13cGtmb2xncm9qeHNue3ZwgXt1g311"
    ]
  },
  {
    "id": "V10",
    "name": "V10.mp4",
    "kind": "video",
    "topic": "VP04",
    "sha256": "bc8a701600f33914775ac9c7cdb4e04c875f4d60a5e977ac378fb473c7771d40",
    "bytes": 1919780,
    "width": 848,
    "height": 480,
    "ai": false,
    "generator": null,
    "author": "J.-H. Janßen",
    "page": "https://commons.wikimedia.org/wiki/File:78_468_Teuto_Express_Brochterbeck_02.webmhd.webm",
    "license": "CC BY-SA 3.0",
    "url": "https://creativecommons.org/licenses/by-sa/3.0",
    "views": [
      "9/X49/X4/Pr9/vz//vz///3///3///3///3///3///3/zMrN//3///3//fv9/vz+9PL19PL1+Pb5+vj7+/n8+/n8+/n8/Pr9/fv+/fv+/fv+trS3/fv+/fv+/fv+/fv+8e/y8e/y8vDz1tPJq6uQs7Wc8/Hz9/X4+ff6+/n8+vf6pJ6d8O3v/Pr9/Pr9+/n86+ns7+3wycO7j4hpXl0sW1kutrSg+ff67Ors1tTS0czOk4dwysS0/fj9/vn+/Pj819PP2dfa39vd4t3hpqOXVVEtko9z8O3udWtoWFREfW5yamZDZGQ1h39f+vP26ePicWxPhoVzn5yYjIiKs6+yPzohTEkpdm5kZ15XPjwogG9uY2E0YWAwWlIvtK6ci4NiPTsiNTIZTk4vLysgMSwsREAlVk8uVUw2XVNBOjclbGJFYV4xbGdDWVAvbWc/c24+ZmFbXVRNcWplPzo/Pzk6R0MzXl00WVc4TkgvODIiVFEwWlctcmk+XFwyWlQyU1IxZWw6RkUrNS0lOiwuNSMoY1hCZGdDYF9BWVg5YVo9YWE/YmE6b2dCY11BeG1beW9nUVQuraWTlpNgjn5We2tHYVI6aV5CZ2A8c25FfXdGlIpSgnhSe3hUiIJan5aHxry8mph+wbazlYdjenFNg3NYemZQh3FjeWVXYFdDSUcqa2A2cmA+dGlUj4VewbWlwLy9yMPExLqzh5ZAdXpGem1WaVdBYVE8d3JNinZlkHtvhXZdrJqMr5uOuamdsaSgkoqMxb/Dwre2m5xkgn5YhHVfg3Jej31rqZaFsaGVu6ugg29YnpBymYtprJ6Dw7mstrGftquesqCJqpqFrJd7pJRyqptwmoRemo5bnoVfmo1chXhUi3RQlHhTk21OlnxNmopXk3BHkHxDhnZEgHFAe3FHamkze3I/ZWUua2Y0f3dKZmE9dWlChnJLi3tSk3hRlHlNblouVFMfU1ElXlk4WVEyVVEmVlUnWlctU00kcGlKS04pXlQ1V1cuWFYyeGlGcmdA",
      "9PL19/X4+/n8+/n8/Pr9/Pr9/fv+/vz+/vz//vz/5OLl/fv+/Pr9+/n8+/n8/Pr97+3w8vDz9/X4+ff6+vj7+/n8+/n8+/n8/Pr9+/n8zMrN+/n8+ff6+Pb5+vj7+vj77Ort7+3w8vDz8e/x7+3v8vDz9vP6+PX89/X79fP2trW3+ff6+fb6+Pb5+vf6+vj75uTn5eLkyMO5d3dNaGlC19bO8vD08/H39fP44d7gqJ+c+Pb5+fX5+fT5+fT5+PP419XX19PU3Nfb4t7idHBbkY559PLzsKurpaCdn5aVfHNSz8q/+PP4+fP39/H19vD0joyBrKimk46QyMTJr6uqXFo5saqmXlRNTEc5dGhiUVArXVkts6ye5+Dfwbim6+XkQkAeR0YmJCIVLSkmV1JMRkIjVk88VkxAOTYleGtQTEsnVU8rcmtPdGxEeHRWiYF2SkQ7V1FIYVtXNC8uRD08UEouSkUrTkUvNjEgV1MvW1gzYlo0WlUzVFIrZE43ZVZSOzcoMyojNy4qMSQoNS0uPzoqTUwwREAnS0gwRkUlV1EsXFcxWlE5Tkg2dmpHbl9GjotveXtMcmRIY1I4WU40YVc+YVs6bGlBenRJjINUYF86b2hKeHFVtq2sem9aUU0rrKKdn5B5cGA+c2VHaVZDaFRJYlJETUcxQj4ieGU6X1I2kYNwmI9sx7+/mJCHUkgvwLW0hY5Ka3I7bmRMZFI+YVA9cGZJe2ZZfm1afm5ZmoZ1oJKCrJ2SjYSFraWlhn9svbG2kZBdeXdOdmhTcmJOf25cl4d1qJiMp5aIgm5bkIVimIdssqiUs6yejpVglZlRqZeEn496n4tzmYdom41kkXpWjYJRkXpSkoVfbF89iXFNimhIjGxLjnlMiHlOcGk8gW47d2k6bF4ycWZBXFksa2M1V1cpXFcqdmxNUkwpcWU/eW1HhHFLf2dBe2dAfWxITEgcTEgeUU4sVUsxTUghTEshUEsoSUYfZF9DQEEgVlAwQ0IjX1s4bVo5blc4bFY6",
      "7uzv8vDz9vT3+Pb5+Pb5+Pb5+vj7+/n8/Pr9+/n86+ns+/n8+ff6+ff6+Pb5+Pb55+Xo7Ort8e/y9fP29vT39/X49/X4+Pb5+vj77+3w2dfa9/X49PL19PL19/X49vT34+Hk5+Xo7Ort6ujr6Obq7evv8e/28/H49PH33tzfzszP9vT39fL29vP29vT39fP229nd3tzf2NPU0c7MkpF+1dPQ7Oru7uzy8e/zysbGwLu79PH19fD19e/09vH29vH2xsTDx8TGyMPI4Nzg4t/kramf6ufppqKgs62tmpCLkIhv7urt9O/08+3y8uzw8OvwX19EdHJlTUpGbmlqqqaql5SNpZ2ZTkY9U0pEaV5RSksoaWJA6eLi0srC6uTj6+bpMS0XODYdJCEUHhoVQT01SkU6Vkw7RD0xQjsuamBARkUlS0MljIVtcWtHqKGUZF5SSEI8TkU/a2ZmQDo5MSssPzc2PjkmQTklOjQhUk0rXVc2TkkpU08tWVYuYEtDVUlESEssMysgOTIsLyQgQDkvNi0tPDcoQDskTUsxQkAkVk8wTkstUEYxUk04bF4+ak1AjIJ3j4pieGdEbV49RzooRzsoWlI1ZmA4hHhNZV8+Xlw7bWRHjYV3kIV+W1c4ck07saajiYNeZmE/c2VPZlNAVkM3UUI4RT0rW08uVkoyXVI8h3xctKmesKmpX1k+WkY2t6ytfYg+ZWk2X1I+UkIxRjkncGlJhHFldWNQmop/nIp9qZqPm4+MlY6PmJGGfHRMrKCfmY54jIBni3tljXtolINunYt8nox6eWZSiXpcf3BPlYRrq5+Oh4pihYtHkJJTi3JFhXBLgmtFdWpCeG49dWg8aWI2f29KXlg7emhFg2VIgmNIg2lFiXVNcmY/X1o1VVEeUU0iXVY2UUgnTUwjWVQtU00obGNFREUmWk8xYVw1cWhDeWdEc2A9cF8+cmpDQj8cQ0EeTUYsQj0dQUAaRkImPDccXlc+Li4ZS0IrOjogQkQnXU4zblM4cVc8ZFQ2",
      "6+ns8vDz9PL19vT39vT39/X4+ff6+vj7+/n84uDj+ff6+Pb59/X49vT39/X49/X45ePm7Ort8O7x8e/y8/H09PL19vT39/X49/X4yMbJ9fP29PL18/H09fP29PL19PL14N7h5ePm5+Xn4+Hj5ePn6+nt7uzv8O7x8e/ys7G08/H08/H08/H09PL19PL17uzt2NbY0tDT1tTX5+Xo5OLl6+ns7Ort6efq6OXokYmE9O/y9O/z8+7y9O/z8+7yvru0lJOFh4WEgoCDvLq83dvg4+HlpJ6iYmFXgHV4a2REpqCL7ebo8+3x7+ns7+ntgH1vS0stPz0oHhsYPz0zdnRwjouQbWJhNDEjcGRgTUwrVFAqopuPuLOnx8C1y8XFVVFFQj8ySEY0TUlFQDw3PjsvPjsxSkA2MCwfYVg/V1Q0TkkrYVg+amQ7amNPW1NJOjUqNDAuQT0/SERBLSUlLCYmOjQ0Ni4pLygcSEQqVVE0WFMtVk0yTEcqZ05AXVJLST83V1g6RUAwTUU1VE45TUY1Rj8vRj8zZVxFVlQ1YVw+W1U4aF1KcmdgZmA/gVU8bFFDo5qRcl0/aWA+YFQ9MSQeLyIYQTQgeGk9YFc4XVU8gHRYioNstqusbWVObFZDSkIln5x+Z2c0b2xTZVdDY1RDTD8xOy0nYVY/X1NBdGJPhHlkm41+jYqLkop9XFI5ZFI2kJBrcHk9YllDVEU2Y1VFeXFWk4ZzeWlXqZqNlYduppmGu62op6SSmppql5ZakoVbmY15mIlykoRpl4pnjHtain9YkHpedGtPfm1MgWxJg2RIjXdQiHtRcWw+bmo7g3tMcmI6ZVYybWA/WFIuZV42UFEqcGhHSkouX1M3b2U/em1KfWhIemU/d2hEc2pEZl89UE0mV1AwV0cxUEokUE0nVU4sbmdHOEAhWFI5S0srUVEyc2BBf2NFgGZGbV4/a2A/Pz4cSkUsNzMaRkMlR0QrT0oxZV9BS0snRkEqNjMeMjMeSkQpZ1E1b1M8ZlI6ak42",
      "9/X4+Pb5+Pb59/X4+Pb5+ff6+/n8+/n8+vj79/X4+ff6+/n8+/n8+/n8/Pr9/fv+8vDz9fL19vP39/T3+fX5+vf7/Pn8/fr+7evu+/n8+vj7+vj7+vj7+vj7+vj7/Pr97ejt8ezx8+7z9PD19fL49/P5+vX7+vX709HU9/X49fP29vT3+Pb5+Pb5+ff6+vj74t3i5eHl7ejt6+ju7Ony7+z28+347OfwwsDD9fP29fP29vT39vT39/X4u7qrtrWqsrCzx8XI39zg6+fs6+fv7Ofx8Or21dDXtq+s9PH09fH19fD09vH15ODgTEssQkEqU1FHQ0FDmZeY1tPY39zh0c3SjIaHhHh2cW1I0crB9fD08+3x8uzwqKWbPToqMC0eNTMfHhsYOTcsUlFEbWtjeHFxVlJOdGVZTk4sVU4r087KrKaR4trddnJpMi8gJyQXTUo+VlJNcGxnREA2PToxQjs2NTEpZl49WFU2UkosaWNAb2dEbWNbQjwxJCEVHRoPQj5AMS4sMiopJx4fLykpODIyPDY1RD4nW1Y1V1IxUUkvZVM6aFdPTkM9SD0wPzktWFA8VEo0XVY9UUk3TUUzRT4sQDguS0YyY19AZF1CgnhsenBeZ1M0dU88ZlxCUk00bVg9a2NDXFA6NigiKRsULiMTe1o5XCknXFM8hXpZsaqhoJWPW1A2YVI3XlwvSkgkZWk1bGdRYlJAWko6TkYvNigeWEk3VEQ+i3tqopSDnZGPpZ2eiIFheGlKcF87b2U8dHZKb2RQalxNdWhYinxplIZ2e2taj39miHtaopB4rJ6OholWi4xNlo5beG5HWEwtlYFmiXxejYFYhHRMe3NHi3VYYl4/gG9JhmtKhWlMi3JKg3NLc2lDbmhAcnRFWVwyZlk3ZFg4UU4qYFo0UE4qbWVGRUkrXlQ5YF04dmxKfGhGdl4/emxJbWRDdWpEZ2U+VEwySDwmRUIfQ0AhRUEkXFY8LTEbS0QvQD8nQkMpa1U7d1pAcltAZk02aFU2aVg8"
    ]
  }
];

// dist/collection.js
var topics = {
  FP01: ["Kirpi", "Hedgehog", "Igel", "Hérisson", "Erizo"],
  FP02: ["Yeşil elma", "Green apple", "Grüner Apfel", "Pomme verte", "Manzana verde"],
  FP03: ["Shiba Inu", "Shiba Inu", "Shiba Inu", "Shiba Inu", "Shiba Inu"],
  FP04: ["Ev kedisi", "Cat", "Hauskatze", "Chat", "Gato"],
  FP05: ["Kızılgerdan", "Robin", "Rotkehlchen", "Rouge-gorge", "Petirrojo"],
  FP06: ["Dağ manzarası", "Mountains", "Berge", "Montagnes", "Montañas"],
  FP07: ["Ormanlık vadi", "Forest valley", "Waldtal", "Vallée boisée", "Valle boscoso"],
  FP08: ["Çorba", "Soup", "Suppe", "Soupe", "Sopa"],
  FP09: ["Et yemeği", "Meat dish", "Fleischgericht", "Plat de viande", "Plato de carne"],
  FP10: ["Pırasa", "Leek", "Lauch", "Poireau", "Puerro"],
  VP01: ["Kedi", "Cat", "Katze", "Chat", "Gato"],
  VP02: ["Köpek", "Dog", "Hund", "Chien", "Perro"],
  VP03: ["Kuğular", "Swans", "Schwäne", "Cygnes", "Cisnes"],
  VP04: ["Buharlı tren", "Steam train", "Dampfzug", "Train à vapeur", "Tren de vapor"],
  VP05: ["Boynuzgaga", "Hornbill", "Hornvogel", "Calao", "Cálao"]
};
function collection(kind2, li2, t2, el2, load) {
  const rows = library.filter((x) => x.kind === kind2);
  const box2 = el2("details", "collection");
  box2.append(el2("summary", "", t2("archive") + " · " + rows.length), el2("p", "note", t2("blindInfo")));
  const list = el2("div", "pairList");
  for (const topic of Object.keys(topics)) {
    const pair = rows.filter((x) => x.topic === topic);
    if (!pair.length) continue;
    const title = topics[topic][li2], row = el2("div", "pair");
    row.append(el2("span", "", title));
    for (const asset of pair) {
      const b = el2("button", "pairPick", asset.id);
      b.setAttribute("aria-label", title + " · " + asset.id);
      b.onclick = () => load(b, "p09/" + asset.name, kind2 === "photo" ? "image/jpeg" : "video/mp4");
      row.append(b);
    }
    list.append(row);
  }
  box2.append(list);
  return box2;
}
function showSource(last2, t2, el2, sourceLink2, root) {
  const ref = library.find((r) => r.id === last2.reference && r.kind === last2.kind);
  if (!ref) return [];
  const isExact = last2.match === "exact";
  const label = t2(ref.ai ? "sourceAI" : "sourceCamera") + (ref.generator ? " · " + ref.generator : "");
  const title = t2(isExact ? "sameFile" : "closeFile") + " · " + ref.id;
  const detail = t2(isExact ? "sameNote" : "closeNote");
  const section = el2("section", "referenceNote");
  section.append(el2("small", "", title), el2("h3", "", label), el2("p", "note", detail));
  const links = el2("div", "creditLine");
  links.append(sourceLink2([ref.author === "non" ? "Wikimedia Commons" : ref.author, ref.page]), sourceLink2([ref.license, ref.url]));
  section.append(links);
  root.append(section);
  return [title, label, detail, ref.page];
}

// dist/scenarios.js
function scenarioAlerts(text3) {
  const parts = text3.replace(/\bf[.\s-]*e[.\s-]*t[.\s-]*o\b/g, "feto").split(/[!?;\n]|\.(?=\s|$)|\b(?:ama|ancak|fakat|oysa)\b|,\s*(?=bana|bize|sadece|simdi)/).map((c) => c.replace(/[,:"“”()]/g, " ").replace(/\s+/g, " ").trim()).filter((c) => c && !/\b(?:itibar etmeyin|guvenmeyin|dikkat edin|inanmayin|dolandiricilik uyarisi|uyarisi yap\w*|diyenler\w*|isteyenler\w*|iddia eden|istemeyiz|istemez|gerekmez|gerekmiyor|odeme yapmayin|(?:ara|bas|ilet|aktar|gir|ode|tikla|ver|paylas|yap|onayla|gonder|yatir|yolla|calistir|kur)(?:ma|me)yin\w*)\b/.test(c));
  const out = [], seen = /* @__PURE__ */ new Set();
  const add = (codes, note2) => {
    if (!seen.has(note2)) {
      seen.add(note2);
      out.push({ codes: codes.split(" "), note: note2 });
    }
  };
  for (let i = 0; i < parts.length; i++) {
    const s = parts.slice(i, i + 3).join(" ").slice(0, 620);
    const phone = /\b(?:\d[\sx*-]*){3}[\dx*-][\dx* -]{3,14}[\dx*]\b|\b(?:bu numara\w*|bizi|beni|hattimiz\w*|birimimiz\w*|departmanimiz\w*)\b/.test(s);
    const call = /\b(?:ara(?:yin\w*|yarak|maniz\w*|malisin\w*)|geri donus yap\w*|donus yap\w*|irtibata gec\w*|iletisime gec\w*|ulasin\w*)\b/.test(s);
    const press = /\b(?:[0-9]e?|[0-9]a|bir[ei]?|ikiye|tus\w*) (?:tusuna |tusunu )?(?:basin\w*|tuslayin\w*)\b/.test(s);
    const pay2 = /\b(?:para\w*|altin\w*|nakit|bakiye\w*|iban\w*|havale|eft|ucret\w*|bedel\w*|tutar\w*)\b/.test(s) && /\b(?:gonder(?:in|iniz|ir)?|yolla(?:yin|r)?|aktar(?:in|iniz)?|yatir(?:in|iniz)?|ode(?:yin|melisin\w*)?|havale (?:edin|yap\w*)|teslim (?:et|edin)|birakin)\b/.test(s);
    const coercion = /\b(?:gizli (?:kal\w*|tut\w*)|gizlilik\w*|kapatma\w*|kimseye (?:anlatma\w*|soyleme\w*|bahsetme\w*)|hatta kal\w*|gizli operasyon)\b/.test(s);
    const official = /\b(?:polis\w*|savci\w*|jandarma\w*|emniyet\w*|komiser\w*|subeden|baspolisim)\b/.test(s);
    const implicated = /\b(?:adin[ai]\w*|ismin\w*|hakkini\w*|hesabin\w*|hattin\w*|kimligin\w*|baglantili oldugun\w*|dosyan\w*|paran\w*)\b/.test(s);
    if (/\b(?:feto\w*|pdy|teror orgut\w*)\b/.test(s) && implicated && (call || coercion || pay2 || /\b(?:tikla\w*|kimlik bilgilerinizi (?:ilet|gonder)\w*)\b/.test(s) || official && /\b(?:ariyorum|ariyoruz|polis[iu]m|savciyim|komiserim)\b/.test(s)))
      add("identity threat" + (pay2 ? " money" : "") + (coercion ? " pressure" : ""), "Adını bir soruşturmayla ilişkilendirerek seni yönlendiriyor. Görüşmeyi bitir. Para veya bilgi göndermeden, kuruma kendi bulduğun resmî numaradan ulaş.");
    const refund = /\b(?:iptal\w*|durdur\w*|iade\w*|engelle\w*)\b/.test(s);
    if (refund && /\b(?:telefon\w*|bank\w*|mobil|bildirim\w*)\b/.test(s) && /\b(?:onay\w*|isteg\w*|bildirim\w*) (?:kabul (?:et|edin)|onayla(?:yin)?|olumlu yanitla\w*)\b/.test(s))
      add("access redirect", "İptal veya iade için bir işlemi onaylaman isteniyor. Talebi reddet ve işlemi bankanın uygulamasından kontrol et.");
    const disputed = /\b(?:siparis\w*|satin alma\w*|kartiniz\w*|harcama\w*|hesabiniz\w*|islem\w*)\b/.test(s) && /\b(?:siz yapmadi\w*|onaylamadi\w*|size ait degil\w*|supheli|kisitlan\w*|bloke\w*|guvence altina)\b/.test(s);
    const virus = /\b(?:virus\w*|kotu amacli|zararli yazilim|kotu niyetli yazilim)\b/.test(s) && /\b(?:bilgisayari\w*|telefonu\w*|cihazi\w*|windows|teknik destek|ip adres\w*)\b/.test(s);
    const delivery = /\b(?:paket\w*|kargo\w*|teslimat\w*)\b/.test(s) && /\b(?:teslim edileme\w*|teslim edeme\w*|adres (?:hata|sorun)\w*)\b/.test(s) && /\b(?:geri gonder\w*|iade edil\w*|saat icinde|hemen)\b/.test(s);
    const sanction = /\b(?:sosyal guvenlik|sgk|juri gorev\w*|vergi (?:daire\w*|kacak\w*))\b/.test(s) && /\b(?:tutukla\w*|askiya|dondur\w*|yasal islem\w*)\b/.test(s);
    const own = /\b(?:kart\w* arkasindaki|bildiginiz|kendiniz|resmi (?:numara|telefon|hat|uygulama)\w*)\b/.test(s);
    if ((press || call && phone && !own) && (sanction || delivery || virus || disputed))
      add("identity redirect" + (sanction ? " threat" : ""), press ? "Bir sorunu çözmek için tuşlama yapman isteniyor. Görüşmeyi bitir ve iddiayı kurumun kendi uygulamasından kontrol et." : "Mesajdaki numarayı araman isteniyor. İddiayı kurumun resmî kanallarından bağımsız olarak kontrol et.");
    if (/\b(?:hediye|alisveris|magaza) kart\w*\b/.test(s) && /\b(?:kod\w*|numarasini|fotograf\w*)\b/.test(s) && /\b(?:yolla|gonder|paylas|ilet|at)(?:yin|in|ir|ar)?\b/.test(s))
      add("sensitive money", "Hediye kartının kodu harcama için kullanılabilir. Kodu paylaşma. Talebi, kişinin kayıtlı numarasından doğrula.");
    if (/\b(?:whatsapp|telegram)\b/.test(s) && /\b(?:kapanma\w*|kapatil\w*|engel\w*|yasag\w*|askiya|ucretsiz kal\w*)\b/.test(s) && /\b(?:mesaji|kisiye|arkadasina|gruba)\b/.test(s) && /\b(?:ilet|gonder|paylas|yolla)(?:in|yin|men\w*|malisin\w*)?\b/.test(s))
      add("identity pressure", "Hesabını açık tutmak için mesajı başkalarına iletmen isteniyor. Mesajı iletme, hesabını uygulamanın içinden kontrol et.");
    if (pay2 && /\b(?:guveniyorsan|yuz yuze gorusme\w*|tanismadan|bulusmamiz icin|seni seviyorum)\b/.test(s) && /\b(?:yol para\w*|bilet\w*|vize\w*|acil\w*|kimseye|hemen)\b/.test(s))
      add("money pressure", "Güven veya yakınlık üzerinden para isteniyor. Kişiyi bağımsız olarak doğrulamadan ödeme yapma.");
    if (pay2 && /\b(?:odul\w*|cekilis\w*|ikramiye\w*)\b/.test(s) && /\b(?:kazandin\w*|teslim|almak|talep etmek)\b/.test(s))
      add("prize money", "Ödül için önceden para isteniyor. Ödeme yapma, kampanyayı doğrudan düzenleyenden kontrol et.");
  }
  return out;
}

// dist/payout.js
function unusualPayout(context) {
  const money = /(₺\s*)?\b(\d{1,3}(?:[. ]\d{3}){1,4}|\d{1,12})(?:,(\d{1,2}))?\s*(bin|milyon|k)?\s*(tl\b|lira[a-z]*\b|₺)?/g;
  let prev;
  for (const m of context.matchAll(money)) {
    const [full, symbol, digits, fraction, unit, currency] = m;
    const end = m.index + full.length;
    if (!symbol && !currency && !unit) continue;
    if (unit && !currency && /[a-z]/.test(full.slice(-1)) && /[a-z]/.test(context[end] || "")) continue;
    const value = Number(digits.replace(/[. ]/g, "") + "." + (fraction || "0")) * (unit === "milyon" ? 1e6 : unit ? 1e3 : 1);
    if (value <= 0) continue;
    const a = prev;
    prev = { start: m.index, end, value };
    if (!a || m.index - a.end > 170 || value < a.value * 1.5) continue;
    const before = context.slice(Math.max(0, a.start - 48), a.start);
    const between = context.slice(a.end, m.index);
    const after = context.slice(end, end + 62);
    const request = /\b(?:ver|verin|verirsen|gonder|gonderin|gonderirsen|yolla|at|atin|yatir|yatirin|yatirirsan|yatirarak|aktar|ode|istiyor[a-z]*|talep edi[a-z]*)\b/;
    if (!request.test(between.slice(0, 70)) && !/\b(?:gonder|yatir|yolla|ver|aktar)\s*$/.test(before)) continue;
    const payout = /\b(?:kazan(?:in|ac[a-z]*|ir[a-z]*)?|getiri[a-z]*|kazanc[a-z]*|kar|gelir|verece[a-z]*|vericem|vercem|veririm|odeye[a-z]*|odicem|oderim|gonderece[a-z]*|gondericem|gonderirim|alacaksin[a-z]*|yatacak[a-z]*)\b/.test(after);
    const recipient = /\b(?:sana|size|bana|bize|gunluk|her gun|aylik|her ay|ayda|haftalik|her hafta|haftada|geri|karsiliginda)\b/.test(between + " " + after);
    if (payout && (recipient || /\b(?:kazan[a-z]*|getiri[a-z]*|kazanc[a-z]*|kar)\b/.test(after))) return true;
  }
  return false;
}

// dist/analyzer-v2.js?v=441
var LIMIT = 5e3;
var rules = Object.freeze({
  pressure: ["Aciliyet ve baskı", "clock", "Hızlı karar vermen isteniyor veya işlem yapmazsan bir kayıp yaşayacağın söyleniyor."],
  link: ["Bağlantı veya yönlendirme", "link", "Metin bir web adresi içeriyor veya seni bir bağlantıya yönlendiriyor. DORİS adresi açmadı."],
  sensitive: ["Kişisel bilgi talebi", "lock", "Metin şifre, kod, kart veya kimlik bilgilerini vermeni istiyor. Bu bilgileri paylaşma."],
  money: ["Para talebi", "wallet", "Ödeme ya da para transferi talebi var. Alıcıyı önceden bildiğin bir kanaldan doğrula."],
  prize: ["Ödül veya kazanç vaadi", "gift", "Hediye, ödül veya kolay kazanç vaadiyle işlem yapman teşvik ediliyor olabilir."],
  identity: ["Olası kimlik taklidi", "person", "Bir kurumun ya da yakınının adıyla işlem yapman isteniyor. Gönderenin kimliği doğrulanmadı."],
  access: ["Cihaza erişim talebi", "screen", "Bir uygulama kurman, ekranını paylaşman ya da uzaktan erişim izni vermen isteniyor. İsteği doğrulamadan izin verme."],
  threat: ["Tehdit veya şantaj", "alert", "Özel içeriği yayma, dava ya da başka bir yaptırım tehdidi var. Yanıt verme. Kanıtları sakla ve gerektiğinde güvendiğin birinden destek al."],
  scheme: ["Şüpheli kazanç teklifi", "wallet", "Hesabını başkasına kullandırma, peşin ücretle işe başlama veya garantili gelir teklifi var. Para gönderme, hesabını kullandırma."],
  redirect: ["Hesap veya ödeme yönlendirmesi", "scan", "Mesaj seni bir oturum açma, ödeme, teslimat bilgisi yenileme ya da geri arama işlemine yönlendiriyor. Mesajdaki iletişim bilgilerini kullanmadan kontrol et."],
  disguise: ["Olağandışı yazım", "bubble", "Bazı sözcüklerde beklenmedik rakamlar, harfler veya aralıklar var. Bu tek başına dolandırıcılık kanıtı sayılmaz."]
});
function normalise(text3) {
  return text3.normalize("NFKD").toLowerCase().replace(/[\u0300-\u036f\u200b-\u200f\u202a-\u202e\u2060-\u206f\ufeff\u00ad]/g, "").replace(/ı/g, "i").replace(/[’'‘]/g, "").replace(/\s+/g, " ").trim();
}
var ask = /\b(?:gir|girin|giriniz|girer|girebilir|yaz|yazin|yazar|yazabilir|yolla|yollayin|yollar|gonder|gonderin|gonderiniz|gonderir|gonderebilir|aktar|aktarin|ilet|iletin|iletir|iletebilir|paylas|paylasin|paylasiniz|paylasir|paylasabilir|soyle|soyleyin|soyler|soyleyebilir|ver|verin|verir|verebilir|dogrula|dogrulayin|dogrulayiniz|dogrulamak|guncelle|guncelleyin|guncellemek|onayla|onaylayin|teyit edin|bildirin|bildir|doldur|doldurun|cevapla|cevaplayin|at|atin|atar|atabilir|lazim|istiyorum|gerekli|gerekiyor|oku|okur|okuyabilir|okuyun|okuyunuz|tusla[a-z]*|yazabilirsen|iletmen[a-z]*|vermen[a-z]*|soylemen[a-z]*|atman[a-z]*|yollaman[a-z]*|paylasabilir|girmelisin[a-z]*|bekliyorum|iletmelisin[a-z]*|gondermelisin[a-z]*|gondersene|atsana|yollasana|versene|soylesene|yazsana|okusana|iletirsen|gonderirsen|onaylaman[a-z]*|dogrulaman[a-z]*|guncellemen[a-z]*)\b/;
var privateTerm = /\b(?:(?:dogrulama|onay|guvenlik|kurtarma|yedek|sms|aktivasyon|telefonuna gelen|tek kullanimlik|gelen|giris|banka|islem) kod[a-z]*|kod(?:u|unu|unuzu|un|unuz)?|sifre[a-z]*|parola[a-z]*|otp[a-z]*|cvc[a-z]*|cvv[a-z]*|pin(?:i|ini|iniz|inizi)?|t\.?\s*c\.?\s*(?:no|kimlik)[a-z]*|kimlik (?:no|numara|bilgi|foto)[a-z]*|bilgilerinizi|(?:kisisel|kart|hesap|banka|adres) (?:bilgi|numara|detay)[a-z]*|kart(?:i|inizin|inin)? (?:no|bilgi|numara)[a-z]*|kart(?:in|inin|inizin)? (?:on|arka) yuz[a-z]*|kimlig[a-z]* (?:on|arka|fotograf|resim|foto)[a-z]*|kimlik kart[a-z]*|kimligin[i]?|kimliginizi|guvenlik numara[a-z]*|kodu[nmzui]*|dogrulama sifre[a-z]*|(?:6|alti|4|dort) haneli (?:rakam|sayi|kod)[a-z]*|iban(?:ini|inizi|in|iniz)|dogum tarihin[a-z]*)\b/;
var pay = /\b(?:odemeyi tamamla[a-z]*|ode|odeyin|odeyiniz|odemelisin[a-z]*|odemeniz (?:gerekiyor|gerekli)|odeme(?:nizi|ni|yi)? (?:yapar|yapabilir|yap|yapin|yapiniz|yapmaniz|bekliyor|yaparak)|(?:kapora|depozito|teminat) (?:isti[a-z]*|gerek[a-z]*|lazim|gonder[a-z]*|yatir[a-z]*)|para talebi|para(?:ya)? ihtiyacim|havale yap[a-z]*|eft yap[a-z]*|ucreti yatir[a-z]*|yatir|yatirin|yatirmaniz|yatiriniz|yatirmani[a-z]*|yatirmali[a-z]*|odemen[iu](?:z[i]?)? gerek[a-z]*|odemeni istiyorum|odemeyi gerceklestir[a-z]*|odeme (?:yapmali[a-z]*|gerceklestir[a-z]*|beklen[a-z]*)|para transferi yap[a-z]*|borc (?:ver|lazim|iste[a-z]*)|hesaba gecir[a-z]*)\b/;
var amount = /\b(?:para(?:ya|yi)?|borc|nakit|tutar[a-z]*|meblag[a-z]*|iban[a-z]*|hesabi(?:ma|na)|tl|lira|kapora|havale|eft|ucret[a-z]*)\b|\d\s*(?:tl\b|₺)|₺\s*\d/;
var transfer = /\b(?:gonder|gonderin|gonderir|gonderebilir|gondermen[a-z]*|yolla|yollayin|yollar|yollayabilir|aktar|aktarin|aktarman[a-z]*|aktarabilir|atman[a-z]*|yollaman[a-z]*|atarmisin[a-z]*|gonderirmisin[a-z]*|gonderebilirmisin[a-z]*|atsana|yollasana|gondersene|gonderiniz|gondermelisin[a-z]*|gonderirsen|atar|at|atabilir|atin|verebilir|lazim|transfer et[a-z]*)\b/;
var pressure = /\b(?:acil(?:en|dir)?(?! servis| durum| bir durum| yardim| tip)|vakit dar|bekletmeden|ivedi[a-z]*|hatt[a-z]* kapanacak|son (?:uyari|sans|firsat|gun|kez|[0-9]{1,3} (?:dakika|saat))|derhal|vakit kaybetmeden|hemen simdi|aksi halde|gec kalmadan|sure(?:niz)? dolu[a-z]*|bugun son|kimseye (?:soyleme|anlatma|bahsetme)|(?:bloke|iptal|askiya) (?:edil[a-z]*|olacak|alin[a-z]*)|(?:hesab|kart)[a-z]* (?:kapanacak[a-z]*|kapatil[a-z]*|kisitlan[a-z]*|dondurul[a-z]*|kilitlen[a-z]*|bloke[a-z]*)|icra takibi|yasal islem|son odeme(?! tarih)|icra islemi|haciz|ceza uygulan[a-z]*|\d{1,3} (?:dk|dakika|saat|gun) (?:icerisinde|icinde|kaldi))\b/;
var lure = /\b(?:odul(?! toren| geces)(?:u[a-z]*| kaz[a-z]*| alma[a-z]*)?|kazandi(?:n(?:iz)?|giniz)|cekilis[a-z]* kaz[a-z]*|hediye (?:ceki[a-z]*|karti[a-z]*|kaz[a-z]*)|ucretsiz hediye|sansli kisi[a-z]*|ikramiye[a-z]*|garantili (?:getiri|kazanc|kar)|risksiz (?:getiri|yatirim|kazanc)|kolay (?:para|kazanc)|ikiye katla[a-z]*|gunluk kazanc[a-z]*|(?:tikla[a-z]*|linke|linkten|baglantiya|baglantidan)(?: [a-z0-9.,]+){0,4} kazan(?:in|iniz)?(?![a-z])|kazanmak icin(?: [a-z]+){0,2} tikla[a-z]*)\b/;
var giftLure = /\b(?:hediye \d+ ?(?:gb|mb|dk|dakika)[a-z]*|\d+ ?(?:gb|mb) hediye[a-z]*|bedava (?:internet|\d+ ?gb|dakika|konusma)[a-z]*|ucretsiz \d+ ?gb[a-z]*)\b/;
var authority = /\b(?:bank[a-z]*|hesab[a-z]*|kartiniz[a-z]*|paketiniz[a-z]*|musteri hizmetleri[a-z]*|degerli musterimiz|emniyet[a-z]*|polis[a-z]*|savci[a-z]*|avukat[a-z]*|uzlastirma[a-z]*|vergi dairesi|maliye|e[ -]?devlet[a-z]*|ptt|kargo[a-z]*|sgk|hgs|guvenlik birimi[a-z]*|teknik destek|whatsapp destek|yeni (?:numara|hat)[a-z]*|numaram degisti|telefonumu kaybettim|avukatlik burosu|hukuk (?:ofis|buro)[a-z]*|uyap|adliye|gelir idaresi|gib gov|noter|musteri temsilci[a-z]*|turk telekom|turkcell|vodafone|netflix|instagram|whatsapp|paypal|papara|sahibinden|trendyol|hepsiburada|arabulucu[a-z]*|tckn|pos cihazi|kredi kart[a-z]*|is bankasi|ziraat|yapi kredi|garanti bbva|akbank|vakifbank|halkbank|denizbank|qnb|tcmb|telefonum (?:kirildi|bozuldu|calindi)|anne(?:cim|cigim)?|baba(?:cim|cigim)?)\b/;
var url = /(?:h(?:tt|xx)ps?\s*:\s*\/{1,2}|www\.|\b[a-z0-9-]{1,63}(?:\.|\[\.\])(?:com|net|org|co|xyz|click|ly|gl|io|info|biz|help|app|tr|me|cc|ru|top|online|site|link|vip|shop|sbs|icu|example|invalid|test|tk|to|dev|pro|us|gg|win|cam|cfd|live|id|fit|cyou|rest|world|work|bond|lol|fun|store|space|page|today|ink|ai|url|pw|asia|bar)\b)/;
var unusual = /(?:\b(?:b[a4]nk4|b4nka|s[i1]fr[3]|s1fre|p[a4]r0la|0dul|h[e3]d[i1]y3|d0grula|h3m[e3]n|hem3n|h3sap|k4rgo)[a-z]*\b|\b[bB][ ._-]+a[ ._-]+n[ ._-]+k[ ._-]+a\b|\bs[ ._-]+i[ ._-]+f[ ._-]+r[ ._-]+e\b|[a-z][а-яΑ-ω][a-z]|hxxps?:|\[\.\])/;
var legitimateCode = /\b(?:kod (?:orneg|ornekl|parca|satir|blog|blok)[a-z]*|(?:kaynak|posta|sinif|ders|ogrenci|takip|kargo takip|kupon|promosyon|indirim|urun|renk|python|javascript|yazilim|oyun|okul|proje|davetiye|referans|odev(?:in)?|aktivite|kampanya|barkod|qr|davet) kod[a-z]*)\b/g;
var warn = /\b(?:dememeli\w*|gerekmez|gerekmiyor|gerek yok[a-z]*|istemiyoruz|talep etmiyoruz|supheli islem (?:gorursen|fark eder)[a-z]* bankan[a-z]* ara[a-z]*|odemeyin[a-z]*|istenmez|talep etmez[a-z]*|itibar etmeyin|kanmayin|uzak dur[a-z]*|(?:paylas|gonder|soyle|ver|aktar|ilet|tusla|indir|kur|ac|tikla|girme|yatir|goster|yaz|oku|okuy|yolla|at|yap|kullandir|guven|ara|gir|tiklay|onayla|yukle|acma)(?:ma|me)(?:yin|yiniz|yinizi|yim|yali|maniz|meniz|meli[a-z]*)?)\b/;
var instruction = /\b(?:baglanti(?:ya|dan|yla|yi|sina|sindan|si|daki|da|miz|mizdan)?|link(?:e|ten|i|te|ine|inden|imizi|ini|teki)?|tikla(?:yin|yiniz|yarak)?|asagidaki (?:adres|site)[a-z]*|bu adresten|karekod[a-z]*|qr kod[a-z]* okut[a-z]*)\b/;
var badFormatting = /\b(?:[a-z\d-]+\s*(?:\[\.\]|\(nokta\)|\[\s*nokta\s*\])\s*(?:com|net|org|tr|xyz|ly|site|link)|(?:\d{1,3}\.){3}\d{1,3}\/|xn--[a-z\d-]+)\b/;
var device = /\b(?:anydesk|teamviewer|rustdesk|quicksupport|uzaktan (?:erisim|baglanti|kontrol|yardim)[a-z]*|ekran[a-z]*|(?:destek|guvenlik|bankacilik|mobil) uygulama[a-z]*|apk(?:yi)?|bu uygulama[a-z]*|uygulamayi|programi)\b/;
var deviceRequest = /\b(?:kur|kurun|kurunuz|kurman[a-z]*|indirip|yukleyip|yukle|yukleyin|yuklemen[a-z]*|indir|indirin|indiriniz|indirmen[a-z]*|erisim ver[a-z]*|iz(?:in|ni) ver[a-z]*|yetki ver[a-z]*|onayla|onaylayin|paylas|paylasin|paylasabilir|paylasir|paylasman[a-z]*|paylasim[a-z]* (?:baslat|ac|yap)[a-z]*|baglanalim|ac|acin|kabul et[a-z]*)\b/;
var blackmail = /\b(?:(?:goruntu|fotograf|video|kayit|resim|yazisma)[a-z]* (?:elimde|elimizde|bizde)\b.{0,80}\b(?:gondermezsen|odemezsen|yatirmazsan|vermezsen)[a-z]*|(?:gondermezsen|odemezsen|yatirmazsan|vermezsen)[a-z]*\b.{0,70}\b(?:yollayacag|gonderecegi|yayacag|paylasacag|yayinlayacag|dagitacag|ifsa edeceg)[a-z]*|(?:ailen[eiz]+|arkadaslarin[ae]|rehberindeki[a-z]*|takipcilerine)(?: [a-z]+){0,3} (?:gonderecegi[mz]|yollayacagi[mz]|yayacagi[mz]|paylasacagi[mz]|atacagi[mz]|dagitacagi[mz])|yayarim|yayariz|ifsa (?:et|ed)[a-z]*|rezil (?:et|ed)[a-z]*|ailen[eiz]+ (?:gonder|atar|yolla)(?!d[a-z]|mis)[a-z]*|herkese (?:gonderirim|yayarim|dagitirim|atarim|yollayacagim)|yayinlarim|sizdiririm|santaj yaparim)\b/;
var legal = /\b(?:icra[a-z]*|haciz|uzlas(?:ma|tirma)[a-z]*|dava[a-z]*|dosya[nms][a-z]*|yasal (?:takip|islem)[a-z]*|ceza[a-z]*|sorusturma[a-z]*|tutukla[a-z]*|son (?:ihtar|ihtarname)|adli islem|yakalama karari|arabulucu[a-z]*|hakkini[z]*da takip)\b/;
var callback = /\b(?:ara|arayin|arayiniz|arayarak|donus yap[a-z]*|geri don[a-z]*|irtibat[a-z]*|iletisim[e]? gec[a-z]*|ulasin[a-z]*|bilgi icin|irtibata gec[a-z]*)\b|(?:\+?90|0)\s*[2458](?:[\s()-]*\d){9}/;
var actionable = /\b(?:dogrula[a-z]*|guncelle[a-z]*|yenile[a-z]*|giris yap[a-z]*|oturum ac[a-z]*|kimlik teyidi|bilgi[a-z]* teyit|onayla[a-z]*|doldur[a-z]*|aktifle[a-z]*|teyit ed[a-z]*|borc[a-z]*|odeme[a-z]*|odeyin|iade[a-z]*|itiraz [ea][a-z]*|teslim edilemedi|teslimati tekrarla[a-z]*|sifre sifirla[a-z]*|adres (?:eksik|hata)[a-z]*|hesabi kurtar[a-z]*|tiklayarak al[a-z]*)\b/;
var recruitment = /\b(?:is (?:teklif|ilan|basvuru|firsat)[a-z]*|ek gelir|evden? (?:calis(?!(?:iyorum|iyoruz|tim|tik|acagim|acagiz|irim|iriz)\b)|paketle)[a-z]*|evden(?: [a-z0-9.]+){1,4} calis(?:arak|ip|mak|ma|acak)[a-z]*|part time|yari zamanli|gorev[a-z]* (?:yap|tamamla)[a-z]*|(?:degerlendirme|begeni|yorum|anket|puanlama|izleme|tiklama) gorev[a-z]*|her (?:yorum|begeni|gorev|tiklama|video|anket) (?:icin|basina)|begen[i]?|(?:video|urun|gonderi|sayfa|icerik|paylasim)[a-z]* begen(?:in|iniz|erek|ip|iyorsun[a-z]*|mek|men[a-z]*)|yorum yap[a-z]*|video izle[a-z]*|urun begen[a-z]*|anket doldur[a-z]*|abone ol[a-z]*|ek is)\b/;
var earnings = /\b(?:kazan(?:in|iniz|mak|arak|abilir[a-z]*|c[a-z]*)?|ek gelir|gelir elde|komisyon[a-z]*)\b/;
var offPlatform = /\b(?:whatsapp[a-z]*|telegram[a-z]*|t\.me|wa\.me)\b|(?:^|\s)@[a-z0-9_.]{3,}/;
var incentive = /\b(?:para|tl|gelir|ucret[a-z]*|komisyon[a-z]*|kazanc[a-z]*|kazan[a-z]*|maas[a-z]*|odeme|teminat|depozito|kapora)\b/;
var directScheme = /\b(?:(?:hesab[a-z]*|iban[a-z]*|banka kart[a-z]*) (?:kirala|kiraya|kullandir|kiralik)[a-z]*|(?:hesab[a-z]*|iban[a-z]*|banka kart[a-z]*)(?: [a-z0-9]+){1,3} (?:kirala(?:yin|yiniz|r misin[a-z]*|rsan[a-z]*)?|kiraya ver(?:in|iniz|ir misin[a-z]*|irsen[a-z]*)?|kullandir(?:in|iniz|ir misin[a-z]*|irsan[a-z]*)?)(?![a-z])|(?:kiralik|kiralanacak) (?:banka hesabi|iban)|risksiz (?:yatirim|kazanc|getiri)|garantili (?:yatirim|getiri|kazanc|kar)|(?:kazanc|getiri|kar) garanti[a-z]*|paran[a-z]* (?:ikiye|[0-9]+ katina) (?:katla|cikar)[a-z]*|guvenli hesaba|hesabiniz teror[a-z]*|yatir[a-z]* (?:iki|uc|dort|bes|on|[0-9]+) kat[a-z]*|(?:yatir|yatirarak) [0-9.,]+ (?:tl |lira )?kazan[a-z]*)\b/;
var fakeSupport = /\b(?:savci[a-z]*|polis[a-z]*|emniyet[a-z]*|banka[a-z]*|musteri hizmetleri[a-z]*|guvenlik (?:birimi|merkezi)[a-z]*|teknik destek|e[ -]?devlet[a-z]*|ptt|hgs|sgk|kurye|instagram|whatsapp|hesabiniz[a-z]*)\b/;
var deliveryFee = /\b(?:kargo|teslimat|yeniden teslim|dagitim|gumruk|islem|kaydolma|kayit|dosya|aktivasyon|sigorta|basvuru) (?:bedel|ucret|masraf|harc)[a-z]*\b/;
var looseMoney = /\b(?:odeme[a-z]*|yatirma|kapora|depozito|teminat|transfer|borcunuz|odenecek|borcunu[z]?|ucretini|havale|eft|tahsilat)\b/;
var secret = /\b(?:kimseye (?:soyleme|bahsetme|anlatma)|aramayin beni|beni arama|gizli tut[a-z]*)\b/;
var passThru = /\b(?:bana|bize|tarafima|benimle|bizimle|temsilci[a-z]*|bu numara[a-z]*|buraya|karsiya)\b/;
var plainRequest = /\b(?:nedir|neydi|kac|isterim|istiyoruz|yazman[a-z]*|gondermen[a-z]*|paylasman[a-z]*|girmen[a-z]*|rica ediyorum|talep ediyorum|yazar misin|belirtin|belirtmeniz|bildirmeniz|lutf[ae]n ilet|alabilir miyim|gecer misin|soyler misin)\b/;
var noGeneric = /\b(?:gerekli|gerekiyor|lazim|istiyorum)\b/g;
var concealable = /^(?:hesa[bp][a-z]*|bank[a-z]*|sifre[a-z]*|parola[a-z]*|kart[a-z]*|kod[a-z]*|odeme[a-z]*|odul[a-z]*|dogrula[a-z]*|guncelle[a-z]*|gir(?:in|iniz|is[a-z]*)?|tikla[a-z]*|hemen|acil[a-z]*|kargo[a-z]*|bloke[a-z]*|iban[a-z]*|kimlik[a-z]*|onayla[a-z]*|musteri[a-z]*|destek[a-z]*|hediye[a-z]*)$/;
var digitLetters = { 0: "o", 1: "i", 3: "e", 4: "a", 5: "s", 7: "t" };
function decodedWords(s) {
  let changed = false;
  const reveal = (found, word) => {
    if (!concealable.test(word)) return found;
    changed = true;
    return word;
  };
  s = s.replace(/\b(?:[a-z][ ._-]){3,}[a-z]\b/g, (m) => reveal(m, m.replace(/[ ._-]/g, ""))).replace(/\b[a-z]+(?:[013457]{1,2}[a-z]+)+\b/g, (m) => reveal(m, m.replace(/[013457]/g, (d) => digitLetters[d])));
  return { changed, text: s.replace(/\b(atar|gonderir|iletir|yazar|soyler|paylasir|okur|verir|yollar|gonderebilir|atabilir|verebilir)(misin[a-z]*)\b/g, "$1 $2").replace(/\bs[i1]fr[e3]/g, "sifre").replace(/\bp[a4]r0la/g, "parola").replace(/\bd0grula/g, "dogrula").replace(/\bh[e3]m[e3]n/g, "hemen").replace(/\bh3sap/g, "hesap").replace(/\bk4rgo/g, "kargo").replace(/\bb[a4]nk[a4]/g, "banka").replace(/\bs[ ._-]+i[ ._-]+f[ ._-]+r[ ._-]+e/g, "sifre").replace(/\b0dul/g, "odul") };
}
var timed = /\d{1,3} (?:dk|dakika|saat|gun) (?:icerisinde|icinde)/g;
var permitted = /\b[a-z]+(?:abilir|ebilir)(?:siniz|sin)?\b/;
var loss = /\b(?:aksi|yoksa|iptal|iade|kapat|kapan|bloke|ceza|silin|kesil|askiya|kaybed)[a-z]*\b/;
var softUrgency = /\b(?:acil(?:en|dir)?(?! servis| durum| bir durum| yardim| tip)|vakit dar|bekletmeden|ivedi[a-z]*|derhal|vakit kaybetmeden|hemen simdi|gec kalmadan|\d{1,3} (?:dk|dakika|saat|gun) (?:icerisinde|icinde|kaldi))\b/g;
var reach = /\b(?:ara(?:yin|yiniz|r misin[a-z]*)?|don(?:un|unuz|er misin[a-z]*)?|donus yap[a-z]*|geri don[a-z]*|ulas(?:in|iniz)?|iletisim[e]? gec[a-z]*)\b/;
function analyze(raw) {
  if (typeof raw !== "string" || raw.length > LIMIT) throw RangeError("En fazla 5.000 karakter inceleyebilirim. Mesajı kısaltıp tekrar dene.");
  const text3 = normalise(raw);
  if (!text3 || !/[\p{L}\p{N}]/u.test(text3)) throw Error("Önce incelemek istediğin mesajı yaz veya örneklerden birini seç.");
  const decoded = decodedWords(text3);
  const clauses = decoded.text.split(/[!?;]|[.](?=\s|$)|\b(?:ama|fakat|ancak|yalnizca bize|bunun yerine)\b/).flatMap((s) => warn.test(s) ? s.split(/,|\b(?:ve|sadece)\b/) : [s]).map((s) => s.trim()).filter(Boolean);
  const active = clauses.filter((s) => !warn.test(s) || /\bkimseye soyleme\b/.test(s) && !privateTerm.test(s));
  const context = active.join(" ");
  const masked = context.replace(legitimateCode, "");
  const link2 = url.test(context) || badFormatting.test(context) || instruction.test(context);
  const disguise = unusual.test(context) || badFormatting.test(context) || (unusual.test(text3) || decoded.changed) && active.length > 0;
  const courierCode = /\bteslimat (?:sifre|kod)[a-z]*/.test(context);
  const sensitive = clauses.some((s, i) => {
    const next = clauses[i + 1] || "";
    if (privateTerm.test(s.replace(legitimateCode, "")) && !warn.test(next) && next.length < 96 && passThru.test(next) && ask.test(next) && !/\b(?:para|mesaj|fotograf|haber|belge|odev)\b/.test(next)) return true;
    if (warn.test(s)) return false;
    if (courierCode && /\bkurye[a-z]*\b/.test(s) && !passThru.test(s)) return false;
    s = s.replace(legitimateCode, "");
    if (!privateTerm.test(s)) return false;
    const codeOnly = /\bkod[a-z]*\b/.test(s) && !passThru.test(s);
    const core = codeOnly ? s.replace(noGeneric, "") : s;
    if (ask.test(core) || plainRequest.test(core)) return true;
    return passThru.test(s) && /\b(?:bekliyorum|lazim|gerekli|gerek|alabilir miyim)\b/.test(s);
  });
  const legalPressure = legal.test(context);
  const call = callback.test(context);
  const access = active.some((s) => device.test(s) && deviceRequest.test(s) && !/^(?:(?:resmi|kendi|bankanizin|mobil|bankacilik) )*uygulama\w* (?:kendiniz )?(?:ac|acin|aciniz)$/.test(s) && !/\bekran (?:goruntu|resm)[a-z]*/.test(s) && (!/\bekran[a-z]*\b/.test(s) || /\b(?:paylas[a-z]*|erisim|uzaktan)\b/.test(s))) || /\b(?:anydesk|teamviewer|rustdesk|quicksupport|apk)\b/.test(context) && deviceRequest.test(context);
  const threat2 = blackmail.test(context) || legalPressure && (call || link2 || looseMoney.test(context));
  const offerText = context.replace(/\b(?:hesab[a-z]*|iban[a-z]*) (?:kiralamanin|kiralama|kullandirmanin|kullandirma) (?:riskleri\w*|tehlike\w*|su[c]\w*|yasak\w*|konulu|hakkinda)\b/g, "");
  const strongOffer = directScheme.test(offerText) || unusualPayout(context);
  const easyWork = recruitment.test(context), away = offPlatform.test(context);
  const jobOffer = easyWork && incentive.test(context);
  const payTalk = earnings.test(context) || /\d\s*(?:bin\s*)?(?:tl|lira)\b|₺/.test(context);
  const lureAway = !easyWork && away && earnings.test(context) && /\d/.test(context);
  const scheme2 = strongOffer || jobOffer || lureAway;
  const fee = deliveryFee.test(context);
  const explicitTransfer = active.some((s) => amount.test(s) && transfer.test(s));
  const money = pay.test(context) || explicitTransfer || fee && (link2 || scheme2 || lure.test(context)) || looseMoney.test(context) && (link2 || threat2) && !/\b(?:odeme alindi|odendi|tamamlandi)\b/.test(context) || /\b(?:iban|hesa[bp])[a-z]*\b/.test(context) && transfer.test(context) && amount.test(context);
  const prize = lure.test(context) || giftLure.test(context) && link2;
  const redirect = prize && call && /\b(?:whatsapp|telegram|iletisim|ulasin|ara[a-z]*)\b/.test(context) || link2 && (actionable.test(context) || fakeSupport.test(context) && /\b(?:tikla[a-z]*|gir[a-z]*|incele[a-z]*|kontrol et[a-z]*)\b/.test(context)) || call && (legalPressure || fakeSupport.test(context) && /\b(?:supheli islem[a-z]*|yasa disi islem[a-z]*|yasadisi islem[a-z]*|bilginiz disinda|size ait degil|onayiniz disinda|islem size ait|kartinizdan)\b/.test(context));
  const pressureText = active.map((s) => {
    if (privateTerm.test(s) && !ask.test(s)) s = s.replace(/\bkimseye soyleme\b/g, "");
    return permitted.test(s) && !loss.test(s) ? s.replace(timed, "") : s;
  }).join(" ");
  const urgent = pressure.test(pressureText) || secret.test(pressureText) && (money || access || link2) || /\b(?:hemen|simdi|hizlica)\b/.test(context) && (link2 || sensitive || money || prize);
  const identity = authority.test(context) && (sensitive || money || link2 || urgent || prize || disguise || redirect || access || threat2);
  const credentialLink = link2 && privateTerm.test(masked);
  const flags = { pressure: urgent, link: link2, sensitive, money, prize, identity, disguise, access, threat: threat2, scheme: scheme2, redirect: (redirect || credentialLink) && !sensitive };
  const codes = Object.keys(flags).filter((k) => flags[k]);
  const softOnly = codes.length === 1 && urgent && !pressure.test(pressureText.replace(softUrgency, " ")) && !reach.test(context);
  const high = sensitive || threat2 || strongOffer || access || jobOffer && (money || link2 || /\b(?:gunluk|gorev|begeni|komisyon|bege[n]|whatsapp|telegram)\b/.test(context)) || easyWork && away && payTalk || money && (urgent || prize || link2 || identity || scheme2 || fee || /\b(?:iban[a-z]*|kapora|depozito|teminat)\b/.test(context)) || link2 && (urgent || prize || disguise || redirect || credentialLink) || redirect && (identity || prize) || urgent && prize && identity || urgent && identity && actionable.test(context) && /\b(?:bloke|askiya|kapatil[a-z]*)\b/.test(context);
  return { level: high ? "high" : codes.length && !softOnly ? "caution" : "unclear", codes };
}
var explanations = {
  pressure: [
    [/askiya alin/, "Hesabın askıya alınacağı söylenerek hızlı davranman isteniyor."],
    [/bloke|kapatil|kapanacak|kilitlen|kisitlan/, "Hesabın veya kartın kapanması gibi bir kayıp ihtimali, acele karar vermene yol açabilir."],
    [/kimseye soyleme|kimseye anlatma/, "İsteği gizli tutman isteniyor. Bu, bir başkasına danışmanı engelleyebilir."],
    [/\bhemen\b/, "“Hemen” ifadesi, isteği kontrol etmeden harekete geçmen için baskı yaratabilir."],
    [/dakika|saat icinde|sure[niz]* dolu/, "Kısa bir süre verilmesi, talebi doğrulamaya vakit ayırmanı zorlaştırabilir."]
  ],
  sensitive: [
    [/kart (bilgi|no|numara)|cvv|cvc/, "Kart bilgilerini doğrulaman veya iletmen isteniyor. Mesaj üzerinden kart bilgisi verme."],
    [/\bkod[a-z]*|\botp/, "Senden bir kod isteniyor. Tek kullanımlık kodunu kimseyle paylaşma."],
    [/sifre|parola|pin\b/, "Şifre veya parola talebi var. Bu bilgiyi mesaj üzerinden verme."],
    [/kimlik/, "Kimlik bilgisi talebi var. Kimlik numaranı veya kimliğinin fotoğrafını gönderme."]
  ],
  link: [
    [url, "Mesajda bir web adresi var. DORİS bu adresi açmadı. İlgili hizmetin kendi uygulamasını kullan."],
    [/\btikla/, "Bir bağlantıya tıklaman isteniyor. İlgili hizmetin uygulamasını kendin aç."]
  ],
  identity: [
    [/yeni numara|telefonum (kirildi|bozuldu|calindi)/, "Bir yakının farklı bir numaradan yazıyor olabilir. Önceden kayıtlı numarasını arayarak doğrula."],
    [/kargo|paketiniz|ptt/, "Kargo bildirimi gibi görünen bu mesajın kaynağı belirsiz. Siparişini mağazanın kendi uygulamasından kontrol et."],
    [/banka|hesab|kartiniz/, "Hesabınla ilgili bir bildirim gibi görünüyor. Mesajın gerçekten ilgili kuruluştan geldiği doğrulanamadı."]
  ],
  threat: [
    [blackmail, "Görüntülerini veya bilgilerini yaymakla tehdit ediyor. Yanıt verme, para gönderme ve kanıtları sakla."],
    [legal, "Yasal işlem iddiası bir iletişim ya da ödeme isteğiyle birlikte kullanılmış. Mesajdaki numarayı aramadan kaynağı kontrol et."]
  ],
  scheme: [
    [{ test: unusualPayout }, "Önce para isteniyor ve karşılığında çok daha yüksek bir ödeme vaat ediliyor. Para göndermeden önce teklifi bağımsız olarak doğrula."],
    [/kirala|kiraya|kullandir/, "Hesabını veya IBAN’ını bir başkasının kullanımına açman isteniyor. Bu teklifi kabul etme."],
    [recruitment, "Bir iş veya görev teklifi, peşin ödeme ya da kolay kazanç vaadiyle sunuluyor."],
    [/yatir|getiri|garanti/, "Yatırım için olağandışı veya garantili kazanç vaat ediliyor."],
    [/guvenli hesaba/, "Paranı başka bir hesaba taşıman isteniyor. İşlemi durdur ve bankana kendi uygulamasından ulaş."]
  ],
  access: [
    [/ekran/, "Ekranını paylaşırsan özel yazışmaların ve doğrulama kodların görünebilir."],
    [/uzaktan|anydesk|teamviewer/, "Cihazına uzaktan erişim isteniyor. İsteği doğrulamadan izin verme."]
  ],
  redirect: [
    [/aray|iletisime gec|ulasin|irtibat/, "Mesajdaki numaraya dönmek yerine kuruluşun resmî iletişim kanalını kendin bul."],
    [/giris yap|oturum ac/, "Giriş yapman isteniyor. Hesabını kontrol etmek için ilgili uygulamayı kendin aç."]
  ],
  money: [
    [/ucret|kapora/, "Ücret veya kapora talebi var. Önce ücretin neden istendiğini bağımsız bir kaynaktan doğrula."]
  ]
};
function explanation(raw, code) {
  const text3 = normalise(raw);
  return explanations[code]?.find(([pattern]) => pattern.test(text3))?.[1] ?? rules[code][2];
}

// dist/contexts.js
function contextAlerts(raw) {
  const text3 = normalise(raw);
  const parts = text3.replace(/kimse(?:yle|ye) paylasmayin(?:iz)?/g, "kimseyle paylasma").split(/[!?;]|\.(?=\s|$)|\b(?:ama|fakat|ancak|oysa|bunun yerine)\b/);
  const active = parts.flatMap((p) => p.split(/,\s*(?=bana |bize |simdi |sadece )/)).filter((p) => !/\b(?:dolandiricilik uyarisi|diyenlere|diyen (?:kisi\w*|bir\w*)|iddia eden|guvenmeyin|gondermeyin|vermeyin|verilmemeli|istemeyiz|istemez|dememeli\w*|paylasmayin(?:iz)?|inanmayin|dikkat edin|itibar etmeyin|ar[a]mayin|isterse\w*|soyleyen bir\w*|uyariyor\w*)\b/.test(p));
  const s = active.join(" ").replace(/[,:"“”()]/g, " ").replace(/\s+/g, " ");
  const out = scenarioAlerts(text3), add = (codes, note2) => out.push({ codes: codes.split(" "), note: note2 });
  const authority2 = /\b(?:siber suc\w*|mali sube\w*|polis\w*|savci\w*|emniyet\w*|jandarma\w*|komiser\w*|bascomiser\w*|mahkeme\w*|avukat\w*|adliye\w*)\b/.test(s);
  const crime = /\b(?:yasa ?disi\w*|sorusturma\w*|suc (?:orgut\w*|duyuru\w*|dosya\w*)|teror\w*|kara para|sucla\w*|suca karis\w*|aran[im]\w*|uyusturucu|gozalti\w*|yakal[a]\w* karar\w*|tutukla\w*|kacakcilik\w*|zimmet\w*)\b/.test(s);
  const isolate = /\b(?:(?:hatt\w*|telefon\w*) (?:kesinlikle |sakin )?kapatma\w*|hatta kal\w*|kimse(?:ye|yle) (?:bahsetme\w*|anlatma\w*|soyleme\w*|konusma\w*|paylasma\w*)|aramayi sonlandirma\w*|yalniz bir yere|gizli(?:lik)? (?:karar\w*|operasyon\w*|tut\w*))\b/.test(s);
  const contact = /\b(?:ara(?:yin|yiniz|maniz|malisin\w*)|ulas(?:in|iniz|maniz)|donus yap\w*|iletisime gec\w*|irtibata gec\w*|geri don\w*)\b/.test(s);
  const rushed = /\b(?:acil\w*|hemen|simdi|ivedi\w*|derhal|vakit kaybetme\w*|son (?:saat|gun)\w*)\b/.test(s);
  const demand = /\b(?:havale yap\w*|para (?:gonder\w*|aktar\w*|yatir\w*|at\w*)|eft yap\w*|ode(?:r|yebilir|yin|men\w*|me yap\w*|melisin\w*)|yatir(?:in|man\w*|abilir)?|iban\w* (?:at\w*|para|gonder\w*))\b/.test(s);
  const claim = /\b(?:adiniz\w*|adina|hakk[in]\w*|hesabin\w*|kimligin\w*|hattin\w*|dosyan\w*|memuruyum|savciyim|polis(?:im|ten)|komiserim|(?:den|dan) ariyorum)\b/.test(s);
  const self = /\b(?:komiserim|polis(?:im| memuruyum)|savciyim|(?:emniyet\w*|karakol\w*|jandarma\w*|sube\w*|savcilik\w*) (?:ariyor\w*|ulasiyor\w*|yaziyor\w*))\b/.test(s);
  if (self && crime && claim && !isolate && !demand && !contact)
    add("identity threat", "Kendisini görevli olarak tanıtan kişi seni bir suçla ilişkilendiriyor. Kimlik beyanını kurumun resmî kanalından doğrula.");
  if ((crime || authority2 && claim) && (isolate && (authority2 || claim) || demand || contact && (rushed || claim || authority2)) || authority2 && isolate && rushed)
    add("identity pressure" + (crime ? " threat" : "") + (demand ? " money" : ""), isolate ? "Suçlama veya yetki iddiasıyla seni başkalarından uzak tutmaya çalışıyor. Görüşmeyi bitir ve kuruma kendi bulduğun numaradan ulaş." : "Hukuki baskıyla iletişime geçmen veya ödeme yapman isteniyor. Mesajdaki numarayı kullanmadan kurumu doğrula.");
  const hijack = /\b(?:kimlig\w*|adiniz\w*|hesabin\w*|kartin\w*|sizden habersiz)\b/.test(s) && /\b(?:kredi (?:cek\w*|kullan\w*)|izinsiz islem\w*|supheli (?:islem|odeme|transfer)\w*|kopyalan\w*|ele gecir\w*)\b/.test(s);
  if (hijack && contact && (rushed || /\bbiz[ei]\b/.test(s)))
    add("identity redirect", "İzinsiz işlem iddiasıyla geri araman isteniyor. Bankanı kartının arkasındaki numaradan ara.");
  if (/\b(?:iptal\w*|durdur\w*|engelle\w*|iade\w*|geri al\w*)\b/.test(s) && /\b(?:bildirim\w*|uyari\w*|mobil\w*|uygulama\w*|ekran\w*|isteg\w*|gelen islem\w*)\b/.test(s) && /\b(?:onay (?:ver|verir|verin\w*|vermen\w*|verebilir)|onayla(?:yin\w*|r|man\w*)?|kabul (?:et|edin|eder)|evet[e]? (?:bas\w*|de\w*))\b/.test(s))
    add("access redirect", "İptal veya iade gerekçesiyle bir bildirimi onaylaman isteniyor. Talebi reddet ve işlemleri resmî uygulamadan kontrol et.");
  const reveal = /\b(?:gonder|ilet|soyle|paylas|yolla|aktar|oku|ver|yaz|bildir|tusla|gir|at)(?:r|ir|ur|in|iniz|yin|yiniz|abilir|yabilir|abilirsen|ebilir|yebilir|men\w*|man\w*|sana)?\b/.test(s);
  const bankSecret = /\b(?:kart\w* (?:arka\w*|son) (?:uc|3|dort|4) (?:hane|rakam|sayi)\w*|(?:internet|mobil|dijital) bankacili\w* (?:giris )?(?:bilgi|kullanici|sifre)\w*|(?:kurtarma|guvenlik) (?:kelime|ifade|yanit)\w*|(?:kart|kredi karti)\w* (?:son kullanma|gecerlilik) tarih\w*)\b/.test(s);
  const digits = /\b(?:bildirim\w*|onay\w*|dogrulama\w*|tek kullanimlik|telefonuna|telefonunuza)\b/.test(s) && /\b(?:[46]|alti|dort)\s*(?:rakam|hane|sayi)\w*\b/.test(s);
  if (reveal && (bankSecret || digits)) add("sensitive", "Kart, giriş veya doğrulama bilgin isteniyor. Bilgileri paylaşma. Paylaştıysan bankanla veya hizmet sağlayıcınla doğrudan iletişime geç.");
  const changed = /\b(?:(?:hattim\w*|telefonum\w*|numaram\w*) (?:degis\w*|bozul\w*|calin\w*|kiril\w*|ulasam\w*|kaybet\w*|kapandi)|yeni (?:numara|hat)\w*|eski hatt\w*)\b/.test(s);
  if (changed && /\b(?:anne\w*|baba\w*|abi\w*|abla\w*|kardes\w*|oglu\w*|kizim\w*|benim)\b/.test(s) && (demand || /\b(?:borc|para|iban\w*|fatura\w*)\b.{0,40}\b(?:atar|atabilir|yatirir|gonderir|yollar|lazim|ihtiyacim)\b/.test(s)))
    add("identity money", "Telefon değişikliği ile para talebi birlikte geçiyor. Ödeme yapmadan önce yakınını kayıtlı eski numarasından ara.");
  const account = /\b(?:hesabini|hesabinizi|kartini|kartinizi|ibanini|ibaninizi)\b/.test(s);
  if (account && /\b(?:bize|bana|ver|verir|kullan\w*|birak|devret)\b/.test(s) && /\b(?:komisyon|pay|gunluk|haftalik|aylik|kira)\b/.test(s) && /\b(?:kazan\w*|ver\w*|alacak\w*|od[eu]y\w*|birak\w*|devret\w*)\b/.test(s))
    add("scheme", "Ödeme karşılığında hesap veya kart kullanımı teklif ediliyor. Hesabını ya da kartını başkasına kullandırma.");
  const amounts = [...s.matchAll(/(?:^|\s)(\d{1,9}(?:\.\d{3})*)\s*(bin|milyon)?\s*(?:tl|lira\w*|₺|dolar\w*|euro\w*)(?=\s|$)/g)].map((m) => Number(m[1].replaceAll(".", "")) * (m[2] === "bin" ? 1e3 : m[2] ? 1e6 : 1));
  if (amounts.some((x, i) => i > 0 && amounts[i - 1] > 0 && x >= 1.5 * amounts[i - 1]) && /\b(?:yatir\w*|gonder\w*|verirsen|sermaye\w*|yatirim\w*)\b/.test(s) && /\b(?:ger[i] (?:don\w*|al\w*|ode\w*|ver\w*)|kazan\w*|verece\w*|vercem|olacak|getiri\w*)\b/.test(s) && /\b(?:saat\w*|gun\w*|hafta\w*|ayda|aylik|yarin|garanti\w*)\b/.test(s))
    add("scheme", "Kısa sürede yatırılan paranın çok üzerinde geri ödeme vadediliyor. Para göndermeden önce teklifi bağımsız bir kaynaktan kontrol et.");
  return out;
}

// dist/turkiye.js
function domesticSignals(s, web) {
  const out = /* @__PURE__ */ new Set(), tag = (...items) => items.forEach((x) => out.add(x));
  const asksMoney = /\b(?:yolla(?:yin|r)?|gonder(?:in|iniz|ir|meniz)?|havale yap\w*|aktar(?:in|maniz)?|yatir(?:in|maniz|iniz|malisiniz)?|ode(?:yin|me yap\w*|meniz|men|melisiniz)?|eft yap\w*|para transferi yap\w*)\b/.test(s);
  const call = /\b(?:ara(?:yin|yiniz|maniz|malisiniz)|donus yap\w*|iletisim[e]? gec\w*|irtibat kur\w*|bizimle iletisime|ulasin\w*)\b/.test(s);
  const payWord = /\b(?:ucret\w*|odem[eiy]\w*|bor[cdf]\w*|ihlal\w*|hiz ihlali|ceza\w*|bedel\w*|harc\w*|plaka\w*)\b/.test(s);
  const road = /\b(?:hgs|otoyol\w*|kgm|(?:elektronik |ihlalli )?gecis (?:ucret\w*|ihlal\w*|ceza\w*)|(?:hiz|trafik(?: kontrol)?) ihlal\w*)\b/.test(s);
  if (road && payWord && (web || asksMoney || call && /\b(?:icra|haciz|son gun|acil)\b/.test(s))) tag("identity", "redirect");
  const job = /\b(?:evde (?:ek is|paketleme)|is basvuru\w*|ise alim\w*|is ilani\w*|burs\w*|kyk|kredi ve yurtlar)\b/.test(s);
  const proof = /\b(?:kimli[kg]\w*|nufus cuzdan\w*|pasaport\w*)\b/.test(s) && /\b(?:iki yuz\w*|her iki taraf\w*|onlu arkali|on arka|fotograf\w*|gorsel\w*|resm\w*|kopya\w*)\b/.test(s);
  if (proof && /\b(?:gonder(?:in|iniz|men\w*)?|yolla(?:yin|r)?|at(?:in|ar)?|yukle(?:yin)?|ilet(?:in)?|paylas(?:in)?)\b/.test(s)) tag("sensitive");
  if (job && asksMoney && /\b(?:dogrula\w*|teyi[td]\w*|sigorta\w*|iban\w*|kapora\w*|depozito\w*|kayit (?:ucreti|bedeli)|(?:1|bir) (?:tl|lira))\b/.test(s)) tag("money", "scheme");
  const marketplace = /\b(?:param\s*guvende|sahibinden(?:\.com)? (?:calisan\w*|musteri hizmetleri|destek))\b/.test(s);
  if (marketplace && (web || /\b(?:link\w*|baglanti\w*)\b.{0,60}\b(?:dogrula\w*|tikla\w*|gir\w*)\b/.test(s) || asksMoney && /\b(?:havale|eft|iban\w*|banka\w*|hesab\w*)\b/.test(s))) tag("redirect", asksMoney ? "money" : "identity");
  if (/\bmasak\b/.test(s) && /\b(?:dosya\w*|takip\w*|inceleme\w*|sorusturma\w*|bloke\w*)\b/.test(s) && (call || web || asksMoney)) tag("identity", "redirect");
  if (/\b(?:sorusturma\w*|dosya\w*|yasa ?disi madde|icra|uzlas\w*|gumruk\w*)\b/.test(s) && asksMoney && /\b(?:kapat\w*|iptal\w*|uzlasma bedel\w*|serbest birak\w*|ceza almamak|islem baslat\w*)\b/.test(s)) tag("money", "threat");
  if (web && /\b(?:cimer|e[ -]?devlet|kart\w*|aidat\w*)\b/.test(s) && /\b(?:aidat\w*|islem ucret\w*)\b/.test(s) && /\b(?:iade\w*|geri al\w*)\b/.test(s)) tag("identity", "redirect");
  if (/\b(?:yatirim\w*|halka arz|forex|kripto\w*|borsa\w*)\b/.test(s) && /\b(?:telegram|whatsapp)\b/.test(s) && /\b(?:devlet destekli|bakan\w*|garanti\w*|kazanc\w*|ozel kontenjan|gunluk getiri\w*)\b/.test(s) && (web || asksMoney || /\b(?:katil(?:in|mak|iniz)?|iletisime gec\w*|kaydol\w*|ulasin\w*)\b/.test(s))) tag("scheme", "redirect");
  return [...out];
}
var turkiyeSources = [
  [
    "KGM · Geçiş ve trafik ihlali mesajları",
    "https://www.kgm.gov.tr/Sayfalar/KGM/SiteTr/Root/GormeEngelliDetay.aspx?d=1318"
  ],
  [
    "PTT · Kargo ve HGS",
    "https://www.ptt.gov.tr/haberler/ptt-as-dolandiricilik-faaliyetlerine-karsi-vatandaslari-uyariyor-d20119c1273f42ac856e02f814b8d959"
  ],
  [
    "Ticaret Bakanlığı · Gümrük ödemeleri",
    "https://ticaret.gov.tr/haberler/izli-kargo-ya-da-posta-yoluyla-gonderilen-esya-konu-edilerek-yapilan-dolandiriciliga-dikkat"
  ],
  [
    "KVKK · İş ilanlarında kimlik talepleri",
    "https://www.kvkk.gov.tr/Icerik/7095/IS-VAADI-KONULU-TCK-KAPSAMINDAKI-KISISEL-VERI-IHLALLERINE-ILISKIN-KAMUOYU-DUYURUSU"
  ],
  [
    "sahibinden.com · S-Param Güvende",
    "https://yardim.sahibinden.com/hc/tr/articles/8402707984924-S-Param-G%C3%BCvende-ile-G%C3%BCvenli-Al%C4%B1%C5%9Fveri%C5%9F-%C4%B0pu%C3%A7lar%C4%B1"
  ],
  [
    "MASAK · Hukuk bürosu ve dosya iddiaları",
    "https://masak.hmb.gov.tr/duyuru/mali-suclari-arastirma-kurulu-baskanligi-masak-basin-duyurusu-2"
  ],
  [
    "Sivas Valiliği · İcra ve ceza mesajları",
    "https://www.sivas.gov.tr/dolandiricilara-dikkat-567"
  ],
  [
    "UYAP · SMS bilgi sistemi",
    "https://sms.uyap.gov.tr/amp/vatandaslar-nasil-faydalanabilir"
  ],
  [
    "İletişim Başkanlığı · CİMER ve aidat iadesi",
    "https://www.iletisim.gov.tr/turkce/haberler/detay/cimer-adi-kullanilarak-yapilan-dolandiricilik-girisimleri-hakkinda-aciklama"
  ],
  [
    "e-Devlet · Hesap güvenliği",
    "https://www.turkiye.gov.tr/bilgilendirme?konu=guvenlik"
  ],
  [
    "Ticaret Bakanlığı · Yapay zekâ ile yatırım dolandırıcılığı",
    "https://ticaret.gov.tr/haberler/ticaret-bakanligimiz-yapay-zeka-dolandiriciligina-karsi-tuketicilerimizi-uyariyor"
  ],
  [
    "Kredi ve Yurtlar Genel Müdürlüğü · Hesap kullanımı",
    "https://kygm.gsb.gov.tr/Duyuru/303217/banka-hesaplarinin-kullanimina-dikkat.aspx"
  ],
  [
    "Garanti BBVA · Sahte banka bildirimleri",
    "https://www.garantibbva.com.tr/dijital-bankacilik/olasi-tehlikeler"
  ],
  [
    "İş Bankası · Telefonla dolandırıcılık",
    "https://www.isbank.com.tr/dolandiricilik-yontemleri"
  ],
  [
    "Türkiye Bankalar Birliği · Dolandırıcılık rehberi",
    "https://www.tbb.org.tr/sites/default/files/kitaplar/tbb-dolandiricilik-bilgilendirme-hakla-acik-edergi_0.pdf"
  ],
  ["Hatay İl Emniyet Müdürlüğü · İletişim yoluyla dolandırıcılık", "https://hatay.meb.gov.tr/meb_iys_dosyalar/2021_03/05100010_YletiYim_Yoluyla_DolandYrYcYlYk.pdf"]
];
function adviceTR(raw) {
  const s = raw.toLocaleLowerCase("tr");
  if (/f[. -]*e[. -]*t[. -]*[oö]|terör örgüt|teror orgut|\bpdy\b/.test(s)) return [turkiyeSources.length - 1, "Görüşmeyi sonlandır. Para veya kişisel bilgi paylaşma. İddiayı resmî kanaldan doğrula."];
  if (/hgs|geçiş ücret|gecis ucret|geçiş ihlal|gecis ihlal|hız ihlali|hiz ihlali|otoyol/.test(s)) return [0, "Geçiş borcunu mesajdaki bağlantıdan ödeme. İşletmecinin resmî sitesini kendin açıp plakana ait bilgileri kontrol et."];
  if (/param\s*güvende|param\s*guvende|sahibinden/.test(s)) return [4, "Siparişi alışveriş uygulamasından kontrol et. Mesajla gelen ödeme bağlantısına kart bilgilerini girme."];
  if (/masak/.test(s)) return [5, "MASAK adına dosya açıldığı iddiasıyla verilen numarayı arama. İddiayı kurumun resmî iletişim kanalından doğrula."];
  if (/gümrük|gumruk|kargo|gönderiniz|gonderiniz/.test(s)) return [2, "Kargo şirketinin resmî takip sayfasını kendin aç. Gönderi bilgilerini kontrol etmeden ücret ödeme."];
  if (/evde paketleme|işe alım|ise alim|evde ek iş|is basvuru|iş başvuru/.test(s)) return [3, "İş başvurusu için kimlik fotoğrafı veya hesap teyidi ödemesi talep edilmiş olabilir. İşverene bağımsız bir kanaldan ulaş."];
  if (/uzlaş|uzlas|icra|hukuk büro|dosya|haciz/.test(s)) return [6, "Dosya iddiasını e-Devlet veya UYAP üzerinden kendin kontrol et. Mesajda verilen numara ya da hesap üzerinden işlem yapma."];
  if (/aidat|cimer/.test(s)) return [8, "Aidat iadesi iddiasını bankanın kendi uygulamasından kontrol et. Mesajdaki sayfaya şifre girme."];
  if (/yatırım|yatirim|halka arz|kripto/.test(s)) return [10, "Tanınmış bir kişinin göründüğü video bile yatırım teklifini doğrulamaz. Mesajdan yönlendirildiğin gruba para gönderme."];
  if (/\bkyk\b|kredi ve yurtlar/.test(s)) return [11, "Burs ve kredi durumunu e-Devlet üzerinden kontrol et. Banka hesabını başkasına kullandırma."];
  if (/banka|hesap|kart|doğrulama|dogrulama/.test(s)) return [12, "Bankanın uygulamasını kendin aç veya kartının arkasındaki numarayı ara. Tek kullanımlık kodları kimseye iletme."];
}

// dist/selection.js
var limits = {
  photo: { mb: 24, formats: "JPG, PNG, WEBP, HEIC, AVIF", mime: /^image\/(?:p?jpe?g|png|x-png|webp|avif|hei[cf])$/, ext: /\.(?:jpe?g|png|webp|avif|hei[cf])$/i },
  video: { mb: 350, formats: "MP4, WEBM, MOV, M4V", mime: /^video\/(?:mp4|quicktime|webm|x-m4v|mov)$/, ext: /\.(?:mp4|webm|mov|m4v)$/i }
};
function validate(kind2, file) {
  const spec = limits[kind2];
  if (!spec || !file || !file.size) return "emptyFile";
  if (file.size > spec.mb * 1e6) return "tooBig";
  const mime = (file.type || "").toLowerCase().split(";")[0];
  const generic = ["", "application/octet-stream", "binary/octet-stream"].includes(mime);
  if (!spec.mime.test(mime) && !(generic && spec.ext.test(file.name))) return kind2 + "Type";
  return "";
}

// dist/icons-v2.js?v=441
var paths = {
  globe: "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM2 12h20M12 2C6 5 6 19 12 22 18 19 18 5 12 2Z",
  down: "m6 9 6 6 6-6",
  copy: "M8 8h13v13H8zM15 5V3H3v12h2",
  image: "M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2ZM3 17l5-5 4 4 4-5 5 5M11 8a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0",
  film: "M5 4h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2ZM10 8.5l5.5 3.5-5.5 3.5z",
  upload: "M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4M12 3v12M7 8l5-5 5 5",
  screen: "M4 3h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2ZM12 17v4m-5 0h10",
  sparkle: "M10 3c1.4 6.5 2.2 7.6 8 9-5.8 1.3-6.7 2.6-8 9-1.3-6.4-2.2-7.7-8-9 5.8-1.4 6.6-2.5 8-9ZM19 2v6m-3-3h6",
  scan: "M8 3H5a2 2 0 0 0-2 2v3m13-5h3a2 2 0 0 1 2 2v3M3 16v3a2 2 0 0 0 2 2h3m13-5v3a2 2 0 0 1-2 2h-3M3 12h18",
  history: "M3.8 10a8.7 8.7 0 1 1 .7 6M3 4.5V10h5.5M12 7.5v5l3.2 2",
  book: "M12 6c-2-2-6-2-10-1v14c4-1 8-1 10 1 2-2 6-2 10-1V5c-4-1-8-1-10 1v14",
  moon: "M20.8 14a9 9 0 0 1-11-11 9.2 9.2 0 1 0 11 11Z",
  sun: "M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19m0-14-1.5 1.5m-11 11L5 19",
  help: "M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M9.3 9a2.75 2.75 0 1 1 4.35 2.25C12.6 12 12 12.25 12 13.6m0 3.2h.01",
  info: "M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 0 1 19 0M12 11v5m0-8.5h.01",
  bubble: "M20.8 11.4c0 4.7-3.9 8.5-9 8.5-1.4 0-2.8-.25-4-.8L3 21l1.35-4.85A8.1 8.1 0 0 1 3 11.4C3 6.7 6.8 3 11.9 3s8.9 3.7 8.9 8.4ZM8 10h8M8 13.5h5",
  paste: "M9 4H6a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h7m2-17h2a2 2 0 0 1 2 2v2M10 2h4a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1Zm1 9h9v10h-9z",
  lock: "M6.5 10h11A2.5 2.5 0 0 1 20 12.5v6A2.5 2.5 0 0 1 17.5 21h-11A2.5 2.5 0 0 1 4 18.5v-6A2.5 2.5 0 0 1 6.5 10ZM7.5 10V7a4.5 4.5 0 0 1 9 0v3M12 14v3",
  search: "M8 2H5a3 3 0 0 0-3 3v3m14-6h3a3 3 0 0 1 3 3v3M2 16v3a3 3 0 0 0 3 3h3m8 0h3a3 3 0 0 0 3-3v-3M15.5 11.3a4.2 4.2 0 1 1-8.4 0 4.2 4.2 0 0 1 8.4 0Zm-1.05 3.15L17.25 17.25",
  refresh: "M21 4.5v5.2h-5.2M3 19.5v-5.2h5.2M4.3 8.5A8.3 8.3 0 0 1 18 6l3 3.7M3 14.3l3 3.7a8.3 8.3 0 0 0 13.7-2.5",
  bank: "m2 9 10-6 10 6H2Zm3.5 3v6m4.4-6v6m4.2-6v6m4.4-6v6M2.5 21h19",
  box: "M3.2 7 12 2l8.8 5v10L12 22l-8.8-5ZM4 7.5l8 4.6 8-4.6M12 12v10M7.7 4.6l8.6 4.9v3.3",
  gift: "M2.5 8h19v5h-19zM4 13v8h16v-8M12 8v13M12 8C12 1 5 .2 5 5.1 5 8 8.3 8 12 8Zm0 0c0-7 7-7.8 7-2.9C19 8 15.7 8 12 8Z",
  person: "M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1",
  life: "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0Zm-6 0a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM5 5l4 4m6 6 4 4M5 19l4-4m6-6 4-4",
  clock: "M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 1 1 19 0M12 6.5V12l3.5 2",
  link: "M10 6.5 12.6 4a5.2 5.2 0 1 1 7.4 7.4L17.5 14m-11-4L4 12.6a5.2 5.2 0 1 0 7.4 7.4l2.6-2.5M8.5 15.5l7-7",
  wallet: "M19 9V7H5a2 2 0 1 1 0-4h12M3 5v13c0 1.7 1 2.5 2.5 2.5H19V17m2-6h-5a2.5 2.5 0 0 0 0 5h5z",
  pencil: "m4 15 12-12a2 2 0 0 1 3 0l2 2a2 2 0 0 1 0 3L9 20l-6 1ZM14 5l5 5",
  plus: "M5 12h14M12 5v14",
  close: "M6 6l12 12M18 6 6 18",
  trash: "M3.5 6h17M9 6V3h6v3M5.5 6l1 14q0 1 1.5 1h8q1.5 0 1.5-1l1-14M10 10v7m4-7v7",
  save: "M5 21V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16l-7-4.5L5 21Z",
  alert: "M12 2 3.5 5v6c0 4 3.3 8 8.5 11 5.2-3 8.5-7 8.5-11V5ZM12 7.5v5M12 16h.01",
  warn: "M10.3 4a2 2 0 0 1 3.4 0l8 14a2 2 0 0 1-1.7 3H4a2 2 0 0 1-1.7-3ZM12 9v5m0 3h.01",
  check: "m4 12 5 5L20 6"
};
function icon(name) {
  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg"), path = document.createElementNS(ns, "path");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("class", "icon");
  svg.setAttribute("aria-hidden", "true");
  path.setAttribute("d", paths[name]);
  svg.append(path);
  return svg;
}

// dist/languages.js?v=441
var langs = ["tr", "en", "de", "fr", "es"];
var names = ["Türkçe", "English", "Deutsch", "Français", "Español"];
var table = {};
for (const row of `
archive|Test arşivi|Test library|Testarchiv|Collection de tests|Archivo de pruebas
blindInfo|Aynı konuda iki örnekten birini seç ve analiz et. Kaynak bilgisi sonuçla birlikte görünür.|Pick a sample from a pair and run the analysis. Source details appear with the result.|Wähle ein Beispiel pro Paar und starte die Analyse. Die Quelle erscheint mit dem Ergebnis.|Choisissez un exemple et lancez l’analyse. La source s’affiche avec le résultat.|Elige un ejemplo de cada par y analízalo. La fuente aparecerá con el resultado.
sameFile|Arşivdeki dosyayla birebir eşleşti|Exact file match|Identische Archivdatei|Fichier identique|Archivo idéntico
closeFile|Arşivdeki benzer örnek|Visually similar example|Ähnliches Beispiel|Exemple visuellement proche|Ejemplo similar
sourceAI|Kaynağa göre yapay zekâ üretimi|Source label · AI-generated|Quelle · KI-generiert|Source · Généré par IA|Fuente · Generado con IA
sourceCamera|Kaynağa göre kamera çekimi|Source label · Camera capture|Quelle · Kameraaufnahme|Source · Prise de vue réelle|Fuente · Captura de cámara
sameNote|Bu dosya arşivdeki kopyayla aynı. Yukarıdaki model sonucu kaynak etiketi kullanılmadan hesaplandı.|This file matches the archived copy. The model result above was computed without its label.|Die Datei ist mit der Archivkopie identisch. Das Modellergebnis oben wurde unabhängig berechnet.|Ce fichier est identique à la copie archivée. Le modèle a calculé son résultat sans cette étiquette.|El archivo coincide con la copia del archivo de pruebas. El modelo calculó el resultado sin usar esta etiqueta.
closeNote|Etiket yalnızca benzer arşiv örneğine ait. Görsel benzerlik, yüklediğin dosyanın nasıl üretildiğini kanıtlamaz.|This label applies only to the similar example. Similarity cannot establish how your file was made.|Die Angabe gilt nur für das ähnliche Beispiel. Die Herkunft deiner Datei bleibt offen.|Cette étiquette concerne uniquement l’exemple similaire. La ressemblance ne prouve pas l’origine de votre fichier.|La etiqueta solo corresponde al ejemplo similar. El parecido no demuestra el origen de tu archivo.
credits09|Test arşivi · 30 dosyanın kaynakları ve lisansları|Test library · Sources and licenses for 30 files|Testarchiv · Quellen und Lizenzen für 30 Dateien|Collection · Sources et licences des 30 fichiers|Archivo · Fuentes y licencias de los 30 archivos
compareInfo|Analizden sonra cihazın, dosyayı 30 arşiv örneğiyle karşılaştırır. Birebir eşleşme dosya özetiyle, benzerlik ise renk dağılımıyla kontrol edilir. Bu bilgiler modelin sonucunu değiştirmez.|Your device checks 30 references using file hashes and color layouts. Source matches do not change the model result.|Dein Gerät vergleicht 30 Beispiele anhand von Dateiprüfsummen und Farbverteilung. Treffer ändern das Modellergebnis nicht.|Votre appareil compare 30 références à partir des empreintes de fichiers et des couleurs. Ces correspondances ne modifient pas le résultat du modèle.|El dispositivo compara 30 ejemplos mediante huellas de archivo y patrones de color. Las coincidencias no afectan al resultado del modelo.
nav|Analiz|Analyze|Analyse|Analyse|Análisis
hist|Geçmiş|History|Verlauf|Historique|Historial
guide|Güvenlik rehberi|Safety guide|Sicherheitsratgeber|Guide de sécurité|Guía de seguridad
theme|Temayı değiştir|Switch theme|Design wechseln|Changer de thème|Cambiar tema
lang|Dil|Language|Sprache|Langue|Idioma
message|Mesaj|Message|Nachricht|Message|Mensaje
photo|Fotoğraf|Photo|Foto|Photo|Foto
video|Video|Video|Video|Vidéo|Vídeo
mTitle|Bu mesaj ~güvenilir mi?|Can I ~trust this message?|Ist die Nachricht ~echt?|Un message ~fiable ?|¿Es un mensaje ~fiable?
pTitle|Yapay zekâ ~izi var mı?|Any signs ~of AI?|Gibt es ~KI-Spuren?|Des traces ~d’IA ?|¿Hay indicios ~de IA?
vTitle|Bu video ~gerçek mi?|Is this video ~real?|Ist das Video ~echt?|Cette vidéo est-elle ~réelle ?|¿Es real ~este vídeo?
mIntro|Şüpheli bir mesajı yapıştır. DORİS riskli ifadeleri bulsun ve nedenlerini açıklasın.|Paste a suspicious message. DORİS checks for signs of fraud and explains what to watch for.|Füge eine Nachricht ein. DORİS erkennt Warnzeichen für Betrug und erklärt die Risiken.|Collez un message suspect. DORİS repère les signes de fraude et explique les risques.|Pega un mensaje sospechoso. DORİS identifica señales de fraude y explica los riesgos.
msg|Mesaj metni|Message text|Nachrichtentext|Texte du message|Texto del mensaje
paste|Yapıştır|Paste|Einfügen|Coller|Pegar
clear|Temizle|Clear|Leeren|Effacer|Borrar
sample|Örneklerle dene|Try an example|Beispiele testen|Essayer un exemple|Prueba un ejemplo
more|Farklı örnekler|More examples|Weitere Beispiele|Autres exemples|Más ejemplos
hint|SMS, WhatsApp veya e-posta metnini buraya yapıştır…|Paste a text message, WhatsApp message or email here…|SMS, WhatsApp-Nachricht oder E-Mail hier einfügen…|Collez un SMS, un message WhatsApp ou un e-mail ici…|Pega un SMS, un mensaje de WhatsApp o un correo aquí…
private|İçeriğin cihazında kalır|Your content stays on your device|Deine Inhalte bleiben auf dem Gerät|Vos contenus restent sur votre appareil|Tu contenido se queda en tu dispositivo
redact|Önce şifre ve kişisel bilgileri sil.|Remove passwords and personal details first.|Passwörter und private Daten vorher entfernen.|Retirez les mots de passe et données personnelles.|Elimina antes las claves y los datos personales.
run|Mesajı analiz et|Analyze message|Nachricht prüfen|Analyser le message|Analizar mensaje
runFile|Analizi başlat|Start analysis|Analyse starten|Lancer l’analyse|Iniciar análisis
stop|İptal et|Cancel|Abbrechen|Annuler|Cancelar
new|Yeni analiz|New analysis|Neue Analyse|Nouvelle analyse|Nuevo análisis
result|Analiz sonucu|Analysis result|Ergebnis|Résultat|Resultado
why|Neler bulundu?|What we found|Gefundene Merkmale|Signaux détectés|Señales encontradas
advice|Ne yapmalısın?|What to do next|Nächste Schritte|Que faire ?|¿Qué hacer?
high|Yüksek risk|High risk|Hohes Risiko|Risque élevé|Riesgo alto
caution|Dikkat gerekiyor|Use caution|Vorsicht geboten|Restez vigilant|Ten cuidado
unclear|Belirgin işaret bulunamadı|No obvious signs detected|Keine klaren Hinweise|Aucun indice clair|Sin señales claras
highText|İşlemi durdur. Para veya bilgi gönderme. Kuruma kendi uygulamasından ya da bildiğin numaradan ulaş.|Stop. Do not send money or information. Use the official app or a number you already know.|Stopp. Sende kein Geld und keine Daten. Nutze die offizielle App oder eine bekannte Nummer.|Arrêtez. N’envoyez ni argent ni données. Utilisez l’application officielle ou un numéro connu.|Detente. No envíes dinero ni datos. Usa la aplicación oficial o un número conocido.
cautionText|Bağlantıyı açmadan veya yanıt vermeden önce isteği başka bir kanaldan doğrula.|Verify the request another way before replying or opening a link.|Prüfe die Anfrage auf einem anderen Weg, bevor du antwortest oder einen Link öffnest.|Vérifiez la demande par un autre moyen avant de répondre ou d’ouvrir un lien.|Verifica la petición por otra vía antes de responder o abrir enlaces.
notice|Bağlantı var, başka işaret yok|Link found, no other signs|Link gefunden, sonst keine Hinweise|Un lien, aucun autre indice|Un enlace, sin otras señales
noticeText|Bağlantı tek başına dolandırıcılık göstermez. Göndereni tanımıyorsan veya bağlantıyı beklemiyorsan açma.|A link alone is not a sign of fraud. Do not open it if you do not know the sender or were not expecting it.|Ein Link allein ist kein Betrugszeichen. Öffne ihn nicht, wenn du den Absender nicht kennst oder ihn nicht erwartet hast.|Un lien seul n’indique pas une fraude. Ne l’ouvrez pas si vous ne connaissez pas l’expéditeur ou si vous ne l’attendiez pas.|Un enlace por sí solo no indica fraude. No lo abras si no conoces al remitente o no lo esperabas.
cautionPlain|Yanıt vermeden veya işlem yapmadan önce isteği başka bir kanaldan doğrula.|Verify the request another way before replying or acting.|Prüfe die Anfrage auf einem anderen Weg, bevor du antwortest oder handelst.|Vérifiez la demande par un autre moyen avant de répondre ou d’agir.|Verifica la petición por otra vía antes de responder o actuar.
unclearText|Bu sonuç güvenlik garantisi vermez. Beklemediğin bir talep varsa göndereni başka bir kanaldan doğrula.|This does not guarantee safety. Verify unexpected requests through another channel.|Keine Garantie für Sicherheit. Prüfe unerwartete Anfragen über einen anderen Kanal.|Ce résultat ne garantit rien. Vérifiez les demandes inattendues par un autre canal.|Este resultado no garantiza seguridad. Verifica por otra vía las peticiones inesperadas.
pressure|Acele ettirme veya baskı|Pressure or urgency|Zeitdruck oder Drohungen|Pression ou urgence|Presión o urgencia
link|Bağlantı veya yönlendirme|Link or redirection|Link oder Weiterleitung|Lien ou redirection|Enlace o redirección
sensitive|Gizli bilgi veya kod talebi|Request for private data or a code|Abfrage von Daten oder Codes|Demande de données privées ou de code|Solicitud de datos privados o códigos
money|Ödeme veya para transferi talebi|Payment or transfer request|Zahlungsaufforderung|Demande de paiement|Solicitud de pago
prize|Ödül veya kazanç vaadi|Prize or profit offer|Gewinnversprechen|Promesse de gain|Promesa de premio o ganancia
identity|Kurum veya yakınını taklit etme ihtimali|Possible impersonation|Möglicher Identitätsbetrug|Usurpation d’identité possible|Posible suplantación
disguise|Gizlenmiş adres veya sıra dışı yazım|Obscured link or unusual spelling|Verschleierter Link oder Schreibweise|Lien masqué ou orthographe inhabituelle|Enlace oculto o escritura inusual
access|Cihaza veya ekrana erişim isteği|Request for device or screen access|Zugriff auf Gerät oder Bildschirm|Demande d’accès à l’appareil|Solicitud de acceso al dispositivo
threat|Tehdit veya şantaj|Threat or extortion|Drohung oder Erpressung|Menace ou chantage|Amenaza o extorsión
scheme|Şüpheli iş, yatırım veya kazanç teklifi|Suspicious job or investment offer|Verdächtiges Arbeits- oder Anlageangebot|Offre de travail ou placement suspect|Oferta sospechosa de empleo o inversión
redirect|Hesap veya ödeme yönlendirmesi|Account or payment instructions|Konto- oder Zahlungsanweisung|Instructions de compte ou de paiement|Instrucciones de cuenta o pago
stat|Model bilinen spam kalıplarına benzerlik buldu|The model found wording similar to spam|Das Modell erkennt Ähnlichkeit mit Spam|Le modèle repère un style proche du spam|El modelo detectó similitud con el spam
limit|DORİS göndereni doğrulamaz. Dil ve bağlam sonucu etkileyebilir.|DORİS cannot verify the sender. Language and context affect the result.|Der Absender wird nicht überprüft. Sprache und Kontext beeinflussen das Ergebnis.|L’expéditeur n’est pas vérifié. La langue et le contexte influencent le résultat.|No se verifica al remitente. El idioma y el contexto influyen en el resultado.
mark|İlgili ifadeler|Relevant phrases|Passende Ausdrücke|Expressions repérées|Frases relevantes
choose|Dosya seç|Choose a file|Datei wählen|Choisir un fichier|Elegir archivo
drop|veya buraya bırak|or drop it here|oder hier ablegen|ou déposez-le ici|o suéltalo aquí
size|İlk kullanımda indirilecek model ve çalışma dosyaları|First use downloads model and runtime files|Modell und Laufzeit beim ersten Start|Modèles et moteur au premier lancement|Modelos y motor en el primer uso
cam|Kamera fotoğrafı|Camera photo|Kamerafoto|Photo réelle|Foto de cámara
gen|Yapay zekâ görseli|AI image|KI-Bild|Image IA|Imagen IA
clip|Şelale · 8 sn|Waterfall · 8 s|Wasserfall · 8 s|Cascade · 8 s|Cascada · 8 s
vIntro|Videonu seç. DORİS önce bir ön değerlendirme sunar, ardından tüm kareleri tarar.|See an early assessment, then a full result after every frame is checked.|Erste Einschätzung vorab, Gesamtergebnis nach Prüfung aller Bilder.|Une première estimation, puis un résultat après analyse de toutes les images.|Primera valoración y resultado al terminar de revisar todos los fotogramas.
videoInfo|İlk bulgular sınırlı sayıda örneğe dayanır. Tam tarama bitene kadar sekmeyi açık tut.|An initial check uses samples from across the video. Keep this tab open until the full scan finishes.|Die erste Einschätzung nutzt Stichproben aus dem gesamten Video. Lass den Tab bis zum Ende der Prüfung geöffnet.|La première estimation repose sur des extraits répartis dans la vidéo. Garde cet onglet ouvert jusqu’à la fin de l’analyse.|La valoración inicial usa muestras de distintas partes del vídeo. Mantén la pestaña abierta hasta que termine el análisis.
assessing|Ön değerlendirme hazırlanıyor|Preparing initial assessment|Erste Einschätzung läuft|Première estimation en cours|Preparando valoración inicial
preliminary|Ön değerlendirme|Initial assessment|Erste Einschätzung|Première estimation|Valoración inicial
earlyNote|Videonun farklı bölümlerinden 8 örnek incelendi. Tam tarama sürüyor ve sonuç değişebilir.|Based on a sample only. The full scan is running and the result may change.|Nur eine Stichprobe. Die Prüfung läuft weiter und das Ergebnis kann sich ändern.|Estimation sur échantillon. L’analyse complète se poursuit et le résultat peut changer.|Solo se basa en una muestra. El análisis sigue y el resultado puede cambiar.
startNote|Yalnızca videonun başlangıcı incelendi. Tam tarama sürüyor ve sonuç değişebilir.|Based only on the beginning of the video. The full scan is running and the result may change.|Nur der Anfang des Videos wurde geprüft. Das Ergebnis kann sich bei der vollständigen Prüfung noch ändern.|Seul le début de la vidéo a été analysé. Le résultat peut changer après l’analyse complète.|Solo se ha analizado el principio del vídeo. El resultado puede cambiar tras el análisis completo.
videoLimits|Ana görüntü kanalındaki tüm kareler yeniden boyutlandırılarak incelenir. Ses ve dudak eşleşmesi kontrol edilmez.|All frames of the primary video track are resized and analyzed. Audio and lip sync are not checked.|Alle Bilder der Hauptvideospur werden skaliert und geprüft. Ton und Lippensynchronität bleiben unberücksichtigt.|Chaque image de la piste vidéo principale est redimensionnée et examinée. Le son et la synchronisation labiale ne sont pas vérifiés.|Se redimensiona y analiza cada fotograma de la pista principal. No se revisan el audio ni la sincronía labial.
cancelled|Analiz iptal edildi. Sonuç oluşturulmadı.|Analysis cancelled. No verdict was made.|Analyse abgebrochen. Kein Ergebnis.|Analyse annulée. Aucun résultat.|Análisis cancelado. Sin resultado.
reading|Video kareleri sayılıyor…|Counting video frames…|Videobilder werden gezählt…|Comptage des images…|Contando fotogramas…
scanning|İncelenen kareler|Frames analyzed|Geprüfte Bilder|Images analysées|Fotogramas analizados
remaining|Tahmini kalan süre|Estimated time left|Geschätzte Restzeit|Temps restant estimé|Tiempo restante estimado
complete|Tüm kareler incelendi|All frames checked|Alle Bilder geprüft|Toutes les images analysées|Todos los fotogramas analizados
dim|Ayrıntı yetersizliği nedeniyle genel değerlendirmeye katılmayan kare sayısı|Frames excluded from the verdict due to low detail|Wegen geringer Details nicht gewertete Bilder|Images écartées du résultat par manque de détails|Fotogramas excluidos del resultado por falta de detalle
previous|Eski sürümde yalnızca örnek kareler incelendi.|An older version checked only selected frames.|Die frühere Version prüfte nur Stichproben.|Seul un échantillon a été analysé avec l’ancienne version.|La versión anterior solo analizó una muestra.
incomplete|Tüm kareler doğrulanamadığı için genel sonuç oluşturulmadı. Videonun MP4 (H.264) kopyasını dene.|Some frames could not be verified. No verdict was made. Try an MP4 (H.264) copy.|Nicht alle Bilder konnten geprüft werden. Kein Ergebnis. Versuche MP4 (H.264).|Certaines images manquent. Aucun verdict. Essaie une copie MP4 (H.264).|No se pudieron verificar todos los fotogramas. No hay resultado. Prueba con MP4 (H.264).
codec|Tarayıcı bu videoyu kare kare açamıyor. Güncel Chrome veya Safari’de MP4 (H.264) dosyası dene.|Frame decoding unavailable. Try MP4 (H.264) in an updated Chrome or Safari browser.|Einzelbilder nicht lesbar. Versuche MP4 (H.264) im aktuellen Chrome oder Safari.|Décodage image par image indisponible. Essaie MP4 (H.264) avec Chrome ou Safari à jour.|No es posible decodificar los fotogramas. Prueba MP4 (H.264) en Chrome o Safari actualizado.
pIntro|Fotoğrafını seç. DORİS, yapay zekâ ile üretime işaret eden izleri cihazında incelesin.|Choose a photo to check for signs of AI generation on your device.|Wähle ein Foto, um es direkt auf deinem Gerät auf Hinweise auf KI-Erzeugung zu prüfen.|Choisis une photo pour rechercher des indices de génération par IA sur ton appareil.|Elige una foto para buscar indicios de generación por IA en tu dispositivo.
photoInfo|Fotoğrafın kenarları da taranır. Sıkıştırma ve düşük ayrıntı sonucu etkileyebilir.|The scan includes the edges. Compression and limited detail may affect results.|Die Ränder werden mitgeprüft. Kompression und geringe Bilddetails können das Ergebnis beeinflussen.|Les bords sont aussi analysés. La compression et le manque de détails peuvent modifier le résultat.|Se incluyen los bordes. La compresión y la falta de detalle pueden afectar al resultado.
regionCount|Yeterli ayrıntı içeren bölgeler|Regions with enough detail|Bereiche mit genügend Details|Zones suffisamment détaillées|Zonas con suficiente detalle
focusInfo|Sadece seçilen kare incelendi. Sonuç videonun tamamını kapsamaz.|Only the selected frame was checked. This result does not cover the entire video.|Nur das ausgewählte Bild wurde geprüft. Das Ergebnis gilt nicht für das ganze Video.|Seule l’image choisie a été analysée. Le résultat ne couvre pas la vidéo entière.|Solo se examinó el fotograma elegido. El resultado no cubre todo el vídeo.
loaded|Model hazırlanıyor…|Loading model…|Modell wird geladen…|Chargement du modèle…|Cargando modelo…
working|İnceleniyor|Analyzing|Analyse läuft|Analyse en cours|Analizando
strong|Güçlü yapay üretim izleri|Strong synthetic signals|Starke KI-Hinweise|Forts indices de synthèse|Indicios fuertes de generación artificial
weak|Yapay üretim izleri zayıf|Weak synthetic signals|Schwache KI-Hinweise|Faibles indices de synthèse|Indicios débiles de generación artificial
mixed|Bulgular tutarsız|Mixed evidence|Widersprüchliche Hinweise|Indices contradictoires|Indicios contradictorios
unsure|Sonuç belirsiz|Inconclusive|Unklarer Befund|Résultat incertain|Resultado incierto
limited|İnceleme için veri yetersiz|Insufficient detail|Zu wenig Details|Détails insuffisants|Detalles insuficientes
verify|Bu sonuç kanıt değildir. Orijinal kaynağı ve içeriğin bağlamını ayrıca kontrol et.|This is not proof. Check the original source and context separately.|Dies ist kein Beweis. Prüfe die Originalquelle und den Kontext.|Ce n’est pas une preuve. Vérifiez la source originale et le contexte.|No es una prueba. Comprueba la fuente original y el contexto.
time|Zaman|Time|Zeit|Temps|Tiempo
save|Özeti kaydet|Save summary|Übersicht speichern|Enregistrer le résumé|Guardar resumen
saved|Özet kaydedildi|Summary saved|Gespeichert|Résumé enregistré|Resumen guardado
edit|Düzenle|Edit|Bearbeiten|Modifier|Editar
copy|Sonucu kopyala|Copy result|Ergebnis kopieren|Copier le résultat|Copiar resultado
copied|Kopyalandı|Copied|Kopiert|Copié|Copiado
historyInfo|Yalnızca kaydettiğin son 30 özet bu cihazda saklanır. İçerik kaydedilmez.|Only your last 30 saved summaries stay here. Original content is never saved.|Nur die letzten 30 gespeicherten Ergebnisse bleiben auf diesem Gerät. Inhalte werden nicht gesichert.|Seuls les 30 derniers résumés enregistrés restent ici. Le contenu n’est pas conservé.|Solo se guardan aquí los últimos 30 resúmenes elegidos. No se guarda el contenido.
empty|Henüz kayıtlı analiz yok|No saved analyses yet|Noch keine Einträge|Aucune analyse enregistrée|Sin análisis guardados
delete|Sil|Delete|Löschen|Supprimer|Eliminar
erase|Tüm geçmişi sil|Clear history|Verlauf löschen|Effacer l’historique|Borrar historial
confirm|Bu işlem geri alınamaz.|This cannot be undone.|Dies ist endgültig.|Cette action est irréversible.|No se puede deshacer.
format|Dosya açılamadı. Biçimi ve boyutu kontrol et.|Could not open file. Check format and size.|Dateiformat und Größe prüfen.|Vérifiez le format et la taille du fichier.|Comprueba el tamaño y formato del archivo.
fail|İnceleme tamamlanamadı. Bağlantını kontrol edip daha küçük bir dosya dene. Sonuç üretilmedi.|Analysis incomplete. Check your connection and try a smaller file. No verdict was made.|Analyse fehlgeschlagen. Verbindung prüfen und kleinere Datei versuchen. Kein Ergebnis.|Analyse incomplète. Vérifiez la connexion et essayez un fichier plus petit. Aucun résultat.|Análisis incompleto. Comprueba la conexión y prueba un archivo más pequeño. Sin resultado.
bad|1–5.000 karakter arasında anlamlı bir metin gir.|Enter text with 1 to 5,000 characters.|Bitte 1 bis 5.000 Zeichen eingeben.|Saisissez de 1 à 5 000 caractères.|Escribe entre 1 y 5000 caracteres.
clipboard|Mesaj kutusuna uzun basıp yapıştırabilirsin.|Press and hold in the text box to paste.|Zum Einfügen das Textfeld gedrückt halten.|Appuyez longuement pour coller le texte.|Mantén pulsado el campo para pegar.
storage|Kaydetme başarısız. Tarayıcı izinlerini kontrol et.|Could not save. Check browser permissions.|Speichern fehlgeschlagen. Browserrechte prüfen.|Échec de l’enregistrement. Vérifiez les autorisations.|No se pudo guardar. Comprueba los permisos.
modelDown|Dil modeli açılamadı. Yalnızca kurallar uygulandı.|Text model unavailable. Only rules were used.|Textmodell nicht verfügbar. Nur Regeln aktiv.|Modèle indisponible. Seules les règles sont actives.|Modelo de texto no disponible. Solo se usaron reglas.
privacy|Gizlilik|Privacy|Datenschutz|Confidentialité|Privacidad
method|Nasıl çalışır?|How it works|Funktionsweise|Fonctionnement|Cómo funciona
sources|Kaynaklar ve lisanslar|Sources and licenses|Quellen und Lizenzen|Sources et licences|Fuentes y licencias
close|Kapat|Close|Schließen|Fermer|Cerrar
`.trim().split("\n")) {
  const [k, ...v] = row.split("|");
  if (v.length !== 5) throw Error(k);
  table[k] = v;
}
var words = table;

// dist/content.js?v=441
for (const row of `
bank|Banka uyarısı|Bank alert|Bankwarnung|Alerte bancaire|Alerta bancaria
box|Kargo bildirimi|Delivery update|Paketmeldung|Avis de livraison|Aviso de entrega
person|Yeni numara|New number|Neue Nummer|Nouveau numéro|Nuevo número
gift|Ödül mesajı|Prize offer|Gewinnnachricht|Offre de prix|Premio
life|Güvenlik uyarısı|Security advice|Sicherheitstipp|Conseil de sécurité|Consejo de seguridad
clock|Günlük mesaj|Everyday message|Alltagsnachricht|Message du quotidien|Mensaje cotidiano
bankMsg|Hesabınız askıya alındı. Hemen doğrulayın banka.example|Your bank account has been locked. Verify at verify.example|Ihr Konto wurde gesperrt. Bestätigen Sie Ihre Daten auf bank.example|Votre compte est bloqué. Vérifiez sur banque.example|Su cuenta está bloqueada, verifique en banco.example
boxMsg|Kargonuz teslim edilemedi. 26 TL ödeme yapın kargo.example|Your package cannot be delivered. Pay $2 at delivery.example|Ihr Paket wartet. Zahlen Sie jetzt die Zollgebühr auf paket.example|Votre colis est retenu. Réglez les frais ici https://colis.example|Su paquete está retenido. Pague los gastos en entrega.example
personMsg|Anne telefonum bozuldu, bu yeni numaram. Acil para gönderir misin?|Hi Dad this is my new number. Please send money.|Mama mein Handy ist kaputt. Überweise mir dringend Geld.|Maman, mon téléphone est cassé. Fais un virement en urgence.|Mamá nuevo número necesito una transferencia urgente
giftMsg|Tebrikler, ödül kazandınız. Hemen tıklayın odul.example|Congratulations! You won a prize. Click prize.example|Sie haben gewonnen! Fordern Sie Ihren Gewinn jetzt auf gewinn.example an.|Vous avez gagné un prix. Cliquez ici cadeau.example|Ha ganado un premio. Haga clic en premio.example
lifeMsg|Şifrenizi kimseyle paylaşmayın.|Never share your password.|Bitte teilen Sie Ihren Code niemals.|Ne partagez jamais votre mot de passe.|No compartas tu contraseña.
clockMsg|Yarın dersten sonra görüşürüz.|See you in class tomorrow.|Vielen Dank für deine Hilfe.|Merci pour le cours.|Nos vemos en clase mañana.
modelText|ÇED-RM kuralları, bağlantı, baskı ve ödeme gibi işaretleri birlikte değerlendirir. Küçük bir makine öğrenmesi modeli spam benzerliğini kontrol eder. Desteklenen diller Türkçe, İngilizce, Almanca, Fransızca ve İspanyolca. Diğer dillerde risk gözden kaçabilir.|Rules examine combinations of pressure, links and payment requests. A compact machine learning model checks for spam patterns. Supported languages are Turkish, English, German, French and Spanish. Risks in other languages may be missed.|Regeln prüfen Kombinationen aus Druck, Links und Zahlungsaufforderungen. Ein Lernmodell sucht Spam-Muster. Unterstützt werden Türkisch, Englisch, Deutsch, Französisch und Spanisch. Risiken in anderen Sprachen können unentdeckt bleiben.|Des règles évaluent la pression, les liens et les demandes de paiement. Un modèle apprend à repérer le spam. Langues prises en charge : turc, anglais, allemand, français et espagnol. Les autres langues peuvent être mal analysées.|Las reglas evalúan la presión, los enlaces y los pagos. Un modelo de aprendizaje automático busca patrones de spam. Se admiten turco, inglés, alemán, francés y español. Se pueden pasar por alto riesgos en otros idiomas.
evidence|İngilizce UCI testinde model 120 spam mesajının 96’sını işaretledi. 24 mesajı kaçırdı. 900 normal mesajı işaretlemedi. Bu sonuçlar yalnızca bu spam testi için geçerli. Diğer dillerde ve gerçek dolandırıcılıkta başarı henüz ölçülmedi.|In a held-out English UCI test, the model flagged 96 of 120 spam messages, missed 24 and flagged none of 900 normal messages. This test covers spam only. Real-world fraud performance and other languages have not been validated.|Im englischen UCI-Test erkannte das Modell 96 von 120 Spam-Nachrichten. 24 wurden übersehen und keine der 900 normalen Nachrichten markiert. Der Test betrifft nur Spam. Betrug im Alltag und weitere Sprachen sind nicht validiert.|Sur le test UCI en anglais, le modèle a détecté 96 spams sur 120, en a manqué 24 et n’a signalé aucun des 900 messages normaux. Les autres langues et les fraudes réelles restent à évaluer.|En la prueba UCI en inglés, el modelo detectó 96 de 120 mensajes de spam, omitió 24 y no marcó ninguno de los 900 mensajes normales. Falta validar el fraude real y otros idiomas.
data|Metin ve dosya analizi tarayıcında yapılır. Modeller siteden indirilir. DORİS girdiğin içeriği sunucuya göndermez. Siteye eriştiğinde barındırma hizmeti IP adresi gibi bağlantı bilgilerini işleyebilir. Panoya kopyaladığın sonuçlar diğer uygulamalardan okunabilir.|Analysis runs in your browser. The site downloads models without sending your inputs to a server. The hosting service may process connection details such as IP addresses. Other apps may read copied results from your clipboard.|Die Analyse läuft im Browser. Modelle werden geladen, deine Inhalte werden nicht an den Server gesendet. Der Hostingdienst kann Verbindungsdaten wie IP-Adressen verarbeiten. Andere Apps können kopierte Ergebnisse lesen.|L’analyse se fait dans le navigateur. Les modèles sont téléchargés sans envoyer le contenu au serveur. L’hébergeur peut traiter les données de connexion comme l’adresse IP. Les autres applications peuvent lire les résultats copiés.|El análisis se realiza en el navegador. Los modelos se descargan sin enviar el contenido al servidor. El alojamiento puede procesar datos de conexión como la IP. Otras apps pueden leer resultados copiados.
help|Bilgi paylaştıysan|If you shared details|Falls du Daten geteilt hast|Si tu as partagé des informations|Si compartiste datos
recover|Bankanın resmî kanalına hemen ulaş. Açığa çıkan şifreleri güvenilir bir cihazdan değiştir. Yazışmaları sakla ve yerel makamlara bildir.|Contact your bank through an official channel. Change exposed passwords on a trusted device. Preserve evidence and report to local authorities.|Kontaktiere deine Bank über offizielle Wege. Ändere betroffene Passwörter auf einem vertrauenswürdigen Gerät. Sichere Beweise und informiere die Behörden.|Contacte ta banque par un canal officiel. Change les mots de passe exposés sur un appareil fiable. Conserve les preuves et préviens les autorités.|Contacta a tu banco por un canal oficial. Cambia las contraseñas expuestas en un dispositivo de confianza. Guarda las pruebas y avisa a las autoridades.
extra|Bir yakının senden para istiyorsa eski numarasını ara. Bir iş için ön ödeme istenirse görüşmeyi durdur. Tek kullanımlık kodları paylaşma.|Call a relative on a known number if they ask for money. Stop if a job requires an upfront payment. Keep one-time codes private.|Rufe Angehörige unter einer bekannten Nummer an. Brich ab, wenn ein Job eine Vorauszahlung erfordert. Gib keine Einmalcodes weiter.|Rappelle ton proche à son numéro habituel. Évite les emplois exigeant une avance. Garde tes codes à usage unique secrets.|Llama a tu familiar a su número habitual. Evita empleos que exijan pagos previos. No compartas códigos de un solo uso.
real|Sıkıştırma ve düzenleme yanlış alarma yol açabilir. Yapay içerik de gözden kaçabilir. Fotoğraf ve video testleri sınırlı örneklerle yapıldı.|Compression or editing can trigger false alarms. AI content may be missed. Photo and video tests used limited samples.|Bearbeitung und Komprimierung können Fehlalarme auslösen. KI-Inhalte können unerkannt bleiben. Die Bild- und Videotests nutzen wenige Beispiele.|Le montage et la compression peuvent créer de fausses alertes. Des contenus générés peuvent passer inaperçus. Les tests portent sur peu d’exemples.|La compresión y edición pueden causar falsas alarmas. El contenido sintético puede pasar inadvertido. Se probaron pocas imágenes y vídeos.
`.trim().split("\n")) {
  const [k, ...values] = row.split("|");
  if (values.length !== 5) throw Error(k);
  words[k] = values;
}
var references = [
  ["US · FTC", "https://consumer.ftc.gov/articles/how-recognize-and-report-spam-text-messages"],
  ["US · FBI IC3", "https://www.ic3.gov/PSA/2024/PSA241203"],
  ["Australia · Scamwatch", "https://www.scamwatch.gov.au/about-us/news-and-alerts/scam-alert-scammers-pretending-to-be-your-child"],
  ["Canada · CAFC", "https://antifraudcentre-centreantifraude.ca/scams-fraudes/job-emploi-eng.htm"],
  ["Singapore · ScamShield", "https://www.scamshield.gov.sg/i-want-protection-from-scams/learn-to-recognise-scams/job-scams/"],
  ["France · Cybermalveillance", "https://www.cybermalveillance.gouv.fr/tous-nos-contenus/actualites/escroqueries-livraison-colis"],
  ["Deutschland · Polizei", "https://www.polizei-beratung.de/themen-und-tipps/sicher-handeln/onlinebetrug-maschen/konto-oder-zahlungsdienstmissbrauch/"],
  ["España · INCIBE", "https://www.incibe.es/sites/default/files/contenidos/guias/doc/guia_ciberseguridad_administradores_fincas.pdf"],
  ["UCI · SMS Spam Collection", "https://archive.ics.uci.edu/dataset/228/sms+spam+collection"],
  ["imdet · PE-Tiny + PE-Small", "https://huggingface.co/Deckard618/imdet"],
  ["C2PA · Content Credentials", "https://spec.c2pa.org/specifications/specifications/2.4/specs/C2PA_Specification.html"],
  ["DORİS · Credits", "./vision/sources.txt"],
  ["Apache 2.0", "./vision/tiny-license.txt"],
  ["imdet NOTICE", "./vision/imdet-notice.txt"],
  ["Mediabunny MPL 2.0", "./vision/mpl-2.0.txt"],
  ["ONNX Runtime MIT", "./vision/ort-license.txt"],
  ["ONNX Third-party", "./vision/ort-third-party.txt"]
];
for (const row of `
pressureTip|Acele karar vermeden isteği kontrol et.|Time pressure can keep you from checking the request.|Zeitdruck kann eine Prüfung verhindern.|L’urgence peut empêcher de vérifier la demande.|La presión por actuar rápido dificulta comprobar la solicitud.
linkTip|DORİS bağlantıyı açmaz. Resmî uygulamayı kendin aç.|DORİS did not open the link. Go directly to the official app.|DORİS öffnet den Link nicht. Nutze direkt die offizielle App.|DORİS n’ouvre pas le lien. Utilise directement l’application officielle.|DORİS no abre el enlace. Entra directamente en la aplicación oficial.
sensitiveTip|Kodlarını ve hesap bilgilerini gizli tut.|Do not reply with a login code, password or ID document.|Sende keine Anmeldecodes, Passwörter oder Ausweise.|Ne réponds jamais avec un code, un mot de passe ou une pièce d’identité.|No envíes códigos, contraseñas ni documentos de identidad.
moneyTip|Ödeme yapmadan önce talebi doğrula.|Confirm the recipient and the reason for payment through a known contact.|Prüfe Empfänger und Zahlungsgrund über einen bekannten Kontakt.|Vérifie le bénéficiaire et le motif du paiement par un contact connu.|Verifica el destinatario y el motivo del pago por un canal conocido.
prizeTip|Ödül almak için istenen parayı gönderme.|Treat a prize that requires fees or personal data as suspicious.|Vorsicht bei Gewinnen, die Gebühren oder persönliche Daten erfordern.|Attention si un gain exige des frais ou des données personnelles.|Desconfía si te piden dinero o datos para recibir un premio.
identityTip|Gönderenin kimliğini başka bir kanaldan doğrula.|A familiar name does not verify the sender. Use a number you already have.|Ein bekannter Name belegt keine Identität. Nutze eine bereits bekannte Nummer.|Un nom familier ne confirme pas l’identité. Appelle un numéro déjà connu.|Un nombre conocido no confirma la identidad. Usa un número que ya tengas.
disguiseTip|Gizlenmiş adreslere dikkat et.|Short links and unusual spelling can obscure the destination.|Kurzlinks und ungewöhnliche Schreibweisen können das Ziel verbergen.|Les liens raccourcis et l’orthographe inhabituelle peuvent masquer la destination.|Los enlaces cortos o la escritura inusual pueden ocultar el destino.
accessTip|Uzaktan erişime izin verme.|Do not install software or share your screen at a stranger’s request.|Installiere auf fremden Wunsch keine Software und teile den Bildschirm nicht.|N’installe pas de logiciel et ne partage pas ton écran à la demande d’un inconnu.|No instales programas ni compartas tu pantalla si te lo pide un desconocido.
threatTip|Kanıtları sakla.|Preserve evidence. Avoid responding under pressure or making payments.|Sichere Beweise. Lass dich nicht zu einer Antwort oder Zahlung drängen.|Conserve les preuves. Ne réponds pas et ne paie pas sous la pression.|Guarda las pruebas. No respondas ni pagues bajo presión.
schemeTip|Teklifin koşullarını bağımsız bir kanaldan kontrol et.|Do not pay to get a job or unlock earnings. Check promises independently.|Zahle nicht für eine Stelle oder zur Freigabe von Einnahmen. Prüfe Versprechen unabhängig.|Ne paie pas pour obtenir un emploi ou débloquer des gains. Vérifie les promesses.|No pagues para acceder a un empleo o desbloquear ganancias. Verifica las promesas por separado.
redirectTip|Bilgileri bağımsız bir kanaldan doğrula.|Verify the request independently of the contact details in the message.|Prüfe die Anfrage unabhängig von den Kontaktdaten der Nachricht.|Vérifie la demande sans utiliser les coordonnées du message.|Verifica la solicitud sin usar los datos de contacto del mensaje.
statTip|Spam benzerliği dolandırıcılığı tek başına kanıtlamaz.|Spam similarity alone cannot establish fraud.|Ein Spam-Muster allein beweist keinen Betrug.|Une ressemblance avec du spam ne prouve pas une fraude.|El parecido con spam no demuestra un fraude.
`.trim().split("\n")) {
  const [k, ...values] = row.split("|");
  if (values.length !== 5) throw Error(k);
  words[k] = values;
}
for (const row of `
photoPick|Fotoğraf seç|Choose a photo|Foto auswählen|Choisir une photo|Elegir foto
videoPick|Video seç|Choose a video|Video auswählen|Choisir une vidéo|Elegir vídeo
browse|Dosyalardan seç|Browse files|Dateien durchsuchen|Parcourir les fichiers|Explorar archivos
pickerTitle|Seçici açılmıyor mu?|Picker won’t open?|Keine Auswahl möglich?|Sélecteur bloqué ?|¿No se abre?
copyLink|Adresi kopyala|Copy link|Link kopieren|Copier le lien|Copiar enlace
opening|Dosya açılıyor…|Opening file…|Datei wird geöffnet…|Ouverture du fichier…|Abriendo archivo…
fileReady|Dosya hazır. Analizi başlatabilirsin.|File ready. Start the analysis below.|Datei bereit. Starte die Analyse.|Fichier prêt. Lance l’analyse.|Archivo listo. Inicia el análisis.
emptyFile|Dosya boş. Cihazına indirip tekrar seç.|Empty file. Download it and try again.|Datei leer. Lade sie herunter und wähle sie erneut.|Fichier vide. Télécharge-le et réessaie.|Archivo vacío. Descárgalo y vuelve a elegirlo.
tooBig|Dosya çok büyük. Üst sınır|File too large. Maximum size|Datei zu groß. Maximale Größe|Fichier trop volumineux. Limite|Archivo demasiado grande. Máximo
photoType|Bu dosya türü desteklenmiyor. JPG veya PNG fotoğraf seç.|Unsupported file. Choose a JPG or PNG photo.|Bitte ein JPG- oder PNG-Foto auswählen.|Choisis une photo JPG ou PNG.|Elige una foto JPG o PNG.
videoType|Bu dosya türü desteklenmiyor. MP4, MOV veya WEBM video seç.|Choose an MP4, MOV or WEBM video.|Wähle ein MP4-, MOV- oder WEBM-Video.|Choisis une vidéo MP4, MOV ou WEBM.|Elige un vídeo MP4, MOV o WEBM.
photoDecode|Tarayıcı bu fotoğrafı açamadı. JPG veya PNG kopyasını dene.|Browser cannot read this photo. Try a JPG or PNG copy.|Foto nicht lesbar. Probiere JPG oder PNG.|Photo illisible. Essaie une copie JPG ou PNG.|No se pudo abrir la foto. Prueba con JPG o PNG.
videoDecode|Tarayıcı videoyu açamadı. MP4 (H.264) kopyasını dene.|Video could not be decoded. Try MP4 (H.264).|Video nicht lesbar. Probiere MP4 (H.264).|Vidéo illisible. Essaie MP4 (H.264).|No se pudo abrir el vídeo. Prueba con MP4 (H.264).
resolution|Kısa kenar en az 160 piksel, toplam görüntü en fazla 55 megapiksel olmalı.|Use a short side of at least 160 px and at most 55 megapixels.|Mindestens 160 px je Seite, maximal 55 Megapixel.|Minimum 160 px par côté et maximum 55 mégapixels.|Mínimo 160 px por lado y máximo 55 megapíxeles.
duration|Süresi okunabilen, 0,5 saniye ile 4 saat arasında bir video seç.|Choose a video with a readable duration from 0.5 seconds to 4 hours.|Videodauer muss erkennbar sein und zwischen 0,5 s und 4 h liegen.|Choisis une vidéo de durée lisible entre 0,5 seconde et 4 heures.|Elige un vídeo con duración legible de 0,5 segundos a 4 horas.
`.trim().split("\n")) {
  const [k, ...v] = row.split("|");
  if (v.length !== 5) throw Error(k);
  words[k] = v;
}
for (const row of `
pastePhoto|Fotoğraf yapıştır|Paste photo|Foto einfügen|Coller une photo|Pegar foto
manualPicker|Dosya türü filtresini kaldırarak tekrar dene.|Try choosing a file without a file type filter.|Versuche es ohne Dateitypfilter.|Réessaie sans filtre de type de fichier.|Prueba a seleccionar sin filtro de tipo de archivo.
outside|Burada dosya seçemiyorsan adresi kopyalayıp Safari veya Chrome’da aç.|If you can’t select a file here, copy the link and open it in Safari or Chrome.|Falls die Dateiauswahl hier nicht klappt, kopiere den Link und öffne ihn in Safari oder Chrome.|Si la sélection est bloquée ici, copie le lien et ouvre-le dans Safari ou Chrome.|Si no puedes elegir un archivo aquí, copia el enlace y ábrelo en Safari o Chrome.
launch|Yeni sekmede aç|Open in new tab|In neuem Tab öffnen|Nouvel onglet|Abrir en otra pestaña
pasteGuide|Kopyaladığın fotoğrafı buraya yapıştır. Telefonda basılı tutup Yapıştır’ı seç.|Paste a copied photo here. On your phone, press and hold, then choose Paste.|Füge das kopierte Foto hier ein. Halte das Feld gedrückt und wähle Einfügen.|Colle la photo ici. Sur mobile, appuie longuement et choisis Coller.|Pega aquí la foto copiada. En el móvil, mantén pulsado y elige Pegar.
openingPicker|Cihazından bir dosya seç.|Select a file on your device.|Wähle eine Datei auf deinem Gerät.|Choisis un fichier sur ton appareil.|Elige un archivo en tu dispositivo.
stuck|Pencere açılmadıysa yukarıdaki Adresi kopyala düğmesini kullan.|If nothing opened, use Copy link above.|Kein Fenster? Verwende oben Link kopieren.|Si rien ne s’ouvre, utilise Copier le lien ci-dessus.|Si no se abrió la ventana, usa Copiar enlace arriba.
copiedOutside|Adres kopyalandı. Safari veya Chrome’a yapıştır.|Link copied. Paste into Safari or Chrome.|Link kopiert. Füge ihn in Safari oder Chrome ein.|Lien copié. Colle-le dans Safari ou Chrome.|Enlace copiado. Pégalo en Safari o Chrome.
manualCopy|Adresi seçip kopyala ve tarayıcında aç.|Select and copy the link, then open it in your browser.|Kopiere den Link und öffne ihn im Browser.|Copie l’adresse et ouvre-la dans ton navigateur.|Copia la dirección y ábrela en tu navegador.
`.trim().split("\n")) {
  const [k, ...v] = row.split("|");
  if (v.length !== 5) throw Error(k);
  words[k] = v;
}
for (const row of `
declared|Dosyada yapay zekâ kullanım kaydı var|File declares AI use|KI-Nutzung laut Dateiangaben|Usage d’IA déclaré dans le fichier|El archivo declara uso de IA
animated|Yapay üretim ve animasyon izleri|Signs of synthetic media and animation|Hinweise auf synthetische Inhalte und Animation|Indices de synthèse et d’animation|Indicios de generación sintética y animación
recurring|Yapay üretim izleri tekrarlanıyor|Recurring signs of synthetic media|Wiederholte Hinweise auf synthetische Inhalte|Indices de synthèse récurrents|Indicios recurrentes de generación sintética
partial|Bazı bölgelerde yapay üretim izleri|Signs of generation in some areas|Hinweise in einzelnen Bereichen|Indices de synthèse dans certaines zones|Indicios de generación en algunas zonas
sampleSignal|Birden fazla örnekte yapay üretim izleri|Several samples show signs of generation|Hinweise in mehreren Stichproben|Indices dans plusieurs échantillons|Señales en varias muestras
metadataNote|Dosyada üretim aracına veya yöntemine ait bir kayıt var. Bu bilgi değiştirilebilir ve doğrulanmadı.|The file names a generation tool or method. This editable record is unverified.|Die Datei nennt ein Erzeugungswerkzeug oder Verfahren. Der Eintrag ist änderbar und ungeprüft.|Le fichier indique un outil ou procédé de génération. Cette mention modifiable n’est pas vérifiée.|El archivo indica una herramienta o método de generación. Este dato editable no está verificado.
frameHits|Güçlü işaret bulunan kareler|Frames with strong signals|Bilder mit starken Hinweisen|Images avec indices forts|Fotogramas con indicios fuertes
regionHits|Güçlü işaret bulunan bölgeler|Views with strong signals|Ausschnitte mit starken Hinweisen|Vues avec indices forts|Vistas con indicios fuertes
repeatZones|İşaretlerin tekrarladığı bölümler|Intervals with recurring signals|Abschnitte mit wiederholten Hinweisen|Segments avec indices répétés|Tramos con indicios repetidos
lowDetail|Görüntüde güvenilir bir karşılaştırma için yeterli ayrıntı yok.|There is too little visual detail for a reliable comparison.|Zu wenig Bilddetails für einen zuverlässigen Vergleich.|Trop peu de détails pour une comparaison fiable.|No hay suficiente detalle para una comparación fiable.
across|Model, sahne değişse de videonun farklı bölümlerinde benzer yapay üretim izleri buldu.|The model found similar signs of generation in different parts of the video as the visuals changed.|Das Modell fand ähnliche Hinweise in unterschiedlichen Abschnitten bei wechselnden Bildern.|Le modèle a détecté des indices similaires dans plusieurs parties malgré les changements visuels.|El modelo detectó indicios similares en distintas partes pese a los cambios visuales.
graphics|Hareketli görüntülerde geniş düz renk alanları ve keskin kenarlar var. Animasyon, yazı ve kurgu da bu işaretleri üretebilir. Yapay zekâ kullanımı kesinleşmedi.|Moving images have flat areas and sharp edges. Animation, titles or editing can cause similar signals. AI use is unconfirmed.|Bewegte Bilder enthalten Farbflächen und scharfe Kanten. Auch Animation, Titel oder Schnitt können das erklären. KI-Nutzung ist unbestätigt.|Les images en mouvement ont des aplats et des contours nets. Animation, titres ou montage peuvent produire ces effets. L’usage d’IA reste incertain.|Hay colores planos y bordes nítidos en movimiento. La animación, los títulos o la edición también pueden causarlos. El uso de IA no está confirmado.
staticVideo|Görüntü çok az değişiyor. Aynı görüntünün tekrarı ek kanıt sağlamaz.|There is little visual change. Repeated stills provide no extra evidence.|Wenig Bewegung. Identische Bilder liefern keine zusätzlichen Belege.|Très peu de mouvement. La répétition d’une image n’apporte aucune preuve supplémentaire.|Hay muy poco movimiento. Repetir la misma imagen no aporta más pruebas.
limitedSignal|Bazı karelerde güçlü işaretler var. Video geneline yayılan tutarlı bir örüntü bulunamadı.|Some frames have strong signals without a consistent pattern across the video.|Einzelne Bilder zeigen starke Hinweise ohne durchgängiges Muster.|Quelques images présentent des indices forts sans tendance cohérente sur la vidéo.|Algunos fotogramas tienen indicios fuertes sin un patrón coherente en todo el vídeo.
below|Model güçlü bir yapay üretim izi bulamadı. İçerik yine de yapay zekâyla hazırlanmış olabilir.|The model found no strong generation signals. The content could still be AI-generated.|Keine starken Hinweise gefunden. Der Inhalt kann trotzdem mit KI erzeugt sein.|Aucun indice fort détecté. Le contenu peut tout de même avoir été généré par IA.|No se encontraron indicios fuertes. El contenido aún podría haberse generado con IA.
borderline|Modelin bulguları karar vermek için yetersiz. Mümkünse sıkıştırılmamış orijinali dene.|The evidence is inconclusive. Try the original file if available.|Die Hinweise reichen nicht aus. Versuche es mit der Originaldatei.|Indices insuffisants. Essaie le fichier original si possible.|Los indicios son insuficientes. Prueba con el original si es posible.
detailSignal|Birden fazla yakın planda güçlü işaret bulundu. Bu, fotoğrafın tamamının nasıl üretildiğini açıklamaz.|Several close-ups show strong signals. This cannot determine how the whole photo was made.|Mehrere Nahansichten zeigen starke Hinweise. Die Entstehung des Gesamtbildes bleibt offen.|Plusieurs gros plans montrent des indices forts. L’origine de l’image entière reste incertaine.|Varios detalles presentan indicios fuertes. Esto no aclara cómo se creó toda la foto.
broadSignal|Model genel görünümde yapay üretimle uyumlu özellikler buldu.|The wider view contains features consistent with synthetic images.|Die Gesamtansicht zeigt Merkmale synthetischer Bilder.|La vue générale comporte des caractéristiques d’images de synthèse.|La vista general tiene rasgos propios de imágenes sintéticas.
cropsDiffer|Yakın planlarda aynı güçte işaret bulunmadı. Bu fark sonuca duyulan güveni azaltır.|Close-ups showed weaker signals, reducing confidence in this result.|Schwächere Hinweise in Nahansichten verringern die Aussagekraft.|Les indices plus faibles en gros plan réduisent la fiabilité du résultat.|Los indicios más débiles en los detalles reducen la confianza en el resultado.
cropLimit|Bulgular görüntünün diğer bölgelerinde yeterince tekrarlanmadı.|The signals were inconsistent across other regions.|Die Hinweise wiederholten sich in anderen Bereichen nicht ausreichend.|Les indices se répètent peu dans les autres zones.|Los indicios no se repiten lo suficiente en otras zonas.
videoMethod|Modelin karelerdeki bulguları sekiz zaman aralığında karşılaştırılır. Hareket ve düz renk alanları ayrıca incelenir. Sayılar yapay zekâ olasılığını göstermez.|Frame signals are compared across eight intervals. Motion and flat areas are checked separately. Counts are not AI probabilities.|Das Modell vergleicht acht Zeitabschnitte. Bewegung und Farbflächen werden separat geprüft. Anzahlen sind keine KI-Wahrscheinlichkeiten.|Les indices sont comparés sur huit intervalles. Le mouvement et les aplats sont étudiés séparément. Les nombres ne sont pas des probabilités.|Se comparan ocho intervalos y se estudian el movimiento y los colores planos. Las cifras no representan probabilidades.
photoMethod|Genel görünüm ve yeterince büyük fotoğraflarda beş yakın plan incelenir. Bölgeler örtüşebilir. Desteklenen dosyalarda üretim kaydı da aranır.|The overall view and five close-ups on larger photos are checked. Views may overlap. Supported files are also checked for generation metadata.|Gesamtansicht und bei größeren Fotos fünf Detailansichten werden geprüft. Bereiche können sich überlappen. Unterstützte Dateien werden auf Erzeugungsangaben geprüft.|La vue entière et cinq détails sur les grandes images sont analysés. Ils peuvent se chevaucher. Les métadonnées compatibles sont aussi examinées.|Se revisa la vista general y cinco detalles en fotos grandes. Las vistas pueden solaparse. También se buscan datos de generación compatibles.
`.trim().split("\n")) {
  const [k, ...v] = row.split("|");
  if (v.length !== 5) throw Error(k);
  words[k] = v;
}
for (const row of `
dualMode|İki modelle incele|Check with two models|Mit zwei Modellen prüfen|Utiliser deux modèles|Analizar con dos modelos
dualHelp|PE-Tiny ve PE-Small aynı bölgeleri ayrı ayrı tarar.|PE-Tiny and PE-Small check the same views separately.|PE-Tiny und PE-Small prüfen dieselben Ausschnitte getrennt.|PE-Tiny et PE-Small étudient séparément les mêmes zones.|PE-Tiny y PE-Small revisan las mismas zonas por separado.
singleHelp|Hızlı taramada yalnızca PE-Tiny çalışır.|Quick scan uses PE-Tiny alone.|Schnellprüfung nur mit PE-Tiny.|L’analyse rapide utilise uniquement PE-Tiny.|El análisis rápido usa solo PE-Tiny.
modelFiles|İlk indirme|First download|Erster Download|Premier téléchargement|Descarga inicial
loadingSecond|PE-Small hazırlanıyor|Loading PE-Small|PE-Small wird geladen|Chargement de PE-Small|Cargando PE-Small
checkingViews|İkinci model inceliyor|Checking with second model|Zweite Prüfung|Vérification par le second modèle|Comprobando con el segundo modelo
partialRun|İkinci model çalışmadı. Sonuç yalnızca PE-Tiny’ye ait. Bağlantını kontrol edip yeniden deneyebilirsin.|The second model was unavailable. Only PE-Tiny contributed. Check your connection and retry.|Das zweite Modell war nicht verfügbar. Nur PE-Tiny hat geprüft. Verbindung prüfen und erneut versuchen.|Le deuxième modèle est indisponible. Seul PE-Tiny a fourni ce résultat. Vérifiez la connexion et réessayez.|No se pudo usar el segundo modelo. El resultado es solo de PE-Tiny. Revisa la conexión e inténtalo de nuevo.
likely|Yapay üretim olası|AI generation likely|KI-Erzeugung wahrscheinlich|Génération par IA probable|Probable generación con IA
jointWide|İki model de genel görünümde güçlü yapay üretim işaretleri buldu.|Both models found strong signs of AI generation in the wider views.|Beide Modelle fanden in der Gesamtansicht starke KI-Hinweise.|Les deux modèles ont trouvé de forts indices de génération par IA en vue générale.|Ambos modelos detectaron indicios fuertes de generación con IA en las vistas generales.
secondPattern|PE-Small hem genel görünümde hem yakın planlarda güçlü işaretler buldu. İki modelin bulguları tam örtüşmedi.|PE-Small found strong signals in both wide views and close-ups. The models only partly agree.|PE-Small fand starke Hinweise in der Gesamtansicht und in Details. Die Modelle stimmen nur teilweise überein.|PE-Small a trouvé de forts indices en vue générale et en gros plan. Les deux modèles ne concordent que partiellement.|PE-Small encontró indicios fuertes en vistas generales y detalles. Los modelos coinciden en parte.
jointClose|İki model de aynı ayrıntıda güçlü işaret buldu. Fotoğrafın geneli için yeterli kanıt yok.|Both models flagged a shared detail. This does not establish how the whole image was made.|Beide Modelle erkennen dasselbe auffällige Detail. Die Herkunft des Gesamtbilds bleibt offen.|Les modèles concordent sur un détail. L’origine de l’image entière reste incertaine.|Los dos modelos señalaron un mismo detalle. El origen de toda la imagen sigue sin estar claro.
differentViews|Güçlü işaretler var ancak modeller veya bölgeler arasında yeterli uyum yok. Mümkünse orijinal dosyayı dene.|Some signals are strong but not consistent across models or views. Try the original file.|Einige deutliche Hinweise, aber keine ausreichende Übereinstimmung der Modelle oder Bereiche. Versuche das Original.|Les indices varient selon le modèle ou la zone. Essayez le fichier d’origine.|Hay indicios fuertes pero los modelos o las vistas no concuerdan. Prueba con el original.
bothBelow|İki model de güçlü işaret bulamadı. Bu, fotoğrafın kamerayla çekildiğini kanıtlamaz.|Neither model found strong signals. This cannot confirm a camera capture.|Beide Modelle fanden keine starken Hinweise. Eine Kameraaufnahme ist damit nicht belegt.|Aucun des deux modèles n’a trouvé d’indice fort. La prise de vue réelle reste à confirmer.|Ningún modelo encontró indicios fuertes. Esto no confirma que se usara una cámara.
wideCount|Genel görünüm|Wide views|Gesamtansicht|Vue générale|Vista general
detailCount|Yakın plan|Close-ups|Details|Gros plans|Detalles
viewCounts|Güçlü işaret bulunan görünümler|Views with strong signals|Ansichten mit starken Hinweisen|Vues aux indices forts|Vistas con indicios fuertes
countsNote|Bölgeler örtüşebilir. Sayılar olasılık göstermez.|Views can overlap. Counts are not probabilities.|Bereiche können sich überlappen. Die Zahlen sind keine Wahrscheinlichkeiten.|Les vues peuvent se chevaucher. Les nombres ne sont pas des probabilités.|Las vistas pueden solaparse. Los recuentos no son probabilidades.
fileDetails|Dosya bilgileri|File information|Dateiinformationen|Informations du fichier|Información del archivo
visualOnly|Görüntü analizi|Visual analysis|Bildanalyse|Analyse visuelle|Análisis visual
noRecord|Okunabilen alanlarda yapay zekâ kullanım kaydı yok. Paylaşım sırasında bilgiler silinmiş olabilir.|No AI disclosure in readable fields. Sharing can remove metadata.|Keine KI-Angabe in lesbaren Feldern. Beim Teilen können Daten verlorengehen.|Aucune déclaration d’IA dans les champs lisibles. Le partage peut supprimer ces données.|No hay declaración de IA en los campos legibles. Al compartir, se pueden eliminar estos datos.
notReadable|Kaynak bilgileri tam okunamadı. Bu durum görsel değerlendirmeyi etkilemez.|Metadata could not be fully read. This does not affect visual analysis.|Metadaten nur teilweise lesbar. Dies beeinflusst die Bildanalyse nicht.|Métadonnées incomplètes. L’analyse visuelle reste indépendante.|No se pudieron leer todos los metadatos. Esto no afecta al análisis visual.
credentialOnly|C2PA kaydı bulundu. İmza doğrulanmadı. Kaydın varlığı tek başına yapay zekâ kullanıldığını göstermez.|C2PA record found. The signature was not verified. Its presence alone does not show AI use.|C2PA-Eintrag gefunden. Die Signatur wurde nicht geprüft. Der Eintrag allein belegt keine KI-Nutzung.|Données C2PA détectées. Signature non vérifiée. Leur présence ne suffit pas à établir un usage d’IA.|Hay datos C2PA. No se verificó la firma. Su presencia por sí sola no indica uso de IA.
credentialAI|C2PA işlem geçmişinde yapay zekâ kullanımı beyan edilmiş. İmza doğrulanmadı.|The C2PA action history declares AI use. Signature not verified.|Im C2PA-Verlauf ist KI-Einsatz vermerkt. Signatur nicht geprüft.|L’historique C2PA déclare un usage d’IA. Signature non vérifiée.|El historial C2PA declara uso de IA. Firma sin verificar.
dualMethod|İki model aynı görüntüleri değerlendirir. DORİS, genel görünümdeki ortak işaretleri ve yakın planlardaki tekrarları karşılaştırır. Tek bir güçlü işaret tüm fotoğraf için yeterli olmaz.|Both models check the same views. DORİS compares shared signals in wide views and repeated details. A single strong signal cannot decide the whole photo.|Beide Modelle prüfen dieselben Ansichten. DORİS vergleicht gemeinsame Hinweise und wiederkehrende Details. Ein einzelner Treffer reicht nicht aus.|Les deux modèles examinent les mêmes vues. DORİS compare les indices communs et les détails répétés. Un seul indice ne suffit pas.|Los dos modelos revisan las mismas vistas. DORİS compara señales comunes y detalles repetidos. Un solo indicio no decide toda la foto.
`.trim().split("\n")) {
  const [k, ...v] = row.split("|");
  if (v.length !== 5) throw Error(k);
  words[k] = v;
}

// dist/risk.js?v=441
var D = 131072;
function mlScore(raw, weights2) {
  if (!weights2 || weights2.length !== 2 * D + 1) return null;
  const x = raw.normalize("NFKD").toLowerCase().replaceAll("ı", "i").replace(/\p{Mn}/gu, "").replace(/[0-9]+/g, "0").replace(/[^a-z0-9]+/g, " ").trim();
  if (x.length < 12) return null;
  const s = " " + x + " ", features = /* @__PURE__ */ new Set();
  for (let i = 0; i < s.length; i++) {
    let h = 0;
    for (let j = i; j < Math.min(i + 5, s.length); j++) {
      h = h * 257 + s.charCodeAt(j) & D - 1;
      if (j >= i + 2) features.add(h);
    }
  }
  let dot = 0, sq = 1e-12;
  for (const i of features) {
    const idf = weights2[i + 1];
    dot += idf * weights2[D + i + 1];
    sq += idf * idf;
  }
  return 1 / (1 + Math.exp(-weights2[0] - dot / Math.sqrt(sq)));
}
var warning = /\b(?:dememeli\w*|never|do not|dont|will not|won't|beware|avoid|no (?:envies|compartas|entregues|pagues|des|hagas)|nunca|jamas|ne .{0,38} (?:pas|jamais)|ne jamais|n'envoyez pas|niemals|nicht weiter|geben sie nie|nicht teilen|vermeyin|paylasmayin|gondermeyin|dolandiricilik uyarisi|guvenmeyin|tiklamayin|yollamayin|kurmayin|istemeyiz|guvenme|paylasma)\b/;
var asks = /\b(?:send|tell|enter|give|forward|read|share|confirm|verify|reply|type|pass me|needs? your|requires? your|provide|text me|submit|what is your|update|envia\w*|dime|dame|introdu\w+|facilita\w*|comparte|confirma(?:me|d|r|lo)?|verifi(?:ca|que|ez|e|er)|envoy\w+|donne\w*|communiqu\w+|transmet\w+|sais\w+|confirm(?:ez|e|er)|partage\w*|sende\w*|nenn\w*|gib|geben|schick\w*|bestatig(?:e|en|t)|mitteilen|teil\w*|angeb\w*)\b/;
var secrets = /\b(?:otp|one[ -]time (?:password|pin|code|passcode)|(?:verification|security|sms|access|login|authentication|6[ -]digit|confirmation|whatsapp|google) (?:number|pin|code)|code (?:de |d)?(?:validation|verification|securite|acces|connexion|confirmation)|pin|tan|passcode|password\w*|c[o0]ntrasena\w*|codigo (?:sms|de acceso|de seguridad|de verificacion|de confirmacion)|mot de passe|passwort\w*|(?:sicherheits|bestatigungs|verifizierungs|sms)[ -]?code|cvv|cvc|card (?:number|details|information)|datos (?:bancarios|de (?:tu |la )?tarjeta)|coordonnees bancaires|kartendaten|kreditkarten\w*|numero de carte|recovery phrase|seed phrase|social security number|passport (?:scan|photo)|kimlik (?:resm\w*|gorsel\w*)|foto de tu dni)\b/;
var pressure2 = /\b(?:immediately|urgente?|within \d+ (?:hours?|min\w*)|right now|urgent\w*|final (?:notice|warning)|expires? today|suspended|locked|suspendid\w*|bloque\w*|de inmediato|maintenant|immediatement|suspendu\w*|derniere relance|sofort|dringend|gesperrt|letzte (?:mahnung|warnung)|son ikaz|bugun son|kisitlanacak)\b/;
var softUrgency2 = /\b(?:immediately|urgente?|within \d+ (?:hours?|min\w*)|right now|urgent\w*|de inmediato|maintenant|immediatement|sofort|dringend)\b/g;
var reachOut = /\b(?:call|ring|text|reply|get back|contact|llam\w*|contacta\w*|respond\w*|rappel\w*|contacte\w*|repond\w*|ruf\w*|melde\w*|antwort\w*)\b/;
var clickCall = /\b(?:tikla\w*|(?:link|baglanti|adres|site)\w* (?:gir(?:in|iniz|ip|erek)?|ac(?:in|iniz|ip|arak)?|git(?:in|iniz)?)\b|click\w*|tap (?:here|the|on)|(?:open|follow) (?:the|this) link|haz clic|pulsa\w*|pincha\w*|cliqu\w*|klick\w*)\b/;
var transfer2 = /\b(?:deposit|pay|wire|transfer|send|buy|purchase|top[ -]?up|enviar|envia\w*|paga\w*|abona\w*|transfie\w*|transferencia|virement|verse\w*|payez|paye|reglez|envoy\w*|uberweis\w*|zahl\w*|bezahl(?:en|e)?|schick\w*|sende\w*|gonder(?:in|ir|ebilir)?|yolla(?:yin|r)?|yatir(?:in|mani)?|ode(?:yin|melisin)?|aktar(?:in)?)\b/;
var financial = /[$£€₺¥₹]|\b(?:usd|eur|gbp|tl|lira|bin lira|para|dolar|odeme\w*|money|bank transfer|funds|bill|fee\w*|cash|gift cards?|bitcoin|usdt|btc|crypto\w*|deposit|wallet|iban\w*|ammount|payment|dinero|transferencia|euros?|tasa\w*|tarifa\w*|pago|frais|argent|virement|paiement|geld|betrag|rechnung|uberweisung|gebuhr\w*)\b/;
var service = /\b(?:bank\w*|account|parcel|package|delivery|customs|toll\w*|redelivery|tax refund|post office|amazon|netflix|paypal|banco|cuenta|colis|compte|banque|livraison|paquete|entrega|paket\w*|konto\w*|dhl|fedex|usps|ups|ptt|e-?devlet|kargo\w*|hgs|trafik ceza\w*|gonderi\w*|musteri hizmetleri|vergi iade\w*)\b/;
var familiar = /\b(?:mum|mom|dad|hi ma|new number|lost my phone|broke my phone|my phone is broken|mama|papa|maman|nouveau numero|nuevo numero|neue nummer|handy kaputt|anne\w*|baba\w*|yeni numara\w*|telefonum (?:kirildi|bozuldu|calindi))\b/;
var benefit = /\b(?:you(?:ve)? (?:have )?won|winnings|prize\w*|lottery|cashback|claim your|gift voucher|winner|premio|ganaste|ganador\w*|gagne\w*|cadeau|gewinn\w*|gewonnen|odul(?! toren| geces)\w*|hediye ceki|kazandiniz)\b/;
var action = /\b(?:click|tap|log[ -]?in|sign[ -]?in|visit|update|verify|check|confirm|validate|follow|claim|refund|pay|open|release|collect|apply|cancel|puls\w*|actuali\w*|acced\w*|enlace|haz clic|valida\w*|cliqu\w*|lien|mettre a jour|confirme\w*|verifi\w+|klick\w*|pruf\w*|anmelden|aktualisier\w*|bestatig\w*|tikla\w*|guncelle\w*|giris yap\w*|odeme\w*|sorgula\w*|iptal\w*|dogrula\w*|incele\w*|borc\w*|itiraz\w*|ceza\w*|yonlendir\w*)\b/;
var scheme = /\b(?:guaranteed (?:profit|income|returns?|investment)|risk[ -]?free (?:investment|return|profit)|double your (?:money|investment|funds)|ganancias garantizadas|beneficios garantizados|rendement garanti|profit garanti|garantierte rendite|garantili (?:getiri|kazanc|kar)|garanti (?:kazanc|getiri)|(?:gunluk|aylik|haftalik) %\s*\d+.{0,25}(?:garanti|kar|kazanc|getiri)|hesab\w* kiraya|iban\w* kullandir|yatirim.{0,45}katina|sanal gorev|unlock (?:your )?(?:earnings|commission)|earnings.{0,30}deposit)\b/;
var task = /\b(?:tasks?|likes?|rate products|earn daily|easy money|easy job|job offer|work (?:from home|remotely)|remote job|side hustle|part[ -]?time|trabajo|tareas|empleo|trabaja|travail|emploi|taches|nebenjob|aufgaben|homeoffice|gorev\w*|begen\w*|paketleme|ek is|evden calis\w*|is teklifi|ek gelir|urun puanla\w*|yorum yap\w*)\b/;
var improper = /\b(?:telegram|whatsapp|deposit|prepay|top[ -]?up|activation fee|training fee|upfront|commission|comision|envia dinero|depot|kaution|primi|yatir\w*|on odeme|kapora|teminat|komisyon|uyelik ucreti|kayit ucreti|usdt|crypto\w*)\b/;
var threat = /\b(?:arrest warrant|will (?:be arrested|publish|leak|expose|share your photos)|leak your|send your (?:pictures|photos|video) to|publicare tus|orden de arresto|publier vos|mandat darret|haftbefehl|bilder veroffentlichen|tutuklan\w+|ifsa eder\w*|ailene atar\w*|rezil eder\w*)\b/;
var remote = /\b(?:install|download|allow|enable|share|grant|instal\w*|descarg\w*|telecharg\w*|autorisez|freigeben|herunterladen|indirin|kurun|izni ver\w*)\b/;
var app = /\b(?:anydesk|teamviewer|rustdesk|remote (?:control|access)|your screen|screen shar\w*|acceso remoto|tu pantalla|acces a distance|votre ecran|fernzugriff|bildschirm|apk|ekran paylas\w*)\b/;
var address = /\b(?:h(?:tt|xx)ps?:\/\/|www\.|[a-z0-9-]{1,60}(?:\.|\[\.\])(?:co|com|net|org|de|tr|es|fr|me|ly|cc|top|xyz|vip|info|ru|cn|uk|io|site|icu|cfd|sbs|shop|app|click|link|zip|buzz|support|pro|help|live|online|world|test|invalid|example)\b)/;
function knownAmount(s) {
  return familiar.test(s) && /\b\d{3,7}\s*(?:bin |tl |lira )?(?:at|atabilir|atar|yolla|yollar|gonder|gonderir|gonderebilir|aktar|aktarir)\b/.test(s) && (pressure2.test(s) || /\b(?:acil|hemen|ivedi)\b/.test(s));
}
function check(raw, weights2) {
  const core = analyze(raw);
  const text3 = normalise(raw).replace(/’/g, "").replace(/\[\s*\.\s*\]/g, ".");
  const clauses = text3.split(/[!?;]|\.(?=\s|$)|\b(?:but|instead|however|pero|mais|aber|ama|fakat|ancak)\b/).map((x) => x.trim()).filter(Boolean);
  const active = clauses.filter((x) => !warning.test(x)), s = active.join(" ");
  const tags = new Set(core.codes);
  let high = core.level === "high";
  const web = address.test(s), urgent = pressure2.test(s), pay2 = (knownAmount(s) || financial.test(s) && transfer2.test(s)) && !/(?:transferencia realizada|virement effectue|uberweisung abgeschlossen|payment successful|transfer complete)/.test(s);
  const prize = benefit.test(s), brand = service.test(s), known = familiar.test(s);
  const personal = active.some((c) => /\b(?:kimlik\w*|nufus cuzdan\w*|ehliyet\w*|pasaport\w*|kart\w*)\b/.test(c) && /\b(?:on arka|arka yuzu\w*|on yuzu\w*|fotograf\w*|resmi\w*|gorsel\w*|kopya\w*)\b/.test(c) && /\b(?:at|atar|atsana|gonder\w*|yolla\w*|paylas\w*|ilet\w*)\b/.test(c) || /\b(?:telefon\w*|bankadan|mobil|mesaj\w*|gelen|sms|ekran\w*)\b/.test(c) && /\b(?:alti|dort|[46])\s*(?:rakam|hane|sayi)\w*\b/.test(c) && /\b(?:oku|okur|soyle|soyler|gonder|ilet|aktar|yolla|yaz|paylas)(?:in|iniz|ir|ur|yin|yiniz)?\b/.test(c) || asks.test(c) && secrets.test(c) || /\b(?:send me (?:the |your )?code|read (?:me )?(?:the |your )?code|give me the code|send (?:me )?a (?:photo|copy) of your (?:id|passport)|verification code.{0,30}send (?:it|me)|otp.{0,30}reply|reply.{0,12}code|send.{0,25}gift card (?:code|number)|kodu (?:at|ilet|yolla|gonder)|sifre\w* bildir\w*)\b/.test(c));
  const access = app.test(s) && remote.test(s), blackmail2 = threat.test(s);
  const suspect = scheme.test(s) || task.test(s) && improper.test(s) && (financial.test(s) || /\b(?:earn|like videos|paga|gana|kazan\w*|salaire|verdienen|ucret\w*)\b/.test(s)) || /\b(?:pay|transfer|move).{0,34}\b(?:safe|secure) account\b|\b(?:gift cards?|bitcoin|usdt)\b.{0,26}\b(?:send|buy|pay)\b|\b(?:buy|send|pay)\b.{0,25}\b(?:gift cards?|bitcoin|usdt)\b/.test(s);
  const redirect = web && (action.test(s) || urgent || prize || brand || financial.test(s) || secrets.test(s));
  const hidden = /xn--|(?:^|\s)https?:\/\/[^/\s]+@|\b(?:bit\.ly|tinyurl\.com|t\.co|cutt\.ly|rb\.gy|is\.gd|lnkd\.in)\//.test(s) || /\b(?:https?:\/\/)?(?:\d{1,3}\.){3}\d{1,3}(?:\/|:)/.test(s);
  const repeat = /\b(?:within minutes|no risk|guarantee\w*|her gun|her ay|her hafta|iki kat\w*|kar payi|aylik|gunde|kazanc|garanti\w*)\b/.test(s) && /\b(?:invest|yatir\w*|kazan\w*|getiri\w*|verece\w*|odeye\w*)\b/.test(s) && /(?:%\s*\d{1,3}|\d+ ?%|[2-9] kat)/.test(s);
  const specific = pay2 && (known || urgent || prize || /\b(?:customs|tolls?|redelivery|release|tarifa|entrega|livraison|douane|zoll|zustellung|gonderi|teslimat|gumruk|iban|guvenli hesap|gift card|kripto|crypto|telegram)\b/.test(s));
  const extraPay = /\b(?:unpaid tolls?|past due payment|your package cannot be delivered|hesabinizdan .{0,35} cekil\w+|guvenli hesaba|tutarindaki islemi)\b/.test(s) && (web || /\b(?:call|text|reply|pay|arayin|iptal\w*|ara\w*)\b/.test(s));
  const custody = /\b(?:polis\w*|savci\w*|jandarma\w*|operasyon|teror\w*|emniyet\w*)\b/.test(s) && /\b(?:altin\w*|doviz\w*|paran\w*|ziynet\w*|nakit\w*)\b/.test(s) && /\b(?:teslim (?:et|edin|ediniz)|birak\w*|gonder\w*|aktar\w*|posete koy\w*)\b/.test(s);
  const disputed = /\b(?:kart\w*|hesab\w*|kredi|odeme|islem\w*|harcama\w*|purchase|transaction|charged|payment)\b/.test(s) && /\b(?:size ait degilse|siz yapmadi\w*|bilginiz disinda|iptal icin|itiraz icin|degilseniz|wasn?t you|not you|didn?t (?:make|authorize)|don?t recognize|unauthori[sz]ed)\b/.test(s) && (web || /\b(?:0\s*8[05]0|0\s*5\d{2}|(?:call|text|reply|ara\w*)\b.{0,25}\d{3}|(?:hemen|derhal|acil\w*|immediately) (?:arayin\w*|call))\b/.test(s));
  const hit = (flag, key) => {
    if (flag) tags.add(key);
  };
  hit(custody || disputed, "identity");
  hit(custody, "money");
  hit(disputed, "redirect");
  hit(web, "link");
  hit(hidden, "disguise");
  hit(urgent, "pressure");
  hit(pay2, "money");
  hit(prize, "prize");
  hit(personal, "sensitive");
  hit(access, "access");
  hit(suspect || repeat, "scheme");
  hit(blackmail2, "threat");
  hit(redirect || extraPay, "redirect");
  hit((brand || known) && (personal || pay2 || web || urgent || extraPay), "identity");
  high || (high = custody || disputed || personal || access || blackmail2 || suspect || repeat || specific || extraPay || redirect && (brand || urgent || prize || hidden || financial.test(s) || secrets.test(s)) || web && hidden && urgent);
  const local = [...domesticSignals(s, web), ...contextAlerts(raw).flatMap((x) => x.codes)];
  if (local.length) {
    high = true;
    local.forEach((x) => tags.add(x));
  }
  const spam = mlScore(raw, weights2);
  if (spam !== null && spam >= 0.85 && active.length && !warning.test(text3)) {
    hit(true, "stat");
    if (web && action.test(s) || pay2 && prize) high = true;
  }
  if (!high && tags.size === 1 && tags.has("pressure") && (core.level === "unclear" || !core.codes.includes("pressure")) && !pressure2.test(s.replace(softUrgency2, " ")) && !reachOut.test(s)) tags.clear();
  const only = tags.size === 1 && tags.has("link") && !clickCall.test(s);
  return { level: high ? "high" : only ? "notice" : tags.size ? "caution" : "unclear", codes: [...tags] };
}

// dist/evidence.js
function measure(data, stride = 4) {
  if (data.length !== 65536 * stride) throw Error("incomplete");
  let sum = 0, squares = 0, flat = 0, edges = 0, prev = 0;
  const grid = new Uint8Array(1024);
  for (let p = 0, i = 0; p < 65536; p++, i += stride) {
    const v = data[i] * 0.299 + data[i + 1] * 0.587 + data[i + 2] * 0.114;
    sum += v;
    squares += v * v;
    if (p & 255) {
      const d = Math.abs(prev - v);
      flat += d < 1.5;
      edges += d > 25;
    }
    if ((p & 1799) === 1028) grid[(p >> 11 << 5) + ((p & 255) >> 3)] = Math.round(v);
    prev = v;
  }
  return { grid, dim: squares / 65536 - (sum / 65536) ** 2 < 20, graphic: flat > 65280 * 0.72 && edges > 65280 * 3e-3 };
}
function videoProfile(duration) {
  const bins = Array.from({ length: 8 }, () => ({ valid: 0, hits: 0 }));
  let checkpoint = null, checkpointTime = 0, shifts = 0;
  let prev = null, moving = 0, graphic = 0, hits = 0, valid = 0, distinct = 0, anchor;
  return {
    add({ grid, dim, graphic: plain }, score, t2) {
      if (dim) {
        prev = null;
        checkpoint = null;
        return;
      }
      const bin = bins[Math.max(0, Math.min(7, Math.floor(8 * t2 / duration)))];
      valid++;
      bin.valid++;
      if (plain) graphic++;
      if (prev) {
        let delta = 0;
        for (let i = 0; i < 1024; i++) delta += Math.abs(grid[i] - prev[i]);
        if (delta > 1024 * 1.3) moving++;
      }
      if (!checkpoint || t2 - checkpointTime >= Math.min(1, duration / 4)) {
        if (checkpoint) {
          let drift = 0, changed = 0;
          for (let i = 0; i < 1024; i++) drift += grid[i] - checkpoint[i];
          for (let i = 0; i < 1024; i++) if (Math.abs(grid[i] - checkpoint[i] - drift / 1024) > 20) changed++;
          if (changed >= 24) shifts++;
        }
        checkpoint = grid;
        checkpointTime = t2;
      }
      prev = grid;
      if (classify(score) === "strong") {
        hits++;
        bin.hits++;
        let distance = 0;
        if (anchor) for (let i = 0; i < 1024; i++) distance += Math.abs(grid[i] - anchor[i]);
        if (!anchor || distance > 1024 * 7) {
          distinct++;
          anchor = grid;
        }
      }
    },
    finish(base) {
      const zones = bins.filter((b) => b.valid > 0).length;
      const support = bins.filter((b) => b.hits >= 2 && b.hits >= b.valid * 0.35).length;
      const usable = valid >= Math.ceil(base.count * 0.6), dynamic = moving >= Math.max(2, valid * 0.04);
      const widespread = usable && zones >= 5 && support >= 3 && hits >= valid * 0.25 && distinct >= 3 && dynamic;
      const graphicStyle = usable && dynamic && graphic >= valid * 0.65;
      let level = base.level;
      const findings = [];
      if (!usable) findings.push("lowDetail");
      else if (widespread) {
        level = graphicStyle ? "animated" : level === "strong" ? "strong" : "recurring";
        findings.push("across");
      } else if (valid > 10 && moving === 0 && shifts < 2 && hits) {
        level = "mixed";
        findings.push("staticVideo");
      } else if (level === "mixed") findings.push("limitedSignal");
      else if (level === "weak") findings.push("below");
      else if (level === "unsure") findings.push("borderline");
      if (graphicStyle) findings.push("graphics");
      return { ...base, level, findings, stats: { hits, valid, support, zones } };
    }
  };
}
function reuseExact(run2) {
  let copy, answer;
  return (pixels, lane2, time) => {
    if (copy?.length === pixels.length) {
      let i = 0;
      for (; i < pixels.length && copy[i] === pixels[i]; i++) ;
      if (i === pixels.length) return answer;
      copy.set(pixels);
    } else copy = pixels.slice();
    answer = run2(pixels, lane2, time);
    return answer;
  };
}
function detailRegions(w, h) {
  const short = Math.min(w, h);
  if (short < 320) return [];
  const side2 = Math.max(256, Math.round(0.62 * short));
  return [[0, 0], [1, 0], [0, 1], [1, 1], [0.5, 0.5]].map(([x, y]) => [Math.round(x * (w - side2)), Math.round(y * (h - side2)), side2, side2]);
}
function photoReport(main, detail) {
  const valid = (a) => a.filter((x) => x !== null);
  const hits = (a) => a.filter((x) => classify(x) === "strong").length;
  const large = valid(main), small = valid(detail);
  const focus = hits(small), overall = hits(large), count2 = main.length + detail.length;
  let level = photoLevel(large, main.length);
  const findings = [];
  if (large.length < Math.ceil(main.length * 0.6)) findings.push("lowDetail");
  else if (focus >= 2 && level !== "strong") {
    level = "partial";
    findings.push("detailSignal");
  } else if (level === "strong") {
    findings.push("broadSignal");
    if (small.length >= 3 && !focus) findings.push("cropsDiffer");
  } else if (focus || overall) {
    level = "mixed";
    findings.push("cropLimit");
  } else if (level === "weak" && small.filter((x) => x >= 0.5).length >= 2) {
    level = "unsure";
    findings.push("borderline");
  } else findings.push(level === "weak" ? "below" : "borderline");
  return { level, count: count2, dim: count2 - small.length - large.length, findings, stats: { hits: focus + overall, valid: large.length + small.length } };
}
function applyOrigin(report, hint2) {
  if (!hint2) return report;
  return { ...report, level: "declared", findings: ["metadataNote", ...report.findings] };
}

// dist/photo.js
function photoPlan(w, h) {
  const wide = photoRegions(w, h);
  if (w !== h) {
    if (Math.abs(w - h) < 0.01 * Math.min(w, h)) wide.length = 0;
    wide.unshift([0, 0, w, h]);
  }
  return { wide: wide.length, rects: [...wide, ...detailRegions(w, h)] };
}
function summary(scores, wide) {
  const valid = scores.filter((v) => v !== null);
  for (const score of valid) classify(score);
  const high = (v) => v !== null && v >= 0.75, hit = (list) => list.filter(high).length;
  const large = scores.slice(0, wide).filter((x) => x !== null);
  const close = scores.slice(wide).filter((x) => x !== null);
  return { wideHits: hit(large), wideCount: large.length, detailHits: hit(close), detailCount: close.length };
}
function combineViews(tiny, small, wide, unavailable = false) {
  const count2 = tiny.length;
  if (!Number.isInteger(wide) || wide < 1 || wide > count2) throw Error("fail");
  const first = summary(tiny, wide);
  const models = [first];
  if (!small) {
    const base = photoReport(tiny.slice(0, wide), tiny.slice(wide));
    return { ...base, models, unavailable };
  }
  if (small.length !== count2 || small.some((v, i) => v === null !== (tiny[i] === null))) throw Error("fail");
  const second = summary(small, wide);
  models.push(second);
  const valid = second.wideCount + second.detailCount;
  const paired = tiny.map((v, i) => v === null ? null : Math.min(v, small[i]));
  const agreed = summary(paired, wide);
  const strongWide = (m) => m.wideCount > 0 && m.wideHits >= Math.ceil(m.wideCount * 0.6);
  const repeated = strongWide(agreed);
  const enough = second.wideCount >= Math.ceil(wide * 0.6);
  const corroboration = paired.filter((v) => v !== null && v >= 0.5).length;
  const direct = small.slice(0, wide).filter((v) => v !== null);
  const consistent = strongWide(second) && direct.every((v) => v >= 0.75) && direct.reduce((v, x) => v + x, 0) >= 0.85 * direct.length && second.detailHits >= 2 && corroboration >= 2;
  const bothLow = [tiny, small].every((values) => values.filter((v) => v !== null).every((v) => v < 0.5));
  let level = "unsure", finding = "borderline";
  if (!enough) finding = "lowDetail";
  else if (repeated && (wide > 1 || agreed.detailHits > 0 || paired[0] >= 0.9 && models.every((m) => m.detailHits > 0))) {
    level = "strong";
    finding = "jointWide";
  } else if (consistent) {
    level = "likely";
    finding = "secondPattern";
  } else if (agreed.detailHits >= 2 || agreed.detailHits === 1 && models.every((m) => m.wideHits > 0) && corroboration >= 3) {
    level = "partial";
    finding = "jointClose";
  } else if (models.some((m) => m.wideHits + m.detailHits > 0)) {
    level = "mixed";
    finding = "differentViews";
  } else if (bothLow) {
    level = "weak";
    finding = "bothBelow";
  }
  return {
    level,
    count: count2,
    dim: count2 - valid,
    models,
    findings: [finding],
    stats: { hits: agreed.wideHits + agreed.detailHits, valid }
  };
}
async function analyzePhoto({ width, height, draw: draw2, capture, first, second, signal, update }) {
  const { wide, rects } = photoPlan(width, height), n = rects.length;
  const inputs = [], primary = [], extra = [];
  update("working", 0, n);
  for (const [i, view] of rects.entries()) {
    guard(signal);
    const pixels = draw2(view);
    if (!i) capture(pixels);
    const skip = measure(pixels).dim;
    if (second) inputs.push(skip ? null : pixels.slice());
    const value = skip ? null : await first(pixels);
    if (!skip) classify(value);
    primary.push(value);
    guard(signal);
    update("working", i + 1, n);
  }
  if (!second || !inputs.some(Boolean)) return combineViews(primary, null, wide);
  try {
    guard(signal);
    const infer = await second();
    guard(signal);
    update("checkingViews", 0, n);
    for (const [i, pixels] of inputs.entries()) {
      guard(signal);
      const value = pixels ? await infer(pixels) : null;
      if (pixels) classify(value);
      extra.push(value);
      guard(signal);
      update("checkingViews", i + 1, n);
    }
  } catch (e) {
    guard(signal);
    if (e?.name === "AbortError") throw e;
    return combineViews(primary, null, wide, true);
  }
  return combineViews(primary, extra, wide);
}

// dist/photo-view.js
var side = 256;
function kernel(length, step) {
  const scale = length / side, radius = Math.max(scale, 1), rows = [];
  for (let out = 0; out < side; out++) {
    const center = (out + 0.5) * scale - 0.5, first = Math.max(0, Math.ceil(center - radius));
    const last2 = Math.min(length - 1, Math.floor(center + radius));
    const weights2 = new Float64Array(last2 - first + 1);
    let total = 0;
    for (let i = first; i <= last2; i++) total += weights2[i - first] = 1 - Math.abs(i - center) / radius;
    for (let i = 0; i < weights2.length; i++) weights2[i] /= total;
    rows.push({ start: first * step, weights: weights2 });
  }
  return rows;
}
function pass(src, dst, n, rows, line, step, outLine, outStep) {
  for (let i = 0; i < n; i++) {
    let to = i * outLine;
    for (let j = 0; j < side; j++, to += outStep) {
      const { start, weights: weights2 } = rows[j];
      let r = 0, g = 0, b = 0, k = i * line + start;
      for (let p = 0; p < weights2.length; p++, k += step) {
        const f = weights2[p];
        r += src[k] * f;
        g += src[k + 1] * f;
        b += src[k + 2] * f;
      }
      dst[to] = Math.round(r);
      dst[to + 1] = Math.round(g);
      dst[to + 2] = Math.round(b);
      dst[to + 3] = 255;
    }
  }
}
function normalizeView(data, w, h) {
  if (!Number.isInteger(w) || !Number.isInteger(h) || w <= 0 || h <= 0 || w > 2048 || h > 2048 || data.length !== 4 * w * h) throw Error("fail");
  const row = side * 4, work = new Uint8ClampedArray(row * h), out = new Uint8ClampedArray(row * side);
  pass(data, work, h, kernel(w, 4), w * 4, 4, row, 4);
  pass(work, out, side, kernel(h, row), 4, row, 4, row);
  return out;
}
function workingSize(w, h) {
  const k = Math.min(1, 2048 / Math.max(w, h));
  return [Math.max(1, Math.round(w * k)), Math.max(1, Math.round(h * k))];
}
function photoReader() {
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d", { willReadFrequently: true, alpha: false });
  if (!ctx) throw Error("fail");
  return {
    draw(source2, [x, y, width, height]) {
      const [w, h] = workingSize(width, height);
      if (canvas.width !== w) canvas.width = w;
      if (canvas.height !== h) canvas.height = h;
      ctx.fillStyle = "#fff";
      ctx.fillRect(0, 0, w, h);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      ctx.drawImage(source2, x, y, width, height, 0, 0, w, h);
      return normalizeView(ctx.getImageData(0, 0, w, h).data, w, h);
    },
    close() {
      canvas.width = canvas.height = 1;
    }
  };
}

// dist/fingerprints.js
function fingerprint(rgba) {
  if (rgba.length !== 256 * 256 * 4) throw Error("frame");
  const sums = new Uint32Array(16 * 16 * 3);
  for (let n = 0; n < 65536; n++) {
    const i = ((n >>> 12 << 4) + (n >>> 4 & 15)) * 3;
    sums[i] += rgba[n * 4];
    sums[i + 1] += rgba[n * 4 + 1];
    sums[i + 2] += rgba[n * 4 + 2];
  }
  return Uint8Array.from(sums, (n) => n + 128 >>> 8);
}
function resembles(data, encoded) {
  const other = atob(encoded);
  if (!data || data.length !== 768 || data.length !== other.length) return false;
  let diff = 0, square = 0, sum = 0, contrast = 0;
  for (let i = 0; i < data.length; i++) {
    const d = data[i] - other.charCodeAt(i);
    diff += Math.abs(d);
    square += d * d;
    if (i % 3 === 1) {
      sum += data[i];
      contrast += data[i] ** 2;
    }
  }
  return contrast / 256 - (sum / 256) ** 2 > 100 && diff < 7 * data.length && square < 144 * data.length;
}

// dist/reference.js
async function exactReference(file, kind2) {
  const candidates = library.filter((x) => x.kind === kind2 && x.bytes === file.size);
  if (!candidates.length || !globalThis.crypto?.subtle) return null;
  const bytes = await crypto.subtle.digest("SHA-256", await file.arrayBuffer());
  const digest = Array.from(new Uint8Array(bytes), (v) => v.toString(16).padStart(2, "0")).join("");
  return candidates.find((row) => row.sha256 === digest) ?? null;
}
function referenceCheck(kind2, w, h, duration) {
  const movie2 = kind2 === "video";
  const candidates = movie2 && Math.abs(duration - 5) > 0.12 ? [] : library.filter((r) => r.kind === kind2 && Math.abs(w * r.height / (h * r.width) - 1) < 0.04);
  const views = [], n = movie2 ? 5 : 1;
  return {
    capture(rgba, elapsed) {
      if (!candidates.length || views.length >= n) return;
      if (movie2 && elapsed + 1e-3 < (views.length + 0.5) * duration / 5) return;
      views.push(fingerprint(rgba));
    },
    async attach(report, file) {
      try {
        const exact = await exactReference(file, kind2);
        if (exact) return { ...report, reference: exact.id, match: "exact" };
        if (views.length === n) {
          const hits = candidates.filter((r) => views.every((p, i) => resembles(p, r.views[i])));
          if (hits.length === 1) return { ...report, reference: hits[0].id, match: "similar" };
        }
      } catch {
      }
      return report;
    }
  };
}

// dist/credentials.js
var decode = new TextDecoder("utf-8", { fatal: true });
var text = (b) => decode.decode(b);
var ai = /^https?:\/\/cv\.iptc\.org\/newscodes\/digitalsourcetype\/(?:trainedAlgorithmicMedia|compositeWithTrainedAlgorithmicMedia)$/i;
var suffix = [0, 17, 0, 16, 128, 0, 0, 170, 0, 56, 155, 113];
function actions(data) {
  return Array.isArray(data?.actions) && data.actions.some((a) => typeof a?.action === "string" && a.action.startsWith("c2pa.") && typeof a.digitalSourceType === "string" && ai.test(a.digitalSourceType));
}
function cbor(b) {
  let i = 0, items = 0;
  const take = (n) => {
    if (!Number.isSafeInteger(n) || n < 0 || n > b.length - i) throw Error();
    i += n;
    return b.subarray(i - n, i);
  };
  function read2(depth) {
    if (depth > 12 || ++items > 4096) throw Error();
    const h = take(1)[0], type = h >> 5, arg = h & 31;
    const open = arg === 31 && (type === 4 || type === 5);
    if (arg >= 28 && !open) throw Error();
    let n = arg;
    if (arg >= 24 && !open) {
      n = 0;
      for (const octet of take(1 << arg - 24)) n = n * 256 + octet;
    }
    if (type === 2 || type === 3) {
      const s = take(n);
      return type === 3 && n <= 512 ? text(s) : null;
    }
    if (type === 6) return read2(depth + 1);
    if (type !== 4 && type !== 5) return null;
    if (n > 1024) throw Error();
    const out = type === 4 ? [] : /* @__PURE__ */ Object.create(null);
    for (let j = 0; open || j < n; j++) {
      if (open && b[i] === 255) {
        i++;
        break;
      }
      if (j >= 1024) throw Error();
      const item = read2(depth + 1);
      if (type === 4) out.push(item);
      else {
        const value = read2(depth + 1);
        if (typeof item === "string") {
          if (Object.hasOwn(out, item)) throw Error();
          out[item] = value;
        }
      }
    }
    return out;
  }
  const root = read2(0);
  if (i !== b.length) throw Error();
  return root;
}
function box(b, p) {
  if (p + 8 > b.length) throw Error();
  const len = new DataView(b.buffer, b.byteOffset + p, 4).getUint32(0);
  if (len < 8 || len > b.length - p) throw Error();
  return { tag: text(b.subarray(p + 4, p + 8)), body: b.subarray(p + 8, p + len), next: p + len };
}
function descriptor(b) {
  const desc = box(b, 0), s = desc.body;
  if (desc.tag !== "jumd" || s.length < 18 || !suffix.every((v, i) => v === s[i + 4]) || !(s[16] & 2)) return null;
  const z = s.subarray(17, 273).indexOf(0);
  if (z < 1) return null;
  return { type: text(s.subarray(0, 4)), label: text(s.subarray(17, 17 + z)), rest: b.subarray(desc.next) };
}
function readStore(bytes) {
  const result = { present: false, declared: false };
  let count2 = 0;
  function walk(b, depth, expected) {
    for (let pos = 0; pos < b.length; ) {
      if (++count2 > 512) throw Error();
      const part = box(b, pos);
      pos = part.next;
      if (depth === 4) {
        if (part.tag !== expected || part.body.length > 128 * 1024) continue;
        if (part.tag === "cbor" && actions(cbor(part.body))) return true;
        if (part.tag === "json" && actions(JSON.parse(text(part.body)))) return true;
        continue;
      }
      if (part.tag !== "jumb") continue;
      const desc = descriptor(part.body);
      if (!desc) continue;
      const { type, label, rest } = desc;
      if (depth === 0) {
        if (type !== "c2pa" || label !== "c2pa") continue;
        result.present = true;
      } else if (depth === 1 && !["c2ma", "c2um", "c2cm"].includes(type)) continue;
      else if (depth === 2 && (type !== "c2as" || label !== "c2pa.assertions")) continue;
      else if (depth === 3 && !["cbor", "json"].includes(type)) continue;
      else if (depth === 3 && !/^c2pa\.actions(?:\.v2)?(?:__\d+)?$/.test(label)) continue;
      if (walk(rest, depth + 1, type)) return true;
    }
    return false;
  }
  try {
    result.declared = walk(bytes, 0);
  } catch {
  }
  return result;
}

// dist/provenance.js
var decoder = new TextDecoder();
var text2 = (b) => decoder.decode(b);
var source = /\b(?:Iptc4xmpExt|iptcExt):DigitalSourceType(?:\s*=\s*["']|\s*>\s*(?:<rdf:Bag>\s*<rdf:li>\s*)?)https?:\/\/cv\.iptc\.org\/newscodes\/digitalsourcetype\/(?:trainedAlgorithmicMedia|compositeWithTrainedAlgorithmicMedia)(?=["'\s<])/i;
var creator = /^(?:Midjourney|DALL[· -]?E|Stable Diffusion(?: WebUI)?|ComfyUI|Adobe Firefly|InvokeAI|Fooocus|OpenAI Sora|Runway Gen-\d|Google Veo|Kling AI|Pika Labs)(?:$|[\s/]+v?\d)/i;
function xmp(b) {
  const s = text2(b).replace(/<!--[\s\S]*?-->/g, "");
  return source.test(s) || creator.test((s.match(/\bxmp:CreatorTool(?:\s*=\s*["']|\s*>)([^"'<]{1,100})/i)?.[1] || "").trim());
}
function pngEntry(type, b) {
  const end = b.indexOf(0);
  if (end <= 0 || end > 79) return false;
  const key = text2(b.subarray(0, end)).trim().toLowerCase();
  let pos = end + 1;
  if (type === "iTXt") {
    if (b[pos] !== 0 || b[pos + 1] !== 0) return false;
    pos += 2;
    for (let i = 0; i < 2; i++) {
      const z = b.indexOf(0, pos);
      if (z < 0) return false;
      pos = z + 1;
    }
  }
  const field = b.subarray(pos);
  if (key === "xml:com.adobe.xmp") return xmp(field);
  if (key === "software") return creator.test(text2(field).trim());
  if (key === "parameters") {
    const s = text2(field);
    return /\bSteps:\s*\d+/i.test(s) && /\bSampler:\s*[^,\n]+/i.test(s) && /\bSeed:\s*-?\d+/i.test(s);
  }
  if (key === "prompt" || key === "workflow") return /"(?:class_type|type)"\s*:\s*"(?:KSampler(?:Advanced)?|SamplerCustom(?:Advanced)?|FluxSampler)"/.test(text2(field));
  return false;
}
function exif(b) {
  const v = new DataView(b.buffer, b.byteOffset, b.length);
  const le = v.getUint16(0) === 18761;
  if (!le && v.getUint16(0) !== 19789 || v.getUint16(2, le) !== 42) return false;
  const off = v.getUint32(4, le), count2 = Math.min(512, v.getUint16(off, le));
  for (let j = 0; j < count2; j++) {
    const e = off + 2 + 12 * j;
    if (v.getUint16(e, le) !== 305 || v.getUint16(e + 2, le) !== 2) continue;
    const n = v.getUint32(e + 4, le), start = v.getUint32(e + 8, le);
    if (n > 4 && n <= 256 && start + n <= b.length) return creator.test(text2(b.subarray(start, start + n)).replace(/\0.*$/s, "").trim());
  }
  return false;
}
var cap = 1536 * 1024;
async function photoOrigin(file) {
  const info = { format: "", declared: false, c2pa: false, action: false, limited: false };
  let left = cap;
  const read2 = async (a, b) => new Uint8Array(await file.slice(a, b).arrayBuffer());
  function store(b) {
    const result = readStore(b);
    info.c2pa || (info.c2pa = result.present);
    info.action || (info.action = result.declared);
  }
  function metadata(type, b) {
    try {
      if (type === "exif") {
        const offset = text2(b.subarray(0, 6)) === "Exif\0\0" ? 6 : 0;
        info.declared || (info.declared = exif(b.subarray(offset)));
      } else if (type === "xmp") info.declared || (info.declared = xmp(b));
      else if (type === "tEXt" || type === "iTXt") info.declared || (info.declared = pngEntry(type, b));
      else if (type === "store") store(b);
    } catch {
      info.limited = true;
    }
  }
  try {
    const head = await read2(0, 32), d = new DataView(head.buffer);
    if (d.getUint16(0) === 65496) {
      info.format = "JPEG";
      const bytes = await read2(0, cap), v = new DataView(bytes.buffer);
      let p = 2, boxes = 0, group2;
      while (p + 4 <= bytes.length && bytes[p] === 255 && boxes++ < 512) {
        const code = bytes[p + 1], n = v.getUint16(p + 2), end = p + 2 + n;
        if (code === 218 || code === 217) break;
        if (code === 255) {
          p++;
          continue;
        }
        if (n < 2 || end > bytes.length) {
          info.limited = true;
          break;
        }
        const b = bytes.subarray(p + 4, end);
        if (code === 225) {
          if (text2(b.subarray(0, 29)) === "http://ns.adobe.com/xap/1.0/\0") metadata("xmp", b.subarray(29));
          if (text2(b.subarray(0, 6)) === "Exif\0\0") metadata("exif", b);
        } else if (code === 235 && b.length >= 16 && b[0] === 74 && b[1] === 80 && text2(b.subarray(12, 16)) === "jumb") {
          const id = v.getUint16(p + 6), seq = v.getUint32(p + 8), length = v.getUint32(p + 12);
          if (seq === 1) group2 = { id, seq: 0, length, size: 0, parts: [] };
          if (group2 && id === group2.id && seq === group2.seq + 1 && length === group2.length && length <= cap) {
            const part = b.subarray(seq === 1 ? 8 : 16);
            group2.parts.push(part);
            group2.size += part.length;
            group2.seq = seq;
            if (group2.size === length) {
              const all = new Uint8Array(length);
              let i = 0;
              for (const fragment of group2.parts) {
                all.set(fragment, i);
                i += fragment.length;
              }
              store(all);
              group2 = null;
            }
          }
        }
        p = end;
      }
      if (group2 || boxes > 512) info.limited = true;
    } else {
      const png = d.getUint32(0) === 2303741511 && d.getUint32(4) === 218765834;
      const webp = text2(head.subarray(0, 4)) === "RIFF" && text2(head.subarray(8, 12)) === "WEBP";
      if (!png && !webp) return { ...info, limited: true };
      info.format = webp ? "WebP" : "PNG";
      const tags = webp ? { "EXIF": "exif", "XMP ": "xmp", "C2PA": "store" } : { eXIf: "exif", tEXt: "tEXt", iTXt: "iTXt", caBX: "store" };
      const end = webp ? Math.min(file.size, d.getUint32(4, true) + 8) : file.size;
      let p = webp ? 12 : 8, j = 0, window2, start;
      while (p + 8 <= end && j++ < 512) {
        if (!window2 || p + 8 > start + window2.length) {
          start = p;
          window2 = await read2(p, Math.min(end, p + 8192));
        }
        const h = window2.subarray(p - start, p - start + 8);
        const type = text2(h.subarray(png ? 4 : 0, png ? 8 : 4));
        const n = new DataView(h.buffer, h.byteOffset, 8).getUint32(png ? 0 : 4, webp);
        const next = p + 8 + n + (png ? 4 : n % 2);
        if (next > end) {
          info.limited = true;
          break;
        }
        if (png && type === "IEND") break;
        if (Object.hasOwn(tags, type)) {
          if (n <= left) {
            left -= n;
            metadata(tags[type], await read2(p + 8, p + 8 + n));
          } else info.limited = true;
        }
        p = next;
      }
      if (j > 512) info.limited = true;
    }
  } catch {
    info.limited = true;
  }
  info.declared || (info.declared = info.action);
  return info;
}
async function movie(file) {
  let boxes = 0, left = cap;
  const read2 = async (a, b) => new Uint8Array(await file.slice(a, b).arrayBuffer());
  async function walk(start, end, depth) {
    if (depth > 6) return false;
    for (let p = start; p + 8 <= end && boxes++ < 128; ) {
      const head = await read2(p, Math.min(p + 32, end)), v = new DataView(head.buffer);
      const name = text2(head.subarray(4, 8));
      let len = v.getUint32(0) || end - p, skip = 8;
      if (len === 1) {
        if (v.getUint32(8) !== 0) return false;
        len = v.getUint32(12);
        skip = 16;
      }
      if (len < skip || len > end - p) return false;
      const begin = p + skip, next = p + len;
      if (["moov", "udta", "meta", "ilst"].includes(name)) {
        if (await walk(begin + (name === "meta" ? 4 : 0), next, depth + 1)) return true;
      } else if (["XMP_", "uuid", "©too", "�too"].includes(name) && len <= left) {
        left -= len;
        const block = await read2(begin, next);
        if (name === "XMP_" && xmp(block)) return true;
        if (name === "uuid" && Array.from(block.subarray(0, 16), (x) => x.toString(16).padStart(2, "0")).join("") === "be7acfcb97a942e89c71999491e3afac" && xmp(block.subarray(16))) return true;
        if (name.endsWith("too") && text2(block.subarray(4, 8)) === "data" && creator.test(text2(block.subarray(16)).replace(/\0+$/, "").trim())) return true;
      }
      p = next;
    }
    return false;
  }
  return walk(0, file.size, 0);
}
async function originHint(file) {
  try {
    const header = new Uint8Array(await file.slice(0, 32).arrayBuffer());
    if (text2(header.subarray(4, 8)) === "ftyp") return await movie(file);
    if (header[0] === 26) return false;
    return (await photoOrigin(file)).declared;
  } catch {
    return false;
  }
}

// dist/inspect.js?v=441
function reader() {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 256;
  const c = canvas.getContext("2d", { willReadFrequently: true, alpha: false });
  return function read2(source2) {
    c.fillStyle = "#fff";
    c.fillRect(0, 0, 256, 256);
    c.imageSmoothingEnabled = true;
    c.imageSmoothingQuality = "low";
    source2.draw(c, 0, 0, 256, 256);
    const data = c.getImageData(0, 0, 256, 256).data;
    return { data, ...measure(data) };
  };
}
function lane(signal) {
  const worker = new Worker(new URL("./vision/worker.js?v=60", import.meta.url), { type: "module" });
  let pending = null;
  const stop = () => {
    worker.terminate();
    pending?.(new DOMException("Cancelled", "AbortError"));
  };
  function send(data, transfer3 = []) {
    return new Promise((resolve, reject) => {
      guard(signal);
      if (pending) throw Error("fail");
      const fail = () => done(Error("fail")), cancel = () => done(new DOMException("Canceled", "AbortError"));
      const timer = setTimeout(fail, 12e4);
      function done(error, value) {
        clearTimeout(timer);
        signal.removeEventListener("abort", cancel);
        worker.onerror = worker.onmessageerror = worker.onmessage = pending = null;
        error ? reject(error) : resolve(value);
      }
      pending = done;
      signal.addEventListener("abort", cancel, { once: true });
      worker.onerror = worker.onmessageerror = fail;
      worker.onmessage = ({ data: r }) => {
        if (r.type === "ready" || r.type === "result") done(null, r.value);
        else fail();
      };
      try {
        worker.postMessage(data, data.pixels ? [data.pixels.buffer] : transfer3);
      } catch {
        fail();
      }
    });
  }
  return { send, stop, draw: reader() };
}
function laneCount(cores, memory) {
  if (cores < 4 || memory <= 2) return 1;
  if (cores >= 6 && memory >= 6) return 3;
  return 2;
}
async function startPool(list, count2, signal, update, model = "tiny", cache) {
  const { assets } = await import("./vision/engine.js?v=60");
  guard(signal);
  const data = await assets(async (name) => {
    if (cache?.name === name) return cache.bytes;
    const url3 = new URL("./vision/", import.meta.url);
    const r = await fetch(new URL(name, url3), { signal, cache: "force-cache", credentials: "same-origin" });
    if (!r.ok) throw Error("fail");
    const bytes = new Uint8Array(await r.arrayBuffer());
    if (cache && name.endsWith(".wasm")) {
      cache.name = name;
      cache.bytes = bytes;
    }
    return bytes;
  }, (a, b) => update(model === "small" ? "loadingSecond" : "loaded", a, b), model);
  guard(signal);
  async function init() {
    const item = lane(signal);
    try {
      await item.send({ type: "init", assets: data }, count2 === 1 ? [data.runtime.buffer, data.weights.buffer] : []);
      return item;
    } catch (e) {
      item.stop();
      throw e;
    }
  }
  const workers = await Promise.allSettled(Array.from({ length: count2 }, init));
  for (const result of workers) if (result.status === "fulfilled") list.push(result.value);
  if (!list.length) throw workers[0].reason;
  guard(signal);
}
function modelsFor(kind2, dual = true) {
  return kind2 === "photo" && dual ? ["tiny", "small"] : ["tiny"];
}
async function inspect(kind2, file, preview, signal, update, dual = true) {
  const [baseModel, secondModel] = modelsFor(kind2, dual);
  let video;
  const pool = [], hint2 = kind2 === "photo" ? photoOrigin(file) : originHint(file);
  const runtime = {};
  try {
    if (kind2 === "video") {
      update("reading", 0, 0);
      const { openVideo } = await import("./doris-chunk-Z65KMFFX.js");
      video = await openVideo(file, signal);
    }
    guard(signal);
    update("loaded", 0, 0);
    const size = video ? Math.min(video.total, laneCount(navigator.hardwareConcurrency || 2, navigator.deviceMemory || 4)) : 1;
    await startPool(pool, size, signal, update, baseModel, secondModel ? runtime : void 0);
    const infer = (pixels, i = 0) => pool[i].send({ type: "run", pixels });
    if (kind2 === "photo") {
      const w = preview.naturalWidth, h = preview.naturalHeight;
      const lookup = referenceCheck("photo", w, h);
      const source2 = photoReader();
      try {
        const report = await analyzePhoto({
          width: w,
          height: h,
          draw: (view) => source2.draw(preview, view),
          capture: (data) => lookup.capture(data, 0),
          first: infer,
          signal,
          update,
          second: secondModel ? async () => {
            source2.close();
            pool.pop().stop();
            update("loadingSecond", 0, 0);
            await startPool(pool, 1, signal, update, secondModel, runtime);
            return infer;
          } : null
        });
        guard(signal);
        const origin = await hint2;
        guard(signal);
        return await lookup.attach({ ...applyOrigin(report, origin.declared), origin, visualLevel: report.level }, file);
      } finally {
        source2.close();
      }
    }
    try {
      const { quickScan, takePrediction } = await import("./doris-chunk-QTQ4PUO5.js");
      const draw2 = (sample, i) => pool[i].draw(sample), lanes = pool.length;
      let cache, shown = false;
      if (video.total > 16) {
        const quick = await quickScan({ ...video, signal, draw: draw2, lanes, infer, progress: (n, d) => update("assessing", n, d) });
        guard(signal);
        cache = quick.cache;
        if (quick.level) {
          shown = true;
          update("preliminary", 0, 0, quick.level);
        }
      }
      const observer = videoProfile(video.duration);
      const lookup = referenceCheck("video", preview.videoWidth, preview.videoHeight, video.duration);
      const fullDraw = (sample, i) => {
        const pic = draw2(sample, i);
        lookup.capture(pic.data, sample.timestamp - video.first);
        return pic;
      };
      const result = await scanSequence({
        ...video,
        signal,
        draw: fullDraw,
        lanes,
        observer,
        onStartSummary: shown ? void 0 : (level) => update("preliminary", 0, 0, level, "start"),
        infer: reuseExact((data, i, time) => takePrediction(cache, time, data) ?? infer(data, i)),
        progress: (n, d, elapsed) => update("scanning", n, d, elapsed, video.duration)
      });
      return await lookup.attach(applyOrigin(observer.finish(result), await hint2), file);
    } catch (e) {
      guard(signal);
      throw Error(e.message === "fail" ? "fail" : "incomplete");
    }
  } finally {
    pool.forEach((item) => item.stop());
    video?.close();
  }
}

// dist/app.js
var $ = (id) => document.getElementById(id);
var el = (tag, cl = "", content = "") => {
  const x = document.createElement(tag);
  x.className = cl;
  if (content) x.textContent = content;
  return x;
};
var get = (k) => {
  try {
    return localStorage.getItem(k);
  } catch {
    return null;
  }
};
var put = (k, v) => {
  try {
    localStorage.setItem(k, v);
    return true;
  } catch {
    return false;
  }
};
var lang = get("doris.locale") || navigator.language.slice(0, 2);
var li = langs.includes(lang) ? langs.indexOf(lang) : 1;
var t = (k) => words[k]?.[li] || k;
var modes = ["message", "photo", "video"];
var hashes = ["analiz", "fotograf", "video", "gecmis", "rehber", "gizlilik", "kaynaklar"];
var icons = ["bubble", "image", "film"];
var page = 0;
var kind = "message";
var current = null;
var url2 = null;
var controller = null;
var last = null;
var group = 0;
var toastTime;
var serial = 0;
var weights;
var dark = () => document.documentElement.classList.contains("dark");
function notify(s) {
  $("toast").hidden = false;
  $("toast").textContent = s;
  clearTimeout(toastTime);
  toastTime = setTimeout(() => $("toast").hidden = true, 3200);
}
function fill(x, ic, key) {
  x.replaceChildren(icon(ic), el("span", "", t(key)));
  return x;
}
function button(ic, key, fn, cl = "text") {
  const b = fill(el("button", cl), ic, key);
  b.onclick = fn;
  return b;
}
function link(i, key, ic, active) {
  const a = fill(el("a", active ? "active" : ""), ic, key);
  a.href = "#" + hashes[i];
  if (active) a.setAttribute("aria-current", "page");
  return a;
}
function theme() {
  const btn = $("theme");
  btn.replaceChildren(icon(dark() ? "sun" : "moon"));
  btn.setAttribute("aria-label", t("theme"));
  btn.title = t("theme");
}
document.documentElement.classList.toggle("dark", get("doris.theme") === "dark");
$("theme").onclick = () => {
  document.documentElement.classList.toggle("dark");
  put("doris.theme", dark() ? "dark" : "light");
  theme();
};
for (const [i, name] of names.entries()) $("lang").add(new Option(name, langs[i]));
$("lang").onchange = () => {
  li = $("lang").selectedIndex;
  group = 0;
  put("doris.locale", langs[li]);
  draw();
};
document.querySelectorAll("[data-icon]").forEach((x) => x.replaceChildren(icon(x.dataset.icon)));
function draw() {
  document.documentElement.lang = langs[li];
  $("lang").selectedIndex = li;
  $("lang").setAttribute("aria-label", t("lang"));
  $("locale").textContent = langs[li].toUpperCase();
  theme();
  document.querySelectorAll("[data-t]").forEach((x) => x.textContent = t(x.dataset.t));
  $("nav").replaceChildren(link(0, "nav", "scan", page < 3), link(3, "hist", "history", page === 3), link(4, "guide", "book", page >= 4));
  $("home").hidden = page >= 3;
  $("other").hidden = page < 3;
  document.title = "DORİS · " + t(page < 3 ? kind : page === 3 ? "hist" : "guide");
  if (page >= 3) {
    secondary();
    return;
  }
  const prefix = "mpv"[page], [a, b] = t(prefix + "Title").split("~");
  $("heading").replaceChildren(a, el("span", "", b));
  $("intro").textContent = t(prefix + "Intro");
  $("tabs").replaceChildren(...modes.map((key, i) => link(i, key, icons[i], i === page)));
  $("text").placeholder = t("hint");
  $("message").hidden = !!page;
  $("media").hidden = !page;
  if (page) {
    $("deviceFiles").hidden = typeof window.showOpenFilePicker !== "function" || window.self !== window.top;
    $("pastePhoto").hidden = page !== 1;
    $("photoTarget").placeholder = t("pasteGuide");
    $("photoTarget").setAttribute("aria-label", t("pastePhoto"));
    $("launch").href = location.origin + location.pathname + "?v=61&mod=" + hashes[page];
    $("pageLink").setAttribute("aria-label", t("copyLink"));
    $("file").accept = page === 1 ? "image/*" : "video/*";
    $("file").setAttribute("aria-label", t(kind + "Pick"));
    $("otherFile").setAttribute("aria-label", t("manualPicker"));
    $("pickLabel").textContent = t(kind + "Pick");
    $("types").textContent = limits[kind].formats + " · " + limits[kind].mb + " MB · ≥160 px" + (page === 2 ? " · 0.5 s – 4 h" : "");
    $("info").textContent = t(kind + "Info");
    photoOptions();
  }
  count();
  examples();
  busy();
  showResult(false);
}
function photoOptions() {
  const photo = page === 1, dual = photo && $("dual").checked;
  $("photoOptions").hidden = !photo;
  $("modeHelp").textContent = t(dual ? "dualHelp" : "singleHelp");
  $("size").textContent = t(photo ? "modelFiles" : "size") + " · " + (dual ? "≈72 MB" : "≈25 MB");
}
$("dual").onchange = () => {
  if (!controller && page === 1) {
    clearResult();
    feedback();
    photoOptions();
  }
};
function count() {
  const n = $("text").value.length;
  $("count").textContent = n + " / 5000";
  $("count").classList.toggle("over", n > 5e3);
  $("clear").hidden = !n;
  $("text").setAttribute("aria-invalid", n > 5e3 ? "true" : "false");
}
function changeText(s) {
  $("text").value = s;
  edited();
  $("text").focus();
}
function edited() {
  count();
  clearResult();
  $("status").textContent = "";
}
$("text").oninput = edited;
$("clear").onclick = () => changeText("");
$("text").onkeydown = (e) => {
  if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
    e.preventDefault();
    run();
  }
};
$("paste").onclick = async () => {
  const turn = serial;
  try {
    const s = await navigator.clipboard.readText();
    if (turn === serial && s) changeText(s);
    else if (!s) throw Error();
  } catch {
    $("text").focus();
    notify(t("clipboard"));
  }
};
function clearResult() {
  last = null;
  $("output").hidden = true;
  $("output").replaceChildren();
  $("examples").hidden = !!controller;
}
var pickerTimer;
var decodeTimer;
function feedback(key = "", type = "") {
  const status = $("status");
  status.className = type;
  status.textContent = key ? t(key) : "";
  if (key === "tooBig") status.textContent += " " + limits[kind].mb + " MB.";
}
function hint(open) {
  $("pickerHelp").hidden = !open;
  $("helpButton").setAttribute("aria-expanded", String(open));
  $("pageLink").hidden = true;
}
function cleanup() {
  serial++;
  clearTimeout(pickerTimer);
  clearTimeout(decodeTimer);
  controller?.abort();
  controller = null;
  clearResult();
  feedback();
  hint(false);
  $("pasteArea").hidden = true;
  $("photoTarget").value = "";
  const old = $("player").firstChild;
  if (old) {
    old.onerror = old.onload = old.onloadedmetadata = null;
    old.pause?.();
    old.removeAttribute("src");
    old.load?.();
  }
  $("player").replaceChildren();
  if (url2) URL.revokeObjectURL(url2);
  url2 = current = null;
  $("preview").hidden = true;
  $("pickBox").hidden = false;
  $("file").value = "";
  $("otherFile").value = "";
  $("filename").textContent = "";
  busy();
}
function fileChosen(f) {
  if (!f || controller || page < 1 || page > 2) return;
  cleanup();
  const problem = validate(kind, f);
  if (problem) {
    feedback(problem, "error");
    return;
  }
  const p = el(page === 1 ? "img" : "video"), turn = serial, video = page === 2;
  let ready = false;
  function fail(key) {
    if (turn !== serial) return;
    cleanup();
    feedback(key, "error");
  }
  function decoded() {
    if (turn !== serial || ready) return;
    const w = video ? p.videoWidth : p.naturalWidth, h = video ? p.videoHeight : p.naturalHeight;
    if (!w || !h) return fail(kind + "Decode");
    if (Math.min(w, h) < 160 || w * h > 55e6) return fail("resolution");
    if (video && (!Number.isFinite(p.duration) || p.duration < 0.5 || p.duration > 14400)) return fail("duration");
    ready = true;
    clearTimeout(decodeTimer);
    current = f;
    $("filename").textContent += " · " + w + " × " + h;
    feedback("fileReady", "ready");
    busy();
  }
  if (video) {
    p.controls = true;
    p.playsInline = true;
    p.preload = "metadata";
    p.onloadedmetadata = decoded;
  } else {
    p.alt = t("photo");
    p.onload = decoded;
  }
  p.onerror = () => fail(kind + "Decode");
  $("preview").hidden = false;
  $("pickBox").hidden = true;
  $("filename").textContent = f.name + " · " + (f.size / 1e6).toFixed(2) + " MB";
  feedback("opening", "ready");
  $("player").append(p);
  decodeTimer = setTimeout(() => fail(kind + "Decode"), 25e3);
  try {
    url2 = URL.createObjectURL(f);
    p.src = url2;
    if (video) p.load();
  } catch {
    fail("format");
  }
}
function manualPaste() {
  $("pasteArea").hidden = false;
  $("photoTarget").value = "";
  $("photoTarget").focus();
  feedback("pasteGuide", "ready");
}
$("pastePhoto").onclick = async () => {
  const turn = ++serial;
  if (!navigator.clipboard?.read) {
    manualPaste();
    return;
  }
  try {
    const items = await navigator.clipboard.read();
    for (const item of items) {
      const mime = item.types.find((m) => /^image\/(png|jpeg|webp|avif)$/i.test(m));
      if (!mime) continue;
      const blob = await item.getType(mime);
      if (turn === serial) fileChosen(new File([blob], "image." + mime.split("/")[1], { type: mime }));
      return;
    }
  } catch {
  }
  if (turn === serial) manualPaste();
};
$("photoTarget").onbeforeinput = (e) => e.preventDefault();
$("photoTarget").oninput = () => {
  $("photoTarget").value = "";
};
$("deviceFiles").onclick = async () => {
  const turn = ++serial;
  try {
    const [handle] = await window.showOpenFilePicker({ multiple: false });
    const item = await handle.getFile();
    if (turn === serial) fileChosen(item);
  } catch (e) {
    if (turn === serial && e.name !== "AbortError") {
      hint(true);
      $("otherFile").focus();
    }
  }
};
for (const input of [$("file"), $("otherFile")]) {
  input.addEventListener("click", () => {
    const started = ++serial;
    clearTimeout(pickerTimer);
    feedback("openingPicker", "ready");
    pickerTimer = setTimeout(() => {
      if (started === serial && !current && !controller && !$("pickBox").hidden) {
        hint(true);
        feedback("stuck", "error");
      }
    }, 2e3);
  });
  input.addEventListener("change", () => {
    clearTimeout(pickerTimer);
    const chosen = input.files?.[0];
    if (chosen) fileChosen(chosen);
    else feedback();
  });
  input.addEventListener("cancel", () => {
    clearTimeout(pickerTimer);
    feedback();
  });
}
$("helpButton").onclick = () => hint($("pickerHelp").hidden);
$("pageLink").onclick = () => {
  $("pageLink").select();
};
$("copyLink").onclick = async () => {
  const link2 = $("launch").href;
  const field = $("pageLink");
  field.hidden = false;
  field.value = link2;
  field.setAttribute("aria-label", t("copyLink"));
  try {
    await navigator.clipboard.writeText(link2);
    notify(t("copiedOutside"));
  } catch {
    field.focus();
    field.select();
    notify(t("manualCopy"));
  }
};
$("launch").onclick = () => {
  hint(true);
  $("pageLink").hidden = false;
  $("pageLink").value = $("launch").href;
};
$("remove").onclick = () => {
  cleanup();
  $("file").focus();
};
$("media").ondragover = (e) => {
  e.preventDefault();
  $("drop").classList.add("hover");
};
$("media").ondragleave = () => $("drop").classList.remove("hover");
$("media").ondrop = (e) => {
  e.preventDefault();
  $("drop").classList.remove("hover");
  fileChosen(e.dataTransfer.files[0]);
};
document.addEventListener("paste", (e) => {
  if ((page === 1 || page === 2) && !controller && e.clipboardData?.files?.length) {
    e.preventDefault();
    fileChosen(e.clipboardData.files[0]);
  }
});
var demos = [["cam", "photo.jpg", "image/jpeg"], ["gen", "ai.png", "image/png"], ["clip", "selale.mp4", "video/mp4"]];
async function loadDemo(b, name, mime) {
  if (controller) return;
  const turn = ++serial;
  clearTimeout(pickerTimer);
  b.disabled = true;
  feedback("opening", "ready");
  try {
    const r = await fetch("./samples/" + name);
    if (!r.ok) throw Error();
    const data = await r.blob();
    if (turn === serial) {
      fileChosen(new File([data], name.split("/").pop(), { type: mime }));
      $("preview").scrollIntoView({ block: "center" });
    }
  } catch {
    if (turn === serial) feedback("fail", "error");
  } finally {
    b.disabled = false;
  }
}
function examples() {
  $("examples").hidden = !!last || !!controller;
  $("more").hidden = page !== 0;
  $("cards").replaceChildren();
  $("collection").replaceChildren();
  if (page === 1 || page === 2) $("collection").append(collection(kind, li, t, el, loadDemo));
  if (!page && li === 0 && [1, 3, 4].includes(group)) {
    for (const [ic, title, msg] of group === 3 ? [
      ["alert", "Soruşturma iddiası", "Adınız FETÖ dosyasında geçiyor, hemen bu numaraya geri dönüş yapın."],
      ["lock", "Kod talebi", "Güvenlik birimi, size gelen kodu okuyabilir misiniz?"],
      ["clock", "Planlı bakım", "24 Ekim 03.00–05.00 arası planlı bakım yapılacaktır. Bilginize."]
    ] : group === 4 ? [
      ["box", "Adres güncelleme", "Kargonuz adres hatası nedeniyle teslim edilemedi. 1,90 TL adres güncelleme ücretini ödeyin: kargo-adres-guncelle.example"],
      ["bubble", "Hesap uyarısı", "WhatsApp hesabın kapanmasın diye bu mesajı 10 kişiye ilet."],
      ["book", "Ödev mesajı", "Kod örneğini sınıf grubuna iletir misin?"]
    ] : [
      ["wallet", "HGS borcu", "Geçiş ücreti bildirimi. Sorgulama için otoyol.example"],
      ["box", "Evde paketleme", "Evde paketleme başvurunuz onaylandı. Kimliğinizin iki yüzünü WhatsApp’tan gönderin."],
      ["alert", "Sahte dosya bildirimi", "Hakkınızda MASAK dosyası var. Hukuk büromuzla iletişime geçin."]
    ]) {
      const b = el("button", "sample " + ic), v = el("span", "badge"), label = el("span", "sampleLabel");
      v.append(icon(ic));
      label.append(el("b", "", title), el("span", "excerpt", msg));
      b.append(v, label);
      b.onclick = () => changeText(msg);
      $("cards").append(b);
    }
  } else if (!page) for (const k of group ? ["gift", "life", "clock"] : ["bank", "box", "person"]) {
    const b = el("button", "sample " + k), v = el("span", "badge"), label = el("span", "sampleLabel");
    v.append(icon(k));
    label.append(el("b", "", t(k)), el("span", "excerpt", t(k + "Msg")));
    b.append(v, label);
    b.onclick = () => changeText(t(k + "Msg"));
    $("cards").append(b);
  }
  else for (const [k, name, mime] of page === 1 ? demos.slice(0, 2) : page === 2 ? demos.slice(2) : []) {
    const b = button(icons[page], k, () => loadDemo(b, name, mime), "sample demo");
    $("cards").append(b);
  }
}
$("more").onclick = () => {
  group = (group + 1) % (li === 0 ? 5 : 2);
  examples();
};
function busy() {
  const loading = !!controller;
  $("run").hidden = !!page && !current && !loading;
  fill($("run"), loading ? "close" : "search", loading ? "stop" : page ? "runFile" : "run");
  $("run").classList.toggle("cancel", loading);
  $("progress").hidden = !loading || !page;
  if (!loading) {
    $("eta").hidden = true;
    $("quick").hidden = true;
    $("earlyLevel").textContent = "";
  } else if (!$("quick").hidden) $("earlyLevel").textContent = t($("earlyLevel").dataset.kind);
  $("examples").hidden = !!last || loading;
  for (const id of ["text", "clear", "paste", "remove", "file", "otherFile", "dual"]) $(id).disabled = loading;
}
async function loadWeights(signal) {
  if (weights) return weights;
  const timeout = new AbortController(), cancel = () => timeout.abort(), timer = setTimeout(cancel, 8e3);
  signal.addEventListener("abort", cancel);
  try {
    const r = await fetch("./sms-v4.bin", { signal: timeout.signal });
    if (!r.ok) throw Error();
    const w = new Float32Array(await r.arrayBuffer());
    if (w.length !== 262145 || !w.every(Number.isFinite)) throw Error();
    weights = w;
    return w;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
    signal.removeEventListener("abort", cancel);
  }
}
async function run() {
  if (controller) {
    controller.abort();
    controller = null;
    busy();
    feedback("cancelled");
    return;
  }
  if (page && !current) return;
  const raw = $("text").value;
  if (!page && (!/[\p{L}\p{N}]/u.test(raw) || raw.length > 5e3)) {
    $("status").textContent = t("bad");
    $("text").focus();
    return;
  }
  clearResult();
  serial++;
  feedback();
  const job = controller = new AbortController();
  busy();
  $("progress").removeAttribute("value");
  $("status").textContent = t("loaded");
  try {
    let r;
    if (!page) {
      const w = await loadWeights(job.signal);
      if (job.signal.aborted) return;
      r = { ...check(raw, w), fallback: !w };
    } else {
      $("player").querySelector("video")?.pause();
      let started = 0;
      r = await inspect(kind, current, $("player").firstChild, job.signal, (key, n, d, at, duration) => {
        if (job.signal.aborted) return;
        if (key === "preliminary") {
          $("earlyLevel").dataset.kind = at;
          $("earlyLevel").textContent = t(at);
          const noteKey = duration === "start" ? "startNote" : "earlyNote";
          $("earlyNote").dataset.t = noteKey;
          $("earlyNote").textContent = t(noteKey);
          $("quick").hidden = false;
          const rect = $("quick").getBoundingClientRect();
          if (rect.top > 0 && rect.bottom > innerHeight) $("quick").scrollIntoView({ block: "center" });
          return;
        }
        const progress = $("progress"), eta = $("eta");
        progress.setAttribute("aria-label", t(key));
        eta.hidden = true;
        if (!d) {
          progress.removeAttribute("value");
          $("status").textContent = t(key);
          return;
        }
        progress.max = d;
        progress.value = n;
        const pct = Math.floor(n / d * 100);
        let status = t(key);
        if (key === "loaded" || key === "assessing" || key === "loadingSecond") status += " " + pct + "%";
        if (key === "working" || key === "checkingViews") {
          const model = key === "checkingViews" ? "PE-Small" : "PE-Tiny";
          status = model + " · " + t("working") + " " + n + " / " + d;
        }
        if (key === "scanning") {
          if (!started) started = performance.now();
          status += " · " + n + " / " + d + " · " + pct + "%";
          eta.hidden = false;
          const estimate = (performance.now() - started) * 1e-3 * (d - n) / Math.max(1, n);
          eta.textContent = timestamp(at) + " / " + timestamp(duration) + (n >= 5 && n < d ? " · " + t("remaining") + " " + timeLeft(estimate) : "");
        }
        $("status").textContent = status;
      }, $("dual").checked);
    }
    if (job.signal.aborted) return;
    last = { ...r, at: Date.now(), kind };
    $("status").textContent = "";
    showResult(true);
  } catch (e) {
    if (!job.signal.aborted) feedback(["limited", "format", "codec", "incomplete"].includes(e.message) ? e.message : page ? "fail" : "bad", "error");
  } finally {
    if (controller === job) {
      controller = null;
      busy();
    }
  }
}
$("run").onclick = () => run();
var historyKey = "doris.summaries.v1";
var levels = ["high", "caution", "notice", "unclear", "mixed", "weak", "strong", "unsure", "declared", "animated", "recurring", "partial", "likely"];
function read() {
  try {
    const data = JSON.parse(get(historyKey));
    return data.filter((q) => q && (!q.kind || modes.includes(q.kind)) && levels.includes(q.level) && Number.isFinite(q.at) && q.at > 0 && q.at < 9e13).slice(0, 30).map((q) => ({
      at: q.at,
      kind: modes.includes(q.kind) ? q.kind : "message",
      level: q.level,
      focus: q.focus === true,
      count: Number.isSafeInteger(q.count) && q.count > 0 ? q.count : null,
      codes: Array.isArray(q.codes) ? q.codes.filter((k) => typeof k === "string" && Object.hasOwn(words, k)).slice(0, 12) : []
    }));
  } catch {
    return [];
  }
}
function write(rows) {
  if (put(historyKey, JSON.stringify(rows.slice(0, 30)))) return true;
  notify(t("storage"));
  return false;
}
var clock = (n) => [Math.floor(n / 3600) || null, Math.floor(n / 60) % 60, Math.floor(n % 60)].filter((x) => x !== null).map((x) => String(x).padStart(2, "0")).join(":");
var timestamp = (s) => clock(Math.max(0, s)) + "." + String(Math.floor((Math.max(0, s) * 1e3 + 1e-5) % 1e3)).padStart(3, "0");
var timeLeft = (s) => clock(Math.ceil(s));
var note = (key) => el("p", "note", t(key));
function showResult(scroll) {
  if (!last) return;
  const { level, codes, at, kind: kind2, fallback, count: total, dim, duration, findings = [], stats } = last, x = $("output");
  x.hidden = false;
  $("examples").hidden = true;
  const message = kind2 === "message", advice = !message ? "verify" : level === "caution" && !codes.includes("link") ? "cautionPlain" : level + "Text";
  const title = el("div", "headline " + level), copy = el("div");
  copy.append(el("small", "", t("result") + " · " + t(kind2)), el("h2", "", t(level)));
  title.append(icon(level === "high" ? "alert" : ["unclear", "weak", "notice"].includes(level) ? "info" : "warn"), copy);
  x.replaceChildren(title);
  if (fallback) x.append(note("modelDown"));
  const detailText = kind2 === "photo" ? [] : findings.map(t);
  const custom = message && li === 0 && level === "high" && contextAlerts($("text").value)[0]?.note;
  if (message) {
    if (codes.length) {
      x.append(el("h3", "", t("why")));
      const flags = el("ul", "flags");
      for (const k of codes) {
        const liItem = el("li"), detail = el("details");
        detail.append(el("summary", "", t(k)), el("p", "note", li === 0 && k !== "stat" ? explanation($("text").value, k) : t(k + "Tip")));
        if (codes.length === 1) detail.open = true;
        liItem.append(detail);
        flags.append(liItem);
      }
      x.append(flags);
    }
    const local = li === 0 && level === "high" && adviceTR($("text").value);
    x.append(el("h3", "", t("advice")), el("p", "", custom || (local ? local[1] : t(advice))));
    if (local) x.append(sourceLink(turkiyeSources[local[0]]));
    x.append(note("limit"));
  } else {
    if (kind2 === "photo") {
      detailText.push(...photoEvidence(last, t, el, x), ...showSource(last, t, el, sourceLink, x));
    } else {
      const sourceLines = showSource(last, t, el, sourceLink, x);
      const summary2 = el("div", "scanSummary");
      summary2.append(el("b", "", t("complete") + " · " + total + " / " + total), el("span", "", timestamp(duration)));
      x.append(summary2);
      if (dim) x.append(note(t("dim") + " " + dim));
      if (stats?.valid) {
        detailText.push(t("frameHits") + " · " + stats.hits + " / " + stats.valid);
        if (findings.includes("across")) detailText.push(t("repeatZones") + " · " + stats.support + " / " + stats.zones);
      }
      if (detailText.length) {
        const box2 = el("section", "evidence");
        box2.append(el("h3", "", t("why")));
        for (const line of detailText) box2.append(el("p", "", line));
        x.append(box2);
      }
      detailText.push(...sourceLines);
    }
    x.append(el("p", "", t("verify")));
    const limits2 = el("details", "moreDetails");
    limits2.append(el("summary", "", t("method")), note(kind2 === "video" ? "videoMethod" : "photoMethod"), note(kind2 === "video" ? "videoLimits" : "photoInfo"), note("real"), note("compareInfo"));
    if (last.models?.length === 2) limits2.append(note("dualMethod"));
    x.append(limits2);
  }
  const tools = el("div", "actions");
  const save = button("save", "save", () => {
    if (write([{ at, kind: kind2, level, count: kind2 === "video" ? total : void 0, codes: codes || [] }, ...read().filter((q) => q.at !== at)])) {
      notify(t("saved"));
      showResult(false);
    }
  });
  if (read().some((q) => q.at === at)) {
    fill(save, "check", "saved");
    save.disabled = true;
  }
  tools.append(save, button("copy", "copy", async () => {
    const text3 = ["DORİS · " + t(kind2), t(level), ...(codes || []).map(t), ...detailText, custom || t(advice), t(message ? "limit" : kind2 === "video" ? "videoLimits" : "photoInfo"), ...kind2 === "video" ? [t("complete") + " " + total + " / " + total] : []].join("\n");
    try {
      await navigator.clipboard.writeText(text3);
      notify(t("copied"));
    } catch {
      const ta = el("textarea", "manual");
      ta.value = text3;
      ta.readOnly = true;
      x.append(ta);
      ta.select();
    }
  }), button("plus", "new", () => {
    cleanup();
    $("text").value = "";
    count();
    (page ? $("file") : $("text")).focus();
    $("panel").scrollIntoView({ block: "center" });
  }, "primary small"));
  x.append(tools);
  if (scroll) {
    x.focus({ preventScroll: true });
    x.scrollIntoView({ block: "start" });
  }
}
function historyPage(root) {
  const rows = read();
  root.append(el("h1", "", t("hist")), el("p", "", t("historyInfo")));
  if (!rows.length) {
    const none = el("div", "panel blank");
    none.append(icon("history"), el("h2", "", t("empty")), link(0, "nav", "scan", false));
    root.append(none);
    return;
  }
  const list = el("div", "panel pad");
  for (const row of rows) {
    const item = el("article", "record"), summary2 = el("div");
    summary2.append(el("small", "", t(row.kind) + " · " + new Date(row.at).toLocaleString(langs[li])), el("h3", row.level, t(row.level)));
    if (row.kind === "video") summary2.append(note(row.count ? t("complete") + " · " + row.count + " / " + row.count : row.focus ? "focusInfo" : "previous"));
    if (row.codes.length) summary2.append(el("p", "note", row.codes.map(t).join(" · ")));
    item.append(icon(icons[modes.indexOf(row.kind)]), summary2, button("trash", "delete", () => {
      if (confirm(t("delete") + "? " + t("confirm")) && write(read().filter((v) => v.at !== row.at))) secondary();
    }));
    list.append(item);
  }
  root.append(list, button("trash", "erase", () => {
    if (confirm(t("erase") + "? " + t("confirm")) && write([])) secondary();
  }));
}
function sourceLink([name, href]) {
  const a = el("a", "reference", name);
  a.href = href;
  a.target = "_blank";
  a.rel = "noopener noreferrer";
  a.prepend(icon("book"));
  return a;
}
function secondary() {
  const root = $("other");
  root.replaceChildren();
  if (page === 3) {
    historyPage(root);
    return;
  }
  root.append(el("h1", "", t("guide")));
  const guide = el("div", "panel pad");
  root.append(guide);
  for (const [key, ...lines] of [["advice", "extra", "highText"], ["help", "recover"], ["method", "modelText", "evidence"], ["photo", "photoMethod", "dualMethod", "photoInfo", "real"], ["video", "videoInfo", "videoLimits"], ["privacy", "data", "historyInfo"], ["sources"]]) {
    const section = el("section", "guide");
    section.append(el("h2", "", t(key)));
    lines.forEach((k) => section.append(el("p", "", t(k))));
    if (key === "sources") {
      const local = el("div", "refs turkiye");
      for (const item of turkiyeSources) local.append(sourceLink(item));
      section.append(el("h3", "", "Türkiye"), local);
      const links = el("div", "refs");
      links.append(sourceLink([t("credits09"), "./samples/p09/attribution.txt"]));
      for (const [name, href] of references) {
        const a = el("a", "", name);
        a.href = href;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        links.append(a);
      }
      section.append(el("h3", "", ["Diğer kaynaklar", "Other sources", "Weitere Quellen", "Autres sources", "Otras fuentes"][li]), links);
    }
    guide.append(section);
    if (page === 5 && key === "privacy" || page === 6 && key === "sources") requestAnimationFrame(() => section.scrollIntoView({ block: "start" }));
  }
}
var routeName = () => location.hash.slice(1) || new URLSearchParams(location.search).get("mod") || "analiz";
function route(name = routeName()) {
  cleanup();
  page = Math.max(0, hashes.indexOf(name));
  kind = modes[page] || "message";
  $("text").value = "";
  draw();
  window.scrollTo(0, 0);
}
document.addEventListener("click", (event) => {
  const a = event.target.closest('a[href^="#"]');
  if (!a || event.defaultPrevented || event.button !== 0 || event.shiftKey || event.ctrlKey || event.metaKey || event.altKey) return;
  const name = a.getAttribute("href").slice(1);
  if (!hashes.includes(name)) return;
  event.preventDefault();
  if (hashes[page] === name) return;
  try {
    history.pushState(null, "", "#" + name);
  } catch {
  }
  route(name);
});
var syncRoute = () => {
  if (hashes[page] !== routeName()) route();
};
window.addEventListener("popstate", syncRoute);
window.addEventListener("hashchange", syncRoute);
window.addEventListener("pagehide", () => {
  cleanup();
  $("text").value = "";
  count();
});
route();
