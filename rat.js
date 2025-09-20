class Rat{
    constructor(name){
        this.name = name;
        this.position = [15, 15];
        this.finished = false;
        this.goal = null; // goal location is unknown

    }

    // sensors
    get_available_moves(maze){
        let moves = [];
        let connections = maze[this.position[1]][this.position[0]].connections;
        let current_g = maze[this.position[1]][this.position[0]].g;
        
        for(const direction of Object.keys(connections)){

            if(connections[direction]){
                console.log(`Can move ${direction}, g=${current_g}`);
                moves.push(new_position);                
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
        // to do: implement A* search algorithm

    }
    
}
