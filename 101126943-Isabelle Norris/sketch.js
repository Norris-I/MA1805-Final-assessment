//global variables
let PlayerX;
let PlayerY;
let playerHeight = 40;
let playerWidth = 40;
let playerSpeed = 40;
let tempBlock;
let BlockadeList = [];
let moveDirection;
let crateX;
let crateY;
let tempCrate;
let CrateList = [];
let cratesLevelOne = [[500, 220], [540, 220], [420, 260], [500, 260], [580, 260], [700, 260], [380, 300], [660,300], [420, 340], [660,340], [380, 380], [620,380], [660,380], [700,380], [500,420], [580,460], [620,460]];
let CanvasWidth;
let CanvasHeight;
let GameStarted = false;
let WinCondition = false;
let maxMoves = 18;

function preload() { //preloading all images for the game
  boxSprite = loadImage("Box 1.png");
  wallSprite = loadImage("Wall 1.png");
  forwardSprite = loadImage("BotFront.png");
  backwardSprite = loadImage("BotBack.png");
  leftSprite = loadImage("BotLeft.png");
  rightSprite = loadImage("BotRight.png");
  startScreen = loadImage("startScreen.png");
  winScreen = loadImage("Win Screen.png");
  gameOverScreen = loadImage("loseScreen.png");
  spriteList = [forwardSprite, backwardSprite, leftSprite, rightSprite];
  spriteIndex = 0;
}

function setup() {
  CanvasWidth = windowWidth;
  CanvasHeight = windowHeight;
  //createCanvas(1276, 654);
  createCanvas(CanvasWidth, CanvasHeight);
  PlayerX = 540;
  PlayerY = 500;
  
  
}

function draw() {
  if (GameStarted === false) {
    Start();
  } else if (WinCondition === true) { //check if the player has won the game
    GameWin() 
  }else if (maxMoves < 1) {
    gameOver(); // lose the game if the player runs out of moves
  } else  {
    Game();
    
  }

  
}
function Start() {
  background(25,32,52);
  image(startScreen, 150, 0, CanvasWidth-300, CanvasHeight); //starting screen for the game
 }

function Game() {
  button = createButton('Restart'); //restart button in case of a softlock or player wishes to start over
  button.position(20, 540);
  button.mousePressed(() => {
    window.location.reload();
  });
   background(25,32,52); //setting up the whole game
   fill(148, 150, 153);
   rect(380, 180, 360, 360);
   levelOne();
   player();
   fill(255);
   textSize(20);
   text("Arrow Keys to Move", 20, 280);
   text("Push boxes into each other to stack", 20, 300);
   text("and remove them", 20, 320);
   text("Moves left: " + maxMoves, 20, 340);

 }
 function GameWin() {
  background(25,32,52);
  image(winScreen, 150, 0, CanvasWidth-300, CanvasHeight);
 }

 function gameOver() {
  background(25,32,52);
  image(gameOverScreen, 150, 0, CanvasWidth-300, CanvasHeight);
 }

function player() {
  image(spriteList[spriteIndex], PlayerX, PlayerY, playerWidth, playerHeight); //draws player, goes through sprites in array
  fill(0, 0, 0);
  winbox = rect(540, 140, 40, 40);

  
}
function mouseClicked() {
  GameStarted = true;
}
function keyPressed() { //entire movement engine
if (PlayerX === 540 && PlayerY === 180) {
      WinCondition = true;
    }
  if (keyCode === LEFT_ARROW) {
    moveDirection = "left";
    spriteIndex = 2;
    if (PlayerX > 400) { //check if player is within the level borders
      PlayerX -= playerSpeed;
      for (let i = 0; i < BlockadeList.length; i++) {
        if (PlayerX === BlockadeList[i][0] && PlayerY === BlockadeList[i][1]) {
          PlayerX += playerSpeed; //if player is on a blockade, move them back
        }
      }
    }
    

  } else if (keyCode === RIGHT_ARROW) {
    moveDirection = "right";
    spriteIndex = 3;
    if (PlayerX < 740 - playerWidth) { 
      PlayerX += playerSpeed;
      for (let i = 0; i < BlockadeList.length; i++) {
        if (PlayerX === BlockadeList[i][0] && PlayerY === BlockadeList[i][1]) {
          PlayerX -= playerSpeed; //if player is on a blockade, move them back
        }
      }
    }
    

  } else if (keyCode === UP_ARROW) {
    moveDirection = "up";
    spriteIndex = 1;
    if (PlayerY > 200) {
      PlayerY -= playerSpeed;
      for (let i = 0; i < BlockadeList.length; i++) {
        if (PlayerX === BlockadeList[i][0] && PlayerY === BlockadeList[i][1]) {
          PlayerY += playerSpeed; 
        }
      }
    }
    

  } else if (keyCode === DOWN_ARROW) {
    moveDirection = "down";
    spriteIndex = 0;
    if (PlayerY < 540 - playerHeight) {
      PlayerY += playerSpeed;
      for (let i = 0; i < BlockadeList.length; i++) {
        if (PlayerX === BlockadeList[i][0] && PlayerY === BlockadeList[i][1]) {
          PlayerY -= playerSpeed; 
        }
      }
    }
    
  }
  pushBox(moveDirection); //runs the check for what direction the box was pushed (if a box is being pushed)

  maxMoves -= 1; //decrease the number of moves left by 1 each time the player moves
}


function blockade(blockadeX, blockadeY) { //adds all the blocks to a list so the player can check if they are on a blockade
  tempBlock = [];
  image(wallSprite, blockadeX, blockadeY, 40, 40);
  tempBlock.push(blockadeX);
  tempBlock.push(blockadeY);
  BlockadeList.push(tempBlock);
}

function crateMaker(crateX, crateY) { //crate placing function 
  image(boxSprite, crateX, crateY, 40, 40);
}

function crateLists(level){
  if (level === 1) {
    CrateList = cratesLevelOne;
  }
}//adds all the crates to a list so the player can check if they are on a crate


function pushBox (direction) { // checks what direction to move a pushed box and move it
  for (let i = 0; i < CrateList.length; i++) {
        if (PlayerX === CrateList[i][0] && PlayerY === CrateList[i][1]) {
          
          if (direction === "left") {
            CrateList[i][0] -= playerSpeed;
            overlapCheck(direction, i);
          } else if (direction === "right") {
            CrateList[i][0] += playerSpeed;
            overlapCheck(direction, i);
          } else if (direction === "up") {
            CrateList[i][1] -= playerSpeed;
            overlapCheck(direction, i);
          } else if (direction === "down") {
            CrateList[i][1] += playerSpeed;
            overlapCheck(direction, i);
          }
        }
      }

}
function overlapCheck(direction, listX) { //stops a box being pushed throough a blockade
  for (let i = 0; i < BlockadeList.length; i++) {
        if (CrateList[listX][0] === BlockadeList[i][0] && CrateList[listX][1] === BlockadeList[i][1]) {
          if (direction === "left") {
            CrateList[listX][0] += playerSpeed;
            PlayerX += playerSpeed;
          } else if (direction === "right") {
            CrateList[listX][0] -= playerSpeed;
            PlayerX -= playerSpeed;
          } else if (direction === "up") {
            CrateList[listX][1] += playerSpeed;
            PlayerY += playerSpeed;
          } else if (direction === "down") {
            CrateList[listX][1] -= playerSpeed;
            PlayerY -= playerSpeed;
          }
        }
    }
}

function levelOne () { //all the bloackade places for the level, crates are stored in the array
  blockade(380, 180);
  blockade(420, 180);
  blockade(460, 180);
  blockade(500, 180);
  blockade(580, 180);
  blockade(620, 180);
  blockade(660, 180);
  blockade(700, 180);

  blockade(380, 220);
  blockade(420, 220);
  blockade(460, 220);
  blockade(700, 220);

  blockade(460, 260);
  blockade(540, 260);

  blockade(460, 300);
  blockade(540, 300);
  blockade(580, 300);
  blockade(620, 300);

  blockade(460, 340);
  blockade(460, 380);

  blockade(540, 420);
  blockade(580, 420);
  blockade(620, 420);
  blockade(660, 420);
  blockade(700, 420);

  blockade(380, 460);
  blockade(660, 460);
  blockade(700, 460);

  blockade(380, 500);
  blockade(420, 500);
  blockade(460, 500);
  blockade(500, 500);
  blockade(580, 500);
  blockade(620, 500);
  blockade(660, 500);
  blockade(700, 500);


  
  crateLists(1);
  for (let i = 0; i < CrateList.length; i++) {
    crateMaker(CrateList[i][0], CrateList[i][1]);
  }

   //draw the levels boxes/blockades
}