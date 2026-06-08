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
    scale = 0.1,  
    rotation = [0, 0, 0],
  cdacinfo,
  setSelectedBuilding,
}) {

  const server_disk_texture = new THREE.TextureLoader().load("/textures/ServerMaterial_albedo.jpeg");

      const server_disk_material = new THREE.MeshStandardMaterial({
        map: server_disk_texture,
        color: 0xffffff,
        roughness: 0.6,
        metalness: 0.0,
      });


  const console_texture = new THREE.TextureLoader().load("/textures/console.png");

      const console_material = new THREE.MeshStandardMaterial({
        map: console_texture,
        color: 0xffffff,
        roughness: 0.6,
        metalness: 0.0,
      });


  const servers_texture = new THREE.TextureLoader().load("/textures/servers.png");

      const servers_material = new THREE.MeshStandardMaterial({
        map: servers_texture,
        color: 0xffffff,
        roughness: 0.6,
        metalness: 0.0,
      });


   const rack_texture = new THREE.TextureLoader().load("/textures/rack.png");

      const rack_material = new THREE.MeshStandardMaterial({
        map: rack_texture,
        color: 0xffffff,
        roughness: 0.6,
        metalness: 0.0,
      });
       const poster_mseva_AppStore_texture = new THREE.TextureLoader().load("/textures/print_v4_page-0001.jpg");

      const poster_mseva_AppStore_material = new THREE.MeshStandardMaterial({
        map: poster_mseva_AppStore_texture,
        color: 0xffffff,
        roughness: 0.6,
        metalness: 0.0,
      });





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
  fbx.traverse((child) => {
  if (child.isMesh) {
//     console.log(child.name);
//     console.log(child.material);
//     console.log(child.material.emissive);
// console.log(child.material.emissiveIntensity);
//     child.material.emissive.set(0x000000);
// child.material.emissiveIntensity = 0;
//     console.log(child.material);
//     console.log(child.material.emissive);
// console.log(child.material.emissiveIntensity);
// console.log("_______________________________________________------------_________");

  }
  
});

// fbx.traverse((child) => {
//   if (child.isMesh && child.material) {
//     const materials = Array.isArray(child.material)
//       ? child.material
//       : [child.material];

//     materials.forEach((mat) => {
//       if (mat.color) {
//         mat.color.multiplyScalar(0.6); // 1.0 = original, 0.6 = dimmer
//       }
//     });
//   }
// });
// fbx.traverse((child) => {
//   if (child.isMesh) {
//     console.log(
//       child.name,
//       child.material?.map,
//       child.material?.lightMap,
//       child.material?.aoMap
//     );
//   }
// });
// scene.traverse((obj) => {
//   if (obj.isLight) {
//     console.log(obj.type, obj.name);
//   }
// });
let lightCount = 0;

fbx.traverse((child) => {
  if (child.isLight) {
    lightCount++;
   // console.log(child.name);
  }
});

console.log("Lights:", lightCount);

const lightsToRemove = [];

fbx.traverse((child) => {
  if (child.isLight) {
    lightsToRemove.push(child);
  }
});

lightsToRemove.forEach((light) => {
  light.removeFromParent();
 
});

let count = 0;

fbx.traverse((child) => {
  if (child.isLight) {
    count++;
  }
});

console.log("Remaining Lights:", count);
fbx.traverse((child) => {
  if (!child.isMesh) return;

  const matName = child.material?.name?.toLowerCase() || "";
  const meshName = child.name?.toLowerCase() || "";
console.log("before : "+meshName+" "+child.material.color?.getHexString());
  if (
   
    meshName.includes("glassblack") 
  ) {
    
    child.material = new THREE.MeshPhysicalMaterial({
      color: "black",
      transparent: true,
      opacity: 0.7,
      transmission: 1,
      roughness: 0.5,
      metalness: 0.5,
      ior: 1.5,
      thickness: 0.5,
    });
  }
   if (
    meshName.includes("glassblurgreen") 
  ) {
    
    child.material = new THREE.MeshPhysicalMaterial({
      color: "#99D5DD",
      transparent: true,
      opacity: 0.9,
      transmission: 1,
      roughness: 0.1,
      metalness: 0.1,
      ior: 1.5,
      thickness: 0.5,

      depthWrite: false,
  side: THREE.DoubleSide,
    });
  }
  if (meshName.includes("glassblack")) {
  child.renderOrder = 2;
}

if (meshName.includes("glassblurgreen")) {
  child.renderOrder = 1;
}

  console.log("after : "+meshName+" "+child.material.color?.getHexString());
});





//   fbx.traverse((child) => {
//   if (child.isMesh) {
//     console.log(child.geometry.attributes.color);
//   }
// });
// fbx.traverse((child) => {
//   if (child.isMesh) {
//     child.material = new THREE.MeshStandardMaterial({
//       color: "white"
//     });
//   }
// });


// fbx.traverse((child) => {
//   if (
//     child.isLight ||
//     child.type.includes("Light")
//   ) {
//     console.log("Light found:", child);
//   }
// });
// const lightsToRemove = [];

// fbx.traverse((child) => {
//   if (child.isLight) {
//     lightsToRemove.push(child);
//   }
// });

// lightsToRemove.forEach((light) => {
//   if (light.parent) {
//     light.parent.remove(light);
//   }
// });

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
      if (!child.isMesh || !child.material) return;
         if (child.isMesh && child.name === "Server2_13") {
      // child.visible = false;
      child.material = console_material;


    }
if (child.isMesh && child.name === "Server2_14") {
      // child.visible = false;
      child.material = servers_material;


    }
    if (child.isMesh && child.name === "Server2_15") {
      // child.visible = false;
      

      child.material = rack_material;


    }




      if (child.isMesh && child.name === "Server3_13") {
      // child.visible = false;
      child.material = console_material;


    }
if (child.isMesh && child.name === "Server3_14") {
      // child.visible = false;
   child.material = servers_material;


    }
    if (child.isMesh && child.name === "Server3_15") {
      // child.visible = false;
      
      child.material = rack_material;


    }





      if (child.isMesh && child.name === "Server1_13") {
      // child.visible = false;
      child.material = console_material;


    }
if (child.isMesh && child.name === "Server1_14") {
      // child.visible = false;
      child.material = servers_material;


    }
    if (child.isMesh && child.name === "Server1_15") {
      // child.visible = false;
      

      child.material = rack_material;


    }




      if (child.isMesh && child.name === "Server4_13") {
      // child.visible = false;
      child.material = console_material;


    }
if (child.isMesh && child.name === "Server4_14") {
      // child.visible = false;
     child.material = servers_material;


    }
    if (child.isMesh && child.name === "Server4_15") {
      // child.visible = false;
     

      child.material = rack_material;


    }




 if (child.isMesh && (child.name === "Server1_21" || child.name === "Server1_22" || child.name === "Server1_23" || child.name === "Server1_24" || child.name === "Server1_25")) {
      // child.visible = false;
      

      child.material = server_disk_material;


    }








    
  if (child.isMesh && (child.name === "Server2_21" || child.name === "Server2_22" || child.name === "Server2_23" || child.name === "Server2_24" || child.name === "Server2_25")) {
      // child.visible = false;
      

      child.material = server_disk_material;


    }





 if (child.isMesh && (child.name === "Server3_21" || child.name === "Server3_22" || child.name === "Server3_23" || child.name === "Server3_24" || child.name === "Server3_25")) {
      // child.visible = false;
      

      child.material = server_disk_material;


    }




 if (child.isMesh && (child.name === "Server4_21" || child.name === "Server4_22" || child.name === "Server4_23" || child.name === "Server4_24" || child.name === "Server4_25")) {
      // child.visible = false;
      

      child.material = server_disk_material;


    }


    if (child.isMesh && child.name === "poster_mseva_AppStore") {
      // child.visible = false;
   child.material = poster_mseva_AppStore_material;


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

//   console.log("Clicked Object:", clickedObject);
//   console.log(
//   "Clicked Local:",
//   e.object.position
// );

const worldPos = new THREE.Vector3();

e.object.getWorldPosition(worldPos);

// console.log(
//   "Clicked World:",
//   worldPos
// );

const box = new THREE.Box3().setFromObject(
  e.object
);

const center = new THREE.Vector3();

box.getCenter(center);

// console.log(
//   "Bounding Box Center:",
//   center
// );

  const serverObjects = [
    "Server1",
   
  ];
  const serverObjects1 = [
    
    "Server2",
    
  ];
    const serverObjects2 = [
    
    "Server3",
    
  ];

  if (clickedObject.includes("Server1")) {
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
if (clickedObject.includes("Server2")) {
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
  if (clickedObject.includes("Server3")) {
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
    // console.log("LIGHT CLICKED:", clickedObject);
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
// console.log("lightStates:", lightStates);
// console.log("lightPositions:", lightPositions);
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
      rotation={rotation}
      scale={scale}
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

// console.log(
//   "LIGHT POSITION:",
//   name,
//   pos
// );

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