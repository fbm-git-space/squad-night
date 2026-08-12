import { puzzleNumberFromEpoch } from "@/lib/daily/date";
import type { AnswerPlayer, CellAnswers, GridPuzzle } from "./types";

/** Squad Grid epoch: 2026-08-12 UTC. */
export const SQUAD_GRID_EPOCH_UTC = Date.UTC(2026, 7, 12);

function a(id: string, name: string, aliases: string[] = []): AnswerPlayer {
  return { id, name, aliases };
}

function cell(...answers: AnswerPlayer[]): CellAnswers {
  return { answers };
}

function cat(id: string, label: string) {
  return { id, label };
}

/**
 * Curated 3×3 Immaculate Grid–style puzzles.
 * Each cell lists well-known players who match row × column.
 */
export const PUZZLES: GridPuzzle[] = [
  {
    id: "nations-clubs-1",
    title: "Nations × Clubs",
    rows: [cat("eng", "England"), cat("fra", "France"), cat("bra", "Brazil")],
    cols: [
      cat("manutd", "Manchester United"),
      cat("realmadrid", "Real Madrid"),
      cat("chelsea", "Chelsea"),
    ],
    cells: [
      [
        cell(
          a("beckham", "David Beckham", ["Beckham", "Becks"]),
          a("rooney", "Wayne Rooney", ["Rooney", "Wazza"]),
          a("scholes", "Paul Scholes", ["Scholes"]),
          a("ferdinand", "Rio Ferdinand", ["Ferdinand", "Rio"]),
          a("gary-neville", "Gary Neville", ["Neville"]),
        ),
        cell(
          a("beckham-rm", "David Beckham", ["Beckham", "Becks"]),
          a("owen", "Michael Owen", ["Owen"]),
          a("mcmanaman", "Steve McManaman", ["McManaman", "Macca"]),
        ),
        cell(
          a("terry", "John Terry", ["Terry", "JT"]),
          a("lampard", "Frank Lampard", ["Lampard", "Lamps"]),
          a("ashley-cole", "Ashley Cole", ["Ashley Cole", "Cole"]),
          a("cahill", "Gary Cahill", ["Cahill"]),
          a("abraham", "Tammy Abraham", ["Abraham", "Tammy"]),
        ),
      ],
      [
        cell(
          a("cantona", "Eric Cantona", ["Cantona", "King Eric"]),
          a("evra", "Patrice Evra", ["Evra"]),
          a("varane-mu", "Raphaël Varane", ["Varane"]),
          a("pogba", "Paul Pogba", ["Pogba"]),
          a("martial", "Anthony Martial", ["Martial"]),
        ),
        cell(
          a("zidane", "Zinedine Zidane", ["Zidane", "Zizou"]),
          a("varane-rm", "Raphaël Varane", ["Varane"]),
          a("benzema", "Karim Benzema", ["Benzema"]),
          a("makelele-rm", "Claude Makélélé", ["Makelele", "Makélélé"]),
        ),
        cell(
          a("desailly", "Marcel Desailly", ["Desailly"]),
          a("makelele-ch", "Claude Makélélé", ["Makelele", "Makélélé"]),
          a("anelka", "Nicolas Anelka", ["Anelka"]),
          a("kante", "N'Golo Kanté", ["Kante", "Kanté"]),
          a("giroud", "Olivier Giroud", ["Giroud"]),
        ),
      ],
      [
        cell(
          a("casemiro-mu", "Casemiro", ["Casemiro"]),
          a("anderson", "Anderson", ["Anderson"]),
          a("fred", "Fred", ["Fred"]),
          a("antony", "Antony", ["Antony"]),
          a("kleberson", "Kléberson", ["Kleberson"]),
        ),
        cell(
          a("ronaldo-fen", "Ronaldo", [
            "Ronaldo",
            "Ronaldo Nazário",
            "Ronaldo Nazario",
            "Fenômeno",
            "Fenomeno",
          ]),
          a("roberto-carlos", "Roberto Carlos", ["Roberto Carlos"]),
          a("marcelo", "Marcelo", ["Marcelo"]),
          a("casemiro-rm", "Casemiro", ["Casemiro"]),
          a("kaka", "Kaká", ["Kaka", "Kaká"]),
          a("vinicius", "Vinícius Júnior", ["Vinicius", "Vini", "Vinícius"]),
        ),
        cell(
          a("david-luiz", "David Luiz", ["David Luiz", "Luiz"]),
          a("willian", "Willian", ["Willian"]),
          a("oscar", "Oscar", ["Oscar"]),
          a("ramires", "Ramires", ["Ramires"]),
          a("alex-ch", "Alex", ["Alex"]),
        ),
      ],
    ],
  },
  {
    id: "wc-nations-clubs",
    title: "World Cup nations × Clubs",
    rows: [cat("arg", "Argentina"), cat("ger", "Germany"), cat("ita", "Italy")],
    cols: [
      cat("barca", "Barcelona"),
      cat("bayern", "Bayern Munich"),
      cat("inter", "Inter Milan"),
    ],
    cells: [
      [
        cell(
          a("messi", "Lionel Messi", ["Messi", "Leo Messi"]),
          a("maradona", "Diego Maradona", ["Maradona", "Diego"]),
          a("mascherano", "Javier Mascherano", ["Mascherano"]),
          a("saviola", "Javier Saviola", ["Saviola"]),
          a("rielme", "Juan Román Riquelme", ["Riquelme"]),
        ),
        cell(
          a("caniggia", "Claudio Caniggia", ["Caniggia"]),
          a("alvarez-j", "Julián Álvarez", ["Julian Alvarez", "Álvarez", "Alvarez"]),
        ),
        cell(
          a("zanetti", "Javier Zanetti", ["Zanetti"]),
          a("milito", "Diego Milito", ["Milito"]),
          a("cambiasso", "Esteban Cambiasso", ["Cambiasso"]),
          a("lautaro", "Lautaro Martínez", ["Lautaro", "Martinez", "Martínez"]),
          a("icardi", "Mauro Icardi", ["Icardi"]),
        ),
      ],
      [
        cell(
          a("ter-stegen", "Marc-André ter Stegen", ["ter Stegen", "Stegen"]),
          a("gundogan", "İlkay Gündoğan", ["Gundogan", "Gündoğan", "Ilkay"]),
          a("schuster", "Bernd Schuster", ["Schuster"]),
        ),
        cell(
          a("muller", "Thomas Müller", ["Muller", "Müller"]),
          a("klose", "Miroslav Klose", ["Klose"]),
          a("lahm", "Philipp Lahm", ["Lahm"]),
          a("schweinsteiger", "Bastian Schweinsteiger", ["Schweinsteiger", "Schweini"]),
          a("neuer", "Manuel Neuer", ["Neuer"]),
          a("kroos-bay", "Toni Kroos", ["Kroos"]),
        ),
        cell(
          a("matthaus", "Lothar Matthäus", ["Matthaus", "Matthäus"]),
          a("klinsmann", "Jürgen Klinsmann", ["Klinsmann"]),
          a("brehme", "Andreas Brehme", ["Brehme"]),
          a("klose-int", "Miroslav Klose", ["Klose"]),
        ),
      ],
      [
        cell(
          a("zambrotta", "Gianluca Zambrotta", ["Zambrotta"]),
          a("thiago-motta", "Thiago Motta", ["Motta", "Thiago Motta"]),
        ),
        cell(a("luca-toni", "Luca Toni", ["Toni", "Luca Toni"])),
        cell(
          a("materazzi", "Marco Materazzi", ["Materazzi"]),
          a("bergomi", "Giuseppe Bergomi", ["Bergomi"]),
          a("barella", "Nicolò Barella", ["Barella", "Nicolo Barella"]),
          a("toldo", "Francesco Toldo", ["Toldo"]),
          a("balotelli", "Mario Balotelli", ["Balotelli", "Super Mario"]),
        ),
      ],
    ],
  },
  {
    id: "por-ned-esp-clubs",
    title: "Portugal · Netherlands · Spain",
    rows: [cat("por", "Portugal"), cat("ned", "Netherlands"), cat("esp", "Spain")],
    cols: [
      cat("manutd", "Manchester United"),
      cat("barca", "Barcelona"),
      cat("juve", "Juventus"),
    ],
    cells: [
      [
        cell(
          a("ronaldo-cr7", "Cristiano Ronaldo", ["Ronaldo", "CR7", "Cristiano"]),
          a("nani", "Nani", ["Nani"]),
          a("bruno", "Bruno Fernandes", ["Bruno", "Fernandes"]),
          a("quaresma-mu", "Ricardo Quaresma", ["Quaresma"]),
        ),
        cell(
          a("figo", "Luís Figo", ["Figo", "Luis Figo"]),
          a("deco", "Deco", ["Deco"]),
          a("cancelo-bar", "João Cancelo", ["Cancelo", "Joao Cancelo"]),
        ),
        cell(
          a("ronaldo-juve", "Cristiano Ronaldo", ["Ronaldo", "CR7", "Cristiano"]),
          a("cancelo-juve", "João Cancelo", ["Cancelo", "Joao Cancelo"]),
        ),
      ],
      [
        cell(
          a("vn", "Ruud van Nistelrooy", ["Van Nistelrooy", "Nistelrooy", "RvN"]),
          a("rvp", "Robin van Persie", ["Van Persie", "Persie", "RVP"]),
          a("blind", "Daley Blind", ["Blind"]),
          a("vds", "Edwin van der Sar", ["Van der Sar", "VdS"]),
          a("depay", "Memphis Depay", ["Depay", "Memphis"]),
        ),
        cell(
          a("cruyff", "Johan Cruyff", ["Cruyff", "Johan"]),
          a("neeskens", "Johan Neeskens", ["Neeskens"]),
          a("kluivert", "Patrick Kluivert", ["Kluivert"]),
          a("overmars", "Marc Overmars", ["Overmars"]),
          a("frenkie", "Frenkie de Jong", ["De Jong", "Frenkie"]),
        ),
        cell(
          a("davids-j", "Edgar Davids", ["Davids"]),
          a("bogarde", "Winston Bogarde", ["Bogarde"]),
        ),
      ],
      [
        cell(
          a("degea", "David de Gea", ["De Gea", "DeGea"]),
          a("mata", "Juan Mata", ["Mata"]),
          a("herrera", "Ander Herrera", ["Herrera"]),
        ),
        cell(
          a("iniesta2", "Andrés Iniesta", ["Iniesta"]),
          a("xavi2", "Xavi Hernández", ["Xavi"]),
          a("pique2", "Gerard Piqué", ["Pique", "Piqué"]),
          a("villa2", "David Villa", ["Villa"]),
          a("busquets2", "Sergio Busquets", ["Busquets"]),
          a("sergi-r", "Sergi Roberto", ["Sergi Roberto", "Roberto"]),
        ),
        cell(
          a("morata-j", "Álvaro Morata", ["Morata", "Alvaro Morata"]),
          a("llorente-j", "Fernando Llorente", ["Llorente"]),
        ),
      ],
    ],
  },
  {
    id: "nations-clubs-2",
    title: "Nations × Liverpool · Arsenal · Bayern",
    rows: [cat("eng", "England"), cat("fra", "France"), cat("bra", "Brazil")],
    cols: [
      cat("liv", "Liverpool"),
      cat("ars", "Arsenal"),
      cat("bayern", "Bayern Munich"),
    ],
    cells: [
      [
        cell(
          a("gerrard", "Steven Gerrard", ["Gerrard", "Stevie G"]),
          a("carragher", "Jamie Carragher", ["Carragher", "Carra"]),
          a("owen-liv", "Michael Owen", ["Owen"]),
          a("henderson", "Jordan Henderson", ["Henderson"]),
          a("trent", "Trent Alexander-Arnold", ["Trent", "TAA", "Alexander-Arnold"]),
        ),
        cell(
          a("wright", "Ian Wright", ["Wright"]),
          a("adams", "Tony Adams", ["Adams"]),
          a("walcott", "Theo Walcott", ["Walcott"]),
          a("wilshere", "Jack Wilshere", ["Wilshere"]),
          a("saka", "Bukayo Saka", ["Saka"]),
        ),
        cell(
          a("lineker-bay", "Gary Lineker", ["Lineker"]),
          a("hargreaves", "Owen Hargreaves", ["Hargreaves"]),
        ),
      ],
      [
        cell(
          a("cisse", "Djibril Cissé", ["Cisse", "Cissé"]),
          a("sakho", "Mamadou Sakho", ["Sakho"]),
          a("konate", "Ibrahima Konaté", ["Konate", "Konaté"]),
          a("letallec", "Anthony Le Tallec", ["Le Tallec"]),
        ),
        cell(
          a("henry", "Thierry Henry", ["Henry", "Titi"]),
          a("vieira", "Patrick Vieira", ["Vieira"]),
          a("petit", "Emmanuel Petit", ["Petit"]),
          a("pirès", "Robert Pirès", ["Pires", "Pirès"]),
          a("wenger-player", "William Gallas", ["Gallas"]),
        ),
        cell(
          a("ribery", "Franck Ribéry", ["Ribery", "Ribéry"]),
          a("lizarazu", "Bixente Lizarazu", ["Lizarazu"]),
          a("sagnol", "Willy Sagnol", ["Sagnol"]),
          a("coman", "Kingsley Coman", ["Coman"]),
        ),
      ],
      [
        cell(
          a("firmino", "Roberto Firmino", ["Firmino", "Bobby"]),
          a("alisson", "Alisson", ["Alisson", "Alisson Becker"]),
          a("fabinho", "Fabinho", ["Fabinho"]),
          a("coutinho-liv", "Philippe Coutinho", ["Coutinho"]),
          a("roberto-fir", "Lucas Leiva", ["Lucas", "Leiva"]),
        ),
        cell(
          a("gilberto", "Gilberto Silva", ["Gilberto"]),
          a("edu", "Edu", ["Edu"]),
          a("gabriel-mag", "Gabriel Magalhães", ["Gabriel", "Magalhaes", "Magalhães"]),
          a("martinelli", "Gabriel Martinelli", ["Martinelli"]),
          a("jesus-ars", "Gabriel Jesus", ["Jesus", "Gabi"]),
        ),
        cell(
          a("dante", "Dante", ["Dante"]),
          a("lucio", "Lúcio", ["Lucio", "Lúcio"]),
          a("ze-roberto", "Zé Roberto", ["Ze Roberto", "Zé Roberto"]),
          a("rafinha-bay", "Rafinha", ["Rafinha"]),
        ),
      ],
    ],
  },
  {
    id: "ballon-dor-clubs",
    title: "Honours × Clubs",
    rows: [
      cat("ballon", "Ballon d'Or winner"),
      cat("wc", "World Cup winner"),
      cat("ucl", "Champions League winner"),
    ],
    cols: [
      cat("manutd", "Manchester United"),
      cat("realmadrid", "Real Madrid"),
      cat("barca", "Barcelona"),
    ],
    cells: [
      [
        cell(
          a("best", "George Best", ["Best"]),
          a("charlton", "Bobby Charlton", ["Charlton"]),
          a("cr7-ballon-mu", "Cristiano Ronaldo", ["Ronaldo", "CR7", "Cristiano"]),
        ),
        cell(
          a("ronaldo-b", "Cristiano Ronaldo", ["Ronaldo", "CR7", "Cristiano"]),
          a("modric", "Luka Modrić", ["Modric", "Modrić"]),
          a("figo-b", "Luís Figo", ["Figo"]),
          a("zidane-b", "Zinedine Zidane", ["Zidane", "Zizou"]),
          a("benzema-b", "Karim Benzema", ["Benzema"]),
          a("ronaldo-fen-b", "Ronaldo", ["Ronaldo", "Fenômeno", "Fenomeno"]),
        ),
        cell(
          a("messi-b", "Lionel Messi", ["Messi"]),
          a("cruyff-b", "Johan Cruyff", ["Cruyff"]),
          a("ronaldinho", "Ronaldinho", ["Ronaldinho", "R10"]),
          a("rivaldo", "Rivaldo", ["Rivaldo"]),
          a("stoichkov", "Hristo Stoichkov", ["Stoichkov"]),
        ),
      ],
      [
        cell(
          a("charlton-wc", "Bobby Charlton", ["Charlton"]),
          a("stiles", "Nobby Stiles", ["Stiles"]),
          a("varane-wc", "Raphaël Varane", ["Varane"]),
          a("pogba-wc", "Paul Pogba", ["Pogba"]),
        ),
        cell(
          a("zidane-wc", "Zinedine Zidane", ["Zidane", "Zizou"]),
          a("ronaldo-fen-wc", "Ronaldo", ["Ronaldo", "Fenômeno", "Fenomeno"]),
          a("roberto-carlos-wc", "Roberto Carlos", ["Roberto Carlos"]),
          a("mbappe-rm", "Kylian Mbappé", ["Mbappe", "Mbappé"]),
          a("cannavaro-rm", "Fabio Cannavaro", ["Cannavaro"]),
        ),
        cell(
          a("messi-wc", "Lionel Messi", ["Messi"]),
          a("maradona-wc", "Diego Maradona", ["Maradona"]),
          a("ronaldinho-wc", "Ronaldinho", ["Ronaldinho"]),
          a("iniesta-wc", "Andrés Iniesta", ["Iniesta"]),
          a("xavi-wc", "Xavi Hernández", ["Xavi"]),
        ),
      ],
      [
        cell(
          a("ronaldo-ucl", "Cristiano Ronaldo", ["Ronaldo", "CR7"]),
          a("scholes-ucl", "Paul Scholes", ["Scholes"]),
          a("giggs", "Ryan Giggs", ["Giggs"]),
          a("vidic", "Nemanja Vidić", ["Vidic", "Vidić"]),
          a("evra-ucl", "Patrice Evra", ["Evra"]),
        ),
        cell(
          a("ronaldo-ucl-rm", "Cristiano Ronaldo", ["Ronaldo", "CR7"]),
          a("ramos", "Sergio Ramos", ["Ramos"]),
          a("kroos-ucl", "Toni Kroos", ["Kroos"]),
          a("benzema-ucl", "Karim Benzema", ["Benzema"]),
          a("modric-ucl", "Luka Modrić", ["Modric", "Modrić"]),
        ),
        cell(
          a("messi-ucl", "Lionel Messi", ["Messi"]),
          a("iniesta-ucl", "Andrés Iniesta", ["Iniesta"]),
          a("xavi-ucl", "Xavi Hernández", ["Xavi"]),
          a("pique-ucl", "Gerard Piqué", ["Pique", "Piqué"]),
          a("eto", "Samuel Eto'o", ["Eto'o", "Eto"]),
        ),
      ],
    ],
  },
  {
    id: "club-crossovers",
    title: "Played for both clubs",
    rows: [
      cat("chelsea", "Chelsea"),
      cat("manutd", "Manchester United"),
      cat("liverpool", "Liverpool"),
    ],
    cols: [
      cat("realmadrid", "Real Madrid"),
      cat("bayern", "Bayern Munich"),
      cat("barca", "Barcelona"),
    ],
    cells: [
      [
        cell(
          a("hazard", "Eden Hazard", ["Hazard"]),
          a("morata-ch", "Álvaro Morata", ["Morata"]),
          a("kepa", "Kepa Arrizabalaga", ["Kepa"]),
        ),
        cell(
          a("ballack-x", "Michael Ballack", ["Ballack"]),
          a("robben-x", "Arjen Robben", ["Robben"]),
        ),
        cell(
          a("fabregas-bar", "Cesc Fàbregas", ["Fabregas", "Fàbregas", "Cesc"]),
          a("pedro-ch", "Pedro", ["Pedro"]),
        ),
      ],
      [
        cell(
          a("beckham-x", "David Beckham", ["Beckham"]),
          a("ronaldo-x", "Cristiano Ronaldo", ["Ronaldo", "CR7"]),
          a("varane-x", "Raphaël Varane", ["Varane"]),
          a("di-maria-mu", "Ángel Di María", ["Di Maria", "Di María"]),
        ),
        cell(
          a("schweini-mu", "Bastian Schweinsteiger", ["Schweinsteiger", "Schweini"]),
          a("owen-h", "Owen Hargreaves", ["Hargreaves"]),
        ),
        cell(
          a("pique-mu", "Gerard Piqué", ["Pique", "Piqué"]),
          a("depays", "Memphis Depay", ["Depay", "Memphis"]),
        ),
      ],
      [
        cell(
          a("alonso-liv", "Xabi Alonso", ["Xabi Alonso", "Alonso"]),
          a("owen-rm", "Michael Owen", ["Owen"]),
          a("mcmanaman-x", "Steve McManaman", ["McManaman", "Macca"]),
        ),
        cell(
          a("mane-bay", "Sadio Mané", ["Mane", "Mané"]),
          a("xabi-bay", "Xabi Alonso", ["Xabi Alonso", "Alonso"]),
        ),
        cell(
          a("coutinho-x", "Philippe Coutinho", ["Coutinho"]),
          a("suarez-liv-bar", "Luis Suárez", ["Suarez", "Suárez"]),
        ),
      ],
    ],
  },
  {
    id: "sa-nations-clubs",
    title: "South America × Clubs",
    rows: [
      cat("arg", "Argentina"),
      cat("bra", "Brazil"),
      cat("uru", "Uruguay"),
    ],
    cols: [
      cat("barca", "Barcelona"),
      cat("atm", "Atlético Madrid"),
      cat("inter", "Inter Milan"),
    ],
    cells: [
      [
        cell(
          a("messi-sa", "Lionel Messi", ["Messi"]),
          a("maradona-sa", "Diego Maradona", ["Maradona"]),
          a("mascherano-sa", "Javier Mascherano", ["Mascherano"]),
          a("saviola-sa", "Javier Saviola", ["Saviola"]),
        ),
        cell(
          a("kun", "Sergio Agüero", ["Aguero", "Agüero", "Kun"]),
          a("simeone", "Diego Simeone", ["Simeone", "Cholo"]),
          a("correa", "Ángel Correa", ["Correa"]),
          a("molina", "Nahuel Molina", ["Molina"]),
        ),
        cell(
          a("zanetti-sa", "Javier Zanetti", ["Zanetti"]),
          a("milito-sa", "Diego Milito", ["Milito"]),
          a("lautaro-sa", "Lautaro Martínez", ["Lautaro"]),
          a("cambiasso-sa", "Esteban Cambiasso", ["Cambiasso"]),
        ),
      ],
      [
        cell(
          a("ronaldinho-sa", "Ronaldinho", ["Ronaldinho"]),
          a("rivaldo-sa", "Rivaldo", ["Rivaldo"]),
          a("romario", "Romário", ["Romario", "Romário"]),
          a("neymar-bar", "Neymar", ["Neymar"]),
          a("alves", "Dani Alves", ["Alves", "Dani Alves"]),
        ),
        cell(
          a("filipe", "Filipe Luís", ["Filipe Luis", "Filipe Luís"]),
          a("miranda", "Miranda", ["Miranda"]),
          a("diego", "Diego", ["Diego"]),
        ),
        cell(
          a("ronaldo-int", "Ronaldo", ["Ronaldo", "Fenômeno", "Fenomeno"]),
          a("adriano", "Adriano", ["Adriano"]),
          a("maicon", "Maicon", ["Maicon"]),
          a("coutinho-int", "Philippe Coutinho", ["Coutinho"]),
        ),
      ],
      [
        cell(a("suarez", "Luis Suárez", ["Suarez", "Suárez", "Luis Suarez"])),
        cell(
          a("godin", "Diego Godín", ["Godin", "Godín"]),
          a("gimenez", "José Giménez", ["Gimenez", "Giménez"]),
          a("suarez-atm", "Luis Suárez", ["Suarez", "Suárez"]),
        ),
        cell(
          a("forlan-int", "Diego Forlán", ["Forlan", "Forlán"]),
          a("recoba", "Álvaro Recoba", ["Recoba"]),
        ),
      ],
    ],
  },
  {
    id: "premier-era-icons",
    title: "Nations × Premier League clubs",
    rows: [
      cat("fra", "France"),
      cat("esp", "Spain"),
      cat("ger", "Germany"),
    ],
    cols: [
      cat("chelsea", "Chelsea"),
      cat("mancity", "Manchester City"),
      cat("tottenham", "Tottenham"),
    ],
    cells: [
      [
        cell(
          a("kante2", "N'Golo Kanté", ["Kante", "Kanté"]),
          a("giroud2", "Olivier Giroud", ["Giroud"]),
          a("desailly2", "Marcel Desailly", ["Desailly"]),
          a("makelele2", "Claude Makélélé", ["Makelele", "Makélélé"]),
          a("gallas-ch", "William Gallas", ["Gallas"]),
        ),
        cell(
          a("clichy", "Gaël Clichy", ["Clichy"]),
          a("nasri-mc", "Samir Nasri", ["Nasri"]),
          a("mangala", "Eliaquim Mangala", ["Mangala"]),
          a("sagna", "Bacary Sagna", ["Sagna"]),
        ),
        cell(
          a("lloris", "Hugo Lloris", ["Lloris"]),
          a("ndombele", "Tanguy Ndombele", ["Ndombele"]),
          a("nkoudou", "Georges-Kévin Nkoudou", ["Nkoudou"]),
          a("kaboul", "Younès Kaboul", ["Kaboul"]),
        ),
      ],
      [
        cell(
          a("fabregas-ch", "Cesc Fàbregas", ["Fabregas", "Fàbregas", "Cesc"]),
          a("morata-ch2", "Álvaro Morata", ["Morata"]),
          a("azpi", "César Azpilicueta", ["Azpilicueta", "Azpi"]),
          a("alonso-ch", "Marcos Alonso", ["Marcos Alonso", "Alonso"]),
        ),
        cell(
          a("silva", "David Silva", ["Silva", "David Silva"]),
          a("jesus-navas", "Jesús Navas", ["Navas", "Jesus Navas"]),
          a("rodri-mc", "Rodri", ["Rodri", "Rodrigo"]),
          a("ferran-mc", "Ferran Torres", ["Ferran", "Torres"]),
        ),
        cell(
          a("soldado", "Roberto Soldado", ["Soldado"]),
          a("llorente-sp", "Fernando Llorente", ["Llorente"]),
          a("reguilon", "Sergio Reguilón", ["Reguilon", "Reguilón"]),
        ),
      ],
      [
        cell(
          a("ballack", "Michael Ballack", ["Ballack"]),
          a("schurrle", "André Schürrle", ["Schurrle", "Schürrle"]),
          a("rudiger", "Antonio Rüdiger", ["Rudiger", "Rüdiger"]),
          a("havertz-ch", "Kai Havertz", ["Havertz"]),
        ),
        cell(
          a("gun", "İlkay Gündoğan", ["Gundogan", "Gündoğan"]),
          a("sane", "Leroy Sané", ["Sane", "Sané"]),
        ),
        cell(
          a("klinsmann-sp", "Jürgen Klinsmann", ["Klinsmann"]),
          a("freund", "Steffen Freund", ["Freund"]),
        ),
      ],
    ],
  },
];

export function squadGridPuzzleNumber(date: Date = new Date()): number {
  return puzzleNumberFromEpoch(SQUAD_GRID_EPOCH_UTC, date);
}

export function puzzleForDate(date: Date = new Date()): GridPuzzle {
  const num = squadGridPuzzleNumber(date);
  const index = ((num - 1) % PUZZLES.length + PUZZLES.length) % PUZZLES.length;
  return PUZZLES[index]!;
}

export function allPuzzleAnswers(puzzle: GridPuzzle): AnswerPlayer[] {
  const map = new Map<string, AnswerPlayer>();
  for (const row of puzzle.cells) {
    for (const c of row) {
      for (const ans of c.answers) {
        if (!map.has(ans.id)) map.set(ans.id, ans);
      }
    }
  }
  return Array.from(map.values());
}
