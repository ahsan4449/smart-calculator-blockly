// Initialize Blockly Workspace
const workspace = Blockly.inject("blocklyDiv", {
  toolbox: document.getElementById("toolbox"),
  scrollbars: true,
  trashcan: true
});


// -------------------
// Custom Blocks
// -------------------

Blockly.Blocks["input_number"] = {
  init() {
    this.appendDummyInput()
      .appendField("Number")
      .appendField(new Blockly.FieldNumber(0), "NUM");
    this.setOutput(true, "Number");
    this.setColour(180);
  }
};

Blockly.Blocks["arithmetic_op"] = {
  init() {
    this.appendValueInput("A").setCheck("Number");
    this.appendDummyInput()
      .appendField(new Blockly.FieldDropdown([
        ["+", "+"], ["-", "-"], ["×", "*"], ["÷", "/"]
      ]), "OP");
    this.appendValueInput("B").setCheck("Number");
    this.setOutput(true, "Number");
    this.setColour(210);
  }
};

Blockly.Blocks["power_block"] = {
  init() {
    this.appendValueInput("BASE").setCheck("Number")
      .appendField("Power");
    this.appendValueInput("EXP").setCheck("Number")
      .appendField("Exponent");
    this.setOutput(true, "Number");
    this.setColour(260);
  }
};

Blockly.Blocks["sqrt_block"] = {
  init() {
    this.appendValueInput("NUM").setCheck("Number")
      .appendField("Square Root");
    this.setOutput(true, "Number");
    this.setColour(120);
  }
};

Blockly.Blocks["percentage_block"] = {
  init() {
    this.appendValueInput("NUM").setCheck("Number")
      .appendField("Percentage of");
    this.appendValueInput("TOTAL").setCheck("Number");
    this.setOutput(true, "Number");
    this.setColour(90);
  }
};

Blockly.Blocks["log_result"] = {
  init() {
    this.appendValueInput("VAL")
      .setCheck("Number")
      .appendField("Log Result");
    this.setPreviousStatement(true);
    this.setColour(20);
  }
};


// -------------------
// JavaScript Generators (NEW API)
// -------------------

Blockly.JavaScript.forBlock["input_number"] = function (block, generator) {
  const num = Number(block.getFieldValue("NUM"));
  return [num, generator.ORDER_ATOMIC];
};

Blockly.JavaScript.forBlock["arithmetic_op"] = function (block, generator) {
  const a = generator.valueToCode(block, "A", generator.ORDER_NONE) || 0;
  const b = generator.valueToCode(block, "B", generator.ORDER_NONE) || 0;
  const op = block.getFieldValue("OP");
  return [`(${a} ${op} ${b})`, generator.ORDER_ATOMIC];
};

Blockly.JavaScript.forBlock["power_block"] = function (block, generator) {
  const base = generator.valueToCode(block, "BASE", generator.ORDER_NONE) || 0;
  const exp = generator.valueToCode(block, "EXP", generator.ORDER_NONE) || 0;
  return [`Math.pow(${base}, ${exp})`, generator.ORDER_ATOMIC];
};

Blockly.JavaScript.forBlock["sqrt_block"] = function (block, generator) {
  const num = generator.valueToCode(block, "NUM", generator.ORDER_NONE) || 0;
  return [`Math.sqrt(${num})`, generator.ORDER_ATOMIC];
};

Blockly.JavaScript.forBlock["percentage_block"] = function (block, generator) {
  const num = generator.valueToCode(block, "NUM", generator.ORDER_NONE) || 0;
  const total = generator.valueToCode(block, "TOTAL", generator.ORDER_NONE) || 0;
  return [`(${num} / 100) * ${total}`, generator.ORDER_ATOMIC];
};

Blockly.JavaScript.forBlock["log_result"] = function (block, generator) {
  const value = generator.valueToCode(block, "VAL", generator.ORDER_NONE) || 0;
  return `output(${value});\n`;
};


// -------------------
// Button Logic
// -------------------

const codeArea = document.getElementById("codeArea");
const outputArea = document.getElementById("outputArea");

document.getElementById("generateBtn").onclick = () => {
  if (workspace.getAllBlocks(false).length === 0) {
    alert("Workspace is empty!");
    return;
  }
  const code = Blockly.JavaScript.workspaceToCode(workspace);
  codeArea.textContent = code;
};

document.getElementById("runBtn").onclick = () => {
  try {
    outputArea.textContent = "";
    const code = Blockly.JavaScript.workspaceToCode(workspace);
    const runner = new Function("output", code);
    runner(msg => outputArea.textContent += msg + "\n");
  } catch (e) {
    outputArea.textContent = "❌ Error: " + e.message;
  }
};

document.getElementById("clearBtn").onclick = () => {
  workspace.clear();
  codeArea.textContent = "";
  outputArea.textContent = "Cleared!";
};
