import { OrbitControls, useGLTF, useTexture, useAnimations, useProgress } from "@react-three/drei";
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

    const [normalMap, mat2, mat1, mat3, mat4, mat5, mat6, mat7, mat8, mat9, mat10, mat11, mat12, mat13, mat14, mat15, mat16, mat17, mat18, mat19, mat20, matSample] = (useTexture([
        "/dog_normals.jpg",
        "/matcap/mat-2.png",
        "/matcap/mat-1.png",
        "/matcap/mat-3.png",
        "/matcap/mat-4.png",
        "/matcap/mat-5.png",
        "/matcap/mat-6.png",
        "/matcap/mat-7.png",
        "/matcap/mat-8.png",
        "/matcap/mat-9.png",
        "/matcap/mat-10.png",
        "/matcap/mat-11.png",
        "/matcap/mat-12.png",
        "/matcap/mat-13.png",
        "/matcap/mat-14.png",
        "/matcap/mat-15.png",
        "/matcap/mat-16.png",
        "/matcap/mat-17.png",
        "/matcap/mat-18.png",
        "/matcap/mat-19.png",
        "/matcap/mat-20.png",
        "/matcap/sample.png",
    ])).map(texture => {
        texture.flipY= false
        texture.colorSpace = THREE.SRGBColorSpace
        return texture
    })

    const matcaps = [ mat1, mat2, mat3, mat4, mat5, mat6, mat7, mat8, mat9, mat10, mat11, mat12, mat13, mat14, mat15, mat16, mat17, mat18, mat19, mat20, matSample ]


    const [branchMap, branchNormalMap] = (useTexture(["/branches_diffuse.jpeg", "/branches_normals.jpeg"])).map(texture => {
        texture.colorSpace = THREE.SRGBColorSpace
        return texture
    })

const material = useRef({
     uMatcap1: {value : mat2},
     uMatcap2: {value: mat19},
     uProgress : {value:0.0} 
    })

    const dogMaterial = new THREE.MeshMatcapMaterial({
        normalMap: normalMap,
        matcap: mat2
    })
    dogMaterial.onBeforeCompile = onBeforeCompile

    const branchMaterial = new THREE.MeshMatcapMaterial({
        normalMap: branchMap,
        matcap: branchNormalMap
    })

  function onBeforeCompile(shader) {
        shader.uniforms.uMatcapTexture1 = material.current.uMatcap1
        shader.uniforms.uMatcapTexture2 = material.current.uMatcap2
        shader.uniforms.uProgress = material.current.uProgress

        // Store reference to shader uniforms for GSAP animation

        shader.fragmentShader = shader.fragmentShader.replace(
            "void main() {",
            `
        uniform sampler2D uMatcapTexture1;
        uniform sampler2D uMatcapTexture2;
        uniform float uProgress;

        void main() {
        `
        )

        shader.fragmentShader = shader.fragmentShader.replace(
            "vec4 matcapColor = texture2D( matcap, uv );",
            `
          vec4 matcapColor1 = texture2D( uMatcapTexture1, uv );
          vec4 matcapColor2 = texture2D( uMatcapTexture2, uv );
          float transitionFactor  = 0.2;
          
          float progress = smoothstep(uProgress - transitionFactor,uProgress, (vViewPosition.x+vViewPosition.y)*0.5 + 0.5);

          vec4 matcapColor = mix(matcapColor2, matcapColor1, progress );
        `
        )
    }  
    
    dogMaterial.onBeforeCompile = onBeforeCompile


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

useEffect(() => {
    const listeners = []
    const addListener = (selector, eventName, handler) => {
        const element = document.querySelector(selector)
        element.addEventListener(eventName, handler)
        listeners.push(() => element.removeEventListener(eventName, handler))
    }

    const changeMatcap = (matcap, duration) => {
        material.current.uMatcap1.value = matcap
        gsap.to(material.current.uProgress, {
            value: 0.0,
            duration,
            onComplete: () => {
                material.current.uMatcap2.value = material.current.uMatcap1.value
                material.current.uProgress.value = 1.0
            }
        })
    }

    const titleMatcaps = [
        ["tomorrowland", mat19],
        ["navy-pier", mat8],
        ["msi-chicago", mat9],
        ["louises-phone", mat12],
        ["kikk-festival", mat10],
        ["kennedy-center", mat8],
        ["royal-opera", mat13]
    ]

    titleMatcaps.forEach(([title, matcap]) => {
        addListener(`.title[img-title="${title}"]`, "mouseenter", () => changeMatcap(matcap, 1))
    })
    addListener(".titles", "mouseleave", () => changeMatcap(mat2, 0.3))

    return () => listeners.forEach(removeListener => removeListener())
}, [mat2, mat8, mat9, mat10, mat12, mat13, mat19])



    return (
        <>
            <primitive object={model.scene} position={[0.2, -0.5, 0]} rotation={[0, Math.PI / 3.2, 0]} />
            <directionalLight position={[0, 5, 5]} color={0xffffff} intensity={10} />
            {/* <OrbitControls /> */}
        </>
    )

}

export default Dog