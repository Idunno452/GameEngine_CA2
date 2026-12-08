import GameObject from "../engine/gameobject.js"
import Renderer from "../engine/renderer.js"
import Physics from "../engine/physics.js"

class Collectibles extends GameObject
{
    constructor(x,y ,w,h,color,img)
    {
        super(x,y);
        this.addComponent(new Renderer(color,w,h,img));
        this.addComponent(new Physics({x:0,y:0},{x:0,y:0}));
        this.tag = "collectible";
        this.collectableTimer = 0;
        this.moveTime = 1;
    
         console.log(" - " + this.y);
    }
    update(deltaTime)   
    {
          this.collectableTimer += deltaTime;
//        if(this.collectableTimer >= this.moveTime)
//        {
//            const physics = this.getComponent(Physics);
//            physics.velocity.y *= -1;
//            this.collectableTimer = 0;
//        }
        //super.update(deltaTime);
    }
    
    
}

export default Collectibles
