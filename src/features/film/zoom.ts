/* The way from one room to the next. It is the same everywhere: the ceiling lifts off, the camera rises out of the room and the model of all rooms comes together below it,
   stands still for a moment, and the camera goes down into the next room. Both ways are moved by the scroll bar, take the same distance and follow the same curve, so they can only be changed together, here.
   The path of the camera between the two is worked out in engine/scene/model.ts, fly(). */

const WAY = 2.2,
  STILL = 1.0,
  EASE = 'sine.inOut' // steps of scrolling: one way in or out, and how long the model stands still
/** the numbers of the model at rest: all rooms are there and lit, the ceilings of the small ones are off */
export const MODEL = {
  model: 1,
  dive: 0,
  table: 1,
  names: 1,
  cutaway: 1,
  roof1: 0,
  roof2: 0,
  roof3: 0,
  up0: 0,
  up1: 0,
  up2: 0,
  up3: 0,
  lit0: 1,
  lit1: 1,
  lit2: 1,
  hallOn: 1,
  floor: 1,
  stage: 1,
  walls: 1,
  panels: 1,
  tiers: 1,
  seats: 1,
  shellCeiling: 1,
  fins: 1,
  doors: 0,
  house: 1.2,
  wallLamps: 1.15,
  ceilLamps: 1.1,
  stageLamps: 1,
  ceilFront: 1,
  theatre: 1,
  office: 1,
  classroom: 1,
  theatreLamps: 1,
  officeLamps: 1,
  classLamps: 1,
}
/** out of a room, from `at` on the clock of its reel. more: numbers of the room that end here. Gives the time at which the reel ends, in the middle of the rest */
export const wayOut = ({ to, set }, room, at, more?) => {
  const { dive, table, names, ['roof' + room]: roof, ...rest } = MODEL as Record<string, number>
  set({ ...rest, ...more, into: room, dive: 1, table: 0, names: 0 }, at)
  to({ ['up' + room]: 1.8 }, at, WAY * 0.4, 'power1.in')
  to({ ['roof' + room]: 0 }, at + 0.02, WAY * 0.36)
  set({ ['up' + room]: 0 }, at + WAY * 0.44)
  to({ dive: 0 }, at + 0.02, WAY, EASE)
  to({ table: 1 }, at + WAY * 0.22, WAY * 0.45)
  set({ ways: 0 }, at + WAY * 0.5)
  to({ names: 1 }, at + WAY * 0.9, 0.3)
}
/** into a room, so that its clock is 0 when the camera has arrived. gone: the rooms that nobody sees from there */
export const wayIn = ({ to, set }, gone) => {
  to({ names: 0 }, -WAY, 0.3)
  to({ dive: 1 }, -WAY, WAY, EASE)
  to({ table: 0 }, -WAY * 0.43, WAY * 0.36)
  set({ ways: 1 }, -WAY * 0.7)
  set({ model: 0, cutaway: 0, hallOn: 0, theatre: 0, ...gone }, 0)
}
/** where a reel begins if it starts before the model, and where it ends if its way out begins at a certain time */
export const before = -WAY - STILL / 2
export const after = (at) => at + WAY + STILL / 2 + 0.02
export { WAY, STILL }
