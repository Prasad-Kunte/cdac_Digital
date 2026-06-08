import { useFrame, useThree } from "@react-three/fiber";

export default function CameraDebugger({ cameraControlsRef }) {
  const { camera } = useThree();

  useFrame(() => {
    if (!cameraControlsRef?.current) return;

    const target = cameraControlsRef.current.getTarget();

    // console.log("Position:", {
    //   x: camera.position.x.toFixed(2),
    //   y: camera.position.y.toFixed(2),
    //   z: camera.position.z.toFixed(2),
    // });
    

    // console.log("Rotation:", {
    //   x: camera.rotation.x.toFixed(2),
    //   y: camera.rotation.y.toFixed(2),
    //   z: camera.rotation.z.toFixed(2),
    // });

    // console.log("Target:", {
    //   x: target.x.toFixed(2),
    //   y: target.y.toFixed(2),
    //   z: target.z.toFixed(2),
    // });

    // console.log("Position:"+camera.position.x.toFixed(2)+","+camera.position.y.toFixed(2)+","+camera.position.z.toFixed(2));
    // console.log("Target:"+target.x.toFixed(2)+","+target.y.toFixed(2)+","+target.z.toFixed(2));
  });

  return null;
}