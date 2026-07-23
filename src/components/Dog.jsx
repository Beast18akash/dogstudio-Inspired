import { OrbitControls, useGLTF, useTexture, useAnimations } from "@react-three/drei";
import { useThree } from "@react-three/fiber";
import * as THREE from "three"
import { texture } from "three/tsl";
import { useEffect } from "react";
import { use } from "react";
const Dog = () => {

    const model = useGLTF("/models/dog.drc.glb")

    useThree(({ camera, scene, gl }) => {
        camera.position.z = 0.7
        gl.toneMapping = THREE.ReinhardToneMapping
        gl.outputColorSpace = THREE.SRGBColorSpace
    })


    const { actions } = useAnimations(model.animations, model.scene)

    useEffect(() => {
        actions["Take 001"].play()
    }, [actions])

    const [normalMap, sampleMatcap, branchMap, branchNormalMap] = (useTexture(["/dog_normals.jpg", "/matcap/mat-2.png", "/branches_diffuse.jpeg", "/branches_normals.jpeg"])).map(texture => {
        texture.flipY = false
        texture.colorSpace = THREE.SRGBColorSpace
        return texture
    })

    const dogMaterial = new THREE.MeshMatcapMaterial({
        normalMap: normalMap,
        matcap: sampleMatcap
    })

    const branchMaterial = new THREE.MeshMatcapMaterial({
        normalMap:branchMap,
        matcap:branchNormalMap
    })

    model.scene.traverse((Child) => {
        if (Child.name.includes("DOG")) {
            Child.material = dogMaterial
        }else{
            Child.material = branchMaterial
        }
    })


    return (
        <>
            <primitive object={model.scene} position={[0.2, -0.5, 0]} rotation={[0, Math.PI / 3.2, 0]} />
            <directionalLight position={[0, 5, 5]} color={0xffffff} intensity={10} />
            <OrbitControls />
        </>
    )

}

export default Dog