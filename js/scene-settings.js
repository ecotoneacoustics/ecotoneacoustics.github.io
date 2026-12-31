/* Light and picture of the rooms, for every visitor: on the homepage and in VR.
   Tune a room on the page with "Scene settings", press "Save as a file" and put the downloaded file here in place of this one.
   Percentages: 100 is as designed. Exposure (in stops), brightness, warmth and soft light: 0 is as designed. */
self.KE_SCENES = {
  button: true,             // false hides "Scene settings" from visitors; it still opens with ?tune at the end of the address

  auditorium: { exposure: 0, brightness: 0, contrast: 100, colour: 100, warmth: 0, light: 100, lamp0: 100, lamp1: 100, lamp2: 100, lamp3: 100, fill: 0, reflections: 100 },
  theatre: { exposure: 0, brightness: 0, contrast: 100, colour: 100, warmth: 0, light: 100, lamp0: 100, lamp3: 100, fill: 0, reflections: 100 },
  office: { exposure: 0, brightness: 0, contrast: 100, colour: 100, warmth: 0, light: 100, fill: 0, reflections: 100, outside: 100 },
  classroom: { exposure: 0, brightness: 0, contrast: 100, colour: 100, warmth: 0, light: 100, fill: 0, reflections: 100, outside: 100 }
}
