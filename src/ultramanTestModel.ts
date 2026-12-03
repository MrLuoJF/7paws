import * as THREE from 'three'

type UltraParts = {
  root: THREE.Group
  head: THREE.Group
  body: THREE.Group
  leftArm: THREE.Group
  rightArm: THREE.Group
  leftLeg: THREE.Group
  rightLeg: THREE.Group
  timer: THREE.Mesh
  eyeL: THREE.Mesh
  eyeR: THREE.Mesh
  timerMaterial: THREE.MeshStandardMaterial
}

function mat(color: number, rough = 0.35, metal = 0.15) {
  return new THREE.MeshStandardMaterial({
    color,
    roughness: rough,
    metalness: metal,
  })
}

function addMesh(
  parent: THREE.Object3D,
  geo: THREE.BufferGeometry,
  material: THREE.Material,
  pos: [number, number, number] = [0, 0, 0],
  rot: [number, number, number] = [0, 0, 0],
  scale: [number, number, number] = [1, 1, 1],
) {
  const mesh = new THREE.Mesh(geo, material)
  mesh.position.set(...pos)
  mesh.rotation.set(...rot)
  mesh.scale.set(...scale)
  mesh.castShadow = true
  mesh.receiveShadow = true
  parent.add(mesh)
  return mesh
}

export function createUltramanTestModel(): UltraParts {
  const root = new THREE.Group()
  root.name = 'ultraman_test_root'

  const silver = mat(0xd8dee9, 0.28, 0.45)
  const red = mat(0xe23b3b, 0.42, 0.08)
  const blue = mat(0x2f74d0, 0.38, 0.12)
  const black = mat(0x111318, 0.5, 0.05)
  const yellow = mat(0xffd54a, 0.3, 0.1)

  // 计时器用独立 material 实例，方便动画改 emissive
  const timerMaterial = new THREE.MeshStandardMaterial({
    color: 0x9be8ff,
    emissive: 0x2ad4ff,
    emissiveIntensity: 2.2,
    roughness: 0.15,
    metalness: 0.1,
  })

  const glow = new THREE.MeshStandardMaterial({
    color: 0x9be8ff,
    emissive: 0x2ad4ff,
    emissiveIntensity: 2.2,
    roughness: 0.15,
    metalness: 0.1,
  })

  // 躯干
  const body = new THREE.Group()
  body.name = 'body'
  root.add(body)

  addMesh(body, new THREE.CapsuleGeometry(0.42, 0.72, 8, 18), silver, [0, 1.55, 0])
  addMesh(body, new THREE.CapsuleGeometry(0.43, 0.26, 8, 18), red, [0, 1.36, 0], [0, 0, 0], [1, 1, 0.98])
  addMesh(body, new THREE.CapsuleGeometry(0.31, 0.58, 8, 18), blue, [0, 1.62, 0.26], [0, 0, 0], [0.92, 1, 0.35])

  // 胸灯（用独立 material）
  const timer = addMesh(
    body,
    new THREE.CylinderGeometry(0.13, 0.13, 0.08, 24),
    timerMaterial,
    [0, 1.66, 0.43],
    [Math.PI / 2, 0, 0],
  )
  timer.name = 'timer'

  // 肩甲
  addMesh(body, new THREE.SphereGeometry(0.23, 20, 14), red, [-0.48, 1.94, 0], [0, 0, 0], [1, 0.75, 1])
  addMesh(body, new THREE.SphereGeometry(0.23, 20, 14), red, [0.48, 1.94, 0], [0, 0, 0], [1, 0.75, 1])

  // 腰甲
  addMesh(body, new THREE.CylinderGeometry(0.46, 0.38, 0.28, 24), silver, [0, 1.02, 0])
  addMesh(body, new THREE.TorusGeometry(0.39, 0.055, 10, 28), red, [0, 1.02, 0], [Math.PI / 2, 0, 0])

  // 头
  const head = new THREE.Group()
  head.name = 'head'
  head.position.set(0, 2.35, 0)
  body.add(head)

  addMesh(head, new THREE.SphereGeometry(0.36, 28, 22), silver, [0, 0, 0], [0, 0, 0], [1, 1.08, 0.95])
  addMesh(head, new THREE.CapsuleGeometry(0.11, 0.22, 6, 12), red, [0, 0.28, 0.02])
  addMesh(head, new THREE.ConeGeometry(0.085, 0.42, 16), silver, [0, 0.58, 0.02])

  const eyeGeo = new THREE.CapsuleGeometry(0.045, 0.18, 6, 12)
  const eyeL = addMesh(head, eyeGeo, glow, [-0.14, 0.03, 0.32], [Math.PI / 2, 0, -0.25])
  const eyeR = addMesh(head, eyeGeo, glow, [0.14, 0.03, 0.32], [Math.PI / 2, 0, 0.25])
  eyeL.name = 'eye_left'
  eyeR.name = 'eye_right'

  addMesh(head, new THREE.BoxGeometry(0.18, 0.035, 0.04), black, [0, -0.15, 0.34])

  // 手臂
  const leftArm = new THREE.Group()
  leftArm.name = 'left_arm'
  leftArm.position.set(-0.55, 1.92, 0)
  body.add(leftArm)

  addMesh(leftArm, new THREE.CapsuleGeometry(0.12, 0.48, 8, 14), silver, [0, -0.32, 0])
  addMesh(leftArm, new THREE.CapsuleGeometry(0.13, 0.42, 8, 14), red, [0, -0.76, 0])
  addMesh(leftArm, new THREE.SphereGeometry(0.15, 18, 14), silver, [0, -1.08, 0])

  const rightArm = new THREE.Group()
  rightArm.name = 'right_arm'
  rightArm.position.set(0.55, 1.92, 0)
  body.add(rightArm)

  addMesh(rightArm, new THREE.CapsuleGeometry(0.12, 0.48, 8, 14), silver, [0, -0.32, 0])
  addMesh(rightArm, new THREE.CapsuleGeometry(0.13, 0.42, 8, 14), red, [0, -0.76, 0])
  addMesh(rightArm, new THREE.SphereGeometry(0.15, 18, 14), silver, [0, -1.08, 0])

  // 腿
  const leftLeg = new THREE.Group()
  leftLeg.name = 'left_leg'
  leftLeg.position.set(-0.2, 0.92, 0)
  body.add(leftLeg)

  addMesh(leftLeg, new THREE.CapsuleGeometry(0.16, 0.52, 8, 14), silver, [0, -0.36, 0])
  addMesh(leftLeg, new THREE.CapsuleGeometry(0.17, 0.42, 8, 14), red, [0, -0.86, 0])
  addMesh(leftLeg, new THREE.BoxGeometry(0.28, 0.14, 0.42), silver, [0, -1.18, 0.08])
  addMesh(leftLeg, new THREE.BoxGeometry(0.3, 0.05, 0.45), yellow, [0, -1.26, 0.09])

  const rightLeg = new THREE.Group()
  rightLeg.name = 'right_leg'
  rightLeg.position.set(0.2, 0.92, 0)
  body.add(rightLeg)

  addMesh(rightLeg, new THREE.CapsuleGeometry(0.16, 0.52, 8, 14), silver, [0, -0.36, 0])
  addMesh(rightLeg, new THREE.CapsuleGeometry(0.17, 0.42, 8, 14), red, [0, -0.86, 0])
  addMesh(rightLeg, new THREE.BoxGeometry(0.28, 0.14, 0.42), silver, [0, -1.18, 0.08])
  addMesh(rightLeg, new THREE.BoxGeometry(0.3, 0.05, 0.45), yellow, [0, -1.26, 0.09])

  root.scale.setScalar(0.72)
  root.rotation.y = Math.PI

  return {
    root,
    head,
    body,
    leftArm,
    rightArm,
    leftLeg,
    rightLeg,
    timer,
    eyeL,
    eyeR,
    timerMaterial,
  }
}

export function updateUltramanTestModel(
  parts: UltraParts,
  t: number,
  state: {
    typing?: boolean
    sleeping?: boolean
    looking?: number
    petting?: boolean
    beam?: boolean
    lowPower?: boolean
  } = {},
) {
  // 计时器呼吸灯脉冲
  const pulse = 1 + Math.sin(t * 5) * 0.12
  parts.timer.scale.setScalar(pulse)
  parts.timerMaterial.emissiveIntensity = 1.5 + Math.sin(t * 5) * 0.8

  // 低能量：计时器从蓝变红
  if (state.lowPower) {
    parts.timerMaterial.emissive.setHex(0xff2222)
    parts.timerMaterial.color.setHex(0xff6666)
    parts.timerMaterial.emissiveIntensity = 0.8 + Math.sin(t * 12) * 1.5
  } else {
    parts.timerMaterial.emissive.setHex(0x2ad4ff)
    parts.timerMaterial.color.setHex(0x9be8ff)
  }

  // 睡眠
  if (state.sleeping) {
    parts.leftArm.rotation.x = -0.15
    parts.rightArm.rotation.x = -0.15
    parts.leftLeg.rotation.x = 0
    parts.rightLeg.rotation.x = 0
    parts.timer.visible = false
    parts.head.rotation.x = 0.35
    parts.head.rotation.y = THREE.MathUtils.lerp(parts.head.rotation.y, state.looking ?? 0, 0.12)
    parts.head.rotation.z *= 0.85
    return
  }

  parts.timer.visible = true

  // 斯派修姆光线姿势
  if (state.beam) {
    parts.leftArm.rotation.x = -1.2
    parts.leftArm.rotation.z = 0.3
    parts.rightArm.rotation.x = -1.2
    parts.rightArm.rotation.z = -0.3
    parts.body.rotation.x = -0.1
    parts.head.rotation.x = -0.15
    parts.head.rotation.y = THREE.MathUtils.lerp(parts.head.rotation.y, state.looking ?? 0, 0.12)
    parts.timerMaterial.emissiveIntensity = 3 + Math.sin(t * 20) * 1.5
    parts.leftLeg.rotation.x = 0
    parts.rightLeg.rotation.x = 0
    return
  }

  // 恢复正常姿态
  parts.body.rotation.x *= 0.9
  parts.head.rotation.x *= 0.9

  // 呼吸
  const breathe = Math.sin(t * 2.2) * 0.025
  parts.body.position.y = breathe

  // 头部追踪
  parts.head.rotation.y = THREE.MathUtils.lerp(
    parts.head.rotation.y,
    state.looking ?? 0,
    0.12,
  )
  parts.head.rotation.x = Math.sin(t * 1.7) * 0.04

  // 闲置摆动
  const idleSwing = Math.sin(t * 1.8) * 0.12
  parts.leftArm.rotation.x = idleSwing
  parts.rightArm.rotation.x = -idleSwing
  parts.leftLeg.rotation.x = -idleSwing * 0.35
  parts.rightLeg.rotation.x = idleSwing * 0.35

  // 摸头
  if (state.petting) {
    parts.head.rotation.z = Math.sin(t * 8) * 0.08
  } else {
    parts.head.rotation.z *= 0.85
  }

  // 打字
  if (state.typing) {
    const punch = Math.sin(t * 18) * 0.5
    parts.leftArm.rotation.x = -0.7 + punch
    parts.rightArm.rotation.x = -0.7 - punch
  }
}
