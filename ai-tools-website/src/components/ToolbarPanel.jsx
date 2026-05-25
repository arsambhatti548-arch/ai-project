import React from "react";

const shapes = [
  "rectangle",
  "circle",
  "triangle",
  "line",
  "diamond",
  "ellipse",
  "arrowRight",
  "arrowLeft",
  "cloud",
  "heart",
];

function ShapeIcon({ type }) {
  switch (type) {
    // RECTANGLE
    case "rectangle":
      return (
        <div
          style={{
            width: "12px",
            height: "9px",
            border: "1.5px solid black",
            background: "transparent",
          }}
        />
      );

    // CIRCLE
    case "circle":
      return (
        <div
          style={{
            width: "12px",
            height: "12px",
            border: "1.5px solid black",
            borderRadius: "50%",
            background: "transparent",
          }}
        />
      );

    // TRIANGLE
    case "triangle":
      return (
        <div
          style={{
            width: 0,
            height: 0,
            borderLeft: "6px solid transparent",
            borderRight: "6px solid transparent",
            borderBottom: "12px solid black",
            background: "transparent",
          }}
        />
      );

    // LINE
    case "line":
      return (
        <div
          style={{
            width: "14px",
            height: "1.5px",
            background: "black",
            transform: "rotate(-20deg)",
          }}
        />
      );

    // DIAMOND
    case "diamond":
      return (
        <div
          style={{
            width: "10px",
            height: "10px",
            border: "1.5px solid black",
            transform: "rotate(45deg)",
            background: "transparent",
          }}
        />
      );

    // ELLIPSE
    case "ellipse":
      return (
        <div
          style={{
            width: "14px",
            height: "9px",
            border: "1.5px solid black",
            borderRadius: "50%",
            background: "transparent",
          }}
        />
      );

    // ARROW RIGHT
    case "arrowRight":
      return (
        <div
          style={{
            fontSize: "12px",
            color: "black",
          }}
        >
          ➝
        </div>
      );

    // ARROW LEFT
    case "arrowLeft":
      return (
        <div
          style={{
            fontSize: "12px",
            color: "black",
          }}
        >
          ←
        </div>
      );

    // CLOUD
    case "cloud":
      return (
        <div
          style={{
            fontSize: "12px",
            color: "black",
          }}
        >
          ☁
        </div>
      );

    // HEART
    case "heart":
      return (
        <div
          style={{
            fontSize: "12px",
            color: "black",
          }}
        >
          ♡
        </div>
      );

    default:
      return null;
  }
}

function ToolbarPanel({
  tool,
  setTool,
  color,
  setColor,
  size,
  setSize,
  undo,
  redo,
  saveImage,
  zoomIn,
  zoomOut,
  pan,
}) {
  return (
    <div style={styles.toolbar}>

      {/* BRUSH */}
      <button
        onClick={() => setTool("brush")}
        style={
          tool === "brush"
            ? styles.activeBtn
            : styles.btn
        }
      >
        Brush
      </button>

      {/* ERASER */}
      <button
        onClick={() => setTool("eraser")}
        style={
          tool === "eraser"
            ? styles.activeBtn
            : styles.btn
        }
      >
        Eraser
      </button>

      {/* TEXT */}
      <button
        onClick={() => setTool("text")}
        style={
          tool === "text"
            ? styles.activeBtn
            : styles.btn
        }
      >
        Text
      </button>

      {/* SHAPES */}
      <div style={styles.shapesBox}>
        {shapes.map((shape) => (
          <button
            key={shape}
            onClick={() => setTool(shape)}
            style={
              tool === shape
                ? styles.activeShapeBtn
                : styles.shapeBtn
            }
          >
            <ShapeIcon type={shape} />
          </button>
        ))}
      </div>

      {/* COLOR */}
      <input
        type="color"
        value={color}
        onChange={(e) =>
          setColor(e.target.value)
        }
        style={styles.colorPicker}
      />

      {/* SIZE */}
      <input
        type="range"
        min={1}
        max={20}
        value={size}
        onChange={(e) =>
          setSize(Number(e.target.value))
        }
      />

      {/* UNDO */}
      <button
        onClick={undo}
        style={styles.btn}
      >
        Undo
      </button>

      {/* REDO */}
      <button
        onClick={redo}
        style={styles.btn}
      >
        Redo
      </button>

      {/* SAVE */}
      <button
        onClick={saveImage}
        style={styles.btn}
      >
        Save
      </button>

      {/* ZOOM */}
      <button
        onClick={zoomIn}
        style={styles.btn}
      >
        +
      </button>

      <button
        onClick={zoomOut}
        style={styles.btn}
      >
        -
      </button>

      {/* PAN */}
      <button
        onClick={() =>
          pan({ x: 10, y: 0 })
        }
        style={styles.btn}
      >
        ←
      </button>

      <button
        onClick={() =>
          pan({ x: -10, y: 0 })
        }
        style={styles.btn}
      >
        →
      </button>

    </div>
  );
}

const styles = {
  toolbar: {
    position: "fixed",
    top: "60px",
    left: 0,
    width: "100%",
    height: "80px",
    display: "flex",
    alignItems: "center",
    gap: "8px",
    padding: "0 10px",
    background: "#f8f8f8",
    boxShadow:
      "0 2px 5px rgba(0,0,0,0.1)",
    zIndex: 999,
    overflowX: "auto",
  },

  btn: {
    height: "32px",
    padding: "0 10px",
    border: "1px solid #bbb",
    background: "white",
    cursor: "pointer",
    borderRadius: "4px",
    fontSize: "12px",
  },

  activeBtn: {
    height: "32px",
    padding: "0 10px",
    border: "2px solid blue",
    background: "#dbeafe",
    cursor: "pointer",
    borderRadius: "4px",
    fontSize: "12px",
  },

  shapesBox: {
    width: "95px",
    height: "72px",
    overflowY: "scroll",
    overflowX: "hidden",
    display: "grid",
    gridTemplateColumns:
      "repeat(3, 1fr)",
    gap: "3px",
    padding: "3px",
    background: "white",
    border: "1px solid #ccc",
    borderRadius: "4px",
  },

  shapeBtn: {
    width: "24px",
    height: "24px",
    background: "white",
    border: "1px solid #bbb",
    cursor: "pointer",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: "3px",
    padding: 0,
  },

  activeShapeBtn: {
    width: "24px",
    height: "24px",
    background: "#dbeafe",
    border: "1.5px solid blue",
    cursor: "pointer",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: "3px",
    padding: 0,
  },

  colorPicker: {
    width: "38px",
    height: "32px",
    border: "none",
    background: "transparent",
    cursor: "pointer",
  },
};

export default ToolbarPanel;