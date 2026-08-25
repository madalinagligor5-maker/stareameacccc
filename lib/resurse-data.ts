export interface Resursa {
  slug: string;
  titlu: string;
  minute: number;
  rezumat: string;
  continut: string[];
}

export const RESURSE: Resursa[] = [
  {
    slug: "procrastinare",
    titlu: "Când amâni un lucru simplu",
    minute: 3,
    rezumat: "Procrastinarea la ADHD nu e lene — e reglare emoțională. Câteva unelte care ajută să pornești.",
    continut: [
      "Procrastinarea nu înseamnă că nu-ți pasă. De multe ori e creierul care evită o sarcină care pare plictisitoare, grea sau vagă — nu lipsă de voință.",
      "Micșorează primul pas până devine aproape ridicol de simplu: nu „scrie raportul”, ci „deschide documentul”.",
      "Folosește „regula celor 2 minute”: promite-ți doar 2 minute de lucru. Dacă vrei să continui, continui. Dacă nu, tot ai făcut un pas.",
      "Schimbă mediul: alt loc, alt scaun, o cameră cu mai puține distrageri poate reseta senzația de blocaj.",
    ],
  },
  {
    slug: "hyperfocus",
    titlu: "Hyperfocus: cum îl folosești fără să te epuizeze",
    minute: 4,
    rezumat: "Hyperfocus-ul poate fi un superputere sau o groapă fără fund. Iată cum ții echilibrul.",
    continut: [
      "Hyperfocus-ul apare când o activitate e suficient de captivantă încât timpul dispare. E foarte productiv, dar poate „mânca” ore fără să observi.",
      "Setează un semnal exterior — o alarmă la fiecare oră — pentru că nu te poți baza pe senzația internă de timp.",
      "Pregătește dinainte apă și o gustare la îndemână, ca nevoile de bază să nu fie ignorate complet.",
      "După o sesiune de hyperfocus, oferă-ți un interval de tranziție blând înainte să treci la altceva — creierul are nevoie de câteva minute să „iasă”.",
    ],
  },
  {
    slug: "overwhelm",
    titlu: "Ce faci când totul pare prea mult",
    minute: 3,
    rezumat: "Overwhelm-ul nu se rezolvă cu mai multă organizare — se rezolvă cu mai puțină presiune imediată.",
    continut: [
      "Când ești copleșit, creierul nu mai poate prioritiza bine. Nu e momentul să faci un plan mare — e momentul să reduci la un singur lucru mic.",
      "Numește ce simți, fără să-l analizezi: „sunt copleșit acum”. Doar atât, fără să adaugi „și ar trebui să nu fiu”.",
      "Respirația lentă (inspiră 4 secunde, ține 2, expiră 5-6) calmează sistemul nervos mai repede decât orice listă de task-uri.",
      "Dacă poți, amână orice decizie care nu e urgentă chiar acum. Poate aștepta 20 de minute.",
    ],
  },
  {
    slug: "time-blindness",
    titlu: "Time blindness: de ce timpul „dispare”",
    minute: 4,
    rezumat: "Multe persoane cu ADHD simt timpul în doar două categorii: „acum” și „nu-acum”. Iată cum construiești repere.",
    continut: [
      "Time blindness înseamnă dificultate în a simți cât timp a trecut sau cât timp mai e până la ceva. Nu e despre a nu-ți păsa de oră.",
      "Folosește timere vizuale (care arată timpul rămas ca o bară care se micșorează), nu doar cifre.",
      "Adaugă „timp de tampon” între activități — presupune că totul durează cu 50% mai mult decât crezi.",
      "Leagă activitățile de repere externe („după ce se termină alarma”) mai degrabă decât de estimări interne de timp.",
    ],
  },
  {
    slug: "rutine-flexibile",
    titlu: "Rutine care se adaptează, nu care se rup",
    minute: 3,
    rezumat: "O rutină rigidă se sparge la prima zi proastă. O rutină flexibilă supraviețuiește.",
    continut: [
      "În loc de o rutină fixă „ora cu ora”, construiește o rutină cu ordine, nu cu ore exacte: mai întâi X, apoi Y, apoi Z — indiferent cât durează.",
      "Ai variante pentru energie mică, medie și mare ale aceleiași rutine, ca să nu o abandonezi complet într-o zi grea.",
      "O rutină ratată o zi nu înseamnă că trebuie s-o iei de la capăt „perfect” — o reiei de unde poți, fără nimic pierdut.",
    ],
  },
  {
    slug: "motivatie-vs-disciplina",
    titlu: "Nu ai nevoie de mai multă disciplină",
    minute: 3,
    rezumat: "Creierul ADHD răspunde la interes, urgență, noutate și conexiune emoțională — nu la voință pură.",
    continut: [
      "Dacă o sarcină pare imposibilă fără „mai multă disciplină”, problema e de multe ori structura sarcinii, nu caracterul tău.",
      "Adaugă interes artificial: un cronometru, o mică recompensă, muzică, sau fă sarcina alături de altcineva.",
      "Creează urgență reală, dar blândă: un termen scurt, vizibil, cu miză mică.",
      "Fii curios despre ce anume te ajută pe tine, nu despre ce „ar trebui” să te ajute — ADHD-ul e diferit de la o persoană la alta.",
    ],
  },
];

export function getResursa(slug: string): Resursa | undefined {
  return RESURSE.find((r) => r.slug === slug);
}
