import GameObject from "../engine/gameobject.js"
import Physics from "../engine/physics.js"
import Renderer from "../engine/renderer.js"

class Projectile extends GameObject
{
    constructor(x, y, direction, w, h, img)
    {
        super(x,y);
        this.addComponent(new Physics({x:300*direction,y:0},{x:0,y:0},{x:0,y:0}));
        this.addComponent(new Renderer('green', w, h, img));
        this.tag = "projectile";
        this.timer = 5;
        this.timeCount = 0;
    }
    update(deltaTime)
    {
       this.timeCount += deltaTime;
       if(this.timeCount >= this.timer)
       {
           this.game.removeGameObject(this);
       }
       super.update(deltaTime);
    }
}

export default Projectile
