// K-Map Solver & Hamming Code Analyzer - Enhanced with Exact Bit Positioning Format
class KMapSolver {
    constructor() {
        this.state = {
            // K-Map state
            numVariables: 4,
            variableNames: ['A', 'B', 'C', 'D', 'E', 'F'],
            kmapValues: {},
            currentInputMethod: 'kmap',
            groups: [],
            minExpression: '',
            optimization: null,
            
            // Hamming Code state
            currentMode: 'kmap', // 'kmap' or 'hamming'
            hammingMode: 'generate', // 'generate' or 'check'
            parityType: 'odd' // 'odd' or 'even'
        };
        
        // Practice exercises from provided data
        this.practiceExercises = [
            {
                id: "2v_basic_1",
                title: "2-Variable K-Map: Simple OR Pattern", 
                variables: 2,
                variable_names: ["A", "B"],
                difficulty: "Beginner",
                minterms: [1, 2, 3],
                dont_cares: [],
                expected_groups: 2,
                expected_result: "A + B",
                hint: "Look for adjacent 1s. Can you make a group of 2?",
                learning_objective: "Understand basic grouping concepts"
            },
            {
                id: "3v_int_1",
                title: "3-Variable K-Map: Essential Prime Implicants",
                variables: 3,
                variable_names: ["A", "B", "C"], 
                difficulty: "Intermediate",
                minterms: [0, 1, 3, 7],
                dont_cares: [],
                expected_groups: 2,
                expected_result: "A'B' + BC",
                hint: "Look for the largest possible groups first",
                learning_objective: "Identify essential prime implicants"
            },
            {
                id: "4v_adv_test",
                title: "4-Variable Test: A'D + AB' + AB → A'D + A",
                variables: 4,
                variable_names: ["A", "B", "C", "D"],
                difficulty: "Advanced", 
                minterms: [1, 3, 5, 7, 8, 9, 10, 11, 12, 13, 14, 15],
                dont_cares: [],
                expected_groups: 2,
                expected_result: "A'D + A",
                hint: "Look for the 8-cell group combining AB' + AB = A",
                learning_objective: "Test enhanced grouping algorithm"
            },
            {
                id: "4v_adv_1",
                title: "4-Variable K-Map: Corner Grouping",
                variables: 4,
                variable_names: ["A", "B", "C", "D"],
                difficulty: "Advanced", 
                minterms: [0, 2, 8, 10],
                dont_cares: [],
                expected_groups: 1,
                expected_result: "B'D'",
                hint: "Remember that corners can wrap around!",
                learning_objective: "Master wrap-around grouping"
            },
            {
                id: "5v_expert_1",
                title: "5-Variable K-Map: Advanced Minimization",
                variables: 5,
                variable_names: ["A", "B", "C", "D", "E"],
                difficulty: "Expert",
                minterms: [0, 1, 4, 5, 16, 17, 20, 21],
                dont_cares: [2, 6, 18, 22],
                expected_groups: 1, 
                expected_result: "C'E'",
                hint: "5-variable K-maps use overlay method. Look for patterns across both halves.",
                learning_objective: "Master 5-variable K-map techniques"
            },
            {
                id: "6v_expert_1",
                title: "6-Variable K-Map: Complex Optimization",
                variables: 6,
                variable_names: ["A", "B", "C", "D", "E", "F"],
                difficulty: "Expert",
                minterms: [0, 1, 2, 3, 16, 17, 18, 19, 32, 33, 34, 35, 48, 49, 50, 51],
                dont_cares: [],
                expected_groups: 1, 
                expected_result: "C'D'",
                hint: "Look for patterns that repeat across multiple 4x4 grids.",
                learning_objective: "Master 6-variable K-map complexity"
            }
        ];

        // Extended K-map configurations for up to 6 variables
        this.kmapConfigs = {
            2: { rows: 2, cols: 2, row_vars: [0], col_vars: [1] },
            3: { rows: 2, cols: 4, row_vars: [0], col_vars: [1, 2] },
            4: { rows: 4, cols: 4, row_vars: [0, 1], col_vars: [2, 3] },
            5: { rows: 4, cols: 8, row_vars: [0, 1], col_vars: [2, 3, 4] },
            6: { rows: 8, cols: 8, row_vars: [0, 1, 2], col_vars: [3, 4, 5] }
        };

        // Gray code sequences for different bit lengths
        this.grayCode = {
            1: ['0', '1'],
            2: ['00', '01', '11', '10'],
            3: ['000', '001', '011', '010', '110', '111', '101', '100'],
            4: ['0000', '0001', '0011', '0010', '0110', '0111', '0101', '0100', 
                '1100', '1101', '1111', '1110', '1010', '1011', '1001', '1000']
        };

        this.init();
    }

    init() {
        this.setupEventListeners();
        this.updateVariableInputs();
        this.renderKMap();
        this.renderTruthTable();
        this.renderPracticeExercises();
    }

    setupEventListeners() {
        // Mode toggle
        document.getElementById('kmapMode').addEventListener('click', () => this.switchMode('kmap'));
        document.getElementById('hammingMode').addEventListener('click', () => this.switchMode('hamming'));

        // Number of variables change
        document.getElementById('numVariables').addEventListener('change', (e) => {
            this.state.numVariables = parseInt(e.target.value);
            this.updateVariableInputs();
            this.clearKMap();
            this.renderKMap();
            this.renderTruthTable();
        });

        // Variable name changes
        document.addEventListener('input', (e) => {
            if (e.target.classList.contains('var-input')) {
                this.updateVariableNames();
                this.renderKMap();
                this.renderTruthTable();
            }
        });

        // Input method switching
        document.getElementById('kmapInput').addEventListener('click', () => this.switchInputMethod('kmap'));
        document.getElementById('mintermInput').addEventListener('click', () => this.switchInputMethod('minterm'));
        document.getElementById('truthTableInput').addEventListener('click', () => this.switchInputMethod('truthTable'));

        // Minterm input
        document.getElementById('applyMinterms').addEventListener('click', () => this.applyMinterms());
        document.getElementById('applyTruthTable').addEventListener('click', () => this.applyTruthTable());

        // Solve button
        document.getElementById('solveBtn').addEventListener('click', () => this.solve());

        // HDL generation
        document.getElementById('generateVerilog').addEventListener('click', () => this.generateHDL('verilog'));
        document.getElementById('generateVHDL').addEventListener('click', () => this.generateHDL('vhdl'));

        // Hamming Code event listeners
        document.getElementById('hammingGenerate').addEventListener('click', () => this.switchHammingMode('generate'));
        document.getElementById('hammingCheck').addEventListener('click', () => this.switchHammingMode('check'));
        document.getElementById('parityType').addEventListener('change', (e) => {
            this.state.parityType = e.target.value;
        });
        document.getElementById('generateHammingBtn').addEventListener('click', () => this.generateHammingCode());
        document.getElementById('checkHammingBtn').addEventListener('click', () => this.checkHammingCode());
    }

    // Mode switching functions
    switchMode(mode) {
        this.state.currentMode = mode;
        
        // Update button states
        document.getElementById('kmapMode').className = mode === 'kmap' ? 'btn btn--primary mode-btn' : 'btn btn--secondary mode-btn';
        document.getElementById('hammingMode').className = mode === 'hamming' ? 'btn btn--primary mode-btn' : 'btn btn--secondary mode-btn';
        
        // Show/hide sections
        document.getElementById('kmapModeSection').className = mode === 'kmap' ? 'mode-section active' : 'mode-section';
        document.getElementById('hammingModeSection').className = mode === 'hamming' ? 'mode-section active' : 'mode-section';
    }

    switchHammingMode(mode) {
        this.state.hammingMode = mode;
        
        // Update button states
        document.getElementById('hammingGenerate').className = mode === 'generate' ? 'btn btn--primary' : 'btn btn--secondary';
        document.getElementById('hammingCheck').className = mode === 'check' ? 'btn btn--primary' : 'btn btn--secondary';
        
        // Show/hide sections
        document.getElementById('hammingGenerateSection').className = mode === 'generate' ? 'hamming-section active' : 'hamming-section';
        document.getElementById('hammingCheckSection').className = mode === 'check' ? 'hamming-section active' : 'hamming-section';
    }

    // Hamming Code Implementation with EXACT formatting from image
    generateHammingCode() {
        const dataWord = document.getElementById('dataWordInput').value.trim();
        
        if (!dataWord || !/^[01]+$/.test(dataWord)) {
            alert('Please enter a valid binary data word (0s and 1s only)');
            return;
        }

        if (dataWord.length === 0 || dataWord.length > 15) {
            alert('Data word length must be between 1 and 15 bits');
            return;
        }

        const result = this.calculateHammingCode(dataWord);
        this.displayHammingGenerateResults(result);
    }

    calculateHammingCode(dataWord) {
        const dataBits = dataWord.split('').map(bit => parseInt(bit));
        const numDataBits = dataBits.length;
        
        // Calculate number of parity bits needed
        let numParityBits = 0;
        while (Math.pow(2, numParityBits) < numDataBits + numParityBits + 1) {
            numParityBits++;
        }

        const totalBits = numDataBits + numParityBits;
        const codeword = new Array(totalBits).fill(0);
        
        // Determine parity bit positions (powers of 2)
        const parityPositions = [];
        for (let i = 0; i < numParityBits; i++) {
            parityPositions.push(Math.pow(2, i));
        }

        // Place data bits in non-parity positions
        let dataIndex = 0;
        const dataPositions = [];
        for (let pos = 1; pos <= totalBits; pos++) {
            if (!parityPositions.includes(pos)) {
                codeword[pos - 1] = dataBits[dataIndex];
                dataPositions.push({ position: pos, bit: dataBits[dataIndex] });
                dataIndex++;
            }
        }

        // Calculate parity bits
        const parityCalculations = [];
        for (let i = 0; i < parityPositions.length; i++) {
            const parityPos = parityPositions[i];
            const coveredPositions = [];
            let parityValue = 0;
            
            // Find positions covered by this parity bit
            for (let pos = 1; pos <= totalBits; pos++) {
                if (pos & parityPos) { // Bitwise AND to check if bit is set
                    coveredPositions.push(pos);
                    if (!parityPositions.includes(pos)) {
                        parityValue ^= codeword[pos - 1];
                    }
                }
            }
            
            // Adjust for parity type
            if (this.state.parityType === 'even') {
                // Even parity: parity bit makes total even
            } else {
                // Odd parity: parity bit makes total odd
                parityValue ^= 1;
            }
            
            codeword[parityPos - 1] = parityValue;
            
            parityCalculations.push({
                position: parityPos,
                coveredPositions: coveredPositions,
                calculation: this.formatParityCalculation(coveredPositions, codeword, parityValue),
                value: parityValue
            });
        }

        // Generate bit positioning format (e.g., "d7 d6 d5 p4 d3 p2 p1")
        const bitFormat = this.generateBitPositionFormat(totalBits, parityPositions);
        
        // Generate coverage table
        const coverageTable = this.generateCoverageTable(totalBits, parityPositions);

        return {
            dataWord: dataWord,
            codeword: codeword.join(''),
            bitFormat: bitFormat,
            parityPositions: parityPositions,
            dataPositions: dataPositions,
            parityCalculations: parityCalculations,
            coverageTable: coverageTable,
            totalBits: totalBits
        };
    }

    generateBitPositionFormat(totalBits, parityPositions) {
        const format = [];
        let dataCounter = totalBits - parityPositions.length;
        
        for (let pos = totalBits; pos >= 1; pos--) {
            if (parityPositions.includes(pos)) {
                format.push(`p${pos}`);
            } else {
                format.push(`d${dataCounter}`);
                dataCounter--;
            }
        }
        
        return format.join(' ');
    }

    generateCoverageTable(totalBits, parityPositions) {
        const table = {
            positions: [],
            encodedBits: [],
            parityRows: {}
        };

        // Generate position headers
        for (let i = 1; i <= totalBits; i++) {
            table.positions.push(i);
            if (parityPositions.includes(i)) {
                table.encodedBits.push(`p${i}`);
            } else {
                // Calculate data bit number
                let dataNum = 0;
                for (let j = 1; j < i; j++) {
                    if (!parityPositions.includes(j)) {
                        dataNum++;
                    }
                }
                dataNum++; // 1-indexed
                table.encodedBits.push(`d${dataNum}`);
            }
        }

        // Generate parity coverage rows
        parityPositions.forEach(parityPos => {
            const coverage = [];
            for (let pos = 1; pos <= totalBits; pos++) {
                coverage.push((pos & parityPos) ? '✓' : '');
            }
            table.parityRows[`p${parityPos}`] = coverage;
        });

        return table;
    }

    formatParityCalculation(positions, codeword, result) {
        const terms = [];
        positions.forEach(pos => {
            const bit = codeword[pos - 1];
            terms.push(`bit${pos}(${bit})`);
        });
        
        return `${terms.join(' ⊕ ')} = ${result}`;
    }

    displayHammingGenerateResults(result) {
        const container = document.getElementById('hammingGenerateResults');
        
        // Bit Positioning Display
        document.getElementById('bitPositioningDisplay').innerHTML = `
            <div class="bit-format">${this.formatBitPositioning(result.bitFormat)}</div>
            <p class="instruction-text">Format: d = data bit, p = parity bit (positions at powers of 2)</p>
        `;

        // Coverage Table Display
        document.getElementById('coverageTableDisplay').innerHTML = this.renderCoverageTable(result.coverageTable);

        // Parity Calculations Display
        document.getElementById('parityCalculationsDisplay').innerHTML = result.parityCalculations.map(calc => `
            <div class="parity-calc-item">
                <div class="parity-calc-header">Parity Bit p${calc.position}</div>
                <div class="parity-calc-positions">Covers positions: ${calc.coveredPositions.join(', ')}</div>
                <div class="parity-calc-formula">${calc.calculation}</div>
            </div>
        `).join('');

        // Final Code Display
        document.getElementById('finalCodeDisplay').innerHTML = `
            <div class="final-code">${result.codeword}</div>
            <div class="code-explanation">
                Generated ${result.totalBits}-bit Hamming code (${this.state.parityType} parity)
                <br>Original data: ${result.dataWord} → Encoded: ${result.codeword}
            </div>
        `;

        container.style.display = 'block';
    }

    formatBitPositioning(bitFormat) {
        return bitFormat.split(' ').map(bit => {
            if (bit.startsWith('d')) {
                return `<span class="data-bit">${bit}</span>`;
            } else {
                return `<span class="parity-bit">${bit}</span>`;
            }
        }).join(' ');
    }

    renderCoverageTable(coverageTable) {
        let html = `
            <table class="coverage-table">
                <thead>
                    <tr>
                        <th>Bit position:</th>
                        ${coverageTable.positions.map(pos => `<th class="${coverageTable.encodedBits[pos-1].startsWith('p') ? 'parity-position' : ''}">${pos}</th>`).join('')}
                    </tr>
                    <tr>
                        <th>Encoded data bits:</th>
                        ${coverageTable.encodedBits.map(bit => `<th class="${bit.startsWith('p') ? 'parity-position' : ''}">${bit}</th>`).join('')}
                    </tr>
                </thead>
                <tbody>
        `;

        Object.entries(coverageTable.parityRows).forEach(([parity, coverage]) => {
            html += `
                <tr class="parity-row">
                    <td class="parity-position"><strong>${parity}</strong></td>
                    ${coverage.map(cell => `<td class="${cell ? 'covered' : 'not-covered'}">${cell}</td>`).join('')}
                </tr>
            `;
        });

        html += `
                </tbody>
            </table>
        `;

        return html;
    }

    // Hamming Code Error Checking
    checkHammingCode() {
        const receivedCode = document.getElementById('receivedCodeInput').value.trim();
        
        if (!receivedCode || !/^[01]+$/.test(receivedCode)) {
            alert('Please enter a valid binary code word (0s and 1s only)');
            return;
        }

        if (receivedCode.length < 3 || receivedCode.length > 25) {
            alert('Code word length must be between 3 and 25 bits');
            return;
        }

        const result = this.analyzeHammingCode(receivedCode);
        this.displayHammingCheckResults(result);
    }

    analyzeHammingCode(receivedCode) {
        const codeBits = receivedCode.split('').map(bit => parseInt(bit));
        const totalBits = codeBits.length;
        
        // Determine parity bit positions
        const parityPositions = [];
        let i = 0;
        while (Math.pow(2, i) <= totalBits) {
            parityPositions.push(Math.pow(2, i));
            i++;
        }

        // Separate data and parity bits
        const dataBits = [];
        const parityBits = [];
        
        for (let pos = 1; pos <= totalBits; pos++) {
            if (parityPositions.includes(pos)) {
                parityBits.push({ position: pos, bit: codeBits[pos - 1] });
            } else {
                dataBits.push({ position: pos, bit: codeBits[pos - 1] });
            }
        }

        // Calculate syndrome
        const syndromeCalculations = [];
        let syndrome = 0;
        
        parityPositions.forEach(parityPos => {
            const coveredPositions = [];
            let calculatedParity = 0;
            
            for (let pos = 1; pos <= totalBits; pos++) {
                if (pos & parityPos) {
                    coveredPositions.push(pos);
                    calculatedParity ^= codeBits[pos - 1];
                }
            }
            
            // Adjust for parity type
            if (this.state.parityType === 'odd') {
                calculatedParity ^= 1;
            }
            
            const syndromeContribution = calculatedParity;
            if (syndromeContribution) {
                syndrome += parityPos;
            }
            
            syndromeCalculations.push({
                parityPosition: parityPos,
                coveredPositions: coveredPositions,
                calculation: this.formatSyndromeCalculation(coveredPositions, codeBits),
                value: syndromeContribution
            });
        });

        // Determine error status
        let errorAnalysis;
        if (syndrome === 0) {
            errorAnalysis = {
                hasError: false,
                errorPosition: 0,
                correctedCode: receivedCode,
                message: "No error detected"
            };
        } else {
            const correctedBits = [...codeBits];
            correctedBits[syndrome - 1] ^= 1; // Flip the error bit
            
            errorAnalysis = {
                hasError: true,
                errorPosition: syndrome,
                correctedCode: correctedBits.join(''),
                message: `Single-bit error detected at position ${syndrome}`
            };
        }

        return {
            receivedCode: receivedCode,
            totalBits: totalBits,
            parityPositions: parityPositions,
            dataBits: dataBits,
            parityBits: parityBits,
            syndromeCalculations: syndromeCalculations,
            syndrome: syndrome,
            errorAnalysis: errorAnalysis
        };
    }

    formatSyndromeCalculation(positions, codeBits) {
        const terms = [];
        positions.forEach(pos => {
            const bit = codeBits[pos - 1];
            terms.push(`${bit}`);
        });
        
        const result = positions.reduce((acc, pos) => acc ^ codeBits[pos - 1], 0);
        if (this.state.parityType === 'odd') {
            return `${terms.join(' ⊕ ')} ⊕ 1 = ${result ^ 1}`;
        } else {
            return `${terms.join(' ⊕ ')} = ${result}`;
        }
    }

    displayHammingCheckResults(result) {
        const container = document.getElementById('hammingCheckResults');
        
        // Bit Analysis Display
        document.getElementById('bitAnalysisDisplay').innerHTML = `
            <div class="bit-type-section">
                <div class="bit-type-header">Data Bits (${result.dataBits.length})</div>
                <div class="bit-positions">
                    ${result.dataBits.map(db => `<span class="bit-position data">Position ${db.position}: ${db.bit}</span>`).join('')}
                </div>
            </div>
            <div class="bit-type-section">
                <div class="bit-type-header">Parity Bits (${result.parityBits.length})</div>
                <div class="bit-positions">
                    ${result.parityBits.map(pb => `<span class="bit-position parity">Position ${pb.position}: ${pb.bit}</span>`).join('')}
                </div>
            </div>
        `;

        // Syndrome Calculations Display
        document.getElementById('syndromeCalculationsDisplay').innerHTML = result.syndromeCalculations.map(calc => `
            <div class="syndrome-calc-item">
                <div class="parity-calc-header">Syndrome Check p${calc.parityPosition}</div>
                <div class="parity-calc-positions">Positions: ${calc.coveredPositions.join(', ')}</div>
                <div class="parity-calc-formula">${calc.calculation}</div>
                <div style="margin-top: 8px; font-weight: bold;">Contribution to syndrome: ${calc.value ? calc.parityPosition : 0}</div>
            </div>
        `).join('');

        // Error Analysis Display
        const errorHtml = result.errorAnalysis.hasError ? `
            <div class="error-status">
                <div class="error-detected">⚠️ ${result.errorAnalysis.message}</div>
                <div class="error-position">Syndrome = ${result.syndrome} (binary: ${result.syndrome.toString(2)})</div>
            </div>
            <div class="corrected-code">
                <strong>Original:</strong> ${result.receivedCode}<br>
                <strong>Corrected:</strong> <span class="code">${result.errorAnalysis.correctedCode}</span>
            </div>
        ` : `
            <div class="error-status">
                <div class="no-error">✅ ${result.errorAnalysis.message}</div>
                <div class="error-position">Syndrome = ${result.syndrome}</div>
            </div>
            <div class="corrected-code">
                <strong>Code word is correct:</strong> <span class="code">${result.receivedCode}</span>
            </div>
        `;

        document.getElementById('errorAnalysisDisplay').innerHTML = errorHtml;

        container.style.display = 'block';
    }

    // K-Map functionality (existing code preserved)
    updateVariableInputs() {
        const container = document.getElementById('variableNames');
        const inputs = container.querySelectorAll('.var-input');
        
        // Update state
        for (let i = 0; i < 6; i++) {
            if (i < this.state.numVariables) {
                if (inputs[i]) {
                    this.state.variableNames[i] = inputs[i].value || String.fromCharCode(65 + i);
                } else {
                    this.state.variableNames[i] = String.fromCharCode(65 + i);
                }
            }
        }

        // Update UI
        inputs.forEach((input, i) => {
            if (i < this.state.numVariables) {
                input.style.display = 'block';
                input.value = this.state.variableNames[i];
            } else {
                input.style.display = 'none';
            }
        });
    }

    updateVariableNames() {
        const inputs = document.querySelectorAll('.var-input');
        inputs.forEach((input, i) => {
            if (i < this.state.numVariables && input.value) {
                this.state.variableNames[i] = input.value.toUpperCase();
            }
        });
    }

    switchInputMethod(method) {
        this.state.currentInputMethod = method;
        
        // Update button states
        document.querySelectorAll('.input-method-buttons .btn').forEach(btn => {
            btn.classList.remove('btn--primary');
            btn.classList.add('btn--secondary');
        });
        
        const activeBtn = {
            'kmap': 'kmapInput',
            'minterm': 'mintermInput',
            'truthTable': 'truthTableInput'
        }[method];
        
        document.getElementById(activeBtn).classList.remove('btn--secondary');
        document.getElementById(activeBtn).classList.add('btn--primary');

        // Show/hide sections
        document.querySelectorAll('.input-section').forEach(section => {
            section.classList.remove('active');
        });
        
        const activeSection = {
            'kmap': 'kmapInputSection',
            'minterm': 'mintermInputSection',
            'truthTable': 'truthTableInputSection'
        }[method];
        
        document.getElementById(activeSection).classList.add('active');
    }

    // NEW: Improved table rendering with separate header rows
    renderKMap() {
        const container = document.getElementById('kmapTable');
        const config = this.kmapConfigs[this.state.numVariables];
        
        if (!config) return;

        const table = document.createElement('table');
        table.className = 'kmap-table';

        // First header row: Variable names
        const variableHeaderRow = document.createElement('tr');
        
        // Empty corner cell for variable names row
        const emptyCorner1 = document.createElement('td');
        emptyCorner1.className = 'empty-corner';
        emptyCorner1.rowSpan = 2;
        variableHeaderRow.appendChild(emptyCorner1);
        
        // Column variable names
        const colVarNames = config.col_vars.map(i => this.state.variableNames[i]).join('');
        const colVarHeader = document.createElement('td');
        colVarHeader.className = 'variable-names-header';
        colVarHeader.colSpan = this.generateCombinations(config.col_vars.length).length;
        colVarHeader.textContent = colVarNames;
        variableHeaderRow.appendChild(colVarHeader);
        
        table.appendChild(variableHeaderRow);

        // Second header row: Gray codes
        const grayCodeHeaderRow = document.createElement('tr');
        const colCombinations = this.generateCombinations(config.col_vars.length);
        colCombinations.forEach(combination => {
            const headerCell = document.createElement('td');
            headerCell.className = 'gray-code-header';
            headerCell.textContent = combination;
            grayCodeHeaderRow.appendChild(headerCell);
        });
        table.appendChild(grayCodeHeaderRow);

        // Data rows with row headers
        const rowCombinations = this.generateCombinations(config.row_vars.length);
        rowCombinations.forEach((rowComb, rowIndex) => {
            const row = document.createElement('tr');
            
            // Row header (first row shows variable names, others show gray codes)
            const rowHeaderCell = document.createElement('td');
            if (rowIndex === 0) {
                rowHeaderCell.className = 'row-variable-names';
                const rowVarNames = config.row_vars.map(i => this.state.variableNames[i]).join('');
                rowHeaderCell.textContent = rowVarNames;
                rowHeaderCell.rowSpan = rowCombinations.length;
            } else {
                // This will be handled by rowSpan from first row
            }
            
            if (rowIndex === 0) {
                row.appendChild(rowHeaderCell);
            }
            
            // Gray code for this row
            const grayCodeCell = document.createElement('td');
            grayCodeCell.className = 'row-gray-code';
            grayCodeCell.textContent = rowComb;
            row.appendChild(grayCodeCell);

            // Data cells
            colCombinations.forEach(colComb => {
                const cell = document.createElement('td');
                cell.className = 'kmap-cell';
                
                const fullCombination = this.buildFullCombination(rowComb, colComb, config);
                const decimal = parseInt(fullCombination, 2);
                
                const currentValue = this.state.kmapValues[decimal] || '0';
                cell.textContent = currentValue;
                cell.classList.add(`value-${currentValue.toLowerCase()}`);
                
                cell.addEventListener('click', () => this.toggleKMapCell(decimal, cell));
                
                row.appendChild(cell);
            });
            
            table.appendChild(row);
        });

        container.innerHTML = '';
        container.appendChild(table);
    }

    generateCombinations(numBits) {
        if (numBits > 3) {
            // For more than 3 bits, generate Gray code sequence
            const sequences = [];
            const totalCombinations = Math.pow(2, numBits);
            for (let i = 0; i < totalCombinations; i++) {
                const gray = this.binaryToGray(i, numBits);
                sequences.push(gray);
            }
            return sequences;
        }
        return this.grayCode[numBits] || [];
    }

    binaryToGray(binary, bits) {
        const gray = binary ^ (binary >> 1);
        return gray.toString(2).padStart(bits, '0');
    }

    buildFullCombination(rowComb, colComb, config) {
        const result = new Array(this.state.numVariables).fill('0');
        
        config.row_vars.forEach((varIndex, i) => {
            result[varIndex] = rowComb[i];
        });
        
        config.col_vars.forEach((varIndex, i) => {
            result[varIndex] = colComb[i];
        });
        
        return result.join('');
    }

    toggleKMapCell(decimal, cellElement) {
        const currentValue = this.state.kmapValues[decimal] || '0';
        let newValue;
        
        switch (currentValue) {
            case '0': newValue = '1'; break;
            case '1': newValue = 'X'; break;
            case 'X': newValue = '0'; break;
            default: newValue = '0';
        }
        
        this.state.kmapValues[decimal] = newValue;
        cellElement.textContent = newValue;
        cellElement.className = `kmap-cell value-${newValue.toLowerCase()}`;
        
        this.clearResults();
    }

    clearKMap() {
        this.state.kmapValues = {};
        this.state.groups = [];
        this.clearResults();
    }

    renderTruthTable() {
        const container = document.getElementById('truthTable');
        const maxRows = Math.pow(2, this.state.numVariables);
        
        // Limit truth table for large variable counts
        if (maxRows > 64) {
            container.innerHTML = '<p class="instruction-text">Truth table not available for 6+ variables. Use K-Map or Minterm input instead.</p>';
            return;
        }
        
        const table = document.createElement('table');
        
        // Header
        const headerRow = document.createElement('tr');
        for (let i = 0; i < this.state.numVariables; i++) {
            const th = document.createElement('th');
            th.textContent = this.state.variableNames[i];
            headerRow.appendChild(th);
        }
        const outputTh = document.createElement('th');
        outputTh.textContent = 'F';
        headerRow.appendChild(outputTh);
        table.appendChild(headerRow);

        // Rows
        for (let i = 0; i < maxRows; i++) {
            const row = document.createElement('tr');
            const binary = i.toString(2).padStart(this.state.numVariables, '0');
            
            // Variable columns
            for (let j = 0; j < this.state.numVariables; j++) {
                const td = document.createElement('td');
                td.textContent = binary[j];
                row.appendChild(td);
            }
            
            // Output column
            const outputTd = document.createElement('td');
            outputTd.className = 'truth-table-output';
            const select = document.createElement('select');
            select.innerHTML = `
                <option value="0" ${(this.state.kmapValues[i] || '0') === '0' ? 'selected' : ''}>0</option>
                <option value="1" ${this.state.kmapValues[i] === '1' ? 'selected' : ''}>1</option>
                <option value="X" ${this.state.kmapValues[i] === 'X' ? 'selected' : ''}>X</option>
            `;
            select.addEventListener('change', (e) => {
                this.state.kmapValues[i] = e.target.value;
                this.renderKMap();
                this.clearResults();
            });
            outputTd.appendChild(select);
            row.appendChild(outputTd);
            
            table.appendChild(row);
        }
        
        container.innerHTML = '';
        container.appendChild(table);
    }

    applyMinterms() {
        const mintermInput = document.getElementById('mintermList').value;
        const dontCareInput = document.getElementById('dontCareList').value;
        
        this.clearKMap();
        
        // Parse minterms
        if (mintermInput.trim()) {
            const minterms = mintermInput.split(',').map(x => parseInt(x.trim())).filter(x => !isNaN(x));
            minterms.forEach(m => {
                if (m < Math.pow(2, this.state.numVariables)) {
                    this.state.kmapValues[m] = '1';
                }
            });
        }
        
        // Parse don't cares
        if (dontCareInput.trim()) {
            const dontCares = dontCareInput.split(',').map(x => parseInt(x.trim())).filter(x => !isNaN(x));
            dontCares.forEach(m => {
                if (m < Math.pow(2, this.state.numVariables)) {
                    this.state.kmapValues[m] = 'X';
                }
            });
        }
        
        this.renderKMap();
        this.renderTruthTable();
        this.clearResults();
    }

    applyTruthTable() {
        this.renderKMap();
        this.clearResults();
    }

    // Enhanced grouping algorithm with priority on larger groups
    solve() {
        const solveBtn = document.getElementById('solveBtn');
        solveBtn.textContent = 'Solving...';
        solveBtn.disabled = true;
        
        setTimeout(() => {
            try {
                const minterms = this.getMintermsFromKMap();
                const dontCares = this.getDontCaresFromKMap();
                
                if (minterms.length === 0) {
                    this.displayResults('0', [], { minterms: 0, groups: 0, reduction: 0 });
                    return;
                }
                
                // Enhanced algorithm: Find optimal groups with priority on larger groups
                const groups = this.findOptimalGroups(minterms, dontCares);
                const expression = this.generateExpression(groups);
                const optimization = this.calculateOptimization(minterms, groups);
                
                this.state.groups = groups;
                this.state.minExpression = expression;
                this.state.optimization = optimization;
                
                this.displayResults(expression, groups, optimization);
                this.highlightGroups(groups);
                this.showStepByStepExplanation(groups, optimization);
                
                // Show HDL section
                document.getElementById('hdlSection').style.display = 'block';
                
            } finally {
                solveBtn.textContent = 'Solve K-Map';
                solveBtn.disabled = false;
            }
        }, 100);
    }

    // Enhanced algorithm that checks larger groups first (32→16→8→4→2→1)
    findOptimalGroups(minterms, dontCares) {
        const allOnes = [...minterms, ...dontCares];
        if (allOnes.length === 0) return [];

        const groups = [];
        const covered = new Set();
        const maxGroupSize = Math.min(32, Math.pow(2, this.state.numVariables));
        
        // Check group sizes in descending order - THIS FIXES THE ISSUE
        for (let groupSize = maxGroupSize; groupSize >= 1; groupSize = groupSize / 2) {
            const newGroups = this.findGroupsOfSize(groupSize, allOnes, covered);
            
            // Add essential groups first
            for (const group of newGroups) {
                if (this.isEssentialGroup(group, minterms, groups) || groups.length === 0) {
                    groups.push(group);
                    group.cells.forEach(cell => covered.add(cell));
                }
            }
            
            // Check if all minterms are covered
            if (minterms.every(m => covered.has(m))) break;
        }
        
        return groups;
    }

    findGroupsOfSize(size, allOnes, covered) {
        const groups = [];
        const config = this.kmapConfigs[this.state.numVariables];
        
        // Generate all possible rectangles of this size
        const rectangles = this.generateRectangles(size, config);
        
        for (const rect of rectangles) {
            const cells = this.getRectangleCells(rect, config);
            
            // Check if this rectangle contains enough uncovered 1s
            const validCells = cells.filter(cell => allOnes.includes(cell));
            const uncoveredCells = validCells.filter(cell => !covered.has(cell));
            
            if (validCells.length === size && uncoveredCells.length > 0) {
                const term = this.generateTermForCells(cells);
                groups.push({
                    cells: cells,
                    term: term,
                    size: size,
                    essential: false
                });
            }
        }
        
        return groups;
    }

    generateRectangles(size, config) {
        const rectangles = [];
        const rows = config.rows;
        const cols = config.cols;
        
        // Find all valid rectangle dimensions for this size
        const dimensions = this.getValidDimensions(size, rows, cols);
        
        for (const dim of dimensions) {
            const [h, w] = dim;
            
            // Try all possible positions (including wrap-around)
            for (let r = 0; r < rows; r++) {
                for (let c = 0; c < cols; c++) {
                    rectangles.push({ row: r, col: c, height: h, width: w });
                }
            }
        }
        
        return rectangles;
    }

    getValidDimensions(size, maxRows, maxCols) {
        const dimensions = [];
        
        for (let h = 1; h <= maxRows; h++) {
            if (size % h === 0) {
                const w = size / h;
                if (w <= maxCols && this.isPowerOfTwo(h) && this.isPowerOfTwo(w)) {
                    dimensions.push([h, w]);
                }
            }
        }
        
        return dimensions;
    }

    isPowerOfTwo(n) {
        return n > 0 && (n & (n - 1)) === 0;
    }

    getRectangleCells(rect, config) {
        const cells = [];
        
        for (let r = 0; r < rect.height; r++) {
            for (let c = 0; c < rect.width; c++) {
                const row = (rect.row + r) % config.rows;
                const col = (rect.col + c) % config.cols;
                
                const decimal = this.getDecimalFromPosition(row, col, config);
                cells.push(decimal);
            }
        }
        
        return cells;
    }

    getDecimalFromPosition(row, col, config) {
        const rowCombinations = this.generateCombinations(config.row_vars.length);
        const colCombinations = this.generateCombinations(config.col_vars.length);
        
        const rowComb = rowCombinations[row];
        const colComb = colCombinations[col];
        
        const fullCombination = this.buildFullCombination(rowComb, colComb, config);
        return parseInt(fullCombination, 2);
    }

    generateTermForCells(cells) {
        if (cells.length === 0) return '';
        
        const numVars = this.state.numVariables;
        const terms = [];
        
        // Find which variables are constant across all cells
        for (let varIndex = 0; varIndex < numVars; varIndex++) {
            const bit = 1 << (numVars - 1 - varIndex);
            const values = cells.map(cell => (cell & bit) ? 1 : 0);
            
            if (values.every(v => v === values[0])) {
                // This variable is constant
                const varName = this.state.variableNames[varIndex];
                terms.push(values[0] === 1 ? varName : varName + "'");
            }
        }
        
        return terms.join('');
    }

    isEssentialGroup(group, minterms, existingGroups) {
        return group.cells.some(cell => {
            if (!minterms.includes(cell)) return false;
            
            return !existingGroups.some(existingGroup => 
                existingGroup.cells.includes(cell)
            );
        });
    }

    getMintermsFromKMap() {
        const minterms = [];
        Object.entries(this.state.kmapValues).forEach(([decimal, value]) => {
            if (value === '1') {
                minterms.push(parseInt(decimal));
            }
        });
        return minterms.sort((a, b) => a - b);
    }

    getDontCaresFromKMap() {
        const dontCares = [];
        Object.entries(this.state.kmapValues).forEach(([decimal, value]) => {
            if (value === 'X') {
                dontCares.push(parseInt(decimal));
            }
        });
        return dontCares.sort((a, b) => a - b);
    }

    generateExpression(groups) {
        if (groups.length === 0) return '0';
        if (groups.length === 1 && groups[0].term === '') return '1';
        
        const terms = groups.map(group => group.term).filter(term => term !== '');
        return terms.length > 0 ? terms.join(' + ') : '1';
    }

    calculateOptimization(minterms, groups) {
        const originalTerms = minterms.length;
        const optimizedTerms = groups.length;
        const reduction = originalTerms > 0 ? Math.round(((originalTerms - optimizedTerms) / originalTerms) * 100) : 0;
        
        return {
            minterms: originalTerms,
            groups: optimizedTerms,
            reduction: reduction,
            largestGroup: groups.length > 0 ? Math.max(...groups.map(g => g.size)) : 0
        };
    }

    displayResults(expression, groups, optimization) {
        const container = document.getElementById('resultsContainer');
        
        // Update statistics
        const statsContainer = document.getElementById('analysisStats');
        statsContainer.innerHTML = `
            <div class="stat-item">Original: ${optimization.minterms} minterms</div>
            <div class="stat-item">Optimized: ${optimization.groups} terms</div>
            <div class="stat-item">Reduction: ${optimization.reduction}%</div>
            <div class="stat-item">Largest Group: ${optimization.largestGroup} cells</div>
        `;
        
        container.innerHTML = `
            <div class="results-grid">
                <div class="result-card">
                    <div class="result-header">Minimized Boolean Expression</div>
                    <div class="result-expression">${expression || '0'}</div>
                </div>
                
                <div class="result-card">
                    <div class="result-header">Prime Implicants (${groups.length})</div>
                    <div class="groups-display">
                        ${groups.map((group, i) => `
                            <div class="group-item" style="border-left-color: ${this.getGroupColor(i)}">
                                <span class="group-term">${group.term || '1'}</span>
                                <span class="group-info">${group.size}-cell group</span>
                            </div>
                        `).join('')}
                    </div>
                </div>
                
                ${optimization.reduction > 50 ? `
                    <div class="optimization-highlight">
                        <div class="title">🎯 Excellent Optimization!</div>
                        <p>Achieved ${optimization.reduction}% reduction by finding optimal groupings.</p>
                    </div>
                ` : ''}
            </div>
        `;
    }

    highlightGroups(groups) {
        // Clear existing highlights
        document.querySelectorAll('.kmap-cell .group-overlay').forEach(el => el.remove());
        
        groups.forEach((group, groupIndex) => {
            const color = this.getGroupColor(groupIndex);
            
            group.cells.forEach(cell => {
                const cellElement = this.findKMapCell(cell);
                if (cellElement) {
                    const overlay = document.createElement('div');
                    overlay.className = `group-overlay group-${groupIndex} ${group.essential ? 'group-essential' : 'group-redundant'}`;
                    overlay.style.borderColor = color;
                    cellElement.appendChild(overlay);
                }
            });
        });
    }

    findKMapCell(decimal) {
        const cells = document.querySelectorAll('.kmap-cell:not(.kmap-header):not(.variable-names-header):not(.gray-code-header):not(.row-gray-code)');
        const config = this.kmapConfigs[this.state.numVariables];
        
        const rowCombinations = this.generateCombinations(config.row_vars.length);
        const colCombinations = this.generateCombinations(config.col_vars.length);
        
        let cellIndex = 0;
        for (let r = 0; r < rowCombinations.length; r++) {
            for (let c = 0; c < colCombinations.length; c++) {
                const rowComb = rowCombinations[r];
                const colComb = colCombinations[c];
                const fullCombination = this.buildFullCombination(rowComb, colComb, config);
                const cellDecimal = parseInt(fullCombination, 2);
                
                if (cellDecimal === decimal) {
                    return cells[cellIndex];
                }
                cellIndex++;
            }
        }
        return null;
    }

    getGroupColor(index) {
        const colors = ['#1FB8CD', '#FFC185', '#B4413C', '#5D878F', '#DB4545', '#D2BA4C', '#964325', '#944454'];
        return colors[index % colors.length];
    }

    showStepByStepExplanation(groups, optimization) {
        const section = document.getElementById('stepByStepSection');
        const content = document.getElementById('stepByStepContent');
        
        let steps = `
            <div class="step-item">
                <div class="step-header">Step 1: Enhanced Algorithm Analysis</div>
                <div class="step-content">
                    The algorithm checks for group sizes in priority order: <strong>32 → 16 → 8 → 4 → 2 → 1</strong>
                    <br>This ensures larger groups are found first for optimal minimization.
                </div>
            </div>
        `;

        if (optimization.largestGroup >= 8) {
            steps += `
                <div class="step-item">
                    <div class="step-header">🎯 Large Group Detection</div>
                    <div class="step-content">
                        Found a <strong>${optimization.largestGroup}-cell group</strong>! 
                        This demonstrates the enhanced algorithm's ability to detect larger optimizations.
                    </div>
                </div>
            `;
        }

        groups.forEach((group, i) => {
            steps += `
                <div class="step-item">
                    <div class="step-header">Group ${i + 1}: ${group.term || '1'}</div>
                    <div class="step-content">
                        <strong>Size:</strong> ${group.size} cells<br>
                        <strong>Cells:</strong> ${group.cells.join(', ')}<br>
                        <strong>Type:</strong> ${group.essential ? 'Essential' : 'Redundant'} prime implicant
                    </div>
                </div>
            `;
        });

        steps += `
            <div class="step-item">
                <div class="step-header">Final Result</div>
                <div class="step-content">
                    <strong>Expression:</strong> ${this.state.minExpression}<br>
                    <strong>Optimization:</strong> Reduced from ${optimization.minterms} minterms to ${optimization.groups} terms (${optimization.reduction}% reduction)
                </div>
            </div>
        `;

        content.innerHTML = steps;
        section.style.display = 'block';
    }

    generateHDL(type) {
        const container = document.getElementById('hdlCodeContainer');
        const expression = this.state.minExpression;
        
        if (!expression || expression === '0') {
            container.innerHTML = '<p class="instruction-text">No expression to generate. Please solve a K-Map first.</p>';
            return;
        }
        
        let code = '';
        const inputVars = this.state.variableNames.slice(0, this.state.numVariables);
        
        if (type === 'verilog') {
            code = this.generateVerilogCode(expression, inputVars);
        } else {
            code = this.generateVHDLCode(expression, inputVars);
        }
        
        container.innerHTML = `<div class="hdl-code">${code}</div>`;
    }

    generateVerilogCode(expression, inputVars) {
        const inputs = inputVars.join(', ');
        const verilogExpr = expression.replace(/'/g, '_n').replace(/\+/g, '|').replace(/([A-F])([A-F])/g, '$1 & $2');
        
        return `module boolean_function (
    input ${inputs},
    output Y
);

assign Y = ${verilogExpr};

endmodule

// Testbench
module tb_boolean_function;
    reg ${inputs};
    wire Y;
    
    boolean_function uut (${inputs}, Y);
    
    initial begin
        $dumpfile("boolean_function.vcd");
        $dumpvars(0, tb_boolean_function);
        
        // Test all combinations
        ${inputVars.map((v, i) => `${v} = 0;`).join(' ')}
        #10;
        
        // Add more test vectors here
        $finish;
    end
endmodule`;
    }

    generateVHDLCode(expression, inputVars) {
        const vhdlExpr = expression.replace(/'/g, '_n').replace(/\+/g, ' OR ').replace(/([A-F])([A-F])/g, '$1 AND $2');
        
        return `library IEEE;
use IEEE.STD_LOGIC_1164.ALL;

entity boolean_function is
    Port ( ${inputVars.map(v => `${v} : in STD_LOGIC`).join(';\n           ')};
           Y : out STD_LOGIC);
end boolean_function;

architecture Behavioral of boolean_function is
begin
    Y <= ${vhdlExpr};
end Behavioral;

-- Testbench
library IEEE;
use IEEE.STD_LOGIC_1164.ALL;

entity tb_boolean_function is
end tb_boolean_function;

architecture Behavioral of tb_boolean_function is
    component boolean_function
        Port ( ${inputVars.map(v => `${v} : in STD_LOGIC`).join(';\n               ')};
               Y : out STD_LOGIC);
    end component;
    
    signal ${inputVars.map(v => `${v}_s`).join(', ')}, Y_s : STD_LOGIC;
    
begin
    uut: boolean_function PORT MAP (
        ${inputVars.map(v => `${v} => ${v}_s`).join(',\n        ')},
        Y => Y_s
    );
    
    process
    begin
        ${inputVars.map(v => `${v}_s <= '0';`).join(' ')}
        wait for 10 ns;
        
        -- Add more test vectors here
        wait;
    end process;
end Behavioral;`;
    }

    renderPracticeExercises() {
        const container = document.getElementById('exerciseList');
        
        container.innerHTML = this.practiceExercises.map(exercise => `
            <div class="exercise-card" data-exercise="${exercise.id}">
                <div class="exercise-title">${exercise.title}</div>
                <div class="status status--info exercise-difficulty">${exercise.difficulty}</div>
                <div class="exercise-hint">${exercise.hint}</div>
            </div>
        `).join('');
        
        // Add click handlers
        container.addEventListener('click', (e) => {
            const card = e.target.closest('.exercise-card');
            if (card) {
                const exerciseId = card.dataset.exercise;
                this.loadExercise(exerciseId);
            }
        });
    }

    loadExercise(exerciseId) {
        const exercise = this.practiceExercises.find(ex => ex.id === exerciseId);
        if (!exercise) return;
        
        // Switch to K-Map mode first
        this.switchMode('kmap');
        
        // Update number of variables and names
        document.getElementById('numVariables').value = exercise.variables;
        this.state.numVariables = exercise.variables;
        this.state.variableNames = [...exercise.variable_names];
        
        // Update variable inputs
        const inputs = document.querySelectorAll('.var-input');
        inputs.forEach((input, i) => {
            if (i < exercise.variables) {
                input.value = exercise.variable_names[i];
                input.style.display = 'block';
            } else {
                input.style.display = 'none';
            }
        });
        
        // Clear and set up K-Map
        this.clearKMap();
        
        // Apply minterms
        exercise.minterms.forEach(m => {
            this.state.kmapValues[m] = '1';
        });
        
        exercise.dont_cares.forEach(m => {
            this.state.kmapValues[m] = 'X';
        });
        
        // Render
        this.renderKMap();
        this.renderTruthTable();
        
        // Switch to K-Map input method
        this.switchInputMethod('kmap');
        
        // Scroll to K-Map
        document.getElementById('kmapInputSection').scrollIntoView({ behavior: 'smooth' });
    }

    clearResults() {
        document.getElementById('resultsContainer').innerHTML = `
            <div class="result-placeholder">
                <p>Configure your K-Map above and click "Solve" to see the minimized expression.</p>
            </div>
        `;
        document.getElementById('analysisStats').innerHTML = '';
        document.getElementById('stepByStepSection').style.display = 'none';
        document.getElementById('hdlSection').style.display = 'none';
        
        // Clear group highlights
        document.querySelectorAll('.kmap-cell .group-overlay').forEach(el => el.remove());
    }
}

// Initialize the application
document.addEventListener('DOMContentLoaded', () => {
    new KMapSolver();
});