import { useThree } from "@react-three/fiber";
import { useSpring } from "@react-spring/three";
import { useEffect } from "react";

export default function CameraController({
  targetPosition,
}) {
  const { camera } = useThree();

  const { x, y, z } = useSpring({
    x: targetPosition[0],
    y: targetPosition[1],
    z: targetPosition[2],
    config: {
      mass: 1,
      tension: 120,
      friction: 20,
    },
  });

  useEffect(() => {
    return x.onChange(() => {
      camera.position.set(
        x.get(),
        y.get(),
        z.get()
      );

      camera.lookAt(0, 0, 0);
    });
  }, [camera, x, y, z]);

  return null;
}