import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import {Mesh} from 'three';

type TargetProps = {
    position: [number, number, number];
};

export default function Target({ position }: TargetProps) {
    const targetRef = useRef<Mesh>(null);

    useFrame(() => {
        if (targetRef.current) {
            targetRef.current.rotation.y += 0.02;
        }
    });

    return (
        <mesh ref={targetRef} position={position}>
            <sphereGeometry args={[0.5, 32, 32]} />
            <meshStandardMaterial color="red" />
        </mesh>
    );
}