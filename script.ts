const meetings1 = [
  { start: "09:00", end: "09:30" },
  { start: "10:00", end: "11:00" },
];

const meetings2 = [
  { start: "09:00", end: "10:00" },
  { start: "09:45", end: "10:15" },
];

const meetings3 = [
  { start: "13:00", end: "13:30" },
  { start: "13:30", end: "14:00" },
];


// On valide le format de l'heure (HH:MM) avant de continuer.
// Si le format ne correspond pas, on retourne false.
const isValidTime = (time: string): boolean => {
  if (!/^\d{2}:\d{2}$/.test(time)) return false;
  const [hours, minutes] = time.split(":").map(Number);
  return hours >= 0 && hours <= 23 && minutes >= 0 && minutes <= 59;
};

// convertion en minute
const toMinutes = (time: string): number => {
  if (!isValidTime(time)) throw new Error(`Format invalide : "${time}", attendu HH:MM (00-23:00-59)`);
  const [hours, minutes] = time.split(":");
  return Number(hours) * 60 + Number(minutes);
};

// Vérifie si deux créneaux se chevauchent (A commence avant la fin de B ET B commence avant la fin de A)
const overlaps = (a: { start: string; end: string }, b: { start: string; end: string }): boolean =>
  toMinutes(a.start) < toMinutes(b.end) && toMinutes(b.start) < toMinutes(a.end);

// Parcourt toutes les paires de réunions et renvoie true dès qu’un chevauchement est trouvé...
const hasConflict = (meetings: { start: string; end: string }[]): boolean => {
  for (let i = 0; i < meetings.length; i++)
    for (let j = i + 1; j < meetings.length; j++)
      if (overlaps(meetings[i], meetings[j])) return true;
  return false;
};

console.log(hasConflict(meetings1));
console.log(hasConflict(meetings2));
console.log(hasConflict(meetings3));