// TOD per beat episode 11: siang kota (1-9), senja teras ibu
// kalimat tanaman (10), festival komidi sore keemasan
// (11-20) agar komidi + tombol merah bersinar; wajah terang.
export const todForShot = (shot: number): 'rbxsoft' | 'golden' | 'rbxnight' | 'rbxnight-lit' =>
  shot >= 10 ? 'golden' : 'rbxsoft';
