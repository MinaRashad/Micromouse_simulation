class Rat{
    constructor(name){
        this.name = name;
        this.position = [15, 15];
        this.finished = false;

    }

    // sensors
    get_available_moves(maze){
        console.log('Getting available moves...');
        let moves = [];
        let connections = maze[this.position[1]][this.position[0]].connections;
        let current_g = maze[this.position[1]][this.position[0]].g || 0;
        
        for(const direction of Object.keys(connections)){

            if(connections[direction]){
                console.log(`Can move ${direction}`);
                let new_position = connections[direction];
                console.log(maze[new_position.y][new_position.x]);
                if(!maze[new_position.y][new_position.x].g || maze[new_position.y][new_position.x].g > current_g + 1){
                        moves.push(new_position); // only add the move if it improves the g cost
                        maze[new_position.y][new_position.x].best_parent = this.position;
                        maze[new_position.y][new_position.x].g = current_g + 1;
                }
            }
        }
        return moves;
    }

    // actuators
    move(direction){
        maze[this.position[1]][this.position[0]].state = 'seen';

        if(direction === 'north'){
            this.position[0] -= 1;
        }
        else if(direction === 'south'){
            this.position[0] += 1;
        }
        else if(direction === 'east'){
            this.position[1] += 1;
        }
        else if(direction === 'west'){
            this.position[1] -= 1;
        }

        maze[this.position[1]][this.position[0]].state = 'rat';
    }

    got_to(position, new_state='seen'){
        // make sure the position is seen and valid
        if(position[0] < 0 || position[0] >= maze[0].length || position[1] < 0 || position[1] >= maze.length){
            document.getElementById('status').innerText = `Invalid move to (${position[0]}, ${position[1]})`;
            return;
        }
        
        if(maze[position[1]][position[0]].state !== 'empty'){
            maze[this.position[1]][this.position[0]].state = new_state;
            this.position = position;
            maze[this.position[1]][this.position[0]].state = 'rat';
            document.getElementById('status').innerText = `Rat moved to (${this.position[0]}, ${this.position[1]})`;
            renderMaze();
        }
        else{
            console.log('trying to move to an unseen position');
            console.log(maze[position[1]][position[0]]);
            document.getElementById('status').innerText = `Invalid move to (${position[0]}, ${position[1]}) - position not seen yet`;
        }
    }


    // algorithm
    step(next_moves_stack){
        if(this.finished) return;
        // this is how the rat thinks
        if(maze[this.position[1]][this.position[0]].state === 'end'){
            document.getElementById('status').innerText = `Rat reached the goal at (${this.position[0]}, ${this.position[1]})!`;
        }
        console.log('Rat is thinking...');

        let available_moves = this.get_available_moves(maze);
        console.log(`Available moves: ${available_moves.map(m => `(${m.x}, ${m.y})`).join(', ')}`);
        for(const move of available_moves){
            next_moves_stack.push(move);
            if(maze[move.y][move.x].state !== 'end') maze[move.y][move.x].state = 'next';
            else{
                console.log('Goal found!');
                next_moves_stack = [move]; // clear the stack and just go to the goal
                this.finished = true;
                break;
            }
        }
        renderMaze();

        if(next_moves_stack.length === 0){
            document.getElementById('status').innerText = `No more moves available. Rat is stuck at (${this.position[0]}, ${this.position[1]})`;
            return;
        }
        let next_move = next_moves_stack.pop();
        console.log(`Rat decided to move to (${next_move.x}, ${next_move.y})`);
        this.got_to([next_move.x, next_move.y]);

    }
    
}
