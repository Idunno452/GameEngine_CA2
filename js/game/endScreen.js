import Game from "../engine/game.js"
import Button from "./button.js"
import Background from "./background.js"
import {Images} from "../engine/resources.js"

class EndScreen extends Game
{
    constructor(canvasName)
    {
        super(canvasName);
        let bg = new Background(0, 0, this.canvas.width, this.canvas.height, Images.endBackground);
        this.addGameObject(bg);
        let btMenu = new Button(675,450,150,30, 'yellow', 'Back to Menu');
        this.camera.target = btMenu;
        this.addGameObject(btMenu);
    }
}

export default EndScreen
