import { useGLTF } from "@react-three/drei";
import { useEffect } from "react";
import * as THREE from "three";

function BigTerrain(props) {
  const { scene } = useGLTF(
    "/models/cityterrain.glb"
  );

 useEffect(() => {
  scene.traverse((child) => {
    if (child.isMesh) {

      if (child.name === "Mesh201_FrontColor_0" || child.name ==="Mesh201_M_0135_DarkGray_0") {
        child.visible = false;
        return;
      }

      if (Array.isArray(child.material)) {
        child.material.forEach((mat) => {
          mat.side = THREE.DoubleSide;
          mat.transparent = false;
          mat.opacity = 1;
          mat.needsUpdate = true;
        });
      } else if (child.material) {
        child.material.side = THREE.DoubleSide;
        child.material.transparent = false;
        child.material.opacity = 1;
        child.material.needsUpdate = true;
      }
    }
  });
}, [scene]);
scene.traverse((child) => {
  if (child.isMesh) {
    // console.log(
    //   child.name,
    //   child.material.name,
    //   child.material.map
    // );
  }
});     
const handleClick = async (e) => {
  e.stopPropagation();

  const clickedObject = e.object.name;

  console.log("Clicked Object:", clickedObject);
  console.log(
  "Clicked Local:",
  e.object.position
);

};

  return (
  <primitive
    object={scene}
    onClick={handleClick}
    {...props}
  />
);
}

export default BigTerrain;