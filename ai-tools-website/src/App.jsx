import React, { useRef, useState, useEffect } from "react";
import Navbar from "./components/Navbar.jsx";
import ToolbarPanel from "./components/ToolbarPanel.jsx";

function App() {
  const canvasRef = useRef(null);

  // =========================
  // STATES
  // =========================
  const [tool, setTool] = useState("brush");

  const [color, setColor] =
    useState("#000000");

  const [size, setSize] =
    useState(4);

  const [objects, setObjects] =
    useState([]);

  const [redoStack, setRedoStack] =
    useState([]);

  const [drawing, setDrawing] =
    useState(false);

  const [selectedIndex, setSelectedIndex] =
    useState(null);

  const [resizing, setResizing] =
    useState(false);

  const [activeHandle, setActiveHandle] =
    useState(null);

  // =========================
  // SHAPES
  // =========================
  const shapeTools = [
    "rectangle",
    "roundedRectangle",
    "circle",
    "ellipse",
    "triangle",
    "diamond",
    "line",
    "curve",
    "arrowRight",
    "arrowLeft",
    "star",
    "cloud",
    "heart",
  ];

  // =========================
  // DRAW
  // =========================
  const draw = () => {
    const canvas = canvasRef.current;

    if (!canvas) return;

    const ctx =
      canvas.getContext("2d");

    ctx.clearRect(
      0,
      0,
      canvas.width,
      canvas.height
    );

    ctx.fillStyle = "white";

    ctx.fillRect(
      0,
      0,
      canvas.width,
      canvas.height
    );

    objects.forEach((obj, index) => {

      // NORMALIZE
      const rx =
        obj.width < 0
          ? obj.x + obj.width
          : obj.x;

      const ry =
        obj.height < 0
          ? obj.y + obj.height
          : obj.y;

      const rw =
        Math.abs(obj.width);

      const rh =
        Math.abs(obj.height);

      ctx.beginPath();

      ctx.strokeStyle =
        obj.color;

      ctx.lineWidth =
        obj.size;

      // =====================
      // PATH
      // =====================
      if (obj.type === "path") {
        obj.points.forEach(
          (p, i) => {
            if (i === 0) {
              ctx.moveTo(
                p.x,
                p.y
              );
            } else {
              ctx.lineTo(
                p.x,
                p.y
              );
            }
          }
        );

        ctx.stroke();
      }

      // =====================
      // RECTANGLE
      // =====================
      else if (
        obj.type ===
        "rectangle"
      ) {
        ctx.strokeRect(
          rx,
          ry,
          rw,
          rh
        );
      }

      // =====================
      // ROUNDED RECTANGLE
      // =====================
      else if (
        obj.type ===
        "roundedRectangle"
      ) {
        ctx.roundRect(
          rx,
          ry,
          rw,
          rh,
          15
        );

        ctx.stroke();
      }

      // =====================
      // CIRCLE
      // =====================
      else if (
        obj.type === "circle"
      ) {
        ctx.ellipse(
          rx + rw / 2,
          ry + rh / 2,
          rw / 2,
          rh / 2,
          0,
          0,
          Math.PI * 2
        );

        ctx.stroke();
      }

      // =====================
      // ELLIPSE
      // =====================
      else if (
        obj.type === "ellipse"
      ) {
        ctx.ellipse(
          rx + rw / 2,
          ry + rh / 2,
          rw / 2,
          rh / 3,
          0,
          0,
          Math.PI * 2
        );

        ctx.stroke();
      }

      // =====================
      // TRIANGLE
      // =====================
      else if (
        obj.type ===
        "triangle"
      ) {
        ctx.moveTo(
          rx + rw / 2,
          ry
        );

        ctx.lineTo(
          rx,
          ry + rh
        );

        ctx.lineTo(
          rx + rw,
          ry + rh
        );

        ctx.closePath();

        ctx.stroke();
      }

      // =====================
      // DIAMOND
      // =====================
      else if (
        obj.type ===
        "diamond"
      ) {
        ctx.moveTo(
          rx + rw / 2,
          ry
        );

        ctx.lineTo(
          rx + rw,
          ry + rh / 2
        );

        ctx.lineTo(
          rx + rw / 2,
          ry + rh
        );

        ctx.lineTo(
          rx,
          ry + rh / 2
        );

        ctx.closePath();

        ctx.stroke();
      }

      // =====================
      // LINE
      // =====================
      else if (
        obj.type === "line"
      ) {
        ctx.moveTo(rx, ry);

        ctx.lineTo(
          rx + rw,
          ry + rh
        );

        ctx.stroke();
      }

      // =====================
      // CURVE
      // =====================
      else if (
        obj.type === "curve"
      ) {
        ctx.moveTo(rx, ry);

        ctx.quadraticCurveTo(
          rx + rw / 2,
          ry - rh,
          rx + rw,
          ry + rh
        );

        ctx.stroke();
      }

      // =====================
      // ARROW RIGHT
      // =====================
      else if (
        obj.type ===
        "arrowRight"
      ) {
        ctx.moveTo(
          rx,
          ry + rh / 2
        );

        ctx.lineTo(
          rx + rw,
          ry + rh / 2
        );

        ctx.lineTo(
          rx + rw - 20,
          ry + rh / 2 - 15
        );

        ctx.moveTo(
          rx + rw,
          ry + rh / 2
        );

        ctx.lineTo(
          rx + rw - 20,
          ry + rh / 2 + 15
        );

        ctx.stroke();
      }

      // =====================
      // ARROW LEFT
      // =====================
      else if (
        obj.type ===
        "arrowLeft"
      ) {
        ctx.moveTo(
          rx + rw,
          ry + rh / 2
        );

        ctx.lineTo(
          rx,
          ry + rh / 2
        );

        ctx.lineTo(
          rx + 20,
          ry + rh / 2 - 15
        );

        ctx.moveTo(
          rx,
          ry + rh / 2
        );

        ctx.lineTo(
          rx + 20,
          ry + rh / 2 + 15
        );

        ctx.stroke();
      }

      // =====================
      // STAR
      // =====================
      else if (
        obj.type === "star"
      ) {
        const cx =
          rx + rw / 2;

        const cy =
          ry + rh / 2;

        const spikes = 5;

        const outerRadius =
          rw / 2;

        const innerRadius =
          rw / 4;

        let rot =
          Math.PI / 2 * 3;

        let step =
          Math.PI / spikes;

        ctx.moveTo(
          cx,
          cy - outerRadius
        );

        for (
          let i = 0;
          i < spikes;
          i++
        ) {
          ctx.lineTo(
            cx +
              Math.cos(rot) *
                outerRadius,
            cy +
              Math.sin(rot) *
                outerRadius
          );

          rot += step;

          ctx.lineTo(
            cx +
              Math.cos(rot) *
                innerRadius,
            cy +
              Math.sin(rot) *
                innerRadius
          );

          rot += step;
        }

        ctx.closePath();

        ctx.stroke();
      }

      // =====================
      // CLOUD
      // =====================
      else if (
        obj.type === "cloud"
      ) {
        ctx.arc(
          rx + 30,
          ry + 40,
          25,
          Math.PI * 0.5,
          Math.PI * 1.5
        );

        ctx.arc(
          rx + 60,
          ry + 25,
          30,
          Math.PI,
          Math.PI * 1.85
        );

        ctx.arc(
          rx + 95,
          ry + 40,
          25,
          Math.PI * 1.37,
          Math.PI * 0.37
        );

        ctx.stroke();
      }

      // =====================
      // HEART
      // =====================
      else if (
        obj.type === "heart"
      ) {
        ctx.moveTo(
          rx + rw / 2,
          ry + rh
        );

        ctx.bezierCurveTo(
          rx + rw,
          ry + rh / 2,
          rx + rw,
          ry,
          rx + rw / 2,
          ry + rh / 3
        );

        ctx.bezierCurveTo(
          rx,
          ry,
          rx,
          ry + rh / 2,
          rx + rw / 2,
          ry + rh
        );

        ctx.stroke();
      }

      // =====================
      // SELECTION
      // =====================
      if (
        selectedIndex === index
      ) {
        ctx.setLineDash([
          5,
          5,
        ]);

        ctx.strokeStyle =
          "blue";

        ctx.strokeRect(
          rx - 5,
          ry - 5,
          rw + 10,
          rh + 10
        );

        ctx.setLineDash([]);

        // HANDLES
        const handles = [
          {
            x: rx - 5,
            y: ry - 5,
          },
          {
            x:
              rx + rw - 5,
            y: ry - 5,
          },
          {
            x: rx - 5,
            y:
              ry + rh - 5,
          },
          {
            x:
              rx + rw - 5,
            y:
              ry + rh - 5,
          },
        ];

        handles.forEach(
          (h) => {
            ctx.fillStyle =
              "white";

            ctx.strokeStyle =
              "blue";

            ctx.fillRect(
              h.x,
              h.y,
              10,
              10
            );

            ctx.strokeRect(
              h.x,
              h.y,
              10,
              10
            );
          }
        );
      }
    });
  };

  // REDRAW
  useEffect(() => {
    draw();
  }, [objects, selectedIndex]);

  // =========================
  // MOUSE DOWN
  // =========================
  const handleDown = (e) => {
    setDrawing(true);

    const rect =
      canvasRef.current.getBoundingClientRect();

    const x =
      e.clientX - rect.left;

    const y =
      e.clientY - rect.top;

    // SELECT OBJECT
    for (
      let i =
        objects.length - 1;
      i >= 0;
      i--
    ) {
      const obj =
        objects[i];

      const handles = [
        {
          name: "tl",
          x: obj.x - 5,
          y: obj.y - 5,
        },
        {
          name: "tr",
          x:
            obj.x +
            obj.width -
            5,
          y: obj.y - 5,
        },
        {
          name: "bl",
          x: obj.x - 5,
          y:
            obj.y +
            obj.height -
            5,
        },
        {
          name: "br",
          x:
            obj.x +
            obj.width -
            5,
          y:
            obj.y +
            obj.height -
            5,
        },
      ];

      for (const h of handles) {
        if (
          x >= h.x &&
          x <= h.x + 10 &&
          y >= h.y &&
          y <= h.y + 10
        ) {
          setSelectedIndex(i);

          setResizing(true);

          setActiveHandle(
            h.name
          );

          return;
        }
      }

      if (
        x >= obj.x &&
        x <=
          obj.x +
            obj.width &&
        y >= obj.y &&
        y <=
          obj.y +
            obj.height
      ) {
        setSelectedIndex(i);

        return;
      }
    }

    setSelectedIndex(null);

    // SHAPES
    if (
      shapeTools.includes(
        tool
      )
    ) {
      setObjects((prev) => [
        ...prev,
        {
          type: tool,
          x,
          y,
          width: 0,
          height: 0,
          color,
          size,
        },
      ]);

      return;
    }

    // BRUSH
    setObjects((prev) => [
      ...prev,
      {
        type: "path",
        points: [{ x, y }],
        color,
        size,
      },
    ]);
  };

  // =========================
  // MOUSE MOVE
  // =========================
  const handleMove = (e) => {
    if (!drawing) return;

    const rect =
      canvasRef.current.getBoundingClientRect();

    const x =
      e.clientX - rect.left;

    const y =
      e.clientY - rect.top;

    // RESIZE
    if (
      resizing &&
      selectedIndex !== null
    ) {
      setObjects((old) => {
        const copy = [...old];

        const obj =
          copy[selectedIndex];

        if (
          activeHandle ===
          "br"
        ) {
          obj.width =
            x - obj.x;

          obj.height =
            y - obj.y;
        }

        if (
          activeHandle ===
          "tr"
        ) {
          obj.width =
            x - obj.x;

          obj.height +=
            obj.y - y;

          obj.y = y;
        }

        if (
          activeHandle ===
          "bl"
        ) {
          obj.width +=
            obj.x - x;

          obj.x = x;

          obj.height =
            y - obj.y;
        }

        if (
          activeHandle ===
          "tl"
        ) {
          obj.width +=
            obj.x - x;

          obj.height +=
            obj.y - y;

          obj.x = x;

          obj.y = y;
        }

        return copy;
      });

      return;
    }

    // SHAPES
    if (
      shapeTools.includes(
        tool
      )
    ) {
      setObjects((old) => {
        const copy = [...old];

        const last =
          copy[
            copy.length - 1
          ];

        last.width =
          x - last.x;

        last.height =
          y - last.y;

        return copy;
      });

      return;
    }

    // BRUSH
    setObjects((old) => {
      const copy = [...old];

      const last =
        copy[
          copy.length - 1
        ];

      last.points.push({
        x,
        y,
      });

      return copy;
    });
  };

  // =========================
  // MOUSE UP
  // =========================
  const handleUp = () => {
    setDrawing(false);

    setResizing(false);

    setActiveHandle(null);
  };

  // =========================
  // UNDO
  // =========================
  const undo = () => {
    if (!objects.length)
      return;

    const copy = [
      ...objects,
    ];

    const removed =
      copy.pop();

    setObjects(copy);

    setRedoStack((r) => [
      ...r,
      removed,
    ]);
  };

  // =========================
  // REDO
  // =========================
  const redo = () => {
    if (
      !redoStack.length
    )
      return;

    const copy = [
      ...redoStack,
    ];

    const item =
      copy.pop();

    setObjects((prev) => [
      ...prev,
      item,
    ]);

    setRedoStack(copy);
  };

  return (
    <div>
      <Navbar />

      <ToolbarPanel
        tool={tool}
        setTool={setTool}
        color={color}
        setColor={setColor}
        size={size}
        setSize={setSize}
        undo={undo}
        redo={redo}
      />

      <div
        style={{
          marginTop: "120px",
        }}
      >
        <canvas
          ref={canvasRef}
          width={1200}
          height={700}
          onMouseDown={
            handleDown
          }
          onMouseMove={
            handleMove
          }
          onMouseUp={
            handleUp
          }
          style={{
            background:
              "white",
            border:
              "1px solid #ccc",
          }}
        />
      </div>
    </div>
  );
}

export default App;