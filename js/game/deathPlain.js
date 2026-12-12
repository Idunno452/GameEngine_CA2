import GameObject from "../engine/gameobject.js"
import Physics from "../engine/physics.js"
import Renderer from "../engine/renderer.js"

class DeathPlain extends GameObject
{
    constructor(x,y,w,h)
    {
        super(x,y);
        this.addComponent(new Physics({x:0,y:0},{x:0,y:0},{x:0,y:0}));
        this.addComponent(new Renderer('gold', w, h));
    }
    
    update(deltaTime)
    {
        let phy = this.getComponent(Physics);
        let player = this.game.gameObjects.filter((obj)=>obj.tag == "player")[0];
        
        if(phy.isColliding(player.getComponent(Physics)))
        {
            player.collideWithEnemy();
        }
    }
}


export default DeathPlain


