// TOD per beat episode 05: siang kota (1-9, 11-20),
// senja teras ibu kalimat tanaman (10).
export const todForShot = (shot: number): 'rbxsoft' | 'golden' | 'rbxnight' | 'rbxnight-lit' =>
  shot === 10 ? 'golden' : 'rbxsoft';
