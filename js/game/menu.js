import Game from "../engine/game.js"
import Button from "./button.js"
import Background from "./background.js"
import {Images} from "../engine/resources.js"

class Menu extends Game
{
    constructor(canvasName)
    {
        super(canvasName);
        let bg = new Background(0, 0, this.canvas.width, this.canvas.height, Images.background);
        this.addGameObject(bg);
        let strt = new Button(700,250,100,30, 'yellow', 'Start');
        this.camera.target = strt;
        this.addGameObject(strt);
    }
}

export default Menu
