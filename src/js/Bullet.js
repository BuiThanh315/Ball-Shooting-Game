class Bullet{
    constructor(x, y, angle, speed, color) {
        this.x = x;
        this.y = y;
        this.angle = angle;
        this.speed = speed;
        this.color = color;
        this.radius = 20;
        this.vx = Math.cos(angle)*speed;
        this.vy = Math.sin(angle)*speed;
    }

    update(){
        this.x += this.vx;
        this.y += this.vy;
        if (this.x - this.radius < 0 || this.x + this.radius > 450) {
            this.vx = -this.vx;
            if (this.x - this.radius < 0) this.x = this.radius;
            if (this.x + this.radius > 450) this.x = 450 - this.radius;
        }
    }

    draw(bct) {
        bct.beginPath();
        bct.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        bct.fillStyle = this.color;
        bct.fill();
        bct.closePath();
    }

    checkHit(staticBalls) {
        for (let ball of staticBalls) {
            if (!ball.isAlive) continue;
            let dist = Math.sqrt(Math.pow(this.x - ball.x, 2) + Math.pow(this.y - ball.y, 2));
            if (dist < this.radius + ball.radius) {
                this.target = ball;
                return true;
            }
        }
        return false;
    }
}