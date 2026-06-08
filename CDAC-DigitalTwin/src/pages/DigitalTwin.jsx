import { useState } from 'react'
import reactLogo from '../assets/react.svg'
import viteLogo from '../assets/vite.svg'
import heroImg from '../assets/hero.png'
import '../App.css'
import { Canvas } from "@react-three/fiber";
import { OrbitControls,Html  } from "@react-three/drei";
import Cdac from "../components/Cdac";
import ClickableCube from '../components/ClickableCube'
import { EffectComposer, Bloom } from "@react-three/postprocessing";
import {  Sky } from "@react-three/drei";
import { Environment } from "@react-three/drei";
import SunController from "../components/SunController";
import WeatherClouds from "../components/WeatherClouds";
// import CameraController from "./components/CameraController";
import { CameraControls } from "@react-three/drei";
import { useRef } from "react";
import CameraDebugger from "../components/CameraDebugger";
import EditableSphere from "../components/EditableSphere";
import { useEffect } from 'react';
import BigTerrain from "../components/BigTerrain";
import WASDControls from "../components/WASDControls";



export default function DigitalTwin() {
  const [count, setCount] = useState(0)
const [selectedBuilding, setSelectedBuilding] = useState(null);
  const [cloudCoverage, setCloudCoverage] = useState(0);
//   const [cameraPosition, setCameraPosition] = useState([
//   50, 30, 50,
// ]);

const cameraControlsRef = useRef();
useEffect(() => {
 cameraControlsRef.current?.setLookAt(
      100, 40, 100, // camera position
      0, 0, 0,      // target
      true          // smooth transition
    )

}, []);
  return (
    <>
      

{/*       
     <div style={{ width: "100vw", height: "100vh" }}>
      <Canvas camera={{ position: [5, 5, 5] }}>
        <ambientLight intensity={1} />
        <directionalLight position={[5, 5, 5]} />

        <ClickableCube />

        <OrbitControls />
      </Canvas>
    </div> */}
    <span className="badge">
            CDAC Digital Twin Platform
          </span>

<div
  style={{
    width: "100%",
    height: "100vh",
    overflow: "hidden",
  }}
>
  <Canvas camera={{ position: [5, 5, 5] }} >
        <ambientLight intensity={2} />
        <directionalLight position={[10, 20, 10]} />
<EffectComposer>
  <Bloom
    intensity={0.09}
    luminanceThreshold={0.1}
    luminanceSmoothing={0.2}
  />
</EffectComposer>
<SunController />
<CameraDebugger
  cameraControlsRef={cameraControlsRef}
/>
<WASDControls
  cameraControlsRef={cameraControlsRef}
/>
   <WeatherClouds

            setCloudCoverage={setCloudCoverage}
          />
          {/* <WeatherClouds cloudCoverage={cloudCoverage} /> */}

  {/* Ground Platform */}
  <mesh
    rotation={[-Math.PI / 2, 0, 0]}
    position={[0, -0.5, 0]}
    receiveShadow
  >
    {/* <planeGeometry args={[500, 500]} /> */}
    <meshStandardMaterial color="#3a7d44" />
  </mesh>
  <gridHelper
  args={[500, 100, "#00ffff", "#555555"]}
  position={[0, 0.01, 0]}
/>
{/* <Environment preset="city" /> */}

  <BigTerrain
        position={[572, -4, -35]}
        scale={10}
        rotation={[
    // Math.PI / 4, // 45°,
    0,
    Math.PI / 4, // 45°
    // Math.PI / 6  // 30°
    0
  ]}
      />

{/* <EditableSphere /> */}
        <Cdac
          // modelPath="/models/building2.fbx"
          // modelPath="/models/C-DAC_Shawn.fbx"
          // modelPath="/models/cdac 1.fbx"
          modelPath="/models/cdac juhu Variant 3 13.fbx"
          // modelPath="/models/C-DAC_Shawn3.fbx"
          // modelPath="/models/cdac juhu Variant 1.fbx"
          // modelPath="/models/cdac juhu 4.fbx"
          position={[25, 0, 25]}
           scale={0.01} 
          // modelPath="/models/C-DAC_Shawn2.fbx"
          // modelPath="/models/building1.fbx"
          // modelPath="/models/serverRoom.fbx"
          // modelPath="/models/building.fbx"
          // position={[0, 2, 0]}
          //  scale={0.015}   // <-- model size
          //  scale={0.1}   // <-- model size
          // position={[0, 2, 16.5]}
          setSelectedBuilding={setSelectedBuilding}
          rotation={[0, Math.PI , 0]} // 180° Y-axis
          // rotation={[0, 0, 0]} // 90° Y-axis
          cdacinfo={{
            name: "CDAC Mumbai",
            id: "CDAC001",
            status: "Operational",
            description:
              "Main CDAC Digital Twin building used for monitoring and simulation.",
          }}
        />
{/* <CameraController
  targetPosition={cameraPosition}
/> */}
<CameraControls ref={cameraControlsRef} />
        {/* <OrbitControls
          /> */}
      </Canvas>
</div>

<div
  style={{
    position: "fixed",
    top: 70,
    left: 70,
    background: "rgba(0,0,0,0.7)",
    color: "white",
    padding: 10,
    borderRadius: 8,
  }}
>
  Cloud Cover: {cloudCoverage}%
</div>
{/* <div
  style={{
    position: "fixed",
    top: 20,
    right: 20,
    zIndex: 1000,
  }}
>
  <button
    onClick={() =>
      setCameraPosition([50, 30, 50])
    }
  >
    Overview
  </button>

  <button
    onClick={() =>
      setCameraPosition([10, 10, 20])
    }
  >
    Building 1
  </button>

  <button
    onClick={() =>
      setCameraPosition([-30, 15, 40])
    }
  >
    Building 2
  </button>
</div> */}
<div style={{
    position: "fixed",
    top: 70,
    right: 70,
    background: "rgba(0,0,0,0.7)",
    color: "white",
    padding: 10,
    borderRadius: 8,
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    zIndex: 1000,
  }}>
    <button
     style={{
    background: "transparent",
    color: "white",
    border: "1px solid white",
    padding: "8px 12px",
    borderRadius: "6px",
    cursor: "pointer",
  }}
  onClick={() =>
    cameraControlsRef.current?.setLookAt(
      100, 40, 100, // camera position
      0, 0, 0,      // target
      true          // smooth transition
    )
  }
>
  Overview
</button>
<button
 style={{
    background: "transparent",
    color: "white",
    border: "1px solid white",
    padding: "8px 12px",
    borderRadius: "6px",
    cursor: "pointer",
  }}
  onClick={() =>
    cameraControlsRef.current?.setLookAt(
      43.95,10.00,60.60,
      23.95,0.00,40.60,
      true
    )
  }
>
  Building
</button>
<button
 style={{
    background: "transparent",
    color: "white",
    border: "1px solid white",
    padding: "8px 12px",
    borderRadius: "6px",
    cursor: "pointer",
  }}
  onClick={() =>
    cameraControlsRef.current?.setLookAt(
      42.66,2.57,18.96,
      14.90,-2.18,29.31,
      true
    )
  }
>
  CDAC
</button>



<button
     style={{
    background: "transparent",
    color: "white",
    border: "1px solid white",
    padding: "8px 12px",
    borderRadius: "6px",
    cursor: "pointer",
  }}
  onClick={() =>
    cameraControlsRef.current?.setLookAt(
      22.20,1.86,18.91, // camera position
      -10.55,-10.56,51.55,      // target
      true          // smooth transition
    )
  }
//   {
//     "x": "-2.82",
//     "y": "-1.13",
//     "z": "-2.85"
// }
>
  Office Reception
</button>

<button
     style={{
    background: "transparent",
    color: "white",
    border: "1px solid white",
    padding: "8px 12px",
    borderRadius: "6px",
    cursor: "pointer",
  }}
  onClick={() =>
    cameraControlsRef.current?.setLookAt(
      20.50,3.00,3.29, // camera position
      -8.65,-25.83,-27.15,      // target
      true          // smooth transition
    )
  }
//   {
//     "x": "-2.82",
//     "y": "-1.13",
//     "z": "-2.85"
// }
>
  Server Room
</button>


<button
 style={{
    background: "transparent",
    color: "white",
    border: "1px solid white",
    padding: "8px 12px",
    borderRadius: "6px",
    cursor: "pointer",
  }}
  onClick={() =>
    cameraControlsRef.current?.setLookAt(
      9.35,4.99,58.15, // camera position
      49.25,-23.25,17.37,     // target
      true          // smooth transition
    )

  }
>
  Desk
</button>
<button
 style={{
    background: "transparent",
    color: "white",
    border: "1px solid white",
    padding: "8px 12px",
    borderRadius: "6px",
    cursor: "pointer",
  }}
  onClick={() =>
    cameraControlsRef.current?.setLookAt(
      9.70,5.10,63.75, // camera position
      49.60,-23.14,22.97,      // target
      true          // smooth transition
    )

  }
>
  Desk 2
</button>


<button
 style={{
    background: "transparent",
    color: "white",
    border: "1px solid white",
    padding: "8px 12px",
    borderRadius: "6px",
    cursor: "pointer",
  }}
  onClick={() =>
    cameraControlsRef.current?.setLookAt(
      4.27, 6.01, 71.77,
      44.17, -22.22, 30.99,
      true
    )
  }
>
  All Desk
</button>


  </div>

{/* <div
  style={{
    position: "fixed",
    top: 20,
    left: 20,
    background: "rgba(0,0,0,0.8)",
    color: "white",
    padding: "15px",
    borderRadius: "10px",
    zIndex: 1000,
    width: "250px",
  }}
>
  <div>Cloud Coverage: {cloudCoverage}%</div>

  <input
    type="range"
    min="0"
    max="100"
    value={cloudCoverage}
    onChange={(e) =>
      setCloudCoverage(Number(e.target.value))
    }
    style={{ width: "100%" }}
  />
</div> */}



      {/* {selectedBuilding && (
        <div className="info-panel">
          <button
            className="close-btn"
            onClick={() => setSelectedBuilding(null)}
          >
            ✕
          </button>

          <h2>{selectedBuilding.name}</h2>

          <p>
            <strong>ID:</strong> {selectedBuilding.id}
          </p>

          <p>
            <strong>Status:</strong> {selectedBuilding.status}
          </p>
          <p>
            <strong>Selected Object:</strong>{" "}
            {selectedBuilding.clickedObject}
          </p>
          <p>{selectedBuilding.description}</p>
        </div>
      )} */}



      {/* {selectedBuilding && (
  <div className="info-panel">
    <button
      className="close-btn"
      onClick={() => setSelectedBuilding(null)}
    >
      ✕
    </button>

    <h2>{selectedBuilding.name}</h2>

    <p>
      <strong>Object:</strong>
      {selectedBuilding.clickedObject}
    </p>

    {selectedBuilding.stats && (
      <>
        <h3>System Information</h3>

        <p>
          <strong>Hostname:</strong>
          {selectedBuilding.stats.hostname}
        </p>

        <p>
          <strong>OS:</strong>
          {selectedBuilding.stats.os}
        </p>

        <p>
          <strong>Platform:</strong>
          {selectedBuilding.stats.platform}
        </p>

        <h3>CPU</h3>

        <p>
          Usage:
          {selectedBuilding.stats.cpu.usage_percent}%
        </p>

        <p>
          Logical Cores:
          {selectedBuilding.stats.cpu.cores_logical}
        </p>

        <p>
          Physical Cores:
          {selectedBuilding.stats.cpu.cores_physical}
        </p>

        <p>
          Frequency:
          {selectedBuilding.stats.cpu.frequency_mhz} MHz
        </p>

        <h3>Memory</h3>

        <p>
          Used:
          {selectedBuilding.stats.memory.used_gb} GB
        </p>

        <p>
          Free:
          {selectedBuilding.stats.memory.free_gb} GB
        </p>

        <p>
          Usage:
          {selectedBuilding.stats.memory.usage_percent}%
        </p>

        <h3>Disk</h3>

        <p>
          Used:
          {selectedBuilding.stats.disk.used_gb} GB
        </p>

        <p>
          Free:
          {selectedBuilding.stats.disk.free_gb} GB
        </p>

        <p>
          Usage:
          {selectedBuilding.stats.disk.usage_percent}%
        </p>

        <h3>Network</h3>

        <p>
          Sent:
          {selectedBuilding.stats.network.bytes_sent}
        </p>

        <p>
          Received:
          {selectedBuilding.stats.network.bytes_received}
        </p>

        <h3>Uptime</h3>

        <p>
          {Math.floor(
            selectedBuilding.stats.uptime_seconds /
              3600
          )}{" "}
          hours
        </p>
      </>
    )}
  </div>
)} */}


{selectedBuilding && (
  <div className="info-panel">
    <button
      className="close-btn"
      onClick={() => setSelectedBuilding(null)}
    >
      ✕
    </button>
    {selectedBuilding.type === "light" && (
  <button
    onClick={() => {
      selectedBuilding.toggleLight();

      setSelectedBuilding((prev) => ({
        ...prev,
        lightOn: !prev.lightOn,
      }));
    }}
  >
    {selectedBuilding.lightOn
      ? "Turn OFF Light"
      : "Turn ON Light"}
  </button>
)}

    <h2 style={{
    color: "#0ded00",
  }}>{selectedBuilding.name}</h2>

    <p>
      <strong>ID:</strong> {selectedBuilding.id}
    </p>

    <p>
      <strong>Status:</strong> {selectedBuilding.status}
    </p>

    <p>
      <strong>Selected Object:</strong>{" "}
      {selectedBuilding.clickedObject}
    </p>

    {/* SERVER PANEL */}
    {selectedBuilding.type === "server" &&
      selectedBuilding.stats && (
        <>
          <hr />

          <h3>System Information</h3>

          <p>
            <strong>Hostname:</strong>{" "}
            {selectedBuilding.stats.hostname}
          </p>

          <p>
            <strong>OS:</strong>{" "}
            {selectedBuilding.stats.os}
          </p>

          <p>
            <strong>Platform:</strong>{" "}
            {selectedBuilding.stats.platform}
          </p>

          <h3>CPU</h3>

          <p>
            Usage:{" "}
            {selectedBuilding.stats.cpu.usage_percent}%
          </p>

          <p>
            Logical Cores:{" "}
            {selectedBuilding.stats.cpu.cores_logical}
          </p>

          <p>
            Physical Cores:{" "}
            {selectedBuilding.stats.cpu.cores_physical}
          </p>

          <p>
            Frequency:{" "}
            {selectedBuilding.stats.cpu.frequency_mhz} MHz
          </p>

          <h3>Memory</h3>

          <p>
            Used:{" "}
            {selectedBuilding.stats.memory.used_gb} GB
          </p>

          <p>
            Free:{" "}
            {selectedBuilding.stats.memory.free_gb} GB
          </p>

          <p>
            Usage:{" "}
            {selectedBuilding.stats.memory.usage_percent}%
          </p>

          <h3>Disk</h3>

          <p>
            Used:{" "}
            {selectedBuilding.stats.disk.used_gb} GB
          </p>

          <p>
            Free:{" "}
            {selectedBuilding.stats.disk.free_gb} GB
          </p>

          <p>
            Usage:{" "}
            {selectedBuilding.stats.disk.usage_percent}%
          </p>

          <h3>Network</h3>

          <p>
            Sent:{" "}
            {selectedBuilding.stats.network.bytes_sent}
          </p>

          <p>
            Received:{" "}
            {selectedBuilding.stats.network.bytes_received}
          </p>

          <h3>Uptime</h3>

          <p>
            {Math.floor(
              selectedBuilding.stats.uptime_seconds /
                3600
            )}{" "}
            hours
          </p>
        </>
      )}
      {selectedBuilding.type === "ac" &&
  selectedBuilding.acData && (
    <>
      <hr />

      <h3>Air Conditioner</h3>

      <p>
        <strong>Name:</strong>{" "}
        {selectedBuilding.acData.name}
      </p>

      <p>
        <strong>Status:</strong>{" "}
        {selectedBuilding.acData.status}
      </p>

      <p>
        <strong>Mode:</strong>{" "}
        {selectedBuilding.acData.mode}
      </p>

      <p>
        <strong>Room Temperature:</strong>{" "}
        {selectedBuilding.acData.room_temperature}°C
      </p>

      <p>
        <strong>Set Temperature:</strong>{" "}
        {selectedBuilding.acData.set_temperature}°C
      </p>

      <p>
        <strong>Humidity:</strong>{" "}
        {selectedBuilding.acData.humidity}%
      </p>

      <p>
        <strong>Fan Speed:</strong>{" "}
        {selectedBuilding.acData.fan_speed}
      </p>

      <p>
        <strong>Compressor:</strong>{" "}
        {selectedBuilding.acData.compressor}
      </p>

      <p>
        <strong>Power Usage:</strong>{" "}
        {selectedBuilding.acData.power_usage_kw} kW
      </p>

      <p>
        <strong>Energy Today:</strong>{" "}
        {selectedBuilding.acData.energy_today_kwh} kWh
      </p>

      <p>
        <strong>Filter Status:</strong>{" "}
        {selectedBuilding.acData.filter_status}
      </p>

      <p>
        <strong>Last Service:</strong>{" "}
        {selectedBuilding.acData.last_service_days_ago} days ago
      </p>

      <p>
        <strong>Health:</strong>{" "}
        <span
          style={{
            color:
              selectedBuilding.acData.health ===
              "Critical"
                ? "red"
                : "#0ded00",
            fontWeight: "bold",
          }}
        >
          {selectedBuilding.acData.health}
        </span>
      </p>

      <p>
        <strong>Alerts:</strong>{" "}
        {selectedBuilding.acData.alerts}
      </p>
    </>
)}

    {/* NORMAL BUILDING PANEL */}
   {selectedBuilding.type === "building" && (
  <p>{selectedBuilding.description}</p>
)}
  </div>
)}
    </>


  )
}


