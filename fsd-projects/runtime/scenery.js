// === SCENERY CREATION ===

/* Important Note:
    The background images will be drawn in order from top to bottom, so put the ones in the far background first, then work forward. Note that none of the background images can go in front of Hallebot.
*/

// TODO 1: Create more scenery instances
const scenery = {
  moon: {
    imageUrl: "images/backgrounds/moon.png",
    loopWidth: 0,
    instances: [{ x: 80, y: 130, width: 90, height: 90 }],
  },

  building2: {
    imageUrl: "images/backgrounds/building.png",
    loopWidth: 1400,
    instances: [
      //farthest layer (maybe lower in opacity or blurred out or overlayed with color losing saturation)
      { x: 10, width: 50, height: 500, speedX: 0 },
      { x: 130, width: 100, height: 300, speedX: 0 },
      { x: 360, width: 80, height: 250, speedX: 0 },
      { x: 1150, width: 120, height: 200, speedX: 0 }
    ]
  },
  building: {
    imageUrl: "images/backgrounds/building.png",
    loopWidth: 1400,
    instances: [
      

      //middle layer
      { x: 10, width: 100, height: 300, speedX: -1 },
      { x: 130, width: 80, height: 250, speedX: -1 },
      { x: 360, width: 120, height: 200, speedX: -1 },
      { x: 500, width: 100, height: 360, speedX: -1 },
      { x: 680, width: 80, height: 200, speedX: -1 },
      { x: 800, width: 160, height: 250, speedX: -1 },
      { x: 1100, width: 120, height: 300, speedX: -1 },
      { x: 1300, width: 160, height: 230, speedX: -1 },

      //closest layer 
      // { x: 150, width: 300, height: 300, speedX: -3 },
    ],
  },
  lamp: {
    imageUrl: "images/backgrounds/lamp.png",
    loopWidth: 1400,
    instances: [
      { x: 20, width: 50, height: 150, speedX: -1 },
      { x: 420, width: 50, height: 150, speedX: -1 },
      { x: 820, width: 50, height: 150, speedX: -1 },
      { x: 1220, width: 50, height: 150, speedX: -1 },
    ],
  },
};
