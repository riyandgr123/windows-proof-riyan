// TOD per beat episode 09: siang kota (1-9), senja teras ibu
// kalimat tanaman (10), festival sungai sore keemasan
// (11-20) agar bendera emas bersinar; wajah tetap terang.
export const todForShot = (shot: number): 'rbxsoft' | 'golden' | 'rbxnight' | 'rbxnight-lit' =>
  shot >= 10 ? 'golden' : 'rbxsoft';
