<template>
  <div ref="containerRef" class="hologram-container w-full h-full min-h-[320px]" />
</template>

<script setup lang="ts">
import { useTemplateRef, onMounted, onBeforeUnmount } from 'vue'
import * as THREE from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'

const containerRef = useTemplateRef<HTMLDivElement>('containerRef')

let renderer: THREE.WebGLRenderer | null = null
let scene: THREE.Scene | null = null
let camera: THREE.PerspectiveCamera | null = null
let controls: OrbitControls | null = null
let animationId: number | null = null

function initScene() {
  const { clientWidth, clientHeight } = containerRef.value!
  scene = new THREE.Scene()

  camera = new THREE.PerspectiveCamera(40, clientWidth / (clientHeight || 1), 0.1, 100)
  camera.position.set(0, 0.5, 8)
  camera.lookAt(0, 0, 0)

  renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true })
  renderer.setSize(clientWidth, clientHeight)
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  renderer.setClearColor(0x000000, 0)
  containerRef.value!.appendChild(renderer.domElement)
  renderer.domElement.style.transform = 'translateX(-24px)'
}

function initControls() {
  controls = new OrbitControls(camera!, renderer!.domElement)
  controls.enableDamping = true
  controls.dampingFactor = 0.08
  controls.autoRotate = true
  controls.autoRotateSpeed = 0.6
  controls.minDistance = 4
  controls.maxDistance = 16
  controls.maxPolarAngle = Math.PI / 1.3
  controls.target.set(0, 0, 0)
}

function initLights() {
  scene!.add(new THREE.AmbientLight(0x404080, 0.8))
  const keyLight = new THREE.DirectionalLight(0x8888ff, 2.5)
  keyLight.position.set(5, 5, 5)
  scene!.add(keyLight)
  const rimLight = new THREE.DirectionalLight(0xff88cc, 2)
  rimLight.position.set(-5, -2, -3)
  scene!.add(rimLight)
  const fillLight = new THREE.DirectionalLight(0x88ccff, 1)
  fillLight.position.set(0, 3, 0)
  scene!.add(fillLight)
}

function loadModel() {
  new GLTFLoader().load(
    '/models/hologram/scene.gltf',
    (gltf) => {
      const model = gltf.scene
      const box = new THREE.Box3().setFromObject(model)
      const center = box.getCenter(new THREE.Vector3())
      const size = box.getSize(new THREE.Vector3())
      const maxDim = Math.max(size.x, size.y, size.z)
      const targetScale = 6 / maxDim
      model.scale.setScalar(targetScale)
      model.position.set(
        -center.x * targetScale,
        -center.y * targetScale,
        -center.z * targetScale
      )
      scene!.add(model)
      controls!.target.copy(model.position)
    },
    undefined,
    (err) => console.error('Hologram 模型加载失败:', err)
  )
}

function startRenderLoop() {
  function animate() {
    animationId = requestAnimationFrame(animate)
    controls?.update()
    renderer!.render(scene!, camera!)
  }
  animate()
}

function onResize() {
  if (!containerRef.value || !renderer || !camera) return
  const { clientWidth, clientHeight } = containerRef.value
  if (clientWidth === 0 || clientHeight === 0) return
  renderer.setSize(clientWidth, clientHeight)
  camera.aspect = clientWidth / clientHeight
  camera.updateProjectionMatrix()
}

function dispose() {
  if (animationId !== null) cancelAnimationFrame(animationId)
  window.removeEventListener('resize', onResize)
  controls?.dispose()
  renderer?.dispose()
  if (renderer && containerRef.value) {
    containerRef.value.removeChild(renderer.domElement)
  }
}

onMounted(() => {
  if (!containerRef.value) return
  initScene()
  initControls()
  initLights()
  loadModel()
  startRenderLoop()
  window.addEventListener('resize', onResize)
})

onBeforeUnmount(dispose)
</script>
