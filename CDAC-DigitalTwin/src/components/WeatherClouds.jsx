import { useEffect, useState } from "react";
import { Clouds, Cloud } from "@react-three/drei";

export default function WeatherClouds() {
  const [cloudCoverage, setCloudCoverage] = useState(0);

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(async (position) => {
      const { latitude, longitude } = position.coords;

      const response = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=cloud_cover`
      );

      const data = await response.json();

      setCloudCoverage(data.current.cloud_cover);
    });
  }, []);

  const cloudCount = Math.max(
    1,
    Math.floor(cloudCoverage / 10)
  );

  return (
    <Clouds>
      {Array.from({ length: cloudCount }).map((_, i) => (
        <Cloud
          key={i}
          position={[
            (Math.random() - 0.5) * 300,
            60 + Math.random() * 50,
            (Math.random() - 0.5) * 300,
          ]}
          speed={0.1}
          opacity={0.2 + cloudCoverage / 150}
          width={20 + Math.random() * 30}
          depth={5 + Math.random() * 10}
        />
      ))}
      
    </Clouds>
  );
}
// import { useMemo } from "react";
// import { Clouds, Cloud } from "@react-three/drei";

// export default function WeatherClouds({ cloudCoverage }) {
//   const clouds = useMemo(() => {
//     return Array.from({ length: 150 }).map(() => ({
//       position: [
//         (Math.random() - 0.5) * 400,
//         50 + Math.random() * 30,
//         (Math.random() - 0.5) * 400,
//       ],
//       width: 20 + Math.random() * 60,
//     }));
//   }, []);

//   const visibleCount = Math.floor(
//     (cloudCoverage / 100) * clouds.length
//   );

//   return (
//     <>
//       <Clouds material={undefined}>
//         {clouds.slice(0, visibleCount).map((cloud, index) => (
//           <Cloud
//             key={index}
//             position={cloud.position}
//             width={cloud.width}
//             depth={20}
//             segments={30}
//             opacity={0.7}
//             speed={0.1}
//           />
//         ))}
//       </Clouds>

//       {/* Overcast layer */}
//       {cloudCoverage >= 80 && (
//         <Clouds material={undefined}>
//           <Cloud
//             position={[0, 65, 0]}
//             width={600}
//             depth={120}
//             segments={60}
//             opacity={(cloudCoverage - 75) / 25}
//             speed={0.02}
//           />
//         </Clouds>
//       )}
//     </>
//   );
// }