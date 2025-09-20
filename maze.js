// the maze is represented as a 2D array
// 16 rows and 16 columns
class MazeCell {
    constructor(x, y) {
        this.x = x; // column index
        this.y = y; // row index
        this.connections = { north: false, south: false, east: false, west: false };
        this.state = 'empty'; // can be 'empty', 'start', 'end', 'path', 'next'
    }
    connect(direction, cell) {
        this.connections[direction] = cell;
        const opposite = { north: 'south', south: 'north', east: 'west', west: 'east' };
        cell.connections[opposite[direction]] = this;
    }
    disconnect(direction) {
        const cell = this.connections[direction];
        if (cell) {
            this.connections[direction] = false;
            const opposite = { north: 'south', south: 'north', east: 'west', west: 'east' };
            cell.connections[opposite[direction]] = false;
        }
    }
}

let maze = [];
for (let y = 0; y < 16; y++) {
    let row = [];
    for (let x = 0; x < 16; x++) {
        row.push(new MazeCell(x, y));
    }
    maze.push(row);
}

maze[15][15].state = 'start'; // start cell

const cell_DOM_map = {};

// render the maze in the table
function renderMaze(){
    const mazeTable = document.getElementById('maze');
    mazeTable.innerHTML = ''; // clear existing content
    for (let row of maze){
        const tr = document.createElement('tr');
        for (let cell of row){
            const td = document.createElement('td');
            td.className = 'cell';
            // add borders based on connections
            if (!cell.connections.north) td.style.borderTop = '2px solid black';
            if (!cell.connections.south) td.style.borderBottom = '2px solid black';
            if (!cell.connections.west) td.style.borderLeft = '2px solid black';
            if (!cell.connections.east) td.style.borderRight = '2px solid black';

            if (cell.state === 'start') td.style.backgroundColor = 'lightgreen';
            else if (cell.state === 'end') td.style.backgroundColor = 'lightcoral';
            else if (cell.state === 'path') td.style.backgroundColor = 'lightblue';
            else if (cell.state === 'next') td.style.backgroundColor = 'yellow';
            else td.style.backgroundColor = 'white';
            tr.appendChild(td);
            td.addEventListener('click', (event) => detectBorderClick(event, cell));
        }
        mazeTable.appendChild(tr);
    }
}


function detectBorderClick(event, cell) {
    const rect = event.target.getBoundingClientRect();
    const x = event.clientX - rect.left; // x position within the element
    const y = event.clientY - rect.top;
    const borderThreshold = 5; // pixels
    let direction = null;
    if (y < borderThreshold) direction = 'north';
    else if (y > rect.height - borderThreshold) direction = 'south';
    else if (x < borderThreshold) direction = 'west';
    else if (x > rect.width - borderThreshold) direction = 'east';
    
    console.log(cell);
    opposite = { north: 'south', south: 'north', east: 'west', west: 'east' };

    if (direction) {
        if (cell.connections[direction]) {
            cell2 = cell.connections[direction];
            cell.disconnect(direction);
            opposite = { north: 'south', south: 'north', east: 'west', west: 'east' };
            cell2.disconnect(opposite[direction]);
            renderMaze();
        } else {
            // find the parent tr
            const tr = event.target.parentElement;
            const rowIndex = Array.from(tr.parentElement.children).indexOf(tr);
            const cellIndex = Array.from(tr.children).indexOf(event.target);
            let cell2 = null;
            if (direction === 'north' && rowIndex > 0) {
                cell2 = maze[rowIndex - 1][cellIndex];
            }
            else if (direction === 'south' && rowIndex < 15) {
                cell2 = maze[rowIndex + 1][cellIndex];
            }
            else if (direction === 'west' && cellIndex > 0) {
                cell2 = maze[rowIndex][cellIndex - 1];
            }
            else if (direction === 'east' && cellIndex < 15) {
                cell2 = maze[rowIndex][cellIndex + 1];
            }
            if (cell2) {
                cell.connect(direction, cell2);
                cell2.connect(opposite[direction], cell);
                renderMaze();
            }

        }
    }
}