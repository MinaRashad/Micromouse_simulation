class Rat{
    constructor(name){
        this.name = name;
        this.position = [15, 15];
        this.finished = false;
        this.goal = null; // goal location is unknown

        this.open_list = [this.position];
        this.closed_list = [];
        this.path = [];
    }

    // sensors
    get_available_moves(maze){
        let moves = [];
        let connections = maze[this.position[1]][this.position[0]].connections;
        let current_g = maze[this.position[1]][this.position[0]].g;
        
        for(const direction of Object.keys(connections)){

            if(connections[direction]){
                console.log(`Can move ${direction}, g=${current_g}`);
                moves.push([connections[direction].x, connections[direction].y]); // x, y             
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

    go_to(position, new_state='seen'){
        // make sure the position is seen and valid
        if(position[0] < 0 || position[0] >= maze[0].length || position[1] < 0 || position[1] >= maze.length){
            document.getElementById('status').innerText = `Invalid move to (${position[0]}, ${position[1]})`;
            return;
        }
        
        if(maze[position[1]][position[0]].state !== 'empty'){
            this.position = position;
            document.getElementById('status').innerText = `Rat moved to (${this.position[0]}, ${this.position[1]})`;
        }
        else{
            console.log('trying to move to an unseen position');
            console.log(maze[position[1]][position[0]]);
            document.getElementById('status').innerText = `Invalid move to (${position[0]}, ${position[1]}) - position not seen yet`;
        }
    }

    heuristic(position){
        // we dont know where the goal is yet but
        // it is likely to be near the center of the maze
        let center = [Math.floor(maze[0].length/2), Math.floor(maze.length/2)];
        return Math.abs(position[0] - center[0]) + Math.abs(position[1] - center[1]);
    }


    // algorithm
    step_A_star(maze){
        if(this.finished) return;
        
        let current_cell = maze[this.position[1]][this.position[0]];
        if(current_cell.state === 'end'){
            this.finished = true;
            return;
        }
        debugger
        current_cell.state = 'rat';
        if(current_cell.g === null){
            current_cell.g = 0; // starting point
        }
        renderMaze();

        let current_h = this.heuristic(this.position);
        let current_g = current_cell.g;
        
        // add new moves to open list
        let available_moves = this.get_available_moves(maze);
        for(const move of available_moves){
            let cell = maze[move[1]][move[0]];
            if(!this.closed_list.some(pos => pos[0] === move[0] && pos[1] === move[1]) &&
               !this.open_list.some(pos => pos[0] === move[0] && pos[1] === move[1]))
               {
                    this.open_list.push(move);
                    if(cell.g === null || cell.g > current_g + 1){
                        cell.g = current_g + 1;
                        cell.best_parent = [this.position[0], this.position[1]];
                    }
                    if(cell.state === 'empty') cell.state = 'next';
               }
        }
        if(this.open_list.length === 0){
            document.getElementById('status').innerText = `No more moves available, rat is stuck at (${this.position[0]}, ${this.position[1]})`;
            this.finished = true;
            return;
        }
        // move to the best option in open list
        let best_move = null;
        let best_f = Infinity;
        for(const move of this.open_list){
            let cell = maze[move[1]][move[0]];
            let g = cell.g === null ? Infinity : cell.g;
            let h = this.heuristic(move);
            let f = g + h;
            if(f < best_f){
                best_f = f;
                best_move = move;
            }
        }

        if(best_move){

            current_cell.state = 'seen';
            this.go_to(best_move);
            // update lists
            this.closed_list.push(this.position);
            this.open_list = this.open_list.filter(pos => !(pos[0] === this.position[0] && pos[1] === this.position[1]));
            let new_cell = maze[this.position[1]][this.position[0]];
            
            //
            if(new_cell.state === 'end'){
                this.finished = true;
                return;
            }
            else{
                new_cell.state = 'rat';
            }
        }

        
    }
    
}
