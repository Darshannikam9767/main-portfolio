import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { Environment, Float, Lightformer } from '@react-three/drei'
import { Planet } from './Planet'

const DPR = [1, 1.5]
const GL_CONFIG = {
  powerPreference: 'high-performance',
  antialias: true,
}
const CAMERA_CONFIG = {
  position: [0, 0, -10],
  fov: 17.5,
  near: 1,
  far: 20,
}
const MOBILE_POSITION = [0, 0.55, 0]
const DESKTOP_POSITION = [0, 0, 0]
const ENV_ROTATION = [Math.PI / 3, 4, 1]

/**
 * 3D Hero canvas. Pauses its WebGL render loop when scrolled off-screen.
 */
const HeroCanvas = ({ isMobile, isVisible }) => {
  return (
    <Canvas
      className="overflow-hidden"
      frameloop={isVisible ? 'always' : 'never'}
      dpr={DPR}
      gl={GL_CONFIG}
      camera={CAMERA_CONFIG}
    >
      <ambientLight intensity={0.5} />

      <Suspense fallback={null}>
        <group position={isMobile ? MOBILE_POSITION : DESKTOP_POSITION}>
          <Float speed={isMobile ? 0.4 : 0.5}>
            <Planet scale={isMobile ? 0.42 : 0.9} />
          </Float>
        </group>

        <Environment resolution={64}>
          <group rotation={ENV_ROTATION}>
            <Lightformer
              form="circle"
              intensity={2}
              position={[0, 5, -5]}
              scale={10}
            />
            <Lightformer
              form="circle"
              intensity={2}
              position={[0, 3, 1]}
              scale={10}
            />
            <Lightformer
              form="circle"
              intensity={2}
              position={[-5, -1, -1]}
              scale={10}
            />
            <Lightformer
              form="circle"
              intensity={2}
              position={[10, 1, 0]}
              scale={16}
            />
          </group>
        </Environment>
      </Suspense>
    </Canvas>
  )
}

export default HeroCanvas
