// TOD per beat: siang kota (1-8), senja teras kakek + festival mulai
// (9-11), malam festival lampion menyala (12-17), pagi baru (18-19).
export const todForShot = (shot: number): 'rbxsoft' | 'golden' | 'rbxnight' | 'rbxnight-lit' =>
  shot <= 8 ? 'rbxsoft' : shot <= 11 ? 'golden' : shot <= 17 ? 'rbxnight-lit' : 'rbxsoft';
