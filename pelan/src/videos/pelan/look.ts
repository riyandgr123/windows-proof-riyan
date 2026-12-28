// TOD per beat episode 10: siang kota (1-9), senja teras ibu
// kalimat tanaman (10), festival balon sore keemasan
// (11-20) agar balon merah bersinar; wajah tetap terang.
export const todForShot = (shot: number): 'rbxsoft' | 'golden' | 'rbxnight' | 'rbxnight-lit' =>
  shot >= 10 ? 'golden' : 'rbxsoft';
