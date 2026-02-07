class Henkilo {
  constructor(etunimet, sukunimi, kutsumanimi, syntymavuosi) {
    this.etunimet = etunimet;
    this.sukunimi = sukunimi;
    this.kutsumanimi = kutsumanimi;
    this.syntymavuosi = syntymavuosi;
  }
}

class Urheilija extends Henkilo {
  constructor(
    etunimet,
    sukunimi,
    kutsumanimi,
    syntymavuosi,
    kuva,
    paino,
    laji,
    saavutukset,
  ) {
    super(etunimet, sukunimi, kutsumanimi, syntymavuosi);
    this._kuva = kuva;
    this._paino = paino;
    this._laji = laji;
    this._saavutukset = saavutukset;
  }
  get painoKg() {
    return this._paino;
  }

  set painoKg(uusiPaino) {
    this._paino = uusiPaino;
  }

  tulosta() {
    console.log("Nimi: ", this.etunimet, this.sukunimi);
    console.log("Kutsumanimi: ", this.kutsumanimi);
    console.log("Syntymävuosi: ", this.syntymavuosi);
    console.log("Laji: ", this._laji);
    console.log("Paino: ", this._paino);
    console.log("Saavutukset: ", this._saavutukset);
    console.log("Kuva: ", this._kuva);
  }
}

//esimerkit urheilijoista

const u1 = new Urheilija(
  "Sara",
  "Luistin",
  "Sara",
  2000,
  "./skating.jpg",
  50,
  "Taitoluistelu",
  ["SM-kulta", "Olympia hopea"],
);

const u2 = new Urheilija(
  "Nea",
  "Vinopenkki",
  "Nella",
  1990,
  "./lifting.jpg",
  70,
  "Painonnosto",
  ["EM - kulta"],
);

u1.tulosta();
u2.tulosta();
