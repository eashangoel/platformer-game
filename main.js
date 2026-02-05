// ============================================
// 2D PLATFORMER GAME - MAIN GAME LOGIC
// ============================================
// 
// HOW TO RUN:
// Simply open index.html in a modern web browser
//
// CONTROLS:
// - Arrow Left / A: Move left
// - Arrow Right / D: Move right
// - Space / Arrow Up / W: Jump
//
// HOW TO MODIFY LEVELS:
// Edit the levelData array below. Use:
// 0 = Empty space
// 1 = Ground block
// 2 = Platform block
// 'P' = Player start position
// 'E' = Enemy spawn position
// 'F' = Finish flag position
//
// ============================================

// ============================================
// CONSTANTS & CONFIGURATION
// ============================================

const TILE_SIZE = 40; // Size of each tile in pixels
const CANVAS_WIDTH = 1024;
const CANVAS_HEIGHT = 576;

// Physics constants
const GRAVITY = 0.8; // Downward acceleration per frame
const PLAYER_SPEED = 5; // Horizontal movement speed
const JUMP_STRENGTH = -15; // Initial upward velocity (negative = up)
const TERMINAL_VELOCITY = 20; // Maximum fall speed
const FRICTION = 0.85; // Ground friction (0-1, lower = more friction)

// Enemy settings
const ENEMY_SPEED = 2;

// Player settings
const PLAYER_WIDTH = 32;
const PLAYER_HEIGHT = 32;
const PLAYER_START_LIVES = 3;
const INVINCIBILITY_DURATION = 120; // Frames of invincibility after damage

// Colors
const COLORS = {
    BACKGROUND: '#87CEEB',
    GROUND: '#8B4513',
    PLATFORM: '#654321',
    PLAYER: '#FF6B6B',
    ENEMY: '#4ECDC4',
    FINISH: '#51CF66',
    TEXT: '#333333',
    UI_BG: 'rgba(0, 0, 0, 0.5)'
};

// Game states
const GAME_STATE = {
    PLAYING: 'playing',
    GAME_OVER: 'game_over',
    VICTORY: 'victory'
};

// ============================================
// LEVEL DATA
// ============================================

// Level is defined as a 2D array
// Width: 60 tiles, Height: 15 tiles
const levelData = [
    // Row 0 (top)
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    // Row 14 (bottom - ground)
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]
];

// Parse level data to extract special positions
let playerStartX = 0;
let playerStartY = 0;
let finishX = 0;
let finishY = 0;
const enemySpawns = [];

// Process level data to find special markers
for (let y = 0; y < levelData.length; y++) {
    for (let x = 0; x < levelData[y].length; x++) {
        const tile = levelData[y][x];
        if (tile === 'P') {
            playerStartX = x * TILE_SIZE;
            playerStartY = y * TILE_SIZE;
            levelData[y][x] = 0; // Replace with empty
        } else if (tile === 'F') {
            finishX = x * TILE_SIZE;
            finishY = y * TILE_SIZE;
            levelData[y][x] = 0; // Replace with empty
        } else if (tile === 'E') {
            enemySpawns.push({ x: x * TILE_SIZE, y: y * TILE_SIZE });
            levelData[y][x] = 0; // Replace with empty
        }
    }
}

// Add some platforms to the level
levelData[10][15] = 2; // Platform
levelData[10][16] = 2;
levelData[10][17] = 2;
levelData[8][25] = 2; // Platform
levelData[8][26] = 2;
levelData[8][27] = 2;
levelData[6][35] = 2; // Platform
levelData[6][36] = 2;
levelData[6][37] = 2;
levelData[10][45] = 2; // Platform
levelData[10][46] = 2;
levelData[10][47] = 2;

// Set default positions if not found
if (playerStartX === 0 && playerStartY === 0) {
    playerStartX = 50;
    // Start player on the ground (row 13, which is above the ground row 14)
    playerStartY = 13 * TILE_SIZE - PLAYER_HEIGHT;
}

if (finishX === 0 && finishY === 0) {
    finishX = (levelData[0].length - 2) * TILE_SIZE;
    finishY = 400;
}

// Add default enemy spawns if none found
if (enemySpawns.length === 0) {
    enemySpawns.push({ x: 300, y: 520 });
    enemySpawns.push({ x: 600, y: 520 });
    enemySpawns.push({ x: 900, y: 520 });
}

// ============================================
// PLAYER CLASS
// ============================================

class Player {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.vx = 0; // Horizontal velocity
        this.vy = 0; // Vertical velocity
        this.width = PLAYER_WIDTH;
        this.height = PLAYER_HEIGHT;
        this.lives = PLAYER_START_LIVES;
        this.invincible = false;
        this.invincibleTimer = 0;
        this.onGround = true; // Start on ground
        this.wasOnGround = true;
        this.jumpKeyPressed = false;
        this.canJump = true; // Flag to prevent continuous jumping while holding key
    }

    update(keys, level) {
        // Store previous ground state BEFORE updating
        this.wasOnGround = this.onGround;
        
        // Handle horizontal input
        if (keys['ArrowLeft'] || keys['a'] || keys['A']) {
            this.vx = -PLAYER_SPEED;
        } else if (keys['ArrowRight'] || keys['d'] || keys['D']) {
            this.vx = PLAYER_SPEED;
        } else {
            // Apply friction when on ground
            if (this.onGround) {
                this.vx *= FRICTION;
                if (Math.abs(this.vx) < 0.5) this.vx = 0;
            }
        }

        // Apply gravity
        this.vy += GRAVITY;
        
        // Clamp vertical velocity to terminal velocity
        if (this.vy > TERMINAL_VELOCITY) {
            this.vy = TERMINAL_VELOCITY;
        }

        // Update position
        this.x += this.vx;
        this.y += this.vy;

        // Reset onGround before collision check
        this.onGround = false;

        // Handle collisions with level (this will set onGround to true if on ground)
        this.handleLevelCollisions(level);

        // Handle jump input AFTER collision check
        // Check if jump key is currently pressed (check multiple possible key values)
        // Note: Space key is stored as ' ' (space character), not 'Space'
        const jumpKeyDown = !!(keys[' '] || keys['ArrowUp'] || keys['w'] || keys['W']);
        
        // DEBUG: Log jump state
        if (jumpKeyDown) {
            console.log('Jump key pressed! onGround:', this.onGround, 'canJump:', this.canJump, 'vy:', this.vy, 'keys:', keys);
        }
        
        // Reset canJump flag when landing on ground (transition from air to ground)
        if (this.onGround && !this.wasOnGround) {
            this.canJump = true;
            console.log('Landed on ground, canJump reset to true');
        }
        
        // Allow jump if on ground, key is pressed, and we're allowed to jump
        // Check that we're not already moving upward too fast (vy < -5 means already jumping)
        if (jumpKeyDown && this.onGround && this.canJump && this.vy >= -5) {
            console.log('JUMPING!');
            this.jump();
            this.canJump = false; // Prevent continuous jumping while holding key
        }
        
        // Reset canJump when key is released (allows jumping again after releasing and pressing)
        if (!jumpKeyDown) {
            this.canJump = true;
        }

        // Update invincibility timer
        if (this.invincible) {
            this.invincibleTimer--;
            if (this.invincibleTimer <= 0) {
                this.invincible = false;
            }
        }
    }

    jump() {
        this.vy = JUMP_STRENGTH;
        this.onGround = false;
    }

    handleLevelCollisions(level) {
        // Check collision with tiles
        const tiles = this.getCollidingTiles(level);
        
        for (const tile of tiles) {
            const tileX = tile.x * TILE_SIZE;
            const tileY = tile.y * TILE_SIZE;
            
            // Calculate overlap on each axis
            const overlapX = Math.min(
                (this.x + this.width) - tileX,
                (tileX + TILE_SIZE) - this.x
            );
            const overlapY = Math.min(
                (this.y + this.height) - tileY,
                (tileY + TILE_SIZE) - this.y
            );

            // Resolve collision based on smallest overlap
            if (overlapX < overlapY) {
                // Horizontal collision (hitting a wall)
                if (this.x + this.width / 2 < tileX + TILE_SIZE / 2) {
                    // Player is to the left of tile
                    this.x = tileX - this.width;
                } else {
                    // Player is to the right of tile
                    this.x = tileX + TILE_SIZE;
                }
                this.vx = 0;
            } else {
                // Vertical collision (hitting floor or ceiling)
                if (this.y + this.height / 2 < tileY + TILE_SIZE / 2) {
                    // Player is above tile - hitting ground
                    this.y = tileY - this.height;
                    this.vy = 0;
                    this.onGround = true;
                } else {
                    // Player is below tile - hitting ceiling
                    this.y = tileY + TILE_SIZE;
                    this.vy = 0;
                }
            }
        }
    }

    getCollidingTiles(level) {
        const tiles = [];
        const minX = Math.floor(this.x / TILE_SIZE);
        const maxX = Math.floor((this.x + this.width) / TILE_SIZE);
        const minY = Math.floor(this.y / TILE_SIZE);
        const maxY = Math.floor((this.y + this.height) / TILE_SIZE);

        for (let y = minY; y <= maxY; y++) {
            for (let x = minX; x <= maxX; x++) {
                if (y >= 0 && y < level.length && x >= 0 && x < level[y].length) {
                    const tile = level[y][x];
                    if (tile === 1 || tile === 2) { // Ground or platform
                        tiles.push({ x, y });
                    }
                }
            }
        }
        return tiles;
    }

    takeDamage() {
        if (!this.invincible) {
            this.lives--;
            this.invincible = true;
            this.invincibleTimer = INVINCIBILITY_DURATION;
            return true;
        }
        return false;
    }

    isInvincible() {
        return this.invincible;
    }

    draw(ctx, cameraX) {
        // Draw player with invincibility flash effect
        if (!this.invincible || Math.floor(this.invincibleTimer / 5) % 2 === 0) {
            ctx.fillStyle = COLORS.PLAYER;
            ctx.fillRect(
                this.x - cameraX,
                this.y,
                this.width,
                this.height
            );
        }
    }

    getBounds() {
        return {
            x: this.x,
            y: this.y,
            width: this.width,
            height: this.height
        };
    }
}

// ============================================
// ENEMY CLASS
// ============================================

class Enemy {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.vx = -ENEMY_SPEED; // Start moving left
        this.width = 32;
        this.height = 32;
        this.direction = -1; // -1 = left, 1 = right
    }

    update(level) {
        // Move horizontally
        this.x += this.vx;

        // Check for collision with level tiles
        const tiles = this.getCollidingTiles(level);
        
        // Check if hitting a wall or about to fall off platform
        let hitWall = false;
        let onGround = false;

        for (const tile of tiles) {
            const tileX = tile.x * TILE_SIZE;
            const tileY = tile.y * TILE_SIZE;
            
            // Check if hitting wall
            if (this.vx < 0 && this.x <= tileX + TILE_SIZE && this.x > tileX) {
                hitWall = true;
            } else if (this.vx > 0 && this.x + this.width >= tileX && this.x < tileX + TILE_SIZE) {
                hitWall = true;
            }

            // Check if on ground
            if (this.y + this.height <= tileY + 5 && this.y + this.height >= tileY - 5) {
                onGround = true;
            }
        }

        // Check if about to fall off edge
        const checkX = this.vx < 0 ? this.x : this.x + this.width;
        const checkY = this.y + this.height + 1;
        const tileBelow = level[Math.floor(checkY / TILE_SIZE)]?.[Math.floor(checkX / TILE_SIZE)];
        const willFall = tileBelow !== 1 && tileBelow !== 2;

        // Turn around if hitting wall or about to fall
        if (hitWall || (onGround && willFall)) {
            this.vx = -this.vx;
            this.direction = -this.direction;
        }

        // Apply gravity
        this.vy = 0;
        const groundY = this.findGroundY(level);
        if (this.y < groundY - this.height) {
            this.y += GRAVITY;
            if (this.y > groundY - this.height) {
                this.y = groundY - this.height;
            }
        }
    }

    getCollidingTiles(level) {
        const tiles = [];
        const minX = Math.floor(this.x / TILE_SIZE);
        const maxX = Math.floor((this.x + this.width) / TILE_SIZE);
        const minY = Math.floor(this.y / TILE_SIZE);
        const maxY = Math.floor((this.y + this.height) / TILE_SIZE);

        for (let y = minY; y <= maxY; y++) {
            for (let x = minX; x <= maxX; x++) {
                if (y >= 0 && y < level.length && x >= 0 && x < level[y].length) {
                    const tile = level[y][x];
                    if (tile === 1 || tile === 2) {
                        tiles.push({ x, y });
                    }
                }
            }
        }
        return tiles;
    }

    findGroundY(level) {
        // Find the ground level below the enemy
        const tileX = Math.floor(this.x / TILE_SIZE);
        let groundY = level.length * TILE_SIZE;
        
        for (let y = Math.floor(this.y / TILE_SIZE); y < level.length; y++) {
            if (level[y][tileX] === 1 || level[y][tileX] === 2) {
                groundY = y * TILE_SIZE;
                break;
            }
        }
        return groundY;
    }

    checkCollision(player) {
        return (
            this.x < player.x + player.width &&
            this.x + this.width > player.x &&
            this.y < player.y + player.height &&
            this.y + this.height > player.y
        );
    }

    draw(ctx, cameraX) {
        ctx.fillStyle = COLORS.ENEMY;
        ctx.fillRect(
            this.x - cameraX,
            this.y,
            this.width,
            this.height
        );
    }
}

// ============================================
// COLLISION UTILITIES
// ============================================

function checkAABBCollision(rect1, rect2) {
    return (
        rect1.x < rect2.x + rect2.width &&
        rect1.x + rect1.width > rect2.x &&
        rect1.y < rect2.y + rect2.height &&
        rect1.y + rect1.height > rect2.y
    );
}

// ============================================
// CAMERA SYSTEM
// ============================================

class Camera {
    constructor() {
        this.x = 0;
        this.y = 0;
    }

    update(playerX, levelWidth) {
        // Center camera on player
        this.x = playerX - CANVAS_WIDTH / 2;
        
        // Clamp camera to level boundaries
        this.x = Math.max(0, Math.min(this.x, levelWidth - CANVAS_WIDTH));
    }

    getX() {
        return this.x;
    }
}

// ============================================
// INPUT HANDLER
// ============================================

const keys = {};

window.addEventListener('keydown', (e) => {
    keys[e.key] = true;
    // Prevent default behavior for game keys (especially space to prevent scrolling)
    if (e.key === ' ' || e.key === 'ArrowUp' || e.key === 'ArrowDown' || 
        e.key === 'ArrowLeft' || e.key === 'ArrowRight' || 
        e.key.toLowerCase() === 'w' || e.key.toLowerCase() === 'a' || 
        e.key.toLowerCase() === 's' || e.key.toLowerCase() === 'd') {
        e.preventDefault();
    }
});

window.addEventListener('keyup', (e) => {
    keys[e.key] = false;
    // Prevent default behavior for game keys
    if (e.key === ' ' || e.key === 'ArrowUp' || e.key === 'ArrowDown' || 
        e.key === 'ArrowLeft' || e.key === 'ArrowRight' || 
        e.key.toLowerCase() === 'w' || e.key.toLowerCase() === 'a' || 
        e.key.toLowerCase() === 's' || e.key.toLowerCase() === 'd') {
        e.preventDefault();
    }
});

// ============================================
// GAME STATE
// ============================================

let gameState = GAME_STATE.PLAYING;
let player;
let enemies = [];
let camera;
let score = 0;

// ============================================
// INITIALIZATION
// ============================================

function initGame() {
    const canvas = document.getElementById('gameCanvas');
    canvas.width = CANVAS_WIDTH;
    canvas.height = CANVAS_HEIGHT;
    // Focus canvas to ensure it can receive keyboard events
    canvas.focus();

    // Reset game state
    gameState = GAME_STATE.PLAYING;
    score = 0;
    
    // Create player
    player = new Player(playerStartX, playerStartY);
    
    // Create enemies
    enemies = enemySpawns.map(spawn => new Enemy(spawn.x, spawn.y));
    
    // Create camera
    camera = new Camera();
    
    // Hide overlay
    document.getElementById('gameOverlay').classList.add('hidden');
    
    // Start game loop
    gameLoop();
}

// ============================================
// GAME LOOP
// ============================================

function gameLoop() {
    if (gameState !== GAME_STATE.PLAYING) {
        return;
    }

    const canvas = document.getElementById('gameCanvas');
    const ctx = canvas.getContext('2d');

    // UPDATE
    player.update(keys, levelData);
    
    // Update enemies
    enemies.forEach(enemy => enemy.update(levelData));
    
    // Check player-enemy collisions
    enemies.forEach((enemy, index) => {
        if (enemy.checkCollision(player)) {
            // Check if player is jumping on enemy (from above)
            if (player.vy > 0 && player.y < enemy.y) {
                // Player jumped on enemy - remove enemy
                enemies.splice(index, 1);
                score += 100;
            } else {
                // Player hit enemy from side - take damage
                if (player.takeDamage()) {
                    // Push player away from enemy
                    if (player.x < enemy.x) {
                        player.x = enemy.x - player.width - 5;
                    } else {
                        player.x = enemy.x + enemy.width + 5;
                    }
                }
            }
        }
    });
    
    // Update camera
    const levelWidth = levelData[0].length * TILE_SIZE;
    camera.update(player.x, levelWidth);
    
    // Check win condition (reached finish)
    const finishBounds = {
        x: finishX,
        y: finishY,
        width: TILE_SIZE,
        height: TILE_SIZE
    };
    if (checkAABBCollision(player.getBounds(), finishBounds)) {
        gameState = GAME_STATE.VICTORY;
        showGameOver('Victory!', `You completed the level! Score: ${score}`);
        return;
    }
    
    // Check lose condition (fell off map or no lives)
    if (player.y > levelData.length * TILE_SIZE || player.lives <= 0) {
        gameState = GAME_STATE.GAME_OVER;
        showGameOver('Game Over', `You ran out of lives! Final Score: ${score}`);
        return;
    }

    // RENDER
    // Clear canvas
    ctx.fillStyle = COLORS.BACKGROUND;
    ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
    
    const cameraX = camera.getX();
    
    // Draw level tiles
    drawLevel(ctx, levelData, cameraX);
    
    // Draw finish flag
    ctx.fillStyle = COLORS.FINISH;
    ctx.fillRect(
        finishX - cameraX,
        finishY - 40,
        20,
        40
    );
    // Flag pole
    ctx.fillStyle = '#333';
    ctx.fillRect(
        finishX - cameraX + 18,
        finishY - 40,
        4,
        40
    );
    
    // Draw enemies
    enemies.forEach(enemy => enemy.draw(ctx, cameraX));
    
    // Draw player
    player.draw(ctx, cameraX);
    
    // Draw UI
    drawUI(ctx);
    
    // Continue loop
    requestAnimationFrame(gameLoop);
}

// ============================================
// RENDERING FUNCTIONS
// ============================================

function drawLevel(ctx, level, cameraX) {
    const startTileX = Math.floor(cameraX / TILE_SIZE);
    const endTileX = Math.floor((cameraX + CANVAS_WIDTH) / TILE_SIZE) + 1;
    
    for (let y = 0; y < level.length; y++) {
        for (let x = startTileX; x <= endTileX; x++) {
            if (x >= 0 && x < level[y].length) {
                const tile = level[y][x];
                if (tile === 1) {
                    // Ground
                    ctx.fillStyle = COLORS.GROUND;
                    ctx.fillRect(
                        x * TILE_SIZE - cameraX,
                        y * TILE_SIZE,
                        TILE_SIZE,
                        TILE_SIZE
                    );
                } else if (tile === 2) {
                    // Platform
                    ctx.fillStyle = COLORS.PLATFORM;
                    ctx.fillRect(
                        x * TILE_SIZE - cameraX,
                        y * TILE_SIZE,
                        TILE_SIZE,
                        TILE_SIZE
                    );
                }
            }
        }
    }
}

function drawUI(ctx) {
    // Draw lives
    ctx.fillStyle = COLORS.UI_BG;
    ctx.fillRect(10, 10, 150, 40);
    
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '20px Arial';
    ctx.fillText(`Lives: ${player.lives}`, 20, 35);
    
    // Draw score
    ctx.fillStyle = COLORS.UI_BG;
    ctx.fillRect(10, 60, 150, 40);
    
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '20px Arial';
    ctx.fillText(`Score: ${score}`, 20, 85);
}

function showGameOver(title, message) {
    document.getElementById('overlayTitle').textContent = title;
    document.getElementById('overlayMessage').textContent = message;
    document.getElementById('gameOverlay').classList.remove('hidden');
}

// ============================================
// RESTART HANDLER
// ============================================

document.getElementById('restartButton').addEventListener('click', () => {
    initGame();
});

// ============================================
// START GAME
// ============================================

// Start game when page loads
window.addEventListener('load', () => {
    initGame();
});
