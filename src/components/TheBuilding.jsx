import { Canvas } from '@react-three/fiber'
import { OrbitControls, Environment, Text } from '@react-three/drei'
import { useRef, useState } from 'react'

// Komponen untuk jendela yang berkedip
const Window = ({ position, color = "#ffd93d" }) => {
  const [intensity, setIntensity] = useState(0.5)
  
  // Animasi kedip setiap detik
  setInterval(() => {
    setIntensity(Math.random() * 0.8 + 0.2)
  }, 1000)
  
  return (
    <mesh position={position}>
      <boxGeometry args={[0.4, 0.4, 0.05]} />
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={intensity} />
    </mesh>
  )
}

// Komponen utama gedung
const Building = () => {
  return (
    <group>
      {/* Tanah / platform */}
      <mesh position={[0, -1.5, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[10, 10]} />
        <meshStandardMaterial color="#2c3e50" metalness={0.7} roughness={0.3} />
      </mesh>

      {/* Badan gedung utama */}
      <mesh position={[0, 0.5, 0]}>
        <boxGeometry args={[3, 2.5, 3]} />
        <meshStandardMaterial color="#4a90e2" metalness={0.8} roughness={0.2} />
      </mesh>

      {/* Detail garis horizontal */}
      {[-0.5, 0, 0.5, 1].map((y, i) => (
        <mesh key={i} position={[0, y, 1.51]}>
          <boxGeometry args={[3.1, 0.05, 0.1]} />
          <meshStandardMaterial color="#ffffff" metalness={0.9} />
        </mesh>
      ))}

      {/* Atap */}
      <mesh position={[0, 1.8, 0]}>
        <coneGeometry args={[2, 0.8, 4]} />
        <meshStandardMaterial color="#e74c3c" metalness={0.5} roughness={0.4} />
      </mesh>

      {/* Puncak atap */}
      <mesh position={[0, 2.2, 0]}>
        <sphereGeometry args={[0.15, 16, 16]} />
        <meshStandardMaterial color="#f1c40f" emissive="#f1c40f" emissiveIntensity={0.3} />
      </mesh>

      {/* Jendela-jendela */}
      <Window position={[-1, 0.5, 1.51]} />
      <Window position={[0, 0.5, 1.51]} />
      <Window position={[1, 0.5, 1.51]} />
      <Window position={[-1, 1, 1.51]} />
      <Window position={[0, 1, 1.51]} />
      <Window position={[1, 1, 1.51]} />

      {/* Pintu */}
      <mesh position={[0, -0.2, 1.51]}>
        <boxGeometry args={[0.8, 1.2, 0.1]} />
        <meshStandardMaterial color="#8b4513" />
      </mesh>
      
      {/* Gagang pintu */}
      <mesh position={[0.3, -0.2, 1.57]}>
        <sphereGeometry args={[0.05, 8, 8]} />
        <meshStandardMaterial color="#f1c40f" metalness={0.9} />
      </mesh>

      {/* Tiang samping kiri */}
      <mesh position={[-1.8, 0.8, -1.2]}>
        <cylinderGeometry args={[0.15, 0.2, 1.6, 8]} />
        <meshStandardMaterial color="#bdc3c7" metalness={0.7} />
      </mesh>

      {/* Tiang samping kanan */}
      <mesh position={[1.8, 0.8, -1.2]}>
        <cylinderGeometry args={[0.15, 0.2, 1.6, 8]} />
        <meshStandardMaterial color="#bdc3c7" metalness={0.7} />
      </mesh>
    </group>
  )
}

// Komponen teks nama (mengambang)
const FloatingText = () => {
  return (
    <group position={[0, 3.2, 0]}>
      <Text
        fontSize={0.4}
        color="#ffffff"
        anchorX="center"
        anchorY="middle"
        outlineWidth={0.02}
        outlineColor="#000000"
      >
        MY PORTFOLIO
      </Text>
    </group>
  )
}

const TheBuilding = () => {
  return (
    <>
      {/* Canvas utama 3D */}
      <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0 }}>
        <div style={{ width: '100%', height: '100%' }}>
          <Canvas camera={{ position: [6, 3.5, 6], fov: 45 }}>
            {/* Kontrol interaktif */}
            <OrbitControls 
              enableZoom={true}
              enablePan={true}
              zoomSpeed={1}
              rotateSpeed={1}
              target={[0, 1, 0]}
            />
            
            {/* Pencahayaan */}
            <ambientLight intensity={0.5} />
            <directionalLight 
              position={[5, 8, 3]} 
              intensity={1} 
              castShadow 
              shadow-mapSize={1024}
            />
            <pointLight position={[-2, 2, -2]} intensity={0.4} color="#4a90e2" />
            <pointLight position={[2, 1, 2]} intensity={0.3} color="#e74c3c" />
            
            {/* Komponen utama */}
            <Building />
            <FloatingText />
            
            {/* Lingkungan dengan skybox */}
            <Environment preset="sunset" background={false} />
          </Canvas>
        </div>
      </div>
      
      {/* Overlay UI teks */}
      <div style={{
        position: 'fixed',
        bottom: 20,
        left: 0,
        right: 0,
        textAlign: 'center',
        color: 'white',
        fontFamily: 'Arial, sans-serif',
        zIndex: 1,
        pointerEvents: 'none',
        textShadow: '1px 1px 2px black'
      }}>
        <h1>3D Building Portfolio</h1>
        <p>Drag untuk memutar | Scroll untuk zoom</p>
      </div>
    </>
  )
}

export default TheBuilding