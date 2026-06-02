import React, { useState } from "react";
import { useFBX, Html } from "@react-three/drei";
export default function ClickableCube() {
  const [clicked, setClicked] = useState(false);

  return (
    <mesh
      position={[0, 0, 0]}
      onClick={() => setClicked(!clicked)}
    >
      <boxGeometry args={[2, 2, 2]} />
      <meshStandardMaterial color={clicked ? "hotpink" : "orange"} />

      {clicked && (
        <Html position={[0, 1.5, 0]}>
          <div
            style={{
              background: "white",
              padding: "10px",
              borderRadius: "8px",
              width: "200px",
              color: "black",
              fontSize: "14px",
            }}
          >
            <h3>Cube Information</h3>
            <p>This is a digital twin cube.</p>
            <p>Status: Active</p>
            <p>ID: DT-001</p>
          </div>
        </Html>
      )}
    </mesh>
  );
}