import Game from "../engine/game.js"
import Player from "./player.js"
import Confiner from "../engine/confiner.js"
import Platform from "./platform.js"
import Physics from "../engine/physics.js"
import {Images} from "../engine/resources.js"
import Collectibles from "./collectibles.js"
import Enemy from "./enemy.js"
import PlayerUI from "./playerUI.js"
import Checkpoint from "./checkpoint.js"
import Button from "./button.js"
import EndGoal from "./endgoal.js"
import Background from "./background.js"

class Level extends Game
{
    constructor(canvasName)
    {
        super(canvasName);
        let bg = new Background(0, 0, this.canvas.width, this.canvas.height, Images.background);
        this.addGameObject(bg);
        let bottom = this.canvas.height;
        this.player = new Player(5,bottom-200,Images.player);
        this.camera.target = this.player;
        this.camera.confiner = new Confiner(0, this.canvas.height, 6000, this.canvas.height);
        let pauseButton = new Button(this.canvas.width-120, 10, 100, 20, 'yellow', 'Pause');
        this.addGameObject(pauseButton);
        
        let platforms = [
            
            new Platform(0, bottom-20, 100, 20, 'brown', Images.tile),
            new Platform(450, bottom-20, 400, 20, 'brown', Images.tile),
            new Platform(0, bottom-200, 400, 20, 'brown', Images.tile),
            new Platform(-600, bottom+2, 100, 20, 'brown', Images.tile),
            new Platform(900, bottom-90, 200, 20, 'brown', Images.tile ),
            new Platform(1300, bottom-100, 400, 20, 'brown', Images.tile ),
            new Platform(1200, bottom-500, 200, 20, 'brown', Images.tile ),
            new Platform(1500, bottom-250, 200, 20, 'brown', Images.tile ),
            new Platform(1800, bottom-400, 300, 20, 'brown', Images.tile ),
            new Platform(2200, bottom-400, 300, 20, 'brown', Images.tile ),
            new Platform(2600, bottom-400, 300, 20, 'brown', Images.tile ),
            new Platform(3000, bottom-250, 600, 20, 'brown', Images.tile ),
            new Platform(3400, bottom-50, 200, 20, 'brown', Images.tile ),
            new Platform(3800, bottom-350, 200, 20, 'brown', Images.tile ),
            new Platform(4200, bottom-450, 200, 20, 'brown', Images.tile ),
            new Platform(4700, bottom-450, 200, 20, 'brown', Images.tile ),
            new Platform(5000, bottom-200, 800, 20, 'brown', Images.tile )
            
            
        ];
        
        for(const p of platforms)
        {
            this.addGameObject(p);
        }
        let collect = [
            new Collectibles(50, bottom - 50, 30, 30, 'yellow', Images.collectible),    
            new Collectibles(1300, bottom - 530, 30, 30, 'yellow', Images.collectible),
            new Collectibles(3400, bottom - 80, 30, 30, 'yellow', Images.collectible)


        ];
        for(const c of collect)
        {
            this.addGameObject(c);
        }
        
        let enemies = [
            
            new Enemy(440, bottom-150, 75, 90, Images.enemy,200),
            new Enemy(620, bottom-150, 75, 90, Images.enemy,200),
            new Enemy(0-600, bottom+1, 7000, 1, Images.enemy,0),
            new Enemy(1520, bottom-260, 75, 90, Images.enemy,100),
            new Enemy(1820, bottom-460, 75, 90, Images.enemy,200),
            new Enemy(2220, bottom-460, 75, 90, Images.enemy,200),
            new Enemy(2620, bottom-460, 75, 90, Images.enemy,200),
            new Enemy(2920, bottom-260, 75, 90, Images.enemy,200),
            new Enemy(3170, bottom-260, 75, 90, Images.enemy,200),
            new Enemy(5100, bottom-210, 135, 150, Images.enemy,400),
            
        ];
        for(const e of enemies)
        {
            this.addGameObject(e);
        }
        
        this.addGameObject(new Checkpoint(1500, bottom-236,130,150,Images.checkpoint));
        this.addGameObject(new Checkpoint(4700, bottom-586,130,150,Images.checkpoint2));
        this.addGameObject(new EndGoal(5650, bottom-398,200,200,Images.endgoal));
        this.addGameObject(new PlayerUI(10,10));
        this.addGameObject(this.player);
    }
}

export default Level