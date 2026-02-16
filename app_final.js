// Application State
let appState = {
    numVariables: 4,
    variableNames: ['A', 'B', 'C', 'D'],
    inputMethod: 'grid',
    kmapData: {},
    groups: [],
    solution: null,
    manualMode: false,
    currentExercise: null
};

// Practice exercises data (embedded from JSON)
const practiceData = {
    "practice_exercises": [
        {
            "id": "2v_basic_1",
            "title": "2-Variable K-Map: Simple OR Pattern", 
            "variables": 2,
            "variable_names": ["A", "B"],
            "difficulty": "Beginner",
            "minterms": [1, 2, 3],
            "dont_cares": [],
            "expected_groups": 2,
            "expected_result": "A + B",
            "hint": "Look for adjacent 1s. Can you make a group of 2?",
            "learning_objective": "Understand basic grouping concepts"
        },
        {
            "id": "3v_int_1",
            "title": "3-Variable K-Map: Essential Prime Implicants",
            "variables": 3,
            "variable_names": ["A", "B", "C"], 
            "difficulty": "Intermediate",
            "minterms": [0, 1, 3, 7],
            "dont_cares": [],
            "expected_groups": 2,
            "expected_result": "A'B' + BC",
            "hint": "Look for the largest possible groups first",
            "learning_objective": "Identify essential prime implicants"
        },
        {
            "id": "4v_adv_1",
            "title": "4-Variable K-Map: Corner Grouping",
            "variables": 4,
            "variable_names": ["A", "B", "C", "D"],
            "difficulty": "Advanced", 
            "minterms": [0, 2, 8, 10],
            "dont_cares": [],
            "expected_groups": 1,
            "expected_result": "B'D'",
            "hint": "Remember that corners can wrap around!",
            "learning_objective": "Master wrap-around grouping"
        },
        {
            "id": "5v_expert_1",
            "title": "5-Variable K-Map: Advanced Minimization",
            "variables": 5,
            "variable_names": ["A", "B", "C", "D", "E"],
            "difficulty": "Expert",
            "minterms": [0, 1, 4, 5, 16, 17, 20, 21],
            "dont_cares": [2, 6, 18, 22],
            "expected_groups": 1, 
            "expected_result": "C'E'",
            "hint": "5-variable K-maps use overlay method. Look for patterns across both halves.",
            "learning_objective": "Master 5-variable K-map techniques"
        },
        {
            "id": "6v_expert_2",
            "title": "6-Variable K-Map: Complex Optimization",
            "variables": 6,
            "variable_names": ["A", "B", "C", "D", "E", "F"],
            "difficulty": "Expert",
            "minterms": [0, 1, 2, 3, 16, 17, 18, 19, 32, 33, 34, 35, 48, 49, 50, 51],
            "dont_cares": [],
            "expected_groups": 1, 
            "expected_result": "C'D'",
            "hint": "Look for patterns that repeat across multiple 4x4 grids.",
            "learning_objective": "Master 6-variable K-map complexity"
        }
    ],
    "gray_code_sequences": {
        "2_bit": ["00", "01", "11", "10"],
        "3_bit": ["000", "001", "011", "010", "110", "111", "101", "100"], 
        "4_bit": ["0000", "0001", "0011", "0010", "0110", "0111", "0101", "0100", 
                  "1100", "1101", "1111", "1110", "1010", "1011", "1001", "1000"],
        "5_bit": ["00000", "00001", "00011", "00010", "00110", "00111", "00101", "00100",
                  "01100", "01101", "01111", "01110", "01010", "01011", "01001", "01000",
                  "11000", "11001", "11011", "11010", "11110", "11111", "11101", "11100",
                  "10100", "10101", "10111", "10110", "10010", "10011", "10001", "10000"],
        "6_bit": ["000000", "000001", "000011", "000010", "000110", "000111", "000101", "000100",
                  "001100", "001101", "001111", "001110", "001010", "001011", "001001", "001000",
                  "011000", "011001", "011011", "011010", "011110", "011111", "011101", "011100",
                  "010100", "010101", "010111", "010110", "010010", "010011", "010001", "010000",
                  "110000", "110001", "110011", "110010", "110110", "110111", "110101", "110100",
                  "111100", "111101", "111111", "111110", "111010", "111011", "111001", "111000",
                  "101000", "101001", "101011", "101010", "101110", "101111", "101101", "101100",
                  "100100", "100101", "100111", "100110", "100010", "100011", "100001", "100000"]
    },
    "kmap_configs": [
        {"variables": 2, "rows": 2, "cols": 2, "row_vars": [0], "col_vars": [1]},
        {"variables": 3, "rows": 2, "cols": 4, "row_vars": [0], "col_vars": [1, 2]},
        {"variables": 4, "rows": 4, "cols": 4, "row_vars": [0, 1], "col_vars": [2, 3]},
        {"variables": 5, "rows": 4, "cols": 8, "row_vars": [0, 1], "col_vars": [2, 3, 4]},
        {"variables": 6, "rows": 8, "cols": 8, "row_vars": [0, 1, 2], "col_vars": [3, 4, 5]}
    ]
};

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    updateVariableNames();
    generateKMapGrid();
    showWelcomeScreen();
}

// Navigation Functions
function startNewKMap() {
    document.getElementById('welcome-screen').classList.add('hidden');
    document.getElementById('main-app').classList.remove('hidden');
    document.getElementById('practice-mode').classList.add('hidden');
    document.getElementById('home-btn').classList.remove('hidden');
}

function showPracticeMode() {
    document.getElementById('welcome-screen').classList.add('hidden');
    document.getElementById('main-app').classList.add('hidden');
    document.getElementById('practice-mode').classList.remove('hidden');
    document.getElementById('home-btn').classList.remove('hidden');
}

function showMainApp() {
    document.getElementById('welcome-screen').classList.add('hidden');
    document.getElementById('main-app').classList.remove('hidden');
    document.getElementById('practice-mode').classList.add('hidden');
    document.getElementById('home-btn').classList.remove('hidden');
}

function showWelcomeScreen() {
    document.getElementById('welcome-screen').classList.remove('hidden');
    document.getElementById('main-app').classList.add('hidden');
    document.getElementById('practice-mode').classList.add('hidden');
    document.getElementById('home-btn').classList.add('hidden');
}

// Variable Management
function updateVariableCount() {
    const numVars = parseInt(document.getElementById('num-variables').value);
    appState.numVariables = numVars;

    // Update default variable names
    const defaultNames = ['A', 'B', 'C', 'D', 'E', 'F'];
    appState.variableNames = defaultNames.slice(0, numVars);

    updateVariableNames();
    generateKMapGrid();
    generateTruthTable();
    clearResults();
}

function updateVariableNames() {
    const container = document.getElementById('variable-names');
    container.innerHTML = '';

    for (let i = 0; i < appState.numVariables; i++) {
        const input = document.createElement('input');
        input.type = 'text';
        input.className = 'form-control';
        input.value = appState.variableNames[i];
        input.maxLength = 2;
        input.onchange = () => updateVariableName(i, input.value);
        container.appendChild(input);
    }
}

function updateVariableName(index, name) {
    appState.variableNames[index] = name || String.fromCharCode(65 + index);
    generateKMapGrid();
    generateTruthTable();
}

// Input Method Management
function setInputMethod(method) {
    appState.inputMethod = method;

    // Update tab buttons
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');

    // Update input panels
    document.querySelectorAll('.input-panel').forEach(panel => panel.classList.remove('active'));
    document.getElementById(`input-${method}`).classList.add('active');

    if (method === 'truth-table') {
        generateTruthTable();
    }
}

// ENHANCED K-Map Grid Generation with IMPROVED VARIABLE LABELS
function generateKMapGrid() {
    const container = document.getElementById('kmap-grid');
    const config = getKMapConfig(appState.numVariables);

    if (!config) {
        container.innerHTML = '<p>K-maps with more than 6 variables are not supported.</p>';
        return;
    }

    container.innerHTML = '';

    // Create K-map table
    const table = document.createElement('table');
    table.className = 'kmap-table';

    // Generate Gray code sequences
    const rowVarCount = config.row_vars.length;
    const colVarCount = config.col_vars.length;
    const rowGrayCode = generateGrayCode(rowVarCount);
    const colGrayCode = generateGrayCode(colVarCount);

    // Get actual variable names for rows and columns
    const rowVarNames = config.row_vars.map(varIndex => appState.variableNames[varIndex]);
    const colVarNames = config.col_vars.map(varIndex => appState.variableNames[varIndex]);

    // Create variable label row (first header row)
    const varLabelRow = document.createElement('tr');

    // Empty cell for intersection
    const varEmptyCell = document.createElement('td');
    varEmptyCell.className = 'kmap-header-cell variable-label-cell';
    varEmptyCell.setAttribute('rowspan', '2');
    varEmptyCell.innerHTML = '<div class="empty-cell"></div>';
    varLabelRow.appendChild(varEmptyCell);

    // Column variable names header
    const colVarCell = document.createElement('td');
    colVarCell.className = 'kmap-header-cell variable-label-cell';
    colVarCell.setAttribute('colspan', config.cols.toString());
    colVarCell.innerHTML = `<div class="variable-names">${colVarNames.join('')}</div>`;
    varLabelRow.appendChild(colVarCell);

    table.appendChild(varLabelRow);

    // Create Gray code header row (second header row)  
    const grayHeaderRow = document.createElement('tr');

    // Column headers with Gray codes
    for (let j = 0; j < config.cols; j++) {
        const colHeader = document.createElement('td');
        colHeader.className = 'kmap-header-cell gray-code-cell';
        colHeader.textContent = colGrayCode[j];
        grayHeaderRow.appendChild(colHeader);
    }
    table.appendChild(grayHeaderRow);

    // Create data rows with row variable labels
    for (let i = 0; i < config.rows; i++) {
        const row = document.createElement('tr');

        // Row header with Gray code and variable names
        const rowHeader = document.createElement('td');
        rowHeader.className = 'kmap-header-cell gray-code-cell';

        // Create a container for both variable names and gray code
        const headerContent = document.createElement('div');
        headerContent.className = 'row-header-content';

        // Add variable names (only on first occurrence of each combination)
        if (i === 0) {
            const varNamesDiv = document.createElement('div');
            varNamesDiv.className = 'row-variable-names';
            varNamesDiv.textContent = rowVarNames.join('');
            headerContent.appendChild(varNamesDiv);
        }

        // Add Gray code
        const grayCodeDiv = document.createElement('div');
        grayCodeDiv.className = 'row-gray-code';
        grayCodeDiv.textContent = rowGrayCode[i];
        headerContent.appendChild(grayCodeDiv);

        rowHeader.appendChild(headerContent);
        row.appendChild(rowHeader);

        // Data cells
        for (let j = 0; j < config.cols; j++) {
            const cell = document.createElement('td');
            cell.className = 'kmap-cell';

            // Calculate minterm number using Gray code
            const minterm = grayCodeToMinterm(rowGrayCode[i] + colGrayCode[j]);

            cell.textContent = appState.kmapData[minterm] || '0';
            cell.dataset.minterm = minterm;
            cell.onclick = () => toggleKMapCell(minterm);

            row.appendChild(cell);
        }

        table.appendChild(row);
    }

    container.appendChild(table);
    initializeKMapData();
}

// IMPROVED K-MAP GROUPING ALGORITHM - Prioritizes larger groups first
function findOptimalGroups() {
    const config = getKMapConfig(appState.numVariables);
    if (!config) return [];

    const minterms = getMintermsFromKMap();
    const dontCares = getDontCaresFromKMap();
    const allOnes = [...minterms, ...dontCares];

    if (allOnes.length === 0) return [];

    // ENHANCED ALGORITHM: Check group sizes in descending order
    const groups = [];
    const covered = new Set();
    const maxGroupSize = Math.min(Math.pow(2, Math.min(6, appState.numVariables)), 64);

    // Priority order: largest groups first
    for (let groupSize = maxGroupSize; groupSize >= 1; groupSize = groupSize / 2) {
        const newGroups = findGroupsOfSize(groupSize, allOnes, covered, config);

        // Add essential groups first
        for (const group of newGroups) {
            if (isEssentialGroup(group, minterms, groups) || groups.length === 0) {
                groups.push(group);
                group.cells.forEach(cell => covered.add(cell));
            }
        }

        // Add additional groups if needed to cover remaining minterms
        const uncoveredMinterms = minterms.filter(m => !covered.has(m));
        if (uncoveredMinterms.length === 0) break;

        for (const group of newGroups) {
            if (!groups.includes(group) && hasUncoveredMinterms(group, uncoveredMinterms)) {
                groups.push(group);
                group.cells.forEach(cell => covered.add(cell));

                // Check if all minterms are now covered
                const stillUncovered = minterms.filter(m => !covered.has(m));
                if (stillUncovered.length === 0) break;
            }
        }

        if (minterms.every(m => covered.has(m))) break;
    }

    return groups;
}

// Enhanced group finding for specific sizes
function findGroupsOfSize(size, validCells, covered, config) {
    const groups = [];
    const dimensions = getGroupDimensions(size);

    for (const [rows, cols] of dimensions) {
        // Try all possible positions for this rectangle size
        for (let startRow = 0; startRow < config.rows; startRow++) {
            for (let startCol = 0; startCol < config.cols; startCol++) {
                const groupCells = getRectangleCells(startRow, startCol, rows, cols, config);

                // Check if this forms a valid group
                if (groupCells.length === size && 
                    groupCells.every(cell => validCells.includes(cell)) &&
                    !groupCells.every(cell => covered.has(cell))) {

                    const group = {
                        cells: groupCells,
                        size: size,
                        expression: generateBooleanExpression(groupCells, config)
                    };

                    // Avoid duplicate groups
                    if (!groups.some(g => arraysEqual(g.cells.sort(), groupCells.sort()))) {
                        groups.push(group);
                    }
                }
            }
        }
    }

    return groups;
}

// Get possible rectangle dimensions for a given group size
function getGroupDimensions(size) {
    const dimensions = [];

    for (let rows = 1; rows <= size; rows++) {
        if (size % rows === 0) {
            const cols = size / rows;
            // Both dimensions must be powers of 2
            if (isPowerOfTwo(rows) && isPowerOfTwo(cols)) {
                dimensions.push([rows, cols]);
            }
        }
    }

    return dimensions;
}

// Get cells in a rectangle with wrap-around
function getRectangleCells(startRow, startCol, numRows, numCols, config) {
    const cells = [];

    for (let r = 0; r < numRows; r++) {
        for (let c = 0; c < numCols; c++) {
            const row = (startRow + r) % config.rows;
            const col = (startCol + c) % config.cols;

            // Convert grid position to minterm using Gray code
            const rowVarCount = Math.log2(config.rows);
            const colVarCount = Math.log2(config.cols);
            const rowGray = generateGrayCode(rowVarCount)[row] || '';
            const colGray = generateGrayCode(colVarCount)[col] || '';
            const minterm = grayCodeToMinterm(rowGray + colGray);

            cells.push(minterm);
        }
    }

    return cells;
}

// Check if a group is essential
function isEssentialGroup(group, minterms, existingGroups) {
    return group.cells.some(cell => 
        minterms.includes(cell) && 
        !existingGroups.some(g => g.cells.includes(cell))
    );
}

// Check if group covers any uncovered minterms
function hasUncoveredMinterms(group, uncoveredMinterms) {
    return group.cells.some(cell => uncoveredMinterms.includes(cell));
}

// Generate Boolean expression for a group
function generateBooleanExpression(cells, config) {
    if (cells.length === 0) return '';

    // Convert cells to binary representations
    const binaryRepresentations = cells.map(cell => 
        cell.toString(2).padStart(appState.numVariables, '0')
    );

    // Find variables that remain constant across all cells in the group
    const constantVars = [];

    for (let varIndex = 0; varIndex < appState.numVariables; varIndex++) {
        const values = binaryRepresentations.map(binary => binary[varIndex]);
        const uniqueValues = [...new Set(values)];

        if (uniqueValues.length === 1) {
            const varName = appState.variableNames[varIndex];
            const isComplement = uniqueValues[0] === '0';
            constantVars.push(isComplement ? `${varName}'` : varName);
        }
    }

    return constantVars.join('') || '1';
}

// Solve K-map with improved algorithm
function solveKMap() {
    appState.groups = findOptimalGroups();

    if (appState.groups.length === 0) {
        displaySolution('0', []);
        return;
    }

    // Generate simplified expression
    const expressions = appState.groups.map(group => group.expression);
    const simplifiedExpression = expressions.join(' + ');

    displaySolution(simplifiedExpression, appState.groups);
    highlightGroups();
    generateStepByStepExplanation();
}

// Enhanced step-by-step explanation
function generateStepByStepExplanation() {
    let explanation = '<div class="step-explanation">';
    explanation += '<h4>Step-by-Step Solution:</h4>';

    const minterms = getMintermsFromKMap();
    explanation += `<p><strong>Step 1:</strong> Identified minterms: ${minterms.join(', ')}</p>`;

    explanation += '<p><strong>Step 2:</strong> Applied grouping algorithm (largest groups first):</p>';

    appState.groups.forEach((group, index) => {
        explanation += `<p><strong>Group ${index + 1}:</strong> `;
        explanation += `${group.size} cells (minterms: ${group.cells.filter(c => minterms.includes(c)).join(', ')}) `;
        explanation += `→ ${group.expression}</p>`;
    });

    const simplifiedExpr = appState.groups.map(g => g.expression).join(' + ');
    explanation += `<p><strong>Step 3:</strong> Combined groups: ${simplifiedExpr}</p>`;

    const originalTerms = minterms.length;
    const simplifiedTerms = appState.groups.length;
    const reduction = originalTerms > 0 ? ((originalTerms - simplifiedTerms) / originalTerms * 100).toFixed(1) : 0;

    explanation += `<p><strong>Optimization:</strong> Reduced from ${originalTerms} minterms to ${simplifiedTerms} terms `;
    explanation += `(${reduction}% reduction)</p>`;

    explanation += '</div>';

    document.getElementById('steps-content').innerHTML = explanation;
}

// Helper functions
function isPowerOfTwo(n) {
    return n > 0 && (n & (n - 1)) === 0;
}

function arraysEqual(a, b) {
    return a.length === b.length && a.every((val, i) => val === b[i]);
}

function getKMapConfig(numVars) {
    const configs = {
        2: { rows: 2, cols: 2, row_vars: [0], col_vars: [1] },
        3: { rows: 2, cols: 4, row_vars: [0], col_vars: [1, 2] },
        4: { rows: 4, cols: 4, row_vars: [0, 1], col_vars: [2, 3] },
        5: { rows: 4, cols: 8, row_vars: [0, 1], col_vars: [2, 3, 4] },
        6: { rows: 8, cols: 8, row_vars: [0, 1, 2], col_vars: [3, 4, 5] }
    };

    return configs[numVars] || null;
}

function generateGrayCode(numBits) {
    if (numBits === 0) return [''];
    if (numBits === 1) return ['0', '1'];

    const prev = generateGrayCode(numBits - 1);
    const result = [];

    // First half: prepend 0
    for (const code of prev) {
        result.push('0' + code);
    }

    // Second half: prepend 1 to reversed codes
    for (const code of prev.slice().reverse()) {
        result.push('1' + code);
    }

    return result;
}

function grayCodeToMinterm(grayCode) {
    return parseInt(grayCode, 2);
}

// Rest of the functions remain similar...
function toggleKMapCell(minterm) {
    const currentValue = appState.kmapData[minterm] || 0;

    if (currentValue === 0) {
        appState.kmapData[minterm] = 1;
    } else if (currentValue === 1) {
        appState.kmapData[minterm] = 'X';  // Don't care
    } else {
        appState.kmapData[minterm] = 0;
    }

    updateKMapDisplay();
}

function updateKMapDisplay() {
    document.querySelectorAll('.kmap-cell').forEach(cell => {
        const minterm = parseInt(cell.dataset.minterm);
        const value = appState.kmapData[minterm] || 0;
        cell.textContent = value;

        // Update cell appearance
        cell.className = 'kmap-cell';
        if (value === 1) {
            cell.classList.add('cell-one');
        } else if (value === 'X') {
            cell.classList.add('cell-dont-care');
        }
    });
}

function getMintermsFromKMap() {
    return Object.keys(appState.kmapData)
        .filter(key => appState.kmapData[key] === 1)
        .map(key => parseInt(key));
}

function getDontCaresFromKMap() {
    return Object.keys(appState.kmapData)
        .filter(key => appState.kmapData[key] === 'X')
        .map(key => parseInt(key));
}

function initializeKMapData() {
    appState.kmapData = {};
    updateKMapDisplay();
}

function displaySolution(expression, groups) {
    document.getElementById('expression-sop').textContent = expression || '0';
    document.getElementById('solution-section').classList.remove('hidden');
}

function highlightGroups() {
    // Clear previous highlighting
    document.querySelectorAll('.kmap-cell').forEach(cell => {
        cell.classList.remove('group-0', 'group-1', 'group-2', 'group-3', 'group-4', 'group-5');
    });

    // Highlight new groups
    appState.groups.forEach((group, index) => {
        const className = `group-${index % 6}`;
        group.cells.forEach(cellMinterm => {
            const cell = document.querySelector(`[data-minterm="${cellMinterm}"]`);
            if (cell) {
                cell.classList.add(className);
            }
        });
    });
}

function inputMinterms() {
    const input = document.getElementById('minterms-input').value;
    const dontCaresInput = document.getElementById('dontcares-input').value;

    // Clear existing data
    appState.kmapData = {};

    // Parse minterms
    if (input.trim()) {
        const minterms = input.split(',').map(s => parseInt(s.trim())).filter(n => !isNaN(n));
        minterms.forEach(m => {
            if (m >= 0 && m < Math.pow(2, appState.numVariables)) {
                appState.kmapData[m] = 1;
            }
        });
    }

    // Parse don't cares
    if (dontCaresInput.trim()) {
        const dontCares = dontCaresInput.split(',').map(s => parseInt(s.trim())).filter(n => !isNaN(n));
        dontCares.forEach(m => {
            if (m >= 0 && m < Math.pow(2, appState.numVariables)) {
                appState.kmapData[m] = 'X';
            }
        });
    }

    updateKMapDisplay();
}

function generateTruthTable() {
    const container = document.getElementById('truth-table-container');
    const totalRows = Math.pow(2, appState.numVariables);

    let html = '<table class="truth-table"><tr>';

    // Header
    appState.variableNames.forEach(name => {
        html += `<th>${name}</th>`;
    });
    html += '<th>Output</th></tr>';

    // Rows
    for (let i = 0; i < totalRows; i++) {
        html += '<tr>';
        const binary = i.toString(2).padStart(appState.numVariables, '0');

        for (let j = 0; j < appState.numVariables; j++) {
            html += `<td>${binary[j]}</td>`;
        }

        // Output
        const currentValue = appState.kmapData[i] || 0;
        html += `<td><select onchange="updateTruthTableValue(${i}, this.value)">`;
        html += `<option value="0" ${currentValue === 0 ? 'selected' : ''}>0</option>`;
        html += `<option value="1" ${currentValue === 1 ? 'selected' : ''}>1</option>`;
        html += `<option value="X" ${currentValue === 'X' ? 'selected' : ''}>X</option>`;
        html += '</select></td>';
        html += '</tr>';
    }

    html += '</table>';
    container.innerHTML = html;
}

function updateTruthTableValue(minterm, value) {
    if (value === '0') {
        delete appState.kmapData[minterm];
    } else {
        appState.kmapData[minterm] = value === 'X' ? 'X' : parseInt(value);
    }
    updateKMapDisplay();
}

function clearResults() {
    document.getElementById('solution-section').classList.add('hidden');
    document.getElementById('steps-content').innerHTML = 'Solve the K-map to see step-by-step explanation';

    // Clear group highlighting
    document.querySelectorAll('.kmap-table td:not(.kmap-header-cell)').forEach(cell => {
        cell.classList.remove('group-0', 'group-1', 'group-2', 'group-3', 'group-4', 'group-5');
    });
}

function clearKMap() {
    initializeKMapData();
    updateKMapDisplay();
    clearResults();

    // Clear input fields
    document.getElementById('minterms-input').value = '';
    document.getElementById('dontcares-input').value = '';
}

// Practice mode and HDL generation functions would continue here...
// [Additional functions for practice mode, HDL generation, etc.]
