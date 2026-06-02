// import React, { useEffect } from "react";
// import { useFBX } from "@react-three/drei";
// import * as THREE from "three";

// export default function Cdac({
//   modelPath,
//   position = [0, 0, 0],
//   cdacinfo,
//   setSelectedBuilding,
// }) {
//   const fbx = useFBX(modelPath);

//  useEffect(() => {
//   fbx.traverse((child) => {
//     if (!child.isMesh || !child.material) return;

//   console.log(
//   child.name,
//   Array.isArray(child.material)
//     ? "MULTI MATERIAL"
//     : "SINGLE MATERIAL"
// ); 

//     if (child.name === "pCube2") {
//       if (Array.isArray(child.material)) {
//         child.material.forEach((mat) => {
//           if (mat?.color) {
//             mat.color.set("red");
//           }
//         });
//       } else {
//         if (child.material.color) {
//           child.material.color.set("blue");
//         }
//       }
//     }
//   });
// }, [fbx]);

//   return (
//     <primitive
//       object={fbx}
//       position={position}
//       scale={0.1}
//       onClick={(e) => {
//         e.stopPropagation();
//         setSelectedBuilding(cdacinfo);
//       }}
//     />
//   );
// }

// import React, { useEffect } from "react";
// import { useFBX } from "@react-three/drei";
// import * as THREE from "three";

// export default function Cdac({
//   modelPath,
//   position = [0, 0, 0],
//   cdacinfo,
//   setSelectedBuilding,
// }) {
//   const fbx = useFBX(modelPath);

//   useEffect(() => {
//     fbx.traverse((child) => {
//       if (!child.isMesh || !child.material) return;

//       child.userData.originalEmissive =
//         child.material.emissive?.clone() || new THREE.Color(0x000000);

//       child.userData.originalEmissiveIntensity =
//         child.material.emissiveIntensity || 0;
//     });
//   }, [fbx]);

//   const handlePointerOver = (e) => {
//     e.stopPropagation();

//     const mesh = e.object;

//     if (!mesh.material) return;

//     if (Array.isArray(mesh.material)) {
//       mesh.material.forEach((mat) => {
//         if (mat.emissive) {
//           mat.emissive.set("#00ffff");
//           mat.emissiveIntensity = 2;
//         }
//       });
//     } else {
//       if (mesh.material.emissive) {
//         mesh.material.emissive.set("#00ffff");
//         mesh.material.emissiveIntensity = 2;
//       }
//     }
//   };

//   const handlePointerOut = (e) => {
//     const mesh = e.object;

//     if (!mesh.material) return;

//     if (Array.isArray(mesh.material)) {
//       mesh.material.forEach((mat) => {
//         if (mat.emissive) {
//           mat.emissive.set("#000000");
//           mat.emissiveIntensity = 0;
//         }
//       });
//     } else {
//       if (mesh.material.emissive) {
//         mesh.material.emissive.set("#000000");
//         mesh.material.emissiveIntensity = 0;
//       }
//     }
//   };

//   return (
//     <primitive
//       object={fbx}
//       position={position}
//       scale={0.1}
//       onPointerOver={handlePointerOver}
//       onPointerOut={handlePointerOut}
//       onClick={(e) => {
//         e.stopPropagation();
//         setSelectedBuilding(cdacinfo);
//       }}
//     />
//   );
// }


import React, { useEffect, useState, useMemo } from "react";
import { useFBX } from "@react-three/drei";
import * as THREE from "three";

export default function Cdac({
  modelPath,
  position = [0, 0, 0],
  cdacinfo,
  setSelectedBuilding,
}) {
    const LIGHT_COLOR = "#ffffff";
    // const LIGHT_COLOR = "#00eeff";
  const fbx = useFBX(modelPath);
  const [lightStates, setLightStates] = useState({});
  const lightPositions = useMemo(() => {
  const positions = {};

  fbx.updateWorldMatrix(true, true);
//   fbx.traverse((child) => {
//   if (child.isMesh && child.material) {
//     if (Array.isArray(child.material)) {
//       child.material.forEach((mat) => {
//         mat.side = THREE.DoubleSide;
//         mat.transparent = false;
//         mat.opacity = 1;
//       });
//     } else {
//       child.material.side = THREE.DoubleSide;
//       child.material.transparent = false;
//       child.material.opacity = 1;
//     }
//   }
// });

  fbx.traverse((child) => {
    if (
      child.isMesh &&
      child.name.startsWith("Square_light")
    ) {
      const pos = new THREE.Vector3();

      child.getWorldPosition(pos);

      positions[child.name] = [
        pos.x,
        pos.y,
        pos.z,
      ];

    //   console.log(
    //     "WORLD POS",
    //     child.name,
    //     positions[child.name]
    //   );
    }
  });

  return positions;
}, [fbx]);

  useEffect(() => {
    fbx.traverse((child) => {
      if (!child.isMesh || !child.material) return;
         if (child.isMesh && child.name === "CubicleWall2499") {
      child.visible = false;
    }
      if (Array.isArray(child.material)) {
        child.material.forEach((mat) => {
          if (mat.color) {
            mat.userData.originalColor = mat.color.clone();
          }
        });
      } else {
        if (child.material.color) {
          child.material.userData.originalColor =
            child.material.color.clone();
        }
      }
    });
  }, [fbx]);

  useEffect(() => {
  fbx.traverse((child) => {
    if (
      child.isMesh &&
      (child.name.startsWith("Square_light")||child.name.startsWith("Roudn_Lights"))
    ) {
      const isOn = lightStates[child.name];

      if (!child.userData.lightMaterialCloned) {

  if (Array.isArray(child.material)) {
    child.material = child.material.map(mat =>
      mat?.clone ? mat.clone() : mat
    );
  } else if (child.material?.clone) {
    child.material = child.material.clone();
  }

  child.userData.lightMaterialCloned = true;
}

      if (isOn) {
  if (Array.isArray(child.material)) {
    child.material.forEach((mat) => {
      if (mat.color) mat.color.set(LIGHT_COLOR);

      if (mat.emissive) {
        mat.emissive.set(LIGHT_COLOR);
        mat.emissiveIntensity = 3;
      }

      mat.needsUpdate = true;
    });
  } else {
    if (child.material.color) {
      child.material.color.set(LIGHT_COLOR);
    }

    if (child.material.emissive) {
      child.material.emissive.set(LIGHT_COLOR);
      child.material.emissiveIntensity = 3;
    }

    child.material.needsUpdate = true;
  }
} else {
  if (Array.isArray(child.material)) {
    child.material.forEach((mat) => {
      if (mat.color) mat.color.set("#808080");

      if (mat.emissive) {
        mat.emissive.set("#000000");
        mat.emissiveIntensity = 0;
      }

      mat.needsUpdate = true;
    });
  } else {
    if (child.material.color) {
      child.material.color.set("#808080");
    }

    if (child.material.emissive) {
      child.material.emissive.set("#000000");
      child.material.emissiveIntensity = 0;
    }

    child.material.needsUpdate = true;
  }
}
    }
  });
}, [lightStates, fbx]);

//   const handlePointerOver = (e) => {
//     e.stopPropagation();

//     const mesh = e.object;

//     if (!mesh.isMesh || !mesh.material) return;

//     if (Array.isArray(mesh.material)) {
//       mesh.material.forEach((mat) => {
//         if (mat.color) {
//          // mat.color.set("#1900ff");               //<-------------onhover color change
//         }
//       });
//     } else {
//      // mesh.material.color.set("#1900ff");             //<-------------onhover color change
//     }

//     document.body.style.cursor = "pointer";
//   };

//   const handlePointerOut = (e) => {
//     const mesh = e.object;

//     if (!mesh.isMesh || !mesh.material) return;

//     if (Array.isArray(mesh.material)) {
//       mesh.material.forEach((mat) => {
//         if (mat.userData.originalColor) {
//           mat.color.copy(mat.userData.originalColor);
//         }
//       });
//     } else {
//       if (mesh.material.userData.originalColor) {
//         mesh.material.color.copy(
//           mesh.material.userData.originalColor
//         );
//       }
//     }

//     document.body.style.cursor = "default";
//   };


const handlePointerOver = (e) => {
  e.stopPropagation();

  const mesh = e.object;

  if (!mesh.isMesh || !mesh.material) return;

  if (!mesh.userData.materialCloned) {

    if (Array.isArray(mesh.material)) {

      mesh.material = mesh.material.map(mat => mat.clone());

    } else {

      mesh.material = mesh.material.clone();

    }

    mesh.userData.materialCloned = true;
  }

  if (Array.isArray(mesh.material)) {

    mesh.material.forEach(mat => {
      if (mat.color) {
        // mat.color.set("#1900ff");                    //<-------------onhover color change
      }
    });

  } else {

    // mesh.material.color.set("#1900ff");                    //<-------------onhover color change

  }

  document.body.style.cursor = "pointer";
};


const handlePointerOut = (e) => {

  const mesh = e.object;

  if (!mesh.isMesh || !mesh.material) return;

  if (Array.isArray(mesh.material)) {

    mesh.material.forEach(mat => {

      if (mat.userData.originalColor !== undefined) {
        mat.color.setHex(mat.userData.originalColor);
      }

    });

  } else {

    if (mesh.material.userData.originalColor !== undefined) {
      mesh.material.color.setHex(
        mesh.material.userData.originalColor
      );
    }

  }

  document.body.style.cursor = "default";
};




//   const handleClick = (e) => {
//     e.stopPropagation();

//     console.log("Clicked Object:", e.object.name);
// //e.object.visible = false;
// console.log(e.object.position);

//     setSelectedBuilding({
//       ...cdacinfo,
//       clickedObject: e.object.name,
//     });
//   };
//   const handleClick = async (e) => {
//   e.stopPropagation();

//   const clickedObject = e.object.name;

//   console.log("Clicked Object:", clickedObject);

//   if (clickedObject === "Server1") {
//     try {
//       const response = await fetch(
//         "http://localhost:5000/api/stats"
//       );

//       const data = await response.json();

//       console.log("System Stats:", data);

//       setSelectedBuilding({
//         ...cdacinfo,
//         clickedObject,
//         stats: data,
//       });
//     } catch (error) {
//       console.error(
//         "Failed to fetch stats:",
//         error
//       );
//     }
//   }
// };

// const handleClick = async (e) => {
//   e.stopPropagation();

//   const clickedObject = e.object.name;

//   console.log("Clicked Object:", clickedObject);
//   console.log("Position:", e.object.position);

//   // Default building info
//   const buildingData = {
//     ...cdacinfo,
//     clickedObject,
//   };

//   // Server-specific info
//   if (clickedObject === "Server1") {
//     try {
//       const response = await fetch("/api/stats");

//       const data = await response.json();

//       setSelectedBuilding({
//         ...buildingData,
//         type: "server",
//         stats: data,
//       });

//       return;
//     } catch (error) {
//       console.error("Failed to fetch stats:", error);
//     }
//   }

//   // Everything else
//   setSelectedBuilding({
//     ...buildingData,
//     type: "building",
//   });
// };

const handleClick = async (e) => {
  e.stopPropagation();

  const clickedObject = e.object.name;

  console.log("Clicked Object:", clickedObject);
  console.log(
  "Clicked Local:",
  e.object.position
);

const worldPos = new THREE.Vector3();

e.object.getWorldPosition(worldPos);

console.log(
  "Clicked World:",
  worldPos
);

const box = new THREE.Box3().setFromObject(
  e.object
);

const center = new THREE.Vector3();

box.getCenter(center);

console.log(
  "Bounding Box Center:",
  center
);

  const serverObjects = [
    "Server1",
   
  ];
  const serverObjects1 = [
    
    "Server2",
    
  ];
    const serverObjects2 = [
    
    "Server3",
    
  ];

  if (serverObjects.includes(clickedObject)) {
    try {
      const response = await fetch("http://localhost:5001/api/stats");

      const data = await response.json();

      setSelectedBuilding({
        ...cdacinfo,
        clickedObject,
        type: "server",
        stats: data,
      });

      return;
    } catch (error) {
      console.error("Failed to fetch stats:", error);
    }
  }
//   http://10.210.8.92:5000/api/stats      prasad main pc 
if (serverObjects1.includes(clickedObject)) {
    try {
      const response = await fetch("http://10.210.8.92:5000/api/stats");

      const data = await response.json();

      setSelectedBuilding({
        ...cdacinfo,
        clickedObject,
        type: "server",
        stats: data,
      });

      return;
    } catch (error) {
      console.error("Failed to fetch stats:", error);
    }
  }

//   http://10.210.8.35:5000/api/stats      aasawari pc
  if (serverObjects2.includes(clickedObject)) {
    try {
      const response = await fetch("http://10.210.8.35:5000/api/stats");

      const data = await response.json();

      setSelectedBuilding({
        ...cdacinfo,
        clickedObject,
        type: "server",
        stats: data,
      });

      return;
    } catch (error) {
      console.error("Failed to fetch stats:", error);
    }
  }

  const acObjects = [
  "Air_conditioner2",
  "Air_conditioner1"
];

if (acObjects.includes(clickedObject)) {
  try {
    const response = await fetch(
      "http://localhost:5001/api/ac"
    );

    const data = await response.json();

    console.log("AC Data:", data);

    setSelectedBuilding({
      ...cdacinfo,
      clickedObject,
      type: "ac",
      acData: data,
    });

    return;
  } catch (error) {
    console.error(
      "Failed to fetch AC data:",
      error
    );
  }
}

  if (clickedObject.startsWith("Square_light") || clickedObject.startsWith("Roudn_Lights")) {
    console.log("LIGHT CLICKED:", clickedObject);
  setSelectedBuilding({
    ...cdacinfo,
    clickedObject,
    type: "light",
    lightOn: lightStates[clickedObject] || false,
   toggleLight: () => {
  setLightStates((prev) => {
    const newState = {
      ...prev,
      [clickedObject]: !prev[clickedObject],
    };

    console.log("NEW LIGHT STATE", newState);

    return newState;
  });
},
  });
console.log("lightStates:", lightStates);
console.log("lightPositions:", lightPositions);
  return;
}

  setSelectedBuilding({
    ...cdacinfo,
    clickedObject,
    type: "building",
  });
};

return (
  <>
    <primitive
      object={fbx}
      position={position}
      scale={0.1}
      onPointerOver={handlePointerOver}
      onPointerOut={handlePointerOut}
      onClick={handleClick}
    />

   {Object.keys(lightStates).map((name) => {
  if (!lightStates[name]) return null;

  let targetMesh = null;

  fbx.traverse((child) => {
    if (child.name === name) {
      targetMesh = child;
    }
  });

  if (!targetMesh) return null;



const box = new THREE.Box3().setFromObject(
  targetMesh
);

const pos = new THREE.Vector3();

box.getCenter(pos);

console.log(
  "LIGHT POSITION:",
  name,
  pos
);

return (
  <group key={name}>
    <pointLight
      position={[pos.x, pos.y, pos.z]}
      intensity={5}
      distance={10}
      color={LIGHT_COLOR}
    />

    <mesh
      position={[pos.x, pos.y, pos.z]}
    >
      {/* <sphereGeometry args={[0.2, 16, 16]} /> */}
      <meshBasicMaterial color={LIGHT_COLOR} />
    </mesh>
  </group>
);
})}
  </>
);
}