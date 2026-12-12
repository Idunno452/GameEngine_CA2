import GameObject from "../engine/gameobject.js"
import Renderer from "../engine/renderer.js"
import Input from "../engine/input.js"
import Physics from "../engine/physics.js"
import ParticleSystem from "../engine/particleSystem.js"
import Projectile from "./projectiles.js"
import {Images, AudioFiles} from "../engine/resources.js"
import GameOver from "./gameOver.js"
import Menu from "./menu.js"
import EndScreen from "./endScreen.js"

class Player extends GameObject
{
    constructor(x,y,img=null)
    {
        super(x, y);
        this.addComponent(new Renderer('blue', 75, 90, img));
        this.addComponent(new Input());
        this.addComponent(new Physics({x:0,y:0},{x:0,y:0}));
        this.direction = -1;
        
        this.isOnPlatform = false;
        this.isJumping = false;
        this.jumpForce = 300;
        this.jumpTime = 1;
        this.jumpTimer = 0;
        this.lives = 3;
        this.tag = "player";
        this.lastStart = {x:x,y:y};
        this.fireCooldown = 0.5;
        this.fireCount = 0;
        this.score = 0;
        this.walkCount = 0;

        this.collectableTimer = 0;
    }
    
    update(deltaTime)
    {
        this.fireCount -= deltaTime;
        this.walkCount += deltaTime;
        if(this.walkCount >= 0.5)
        {
            this.walkCount = 0;
        }
        let input = this.getComponent(Input);
        let physics = this.getComponent(Physics);
        let renderer = this.getComponent(Renderer);
        if(this.lives <= 0){
            this.game.stop();
            let go = new GameOver(this.game.canvas.id);
            go.start();
        }
        if(input.isKeyDown("ArrowLeft"))
        {
            if(this.walkCount <= 0)
            {
                let walk = new Audio(AudioFiles.walk);
                walk.play(); 
            }
            physics.velocity.x = -200;
            this.direction = 1;
        }
        else if(input.isKeyDown("ArrowRight"))
        {
            if(this.walkCount <= 0)
            {
                let walk = new Audio(AudioFiles.walk);
                walk.play(); 
            }
            physics.velocity.x = 200; 
            this.direction = -1;
        }
        else
        {
            physics.velocity.x = 0;
        }
        if(input.isKeyDown("Enter"))
        {
            
            this.fire();
        }
        if(input.isKeyDown("Space") & this.isOnPlatform)
        {
            let jump = new Audio(AudioFiles.jump);
            jump.play(); 
            this.startJump();
        }
        if(this.isJumping)
        {
            this.updateJump(deltaTime);
        }
        let platforms = this.game.gameObjects.filter((obj)=>(obj.tag === "platform"));
        
        for(const p of platforms)
        {
            if(physics.isColliding(p.getComponent(Physics)))
            {
                if(!this.isJumping)
                {
                physics.velocity.y = 0;
                physics.acceleration.y = 0;
                this.y = p.y - renderer.height;
                this.isOnPlatform = true;
            }
            }
        }
        this.checkCollectibles();
        super.update(deltaTime);
    }
    fire()
    {
        if(this.fireCount <= 0)
        {
            let fire = new Audio(AudioFiles.fire);
            fire.play(); 
            let rend = this.getComponent(Renderer);
            let x = this.x + rend.width/2;
            let y = this.y + rend.height/2;
            let p = new Projectile(x, y, this.direction*-1, 15, 10, Images.projectile);
            this.game.addGameObject(p);
            this.fireCount = this.fireCooldown;
        }
        
    }
    checkCollectibles()
    {
        const physics = this.getComponent(Physics);
        let collectibles = this.game.gameObjects.filter((obj)=>(obj.tag === "collectible"));
        for(const c of collectibles)
        {
            if(physics.isColliding(c.getComponent(Physics)))
            {
                let collect = new Audio(AudioFiles.collect);
                collect.play(); 
                let ps = new ParticleSystem(c.x,c.y, 'yellow', 20, 1, 0.5);
                this.game.addGameObject(ps);
                this.game.removeGameObject(c); 
                this.score += 10;
                console.log(this.score);
            }
            }
        }
    
    startJump()
    {
        if(this.isOnPlatform)
        {
            this.isJumping = true;
            this.jumpTimer = this.jumpTime;
            this.getComponent(Physics).velocity.y = -this.jumpForce;
            this.isOnPlatform = false;
        }
    }
updateJump(deltaTime)
{
    this.jumpTimer -= deltaTime;
    if(this.jumpTimer <= 0 || this.getComponent(Physics).velocity.y > 0)
    {
        this.isJumping = false;
    }
}

collideWithEnemy()
{
    this.lives--;
    this.x = this.lastStart.x;
    this.y = this.lastStart.y;
}

setCheckpoint(lastPoint)
{
    this.lastStart = lastPoint;
}
end()
{
    this.game.stop();
    let end = new EndScreen(this.game.canvas.id);
    end.start();   
}

}

export default Player