// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
// import heroImg from './assets/hero.png'
// import './App.css'
// import { Canvas } from "@react-three/fiber";
// import { OrbitControls,Html  } from "@react-three/drei";
// import Cdac from "./components/Cdac";
// import ClickableCube from './components/ClickableCube'
// import { EffectComposer, Bloom } from "@react-three/postprocessing";
// import {  Sky } from "@react-three/drei";
// import { Environment } from "@react-three/drei";
// import SunController from "./components/SunController";
// import WeatherClouds from "./components/WeatherClouds";
// // import CameraController from "./components/CameraController";
// import { CameraControls } from "@react-three/drei";
// import { useRef } from "react";
// import CameraDebugger from "./components/CameraDebugger";
// import EditableSphere from "./components/EditableSphere";
// import { useEffect } from 'react';



// function App() {
//   const [count, setCount] = useState(0)
// const [selectedBuilding, setSelectedBuilding] = useState(null);
//   const [cloudCoverage, setCloudCoverage] = useState(0);
// //   const [cameraPosition, setCameraPosition] = useState([
// //   50, 30, 50,
// // ]);

// const cameraControlsRef = useRef();
// useEffect(() => {
//  cameraControlsRef.current?.setLookAt(
//       100, 40, 100, // camera position
//       0, 0, 0,      // target
//       true          // smooth transition
//     )

// }, []);
//   return (
//     <>
      

// {/*       
//      <div style={{ width: "100vw", height: "100vh" }}>
//       <Canvas camera={{ position: [5, 5, 5] }}>
//         <ambientLight intensity={1} />
//         <directionalLight position={[5, 5, 5]} />

//         <ClickableCube />

//         <OrbitControls />
//       </Canvas>
//     </div> */}

// <div style={{ width: "100vw", height: "100vh" }}>
//   <Canvas camera={{ position: [5, 5, 5] }} style={{ width: "100vw", height: "100vh" }}>
//         <ambientLight intensity={2} />
//         <directionalLight position={[10, 20, 10]} />
// {/* <EffectComposer>
//   <Bloom
//     intensity={0}
//     luminanceThreshold={0}
//     luminanceSmoothing={0}
//   />
// </EffectComposer> */}
// <SunController />
// <CameraDebugger />

//    <WeatherClouds

//             setCloudCoverage={setCloudCoverage}
//           />
//           {/* <WeatherClouds cloudCoverage={cloudCoverage} /> */}

//   {/* Ground Platform */}
//   <mesh
//     rotation={[-Math.PI / 2, 0, 0]}
//     position={[0, -0.5, 0]}
//     receiveShadow
//   >
//     <planeGeometry args={[500, 500]} />
//     <meshStandardMaterial color="#3a7d44" />
//   </mesh>
//   <gridHelper
//   args={[500, 100, "#00ffff", "#555555"]}
//   position={[0, 0.01, 0]}
// />
// {/* <Environment preset="city" /> */}



// {/* <EditableSphere /> */}
//         <Cdac
//           modelPath="/models/building.fbx"
//           position={[0, 2, 0]}
//           setSelectedBuilding={setSelectedBuilding}
//           cdacinfo={{
//             name: "CDAC Mumbai",
//             id: "CDAC001",
//             status: "Operational",
//             description:
//               "Main CDAC Digital Twin building used for monitoring and simulation.",
//           }}
//         />
// {/* <CameraController
//   targetPosition={cameraPosition}
// /> */}
// <CameraControls ref={cameraControlsRef} />
//         <OrbitControls
//           />
//       </Canvas>
// </div>

// <div
//   style={{
//     position: "fixed",
//     top: 20,
//     left: 20,
//     background: "rgba(0,0,0,0.7)",
//     color: "white",
//     padding: 10,
//     borderRadius: 8,
//   }}
// >
//   Cloud Cover: {cloudCoverage}%
// </div>
// {/* <div
//   style={{
//     position: "fixed",
//     top: 20,
//     right: 20,
//     zIndex: 1000,
//   }}
// >
//   <button
//     onClick={() =>
//       setCameraPosition([50, 30, 50])
//     }
//   >
//     Overview
//   </button>

//   <button
//     onClick={() =>
//       setCameraPosition([10, 10, 20])
//     }
//   >
//     Building 1
//   </button>

//   <button
//     onClick={() =>
//       setCameraPosition([-30, 15, 40])
//     }
//   >
//     Building 2
//   </button>
// </div> */}
// <button
//   onClick={() =>
//     cameraControlsRef.current?.setLookAt(
//       100, 40, 100, // camera position
//       0, 0, 0,      // target
//       true          // smooth transition
//     )
//   }
// >
//   Overview
// </button>
// <button
//   onClick={() =>
//     cameraControlsRef.current?.setLookAt(
//       -5.74, 4.05, 16.58, // camera position
//       0, 0, 0,      // target
//       true          // smooth transition
//     )

//   }
// >
//   Desk
// </button>
// <button
//   onClick={() =>
//     cameraControlsRef.current?.setLookAt(
//       -4.78, 4.03, 15.59, // camera position
//       0, 0, 0,      // target
//       true          // smooth transition
//     )

//   }
// >
//   Desk 2
// </button>
// <button
//   onClick={() =>
//     cameraControlsRef.current?.setLookAt(
//       20, 10, 20,
//       0, 0, 0,
//       true
//     )
//   }
// >
//   Building
// </button>
// <button
//   onClick={() =>
//     cameraControlsRef.current?.setLookAt(
//       -50, 25, 60,
//       10, 0, 10,
//       true
//     )
//   }
// >
//   CDAC
// </button>
// {/* <div
//   style={{
//     position: "fixed",
//     top: 20,
//     left: 20,
//     background: "rgba(0,0,0,0.8)",
//     color: "white",
//     padding: "15px",
//     borderRadius: "10px",
//     zIndex: 1000,
//     width: "250px",
//   }}
// >
//   <div>Cloud Coverage: {cloudCoverage}%</div>

//   <input
//     type="range"
//     min="0"
//     max="100"
//     value={cloudCoverage}
//     onChange={(e) =>
//       setCloudCoverage(Number(e.target.value))
//     }
//     style={{ width: "100%" }}
//   />
// </div> */}
//       {selectedBuilding && (
//         <div className="info-panel">
//           <button
//             className="close-btn"
//             onClick={() => setSelectedBuilding(null)}
//           >
//             ✕
//           </button>

//           <h2>{selectedBuilding.name}</h2>

//           <p>
//             <strong>ID:</strong> {selectedBuilding.id}
//           </p>

//           <p>
//             <strong>Status:</strong> {selectedBuilding.status}
//           </p>
//           <p>
//             <strong>Selected Object:</strong>{" "}
//             {selectedBuilding.clickedObject}
//           </p>
//           <p>{selectedBuilding.description}</p>
//         </div>
//       )}
//     </>


//   )
// }

// export default App


import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import Home from "./pages/Home";
import DigitalTwin from "./pages/DigitalTwin";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/digital-twin"
          element={<DigitalTwin />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;