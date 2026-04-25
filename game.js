class Game {
    constructor() {
        this.canvas = document.getElementById('gameCanvas');
        this.ctx = this.canvas.getContext('2d');
        this.width = this.canvas.width;
        this.height = this.canvas.height;
        
        this.gameState = 'start';
        this.isPaused = false;
        this.againstAI = false;
        this.timer = 60;
        this.timerInterval = null;
        
        this.keys = {};
        this.keysPressed = {};
        
        this.characters = [];
        this.scenes = [];
        this.selectedCharacters = [0, 1];
        this.selectedScene = 0;
        
        this.player1 = null;
        this.player2 = null;
        this.currentScene = null;
        
        this.effects = [];
        this.particles = [];
        
        this.screenShakeX = 0;
        this.screenShakeY = 0;
        this.screenShakeIntensity = 0;
        this.screenShakeDuration = 0;
        
        this.init();
    }
    
    init() {
        this.createCharacters();
        this.createScenes();
        this.setupEventListeners();
        this.renderCharacterSelect();
        this.renderSceneSelect();
        this.gameLoop();
    }
    
    createCharacters() {
        this.characters = [
            {
                name: '草薙京',
                color: '#ff4757',
                secondaryColor: '#ff6b81',
                speed: 5,
                jumpPower: 15,
                health: 1000,
                attackPower: { punch: 20, kick: 25, special: 60 },
                attacks: {
                    punch: { name: '轻拳', damage: 20, range: 80, speed: 15, cooldown: 15 },
                    mediumPunch: { name: '中拳', damage: 30, range: 90, speed: 20, cooldown: 20 },
                    heavyPunch: { name: '重拳', damage: 45, range: 100, speed: 25, cooldown: 30 },
                    kick: { name: '轻脚', damage: 25, range: 90, speed: 18, cooldown: 18 },
                    mediumKick: { name: '中脚', damage: 35, range: 100, speed: 22, cooldown: 22 },
                    heavyKick: { name: '重脚', damage: 50, range: 110, speed: 28, cooldown: 32 }
                },
                specials: [
                    { name: '暗拂', damage: 60, range: 200, cost: 30, speed: 10, type: 'projectile' },
                    { name: '鬼烧', damage: 80, range: 120, cost: 50, speed: 15, type: 'uppercut' },
                    { name: '大蛇薙', damage: 120, range: 180, cost: 100, speed: 20, type: 'super' }
                ]
            },
            {
                name: '八神庵',
                color: '#a55eea',
                secondaryColor: '#8854d0',
                speed: 4.5,
                jumpPower: 14,
                health: 1000,
                attackPower: { punch: 22, kick: 28, special: 65 },
                attacks: {
                    punch: { name: '轻拳', damage: 22, range: 75, speed: 14, cooldown: 14 },
                    mediumPunch: { name: '中拳', damage: 32, range: 85, speed: 19, cooldown: 19 },
                    heavyPunch: { name: '重拳', damage: 48, range: 95, speed: 24, cooldown: 29 },
                    kick: { name: '轻脚', damage: 28, range: 85, speed: 17, cooldown: 17 },
                    mediumKick: { name: '中脚', damage: 38, range: 95, speed: 21, cooldown: 21 },
                    heavyKick: { name: '重脚', damage: 52, range: 105, speed: 27, cooldown: 31 }
                },
                specials: [
                    { name: '暗勾手', damage: 65, range: 210, cost: 30, speed: 11, type: 'projectile' },
                    { name: '葵花', damage: 85, range: 130, cost: 50, speed: 16, type: 'chain' },
                    { name: '八稚女', damage: 130, range: 150, cost: 100, speed: 18, type: 'super' }
                ]
            },
            {
                name: '特瑞',
                color: '#2ed573',
                secondaryColor: '#7bed9f',
                speed: 5.5,
                jumpPower: 16,
                health: 1000,
                attackPower: { punch: 18, kick: 23, special: 55 },
                attacks: {
                    punch: { name: '轻拳', damage: 18, range: 85, speed: 13, cooldown: 13 },
                    mediumPunch: { name: '中拳', damage: 28, range: 95, speed: 18, cooldown: 18 },
                    heavyPunch: { name: '重拳', damage: 42, range: 105, speed: 23, cooldown: 28 },
                    kick: { name: '轻脚', damage: 23, range: 95, speed: 16, cooldown: 16 },
                    mediumKick: { name: '中脚', damage: 33, range: 105, speed: 20, cooldown: 20 },
                    heavyKick: { name: '重脚', damage: 48, range: 115, speed: 26, cooldown: 30 }
                },
                specials: [
                    { name: '能量波', damage: 55, range: 220, cost: 25, speed: 12, type: 'projectile' },
                    { name: '火焰冲拳', damage: 75, range: 140, cost: 45, speed: 14, type: 'dash' },
                    { name: '能量喷泉', damage: 115, range: 160, cost: 90, speed: 19, type: 'super' }
                ]
            },
            {
                name: '不知火舞',
                color: '#ff6b81',
                secondaryColor: '#ff4757',
                speed: 6,
                jumpPower: 17,
                health: 900,
                attackPower: { punch: 16, kick: 22, special: 60 },
                attacks: {
                    punch: { name: '轻拳', damage: 16, range: 70, speed: 11, cooldown: 11 },
                    mediumPunch: { name: '中拳', damage: 26, range: 80, speed: 16, cooldown: 16 },
                    heavyPunch: { name: '重拳', damage: 38, range: 90, speed: 21, cooldown: 26 },
                    kick: { name: '轻脚', damage: 22, range: 80, speed: 14, cooldown: 14 },
                    mediumKick: { name: '中脚', damage: 32, range: 90, speed: 18, cooldown: 18 },
                    heavyKick: { name: '重脚', damage: 45, range: 100, speed: 24, cooldown: 28 }
                },
                specials: [
                    { name: '龙炎舞', damage: 60, range: 180, cost: 25, speed: 9, type: 'projectile' },
                    { name: '飞翔龙炎舞', damage: 70, range: 120, cost: 40, speed: 12, type: 'air' },
                    { name: '超必杀忍蜂', damage: 110, range: 170, cost: 85, speed: 16, type: 'super' }
                ]
            }
        ];
    }
    
    createScenes() {
        this.scenes = [
            {
                name: '街头',
                backgroundColor: '#2c3e50',
                groundColor: '#1a252f',
                skyGradient: ['#1a252f', '#2c3e50'],
                objects: [
                    { type: 'building', x: 50, y: 300, width: 200, height: 400, color: '#34495e' },
                    { type: 'building', x: 300, y: 250, width: 250, height: 450, color: '#4a6278' },
                    { type: 'building', x: 600, y: 280, width: 200, height: 420, color: '#34495e' },
                    { type: 'building', x: 850, y: 320, width: 300, height: 380, color: '#4a6278' },
                    { type: 'lamp', x: 150, y: 450, color: '#f1c40f' },
                    { type: 'lamp', x: 450, y: 450, color: '#f1c40f' },
                    { type: 'lamp', x: 750, y: 450, color: '#f1c40f' },
                    { type: 'lamp', x: 1050, y: 450, color: '#f1c40f' }
                ]
            },
            {
                name: '道场',
                backgroundColor: '#8b4513',
                groundColor: '#654321',
                skyGradient: ['#d2691e', '#cd853f'],
                objects: [
                    { type: 'wall', x: 0, y: 100, width: 1200, height: 500, color: '#8b4513', pattern: 'wood' },
                    { type: 'banner', x: 500, y: 150, width: 200, height: 200, color: '#c0392b', text: '拳' },
                    { type: 'pillar', x: 100, y: 300, width: 60, height: 400, color: '#654321' },
                    { type: 'pillar', x: 1040, y: 300, width: 60, height: 400, color: '#654321' },
                    { type: 'lamp', x: 200, y: 400, color: '#f39c12' },
                    { type: 'lamp', x: 1000, y: 400, color: '#f39c12' }
                ]
            },
            {
                name: '海滩',
                backgroundColor: '#1abc9c',
                groundColor: '#f5deb3',
                skyGradient: ['#87ceeb', '#48c9b0'],
                objects: [
                    { type: 'water', x: 0, y: 480, width: 1200, height: 220, color: '#3498db' },
                    { type: 'palm', x: 100, y: 350, size: 80 },
                    { type: 'palm', x: 1000, y: 350, size: 80 },
                    { type: 'boat', x: 600, y: 400, color: '#95a5a6' },
                    { type: 'sun', x: 1050, y: 100, radius: 50, color: '#f1c40f' },
                    { type: 'cloud', x: 200, y: 80, size: 60, color: '#ecf0f1' },
                    { type: 'cloud', x: 500, y: 120, size: 80, color: '#ecf0f1' },
                    { type: 'cloud', x: 800, y: 60, size: 70, color: '#ecf0f1' }
                ]
            }
        ];
    }
    
    setupEventListeners() {
        document.addEventListener('keydown', (e) => {
            e.preventDefault();
            if (!this.keys[e.code]) {
                this.keysPressed[e.code] = true;
            }
            this.keys[e.code] = true;
            
            if (e.code === 'KeyP' && this.gameState === 'playing') {
                this.togglePause();
            }
        });
        
        document.addEventListener('keyup', (e) => {
            this.keys[e.code] = false;
            this.keysPressed[e.code] = false;
        });
    }
    
    renderCharacterSelect() {
        const p1Container = document.getElementById('p1Characters');
        const p2Container = document.getElementById('p2Characters');
        
        p1Container.innerHTML = '';
        p2Container.innerHTML = '';
        
        this.characters.forEach((char, index) => {
            const p1Card = this.createCharacterCard(char, index, 0);
            const p2Card = this.createCharacterCard(char, index, 1);
            
            p1Container.appendChild(p1Card);
            p2Container.appendChild(p2Card);
        });
    }
    
    createCharacterCard(char, index, playerNum) {
        const card = document.createElement('div');
        card.className = 'characterCard';
        if (this.selectedCharacters[playerNum] === index) {
            card.classList.add('selected');
        }
        
        const preview = document.createElement('div');
        preview.className = 'characterPreview';
        preview.style.backgroundColor = char.color;
        preview.style.borderRadius = '10px';
        preview.style.display = 'flex';
        preview.style.alignItems = 'center';
        preview.style.justifyContent = 'center';
        preview.style.fontSize = '48px';
        preview.style.color = '#fff';
        preview.textContent = '⚔';
        
        const name = document.createElement('div');
        name.className = 'characterName';
        name.textContent = char.name;
        
        card.appendChild(preview);
        card.appendChild(name);
        
        card.onclick = () => {
            this.selectedCharacters[playerNum] = index;
            this.renderCharacterSelect();
        };
        
        return card;
    }
    
    renderSceneSelect() {
        const container = document.getElementById('sceneSelect');
        container.innerHTML = '';
        
        this.scenes.forEach((scene, index) => {
            const card = document.createElement('div');
            card.className = 'sceneCard';
            if (this.selectedScene === index) {
                card.classList.add('selected');
            }
            
            card.style.background = `linear-gradient(${scene.skyGradient.join(', ')})`;
            
            const name = document.createElement('div');
            name.className = 'sceneName';
            name.textContent = scene.name;
            
            card.appendChild(name);
            
            card.onclick = () => {
                this.selectedScene = index;
                this.renderSceneSelect();
            };
            
            container.appendChild(card);
        });
    }
    
    startGame() {
        this.againstAI = false;
        document.getElementById('p2SelectTitle').textContent = '玩家2';
        this.showScreen('selectScreen');
    }
    
    startGameWithAI() {
        this.againstAI = true;
        document.getElementById('p2SelectTitle').textContent = 'AI';
        this.showScreen('selectScreen');
    }
    
    confirmSelection() {
        this.currentScene = this.scenes[this.selectedScene];
        this.initPlayers();
        this.showScreen('none');
        this.gameState = 'playing';
        this.startTimer();
    }
    
    backToStart() {
        this.gameState = 'start';
        this.isPaused = false;
        this.clearTimer();
        this.showScreen('startScreen');
        this.effects = [];
        this.particles = [];
    }
    
    togglePause() {
        this.isPaused = !this.isPaused;
        if (this.isPaused) {
            document.getElementById('pauseScreen').style.display = 'flex';
        } else {
            document.getElementById('pauseScreen').style.display = 'none';
        }
    }
    
    resume() {
        this.isPaused = false;
        document.getElementById('pauseScreen').style.display = 'none';
    }
    
    showScreen(screenId) {
        const screens = ['startScreen', 'selectScreen', 'resultScreen', 'pauseScreen'];
        screens.forEach(id => {
            document.getElementById(id).style.display = id === screenId ? 'flex' : 'none';
        });
    }
    
    initPlayers() {
        const char1 = this.characters[this.selectedCharacters[0]];
        const char2 = this.characters[this.selectedCharacters[1]];
        
        this.player1 = new Fighter(
            200,
            500,
            char1,
            this,
            1
        );
        
        this.player2 = new Fighter(
            900,
            500,
            char2,
            this,
            2
        );
        
        this.player1.opponent = this.player2;
        this.player2.opponent = this.player1;
        
        document.getElementById('p1Name').textContent = char1.name;
        document.getElementById('p2Name').textContent = this.againstAI ? 'AI: ' + char2.name : char2.name;
        
        this.updateHealthBars();
        this.updateEnergyBars();
    }
    
    startTimer() {
        this.timer = 60;
        this.updateTimerDisplay();
        
        this.timerInterval = setInterval(() => {
            if (!this.isPaused && this.gameState === 'playing') {
                this.timer--;
                this.updateTimerDisplay();
                
                if (this.timer <= 0) {
                    this.endGameByTime();
                }
            }
        }, 1000);
    }
    
    clearTimer() {
        if (this.timerInterval) {
            clearInterval(this.timerInterval);
            this.timerInterval = null;
        }
    }
    
    updateTimerDisplay() {
        document.getElementById('timer').textContent = this.timer;
        
        const timerElement = document.getElementById('timer');
        if (this.timer <= 10) {
            timerElement.classList.add('warning');
        } else {
            timerElement.classList.remove('warning');
        }
    }
    
    updateHealthBars() {
        const p1Percent = (this.player1.health / this.player1.maxHealth) * 100;
        const p2Percent = (this.player2.health / this.player2.maxHealth) * 100;
        
        document.getElementById('p1HealthFill').style.width = p1Percent + '%';
        document.getElementById('p2HealthFill').style.width = p2Percent + '%';
        
        if (p1Percent < 30) {
            document.getElementById('p1HealthFill').style.background = 'linear-gradient(180deg, #ff6b6b 0%, #ee5a5a 30%, #c0392b 70%, #a93226 100%)';
        } else {
            document.getElementById('p1HealthFill').style.background = 'linear-gradient(180deg, #ff6b81 0%, #ff4757 30%, #e84118 70%, #c23616 100%)';
        }
        
        if (p2Percent < 30) {
            document.getElementById('p2HealthFill').style.background = 'linear-gradient(180deg, #ff6b6b 0%, #ee5a5a 30%, #c0392b 70%, #a93226 100%)';
        } else {
            document.getElementById('p2HealthFill').style.background = 'linear-gradient(180deg, #5352ed 0%, #3742fa 30%, #273c75 70%, #192a56 100%)';
        }
    }
    
    updateEnergyBars() {
        const p1Percent = (this.player1.energy / 100) * 100;
        const p2Percent = (this.player2.energy / 100) * 100;
        
        document.getElementById('p1EnergyFill').style.width = p1Percent + '%';
        document.getElementById('p2EnergyFill').style.width = p2Percent + '%';
        
        const p1SuperIndicator = document.getElementById('p1SuperIndicator');
        const p2SuperIndicator = document.getElementById('p2SuperIndicator');
        
        if (this.player1.energy >= 100) {
            p1SuperIndicator.style.display = 'block';
        } else {
            p1SuperIndicator.style.display = 'none';
        }
        
        if (this.player2.energy >= 100) {
            p2SuperIndicator.style.display = 'block';
        } else {
            p2SuperIndicator.style.display = 'none';
        }
    }
    
    updateComboDisplay(playerNum, comboCount) {
        const element = document.getElementById(`p${playerNum}Combo`);
        const countElement = element.querySelector('.comboCount');
        
        if (comboCount > 1) {
            countElement.textContent = comboCount;
            element.style.opacity = '1';
            element.classList.add('active');
        } else {
            element.style.opacity = '0';
            element.classList.remove('active');
        }
    }
    
    endGame(winner) {
        this.gameState = 'result';
        this.clearTimer();
        
        const winnerChar = winner === 1 ? this.player1.character : this.player2.character;
        document.getElementById('resultText').textContent = `${winnerChar.name} 获胜!`;
        document.getElementById('resultText').style.color = winnerChar.color;
        this.showScreen('resultScreen');
    }
    
    endGameByTime() {
        if (this.player1.health > this.player2.health) {
            this.endGame(1);
        } else if (this.player2.health > this.player1.health) {
            this.endGame(2);
        } else {
            this.gameState = 'result';
            this.clearTimer();
            document.getElementById('resultText').textContent = '平局!';
            document.getElementById('resultText').style.color = '#ffd32a';
            this.showScreen('resultScreen');
        }
    }
    
    restart() {
        this.showScreen('none');
        this.initPlayers();
        this.gameState = 'playing';
        this.startTimer();
        this.effects = [];
        this.particles = [];
    }
    
    addEffect(effect) {
        this.effects.push(effect);
    }
    
    addParticle(particle) {
        this.particles.push(particle);
    }
    
    gameLoop() {
        this.ctx.clearRect(0, 0, this.width, this.height);
        
        if (this.gameState === 'playing' && !this.isPaused) {
            this.update();
        }
        
        this.render();
        
        requestAnimationFrame(() => this.gameLoop());
    }
    
    update() {
        this.player1.update();
        this.player2.update();
        
        if (this.againstAI) {
            this.updateAI();
        }
        
        this.updateEffects();
        this.updateParticles();
        this.updateScreenShake();
        
        this.keysPressed = {};
    }
    
    updateScreenShake() {
        if (this.screenShakeDuration > 0) {
            this.screenShakeDuration--;
            
            if (this.screenShakeDuration > 0) {
                this.screenShakeX = (Math.random() - 0.5) * this.screenShakeIntensity * 2;
                this.screenShakeY = (Math.random() - 0.5) * this.screenShakeIntensity * 2;
            } else {
                this.screenShakeX = 0;
                this.screenShakeY = 0;
                this.screenShakeIntensity = 0;
            }
        }
    }
    
    triggerScreenShake(intensity, duration) {
        this.screenShakeIntensity = intensity;
        this.screenShakeDuration = duration;
    }
    
    triggerFlash() {
        const flashEffect = document.getElementById('flashEffect');
        if (flashEffect) {
            flashEffect.classList.remove('hit');
            void flashEffect.offsetWidth;
            flashEffect.classList.add('hit');
        }
    }
    
    updateAI() {
        const ai = this.player2;
        const opponent = this.player1;
        const distance = Math.abs(ai.x - opponent.x);
        
        if (!ai.isAttacking && !ai.isHurt && !ai.isBlocking) {
            if (distance > 150) {
                if (ai.x < opponent.x) {
                    ai.moveRight();
                } else {
                    ai.moveLeft();
                }
            } else if (distance < 80 && Math.random() < 0.02) {
                ai.moveBack();
            }
            
            if (distance < 120) {
                const attackChance = Math.random();
                if (attackChance < 0.15) {
                    ai.attack('punch');
                } else if (attackChance < 0.25) {
                    ai.attack('kick');
                } else if (attackChance < 0.3) {
                    ai.attack('mediumPunch');
                } else if (attackChance < 0.35) {
                    ai.attack('mediumKick');
                }
            }
            
            if (ai.energy >= 30 && distance > 150 && distance < 250 && Math.random() < 0.02) {
                ai.useSpecial(0);
            }
            
            if (opponent.isAttacking && distance < 120) {
                const defenseChance = Math.random();
                if (defenseChance < 0.3) {
                    ai.block();
                } else if (defenseChance < 0.5) {
                    ai.dodge();
                }
            }
            
            if (Math.random() < 0.01 && !ai.isJumping) {
                ai.jump();
            }
        }
    }
    
    updateEffects() {
        for (let i = this.effects.length - 1; i >= 0; i--) {
            const effect = this.effects[i];
            effect.update();
            
            if (effect.isExpired()) {
                this.effects.splice(i, 1);
            }
        }
    }
    
    updateParticles() {
        for (let i = this.particles.length - 1; i >= 0; i--) {
            const particle = this.particles[i];
            particle.update();
            
            if (particle.isExpired()) {
                this.particles.splice(i, 1);
            }
        }
    }
    
    render() {
        this.ctx.save();
        
        if (this.screenShakeX !== 0 || this.screenShakeY !== 0) {
            this.ctx.translate(this.screenShakeX, this.screenShakeY);
        }
        
        this.renderScene();
        
        if (this.gameState === 'playing' || this.gameState === 'result') {
            this.player1.render(this.ctx);
            this.player2.render(this.ctx);
            
            this.renderEffects();
            this.renderParticles();
        }
        
        this.ctx.restore();
    }
    
    renderScene() {
        if (!this.currentScene) {
            const gradient = this.ctx.createLinearGradient(0, 0, 0, this.height);
            gradient.addColorStop(0, '#1a1a2e');
            gradient.addColorStop(1, '#0f0f23');
            this.ctx.fillStyle = gradient;
            this.ctx.fillRect(0, 0, this.width, this.height);
            return;
        }
        
        const gradient = this.ctx.createLinearGradient(0, 0, 0, this.height);
        gradient.addColorStop(0, this.currentScene.skyGradient[0]);
        gradient.addColorStop(1, this.currentScene.skyGradient[1]);
        this.ctx.fillStyle = gradient;
        this.ctx.fillRect(0, 0, this.width, this.height);
        
        this.currentScene.objects.forEach(obj => {
            this.renderSceneObject(obj);
        });
        
        this.ctx.fillStyle = this.currentScene.groundColor;
        this.ctx.fillRect(0, 500, this.width, 200);
        
        this.ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
        this.ctx.lineWidth = 2;
        this.ctx.beginPath();
        this.ctx.moveTo(0, 500);
        this.ctx.lineTo(this.width, 500);
        this.ctx.stroke();
    }
    
    renderSceneObject(obj) {
        switch (obj.type) {
            case 'building':
                this.ctx.fillStyle = obj.color;
                this.ctx.fillRect(obj.x, obj.y, obj.width, obj.height);
                
                for (let i = 0; i < 4; i++) {
                    for (let j = 0; j < 5; j++) {
                        if (Math.random() > 0.3) {
                            this.ctx.fillStyle = Math.random() > 0.5 ? '#f1c40f' : 'rgba(0, 0, 0, 0.3)';
                            this.ctx.fillRect(
                                obj.x + 20 + i * (obj.width / 4),
                                obj.y + 20 + j * (obj.height / 5),
                                25,
                                30
                            );
                        }
                    }
                }
                break;
                
            case 'lamp':
                this.ctx.fillStyle = '#555';
                this.ctx.fillRect(obj.x, obj.y, 8, 150);
                this.ctx.fillStyle = obj.color;
                this.ctx.beginPath();
                this.ctx.arc(obj.x + 4, obj.y - 10, 15, 0, Math.PI * 2);
                this.ctx.fill();
                
                const lightGradient = this.ctx.createRadialGradient(
                    obj.x + 4, obj.y - 10, 0,
                    obj.x + 4, obj.y - 10, 80
                );
                lightGradient.addColorStop(0, 'rgba(241, 196, 15, 0.3)');
                lightGradient.addColorStop(1, 'rgba(241, 196, 15, 0)');
                this.ctx.fillStyle = lightGradient;
                this.ctx.beginPath();
                this.ctx.arc(obj.x + 4, obj.y - 10, 80, 0, Math.PI * 2);
                this.ctx.fill();
                break;
                
            case 'wall':
                this.ctx.fillStyle = obj.color;
                this.ctx.fillRect(obj.x, obj.y, obj.width, obj.height);
                
                for (let i = 0; i < obj.width; i += 40) {
                    for (let j = 0; j < obj.height; j += 20) {
                        this.ctx.strokeStyle = 'rgba(0, 0, 0, 0.2)';
                        this.ctx.strokeRect(obj.x + i + (j % 40), obj.y + j, 40, 20);
                    }
                }
                break;
                
            case 'banner':
                this.ctx.fillStyle = obj.color;
                this.ctx.fillRect(obj.x, obj.y, obj.width, obj.height);
                this.ctx.fillStyle = '#f1c40f';
                this.ctx.font = 'bold 80px Arial';
                this.ctx.textAlign = 'center';
                this.ctx.fillText(obj.text, obj.x + obj.width / 2, obj.y + obj.height / 2 + 30);
                break;
                
            case 'pillar':
                this.ctx.fillStyle = obj.color;
                this.ctx.fillRect(obj.x, obj.y, obj.width, obj.height);
                
                this.ctx.fillStyle = '#3e2723';
                this.ctx.fillRect(obj.x - 10, obj.y - 20, obj.width + 20, 30);
                this.ctx.fillRect(obj.x - 10, obj.y + obj.height - 10, obj.width + 20, 30);
                break;
                
            case 'water':
                this.ctx.fillStyle = obj.color;
                this.ctx.fillRect(obj.x, obj.y, obj.width, obj.height);
                
                for (let i = 0; i < 5; i++) {
                    const waveY = obj.y + 10 + Math.sin(Date.now() / 500 + i) * 5;
                    this.ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)';
                    this.ctx.beginPath();
                    this.ctx.moveTo(0, waveY);
                    
                    for (let x = 0; x < this.width; x += 20) {
                        const y = waveY + Math.sin(Date.now() / 500 + x / 50) * 3;
                        this.ctx.lineTo(x, y);
                    }
                    this.ctx.stroke();
                }
                break;
                
            case 'palm':
                this.ctx.fillStyle = '#795548';
                this.ctx.fillRect(obj.x + 30, obj.y + 50, 20, 150);
                
                this.ctx.fillStyle = '#228B22';
                for (let i = 0; i < 6; i++) {
                    const angle = (i / 6) * Math.PI * 2;
                    const leafX = obj.x + 40 + Math.cos(angle) * obj.size;
                    const leafY = obj.y + 30 + Math.sin(angle) * obj.size * 0.5;
                    
                    this.ctx.beginPath();
                    this.ctx.moveTo(obj.x + 40, obj.y + 50);
                    this.ctx.quadraticCurveTo(
                        obj.x + 40 + Math.cos(angle) * obj.size * 0.5,
                        obj.y + 30 + Math.sin(angle) * obj.size * 0.3,
                        leafX,
                        leafY
                    );
                    this.ctx.quadraticCurveTo(
                        obj.x + 40 + Math.cos(angle) * obj.size * 0.5,
                        obj.y + 50 + Math.sin(angle) * obj.size * 0.2,
                        obj.x + 40,
                        obj.y + 50
                    );
                    this.ctx.fill();
                }
                break;
                
            case 'boat':
                this.ctx.fillStyle = obj.color;
                this.ctx.beginPath();
                this.ctx.moveTo(obj.x, obj.y + 30);
                this.ctx.lineTo(obj.x + 60, obj.y + 30);
                this.ctx.lineTo(obj.x + 50, obj.y + 50);
                this.ctx.lineTo(obj.x + 10, obj.y + 50);
                this.ctx.closePath();
                this.ctx.fill();
                
                this.ctx.fillStyle = '#fff';
                this.ctx.fillRect(obj.x + 28, obj.y - 20, 4, 50);
                this.ctx.fillStyle = '#e74c3c';
                this.ctx.beginPath();
                this.ctx.moveTo(obj.x + 32, obj.y - 20);
                this.ctx.lineTo(obj.x + 60, obj.y - 5);
                this.ctx.lineTo(obj.x + 32, obj.y + 10);
                this.ctx.closePath();
                this.ctx.fill();
                break;
                
            case 'sun':
                const sunGlow = this.ctx.createRadialGradient(
                    obj.x, obj.y, 0,
                    obj.x, obj.y, obj.radius * 3
                );
                sunGlow.addColorStop(0, 'rgba(241, 196, 15, 0.5)');
                sunGlow.addColorStop(1, 'rgba(241, 196, 15, 0)');
                this.ctx.fillStyle = sunGlow;
                this.ctx.beginPath();
                this.ctx.arc(obj.x, obj.y, obj.radius * 3, 0, Math.PI * 2);
                this.ctx.fill();
                
                this.ctx.fillStyle = obj.color;
                this.ctx.beginPath();
                this.ctx.arc(obj.x, obj.y, obj.radius, 0, Math.PI * 2);
                this.ctx.fill();
                break;
                
            case 'cloud':
                this.ctx.fillStyle = obj.color;
                const cloudX = (obj.x + Date.now() / 100) % (this.width + 100) - 50;
                
                this.ctx.beginPath();
                this.ctx.arc(cloudX, obj.y, obj.size * 0.5, 0, Math.PI * 2);
                this.ctx.arc(cloudX + obj.size * 0.5, obj.y - obj.size * 0.2, obj.size * 0.6, 0, Math.PI * 2);
                this.ctx.arc(cloudX + obj.size, obj.y, obj.size * 0.4, 0, Math.PI * 2);
                this.ctx.arc(cloudX + obj.size * 0.3, obj.y + obj.size * 0.1, obj.size * 0.45, 0, Math.PI * 2);
                this.ctx.fill();
                break;
        }
    }
    
    renderEffects() {
        this.effects.forEach(effect => {
            effect.render(this.ctx);
        });
    }
    
    renderParticles() {
        this.particles.forEach(particle => {
            particle.render(this.ctx);
        });
    }
}

class Fighter {
    constructor(x, y, character, game, playerNum) {
        this.x = x;
        this.y = y;
        this.width = 80;
        this.height = 150;
        this.velocityX = 0;
        this.velocityY = 0;
        this.groundY = 500;
        this.facing = playerNum === 1 ? 1 : -1;
        
        this.character = character;
        this.game = game;
        this.playerNum = playerNum;
        this.opponent = null;
        
        this.maxHealth = character.health;
        this.health = character.health;
        this.energy = 0;
        this.maxEnergy = 100;
        
        this.speed = character.speed;
        this.jumpPower = character.jumpPower;
        
        this.isJumping = false;
        this.isAttacking = false;
        this.isBlocking = false;
        this.isHurt = false;
        this.isDodging = false;
        this.isCrouching = false;
        
        this.attackCooldown = 0;
        this.currentAttack = null;
        this.attackFrame = 0;
        this.attackHitBox = null;
        this.hitConfirmed = false;
        
        this.hurtTimer = 0;
        this.blockTimer = 0;
        this.dodgeTimer = 0;
        
        this.comboCount = 0;
        this.comboTimer = 0;
        
        this.animFrame = 0;
        this.animTimer = 0;
        
        this.inputBuffer = [];
        this.bufferSize = 10;
        
        this.setupControls();
    }
    
    setupControls() {
        if (this.playerNum === 1) {
            this.controls = {
                left: 'ArrowLeft',
                right: 'ArrowRight',
                up: 'ArrowUp',
                down: 'ArrowDown',
                jump: 'ArrowUp',
                block: 'Space',
                dodge: 'AltLeft',
                punch: 'KeyJ',
                kick: 'KeyK',
                special: 'KeyU',
                mediumPunch: 'KeyI',
                mediumKick: 'KeyO',
                heavyPunch: 'KeyL'
            };
        } else {
            this.controls = {
                left: 'KeyA',
                right: 'KeyD',
                up: 'KeyW',
                down: 'KeyS',
                jump: 'KeyW',
                block: 'KeyS',
                dodge: 'ShiftRight',
                punch: 'Digit1',
                kick: 'Digit2',
                special: 'Digit4',
                mediumPunch: 'Digit3',
                mediumKick: 'Digit5',
                heavyPunch: 'Digit6'
            };
        }
    }
    
    update() {
        this.handleInput();
        this.updatePhysics();
        this.updateTimers();
        this.updateAttack();
        this.updateFacing();
        this.updateAnimation();
    }
    
    handleInput() {
        if (this.isDodging || this.isHurt) return;
        
        if (!this.isAttacking) {
            if (this.game.keys[this.controls.left]) {
                this.moveLeft();
            } else if (this.game.keys[this.controls.right]) {
                this.moveRight();
            } else {
                this.velocityX *= 0.8;
            }
            
            if (this.game.keys[this.controls.down]) {
                this.isCrouching = true;
            } else {
                this.isCrouching = false;
            }
            
            if (this.game.keysPressed[this.controls.jump] && !this.isJumping) {
                this.jump();
            }
        }
        
        if (this.game.keysPressed[this.controls.block] && !this.isAttacking) {
            this.block();
        } else if (!this.game.keys[this.controls.block]) {
            this.isBlocking = false;
        }
        
        if (this.game.keysPressed[this.controls.dodge] && !this.isAttacking && !this.isDodging && this.dodgeTimer <= 0) {
            this.dodge();
        }
        
        if (this.attackCooldown <= 0 && !this.isAttacking && !this.isHurt && !this.isBlocking) {
            if (this.game.keysPressed[this.controls.punch]) {
                this.attack('punch');
            } else if (this.game.keysPressed[this.controls.kick]) {
                this.attack('kick');
            } else if (this.game.keysPressed[this.controls.mediumPunch]) {
                this.attack('mediumPunch');
            } else if (this.game.keysPressed[this.controls.mediumKick]) {
                this.attack('mediumKick');
            } else if (this.game.keysPressed[this.controls.heavyPunch]) {
                this.attack('heavyPunch');
            }
        }
        
        if (this.game.keysPressed[this.controls.special]) {
            if (this.energy >= 100) {
                this.useSpecial(2);
            } else if (this.energy >= 50) {
                this.useSpecial(1);
            } else if (this.energy >= 30) {
                this.useSpecial(0);
            }
        }
    }
    
    moveLeft() {
        if (!this.isAttacking) {
            this.velocityX = -this.speed;
        }
    }
    
    moveRight() {
        if (!this.isAttacking) {
            this.velocityX = this.speed;
        }
    }
    
    moveBack() {
        if (!this.isAttacking) {
            this.velocityX = -this.facing * this.speed;
        }
    }
    
    jump() {
        this.isJumping = true;
        this.velocityY = -this.jumpPower;
    }
    
    block() {
        this.isBlocking = true;
        this.velocityX = 0;
    }
    
    dodge() {
        this.isDodging = true;
        this.dodgeTimer = 40;
        this.velocityX = this.facing * 12;
    }
    
    attack(attackType) {
        if (this.attackCooldown > 0 || this.isAttacking) return;
        
        const attack = this.character.attacks[attackType];
        if (!attack) return;
        
        this.isAttacking = true;
        this.currentAttack = { ...attack, type: attackType };
        this.attackFrame = 0;
        this.attackCooldown = attack.cooldown;
        this.hitConfirmed = false;
    }
    
    useSpecial(specialIndex) {
        if (this.attackCooldown > 0 || this.isAttacking) return;
        
        const special = this.character.specials[specialIndex];
        if (!special || this.energy < special.cost) return;
        
        this.energy -= special.cost;
        this.game.updateEnergyBars();
        
        this.isAttacking = true;
        this.currentAttack = { ...special, type: 'special' };
        this.attackFrame = 0;
        this.attackCooldown = special.speed * 2;
        this.hitConfirmed = false;
        
        this.createSpecialEffect(special.type);
    }
    
    createSpecialEffect(type) {
        const effectX = this.x + (this.facing === 1 ? this.width : -80);
        const effectY = this.y + this.height / 2;
        
        switch (type) {
            case 'projectile':
                this.game.addEffect(new Projectile(
                    effectX,
                    effectY,
                    this.facing * 8,
                    0,
                    this.character.color,
                    this
                ));
                break;
                
            case 'uppercut':
                this.velocityY = -18;
                this.game.addEffect(new RisingEffect(
                    this.x,
                    this.y,
                    this.character.color
                ));
                break;
                
            case 'super':
                for (let i = 0; i < 20; i++) {
                    this.game.addParticle(new Particle(
                        this.x + this.width / 2,
                        this.y + this.height / 2,
                        (Math.random() - 0.5) * 10,
                        (Math.random() - 0.5) * 10,
                        this.character.color,
                        60
                    ));
                }
                break;
                
            case 'chain':
                this.game.addEffect(new ChainEffect(
                    effectX,
                    effectY,
                    this.character.color,
                    this
                ));
                break;
                
            case 'dash':
                this.velocityX = this.facing * 15;
                this.game.addEffect(new DashEffect(
                    this.x,
                    this.y,
                    this.character.color
                ));
                break;
                
            case 'air':
                if (!this.isJumping) {
                    this.jump();
                }
                this.velocityX = this.facing * 8;
                break;
        }
    }
    
    updatePhysics() {
        if (this.isJumping) {
            this.velocityY += 0.8;
        }
        
        if (this.isDodging && this.dodgeTimer < 30) {
            this.velocityX *= 0.9;
        }
        
        this.x += this.velocityX;
        this.y += this.velocityY;
        
        if (this.x < 0) this.x = 0;
        if (this.x > this.game.width - this.width) this.x = this.game.width - this.width;
        
        if (this.y >= this.groundY - this.height) {
            this.y = this.groundY - this.height;
            this.isJumping = false;
            this.velocityY = 0;
        }
    }
    
    updateTimers() {
        if (this.attackCooldown > 0) this.attackCooldown--;
        if (this.hurtTimer > 0) {
            this.hurtTimer--;
            if (this.hurtTimer <= 0) this.isHurt = false;
        }
        if (this.blockTimer > 0) {
            this.blockTimer--;
            if (this.blockTimer <= 0) this.isBlocking = false;
        }
        if (this.dodgeTimer > 0) {
            this.dodgeTimer--;
            if (this.dodgeTimer <= 0) this.isDodging = false;
        }
        
        if (this.comboTimer > 0) {
            this.comboTimer--;
            if (this.comboTimer <= 0) {
                this.comboCount = 0;
                this.game.updateComboDisplay(this.playerNum, 0);
            }
        }
    }
    
    updateAttack() {
        if (!this.isAttacking || !this.currentAttack) return;
        
        this.attackFrame++;
        
        const attackDuration = this.currentAttack.speed;
        const hitStartFrame = Math.floor(attackDuration * 0.3);
        const hitEndFrame = Math.floor(attackDuration * 0.6);
        
        if (this.attackFrame >= hitStartFrame && this.attackFrame <= hitEndFrame && !this.hitConfirmed) {
            this.createAttackHitbox();
            this.checkAttackHit();
        }
        
        if (this.attackFrame > attackDuration) {
            this.isAttacking = false;
            this.currentAttack = null;
            this.attackHitBox = null;
        }
    }
    
    createAttackHitbox() {
        if (!this.currentAttack) return;
        
        const range = this.currentAttack.range;
        const hitboxWidth = range;
        const hitboxHeight = this.isCrouching ? 60 : 100;
        
        this.attackHitBox = {
            x: this.facing === 1 ? this.x + this.width : this.x - hitboxWidth,
            y: this.y + (this.isCrouching ? 60 : 30),
            width: hitboxWidth,
            height: hitboxHeight
        };
    }
    
    checkAttackHit() {
        if (!this.attackHitBox || !this.opponent) return;
        
        const opponentHitbox = {
            x: this.opponent.x,
            y: this.opponent.y,
            width: this.opponent.width,
            height: this.opponent.height
        };
        
        if (this.checkCollision(this.attackHitBox, opponentHitbox)) {
            if (this.opponent.isDodging) {
                return;
            }
            
            if (this.opponent.isBlocking) {
                this.onBlock();
            } else {
                this.onHit();
            }
        }
    }
    
    checkCollision(box1, box2) {
        return box1.x < box2.x + box2.width &&
               box1.x + box1.width > box2.x &&
               box1.y < box2.y + box2.height &&
               box1.y + box1.height > box2.y;
    }
    
    onHit() {
        if (this.hitConfirmed) return;
        
        this.hitConfirmed = true;
        this.comboCount++;
        this.comboTimer = 120;
        
        this.energy = Math.min(this.maxEnergy, this.energy + 10);
        this.game.updateEnergyBars();
        
        this.game.updateComboDisplay(this.playerNum, this.comboCount);
        
        let damage = this.currentAttack.damage;
        damage = Math.floor(damage * (1 + this.comboCount * 0.05));
        
        this.opponent.takeDamage(damage);
        
        this.createHitEffect();
        this.createHitParticles();
        
        this.velocityX *= 0.5;
    }
    
    onBlock() {
        if (this.hitConfirmed) return;
        
        this.hitConfirmed = true;
        
        const blockDamage = Math.floor(this.currentAttack.damage * 0.3);
        this.opponent.takeDamage(blockDamage);
        
        this.opponent.velocityX = this.facing * 3;
        
        this.createBlockEffect();
    }
    
    takeDamage(damage) {
        this.health = Math.max(0, this.health - damage);
        this.game.updateHealthBars();
        
        this.isHurt = true;
        this.hurtTimer = 15;
        
        this.velocityX = this.opponent.facing * 5;
        
        this.energy = Math.min(this.maxEnergy, this.energy + 5);
        this.game.updateEnergyBars();
        
        const shakeIntensity = damage > 40 ? 8 : (damage > 25 ? 5 : 3);
        const shakeDuration = damage > 40 ? 15 : (damage > 25 ? 10 : 5);
        this.game.triggerScreenShake(shakeIntensity, shakeDuration);
        
        if (damage > 30) {
            this.game.triggerFlash();
        }
        
        if (this.health <= 0) {
            this.game.endGame(this.opponent.playerNum);
        }
    }
    
    createHitEffect() {
        const hitX = this.opponent.x + this.opponent.width / 2;
        const hitY = this.opponent.y + this.opponent.height / 2;
        
        this.game.addEffect(new HitEffect(
            hitX,
            hitY,
            '#ffd32a'
        ));
        
        this.game.addEffect(new HitText(
            hitX,
            hitY - 50,
            `-${Math.floor(this.currentAttack.damage * (1 + this.comboCount * 0.05))}`,
            '#ff4757'
        ));
    }
    
    createBlockEffect() {
        const hitX = this.opponent.x + this.opponent.width / 2;
        const hitY = this.opponent.y + this.opponent.height / 2;
        
        this.game.addEffect(new BlockEffect(
            hitX,
            hitY,
            '#74b9ff'
        ));
    }
    
    createHitParticles() {
        const hitX = this.opponent.x + this.opponent.width / 2;
        const hitY = this.opponent.y + this.opponent.height / 2;
        
        for (let i = 0; i < 15; i++) {
            this.game.addParticle(new Particle(
                hitX,
                hitY,
                (Math.random() - 0.5) * 15,
                (Math.random() - 0.5) * 15,
                Math.random() > 0.5 ? '#ffd32a' : this.opponent.character.color,
                30 + Math.random() * 20
            ));
        }
    }
    
    updateFacing() {
        if (!this.opponent) return;
        
        if (!this.isAttacking && !this.isHurt) {
            if (this.x < this.opponent.x) {
                this.facing = 1;
            } else {
                this.facing = -1;
            }
        }
    }
    
    updateAnimation() {
        this.animTimer++;
        if (this.animTimer >= 8) {
            this.animTimer = 0;
            this.animFrame = (this.animFrame + 1) % 4;
        }
    }
    
    render(ctx) {
        ctx.save();
        
        if (this.isDodging && this.dodgeTimer % 4 < 2) {
            ctx.globalAlpha = 0.4;
        }
        
        if (this.isHurt && this.hurtTimer % 2 === 0) {
            ctx.globalAlpha = 0.6;
        }
        
        const centerX = this.x + this.width / 2;
        const centerY = this.y + this.height / 2;
        
        ctx.translate(centerX, centerY);
        ctx.scale(this.facing, 1);
        ctx.translate(-this.width / 2, -this.height / 2);
        
        this.renderShadow(ctx);
        this.renderLimbs(ctx);
        this.renderBody(ctx);
        this.renderHead(ctx);
        
        if (this.isBlocking) {
            this.renderBlockShield(ctx);
        }
        
        this.renderOutline(ctx);
        
        ctx.restore();
        
        if (this.currentAttack && this.attackHitBox) {
            ctx.save();
            ctx.strokeStyle = 'rgba(255, 0, 0, 0.2)';
            ctx.lineWidth = 2;
            ctx.strokeRect(
                this.attackHitBox.x,
                this.attackHitBox.y,
                this.attackHitBox.width,
                this.attackHitBox.height
            );
            ctx.restore();
        }
    }
    
    renderShadow(ctx) {
        ctx.save();
        ctx.globalAlpha = 0.3;
        
        const shadowWidth = 70;
        const shadowHeight = 15;
        const shadowY = this.isCrouching ? 145 : 140;
        
        const gradient = ctx.createRadialGradient(
            this.width / 2, shadowY,
            0,
            this.width / 2, shadowY,
            shadowWidth / 2
        );
        gradient.addColorStop(0, 'rgba(0, 0, 0, 0.5)');
        gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
        
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.ellipse(
            this.width / 2,
            shadowY,
            shadowWidth / 2,
            shadowHeight / 2,
            0, 0, Math.PI * 2
        );
        ctx.fill();
        
        ctx.restore();
    }
    
    renderOutline(ctx) {
        if (!this.isAttacking && !this.isHurt && !this.isDodging) return;
        
        ctx.save();
        ctx.globalAlpha = 0.6;
        ctx.strokeStyle = this.isHurt ? '#ff4757' : this.character.color;
        ctx.lineWidth = 3;
        ctx.globalCompositeOperation = 'source-over';
        
        ctx.strokeRect(5, 40, 70, 100);
        
        ctx.restore();
    }
    
    renderBody(ctx) {
        const bodyColor = this.character.color;
        const secondaryColor = this.character.secondaryColor;
        
        let bodyOffsetX = 0;
        let bodyOffsetY = 0;
        
        if (this.isAttacking) {
            const progress = this.attackFrame / (this.currentAttack?.speed || 20);
            if (progress > 0.2 && progress < 0.7) {
                bodyOffsetX = Math.sin(progress * Math.PI) * 20;
            }
        }
        
        const bodyX = this.isCrouching ? 5 + bodyOffsetX : 10 + bodyOffsetX;
        const bodyY = this.isCrouching ? 60 : 45;
        const bodyWidth = this.isCrouching ? 70 : 60;
        const bodyHeight = this.isCrouching ? 80 : 90;
        
        ctx.save();
        
        ctx.fillStyle = 'rgba(0, 0, 0, 0.3)';
        ctx.fillRect(bodyX + 3, bodyY + 3, bodyWidth, bodyHeight);
        
        const bodyGradient = ctx.createLinearGradient(
            bodyX, bodyY,
            bodyX + bodyWidth, bodyY
        );
        bodyGradient.addColorStop(0, this.darkenColor(bodyColor, 20));
        bodyGradient.addColorStop(0.3, bodyColor);
        bodyGradient.addColorStop(0.7, bodyColor);
        bodyGradient.addColorStop(1, this.darkenColor(bodyColor, 30));
        
        ctx.fillStyle = bodyGradient;
        ctx.fillRect(bodyX, bodyY, bodyWidth, bodyHeight);
        
        const highlightGradient = ctx.createLinearGradient(
            bodyX, bodyY,
            bodyX, bodyY + bodyHeight
        );
        highlightGradient.addColorStop(0, 'rgba(255, 255, 255, 0.2)');
        highlightGradient.addColorStop(0.3, 'rgba(255, 255, 255, 0.1)');
        highlightGradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
        
        ctx.fillStyle = highlightGradient;
        ctx.fillRect(bodyX, bodyY, bodyWidth, bodyHeight);
        
        const chestGradient = ctx.createLinearGradient(
            20 + bodyOffsetX, 55,
            20 + bodyOffsetX, 85
        );
        chestGradient.addColorStop(0, this.lightenColor(secondaryColor, 20));
        chestGradient.addColorStop(1, secondaryColor);
        
        ctx.fillStyle = chestGradient;
        ctx.fillRect(20 + bodyOffsetX, 55, 40, 30);
        
        ctx.fillStyle = 'rgba(0, 0, 0, 0.4)';
        ctx.fillRect(20 + bodyOffsetX, 55, 40, 2);
        ctx.fillRect(20 + bodyOffsetX, 83, 40, 2);
        
        ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
        ctx.fillRect(15 + bodyOffsetX, 90, 50, 5);
        
        ctx.fillStyle = this.lightenColor(secondaryColor, 15);
        ctx.fillRect(22 + bodyOffsetX, 58, 12, 8);
        ctx.fillRect(46 + bodyOffsetX, 58, 12, 8);
        
        ctx.restore();
    }
    
    darkenColor(color, percent) {
        const num = parseInt(color.replace('#', ''), 16);
        const amt = Math.round(2.55 * percent);
        const R = Math.max(0, (num >> 16) - amt);
        const G = Math.max(0, ((num >> 8) & 0x00FF) - amt);
        const B = Math.max(0, (num & 0x0000FF) - amt);
        return '#' + (0x1000000 + (R << 16) + (G << 8) + B).toString(16).slice(1);
    }
    
    lightenColor(color, percent) {
        const num = parseInt(color.replace('#', ''), 16);
        const amt = Math.round(2.55 * percent);
        const R = Math.min(255, (num >> 16) + amt);
        const G = Math.min(255, ((num >> 8) & 0x00FF) + amt);
        const B = Math.min(255, (num & 0x0000FF) + amt);
        return '#' + (0x1000000 + (R << 16) + (G << 8) + B).toString(16).slice(1);
    }
    
    renderHead(ctx) {
        const headColor = '#f5deb3';
        const hairColor = this.character.color;
        
        let headOffsetX = 0;
        let headOffsetY = 0;
        
        if (this.isAttacking) {
            const progress = this.attackFrame / (this.currentAttack?.speed || 20);
            if (progress > 0.2 && progress < 0.7) {
                headOffsetX = Math.sin(progress * Math.PI) * 15;
            }
        }
        
        if (this.isCrouching) {
            headOffsetY += 30;
        }
        
        const headX = 40 + headOffsetX;
        const headY = 30 + headOffsetY;
        
        ctx.save();
        
        ctx.fillStyle = 'rgba(0, 0, 0, 0.2)';
        ctx.beginPath();
        ctx.arc(headX + 2, headY + 2, 22, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.fillStyle = hairColor;
        ctx.beginPath();
        ctx.moveTo(headX - 25, headY + 5);
        ctx.quadraticCurveTo(headX - 28, headY - 25, headX, headY - 28);
        ctx.quadraticCurveTo(headX + 28, headY - 25, headX + 25, headY + 5);
        ctx.fill();
        
        ctx.fillStyle = this.darkenColor(hairColor, 20);
        ctx.beginPath();
        ctx.moveTo(headX - 15, headY - 10);
        ctx.lineTo(headX - 10, headY - 20);
        ctx.lineTo(headX - 5, headY - 12);
        ctx.lineTo(headX, headY - 22);
        ctx.lineTo(headX + 5, headY - 12);
        ctx.lineTo(headX + 10, headY - 20);
        ctx.lineTo(headX + 15, headY - 10);
        ctx.fill();
        
        const faceGradient = ctx.createRadialGradient(
            headX - 5, headY - 5, 0,
            headX, headY, 25
        );
        faceGradient.addColorStop(0, this.lightenColor(headColor, 10));
        faceGradient.addColorStop(0.5, headColor);
        faceGradient.addColorStop(1, this.darkenColor(headColor, 15));
        
        ctx.fillStyle = faceGradient;
        ctx.beginPath();
        ctx.arc(headX, headY, 22, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.fillStyle = 'rgba(255, 255, 255, 0.15)';
        ctx.beginPath();
        ctx.ellipse(headX - 8, headY - 8, 8, 6, -0.3, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.fillStyle = 'rgba(0, 0, 0, 0.3)';
        ctx.fillRect(headX - 22, headY + 10, 44, 2);
        
        ctx.fillStyle = '#654321';
        ctx.beginPath();
        ctx.moveTo(headX - 20, headY + 2);
        ctx.quadraticCurveTo(headX - 10, headY - 3, headX, headY + 2);
        ctx.quadraticCurveTo(headX + 10, headY - 3, headX + 20, headY + 2);
        ctx.quadraticCurveTo(headX, headY + 5, headX - 20, headY + 2);
        ctx.fill();
        
        ctx.fillStyle = '#000';
        const eyeOffset = this.isHurt ? (Math.random() - 0.5) * 2 : 0;
        
        ctx.fillStyle = '#fff';
        ctx.beginPath();
        ctx.ellipse(headX - 8 + eyeOffset, headY - 2, 5, 6, 0, 0, Math.PI * 2);
        ctx.ellipse(headX + 8 + eyeOffset, headY - 2, 5, 6, 0, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.fillStyle = '#1a1a1a';
        ctx.beginPath();
        ctx.arc(headX - 8 + eyeOffset, headY - 2, 3, 0, Math.PI * 2);
        ctx.arc(headX + 8 + eyeOffset, headY - 2, 3, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.fillStyle = '#fff';
        ctx.beginPath();
        ctx.arc(headX - 9 + eyeOffset, headY - 4, 1.5, 0, Math.PI * 2);
        ctx.arc(headX + 7 + eyeOffset, headY - 4, 1.5, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.strokeStyle = '#8B4513';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(headX - 15, headY - 8);
        ctx.quadraticCurveTo(headX - 8, headY - 12, headX - 3, headY - 8);
        ctx.stroke();
        
        ctx.beginPath();
        ctx.moveTo(headX + 3, headY - 8);
        ctx.quadraticCurveTo(headX + 8, headY - 12, headX + 15, headY - 8);
        ctx.stroke();
        
        ctx.strokeStyle = '#000';
        ctx.lineWidth = 2;
        
        if (this.isBlocking) {
            ctx.beginPath();
            ctx.moveTo(headX - 12, headY + 10);
            ctx.lineTo(headX + 12, headY + 10);
            ctx.stroke();
        } else if (this.isHurt) {
            ctx.beginPath();
            ctx.moveTo(headX - 8, headY + 12);
            ctx.lineTo(headX - 4, headY + 9);
            ctx.lineTo(headX, headY + 12);
            ctx.lineTo(headX + 4, headY + 9);
            ctx.lineTo(headX + 8, headY + 12);
            ctx.stroke();
        } else if (this.isAttacking) {
            ctx.lineWidth = 2.5;
            ctx.beginPath();
            ctx.moveTo(headX - 10, headY + 9);
            ctx.quadraticCurveTo(headX, headY + 6, headX + 10, headY + 12);
            ctx.stroke();
        } else {
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.arc(headX, headY + 8, 5, 0.1 * Math.PI, 0.9 * Math.PI);
            ctx.stroke();
        }
        
        ctx.fillStyle = 'rgba(255, 150, 150, 0.2)';
        ctx.beginPath();
        ctx.ellipse(headX - 15, headY + 3, 4, 3, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.ellipse(headX + 15, headY + 3, 4, 3, 0, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.restore();
    }
    
    renderLimbs(ctx) {
        const limbColor = this.character.secondaryColor;
        const skinColor = '#f5deb3';
        
        let leftArmX = 0, leftArmY = 45, leftArmAngle = 0;
        let rightArmX = 0, rightArmY = 45, rightArmAngle = 0;
        let leftLegX = 15, leftLegY = 130, leftLegAngle = 0;
        let rightLegX = 45, rightLegY = 130, rightLegAngle = 0;
        
        if (this.isCrouching) {
            leftLegY += 30;
            rightLegY += 30;
            leftLegAngle = -0.5;
            rightLegAngle = 0.5;
        }
        
        if (Math.abs(this.velocityX) > 0.5 && !this.isAttacking) {
            const walkCycle = Math.sin(this.animFrame * Math.PI / 2);
            leftArmAngle = walkCycle * 0.3;
            rightArmAngle = -walkCycle * 0.3;
            leftLegAngle = walkCycle * 0.3;
            rightLegAngle = -walkCycle * 0.3;
        }
        
        if (this.isAttacking) {
            const progress = this.attackFrame / (this.currentAttack?.speed || 20);
            
            if (this.currentAttack?.type.includes('punch') || this.currentAttack?.type === 'special') {
                if (progress > 0.2 && progress < 0.8) {
                    rightArmX = Math.sin(progress * Math.PI) * 60;
                    rightArmAngle = Math.sin(progress * Math.PI) * 0.8;
                }
            }
            
            if (this.currentAttack?.type.includes('kick')) {
                if (progress > 0.2 && progress < 0.8) {
                    rightLegX = Math.sin(progress * Math.PI) * 40;
                    rightLegAngle = Math.sin(progress * Math.PI) * 1.2;
                }
            }
        }
        
        if (this.isBlocking) {
            leftArmAngle = -0.5;
            rightArmAngle = -0.5;
            leftArmY = 35;
            rightArmY = 35;
        }
        
        this.renderArm(ctx, 10 + leftArmX, leftArmY, leftArmAngle, limbColor, skinColor, false);
        
        this.renderArm(ctx, 70 + rightArmX, rightArmY, rightArmAngle, limbColor, skinColor, true);
        
        if (this.isAttacking && rightArmX > 40) {
            ctx.save();
            ctx.translate(70 + rightArmX, rightArmY);
            ctx.rotate(rightArmAngle);
            
            const effectAlpha = 0.3 + Math.sin(Date.now() / 50) * 0.2;
            const effectSize = 20 + Math.sin(Date.now() / 80) * 5;
            
            const gradient = ctx.createRadialGradient(0, 55, 0, 0, 55, effectSize);
            gradient.addColorStop(0, this.lightenColor(this.character.color, 30));
            gradient.addColorStop(0.5, this.character.color);
            gradient.addColorStop(1, 'transparent');
            
            ctx.globalAlpha = effectAlpha;
            ctx.fillStyle = gradient;
            ctx.beginPath();
            ctx.arc(0, 55, effectSize, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        }
        
        this.renderLeg(ctx, leftLegX, leftLegY, leftLegAngle, false);
        
        this.renderLeg(ctx, rightLegX, rightLegY, rightLegAngle, true);
        
        if (this.isAttacking && this.currentAttack?.type.includes('kick') && rightLegX > 20) {
            ctx.save();
            ctx.translate(rightLegX, rightLegY);
            ctx.rotate(rightLegAngle);
            
            const effectAlpha = 0.35 + Math.sin(Date.now() / 40) * 0.25;
            const effectSize = 25 + Math.sin(Date.now() / 70) * 5;
            
            const gradient = ctx.createRadialGradient(0, 55, 0, 0, 55, effectSize);
            gradient.addColorStop(0, this.lightenColor(this.character.color, 40));
            gradient.addColorStop(0.4, this.character.color);
            gradient.addColorStop(1, 'transparent');
            
            ctx.globalAlpha = effectAlpha;
            ctx.fillStyle = gradient;
            ctx.beginPath();
            ctx.arc(0, 55, effectSize, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        }
    }
    
    renderArm(ctx, x, y, angle, limbColor, skinColor, isRight) {
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(angle);
        
        ctx.fillStyle = 'rgba(0, 0, 0, 0.2)';
        ctx.fillRect(-3, 2, 10, 52);
        
        const armGradient = ctx.createLinearGradient(-5, 0, 5, 0);
        armGradient.addColorStop(0, this.darkenColor(limbColor, 20));
        armGradient.addColorStop(0.5, limbColor);
        armGradient.addColorStop(1, this.darkenColor(limbColor, 15));
        
        ctx.fillStyle = armGradient;
        ctx.fillRect(-5, 0, 10, 50);
        
        ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
        ctx.fillRect(-4, 2, 3, 46);
        
        ctx.fillStyle = 'rgba(0, 0, 0, 0.3)';
        ctx.fillRect(-6, 38, 12, 3);
        
        const handGradient = ctx.createRadialGradient(0, 47, 0, 0, 47, 8);
        handGradient.addColorStop(0, this.lightenColor(skinColor, 10));
        handGradient.addColorStop(1, this.darkenColor(skinColor, 10));
        
        ctx.fillStyle = handGradient;
        ctx.beginPath();
        ctx.ellipse(0, 50, 7, 6, 0, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.fillStyle = 'rgba(255, 255, 255, 0.15)';
        ctx.beginPath();
        ctx.ellipse(-2, 48, 3, 2, -0.3, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.restore();
    }
    
    renderLeg(ctx, x, y, angle, isRight) {
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(angle);
        
        ctx.fillStyle = 'rgba(0, 0, 0, 0.25)';
        ctx.fillRect(-3, 2, 10, 52);
        
        const legGradient = ctx.createLinearGradient(-5, 0, 5, 0);
        legGradient.addColorStop(0, '#555');
        legGradient.addColorStop(0.5, '#444');
        legGradient.addColorStop(1, '#333');
        
        ctx.fillStyle = legGradient;
        ctx.fillRect(-5, 0, 10, 50);
        
        ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
        ctx.fillRect(-4, 2, 3, 46);
        
        ctx.fillStyle = 'rgba(0, 0, 0, 0.25)';
        ctx.fillRect(-5, 24, 10, 2);
        ctx.fillRect(-5, 38, 10, 2);
        
        const shoeGradient = ctx.createLinearGradient(-8, 40, 8, 55);
        shoeGradient.addColorStop(0, '#222');
        shoeGradient.addColorStop(0.5, '#111');
        shoeGradient.addColorStop(1, '#000');
        
        ctx.fillStyle = shoeGradient;
        ctx.fillRect(-8, 40, 16, 15);
        
        ctx.fillStyle = 'rgba(255, 255, 255, 0.05)';
        ctx.fillRect(-7, 41, 14, 3);
        
        ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
        ctx.beginPath();
        ctx.ellipse(-4, 43, 3, 2, -0.2, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.restore();
    }
    
    renderBlockShield(ctx) {
        ctx.save();
        
        const pulseSize = 1 + Math.sin(Date.now() / 150) * 0.1;
        const alpha = 0.25 + Math.sin(Date.now() / 200) * 0.1;
        
        ctx.globalAlpha = alpha * 0.3;
        
        const shieldGradient = ctx.createRadialGradient(
            this.width / 2, this.height / 2, 0,
            this.width / 2, this.height / 2, 80
        );
        shieldGradient.addColorStop(0, 'rgba(116, 185, 255, 0.3)');
        shieldGradient.addColorStop(0.7, 'rgba(116, 185, 255, 0.2)');
        shieldGradient.addColorStop(1, 'rgba(116, 185, 255, 0)');
        
        ctx.fillStyle = shieldGradient;
        ctx.beginPath();
        ctx.ellipse(
            this.width / 2,
            this.height / 2,
            (this.width / 2 + 20) * pulseSize,
            (this.height / 2 + 15) * pulseSize,
            0, 0, Math.PI * 2
        );
        ctx.fill();
        
        ctx.globalAlpha = alpha;
        ctx.strokeStyle = '#74b9ff';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.ellipse(
            this.width / 2,
            this.height / 2,
            (this.width / 2 + 15) * pulseSize,
            (this.height / 2 + 10) * pulseSize,
            0, 0, Math.PI * 2
        );
        ctx.stroke();
        
        ctx.globalAlpha = alpha * 0.5;
        ctx.strokeStyle = '#a8d8ff';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.ellipse(
            this.width / 2,
            this.height / 2,
            (this.width / 2 + 5) * pulseSize,
            (this.height / 2) * pulseSize,
            0, 0, Math.PI * 2
        );
        ctx.stroke();
        
        ctx.restore();
    }
}

class Effect {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.lifetime = 0;
        this.maxLifetime = 30;
    }
    
    update() {
        this.lifetime++;
    }
    
    isExpired() {
        return this.lifetime >= this.maxLifetime;
    }
    
    render(ctx) {}
}

class HitEffect extends Effect {
    constructor(x, y, color) {
        super(x, y);
        this.color = color;
        this.maxLifetime = 20;
        this.radius = 30;
    }
    
    update() {
        super.update();
        this.radius = 30 + this.lifetime * 2;
    }
    
    render(ctx) {
        const alpha = 1 - (this.lifetime / this.maxLifetime);
        ctx.save();
        ctx.globalAlpha = alpha;
        
        ctx.strokeStyle = this.color;
        ctx.lineWidth = 4;
        for (let i = 0; i < 8; i++) {
            const angle = (i / 8) * Math.PI * 2;
            const innerR = this.radius * 0.5;
            const outerR = this.radius;
            
            ctx.beginPath();
            ctx.moveTo(
                this.x + Math.cos(angle) * innerR,
                this.y + Math.sin(angle) * innerR
            );
            ctx.lineTo(
                this.x + Math.cos(angle) * outerR,
                this.y + Math.sin(angle) * outerR
            );
            ctx.stroke();
        }
        
        ctx.fillStyle = '#fff';
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius * 0.3, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.restore();
    }
}

class BlockEffect extends Effect {
    constructor(x, y, color) {
        super(x, y);
        this.color = color;
        this.maxLifetime = 25;
    }
    
    render(ctx) {
        const alpha = 1 - (this.lifetime / this.maxLifetime);
        const size = 40 + this.lifetime * 2;
        
        ctx.save();
        ctx.globalAlpha = alpha;
        
        ctx.strokeStyle = this.color;
        ctx.lineWidth = 3;
        
        ctx.beginPath();
        ctx.moveTo(this.x - size, this.y);
        ctx.lineTo(this.x, this.y - size);
        ctx.lineTo(this.x + size, this.y);
        ctx.lineTo(this.x, this.y + size);
        ctx.closePath();
        ctx.stroke();
        
        ctx.restore();
    }
}

class HitText extends Effect {
    constructor(x, y, text, color) {
        super(x, y);
        this.text = text;
        this.color = color;
        this.maxLifetime = 40;
    }
    
    update() {
        super.update();
        this.y -= 2;
    }
    
    render(ctx) {
        const alpha = 1 - (this.lifetime / this.maxLifetime);
        const scale = 1 + (this.lifetime / this.maxLifetime) * 0.5;
        
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.translate(this.x, this.y);
        ctx.scale(scale, scale);
        ctx.font = 'bold 32px Arial';
        ctx.textAlign = 'center';
        ctx.fillStyle = '#fff';
        ctx.strokeStyle = '#000';
        ctx.lineWidth = 3;
        ctx.strokeText(this.text, 0, 0);
        ctx.fillStyle = this.color;
        ctx.fillText(this.text, 0, 0);
        ctx.restore();
    }
}

class Projectile extends Effect {
    constructor(x, y, velX, velY, color, owner) {
        super(x, y);
        this.velX = velX;
        this.velY = velY;
        this.color = color;
        this.owner = owner;
        this.maxLifetime = 120;
        this.radius = 25;
    }
    
    update() {
        super.update();
        this.x += this.velX;
        this.y += this.velY;
        
        const opponent = this.owner.opponent;
        if (opponent) {
            const hitbox = {
                x: this.x - this.radius,
                y: this.y - this.radius,
                width: this.radius * 2,
                height: this.radius * 2
            };
            
            const opponentBox = {
                x: opponent.x,
                y: opponent.y,
                width: opponent.width,
                height: opponent.height
            };
            
            if (this.owner.checkCollision(hitbox, opponentBox)) {
                if (!opponent.isDodging) {
                    if (opponent.isBlocking) {
                        this.owner.onBlock();
                    } else {
                        this.owner.onHit();
                    }
                }
                this.lifetime = this.maxLifetime;
            }
        }
        
        if (this.x < 0 || this.x > this.owner.game.width || this.y < 0 || this.y > this.owner.game.height) {
            this.lifetime = this.maxLifetime;
        }
    }
    
    render(ctx) {
        const alpha = 1 - (this.lifetime / this.maxLifetime) * 0.5;
        
        ctx.save();
        ctx.globalAlpha = alpha;
        
        const gradient = ctx.createRadialGradient(
            this.x, this.y, 0,
            this.x, this.y, this.radius
        );
        gradient.addColorStop(0, '#fff');
        gradient.addColorStop(0.3, this.color);
        gradient.addColorStop(1, 'transparent');
        
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.strokeStyle = this.color;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius * 0.7, 0, Math.PI * 2);
        ctx.stroke();
        
        ctx.restore();
    }
}

class RisingEffect extends Effect {
    constructor(x, y, color) {
        super(x, y);
        this.color = color;
        this.maxLifetime = 40;
        this.height = 0;
    }
    
    update() {
        super.update();
        this.height = Math.min(200, this.lifetime * 8);
    }
    
    render(ctx) {
        const alpha = 1 - (this.lifetime / this.maxLifetime);
        
        ctx.save();
        ctx.globalAlpha = alpha * 0.7;
        
        const gradient = ctx.createLinearGradient(
            this.x + 40, this.y + 150,
            this.x + 40, this.y + 150 - this.height
        );
        gradient.addColorStop(0, this.color);
        gradient.addColorStop(0.5, this.color);
        gradient.addColorStop(1, 'transparent');
        
        ctx.fillStyle = gradient;
        ctx.fillRect(this.x + 10, this.y + 150 - this.height, 60, this.height);
        
        for (let i = 0; i < 5; i++) {
            const flameY = this.y + 150 - this.lifetime * 5 + Math.sin(this.lifetime * 0.3 + i) * 30;
            const flameSize = 20 + Math.random() * 15;
            
            ctx.fillStyle = i % 2 === 0 ? '#ffd32a' : this.color;
            ctx.beginPath();
            ctx.arc(this.x + 40 + Math.sin(i) * 20, flameY, flameSize, 0, Math.PI * 2);
            ctx.fill();
        }
        
        ctx.restore();
    }
}

class ChainEffect extends Effect {
    constructor(x, y, color, owner) {
        super(x, y);
        this.color = color;
        this.owner = owner;
        this.maxLifetime = 60;
        this.hitCount = 0;
    }
    
    update() {
        super.update();
        
        if (this.lifetime % 10 === 0 && this.hitCount < 3) {
            const opponent = this.owner.opponent;
            if (opponent) {
                const distance = Math.abs(this.x - opponent.x);
                if (distance < 150 && !opponent.isDodging) {
                    if (opponent.isBlocking) {
                        this.owner.onBlock();
                    } else {
                        this.owner.onHit();
                        this.hitCount++;
                    }
                }
            }
        }
    }
    
    render(ctx) {
        const alpha = 1 - (this.lifetime / this.maxLifetime);
        const progress = this.lifetime / 10;
        
        ctx.save();
        ctx.globalAlpha = alpha * 0.8;
        
        const segmentCount = 8;
        const waveAmplitude = 10 + Math.sin(this.lifetime * 0.5) * 5;
        
        ctx.strokeStyle = this.color;
        ctx.lineWidth = 4;
        ctx.beginPath();
        
        for (let i = 0; i <= segmentCount; i++) {
            const t = i / segmentCount;
            const x = this.x + t * 120;
            const y = this.y + Math.sin(this.lifetime * 0.3 + t * Math.PI * 2) * waveAmplitude;
            
            if (i === 0) {
                ctx.moveTo(x, y);
            } else {
                ctx.lineTo(x, y);
            }
        }
        ctx.stroke();
        
        for (let i = 0; i <= segmentCount; i++) {
            const t = i / segmentCount;
            const x = this.x + t * 120;
            const y = this.y + Math.sin(this.lifetime * 0.3 + t * Math.PI * 2) * waveAmplitude;
            
            ctx.fillStyle = '#333';
            ctx.beginPath();
            ctx.arc(x, y, 6, 0, Math.PI * 2);
            ctx.fill();
            
            ctx.fillStyle = this.color;
            ctx.beginPath();
            ctx.arc(x, y, 4, 0, Math.PI * 2);
            ctx.fill();
        }
        
        if (progress < 3) {
            const hitX = this.x + 120;
            const hitY = this.y;
            
            ctx.fillStyle = this.color;
            ctx.globalAlpha = alpha * 0.5;
            ctx.beginPath();
            ctx.arc(hitX, hitY, 20 + progress * 5, 0, Math.PI * 2);
            ctx.fill();
        }
        
        ctx.restore();
    }
}

class DashEffect extends Effect {
    constructor(x, y, color) {
        super(x, y);
        this.color = color;
        this.maxLifetime = 30;
    }
    
    render(ctx) {
        const alpha = 1 - (this.lifetime / this.maxLifetime);
        const offset = this.lifetime * 3;
        
        ctx.save();
        ctx.globalAlpha = alpha * 0.5;
        
        ctx.fillStyle = this.color;
        
        for (let i = 0; i < 5; i++) {
            const x = this.x + 40 - offset - i * 20;
            const y = this.y + 75 + i * 10;
            const width = 80 - i * 15;
            const height = 30 - i * 5;
            
            if (width > 0 && height > 0) {
                ctx.fillRect(x, y, width, height);
            }
        }
        
        ctx.strokeStyle = this.color;
        ctx.lineWidth = 2;
        ctx.globalAlpha = alpha * 0.8;
        
        for (let i = 0; i < 8; i++) {
            const lineX = this.x + 40 - offset - i * 30;
            const lineY = this.y + 100 + (i % 3) * 20;
            
            ctx.beginPath();
            ctx.moveTo(lineX, lineY);
            ctx.lineTo(lineX - 30, lineY);
            ctx.stroke();
        }
        
        ctx.restore();
    }
}

class Particle {
    constructor(x, y, velX, velY, color, lifetime) {
        this.x = x;
        this.y = y;
        this.velX = velX;
        this.velY = velY;
        this.color = color;
        this.lifetime = 0;
        this.maxLifetime = lifetime;
        this.size = 3 + Math.random() * 4;
        this.gravity = 0.2;
    }
    
    update() {
        this.lifetime++;
        this.x += this.velX;
        this.y += this.velY;
        this.velY += this.gravity;
        this.velX *= 0.98;
    }
    
    isExpired() {
        return this.lifetime >= this.maxLifetime;
    }
    
    render(ctx) {
        const alpha = 1 - (this.lifetime / this.maxLifetime);
        
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.fillStyle = this.color;
        
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.restore();
    }
}

let game;

window.onload = function() {
    try {
        console.log('游戏初始化中...');
        
        const canvas = document.getElementById('gameCanvas');
        if (!canvas) {
            throw new Error('无法找到 gameCanvas 元素');
        }
        
        const startScreen = document.getElementById('startScreen');
        if (!startScreen) {
            throw new Error('无法找到 startScreen 元素');
        }
        
        game = new Game();
        console.log('游戏初始化成功！');
    } catch (error) {
        console.error('游戏初始化失败:', error);
        alert('游戏初始化失败: ' + error.message + '\n\n请刷新页面重试。');
    }
};