// TOD per beat episode 07: siang kota (1-9), senja teras ibu
// kalimat tanaman (10), festival sore keemasan (11-20) agar
// bintang emas bersinar; wajah tetap terang key light kamera.
export const todForShot = (shot: number): 'rbxsoft' | 'golden' | 'rbxnight' | 'rbxnight-lit' =>
  shot >= 10 ? 'golden' : 'rbxsoft';
