import { OrbitControls, useGLTF,useTexture } from "@react-three/drei";
import { useThree } from "@react-three/fiber";
import * as THREE from "three"
   const  Dog = ()=>{

const model = useGLTF("/models/dog.drc.glb")
useThree(({camera,scene,gl})=>{
camera.position.z =0.7
})

const textures = useTexture({
    normalMap:"/dog_normals.jpg"
})
textures.normalMap.flipY = false

model.scene.traverse((Child)=>{
    if (Child.name.includes("Dog")){
        Child.material = new THREE.MeshMatcapMaterial({
            normalMap:textures.normalMap,
            
            
        })
    }
})

    return (
        <>
<primitive object={model.scene} position={[0.2,-0.5,0]}  rotation={[0,Math.PI/3.2,0]}/>
<directionalLight position={[0,5,5]} color={0xffffff} intensity={10}/>
<OrbitControls/>
        </>
    )

}

export default Dog