/**
 * BITLAB — Half Adder Simulator
 * Implements single-bit binary half adder logic, input validation,
 * dynamic truth table generation, and SVG circuit visualization.
 */

// Array storing the four valid 2-bit input combinations
const INPUT_COMBINATIONS = [
    { A: 0, B: 0 },
    { A: 0, B: 1 },
    { A: 1, B: 0 },
    { A: 1, B: 1 }
];

// Simulator state
const simulatorState = {
    inputA: 0,
    inputB: 0,
    calculatedA: 0,
    calculatedB: 0,
    sum: 0,
    carry: 0
};

/**
 * Computes the Half Adder outputs for two single-bit binary inputs.
 * @param {number} A - First binary input (0 or 1)
 * @param {number} B - Second binary input (0 or 1)
 * @returns {{ sum: number, carry: number }} Calculated Sum and Carry bits
 */
function halfAdder(A, B) {
    return {
        sum: A ^ B,
        carry: A & B
    };
}

/**
 * Validates that a given input is strictly a binary digit (0 or 1).
 * @param {*} value - Value to validate
 * @returns {boolean} True if value is 0 or 1, otherwise false
 */
function validateBinaryInput(value) {
    return typeof value === "number" && (value === 0 || value === 1);
}

/**
 * Toggles a binary input (0 <-> 1) and updates its button UI.
 * Outputs are not updated until the user clicks Calculate.
 * @param {"A" | "B"} channel - Which input channel to toggle
 */
function toggleInput(channel) {
    if (channel === "A") {
        simulatorState.inputA = simulatorState.inputA === 0 ? 1 : 0;
    } else if (channel === "B") {
        simulatorState.inputB = simulatorState.inputB === 0 ? 1 : 0;
    }

    updateInputTogglesUI();
    setStatusMessage(
        "Inputs set to A = " + simulatorState.inputA + ", B = " + simulatorState.inputB + " — click Calculate to update outputs.",
        "pending"
    );
}

/**
 * Runs input validation, executes halfAdder(A, B), and updates outputs,
 * the SVG logic circuit diagram, and the active truth table row.
 */
function calculateHalfAdder() {
    const a = simulatorState.inputA;
    const b = simulatorState.inputB;

    // Validate both inputs before running logic calculation
    if (!validateBinaryInput(a) || !validateBinaryInput(b)) {
        setStatusMessage("Invalid input detected. Inputs A and B must be binary (0 or 1).", "pending");
        return;
    }

    const result = halfAdder(a, b);

    simulatorState.calculatedA = a;
    simulatorState.calculatedB = b;
    simulatorState.sum = result.sum;
    simulatorState.carry = result.carry;

    updateOutputsUI();
    updateCircuitDiagram(a, b, result.sum, result.carry);
    highlightTruthTableRow(a, b);

    setStatusMessage(
        "Calculated: A = " + a + ", B = " + b + " → Sum = " + result.sum + ", Carry = " + result.carry,
        "calculated"
    );
}

/**
 * Resets all simulator inputs, outputs, circuit highlights, and truth table selection to 0.
 */
function resetSimulator() {
    simulatorState.inputA = 0;
    simulatorState.inputB = 0;
    simulatorState.calculatedA = 0;
    simulatorState.calculatedB = 0;

    const resetResult = halfAdder(0, 0);
    simulatorState.sum = resetResult.sum;
    simulatorState.carry = resetResult.carry;

    updateInputTogglesUI();
    updateOutputsUI();
    updateCircuitDiagram(0, 0, resetResult.sum, resetResult.carry);
    highlightTruthTableRow(0, 0);

    setStatusMessage("Simulator reset: A = 0, B = 0 → Sum = 0, Carry = 0", "idle");
}

/**
 * Updates the toggle buttons for Input A and Input B to match simulatorState.
 */
function updateInputTogglesUI() {
    const toggleA = document.getElementById("toggle-a");
    const toggleB = document.getElementById("toggle-b");
    const valueA = document.getElementById("value-a");
    const valueB = document.getElementById("value-b");

    const isAHigh = simulatorState.inputA === 1;
    const isBHigh = simulatorState.inputB === 1;

    toggleA.classList.toggle("is-on", isAHigh);
    toggleA.setAttribute("aria-pressed", String(isAHigh));
    valueA.textContent = String(simulatorState.inputA);

    toggleB.classList.toggle("is-on", isBHigh);
    toggleB.setAttribute("aria-pressed", String(isBHigh));
    valueB.textContent = String(simulatorState.inputB);
}

/**
 * Updates the Sum and Carry output readout panels.
 */
function updateOutputsUI() {
    const sumBox = document.getElementById("sum-box");
    const carryBox = document.getElementById("carry-box");
    const sumValue = document.getElementById("sum-value");
    const carryValue = document.getElementById("carry-value");

    const isSumHigh = simulatorState.sum === 1;
    const isCarryHigh = simulatorState.carry === 1;

    sumBox.classList.toggle("is-high", isSumHigh);
    carryBox.classList.toggle("is-high", isCarryHigh);

    sumValue.textContent = String(simulatorState.sum);
    carryValue.textContent = String(simulatorState.carry);
}

/**
 * Updates the SVG logic circuit diagram wires, gate states, and node readouts.
 * @param {number} a - Input A bit (0 or 1)
 * @param {number} b - Input B bit (0 or 1)
 * @param {number} sum - Sum output bit (0 or 1)
 * @param {number} carry - Carry output bit (0 or 1)
 */
function updateCircuitDiagram(a, b, sum, carry) {
    const wireGroupA = document.getElementById("wire-group-a");
    const wireGroupB = document.getElementById("wire-group-b");
    const wireSum = document.getElementById("wire-sum");
    const wireCarry = document.getElementById("wire-carry");
    const gateXor = document.getElementById("gate-xor");
    const gateAnd = document.getElementById("gate-and");

    const svgBitA = document.getElementById("svg-bit-a");
    const svgBitB = document.getElementById("svg-bit-b");
    const svgBitSum = document.getElementById("svg-bit-sum");
    const svgBitCarry = document.getElementById("svg-bit-carry");
    const svgSumBox = document.getElementById("svg-sum-box");
    const svgCarryBox = document.getElementById("svg-carry-box");

    // Input wire highlights
    wireGroupA.classList.toggle("is-high", a === 1);
    wireGroupB.classList.toggle("is-high", b === 1);

    // Output wire & gate highlights
    wireSum.classList.toggle("is-cyan", sum === 1);
    gateXor.classList.toggle("is-cyan", sum === 1);

    wireCarry.classList.toggle("is-orange", carry === 1);
    gateAnd.classList.toggle("is-orange", carry === 1);

    // SVG text digits & node border colors
    svgBitA.textContent = String(a);
    svgBitA.setAttribute("fill", a === 1 ? "#22D3EE" : "#E6EDF7");

    svgBitB.textContent = String(b);
    svgBitB.setAttribute("fill", b === 1 ? "#22D3EE" : "#E6EDF7");

    svgBitSum.textContent = String(sum);
    svgBitSum.setAttribute("fill", sum === 1 ? "#22D3EE" : "#E6EDF7");
    svgSumBox.setAttribute("stroke", sum === 1 ? "#22D3EE" : "#283E62");

    svgBitCarry.textContent = String(carry);
    svgBitCarry.setAttribute("fill", carry === 1 ? "#FB923C" : "#E6EDF7");
    svgCarryBox.setAttribute("stroke", carry === 1 ? "#FB923C" : "#283E62");
}

/**
 * Generates the Truth Table rows using INPUT_COMBINATIONS array and a for loop.
 */
function renderTruthTable() {
    const tbody = document.getElementById("truth-table-body");
    tbody.innerHTML = "";

    for (let i = 0; i < INPUT_COMBINATIONS.length; i++) {
        const combo = INPUT_COMBINATIONS[i];
        const result = halfAdder(combo.A, combo.B);

        const row = document.createElement("tr");
        row.dataset.a = String(combo.A);
        row.dataset.b = String(combo.B);

        const cellA = document.createElement("td");
        cellA.textContent = String(combo.A);

        const cellB = document.createElement("td");
        cellB.textContent = String(combo.B);

        const cellSum = document.createElement("td");
        cellSum.className = "col-sum";
        cellSum.textContent = String(result.sum);

        const cellCarry = document.createElement("td");
        cellCarry.className = "col-carry";
        cellCarry.textContent = String(result.carry);

        row.appendChild(cellA);
        row.appendChild(cellB);
        row.appendChild(cellSum);
        row.appendChild(cellCarry);

        tbody.appendChild(row);
    }
}

/**
 * Highlights the truth table row matching the currently calculated A and B values.
 * @param {number} activeA - Active Input A (0 or 1)
 * @param {number} activeB - Active Input B (0 or 1)
 */
function highlightTruthTableRow(activeA, activeB) {
    const rows = document.querySelectorAll("#truth-table-body tr");

    for (let i = 0; i < rows.length; i++) {
        const row = rows[i];
        const rowA = Number(row.dataset.a);
        const rowB = Number(row.dataset.b);
        const isMatch = rowA === activeA && rowB === activeB;

        row.classList.toggle("is-active-row", isMatch);
    }
}

/**
 * Updates the status readout below the simulator action buttons.
 * @param {string} message - Status text to display
 * @param {"idle" | "pending" | "calculated"} mode - Visual state
 */
function setStatusMessage(message, mode) {
    const statusEl = document.getElementById("status-message");
    statusEl.textContent = message;
    statusEl.classList.remove("is-pending", "is-calculated");

    if (mode === "pending") {
        statusEl.classList.add("is-pending");
    } else if (mode === "calculated") {
        statusEl.classList.add("is-calculated");
    }
}

/**
 * Updates the active navigation link based on scroll position.
 */
function initScrollSpy() {
    const sections = document.querySelectorAll("main .section");
    const navLinks = document.querySelectorAll(".nav-link");

    window.addEventListener("scroll", function () {
        let currentId = "home";
        const scrollPosition = window.scrollY + 140;

        for (let i = 0; i < sections.length; i++) {
            const section = sections[i];
            if (scrollPosition >= section.offsetTop) {
                currentId = section.id;
            }
        }

        for (let j = 0; j < navLinks.length; j++) {
            const link = navLinks[j];
            link.classList.toggle("active", link.dataset.section === currentId);
        }
    });
}

/**
 * Initializes event listeners and renders initial UI state on page load.
 */
function initApp() {
    renderTruthTable();
    resetSimulator();
    initScrollSpy();

    document.getElementById("toggle-a").addEventListener("click", function () {
        toggleInput("A");
    });

    document.getElementById("toggle-b").addEventListener("click", function () {
        toggleInput("B");
    });

    document.getElementById("calculate-btn").addEventListener("click", calculateHalfAdder);
    document.getElementById("reset-btn").addEventListener("click", resetSimulator);
}

document.addEventListener("DOMContentLoaded", initApp);
