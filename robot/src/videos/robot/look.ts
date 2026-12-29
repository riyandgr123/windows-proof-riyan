// TOD per beat episode 12: siang kota (1-9), senja teras ibu
// kalimat tanaman (10), festival gerbang sore keemasan
// (11-20) agar gerbang + tombol merah rendah bersinar; wajah terang.
export const todForShot = (shot: number): 'rbxsoft' | 'golden' | 'rbxnight' | 'rbxnight-lit' =>
  shot >= 10 ? 'golden' : 'rbxsoft';
