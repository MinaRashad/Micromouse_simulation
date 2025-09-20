// the maze is represented as a 2D array
// 16 rows and 16 columns
class MazeCell {
    constructor(x, y) {
        this.x = x; // column index
        this.y = y; // row index
        this.connections = { north: false, south: false, east: false, west: false };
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
            tr.appendChild(td);
        }
        mazeTable.appendChild(tr);
    }
}