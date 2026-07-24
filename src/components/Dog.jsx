import { OrbitControls, useGLTF, useTexture, useAnimations } from "@react-three/drei";
import { useThree } from "@react-three/fiber";
import * as THREE from "three"
import { texture } from "three/tsl";
import { useEffect ,useRef} from "react";
import { use } from "react";
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';


gsap.registerPlugin(ScrollTrigger)
gsap.registerPlugin(useGSAP)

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

    const [normalMap, sampleMatcap] = (useTexture(["/dog_normals.jpg", "/matcap/mat-2.png"])).map(texture => {
        texture.flipY = false
        texture.colorSpace = THREE.SRGBColorSpace
        return texture
    })

    const [branchMap, branchNormalMap] = (useTexture(["/branches_diffuse.jpeg", "/branches_normals.jpeg"])).map(texture => {
        texture.colorSpace = THREE.SRGBColorSpace
        return texture
    })

    const dogMaterial = new THREE.MeshMatcapMaterial({
        normalMap: normalMap,
        matcap: sampleMatcap
    })

    const branchMaterial = new THREE.MeshMatcapMaterial({
        normalMap: branchMap,
        matcap: branchNormalMap
    })

    model.scene.traverse((Child) => {
        if (Child.name.includes("DOG")) {
            Child.material = dogMaterial
        } else {
            Child.material = branchMaterial
        }
    })

    const dogModel = useRef(model)

useGSAP ( ()=>{
    const tl = gsap.timeline({
        scrollTrigger:{
            trigger:"#section-1",
            endTrigger:"#section-3",
            start:"top top",
            end:"bottom bottom",
            markers:true,
            scrub:true
    }
})
tl
.to(dogModel.current.scene.position,{
    z:"-=0.5",
    y:"+=0.1"
} )
.to(dogModel.current.scene.rotation,{
    x:`+=${Math.PI / 15}`
})
.to(dogModel.current.scene.rotation,{
    y:`-=${Math.PI}`
},"third")
.to(dogModel.current.scene.position,{
    x:"-=0.5",
    z:"+=0.6",
    y:"-=0.05"
},"third")
    }
)
    return (
        <>
            <primitive object={model.scene} position={[0.2, -0.5, 0]} rotation={[0, Math.PI / 3.2, 0]} />
            <directionalLight position={[0, 5, 5]} color={0xffffff} intensity={10} />
            {/* <OrbitControls /> */}
        </>
    )

}

export default Dog