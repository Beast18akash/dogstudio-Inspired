import { useGLTF, useTexture, useAnimations, Sparkles } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three"
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';


gsap.registerPlugin(ScrollTrigger)
gsap.registerPlugin(useGSAP)

const DEFAULT_SPARKLE_COLOR = "#b8d4ff"

const Dog = ({ activeProjectId = null }) => {
    const model = useGLTF("/models/dog.drc.glb")
    const cursorGroupRef = useRef(null)
    const sparklesRef = useRef(null)
    const mouseRef = useRef({ x: 0, y: 0 })
    const targetSparkleColorRef = useRef(new THREE.Color(DEFAULT_SPARKLE_COLOR))
    const currentSparkleColorRef = useRef(new THREE.Color(DEFAULT_SPARKLE_COLOR))
    const activeProjectIdRef = useRef(activeProjectId)
    const applyMatcapRef = useRef(null)
    const [reducedMotion, setReducedMotion] = useState(
        () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
    const reducedMotionRef = useRef(reducedMotion)

    useEffect(() => {
        const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)")
        const handleChange = (event) => {
            setReducedMotion(event.matches)
            reducedMotionRef.current = event.matches
            if (event.matches) {
                mouseRef.current.x = 0
                mouseRef.current.y = 0
            }
        }
        mediaQuery.addEventListener("change", handleChange)
        return () => mediaQuery.removeEventListener("change", handleChange)
    }, [])

    useThree(({ camera, gl }) => {
        camera.position.z = 0.7
        gl.toneMapping = THREE.ReinhardToneMapping
        gl.outputColorSpace = THREE.SRGBColorSpace
    })


    const { actions } = useAnimations(model.animations, model.scene)

    useEffect(() => {
        actions["Take 001"].play()
    }, [actions])

    const [normalMap, mat2, mat8, mat9, mat10, mat12, mat13, mat19] = useTexture([
        "/dog_normals.jpg",
        "/matcap/mat-2.png",
        "/matcap/mat-8.png",
        "/matcap/mat-9.png",
        "/matcap/mat-10.png",
        "/matcap/mat-12.png",
        "/matcap/mat-13.png",
        "/matcap/mat-19.png",
    ]).map((texture, index) => {
        texture.flipY = false
        texture.colorSpace = index === 0 ? THREE.NoColorSpace : THREE.SRGBColorSpace
        texture.needsUpdate = true
        return texture
    })


    const [branchMap, branchNormalMap] = (useTexture(["/branches_diffuse.webp", "/branches_normals.jpeg"])).map((texture, index) => {
        texture.colorSpace = index === 0 ? THREE.SRGBColorSpace : THREE.NoColorSpace
        texture.needsUpdate = true
        return texture
    })

const material = useRef({
     uMatcap1: {value : mat2},
     uMatcap2: {value: mat19},
     uProgress : {value:0.0} 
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
    
    const dogMaterial = useMemo(() => {
        const matcapMaterial = new THREE.MeshMatcapMaterial({
            normalMap,
            matcap: mat2
        })
        matcapMaterial.onBeforeCompile = onBeforeCompile
        return matcapMaterial
    }, [normalMap, mat2])

    const branchMaterial = useMemo(() => new THREE.MeshStandardMaterial({
        map: branchMap,
        normalMap: branchNormalMap,
        roughness: 0.9
    }), [branchMap, branchNormalMap])

    useLayoutEffect(() => {
        model.scene.traverse((Child) => {
            if (Child.name.includes("DOG")) {
                Child.material = dogMaterial
            } else {
                Child.material = branchMaterial
            }
        })
    }, [model.scene, dogMaterial, branchMaterial])

    const dogModel = useRef(model)

    useEffect(() => {
        if (reducedMotion || !window.matchMedia("(pointer: fine)").matches) {
            return
        }

        const handleMouseMove = (event) => {
            mouseRef.current.x = (event.clientX / window.innerWidth) * 2 - 1
            mouseRef.current.y = -(event.clientY / window.innerHeight) * 2 + 1
        }

        const handleMouseLeave = () => {
            mouseRef.current.x = 0
            mouseRef.current.y = 0
        }

        window.addEventListener("mousemove", handleMouseMove, { passive: true })
        document.documentElement.addEventListener("mouseleave", handleMouseLeave)

        return () => {
            window.removeEventListener("mousemove", handleMouseMove)
            document.documentElement.removeEventListener("mouseleave", handleMouseLeave)
        }
    }, [reducedMotion])

    useFrame((state) => {
        if (reducedMotionRef.current) {
            return
        }

        const { x, y } = mouseRef.current

        if (cursorGroupRef.current) {
            cursorGroupRef.current.rotation.y = THREE.MathUtils.lerp(
                cursorGroupRef.current.rotation.y,
                x * 0.16,
                0.05
            )
            cursorGroupRef.current.rotation.x = THREE.MathUtils.lerp(
                cursorGroupRef.current.rotation.x,
                -y * 0.09,
                0.05
            )
        }

        state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, x * 0.08, 0.05)
        state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, y * 0.05, 0.05)

        const colorAttr = sparklesRef.current?.geometry?.attributes?.color
        if (colorAttr) {
            const current = currentSparkleColorRef.current
            const target = targetSparkleColorRef.current
            const diff =
                Math.abs(current.r - target.r) +
                Math.abs(current.g - target.g) +
                Math.abs(current.b - target.b)

            if (diff > 0.002) {
                current.lerp(target, 0.05)
                const arr = colorAttr.array
                for (let i = 0; i < arr.length; i += 3) {
                    arr[i] = current.r
                    arr[i + 1] = current.g
                    arr[i + 2] = current.b
                }
                colorAttr.needsUpdate = true
            }
        }
    })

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
        if (!element) {
            return
        }
        element.addEventListener(eventName, handler)
        listeners.push(() => element.removeEventListener(eventName, handler))
    }

    const changeMatcap = (matcap, duration) => {
        gsap.killTweensOf(material.current.uProgress)
        material.current.uMatcap1.value = matcap
        if (reducedMotionRef.current || duration === 0) {
            material.current.uMatcap2.value = matcap
            material.current.uProgress.value = 1.0
            return
        }
        material.current.uProgress.value = 1.0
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
        ["tomorrowland", mat19, "#f3c95b"],
        ["navy-pier", mat8, "#56bfd8"],
        ["msi-chicago", mat9, "#6b8ef0"],
        ["louises-phone", mat12, "#6a93df"],
        ["kikk-festival", mat10, "#526bff"],
        ["kennedy-center", mat8, "#56bfd8"],
        ["royal-opera", mat13, "#d4be8e"]
    ]

    const matcapMap = new Map(titleMatcaps.map(([title, matcap, sparkleHex]) => [title, { matcap, sparkleHex }]))

    applyMatcapRef.current = (projectId) => {
        if (projectId && matcapMap.has(projectId)) {
            const { matcap, sparkleHex } = matcapMap.get(projectId)
            targetSparkleColorRef.current.set(sparkleHex)
            changeMatcap(matcap, 0.8)
        } else {
            targetSparkleColorRef.current.set(DEFAULT_SPARKLE_COLOR)
            changeMatcap(mat2, 0.3)
        }
    }

    titleMatcaps.forEach(([title, matcap, sparkleHex]) => {
        addListener(`.title[img-title="${title}"]`, "mouseenter", () => {
            targetSparkleColorRef.current.set(sparkleHex)
            changeMatcap(matcap, 1)
        })
    })
    addListener(".titles", "mouseleave", () => {
        if (activeProjectIdRef.current && matcapMap.has(activeProjectIdRef.current)) {
            const { matcap, sparkleHex } = matcapMap.get(activeProjectIdRef.current)
            targetSparkleColorRef.current.set(sparkleHex)
            changeMatcap(matcap, 0.5)
            return
        }
        targetSparkleColorRef.current.set(DEFAULT_SPARKLE_COLOR)
        changeMatcap(mat2, 0.3)
    })

    return () => {
        applyMatcapRef.current = null
        gsap.killTweensOf(material.current.uProgress)
        listeners.forEach(removeListener => removeListener())
    }
}, [mat2, mat8, mat9, mat10, mat12, mat13, mat19])

    useEffect(() => {
        activeProjectIdRef.current = activeProjectId
        applyMatcapRef.current?.(activeProjectId)
    }, [activeProjectId])



    return (
        <>
            <group ref={cursorGroupRef}>
                <primitive object={model.scene} position={[0.2, -0.5, 0]} rotation={[0, Math.PI / 3.2, 0]} />
            </group>
            {!reducedMotion && (
                <Sparkles
                    ref={sparklesRef}
                    count={60}
                    scale={[3.2, 2.2, 1.8]}
                    size={1.4}
                    speed={0.25}
                    opacity={0.45}
                    color={DEFAULT_SPARKLE_COLOR}
                />
            )}
            <ambientLight intensity={0.45} />
            <directionalLight position={[0, 5, 5]} color={0xffffff} intensity={2.5} />
        </>
    )

}

export default Dog