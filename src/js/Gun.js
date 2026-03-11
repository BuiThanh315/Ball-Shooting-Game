class Gun{
    constructor(x, y, width, height, imgSrc) {
        this.x = x;
        this.y = y;
        this.width = width;
        this.height = height;
        this.angle = 0;
        this.img = new Image();
        this.img.src = imgSrc;
        this.isLoaded = false;

        this.img.onload = () => {
            this.isLoaded = true;
        }
    }

    update(mouseX, mouseY) {
        this.angle = Math.atan2(mouseY - this.y, mouseX - this.x);
    }
    draw(gct){
        if(!this.isLoaded){return;}
        gct.save();
        gct.translate(this.x, this.y);
        gct.rotate(this.angle);
        let isFacingLeft = Math.abs(this.angle) > Math.PI / 2;
        if (isFacingLeft) {
            gct.scale(1, -1);
        }
        gct.drawImage(this.img, 0, -this.height/2, this.width, this.height);
        gct.restore();
    }
}