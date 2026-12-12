// Create an Images object to hold the Image instances for the player and the enemy.
const Images = {
  player: new Image(), // The Image instance for the player.
  enemy: new Image(),
  collectible: new Image(),// The Image instance for the enemy.
  tile : new Image(),
  checkpoint: new Image(),
  checkpoint2: new Image(),
  projectile: new Image(),
  background: new Image(),
  endBackground: new Image(),
  GOBackground: new Image(),
  endgoal: new Image()
};

// Create an AudioFiles object to hold the file paths of the audio resources.
const AudioFiles = {
  jump: './resources/audio/whoosh.mp3', 
  fire: './resources/audio/retro-laser.mp3',
  collect: './resources/audio/retro-video-game-coin-pickup-38299.mp3',// The file path of the jump sound.
  walk: './resources/audio/snow-step-1-81064.mp3' // The file path of the collect sound.
  // Add more audio file paths as needed
};

// Set the source of the player image.
Images.player.src = './resources/images/player/player.png'; // Update the image path
Images.tile.src = './resources/images/GrassMid.png';
// Set the source of the enemy image.
Images.enemy.src = './resources/images/enemy/enemy.png'; // Update the image path
Images.collectible.src = "./resources/images/collectible/star.png";
Images.checkpoint.src = "./resources/images/checkpoint_off.png";
Images.checkpoint2.src = "./resources/images/checkpoint_off.png";
Images.projectile.src = "./resources/images/player/Santa.png";
Images.background.src = "./resources/images/Free-Horizontal-2D-Game-Backgrounds-3.jpg";
Images.endgoal.src = "./resources/images/2d_Goal.png";
Images.endBackground.src = "./resources/images/winBG.png";
Images.GOBackground.src = "./resources/images/gameOverBg.png";
// Export the Images and AudioFiles objects so they can be imported and used in other modules.
export { Images, AudioFiles };
