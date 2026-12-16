function moveScenery() {
  // TODO 2: Move background scenery based on current level speed
  for (var i = 0; i < scenery.building.instances.length ; i++){

  var buildingInstance = scenery.building.instances[i];

  buildingInstance.x += buildingInstance.speedX - currentLevel.speed;

  if (buildingInstance.x + buildingInstance.width < 0){
    buildingInstance.x = scenery.building.loopWidth;
   }
  } 

  for (var i = 0; i < scenery.building2.instances.length ; i++){

  var building2Instance = scenery.building2.instances[i];

  building2Instance.x += building2Instance.speedX - currentLevel.speed;

  if (building2Instance.x + building2Instance.width < 0){
    building2Instance.x = scenery.building2.loopWidth;
   }
  } 
  
  for (var i = 0; i < scenery.lamp.instances.length; i++){
  var lampInstance = scenery.lamp.instances[i];

  lampInstance.x += lampInstance.speedX - currentLevel.speed;

  if (lampInstance.x + lampInstance.width < 0){
    lampInstance.x = scenery.lamp.loopWidth;

    }
  } 
}

function generateLevel() {
  // TODO 3: Generate the current level's game objects
  for ( var i = 0; i < currentLevel.gameObjects.length; i++){
    var currentObject = currentLevel.gameObjects[i];
    create(currentObject);
    console.log(currentObject.type)
    console.log(currentObject.kind)
  }
}

function create(obj) {
  // TODO 4: Create a game object based on its type and kind
  if (obj.type === "obstacle"){
    return makeObstacle();
  } else if (obj.type === "enemy"){
      return makeEnemy();
  } else if (obj.type === "powerup"){
      return makePowerup();
  } else if (obj.type === "goal"){
      return makeGoal();
  } else if (obj.type === "platform"){
      return makePlatform();
  }

}

function filterObjects(type) {
  // TODO 5: Return only the game objects of the specified type
  // var placeholder = [];
  // for (var i = 0; i < gameObjects.length; i++){
  //   if (gameObjects === type){
  //     placeholder.push(gameObjects);
  //     return; 
  //   }
  //   console.log(placeholder);
  // }
}

function moveGameObjects(objectList) {
  // TODO 6: Move all game objects of a single type based on speeds
}

function handleProjectileCollisions() {
  // TODO 8: Handle collisions between projectiles and enemies
}

function handleHallebotGenericCollisions() {
  // TODO 9: Handle collisions between Hallebot and game objects
}

function triggerLevelTransition() {
  // TODO 10: Transition to the next level or show win screen
}
