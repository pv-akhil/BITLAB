# BITLAB – Half Adder Simulator

**BITLAB – Half Adder Simulator** is a clean, interactive single-page web application designed for an academic combined assignment covering **Digital Fundamentals**, **Data Structure and Algorithm Design**, and **Software Engineering**.

---

## Project Objectives

1. **Digital Fundamentals**: Demonstrate single-bit binary addition using an **XOR** gate (`Sum = A ⊕ B`) and an **AND** gate (`Carry = A · B`), verified through a live schematic diagram and truth table.
2. **Data Structure & Algorithm Design**: Store the four binary input combinations in a structured array, iterate with loops to generate the truth table, validate binary inputs, and apply bitwise operations (`^` and `&`).
3. **Software Engineering**: Separate application code from UI/UX prototype documentation, organize modular JavaScript functions cleanly, and deliver a responsive, accessible interface without unnecessary dependencies.

---

## Folder Structure

```text
BITLAB-Half-Adder/
│
├── implementation/
│   ├── index.html          # Single-page web application (Home, Simulator, Truth Table, About)
│   ├── style.css           # Minimalist dark navy laboratory stylesheet
│   ├── script.js           # Half adder bitwise logic, validation, and DOM updates
│   └── assets/
│       └── bitlab-logo.svg # BITLAB vector brand mark and favicon
│
├── prototype/
│   ├── README.md                  # Prototype overview & Figma import instructions
│   ├── design-system.md           # Color palette, typography, buttons, inputs & spacing
│   ├── prototype-documentation.md # Prototype objective, screens, flow & comparison
│   ├── screens/                   # 1440×900 Figma-ready SVG screens (Home, Simulator, Truth Table)
│   └── assets/                    # Standalone prototype logo and half-adder schematic SVGs
│
└── README.md
```

---

## Technologies Used

- **HTML5** — Semantic structure for Home, Simulator, Truth Table, and About sections
- **CSS3** — Dark navy UI (`#070D1A`), cyan (`#22D3EE`) and soft orange (`#FB923C`) accents, CSS Grid/Flexbox, smooth state transitions
- **Vanilla JavaScript** — `halfAdder(A, B)` bitwise function, array-driven truth table generation, binary input validation, Calculate and Reset controls
- **Inline SVG** — Interactive logic gate schematic (`XOR` and `AND`) with dynamic signal path highlighting

---

## How to Run the Application

No server, package manager, or build step is required.

1. Open the `BITLAB-Half-Adder/implementation/` folder.
2. Double-click **`index.html`** (or right-click → **Open with** your preferred web browser).
3. Click **Start Simulation**, toggle **Input A** and **Input B** (`0` or `1`), and click **Calculate** to observe:
   - Updated **Sum** and **Carry** readouts
   - Live signal path colors on the SVG logic circuit diagram
   - Highlighted matching row in the **Truth Table**
4. Click **Reset** at any time to restore `A = 0, B = 0`.

---

## Prototype Folder Description

The `prototype/` directory contains **Figma-ready SVG application screens** and supporting documentation, kept completely separate from the coded application:

- **`prototype/screens/`**: Three standalone `1440 × 900` editable SVG screens (`01-home.svg`, `02-simulator.svg`, and `03-truth-table.svg`).
- **`prototype/assets/`**: Standalone vector logo (`logo.svg`) and half-adder circuit schematic (`half-adder-circuit.svg`).
- **`prototype/design-system.md`, `prototype/prototype-documentation.md`, `prototype/README.md`**: Design tokens, screen documentation, navigation flow, and step-by-step Figma import instructions.
