import { puzzleNumber } from "@/lib/daily/date";
import type { Lineup } from "./types";

export const LINEUPS: Lineup[] = [{
  id: "liverpool-ucl-2005",
  team: "Liverpool",
  opponent: "AC Milan",
  competition: "UCL Final",
  label: "Istanbul — the comeback",
  year: 2005,
  formation: "4-4-1-1",
  primary: "#C8102E",
  secondary: "#FFFFFF",
  revealedIds: ["dudek", "carragher", "riise", "baros"],
  players: [{
    id: "dudek",
    name: "Jerzy Dudek",
    aliases: ["dudek"],
    shirt: 1,
    nationality: "Poland",
    x: 50,
    y: 8
  }, {
    id: "finnan",
    name: "Steve Finnan",
    aliases: ["finnan"],
    shirt: 3,
    nationality: "Ireland",
    x: 82,
    y: 28
  }, {
    id: "carragher",
    name: "Jamie Carragher",
    aliases: ["carragher", "carra"],
    shirt: 23,
    nationality: "England",
    x: 62,
    y: 26
  }, {
    id: "hyypia",
    name: "Sami Hyypiä",
    aliases: ["hyypia", "hyypiä"],
    shirt: 4,
    nationality: "Finland",
    x: 38,
    y: 26
  }, {
    id: "traore",
    name: "Djimi Traoré",
    aliases: ["traore", "traoré"],
    shirt: 21,
    nationality: "Mali",
    x: 18,
    y: 28
  }, {
    id: "garcia",
    name: "Luis García",
    aliases: ["luis garcia", "garcia", "luis garcía"],
    shirt: 10,
    nationality: "Spain",
    x: 78,
    y: 52
  }, {
    id: "gerrard",
    name: "Steven Gerrard",
    aliases: ["gerrard", "stevie g"],
    shirt: 8,
    nationality: "England",
    x: 58,
    y: 54
  }, {
    id: "hamann",
    name: "Dietmar Hamann",
    aliases: ["hamann", "didi hamann"],
    shirt: 16,
    nationality: "Germany",
    x: 42,
    y: 50
  }, {
    id: "riise",
    name: "John Arne Riise",
    aliases: ["riise", "john arne riise"],
    shirt: 6,
    nationality: "Norway",
    x: 22,
    y: 52
  }, {
    id: "kewell",
    name: "Harry Kewell",
    aliases: ["kewell"],
    shirt: 7,
    nationality: "Australia",
    x: 50,
    y: 70
  }, {
    id: "baros",
    name: "Milan Baroš",
    aliases: ["baros", "baroš", "milan baros"],
    shirt: 5,
    nationality: "Czechia",
    x: 50,
    y: 88
  }]
}, {
  id: "milan-ucl-2005",
  team: "AC Milan",
  opponent: "Liverpool",
  competition: "UCL Final",
  label: "Istanbul — three up",
  year: 2005,
  formation: "4-4-2",
  primary: "#FB090B",
  secondary: "#000000",
  revealedIds: ["dida", "cafu", "pirlo", "crespo"],
  players: [{
    id: "dida",
    name: "Dida",
    aliases: ["dida", "nelson dida"],
    shirt: 1,
    nationality: "Brazil",
    x: 50,
    y: 8
  }, {
    id: "cafu",
    name: "Cafu",
    aliases: ["cafu"],
    shirt: 2,
    nationality: "Brazil",
    x: 85,
    y: 28
  }, {
    id: "stam",
    name: "Jaap Stam",
    aliases: ["stam"],
    shirt: 17,
    nationality: "Netherlands",
    x: 62,
    y: 26
  }, {
    id: "nesta",
    name: "Alessandro Nesta",
    aliases: ["nesta"],
    shirt: 13,
    nationality: "Italy",
    x: 38,
    y: 26
  }, {
    id: "maldini",
    name: "Paolo Maldini",
    aliases: ["maldini"],
    shirt: 3,
    nationality: "Italy",
    x: 15,
    y: 28
  }, {
    id: "gattuso",
    name: "Gennaro Gattuso",
    aliases: ["gattuso", "ringhio"],
    shirt: 8,
    nationality: "Italy",
    x: 62,
    y: 50
  }, {
    id: "pirlo",
    name: "Andrea Pirlo",
    aliases: ["pirlo"],
    shirt: 21,
    nationality: "Italy",
    x: 50,
    y: 48
  }, {
    id: "seedorf",
    name: "Clarence Seedorf",
    aliases: ["seedorf"],
    shirt: 20,
    nationality: "Netherlands",
    x: 38,
    y: 50
  }, {
    id: "kaka",
    name: "Kaká",
    aliases: ["kaka", "ricardo kaka"],
    shirt: 22,
    nationality: "Brazil",
    x: 50,
    y: 66
  }, {
    id: "crespo",
    name: "Hernán Crespo",
    aliases: ["crespo", "hernan crespo"],
    shirt: 11,
    nationality: "Argentina",
    x: 38,
    y: 86
  }, {
    id: "sheva",
    name: "Andriy Shevchenko",
    aliases: ["shevchenko", "sheva"],
    shirt: 7,
    nationality: "Ukraine",
    x: 62,
    y: 86
  }]
}, {
  id: "man-utd-ucl-1999",
  team: "Manchester United",
  opponent: "Bayern Munich",
  competition: "UCL Final",
  label: "The Treble night in Barcelona",
  year: 1999,
  formation: "4-4-2",
  primary: "#DA291C",
  secondary: "#FBE122",
  revealedIds: ["schmeichel", "beck", "keane", "yorke"],
  players: [{
    id: "schmeichel",
    name: "Peter Schmeichel",
    aliases: ["schmeichel"],
    shirt: 1,
    nationality: "Denmark",
    x: 50,
    y: 8
  }, {
    id: "gneville",
    name: "Gary Neville",
    aliases: ["gary neville", "g neville"],
    shirt: 2,
    nationality: "England",
    x: 85,
    y: 28
  }, {
    id: "johnsen",
    name: "Ronny Johnsen",
    aliases: ["johnsen", "ronny johnsen"],
    shirt: 5,
    nationality: "Norway",
    x: 62,
    y: 26
  }, {
    id: "stam",
    name: "Jaap Stam",
    aliases: ["stam"],
    shirt: 6,
    nationality: "Netherlands",
    x: 38,
    y: 26
  }, {
    id: "irwin",
    name: "Denis Irwin",
    aliases: ["irwin"],
    shirt: 3,
    nationality: "Ireland",
    x: 15,
    y: 28
  }, {
    id: "beck",
    name: "David Beckham",
    aliases: ["beck"],
    shirt: 7,
    nationality: "England",
    x: 85,
    y: 52
  }, {
    id: "keane",
    name: "Roy Keane",
    aliases: ["keane", "roy keane"],
    shirt: 16,
    nationality: "Ireland",
    x: 62,
    y: 50
  }, {
    id: "scholes",
    name: "Paul Scholes",
    aliases: ["scholes"],
    shirt: 18,
    nationality: "England",
    x: 38,
    y: 50
  }, {
    id: "giggs",
    name: "Ryan Giggs",
    aliases: ["giggs"],
    shirt: 11,
    nationality: "Wales",
    x: 15,
    y: 52
  }, {
    id: "yorke",
    name: "Dwight Yorke",
    aliases: ["yorke"],
    shirt: 19,
    nationality: "Trinidad and Tobago",
    x: 38,
    y: 86
  }, {
    id: "cole",
    name: "Andy Cole",
    aliases: ["cole", "andy cole", "andrew cole"],
    shirt: 9,
    nationality: "England",
    x: 62,
    y: 86
  }]
}, {
  id: "spain-wc-2010",
  team: "Spain",
  opponent: "Netherlands",
  competition: "World Cup Final",
  label: "Iniesta in Johannesburg",
  year: 2010,
  formation: "4-3-3",
  primary: "#AA151B",
  secondary: "#F1BF00",
  revealedIds: ["casillas", "puyol", "xavi", "villa"],
  players: [{
    id: "casillas",
    name: "Iker Casillas",
    aliases: ["casillas", "iker"],
    shirt: 1,
    nationality: "Spain",
    x: 50,
    y: 8
  }, {
    id: "ramos",
    name: "Sergio Ramos",
    aliases: ["ramos", "sergio ramos"],
    shirt: 15,
    nationality: "Spain",
    x: 85,
    y: 28
  }, {
    id: "pique",
    name: "Gerard Piqué",
    aliases: ["pique", "piqué"],
    shirt: 3,
    nationality: "Spain",
    x: 62,
    y: 26
  }, {
    id: "puyol",
    name: "Carles Puyol",
    aliases: ["puyol"],
    shirt: 5,
    nationality: "Spain",
    x: 38,
    y: 26
  }, {
    id: "capdevila",
    name: "Joan Capdevila",
    aliases: ["capdevila"],
    shirt: 11,
    nationality: "Spain",
    x: 15,
    y: 28
  }, {
    id: "busquets",
    name: "Sergio Busquets",
    aliases: ["busquets"],
    shirt: 16,
    nationality: "Spain",
    x: 50,
    y: 46
  }, {
    id: "alonso",
    name: "Xabi Alonso",
    aliases: ["xabi alonso", "alonso"],
    shirt: 14,
    nationality: "Spain",
    x: 32,
    y: 52
  }, {
    id: "xavi",
    name: "Xavi",
    aliases: ["xavi", "xavi hernandez", "xavi hernández"],
    shirt: 8,
    nationality: "Spain",
    x: 68,
    y: 52
  }, {
    id: "iniesta",
    name: "Andrés Iniesta",
    aliases: ["iniesta", "andres iniesta"],
    shirt: 6,
    nationality: "Spain",
    x: 28,
    y: 74
  }, {
    id: "villa",
    name: "David Villa",
    aliases: ["villa", "david villa"],
    shirt: 7,
    nationality: "Spain",
    x: 50,
    y: 88
  }, {
    id: "pedro",
    name: "Pedro",
    aliases: ["pedro", "pedro rodriguez"],
    shirt: 18,
    nationality: "Spain",
    x: 72,
    y: 74
  }]
}, {
  id: "leicester-title-2016",
  team: "Leicester City",
  opponent: "Title-winning XI",
  competition: "Premier League",
  label: "5000/1 champions",
  year: 2016,
  formation: "4-4-2",
  primary: "#003090",
  secondary: "#FDBE11",
  revealedIds: ["schmeichel", "morgan", "kante", "vardy"],
  players: [{
    id: "schmeichel",
    name: "Kasper Schmeichel",
    aliases: ["schmeichel", "kasper schmeichel"],
    shirt: 1,
    nationality: "Denmark",
    x: 50,
    y: 8
  }, {
    id: "simpson",
    name: "Danny Simpson",
    aliases: ["simpson"],
    shirt: 17,
    nationality: "England",
    x: 85,
    y: 28
  }, {
    id: "morgan",
    name: "Wes Morgan",
    aliases: ["morgan", "wes morgan"],
    shirt: 5,
    nationality: "Jamaica",
    x: 62,
    y: 26
  }, {
    id: "huth",
    name: "Robert Huth",
    aliases: ["huth"],
    shirt: 6,
    nationality: "Germany",
    x: 38,
    y: 26
  }, {
    id: "fuchs",
    name: "Christian Fuchs",
    aliases: ["fuchs"],
    shirt: 28,
    nationality: "Austria",
    x: 15,
    y: 28
  }, {
    id: "mahrez",
    name: "Riyad Mahrez",
    aliases: ["mahrez"],
    shirt: 26,
    nationality: "Algeria",
    x: 85,
    y: 52
  }, {
    id: "drinkwater",
    name: "Danny Drinkwater",
    aliases: ["drinkwater"],
    shirt: 4,
    nationality: "England",
    x: 62,
    y: 50
  }, {
    id: "kante",
    name: "N'Golo Kanté",
    aliases: ["kante", "kanté", "ngolo kante"],
    shirt: 14,
    nationality: "France",
    x: 38,
    y: 50
  }, {
    id: "albrighton",
    name: "Marc Albrighton",
    aliases: ["albrighton"],
    shirt: 11,
    nationality: "England",
    x: 15,
    y: 52
  }, {
    id: "vardy",
    name: "Jamie Vardy",
    aliases: ["vardy"],
    shirt: 9,
    nationality: "England",
    x: 38,
    y: 86
  }, {
    id: "okazaki",
    name: "Shinji Okazaki",
    aliases: ["okazaki"],
    shirt: 20,
    nationality: "Japan",
    x: 62,
    y: 86
  }]
}, {
  id: "barcelona-ucl-2011",
  team: "FC Barcelona",
  opponent: "Manchester United",
  competition: "UCL Final",
  label: "Pep's Wembley masterclass",
  year: 2011,
  formation: "4-3-3",
  primary: "#A50044",
  secondary: "#004D98",
  revealedIds: ["valdes", "pique", "xavi", "messi"],
  players: [{
    id: "valdes",
    name: "Víctor Valdés",
    aliases: ["valdes", "valdés", "victor valdes"],
    shirt: 1,
    nationality: "Spain",
    x: 50,
    y: 8
  }, {
    id: "alves",
    name: "Dani Alves",
    aliases: ["alves", "dani alves"],
    shirt: 2,
    nationality: "Brazil",
    x: 85,
    y: 28
  }, {
    id: "pique",
    name: "Gerard Piqué",
    aliases: ["pique", "piqué"],
    shirt: 3,
    nationality: "Spain",
    x: 62,
    y: 26
  }, {
    id: "mascherano",
    name: "Javier Mascherano",
    aliases: ["mascherano"],
    shirt: 14,
    nationality: "Argentina",
    x: 38,
    y: 26
  }, {
    id: "abidal",
    name: "Éric Abidal",
    aliases: ["abidal", "eric abidal"],
    shirt: 22,
    nationality: "France",
    x: 15,
    y: 28
  }, {
    id: "xavi",
    name: "Xavi",
    aliases: ["xavi", "xavi hernandez"],
    shirt: 6,
    nationality: "Spain",
    x: 68,
    y: 52
  }, {
    id: "busquets",
    name: "Sergio Busquets",
    aliases: ["busquets"],
    shirt: 16,
    nationality: "Spain",
    x: 50,
    y: 46
  }, {
    id: "iniesta",
    name: "Andrés Iniesta",
    aliases: ["iniesta"],
    shirt: 8,
    nationality: "Spain",
    x: 32,
    y: 52
  }, {
    id: "pedro",
    name: "Pedro",
    aliases: ["pedro"],
    shirt: 17,
    nationality: "Spain",
    x: 78,
    y: 78
  }, {
    id: "messi",
    name: "Lionel Messi",
    aliases: ["messi", "leo messi"],
    shirt: 10,
    nationality: "Argentina",
    x: 50,
    y: 88
  }, {
    id: "villa",
    name: "David Villa",
    aliases: ["villa"],
    shirt: 7,
    nationality: "Spain",
    x: 22,
    y: 78
  }]
}, {
  id: "france-wc-1998",
  team: "France",
  opponent: "Brazil",
  competition: "World Cup Final",
  label: "Zidane's twin headers",
  year: 1998,
  formation: "4-3-2-1",
  primary: "#002395",
  secondary: "#FFFFFF",
  revealedIds: ["barthez", "desailly", "deschamps", "zidane"],
  players: [{
    id: "barthez",
    name: "Fabien Barthez",
    aliases: ["barthez"],
    shirt: 16,
    nationality: "France",
    x: 50,
    y: 8
  }, {
    id: "thuram",
    name: "Lilian Thuram",
    aliases: ["thuram"],
    shirt: 15,
    nationality: "France",
    x: 85,
    y: 28
  }, {
    id: "leboeuf",
    name: "Frank Leboeuf",
    aliases: ["leboeuf", "le boeuf"],
    shirt: 18,
    nationality: "France",
    x: 62,
    y: 26
  }, {
    id: "desailly",
    name: "Marcel Desailly",
    aliases: ["desailly"],
    shirt: 8,
    nationality: "France",
    x: 38,
    y: 26
  }, {
    id: "lizarazu",
    name: "Bixente Lizarazu",
    aliases: ["lizarazu"],
    shirt: 3,
    nationality: "France",
    x: 15,
    y: 28
  }, {
    id: "deschamps",
    name: "Didier Deschamps",
    aliases: ["deschamps"],
    shirt: 7,
    nationality: "France",
    x: 50,
    y: 46
  }, {
    id: "petit",
    name: "Emmanuel Petit",
    aliases: ["petit"],
    shirt: 17,
    nationality: "France",
    x: 32,
    y: 52
  }, {
    id: "karembeu",
    name: "Christian Karembeu",
    aliases: ["karembeu"],
    shirt: 19,
    nationality: "France",
    x: 68,
    y: 52
  }, {
    id: "zidane",
    name: "Zinedine Zidane",
    aliases: ["zidane", "zizou"],
    shirt: 10,
    nationality: "France",
    x: 42,
    y: 70
  }, {
    id: "djorkaeff",
    name: "Youri Djorkaeff",
    aliases: ["djorkaeff"],
    shirt: 6,
    nationality: "France",
    x: 58,
    y: 70
  }, {
    id: "guivarch",
    name: "Stéphane Guivarc'h",
    aliases: ["guivarch", "guivarc'h", "guivarc h"],
    shirt: 9,
    nationality: "France",
    x: 50,
    y: 88
  }]
}, {
  id: "man-city-ucl-2023",
  team: "Manchester City",
  opponent: "Inter",
  competition: "UCL Final",
  label: "The treble sealed in Istanbul",
  year: 2023,
  formation: "3-2-4-1",
  primary: "#6CABDD",
  secondary: "#1C2C5B",
  revealedIds: ["ederson", "dias", "rodri", "haaland"],
  players: [{
    id: "ederson",
    name: "Ederson",
    aliases: ["ederson"],
    shirt: 31,
    nationality: "Brazil",
    x: 50,
    y: 8
  }, {
    id: "walker",
    name: "Kyle Walker",
    aliases: ["walker"],
    shirt: 2,
    nationality: "England",
    x: 78,
    y: 28
  }, {
    id: "dias",
    name: "Rúben Dias",
    aliases: ["dias", "ruben dias", "rúben dias"],
    shirt: 3,
    nationality: "Portugal",
    x: 50,
    y: 26
  }, {
    id: "stones",
    name: "John Stones",
    aliases: ["stones"],
    shirt: 5,
    nationality: "England",
    x: 28,
    y: 30
  }, {
    id: "akanji",
    name: "Manuel Akanji",
    aliases: ["akanji"],
    shirt: 25,
    nationality: "Switzerland",
    x: 22,
    y: 42
  }, {
    id: "rodri",
    name: "Rodri",
    aliases: ["rodri", "rodrigo"],
    shirt: 16,
    nationality: "Spain",
    x: 50,
    y: 46
  }, {
    id: "gundogan",
    name: "İlkay Gündoğan",
    aliases: ["gundogan", "gündoğan", "ilkay gundogan"],
    shirt: 8,
    nationality: "Germany",
    x: 62,
    y: 52
  }, {
    id: "bernardo",
    name: "Bernardo Silva",
    aliases: ["bernardo", "bernardo silva"],
    shirt: 20,
    nationality: "Portugal",
    x: 78,
    y: 66
  }, {
    id: "debruyne",
    name: "Kevin De Bruyne",
    aliases: ["de bruyne", "kdb", "kevin de bruyne"],
    shirt: 17,
    nationality: "Belgium",
    x: 50,
    y: 66
  }, {
    id: "foden",
    name: "Phil Foden",
    aliases: ["foden"],
    shirt: 47,
    nationality: "England",
    x: 22,
    y: 66
  }, {
    id: "haaland",
    name: "Erling Haaland",
    aliases: ["haaland"],
    shirt: 9,
    nationality: "Norway",
    x: 50,
    y: 88
  }]
}, {
  id: "real-madrid-ucl-2014",
  team: "Real Madrid",
  opponent: "Atlético Madrid",
  competition: "UCL Final",
  label: "La Décima — Ramos header",
  year: 2014,
  formation: "4-3-3",
  primary: "#FEBE10",
  secondary: "#00529F",
  revealedIds: ["casillas", "ramos", "modric", "ronaldo"],
  players: [{
    id: "casillas",
    name: "Iker Casillas",
    aliases: ["casillas"],
    shirt: 1,
    nationality: "Spain",
    x: 50,
    y: 8
  }, {
    id: "carvajal",
    name: "Dani Carvajal",
    aliases: ["carvajal"],
    shirt: 15,
    nationality: "Spain",
    x: 85,
    y: 28
  }, {
    id: "pepe",
    name: "Pepe",
    aliases: ["pepe"],
    shirt: 3,
    nationality: "Portugal",
    x: 62,
    y: 26
  }, {
    id: "ramos",
    name: "Sergio Ramos",
    aliases: ["ramos"],
    shirt: 4,
    nationality: "Spain",
    x: 38,
    y: 26
  }, {
    id: "coentrao",
    name: "Fábio Coentrão",
    aliases: ["coentrao", "coentrão", "fabio coentrao"],
    shirt: 5,
    nationality: "Portugal",
    x: 15,
    y: 28
  }, {
    id: "modric",
    name: "Luka Modrić",
    aliases: ["modric", "modrić"],
    shirt: 19,
    nationality: "Croatia",
    x: 68,
    y: 52
  }, {
    id: "alonso",
    name: "Xabi Alonso",
    aliases: ["xabi alonso", "alonso"],
    shirt: 14,
    nationality: "Spain",
    x: 50,
    y: 46
  }, {
    id: "dimaria",
    name: "Ángel Di María",
    aliases: ["di maria", "dimaria", "ángel di maría"],
    shirt: 22,
    nationality: "Argentina",
    x: 32,
    y: 52
  }, {
    id: "bale",
    name: "Gareth Bale",
    aliases: ["bale"],
    shirt: 11,
    nationality: "Wales",
    x: 78,
    y: 78
  }, {
    id: "ronaldo",
    name: "Cristiano Ronaldo",
    aliases: ["ronaldo", "cr7", "cristiano"],
    shirt: 7,
    nationality: "Portugal",
    x: 50,
    y: 88
  }, {
    id: "benzema",
    name: "Karim Benzema",
    aliases: ["benzema"],
    shirt: 9,
    nationality: "France",
    x: 22,
    y: 78
  }]
}, {
  id: "italy-wc-2006",
  team: "Italy",
  opponent: "France",
  competition: "World Cup Final",
  label: "Berlin — penalties glory",
  year: 2006,
  formation: "4-4-1-1",
  primary: "#009246",
  secondary: "#FFFFFF",
  revealedIds: ["buffon", "cannavaro", "pirlo", "totti"],
  players: [{
    id: "buffon",
    name: "Gianluigi Buffon",
    aliases: ["buffon", "gigi buffon"],
    shirt: 1,
    nationality: "Italy",
    x: 50,
    y: 8
  }, {
    id: "zambrotta",
    name: "Gianluca Zambrotta",
    aliases: ["zambrotta"],
    shirt: 19,
    nationality: "Italy",
    x: 85,
    y: 28
  }, {
    id: "cannavaro",
    name: "Fabio Cannavaro",
    aliases: ["cannavaro"],
    shirt: 5,
    nationality: "Italy",
    x: 62,
    y: 26
  }, {
    id: "materazzi",
    name: "Marco Materazzi",
    aliases: ["materazzi"],
    shirt: 23,
    nationality: "Italy",
    x: 38,
    y: 26
  }, {
    id: "grosso",
    name: "Fabio Grosso",
    aliases: ["grosso"],
    shirt: 3,
    nationality: "Italy",
    x: 15,
    y: 28
  }, {
    id: "camoranesi",
    name: "Mauro Camoranesi",
    aliases: ["camoranesi"],
    shirt: 16,
    nationality: "Italy",
    x: 82,
    y: 52
  }, {
    id: "gattuso",
    name: "Gennaro Gattuso",
    aliases: ["gattuso"],
    shirt: 8,
    nationality: "Italy",
    x: 58,
    y: 48
  }, {
    id: "pirlo",
    name: "Andrea Pirlo",
    aliases: ["pirlo"],
    shirt: 21,
    nationality: "Italy",
    x: 42,
    y: 48
  }, {
    id: "perrotta",
    name: "Simone Perrotta",
    aliases: ["perrotta"],
    shirt: 20,
    nationality: "Italy",
    x: 22,
    y: 52
  }, {
    id: "totti",
    name: "Francesco Totti",
    aliases: ["totti"],
    shirt: 10,
    nationality: "Italy",
    x: 50,
    y: 70
  }, {
    id: "toni",
    name: "Luca Toni",
    aliases: ["toni"],
    shirt: 9,
    nationality: "Italy",
    x: 50,
    y: 88
  }]
}, {
  id: "germany-wc-2014",
  team: "Germany",
  opponent: "Argentina",
  competition: "World Cup Final",
  label: "Götze in extra time",
  year: 2014,
  formation: "4-2-3-1",
  primary: "#000000",
  secondary: "#DD0000",
  revealedIds: ["neuer", "lahm", "kroos", "klose"],
  players: [{
    id: "neuer",
    name: "Manuel Neuer",
    aliases: ["neuer"],
    shirt: 1,
    nationality: "Germany",
    x: 50,
    y: 8
  }, {
    id: "lahm",
    name: "Philipp Lahm",
    aliases: ["lahm"],
    shirt: 16,
    nationality: "Germany",
    x: 85,
    y: 28
  }, {
    id: "boateng",
    name: "Jérôme Boateng",
    aliases: ["boateng", "jerome boateng"],
    shirt: 20,
    nationality: "Germany",
    x: 62,
    y: 26
  }, {
    id: "hummels",
    name: "Mats Hummels",
    aliases: ["hummels"],
    shirt: 5,
    nationality: "Germany",
    x: 38,
    y: 26
  }, {
    id: "howedes",
    name: "Benedikt Höwedes",
    aliases: ["howedes", "höwedes", "hoewedes"],
    shirt: 4,
    nationality: "Germany",
    x: 15,
    y: 28
  }, {
    id: "schweini",
    name: "Bastian Schweinsteiger",
    aliases: ["schweinsteiger", "schweini"],
    shirt: 7,
    nationality: "Germany",
    x: 42,
    y: 46
  }, {
    id: "kramer",
    name: "Christoph Kramer",
    aliases: ["kramer"],
    shirt: 23,
    nationality: "Germany",
    x: 58,
    y: 46
  }, {
    id: "muller",
    name: "Thomas Müller",
    aliases: ["muller", "müller", "thomas muller"],
    shirt: 13,
    nationality: "Germany",
    x: 78,
    y: 64
  }, {
    id: "kroos",
    name: "Toni Kroos",
    aliases: ["kroos"],
    shirt: 18,
    nationality: "Germany",
    x: 50,
    y: 64
  }, {
    id: "ozil",
    name: "Mesut Özil",
    aliases: ["ozil", "özil"],
    shirt: 8,
    nationality: "Germany",
    x: 22,
    y: 64
  }, {
    id: "klose",
    name: "Miroslav Klose",
    aliases: ["klose"],
    shirt: 11,
    nationality: "Germany",
    x: 50,
    y: 88
  }]
}, {
  id: "chelsea-ucl-2012",
  team: "Chelsea",
  opponent: "Bayern Munich",
  competition: "UCL Final",
  label: "Drogba's Munich night",
  year: 2012,
  formation: "4-2-3-1",
  primary: "#034694",
  secondary: "#DBA111",
  revealedIds: ["cech", "cole", "lampard", "drogba"],
  players: [{
    id: "cech",
    name: "Petr Čech",
    aliases: ["cech", "čech", "petr cech"],
    shirt: 1,
    nationality: "Czechia",
    x: 50,
    y: 8
  }, {
    id: "bosingwa",
    name: "José Bosingwa",
    aliases: ["bosingwa", "jose bosingwa"],
    shirt: 17,
    nationality: "Portugal",
    x: 85,
    y: 28
  }, {
    id: "cahill",
    name: "Gary Cahill",
    aliases: ["cahill"],
    shirt: 24,
    nationality: "England",
    x: 62,
    y: 26
  }, {
    id: "luiz",
    name: "David Luiz",
    aliases: ["david luiz", "luiz"],
    shirt: 4,
    nationality: "Brazil",
    x: 38,
    y: 26
  }, {
    id: "cole",
    name: "Ashley Cole",
    aliases: ["ashley cole", "cole"],
    shirt: 3,
    nationality: "England",
    x: 15,
    y: 28
  }, {
    id: "mikel",
    name: "John Obi Mikel",
    aliases: ["mikel", "john obi mikel", "obi mikel"],
    shirt: 12,
    nationality: "Nigeria",
    x: 42,
    y: 46
  }, {
    id: "lampard",
    name: "Frank Lampard",
    aliases: ["lampard", "lamps"],
    shirt: 8,
    nationality: "England",
    x: 58,
    y: 46
  }, {
    id: "kalou",
    name: "Salomon Kalou",
    aliases: ["kalou"],
    shirt: 21,
    nationality: "Ivory Coast",
    x: 78,
    y: 64
  }, {
    id: "mata",
    name: "Juan Mata",
    aliases: ["mata"],
    shirt: 10,
    nationality: "Spain",
    x: 50,
    y: 64
  }, {
    id: "bertrand",
    name: "Ryan Bertrand",
    aliases: ["bertrand"],
    shirt: 34,
    nationality: "England",
    x: 22,
    y: 64
  }, {
    id: "drogba",
    name: "Didier Drogba",
    aliases: ["drogba"],
    shirt: 11,
    nationality: "Ivory Coast",
    x: 50,
    y: 88
  }]
}, {
  id: "inter-ucl-2010",
  team: "Inter Milan",
  opponent: "Bayern Munich",
  competition: "UCL Final",
  label: "Mourinho's treble Inter",
  year: 2010,
  formation: "4-2-3-1",
  primary: "#010E80",
  secondary: "#A29161",
  revealedIds: ["julio-cesar", "zanetti", "sneijder", "milito"],
  players: [{
    id: "julio-cesar",
    name: "Júlio César",
    aliases: ["julio cesar", "júlio césar"],
    shirt: 12,
    nationality: "Brazil",
    x: 50,
    y: 8
  }, {
    id: "maicon",
    name: "Maicon",
    aliases: ["maicon"],
    shirt: 13,
    nationality: "Brazil",
    x: 85,
    y: 28
  }, {
    id: "lucio",
    name: "Lúcio",
    aliases: ["lucio", "lúcio"],
    shirt: 6,
    nationality: "Brazil",
    x: 62,
    y: 26
  }, {
    id: "samuel",
    name: "Walter Samuel",
    aliases: ["samuel", "walter samuel"],
    shirt: 25,
    nationality: "Argentina",
    x: 38,
    y: 26
  }, {
    id: "zanetti",
    name: "Javier Zanetti",
    aliases: ["zanetti"],
    shirt: 4,
    nationality: "Argentina",
    x: 15,
    y: 28
  }, {
    id: "cambiasso",
    name: "Esteban Cambiasso",
    aliases: ["cambiasso"],
    shirt: 19,
    nationality: "Argentina",
    x: 42,
    y: 46
  }, {
    id: "motta",
    name: "Thiago Motta",
    aliases: ["motta", "thiago motta"],
    shirt: 8,
    nationality: "Italy",
    x: 58,
    y: 46
  }, {
    id: "eto",
    name: "Samuel Eto'o",
    aliases: ["etoo", "eto'o", "samuel eto'o"],
    shirt: 9,
    nationality: "Cameroon",
    x: 78,
    y: 64
  }, {
    id: "sneijder",
    name: "Wesley Sneijder",
    aliases: ["sneijder"],
    shirt: 10,
    nationality: "Netherlands",
    x: 50,
    y: 64
  }, {
    id: "pandev",
    name: "Gorán Pandev",
    aliases: ["pandev", "goran pandev"],
    shirt: 27,
    nationality: "North Macedonia",
    x: 22,
    y: 64
  }, {
    id: "milito",
    name: "Diego Milito",
    aliases: ["milito"],
    shirt: 22,
    nationality: "Argentina",
    x: 50,
    y: 88
  }]
}, {
  id: "bayern-ucl-2020",
  team: "Bayern Munich",
  opponent: "PSG",
  competition: "UCL Final",
  label: "Six trophies — Lisbon",
  year: 2020,
  formation: "4-2-3-1",
  primary: "#DC052D",
  secondary: "#0066B2",
  revealedIds: ["neuer", "davies", "muller", "lewandowski"],
  players: [{
    id: "neuer",
    name: "Manuel Neuer",
    aliases: ["neuer"],
    shirt: 1,
    nationality: "Germany",
    x: 50,
    y: 8
  }, {
    id: "kimmich",
    name: "Joshua Kimmich",
    aliases: ["kimmich"],
    shirt: 32,
    nationality: "Germany",
    x: 85,
    y: 28
  }, {
    id: "boateng",
    name: "Jérôme Boateng",
    aliases: ["boateng"],
    shirt: 17,
    nationality: "Germany",
    x: 62,
    y: 26
  }, {
    id: "alaba",
    name: "David Alaba",
    aliases: ["alaba"],
    shirt: 27,
    nationality: "Austria",
    x: 38,
    y: 26
  }, {
    id: "davies",
    name: "Alphonso Davies",
    aliases: ["davies", "alphonso davies"],
    shirt: 19,
    nationality: "Canada",
    x: 15,
    y: 28
  }, {
    id: "thiago",
    name: "Thiago Alcântara",
    aliases: ["thiago", "thiago alcantara"],
    shirt: 6,
    nationality: "Spain",
    x: 42,
    y: 46
  }, {
    id: "goretzka",
    name: "Leon Goretzka",
    aliases: ["goretzka"],
    shirt: 18,
    nationality: "Germany",
    x: 58,
    y: 46
  }, {
    id: "coman",
    name: "Kingsley Coman",
    aliases: ["coman"],
    shirt: 29,
    nationality: "France",
    x: 78,
    y: 64
  }, {
    id: "muller",
    name: "Thomas Müller",
    aliases: ["muller", "müller"],
    shirt: 25,
    nationality: "Germany",
    x: 50,
    y: 64
  }, {
    id: "gnabry",
    name: "Serge Gnabry",
    aliases: ["gnabry"],
    shirt: 7,
    nationality: "Germany",
    x: 22,
    y: 64
  }, {
    id: "lewandowski",
    name: "Robert Lewandowski",
    aliases: ["lewandowski", "lewy"],
    shirt: 9,
    nationality: "Poland",
    x: 50,
    y: 88
  }]
}, {
  id: "arsenal-invincibles-2004",
  team: "Arsenal",
  opponent: "Invincibles XI",
  competition: "Premier League",
  label: "Unbeaten champions",
  year: 2004,
  formation: "4-4-2",
  primary: "#EF0107",
  secondary: "#063672",
  revealedIds: ["lehmann", "campbell", "vieira", "henry"],
  players: [{
    id: "lehmann",
    name: "Jens Lehmann",
    aliases: ["lehmann"],
    shirt: 1,
    nationality: "Germany",
    x: 50,
    y: 8
  }, {
    id: "lauren",
    name: "Lauren",
    aliases: ["lauren"],
    shirt: 12,
    nationality: "Cameroon",
    x: 85,
    y: 28
  }, {
    id: "toure",
    name: "Kolo Touré",
    aliases: ["toure", "touré", "kolo toure"],
    shirt: 28,
    nationality: "Ivory Coast",
    x: 62,
    y: 26
  }, {
    id: "campbell",
    name: "Sol Campbell",
    aliases: ["campbell", "sol campbell"],
    shirt: 23,
    nationality: "England",
    x: 38,
    y: 26
  }, {
    id: "cole",
    name: "Ashley Cole",
    aliases: ["ashley cole", "cole"],
    shirt: 3,
    nationality: "England",
    x: 15,
    y: 28
  }, {
    id: "ljungberg",
    name: "Freddy Ljungberg",
    aliases: ["ljungberg", "freddie ljungberg"],
    shirt: 8,
    nationality: "Sweden",
    x: 85,
    y: 52
  }, {
    id: "vieira",
    name: "Patrick Vieira",
    aliases: ["vieira"],
    shirt: 4,
    nationality: "France",
    x: 62,
    y: 50
  }, {
    id: "gilberto",
    name: "Gilberto Silva",
    aliases: ["gilberto", "gilberto silva"],
    shirt: 19,
    nationality: "Brazil",
    x: 38,
    y: 50
  }, {
    id: "pires",
    name: "Robert Pires",
    aliases: ["pires"],
    shirt: 7,
    nationality: "France",
    x: 15,
    y: 52
  }, {
    id: "bergkamp",
    name: "Dennis Bergkamp",
    aliases: ["bergkamp"],
    shirt: 10,
    nationality: "Netherlands",
    x: 42,
    y: 78
  }, {
    id: "henry",
    name: "Thierry Henry",
    aliases: ["henry", "thierry henry"],
    shirt: 14,
    nationality: "France",
    x: 62,
    y: 86
  }]
}, {
  id: "porto-ucl-2004",
  team: "FC Porto",
  opponent: "Monaco",
  competition: "UCL Final",
  label: "Mourinho before the big move",
  year: 2004,
  formation: "4-3-1-2",
  primary: "#003893",
  secondary: "#FFFFFF",
  revealedIds: ["baia", "carvalho", "deco", "mccarthy"],
  players: [{
    id: "baia",
    name: "Vítor Baía",
    aliases: ["baia", "baía", "vitor baia"],
    shirt: 99,
    nationality: "Portugal",
    x: 50,
    y: 8
  }, {
    id: "ferreira",
    name: "Paulo Ferreira",
    aliases: ["paulo ferreira", "ferreira"],
    shirt: 17,
    nationality: "Portugal",
    x: 85,
    y: 28
  }, {
    id: "costa",
    name: "Jorge Costa",
    aliases: ["jorge costa", "costa"],
    shirt: 2,
    nationality: "Portugal",
    x: 62,
    y: 26
  }, {
    id: "carvalho",
    name: "Ricardo Carvalho",
    aliases: ["carvalho", "ricardo carvalho"],
    shirt: 4,
    nationality: "Portugal",
    x: 38,
    y: 26
  }, {
    id: "valente",
    name: "Nuno Valente",
    aliases: ["nuno valente", "valente"],
    shirt: 5,
    nationality: "Portugal",
    x: 15,
    y: 28
  }, {
    id: "costinha",
    name: "Costinha",
    aliases: ["costinha"],
    shirt: 6,
    nationality: "Portugal",
    x: 50,
    y: 44
  }, {
    id: "maniche",
    name: "Maniche",
    aliases: ["maniche"],
    shirt: 18,
    nationality: "Portugal",
    x: 68,
    y: 52
  }, {
    id: "alenichev",
    name: "Dmitri Alenichev",
    aliases: ["alenichev", "alenitchev"],
    shirt: 15,
    nationality: "Russia",
    x: 32,
    y: 52
  }, {
    id: "deco",
    name: "Deco",
    aliases: ["deco"],
    shirt: 10,
    nationality: "Portugal",
    x: 50,
    y: 66
  }, {
    id: "derlei",
    name: "Derlei",
    aliases: ["derlei"],
    shirt: 11,
    nationality: "Brazil",
    x: 38,
    y: 86
  }, {
    id: "mccarthy",
    name: "Benni McCarthy",
    aliases: ["mccarthy", "benni mccarthy"],
    shirt: 9,
    nationality: "South Africa",
    x: 62,
    y: 86
  }]
}, {
  id: "ajax-ucl-1995",
  team: "Ajax",
  opponent: "AC Milan",
  competition: "UCL Final",
  label: "Kluivert's Vienna winner",
  year: 1995,
  formation: "3-4-3",
  primary: "#D2122E",
  secondary: "#FFFFFF",
  revealedIds: ["vds", "blind", "litmanen", "kluivert"],
  players: [{
    id: "vds",
    name: "Edwin van der Sar",
    aliases: ["van der sar", "vds", "edwin van der sar"],
    shirt: 1,
    nationality: "Netherlands",
    x: 50,
    y: 8
  }, {
    id: "reiziger",
    name: "Michael Reiziger",
    aliases: ["reiziger"],
    shirt: 2,
    nationality: "Netherlands",
    x: 72,
    y: 28
  }, {
    id: "blind",
    name: "Danny Blind",
    aliases: ["blind", "danny blind"],
    shirt: 3,
    nationality: "Netherlands",
    x: 50,
    y: 26
  }, {
    id: "fdeboer",
    name: "Frank de Boer",
    aliases: ["frank de boer", "f de boer"],
    shirt: 4,
    nationality: "Netherlands",
    x: 28,
    y: 28
  }, {
    id: "rdeboer",
    name: "Ronald de Boer",
    aliases: ["ronald de boer", "r de boer"],
    shirt: 5,
    nationality: "Netherlands",
    x: 82,
    y: 50
  }, {
    id: "seedorf",
    name: "Clarence Seedorf",
    aliases: ["seedorf"],
    shirt: 10,
    nationality: "Netherlands",
    x: 62,
    y: 48
  }, {
    id: "rijkaard",
    name: "Frank Rijkaard",
    aliases: ["rijkaard"],
    shirt: 8,
    nationality: "Netherlands",
    x: 50,
    y: 44
  }, {
    id: "davids",
    name: "Edgar Davids",
    aliases: ["davids"],
    shirt: 6,
    nationality: "Netherlands",
    x: 38,
    y: 48
  }, {
    id: "overmars",
    name: "Marc Overmars",
    aliases: ["overmars"],
    shirt: 7,
    nationality: "Netherlands",
    x: 18,
    y: 50
  }, {
    id: "litmanen",
    name: "Jari Litmanen",
    aliases: ["litmanen"],
    shirt: 10,
    nationality: "Finland",
    x: 50,
    y: 70
  }, {
    id: "kluivert",
    name: "Patrick Kluivert",
    aliases: ["kluivert"],
    shirt: 9,
    nationality: "Netherlands",
    x: 50,
    y: 88
  }]
}, {
  id: "brazil-wc-2002",
  team: "Brazil",
  opponent: "Germany",
  competition: "World Cup Final",
  label: "Ronaldo's Yokohama brace",
  year: 2002,
  formation: "3-4-2-1",
  primary: "#009C3B",
  secondary: "#FFDF00",
  revealedIds: ["marcos", "cafu", "rivaldo", "ronaldo"],
  players: [{
    id: "marcos",
    name: "Marcos",
    aliases: ["marcos"],
    shirt: 1,
    nationality: "Brazil",
    x: 50,
    y: 8
  }, {
    id: "lucio",
    name: "Lúcio",
    aliases: ["lucio", "lúcio"],
    shirt: 3,
    nationality: "Brazil",
    x: 68,
    y: 26
  }, {
    id: "edmilson",
    name: "Edmílson",
    aliases: ["edmilson", "edmílson"],
    shirt: 5,
    nationality: "Brazil",
    x: 50,
    y: 26
  }, {
    id: "roque",
    name: "Roque Júnior",
    aliases: ["roque junior", "roque júnior"],
    shirt: 4,
    nationality: "Brazil",
    x: 32,
    y: 26
  }, {
    id: "cafu",
    name: "Cafu",
    aliases: ["cafu"],
    shirt: 2,
    nationality: "Brazil",
    x: 88,
    y: 50
  }, {
    id: "gilberto",
    name: "Gilberto Silva",
    aliases: ["gilberto", "gilberto silva"],
    shirt: 6,
    nationality: "Brazil",
    x: 58,
    y: 46
  }, {
    id: "kleberson",
    name: "Kléberson",
    aliases: ["kleberson", "kléberson"],
    shirt: 8,
    nationality: "Brazil",
    x: 42,
    y: 48
  }, {
    id: "rcarlos",
    name: "Roberto Carlos",
    aliases: ["roberto carlos"],
    shirt: 6,
    nationality: "Brazil",
    x: 12,
    y: 50
  }, {
    id: "ronaldinho",
    name: "Ronaldinho",
    aliases: ["ronaldinho", "ronaldinho gaucho"],
    shirt: 11,
    nationality: "Brazil",
    x: 35,
    y: 68
  }, {
    id: "rivaldo",
    name: "Rivaldo",
    aliases: ["rivaldo"],
    shirt: 10,
    nationality: "Brazil",
    x: 65,
    y: 68
  }, {
    id: "ronaldo",
    name: "Ronaldo",
    aliases: ["ronaldo", "ronaldo nazario", "fenomeno"],
    shirt: 9,
    nationality: "Brazil",
    x: 50,
    y: 88
  }]
}, {
  id: "man-utd-ucl-2008",
  team: "Manchester United",
  opponent: "Chelsea",
  competition: "UCL Final",
  label: "Moscow — Ronaldo & penalties",
  year: 2008,
  formation: "4-3-3",
  primary: "#DA291C",
  secondary: "#FBE122",
  revealedIds: ["vds", "vidic", "scholes", "ronaldo"],
  players: [{
    id: "vds",
    name: "Edwin van der Sar",
    aliases: ["van der sar", "vds"],
    shirt: 1,
    nationality: "Netherlands",
    x: 50,
    y: 8
  }, {
    id: "brown",
    name: "Wes Brown",
    aliases: ["brown", "wes brown"],
    shirt: 6,
    nationality: "England",
    x: 85,
    y: 28
  }, {
    id: "ferdinand",
    name: "Rio Ferdinand",
    aliases: ["ferdinand", "rio"],
    shirt: 5,
    nationality: "England",
    x: 62,
    y: 26
  }, {
    id: "vidic",
    name: "Nemanja Vidić",
    aliases: ["vidic", "vidić"],
    shirt: 15,
    nationality: "Serbia",
    x: 38,
    y: 26
  }, {
    id: "evra",
    name: "Patrice Evra",
    aliases: ["evra"],
    shirt: 3,
    nationality: "France",
    x: 15,
    y: 28
  }, {
    id: "hargreaves",
    name: "Owen Hargreaves",
    aliases: ["hargreaves"],
    shirt: 4,
    nationality: "England",
    x: 68,
    y: 50
  }, {
    id: "scholes",
    name: "Paul Scholes",
    aliases: ["scholes"],
    shirt: 18,
    nationality: "England",
    x: 50,
    y: 48
  }, {
    id: "carrick",
    name: "Michael Carrick",
    aliases: ["carrick"],
    shirt: 16,
    nationality: "England",
    x: 32,
    y: 50
  }, {
    id: "ronaldo",
    name: "Cristiano Ronaldo",
    aliases: ["ronaldo", "cr7", "cristiano"],
    shirt: 7,
    nationality: "Portugal",
    x: 78,
    y: 78
  }, {
    id: "tevez",
    name: "Carlos Tevez",
    aliases: ["tevez"],
    shirt: 32,
    nationality: "Argentina",
    x: 50,
    y: 88
  }, {
    id: "rooney",
    name: "Wayne Rooney",
    aliases: ["rooney", "wazza"],
    shirt: 10,
    nationality: "England",
    x: 22,
    y: 78
  }]
}, {
  id: "greece-euro-2004",
  team: "Greece",
  opponent: "Portugal",
  competition: "Euro Final",
  label: "Charisteas shocks Lisbon",
  year: 2004,
  formation: "4-4-2",
  primary: "#0D5EAF",
  secondary: "#FFFFFF",
  revealedIds: ["nikopolidis", "zagorakis", "charisteas", "seitaridis"],
  players: [{
    id: "nikopolidis",
    name: "Antonios Nikopolidis",
    aliases: ["nikopolidis"],
    shirt: 1,
    nationality: "Greece",
    x: 50,
    y: 8
  }, {
    id: "seitaridis",
    name: "Giourkas Seitaridis",
    aliases: ["seitaridis"],
    shirt: 2,
    nationality: "Greece",
    x: 85,
    y: 28
  }, {
    id: "dellas",
    name: "Traianos Dellas",
    aliases: ["dellas"],
    shirt: 5,
    nationality: "Greece",
    x: 62,
    y: 26
  }, {
    id: "kapsis",
    name: "Michalis Kapsis",
    aliases: ["kapsis"],
    shirt: 19,
    nationality: "Greece",
    x: 38,
    y: 26
  }, {
    id: "fyssas",
    name: "Takis Fyssas",
    aliases: ["fyssas"],
    shirt: 14,
    nationality: "Greece",
    x: 15,
    y: 28
  }, {
    id: "zagorakis",
    name: "Theodoros Zagorakis",
    aliases: ["zagorakis"],
    shirt: 7,
    nationality: "Greece",
    x: 62,
    y: 50
  }, {
    id: "katsouranis",
    name: "Kostas Katsouranis",
    aliases: ["katsouranis"],
    shirt: 6,
    nationality: "Greece",
    x: 38,
    y: 50
  }, {
    id: "basinas",
    name: "Angelos Basinas",
    aliases: ["basinas"],
    shirt: 8,
    nationality: "Greece",
    x: 50,
    y: 48
  }, {
    id: "giannakopoulos",
    name: "Stelios Giannakopoulos",
    aliases: ["giannakopoulos", "stelios"],
    shirt: 21,
    nationality: "Greece",
    x: 85,
    y: 52
  }, {
    id: "charisteas",
    name: "Angelos Charisteas",
    aliases: ["charisteas"],
    shirt: 9,
    nationality: "Greece",
    x: 42,
    y: 86
  }, {
    id: "vryzas",
    name: "Zisis Vryzas",
    aliases: ["vryzas"],
    shirt: 15,
    nationality: "Greece",
    x: 62,
    y: 86
  }]
}, {
  id: "tottenham-ucl-2019",
  team: "Tottenham Hotspur",
  opponent: "Liverpool",
  competition: "UCL Final",
  label: "First final — Madrid",
  year: 2019,
  formation: "4-2-3-1",
  primary: "#132257",
  secondary: "#FFFFFF",
  revealedIds: ["lloris", "alderweireld", "eriksen", "kane"],
  players: [{
    id: "lloris",
    name: "Hugo Lloris",
    aliases: ["lloris"],
    shirt: 1,
    nationality: "France",
    x: 50,
    y: 8
  }, {
    id: "trippier",
    name: "Kieran Trippier",
    aliases: ["trippier"],
    shirt: 2,
    nationality: "England",
    x: 85,
    y: 28
  }, {
    id: "alderweireld",
    name: "Toby Alderweireld",
    aliases: ["alderweireld", "toby"],
    shirt: 4,
    nationality: "Belgium",
    x: 62,
    y: 26
  }, {
    id: "vertonghen",
    name: "Jan Vertonghen",
    aliases: ["vertonghen"],
    shirt: 5,
    nationality: "Belgium",
    x: 38,
    y: 26
  }, {
    id: "rose",
    name: "Danny Rose",
    aliases: ["rose", "danny rose"],
    shirt: 3,
    nationality: "England",
    x: 15,
    y: 28
  }, {
    id: "sissoko",
    name: "Moussa Sissoko",
    aliases: ["sissoko"],
    shirt: 17,
    nationality: "France",
    x: 58,
    y: 46
  }, {
    id: "winks",
    name: "Harry Winks",
    aliases: ["winks"],
    shirt: 8,
    nationality: "England",
    x: 42,
    y: 46
  }, {
    id: "alli",
    name: "Dele Alli",
    aliases: ["dele", "alli", "dele alli"],
    shirt: 20,
    nationality: "England",
    x: 68,
    y: 64
  }, {
    id: "eriksen",
    name: "Christian Eriksen",
    aliases: ["eriksen"],
    shirt: 23,
    nationality: "Denmark",
    x: 50,
    y: 64
  }, {
    id: "son",
    name: "Son Heung-min",
    aliases: ["son", "heung-min son", "son heung-min"],
    shirt: 7,
    nationality: "South Korea",
    x: 28,
    y: 64
  }, {
    id: "kane",
    name: "Harry Kane",
    aliases: ["kane"],
    shirt: 10,
    nationality: "England",
    x: 50,
    y: 88
  }]
}, {
  id: "netherlands-wc-1974",
  team: "Netherlands",
  opponent: "West Germany",
  competition: "World Cup Final",
  label: "Total Football in Munich",
  year: 1974,
  formation: "4-3-3",
  primary: "#FF6600",
  secondary: "#FFFFFF",
  revealedIds: ["jongbloed", "suurbier", "neeskens", "cruyff"],
  players: [{
    id: "jongbloed",
    name: "Jan Jongbloed",
    aliases: ["jongbloed"],
    shirt: 8,
    nationality: "Netherlands",
    x: 50,
    y: 8
  }, {
    id: "suurbier",
    name: "Wim Suurbier",
    aliases: ["suurbier"],
    shirt: 20,
    nationality: "Netherlands",
    x: 85,
    y: 28
  }, {
    id: "risbergen",
    name: "Wim Rijsbergen",
    aliases: ["rijsbergen", "risbergen"],
    shirt: 17,
    nationality: "Netherlands",
    x: 62,
    y: 26
  }, {
    id: "haan",
    name: "Arie Haan",
    aliases: ["haan", "arie haan"],
    shirt: 2,
    nationality: "Netherlands",
    x: 38,
    y: 26
  }, {
    id: "krol",
    name: "Ruud Krol",
    aliases: ["krol"],
    shirt: 12,
    nationality: "Netherlands",
    x: 15,
    y: 28
  }, {
    id: "jansen",
    name: "Wim Jansen",
    aliases: ["jansen", "wim jansen"],
    shirt: 6,
    nationality: "Netherlands",
    x: 68,
    y: 50
  }, {
    id: "neeskens",
    name: "Johan Neeskens",
    aliases: ["neeskens"],
    shirt: 13,
    nationality: "Netherlands",
    x: 50,
    y: 48
  }, {
    id: "vanhanegem",
    name: "Wim van Hanegem",
    aliases: ["van hanegem", "hanegem"],
    shirt: 3,
    nationality: "Netherlands",
    x: 32,
    y: 50
  }, {
    id: "repp",
    name: "Johnny Rep",
    aliases: ["rep", "johnny rep"],
    shirt: 16,
    nationality: "Netherlands",
    x: 78,
    y: 78
  }, {
    id: "cruyff",
    name: "Johan Cruyff",
    aliases: ["cruyff", "cruijff"],
    shirt: 14,
    nationality: "Netherlands",
    x: 50,
    y: 88
  }, {
    id: "renselaar",
    name: "Rob Rensenbrink",
    aliases: ["rensenbrink"],
    shirt: 15,
    nationality: "Netherlands",
    x: 22,
    y: 78
  }]
}, {
  id: "denmark-euro-1992",
  team: "Denmark",
  opponent: "Germany",
  competition: "Euro Final",
  label: "The fairytale champions",
  year: 1992,
  formation: "5-3-2",
  primary: "#C8102E",
  secondary: "#FFFFFF",
  revealedIds: ["schmeichel", "olsen", "laudrup", "vilfort"],
  players: [{
    id: "schmeichel",
    name: "Peter Schmeichel",
    aliases: ["schmeichel"],
    shirt: 1,
    nationality: "Denmark",
    x: 50,
    y: 8
  }, {
    id: "sivebaek",
    name: "John Sivebæk",
    aliases: ["sivebaek", "sivebæk"],
    shirt: 2,
    nationality: "Denmark",
    x: 88,
    y: 40
  }, {
    id: "nielsen",
    name: "Kent Nielsen",
    aliases: ["kent nielsen", "nielsen"],
    shirt: 3,
    nationality: "Denmark",
    x: 68,
    y: 28
  }, {
    id: "olsen",
    name: "Lars Olsen",
    aliases: ["lars olsen", "olsen"],
    shirt: 4,
    nationality: "Denmark",
    x: 50,
    y: 26
  }, {
    id: "piechnik",
    name: "Torben Piechnik",
    aliases: ["piechnik"],
    shirt: 12,
    nationality: "Denmark",
    x: 32,
    y: 28
  }, {
    id: "christofte",
    name: "Kim Christofte",
    aliases: ["christofte"],
    shirt: 6,
    nationality: "Denmark",
    x: 12,
    y: 40
  }, {
    id: "jensen",
    name: "John Jensen",
    aliases: ["jensen", "john jensen", "faxe"],
    shirt: 7,
    nationality: "Denmark",
    x: 58,
    y: 52
  }, {
    id: "larsen",
    name: "Henrik Larsen",
    aliases: ["henrik larsen", "larsen"],
    shirt: 10,
    nationality: "Denmark",
    x: 42,
    y: 52
  }, {
    id: "laudrup",
    name: "Brian Laudrup",
    aliases: ["brian laudrup", "laudrup"],
    shirt: 11,
    nationality: "Denmark",
    x: 50,
    y: 68
  }, {
    id: "povlsen",
    name: "Flemming Povlsen",
    aliases: ["povlsen"],
    shirt: 8,
    nationality: "Denmark",
    x: 38,
    y: 86
  }, {
    id: "vilfort",
    name: "Kim Vilfort",
    aliases: ["vilfort"],
    shirt: 9,
    nationality: "Denmark",
    x: 62,
    y: 86
  }]
}, {
  id: "nottingham-forest-1979",
  team: "Nottingham Forest",
  opponent: "Malmö",
  competition: "European Cup Final",
  label: "Clough's European champions",
  year: 1979,
  formation: "4-4-2",
  primary: "#DD0000",
  secondary: "#FFFFFF",
  revealedIds: ["shilton", "burns", "robertson", "birtles"],
  players: [{
    id: "shilton",
    name: "Peter Shilton",
    aliases: ["shilton"],
    shirt: 1,
    nationality: "England",
    x: 50,
    y: 8
  }, {
    id: "anderson",
    name: "Viv Anderson",
    aliases: ["anderson", "viv anderson"],
    shirt: 2,
    nationality: "England",
    x: 85,
    y: 28
  }, {
    id: "lloyd",
    name: "Larry Lloyd",
    aliases: ["lloyd"],
    shirt: 5,
    nationality: "England",
    x: 62,
    y: 26
  }, {
    id: "burns",
    name: "Kenny Burns",
    aliases: ["burns", "kenny burns"],
    shirt: 6,
    nationality: "Scotland",
    x: 38,
    y: 26
  }, {
    id: "gray",
    name: "Frank Gray",
    aliases: ["frank gray", "gray"],
    shirt: 3,
    nationality: "Scotland",
    x: 15,
    y: 28
  }, {
    id: "oneill",
    name: "Martin O'Neill",
    aliases: ["o'neill", "oneill", "martin o'neill"],
    shirt: 8,
    nationality: "Northern Ireland",
    x: 85,
    y: 52
  }, {
    id: "mcgovern",
    name: "John McGovern",
    aliases: ["mcgovern"],
    shirt: 4,
    nationality: "Scotland",
    x: 62,
    y: 50
  }, {
    id: "bowyer",
    name: "Ian Bowyer",
    aliases: ["bowyer"],
    shirt: 11,
    nationality: "England",
    x: 38,
    y: 50
  }, {
    id: "robertson",
    name: "John Robertson",
    aliases: ["robertson", "john robertson"],
    shirt: 7,
    nationality: "Scotland",
    x: 15,
    y: 52
  }, {
    id: "woodcock",
    name: "Tony Woodcock",
    aliases: ["woodcock"],
    shirt: 10,
    nationality: "England",
    x: 42,
    y: 86
  }, {
    id: "birtles",
    name: "Garry Birtles",
    aliases: ["birtles"],
    shirt: 9,
    nationality: "England",
    x: 62,
    y: 86
  }]
}, {
  id: "chelsea-pl-2016-17",
  team: "Chelsea",
  opponent: "Title-winning XI",
  competition: "Premier League",
  label: "Conte's wing-backs storm",
  year: 2017,
  formation: "3-4-3",
  primary: "#034694",
  secondary: "#DBA111",
  revealedIds: ["courtois", "cahill", "kante", "hazard"],
  players: [{
    id: "courtois",
    name: "Thibaut Courtois",
    aliases: ["courtois"],
    shirt: 13,
    nationality: "Belgium",
    x: 50,
    y: 8
  }, {
    id: "azpilicueta",
    name: "César Azpilicueta",
    aliases: ["azpilicueta", "dave"],
    shirt: 28,
    nationality: "Spain",
    x: 72,
    y: 28
  }, {
    id: "davidluiz",
    name: "David Luiz",
    aliases: ["david luiz", "luiz"],
    shirt: 30,
    nationality: "Brazil",
    x: 50,
    y: 26
  }, {
    id: "cahill",
    name: "Gary Cahill",
    aliases: ["cahill"],
    shirt: 24,
    nationality: "England",
    x: 28,
    y: 28
  }, {
    id: "moses",
    name: "Victor Moses",
    aliases: ["moses"],
    shirt: 15,
    nationality: "Nigeria",
    x: 88,
    y: 52
  }, {
    id: "kante",
    name: "N'Golo Kanté",
    aliases: ["kante", "kanté"],
    shirt: 7,
    nationality: "France",
    x: 58,
    y: 48
  }, {
    id: "matic",
    name: "Nemanja Matić",
    aliases: ["matic", "matić"],
    shirt: 21,
    nationality: "Serbia",
    x: 42,
    y: 48
  }, {
    id: "alonso",
    name: "Marcos Alonso",
    aliases: ["marcos alonso", "alonso"],
    shirt: 3,
    nationality: "Spain",
    x: 12,
    y: 52
  }, {
    id: "pedro",
    name: "Pedro",
    aliases: ["pedro"],
    shirt: 11,
    nationality: "Spain",
    x: 72,
    y: 78
  }, {
    id: "costa",
    name: "Diego Costa",
    aliases: ["diego costa", "costa"],
    shirt: 19,
    nationality: "Spain",
    x: 50,
    y: 88
  }, {
    id: "hazard",
    name: "Eden Hazard",
    aliases: ["hazard", "eden hazard"],
    shirt: 10,
    nationality: "Belgium",
    x: 28,
    y: 78
  }]
}, {
  id: "liverpool-pl-2019-20",
  team: "Liverpool",
  opponent: "Title-winning XI",
  competition: "Premier League",
  label: "Klopp's first league crown",
  year: 2020,
  formation: "4-3-3",
  primary: "#C8102E",
  secondary: "#00B2A9",
  revealedIds: ["alison", "van-dijk", "henderson", "salah"],
  players: [{
    id: "alison",
    name: "Alisson",
    aliases: ["alisson", "alison", "alisson becker"],
    shirt: 1,
    nationality: "Brazil",
    x: 50,
    y: 8
  }, {
    id: "alexander-arnold",
    name: "Trent Alexander-Arnold",
    aliases: ["trent", "taa", "alexander-arnold", "alexander arnold"],
    shirt: 66,
    nationality: "England",
    x: 85,
    y: 28
  }, {
    id: "van-dijk",
    name: "Virgil van Dijk",
    aliases: ["van dijk", "vvd", "virgil"],
    shirt: 4,
    nationality: "Netherlands",
    x: 62,
    y: 26
  }, {
    id: "gomez",
    name: "Joe Gomez",
    aliases: ["gomez", "joe gomez"],
    shirt: 12,
    nationality: "England",
    x: 38,
    y: 26
  }, {
    id: "robertson",
    name: "Andrew Robertson",
    aliases: ["robertson", "robbo"],
    shirt: 26,
    nationality: "Scotland",
    x: 15,
    y: 28
  }, {
    id: "henderson",
    name: "Jordan Henderson",
    aliases: ["henderson", "hendo"],
    shirt: 14,
    nationality: "England",
    x: 68,
    y: 52
  }, {
    id: "fabinho",
    name: "Fabinho",
    aliases: ["fabinho"],
    shirt: 3,
    nationality: "Brazil",
    x: 50,
    y: 46
  }, {
    id: "wijnaldum",
    name: "Georginio Wijnaldum",
    aliases: ["wijnaldum", "gini"],
    shirt: 5,
    nationality: "Netherlands",
    x: 32,
    y: 52
  }, {
    id: "salah",
    name: "Mohamed Salah",
    aliases: ["salah", "mo salah"],
    shirt: 11,
    nationality: "Egypt",
    x: 78,
    y: 78
  }, {
    id: "firmino",
    name: "Roberto Firmino",
    aliases: ["firmino", "bobby firmino"],
    shirt: 9,
    nationality: "Brazil",
    x: 50,
    y: 88
  }, {
    id: "mane",
    name: "Sadio Mané",
    aliases: ["mane", "mané", "sadio mane"],
    shirt: 10,
    nationality: "Senegal",
    x: 22,
    y: 78
  }]
}];

export const LINEUP_BY_ID: Record<string, Lineup> = Object.fromEntries(
  LINEUPS.map((lineup) => [lineup.id, lineup]),
);

/** Rotation order for daily puzzles (ids into LINEUPS). */
export const DAILY_LINEUP_ORDER = [
  "liverpool-ucl-2005",
  "spain-wc-2010",
  "man-utd-ucl-1999",
  "leicester-title-2016",
  "barcelona-ucl-2011",
  "france-wc-1998",
  "chelsea-ucl-2012",
  "brazil-wc-2002",
  "real-madrid-ucl-2014",
  "italy-wc-2006",
  "man-city-ucl-2023",
  "germany-wc-2014",
  "porto-ucl-2004",
  "arsenal-invincibles-2004",
  "inter-ucl-2010",
  "ajax-ucl-1995",
  "bayern-ucl-2020",
  "man-utd-ucl-2008",
  "greece-euro-2004",
  "liverpool-pl-2019-20",
  "milan-ucl-2005",
  "tottenham-ucl-2019",
  "denmark-euro-1992",
  "chelsea-pl-2016-17",
  "nottingham-forest-1979",
  "netherlands-wc-1974",
] as const;

export function lineupForDate(date: Date = new Date()): Lineup {
  const n = puzzleNumber(date);
  const idx =
    ((n - 1) % DAILY_LINEUP_ORDER.length + DAILY_LINEUP_ORDER.length) %
    DAILY_LINEUP_ORDER.length;
  const id = DAILY_LINEUP_ORDER[idx];
  return LINEUP_BY_ID[id] ?? LINEUPS[0];
}
