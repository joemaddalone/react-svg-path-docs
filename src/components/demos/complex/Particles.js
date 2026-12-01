import React, { useState, useEffect, useRef } from "react";
import { CanvasPath, Square } from "react-svg-path";

const renderParticle = (part) => {
  return <Square key={part.id} cx={part.x} cy={part.y} size={part.radius * 2} rotate={part.rotation} />;
};

const Particles = ({
  width = 850,
  height = 120,
  maxParticles = 100,
  fill = "rebeccapurple",
  background = "#fff",
  shapes = ["square"],
  style,
  ...rest
}) => {
  const [parts, setParts] = useState([]);
  const nextId = useRef(0);
  const shapesRef = useRef(shapes);
  shapesRef.current = shapes;

  useEffect(() => {
    let frameId;

    const animate = () => {
      setParts((prev) => {
        const next = prev
          .map((part) => ({
            ...part,
            y: part.y + part.speed,
            rotation: part.rotation + part.spin,
          }))
          .filter((part) => part.y - part.radius < height);

        if (next.length < maxParticles) {
          const shape = "circle"

          next.push({
            id: nextId.current++,
            x: Math.random() * width,
            y: -20,
            speed: 0.5 + Math.random() * 1,
            radius: 2 + Math.random() * 8,
            rotation: Math.random() * 360,
            spin: (Math.random() - 0.5) * 4,
            shape,
          });
        }

        return next;
      });

      frameId = requestAnimationFrame(animate);
    };

    frameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frameId);
  }, [width, height, maxParticles]);

  return (
    <CanvasPath
      width={width}
      height={height}
      fill={fill}
      style={{ backgroundColor: background, ...style }}
      {...rest}
    >
      {parts.map(renderParticle)}
    </CanvasPath>
  );
};

export default Particles;
