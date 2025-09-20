let config_maze = document.getElementById('configSelect')




// on load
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