import { useEffect, useRef } from 'react'
import * as THREE from 'three'

const objectPositions = [
  [-6, 4, -2],
  [6, 3, -4],
  [-4, -3, -1],
  [5, -5, -3],
  [-8, 1, -6],
  [8, -2, -5],
  [0, 6, -8],
  [-3, -6, -2],
  [9, 5, -7],
  [-7, -4, -5],
  [3, 8, -3],
  [-9, 2, -8],
  [4, -8, -6],
  [-5, 7, -9],
  [7, -7, -4],
  [-2, -9, -7],
  [10, 0, -10],
  [-10, -1, -9],
  [1, -5, -3],
  [6, 6, -6],
]

const cameraStops = [
  { x: 0, y: 0, z: 18, rotX: 0, rotY: 0 },
  { x: -3, y: 1, z: 14, rotX: 0.04, rotY: 0.15 },
  { x: 3, y: -1, z: 10, rotX: -0.04, rotY: -0.12 },
  { x: -2, y: 2, z: 7, rotX: 0.06, rotY: 0.1 },
  { x: 0, y: -1, z: 5, rotX: -0.02, rotY: 0 },
]

function getScrollProgress() {
  const scrollHeight = document.body.scrollHeight - window.innerHeight
  return scrollHeight > 0 ? window.scrollY / scrollHeight : 0
}

function lerpCamera(camera, progress) {
  const total = cameraStops.length - 1
  const segment = Math.min(Math.floor(progress * total), total - 1)
  const factor = progress * total - segment
  const from = cameraStops[segment]
  const to = cameraStops[segment + 1]

  camera.position.x = from.x + (to.x - from.x) * factor
  camera.position.y = from.y + (to.y - from.y) * factor
  camera.position.z = from.z + (to.z - from.z) * factor
  camera.rotation.x = from.rotX + (to.rotX - from.rotX) * factor
  camera.rotation.y = from.rotY + (to.rotY - from.rotY) * factor
}

export function ThreeScene() {
  const containerRef = useRef(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return undefined

    let width = window.innerWidth
    let height = window.innerHeight
    let scrollProgress = getScrollProgress()
    let targetScrollProgress = scrollProgress
    let mouseX = 0
    let mouseY = 0
    let frameId

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setSize(width, height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setClearColor(0x000000, 0)
    container.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    scene.fog = new THREE.FogExp2(0x080808, 0.028)

    const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 1000)
    camera.position.set(0, 0, 18)

    const ambientLight = new THREE.AmbientLight(0x111111, 1)
    const accentLight = new THREE.PointLight(0xc8ff00, 2, 60)
    const accentLight2 = new THREE.PointLight(0x00c8ff, 1.5, 50)
    const rimLight = new THREE.DirectionalLight(0xffffff, 0.15)

    accentLight.position.set(10, 10, 10)
    accentLight2.position.set(-10, -5, 5)
    rimLight.position.set(0, 10, -10)
    scene.add(ambientLight, accentLight, accentLight2, rimLight)

    const materials = [
      new THREE.MeshStandardMaterial({ color: 0x111111, metalness: 0.9, roughness: 0.2 }),
      new THREE.MeshStandardMaterial({
        color: 0x1a2200,
        metalness: 1,
        roughness: 0.1,
        emissive: 0x0d1100,
        emissiveIntensity: 0.3,
      }),
      new THREE.MeshStandardMaterial({
        color: 0x050505,
        metalness: 0.5,
        roughness: 0,
        transparent: true,
        opacity: 0.85,
      }),
      new THREE.MeshStandardMaterial({
        color: 0x001a22,
        metalness: 1,
        roughness: 0.1,
        emissive: 0x001422,
        emissiveIntensity: 0.4,
      }),
      new THREE.MeshBasicMaterial({ color: 0x1a1a1a, wireframe: true }),
    ]

    const geometries = [
      new THREE.IcosahedronGeometry(1.2, 0),
      new THREE.OctahedronGeometry(1.1, 0),
      new THREE.TetrahedronGeometry(1.3, 0),
      new THREE.BoxGeometry(1.5, 1.5, 1.5),
      new THREE.TorusGeometry(0.9, 0.3, 8, 6),
      new THREE.ConeGeometry(0.9, 1.8, 6),
      new THREE.IcosahedronGeometry(1.4, 1),
      new THREE.OctahedronGeometry(1.3, 1),
      new THREE.TorusGeometry(1.1, 0.2, 6, 8),
      new THREE.BoxGeometry(1.2, 1.2, 1.2),
      new THREE.ConeGeometry(0.7, 2, 4),
      new THREE.TetrahedronGeometry(1, 0),
    ]

    const meshes = objectPositions.map(([x, y, z], index) => {
      const mesh = new THREE.Mesh(
        geometries[index % geometries.length],
        materials[index % materials.length],
      )
      const scale = 0.5 + Math.random() * 1.2

      mesh.position.set(x, y, z)
      mesh.scale.setScalar(scale)
      mesh.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI)
      scene.add(mesh)

      return {
        mesh,
        baseX: x,
        baseY: y,
        baseZ: z,
        rotSpeedX: (Math.random() - 0.5) * 0.008,
        rotSpeedY: (Math.random() - 0.5) * 0.01,
        floatOffset: Math.random() * Math.PI * 2,
        floatSpeed: 0.3 + Math.random() * 0.4,
        floatAmp: 0.15 + Math.random() * 0.25,
      }
    })

    const particleCount = 600
    const particlePositions = new Float32Array(particleCount * 3)
    for (let index = 0; index < particleCount; index += 1) {
      particlePositions[index * 3] = (Math.random() - 0.5) * 40
      particlePositions[index * 3 + 1] = (Math.random() - 0.5) * 40
      particlePositions[index * 3 + 2] = (Math.random() - 0.5) * 20 - 5
    }

    const particleGeometry = new THREE.BufferGeometry()
    particleGeometry.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3))
    const particleMaterial = new THREE.PointsMaterial({
      color: 0x2a2a2a,
      size: 0.06,
      sizeAttenuation: true,
    })
    const particles = new THREE.Points(particleGeometry, particleMaterial)
    scene.add(particles)

    const gridLines = []
    for (let index = -10; index <= 10; index += 2) {
      gridLines.push(-20, -12, -18, 20, -12, -18)
      gridLines.push(index * 2, -12, -18, index * 2, 10, -18)
    }

    const gridGeometry = new THREE.BufferGeometry()
    gridGeometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(gridLines), 3))
    const gridMaterial = new THREE.LineBasicMaterial({
      color: 0x111111,
      transparent: true,
      opacity: 0.5,
    })
    const grid = new THREE.LineSegments(gridGeometry, gridMaterial)
    scene.add(grid)

    const clock = new THREE.Clock()

    const handleScroll = () => {
      targetScrollProgress = getScrollProgress()
    }

    const handleMouseMove = (event) => {
      mouseX = (event.clientX / window.innerWidth - 0.5) * 2
      mouseY = (event.clientY / window.innerHeight - 0.5) * 2
    }

    const handleResize = () => {
      width = window.innerWidth
      height = window.innerHeight
      camera.aspect = width / height
      camera.updateProjectionMatrix()
      renderer.setSize(width, height)
      handleScroll()
    }

    const animate = () => {
      frameId = requestAnimationFrame(animate)
      const elapsed = clock.getElapsedTime()

      scrollProgress += (targetScrollProgress - scrollProgress) * 0.06
      lerpCamera(camera, scrollProgress)

      camera.position.x += mouseX * 0.4
      camera.position.y -= mouseY * 0.3

      meshes.forEach((item) => {
        item.mesh.rotation.x += item.rotSpeedX
        item.mesh.rotation.y += item.rotSpeedY
        item.mesh.position.x = item.baseX
        item.mesh.position.y =
          item.baseY + Math.sin(elapsed * item.floatSpeed + item.floatOffset) * item.floatAmp
        item.mesh.position.z = item.baseZ + scrollProgress * 3
      })

      particles.rotation.y = elapsed * 0.015
      particles.rotation.x = elapsed * 0.007

      accentLight.intensity = 1.5 + Math.sin(elapsed * 1.2) * 0.5
      accentLight.position.x = Math.sin(elapsed * 0.3) * 12
      accentLight.position.y = Math.cos(elapsed * 0.2) * 8
      accentLight2.position.x = Math.cos(elapsed * 0.25) * 10
      accentLight2.position.z = Math.sin(elapsed * 0.4) * 8

      renderer.render(scene, camera)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('resize', handleResize)
    animate()

    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('resize', handleResize)
      cancelAnimationFrame(frameId)

      meshes.forEach(({ mesh }) => scene.remove(mesh))
      scene.remove(particles, grid)
      geometries.forEach((geometry) => geometry.dispose())
      materials.forEach((material) => material.dispose())
      particleGeometry.dispose()
      particleMaterial.dispose()
      gridGeometry.dispose()
      gridMaterial.dispose()
      renderer.dispose()
      renderer.domElement.remove()
    }
  }, [])

  return <div id="canvas-container" ref={containerRef} aria-hidden="true" />
}
