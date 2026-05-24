//% color="#AA278D" icon="\uf1fe" block="Scoreboard"
namespace customScoreboard {
    let scoreSprite: Sprite = null;
    let scoreOffsetX = 0;
    let scoreOffsetY = 0;

    /**
     * Create a custom score with a sprite next to it at screen edge
     */
    //% block="create custom score sprite $sprite at edge $edge offset x $offsetX offset y $offsetY"
    //% offsetX.defl=5 offsetY.defl=5
    //% edge.defl="top"
    export function createCustomScore(sprite: Sprite, edge: string, offsetX: number, offsetY: number): void {
        if (!sprite) return;

        scoreSprite = sprite;
        scoreOffsetX = offsetX;
        scoreOffsetY = offsetY;

        // Position sprite based on screen edge
        let x = offsetX;
        let y = offsetY;

        if (edge == "top") {
            y = offsetY;
        } else if (edge == "bottom") {
            y = 110 - offsetY;
        } else if (edge == "left") {
            x = offsetX;
        } else if (edge == "right") {
            x = 150 - offsetX;
        }

        sprite.setPosition(x, y);
    }

    /**
     * Update score sprite position (call in game loop)
     */
    //% block="update score sprite"
    export function updateScoreSprite(): void {
        // This keeps the sprite in place
        if (scoreSprite) {
            // Position stays where set
        }
    }

    /**
     * Position the score sprite at specific location
     */
    //% block="position score sprite at x $x y $y"
    export function positionScoreSprite(x: number, y: number): void {
        if (scoreSprite) {
            scoreSprite.setPosition(x, y);
        }
    }

    /**
     * Get the current score sprite
     */
    //% block="score sprite"
    export function getScoreSprite(): Sprite {
        return scoreSprite;
    }

    /**
     * Set score sprite to stay on screen edge
     */
    //% block="keep score sprite on $edge edge"
    //% edge.defl="top"
    export function keepOnEdge(edge: string): void {
        if (!scoreSprite) return;

        let x = scoreSprite.x;
        let y = scoreSprite.y;

        if (edge == "top") {
            y = scoreOffsetY;
        } else if (edge == "bottom") {
            y = 110 - scoreOffsetY;
        } else if (edge == "left") {
            x = scoreOffsetX;
        } else if (edge == "right") {
            x = 150 - scoreOffsetX;
        }

        scoreSprite.setPosition(x, y);
    }
}