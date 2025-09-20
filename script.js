let config_maze = document.getElementById('configSelect')

// on load, get saved mazes and populate the select dropdown
window.onload = function() {
    renderMaze();
    for(let i=0; i< Object.keys(saved_mazes).length; i++) {
        let option = document.createElement('option');
        option.value = Object.keys(saved_mazes)[i];
        option.text = Object.keys(saved_mazes)[i];
        config_maze.appendChild(option);
    }
    config_maze.onchange = function() {
        if(config_maze.value == 'custom') return;
        maze = JSON.parse(saved_mazes[config_maze.value]);
        renderMaze();
    }
}

function start(){
    const rat = new Rat('Remy');
    maze[rat.position[0]][rat.position[1]].state = 'rat';
    document.getElementById('status').innerText = `Rat is at (${rat.position[0]}, ${rat.position[1]})`;
    renderMaze();

    let next_moves_stack = [];
    let interval = setInterval(()=>{
        rat.step(next_moves_stack);
        if(rat.finished){
            clearInterval(interval);
            document.getElementById('status').innerText = `Rat reached the goal at (${rat.position[0]}, ${rat.position[1]})!`;
            displayPath(rat);
        }
    }, 10)
}

function displayPath(rat){
    let interval = setInterval(()=>{
        let current_position = rat.position;
        let next_move = maze[current_position[1]][current_position[0]].best_parent;
        console.log(maze[current_position[1]][current_position[0]]);
        if(next_move === null){
            clearInterval(interval);
            return;
        }
        rat.got_to(next_move, new_state='path');

    }, 100);    
}
