class Ball{
    constructor(x,y,radius,color){
        this.x = x;
        this.y = y;
        this.radius = radius;
        this.color = color;
        this.isAlive = true;
        this.isFalling = false;
        this.velocity = 0;
    }

    draw(bct){
        if(!this.isAlive && !this.isFalling){return;}
        bct.beginPath();
        bct.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        bct.fillStyle = this.color;
        bct.fill();
        bct.closePath();
        bct.strokeStyle = "rgba(255,255,255,0.3)";
        bct.lineWidth = 2;
        bct.stroke();
        bct.closePath();
    }

    update() {
        if (this.isFalling) {
            this.velocity += 0.5;
            this.y += this.velocity;

            if (this.y > 600) {
                this.isAlive = false;
                this.isFalling = false;
            }
        }
    }

    static findMatchGroup(startBall, allBalls) {
        let group = [startBall];
        let checked = new Set([startBall]);
        let i = 0;

        while (i < group.length) {
            let current = group[i];
            for (let target of allBalls) {
                if (!target.isAlive || checked.has(target)) continue;
                if (target.isBoom || target.color !== startBall.color) continue;

                let dist = Math.sqrt(Math.pow(current.x - target.x, 2) + Math.pow(current.y - target.y, 2));
                if (dist < 45) {
                    group.push(target);
                    checked.add(target);
                }
            }
            i++;
        }
        return group;
    }

    static handleFloatingBalls(allBalls) {
        let connectedToCeiling = new Set();
        let queue = [];
        //Tìm hàng bóng gốc
        for (let ball of allBalls) {
            if (ball.isAlive && ball.y < 50) {
                connectedToCeiling.add(ball);
                queue.push(ball);
            }
        }
        //Sử dụng thuật toán loang để kểm tra
        let i = 0;
        while (i < queue.length) {
            let current = queue[i];
            for (let target of allBalls) {
                if (target.isAlive && !connectedToCeiling.has(target)) {
                    let dist = Math.sqrt(Math.pow(current.x - target.x, 2) + Math.pow(current.y - target.y, 2));

                    if (dist < 45) {
                        connectedToCeiling.add(target);
                        queue.push(target);
                    }
                }
            }
            i++;
        }

        for (let ball of allBalls) {
            if (ball.isAlive && !connectedToCeiling.has(ball)) {
                ball.isFalling = true;
            }
        }
    }

    static isBoardFlipped = false;
    static getGridPosition(x, y) {
        const radius = 20;
        const diameter = radius * 2;
        const rowHeight = diameter * 0.866;

        let r = Math.round((y - radius) / rowHeight);
        if (r < 0) r = 0;

        let isOffset = (r % 2 === 1);

        if (Ball.isBoardFlipped) {
            isOffset = !isOffset;
        }

        let offset = isOffset ? radius : 0;
        let c = Math.round((x - radius - offset) / diameter);

        if (c < 0) c = 0;
        let maxCol = isOffset ? 9 : 10;
        if (c > maxCol) c = maxCol;

        return {
            x: radius + c * diameter + offset,
            y: radius + r * rowHeight,
            r: r,
            c: c
        };
    }

    static newBallRow(staticBalls, colors) {
        const radius = 20;
        const rowHeight = radius * 2 * 0.866;
        Ball.isBoardFlipped = !Ball.isBoardFlipped;

        // 2. HẠ BÓNG CŨ XUỐNG
        for (let i = 0; i < staticBalls.length; i++) {
            let ball = staticBalls[i];
            if (ball.isAlive && !ball.isFalling) {
                ball.y += rowHeight;

                let newPos = Ball.getGridPosition(ball.x, ball.y);
                ball.x = newPos.x;
                ball.y = newPos.y;
            }
        }

        let isOffset = Ball.isBoardFlipped;
        let cols = isOffset ? 10 : 11;
        let offset = isOffset ? radius : 0;
        let boomIndex = Math.floor(Math.random() * cols);

        for (let c = 0; c < cols; c++) {
            let startX = radius + c * (radius * 2) + offset;
            let startY = radius; // y = 20

            let ballColor = colors[Math.floor(Math.random() * colors.length)];
            let newBall = new Ball(startX, startY, radius, ballColor);

            if (c === boomIndex){
                newBall.color = 'black';
                newBall.isBoom = true;
            }
            staticBalls.push(newBall);
        }
    }
}