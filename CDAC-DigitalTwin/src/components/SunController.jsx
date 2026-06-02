import { useFrame } from "@react-three/fiber";
import { Sky } from "@react-three/drei";
import { useState, useEffect } from "react";
import SunCalc from "suncalc";

export default function SunController() {
  const [sunPosition, setSunPosition] = useState([100, 20, 100]);

  useEffect(() => {
    const updateSun = () => {
      navigator.geolocation.getCurrentPosition((position) => {
        const { latitude, longitude } = position.coords;

        const sunPos = SunCalc.getPosition(
          new Date(),
          latitude,
          longitude
        );

        const distance = 500;

        const x = distance * Math.cos(sunPos.altitude) * Math.sin(sunPos.azimuth);
        const y = distance * Math.sin(sunPos.altitude);
        const z = distance * Math.cos(sunPos.altitude) * Math.cos(sunPos.azimuth);

        setSunPosition([x, y, z]);
      });
    };

    updateSun();

    const interval = setInterval(updateSun, 60000);

    return () => clearInterval(interval);
  }, []);

  return (
    <Sky
      distance={450000}
      sunPosition={sunPosition}
      inclination={0}
      azimuth={0.25}
    />
  );
}