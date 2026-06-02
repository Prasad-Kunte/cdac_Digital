import { useRef, useState, useEffect } from "react";
import { TransformControls } from "@react-three/drei";

export default function EditableSphere() {
  const sphereRef = useRef();
  const [selected, setSelected] = useState(false);
  const [mode, setMode] = useState("translate");

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "w") setMode("translate");
      if (e.key === "e") setMode("rotate");
      if (e.key === "r") setMode("scale");
    };

    window.addEventListener("keydown", handleKey);

    return () =>
      window.removeEventListener("keydown", handleKey);
  }, []);

  return (
    <>
      {selected && (
        <TransformControls
          object={sphereRef}
          mode={mode}
          onObjectChange={() => {
            console.log(
              "Position:",
              sphereRef.current.position
            );
          }}
        />
      )}

      <mesh
        ref={sphereRef}
        position={[0, 5, 0]}
        onClick={(e) => {
          e.stopPropagation();
          setSelected(true);
        }}
      >
        <sphereGeometry args={[2, 32, 32]} />
        <meshStandardMaterial color="orange" />
      </mesh>
    </>
  );
}