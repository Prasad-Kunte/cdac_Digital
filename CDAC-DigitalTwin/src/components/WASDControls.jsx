import { useThree, useFrame } from "@react-three/fiber";
import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function WASDControls({
  cameraControlsRef,
}) {
  const { camera } = useThree();

  const keys = useRef({});

  useEffect(() => {
    const down = (e) => {
      keys.current[e.key.toLowerCase()] = true;
    };

    const up = (e) => {
      keys.current[e.key.toLowerCase()] = false;
    };

    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);

    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
    };
  }, []);

  useFrame((_, delta) => {
    if (!cameraControlsRef.current) return;

    const speed = 5 * delta;

    const forward = new THREE.Vector3();
    camera.getWorldDirection(forward);

    forward.y = 0;
    forward.normalize();

    const right = new THREE.Vector3();
    right.crossVectors(forward, camera.up).normalize();

    let move = new THREE.Vector3();

    if (keys.current.w) move.add(forward);
    if (keys.current.s) move.sub(forward);
    if (keys.current.d) move.add(right);
    if (keys.current.a) move.sub(right);

    if (move.length() > 0) {
      move.normalize().multiplyScalar(speed);

      const target =
        cameraControlsRef.current.getTarget(
          new THREE.Vector3()
        );

      cameraControlsRef.current.setLookAt(
        camera.position.x + move.x,
        camera.position.y,
        camera.position.z + move.z,

        target.x + move.x,
        target.y,
        target.z + move.z,

        false
      );
    }
  });

  return null;
}