import { useRef, useEffect } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Mesh } from 'three';

type PlayerProps = {
    onPositionChange: (position: [number, number, number]) => void;
};

const keys = {
    w: false,
    a: false,
    s: false,
    d: false,
};

export default function Player({
    onPositionChange,
}: PlayerProps) {

    const playerRef = useRef<Mesh>(null);

    const { camera } = useThree();

    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            const key = event.key.toLowerCase();

            if (key in keys) {
                keys[key as keyof typeof keys] = true;
            }
        };
        const handleKeyUp = (event: KeyboardEvent) => {
            const key = event.key.toLowerCase();

            if (key in keys) {
                keys[key as keyof typeof keys] = false;
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        window.addEventListener('keyup', handleKeyUp);

        return () => {
            window.removeEventListener('keydown', handleKeyDown);
            window.removeEventListener('keyup', handleKeyUp);
        };
    }, []);

    useFrame(() => {
        if (!playerRef.current) return;

        const speed = 0.05;

        if (keys.w) playerRef.current.position.z += speed;
        if (keys.s) playerRef.current.position.z -= speed;
        if (keys.a) playerRef.current.position.x += speed;
        if (keys.d) playerRef.current.position.x -= speed;

        onPositionChange([
            playerRef.current.position.x,
            playerRef.current.position.y,
            playerRef.current.position.z,
        ]);

        camera.position.x = playerRef.current.position.x;
        camera.position.z = playerRef.current.position.z + 8;
        camera.position.y = 5;

        camera.lookAt(playerRef.current.position);
    });

    return (
        <mesh ref={playerRef} position={[0, 0.5, 0]}>
            <sphereGeometry args={[0.5, 32, 32]} />
            <meshStandardMaterial color="green"/>
        </mesh>
    );
}