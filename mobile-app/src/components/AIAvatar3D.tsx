import React, { useEffect, useRef } from "react";
import { StyleSheet, View } from "react-native";
import { GLView } from "expo-gl";
import * as THREE from "three";

type Props = {
  gender?: "male" | "female";
  isSpeaking?: boolean;
};

export default function AIAvatar3D({
  gender = "male",
  isSpeaking = false,
}: Props) {
  const speakingRef = useRef(isSpeaking);
  const cleanupRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    speakingRef.current = isSpeaking;
  }, [isSpeaking]);

  useEffect(() => {
    return () => {
      cleanupRef.current?.();
      cleanupRef.current = null;
    };
  }, []);

  const createAvatar = (gl: any) => {
    cleanupRef.current?.();

    const width = gl.drawingBufferWidth;
    const height = gl.drawingBufferHeight;

    // React Native canvas compatibility for Three.js
    const canvas: any = {
      width,
      height,
      clientWidth: width,
      clientHeight: height,
      style: {},
      getContext: () => gl,
      addEventListener: () => {},
      removeEventListener: () => {},
      setAttribute: () => {},
      getAttribute: () => null,
    };

    const globalObject = globalThis as any;
    const previousDocument = globalObject.document;

    if (!previousDocument) {
      globalObject.document = {
        createElementNS: () => canvas,
      };
    }

    let renderer: THREE.WebGLRenderer;

    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        context: gl,
        antialias: true,
        alpha: false,
      });
    } finally {
      if (!previousDocument) {
        delete globalObject.document;
      }
    }

    renderer.setSize(width, height);
    renderer.setClearColor("#172554", 1);

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
      38,
      width / height,
      0.1,
      100
    );

    camera.position.set(0, 0.1, 7);

    // Professional studio lighting
    scene.add(new THREE.AmbientLight(0xffffff, 1.8));

    const mainLight = new THREE.DirectionalLight(0xffffff, 2.2);
    mainLight.position.set(2, 4, 6);
    scene.add(mainLight);

    const sideLight = new THREE.DirectionalLight(0x93c5fd, 0.7);
    sideLight.position.set(-4, 1, 2);
    scene.add(sideLight);

    const avatar = new THREE.Group();
    scene.add(avatar);

    const skin = new THREE.MeshStandardMaterial({
      color: "#dca982",
      roughness: 0.85,
    });

    const hair = new THREE.MeshStandardMaterial({
      color: gender === "female" ? "#291710" : "#171717",
      roughness: 0.9,
    });

    const suit = new THREE.MeshStandardMaterial({
      color: "#172b50",
      roughness: 0.8,
    });

    const shirt = new THREE.MeshStandardMaterial({
      color: "#f8fafc",
    });

    const tie = new THREE.MeshStandardMaterial({
      color: gender === "female" ? "#8b5cf6" : "#2563eb",
    });

    const dark = new THREE.MeshStandardMaterial({
      color: "#171717",
    });

    const eyeWhite = new THREE.MeshStandardMaterial({
      color: "#ffffff",
    });

    const mouthMaterial = new THREE.MeshStandardMaterial({
      color: "#7f1d1d",
    });

    // Shoulders and formal suit
    const body = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.95, 1.05, 8, 32),
      suit
    );

    body.position.set(0, -1.75, 0);
    body.scale.set(1.25, 1, 0.75);
    avatar.add(body);

    // White shirt
    const shirtFront = new THREE.Mesh(
      new THREE.BoxGeometry(0.65, 1.35, 0.12),
      shirt
    );

    shirtFront.position.set(0, -1.55, 0.67);
    avatar.add(shirtFront);

    // Tie
    const tieMesh = new THREE.Mesh(
      new THREE.BoxGeometry(0.18, 0.85, 0.08),
      tie
    );

    tieMesh.position.set(0, -1.6, 0.76);
    avatar.add(tieMesh);

    // Neck
    const neck = new THREE.Mesh(
      new THREE.CylinderGeometry(0.22, 0.25, 0.55, 24),
      skin
    );

    neck.position.y = -0.72;
    avatar.add(neck);

    // Head
    const head = new THREE.Mesh(
      new THREE.SphereGeometry(0.85, 40, 40),
      skin
    );

    head.position.y = 0.25;
    head.scale.set(0.92, 1.08, 0.85);
    avatar.add(head);

    // Hair cap
    const hairCap = new THREE.Mesh(
      new THREE.SphereGeometry(
        0.88,
        32,
        32,
        0,
        Math.PI * 2,
        0,
        Math.PI * 0.52
      ),
      hair
    );

    hairCap.position.set(0, 0.52, -0.02);
    avatar.add(hairCap);

    // Female hairstyle
    if (gender === "female") {
      [-0.72, 0.72].forEach((x) => {
        const sideHair = new THREE.Mesh(
          new THREE.SphereGeometry(0.23, 24, 24),
          hair
        );

        sideHair.scale.set(0.8, 2.4, 0.9);
        sideHair.position.set(x, -0.05, -0.05);
        avatar.add(sideHair);
      });
    } else {
      const frontHair = new THREE.Mesh(
        new THREE.SphereGeometry(0.35, 24, 24),
        hair
      );

      frontHair.scale.set(1.5, 0.45, 0.65);
      frontHair.position.set(0, 0.83, 0.48);
      avatar.add(frontHair);
    }

    // Eyes
    const eyeGroups: THREE.Group[] = [];

    [-0.3, 0.3].forEach((x) => {
      const eyeGroup = new THREE.Group();

      const eye = new THREE.Mesh(
        new THREE.SphereGeometry(0.095, 20, 20),
        eyeWhite
      );

      eye.scale.set(1, 0.65, 0.5);
      eyeGroup.add(eye);

      const pupil = new THREE.Mesh(
        new THREE.SphereGeometry(0.045, 16, 16),
        dark
      );

      pupil.position.z = 0.07;
      eyeGroup.add(pupil);

      eyeGroup.position.set(x, 0.32, 0.73);
      avatar.add(eyeGroup);
      eyeGroups.push(eyeGroup);
    });

    // Nose
    const nose = new THREE.Mesh(
      new THREE.SphereGeometry(0.11, 20, 20),
      skin
    );

    nose.scale.set(0.7, 1.3, 0.8);
    nose.position.set(0, 0.08, 0.82);
    avatar.add(nose);

    // Mouth
    const mouth = new THREE.Mesh(
      new THREE.SphereGeometry(0.12, 20, 20),
      mouthMaterial
    );

    mouth.scale.set(1.5, 0.2, 0.5);
    mouth.position.set(0, -0.18, 0.81);
    avatar.add(mouth);

    // Animation
    let frame = 0;
    let animationId = 0;
    let disposed = false;

    const animate = () => {
      if (disposed) return;

      animationId = requestAnimationFrame(animate);
      frame += 0.025;

      // Natural idle movement
      avatar.position.y = Math.sin(frame) * 0.025;
      avatar.rotation.y = Math.sin(frame * 0.5) * 0.025;

      // Mouth movement
      mouth.scale.y = speakingRef.current
        ? 0.2 + Math.abs(Math.sin(frame * 6)) * 0.65
        : 0.2;

      // Occasional blinking
      const blink = Math.sin(frame * 0.7) > 0.995 ? 0.12 : 1;

      eyeGroups.forEach((eye) => {
        eye.scale.y = blink;
      });

      renderer.render(scene, camera);
      gl.endFrameEXP();
    };

    animate();

    cleanupRef.current = () => {
      disposed = true;
      cancelAnimationFrame(animationId);
      renderer.dispose();

      scene.traverse((object) => {
        if (object instanceof THREE.Mesh) {
          object.geometry.dispose();

          const materials = Array.isArray(object.material)
            ? object.material
            : [object.material];

          materials.forEach((material) => material.dispose());
        }
      });
    };
  };

  return (
    <View style={styles.container}>
      <GLView
        style={styles.avatar}
        onContextCreate={createAvatar}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    height: 300,
    overflow: "hidden",
    borderRadius: 20,
    backgroundColor: "#172554",
  },
  avatar: {
    flex: 1,
  },
});