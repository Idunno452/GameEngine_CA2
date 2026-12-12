import Game from "../engine/game.js"
import Button from "./button.js"
import Background from "./background.js"
import {Images} from "../engine/resources.js"

class GameOver extends Game
{
    constructor(canvasName)
    {
        super(canvasName);
        let bg = new Background(0, 0, this.canvas.width, this.canvas.height, Images.GOBackground);
        this.addGameObject(bg);
        let retry = new Button(700,250,100,30, 'yellow', 'Retry');
        let btMenu = new Button(675,450,150,30, 'yellow', 'Back to Menu');
        this.camera.target = retry;
        this.addGameObject(retry);
        this.addGameObject(btMenu);
    }
}

export default GameOver

