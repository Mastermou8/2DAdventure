//Some random Code that will make creatures from the dephts of the end of the endings

class Entity{
	
	constructor(){
		//stats
		this.hp = 100;
		this.mhp = 100;
		this.atk = 0;
		this.def = 0;
		this.x = 0;
		this.y = 0;
		this.pic = "";
	}
	damage(other){
		let dice = (Math.random() * 5 +1);
		let damageAmount = other.atk - this.def;
		if(damageAmount > 1){
			this.hp -= damageAmount * dice;
		} else{
			this.hp -= 1 * dice;
		}
		
		if (this.hp<0){
			this.hp = 0;
		}
	
	}
	moveUp(){
		
		this.y -=1;
	}
	moveDown(){
		this.y +=1
	}
	moveLeft(){this.x-=1}
	moveRight(){this.x+=1}
}
class Player extends Entity{
	
	
	constructor(){
		super();
		this.atk=5;
		this.def=5;
		this.pic= "";
		
		this.x = 8;
		this.y = 8;
		this.pic = new Image()
		this.pic.src = "C:/Users/maste/Documents/ComputerGraphics/Assets/SlimeT.png";
	}
	healthBar(){
		let health = (64*(this.hp/this.mhp))
		ctx.beginPath();
		ctx.moveTo(this.x*64+62,this.y*64 + 64);
		ctx.lineTo(this.x*64+62,this.y*64 + 64 - health);
		ctx.strokeStyle = "#A33";
		ctx.lineWidth = 4;
		ctx.stroke();
	}
	
	pickupPotion(){
		this.hp += 30;
		if(this.hp >this.mhp){
			this.hp = this.mhp;
		}
	}
	
	render(){
		ctx.drawImage(this.pic, this.x*64, this.y *64, 64, 64);
		this.healthBar();
	}
	
}

class Enemy extends Entity{
	
	
	constructor(x,y, hp, atk, def){
		super();
		this.atk= atk || 5;
		this.def= def || 5;
		this.hp= hp || 50;
		this.mhp= hp || 50;
		
		this.x = x;
		this.y = y;
		this.pic = new Image()
		this.pic.src = "C:/Users/maste/Documents/GitHub/Lucky-Number-Game/images/SAD.png";
	}
	healthBar(){
		let health = (64*(this.hp/this.mhp))
		ctx.beginPath();
		ctx.moveTo(this.x*64+62,this.y*64 + 64);
		ctx.lineTo(this.x*64+62,this.y*64 + 64 - health);
		ctx.strokeStyle = "#A33";
		ctx.lineWidth = 4;
		ctx.stroke();
	}
	
	render(){
		ctx.drawImage(this.pic, this.x*64, this.y *64, 64, 64);
		this.healthBar();
	}
	randomMove(mapr, player, allEnemies){
		let movement = Math.floor(Math.random() * 4) + 1;
		// 1 up, 2 down, 3 left, 4 down
		let newX = this.x;
		let newY = this.y;
		switch(movement){
			case 1 :
				newY = this.y - 1;
				break;
			case 2 :
				newY = this.y + 1;
				break;
			case 3 :
				newX = this.x - 1;
				break;
			case 4 :
				newX = this.x + 1;
				break;
		}
		//colliders
		if(mapr[newY][newX] != 0){
			return; //blocked lol
		}
		if(newX == player.x && newY == player.y){
			
			player.damage(this); 
			return;
		}
		for (let i = 0; i< allEnemies.length; i++){
			if (allEnemies[i] !== this) { 
				if(newX == allEnemies[i].x && newY == allEnemies[i].y){
					return; 
				}
			}
		}
		this.x = newX;
		this.y = newY;
	}
	
}
class Knight extends Enemy{
	constructor(x,y){
		super(x,y, 80, 3, 5);
		this.pic.src = "C:/Users/maste/Documents/ComputerGraphics/Assets/KinghtT.png";
	}
}
class Zombie extends Enemy{
	constructor(x,y){
		super(x,y, 100, 2, 1);
		this.pic.src = "C:/Users/maste/Documents/ComputerGraphics/Assets/ZombieT.png";
	}
}
class Rocky extends Enemy{
	constructor(x,y){
		super(x,y, 100, 1, 3);
		this.pic.src = "C:/Users/maste/Documents/ComputerGraphics/Assets/RockyT.png";
	}
}


class Obstacle {
	constructor(X,Y){
		this.x = X;
		this.y = Y;
	}
	update(){
		//no need unless potion
	}
	render(){
		
	}
	rock(){
		ctx.fillStyle = "#1A5";
		ctx.fillRect(this.x,this.y, 64, 64);
		
		
		
		//first peak
		ctx.beginPath();
		ctx.moveTo(this.x, this.y+40,);
		ctx.lineTo(this.x, this.y+10);
		ctx.lineTo(this.x+16,this.y);
		ctx.lineTo(this.x +40, this.y+30);
		ctx.lineTo(this.x +40, this.y+50);
		ctx.closePath();
		ctx.fillStyle = "#234";
		ctx.fill();
		//second tip
		ctx.beginPath();
		ctx.moveTo(this.x + 32, this.y+40,);
		ctx.lineTo(this.x+48,this.y);
		ctx.lineTo(this.x+64, this.y+10);
		ctx.lineTo(this.x +64, this.y+40);
		ctx.closePath();
		ctx.fillStyle = "#455";
		ctx.fill();
		ctx.fillStyle = "#223"; // 
		ctx.fillRect(this.x,this.y+40,64,24);
	}
	tree(){
		ctx.lineJoin = "bevel";
		ctx.lineWidth = 10;
		ctx.fillStyle = "#432";
		ctx.strokeStyle = "#333";
		ctx.beginPath();
		ctx.moveTo(this.x+32,this.y+32);
		ctx.lineTo(this.x+32,this.y+64);
		ctx.stroke();
		//circle
		ctx.beginPath();
		ctx.arc(this.x+32,this.y+20,20, 0, 2*Math.PI, false);
		ctx.fillStyle = "#2A5";
		ctx.fill();
		//outline
		ctx.strokeStyle = "#163";
		ctx.lineWidth = 2;
		ctx.stroke();
	}
	potion(){
		ctx.lineJoin = "bevel";
		ctx.lineWidth = 20;
		ctx.strokeStyle = "#5C2C06EE";
		ctx.beginPath();
		ctx.moveTo(this.x+32,this.y+10);
		ctx.lineTo(this.x+32,this.y+32);
		ctx.stroke();
		//bottom
		ctx.beginPath();
		ctx.arc(this.x+32,this.y+40,15, 0, 2*Math.PI, false);
		ctx.fillStyle = "#45F";
		ctx.fill();
		//outline
		ctx.strokeStyle = "#123";
		ctx.lineWidth = 2;
		ctx.stroke();
		//blue half
		ctx.beginPath();
		ctx.arc(this.x+32,this.y+40,20, 0, 1*Math.PI, false);
		ctx.fillStyle = "#A25";
		ctx.fill();
		//outline
		ctx.strokeStyle = "#123";
		ctx.lineWidth = 2;
		ctx.stroke();
		//upper half
		ctx.beginPath();
		ctx.arc(this.x+32,this.y+20,20, 0, 1*Math.PI, false);
		ctx.fillStyle = "#A25";
		ctx.fill();
		//outline
		ctx.strokeStyle = "#123";
		ctx.lineWidth = 2;
		ctx.stroke();
		
		
	}
}