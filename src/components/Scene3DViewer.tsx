import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RotateCw, Maximize2, Compass, Eye } from 'lucide-react';
import type { Scene3DId } from '../data/hueData';

interface Scene3DViewerProps {
  sceneId: Scene3DId;
  title: string;
  caption: string;
}

type CameraPreset = 'overview' | 'closeup' | 'aerial';

const PRESET_COORDS: Record<CameraPreset, { pos: [number, number, number]; target: [number, number, number] }> = {
  overview: { pos: [6.5, 4.4, 7.2], target: [0, 0.9, 0] },
  closeup: { pos: [3.2, 2.2, 4.0], target: [0, 1.0, 0] },
  aerial: { pos: [0.5, 8.6, 5.4], target: [0, 0.4, 0] },
};

const _targetPos = new THREE.Vector3();
const _targetLook = new THREE.Vector3();

function createContactShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(128, 128, 12, 128, 128, 120);
    grad.addColorStop(0, 'rgba(28, 25, 23, 0.48)');
    grad.addColorStop(0.55, 'rgba(28, 25, 23, 0.16)');
    grad.addColorStop(1, 'rgba(28, 25, 23, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createTiledRoof(width: number, depth: number, height: number, colorHex: number): THREE.Group {
  const roof = new THREE.Group();
  const baseMat = new THREE.MeshStandardMaterial({
    color: colorHex,
    roughness: 0.42,
    metalness: 0.15,
  });
  const trimMat = new THREE.MeshStandardMaterial({
    color: 0xd97706,
    roughness: 0.3,
    metalness: 0.55,
  });

  const mainSlope = new THREE.Mesh(new THREE.ConeGeometry(Math.max(width, depth) * 0.72, height, 4), baseMat);
  mainSlope.rotation.y = Math.PI / 4;
  mainSlope.scale.set(width / Math.max(width, depth), 1, depth / Math.max(width, depth));
  mainSlope.position.y = height * 0.5;
  mainSlope.castShadow = true;
  mainSlope.receiveShadow = true;
  roof.add(mainSlope);

  const ridge = new THREE.Mesh(new THREE.BoxGeometry(width * 0.65, 0.12, 0.16), trimMat);
  ridge.position.y = height * 0.88;
  roof.add(ridge);

  // Corner finials
  const cornerGeo = new THREE.ConeGeometry(0.08, 0.24, 6);
  const corners = [
    [-width * 0.46, 0.08, -depth * 0.46],
    [width * 0.46, 0.08, -depth * 0.46],
    [-width * 0.46, 0.08, depth * 0.46],
    [width * 0.46, 0.08, depth * 0.46],
  ];
  corners.forEach(([cx, cy, cz]) => {
    const finial = new THREE.Mesh(cornerGeo, trimMat);
    finial.position.set(cx, cy, cz);
    roof.add(finial);
  });

  return roof;
}

function buildLandmarkModel(sceneId: Scene3DId, animatedRefs: { boat?: THREE.Object3D; steamGroup?: THREE.Group }): THREE.Group {
  const root = new THREE.Group();

  const stoneMat = new THREE.MeshStandardMaterial({ color: 0x78716c, roughness: 0.85, metalness: 0.05 });
  const darkStoneMat = new THREE.MeshStandardMaterial({ color: 0x44403c, roughness: 0.82, metalness: 0.08 });
  const lacquerRedMat = new THREE.MeshStandardMaterial({ color: 0x881337, roughness: 0.35, metalness: 0.15 });
  const imperialGoldMat = new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.25, metalness: 0.75 });
  const waterMat = new THREE.MeshStandardMaterial({ color: 0x0f766e, roughness: 0.15, metalness: 0.35 });
  const grassMat = new THREE.MeshStandardMaterial({ color: 0x4d7c0f, roughness: 0.9, metalness: 0.02 });
  const woodMat = new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.72, metalness: 0.05 });
  const porcelainMat = new THREE.MeshStandardMaterial({ color: 0xfaf8f5, roughness: 0.18, metalness: 0.08 });

  if (sceneId === 'dai-noi') {
    // Moat water + stone courtyard
    const moat = new THREE.Mesh(new THREE.CylinderGeometry(4.6, 4.6, 0.08, 48), waterMat);
    moat.position.y = 0.04;
    moat.receiveShadow = true;
    root.add(moat);

    const island = new THREE.Mesh(new THREE.BoxGeometry(6.8, 0.22, 4.4), stoneMat);
    island.position.y = 0.14;
    island.receiveShadow = true;
    root.add(island);

    // Stone bridge across moat
    const bridge = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.18, 2.2), stoneMat);
    bridge.position.set(0, 0.18, 2.7);
    bridge.castShadow = true;
    root.add(bridge);

    // Ngo Mon U-shaped rampart base
    const mainWall = new THREE.Mesh(new THREE.BoxGeometry(5.2, 1.25, 1.4), darkStoneMat);
    mainWall.position.set(0, 0.86, -0.3);
    mainWall.castShadow = true;
    mainWall.receiveShadow = true;
    root.add(mainWall);

    const leftWing = new THREE.Mesh(new THREE.BoxGeometry(1.2, 1.25, 2.4), darkStoneMat);
    leftWing.position.set(-2.0, 0.86, 0.8);
    leftWing.castShadow = true;
    root.add(leftWing);

    const rightWing = new THREE.Mesh(new THREE.BoxGeometry(1.2, 1.25, 2.4), darkStoneMat);
    rightWing.position.set(2.0, 0.86, 0.8);
    rightWing.castShadow = true;
    root.add(rightWing);

    // 3 central arched gate portals (dark recesses + gold trim)
    [-0.9, 0, 0.9].forEach((gx, idx) => {
      const h = idx === 1 ? 0.78 : 0.62;
      const arch = new THREE.Mesh(new THREE.BoxGeometry(0.46, h, 1.44), imperialGoldMat);
      arch.position.set(gx, 0.25 + h / 2, -0.3);
      root.add(arch);
    });

    // Ngu Phung Pavilion (central + side wings)
    const centerHall = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.75, 0.95), lacquerRedMat);
    centerHall.position.set(0, 1.85, -0.3);
    centerHall.castShadow = true;
    root.add(centerHall);

    const mainRoof = createTiledRoof(3.7, 1.4, 0.75, 0xb45309);
    mainRoof.position.set(0, 2.22, -0.3);
    root.add(mainRoof);

    const upperPavilion = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.45, 0.7), lacquerRedMat);
    upperPavilion.position.set(0, 2.75, -0.3);
    root.add(upperPavilion);

    const upperRoof = createTiledRoof(2.3, 1.05, 0.55, 0xd97706);
    upperRoof.position.set(0, 2.98, -0.3);
    root.add(upperRoof);

    // Side roofs on wings
    [-2.0, 2.0].forEach((wx) => {
      const wingPav = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.55, 1.5), lacquerRedMat);
      wingPav.position.set(wx, 1.75, 1.0);
      root.add(wingPav);
      const wingRoof = createTiledRoof(1.15, 1.8, 0.48, 0x065f46);
      wingRoof.position.set(wx, 2.02, 1.0);
      root.add(wingRoof);
    });
  } else if (sceneId === 'chua-thien-mu') {
    // Ha Khe hill base + Perfume River edge
    const hill = new THREE.Mesh(new THREE.CylinderGeometry(3.4, 4.2, 0.45, 32), grassMat);
    hill.position.y = 0.22;
    hill.receiveShadow = true;
    root.add(hill);

    const stoneTerrace = new THREE.Mesh(new THREE.CylinderGeometry(2.1, 2.3, 0.25, 8), stoneMat);
    stoneTerrace.position.y = 0.56;
    stoneTerrace.receiveShadow = true;
    root.add(stoneTerrace);

    const brickMat = new THREE.MeshStandardMaterial({ color: 0x9a3412, roughness: 0.78, metalness: 0.05 });
    const eaveMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.5, metalness: 0.2 });

    // 7-tier octagonal Phuoc Duyen pagoda
    let currentY = 0.68;
    for (let i = 0; i < 7; i++) {
      const radius = 1.05 - i * 0.1;
      const tierH = 0.44 - i * 0.025;
      const body = new THREE.Mesh(new THREE.CylinderGeometry(radius * 0.92, radius, tierH, 8), brickMat);
      body.position.y = currentY + tierH / 2;
      body.castShadow = true;
      body.receiveShadow = true;
      root.add(body);

      const eave = new THREE.Mesh(new THREE.CylinderGeometry(radius * 0.78, radius * 1.25, 0.12, 8), eaveMat);
      eave.position.y = currentY + tierH + 0.04;
      eave.castShadow = true;
      root.add(eave);

      currentY += tierH + 0.08;
    }

    // Golden finial spire
    const spire = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.65, 12), imperialGoldMat);
    spire.position.y = currentY + 0.32;
    root.add(spire);

    // Pine trees flanking the hill
    [
      [-2.5, 0.45, -1.2],
      [2.4, 0.45, -1.5],
      [-2.1, 0.45, 1.6],
      [2.2, 0.45, 1.5],
    ].forEach(([tx, ty, tz]) => {
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.11, 0.8, 8), woodMat);
      trunk.position.set(tx, ty + 0.4, tz);
      root.add(trunk);
      const canopy = new THREE.Mesh(new THREE.ConeGeometry(0.55, 1.25, 8), grassMat);
      canopy.position.set(tx, ty + 1.1, tz);
      canopy.castShadow = true;
      root.add(canopy);
    });
  } else if (sceneId === 'song-huong') {
    // River water surface
    const river = new THREE.Mesh(new THREE.BoxGeometry(9.6, 0.12, 6.2), waterMat);
    river.position.y = 0.06;
    river.receiveShadow = true;
    root.add(river);

    // River banks
    [-4.3, 4.3].forEach((bx) => {
      const bank = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.35, 6.2), grassMat);
      bank.position.set(bx, 0.18, 0);
      root.add(bank);
    });

    // Bridge deck
    const deck = new THREE.Mesh(new THREE.BoxGeometry(8.2, 0.16, 1.05), darkStoneMat);
    deck.position.set(0, 0.88, -0.35);
    deck.castShadow = true;
    root.add(deck);

    // 5 river stone piers + 6 parabolic steel truss arches
    const steelMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.35, metalness: 0.72 });
    const spanWidth = 1.28;
    for (let i = 0; i < 6; i++) {
      const centerX = -3.2 + i * spanWidth;
      if (i < 5) {
        const pier = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.85, 1.15), stoneMat);
        pier.position.set(centerX + spanWidth / 2, 0.44, -0.35);
        pier.castShadow = true;
        root.add(pier);
      }

      // Twin side arches per span
      [-0.46, 0.46].forEach((az) => {
        const archCurve = new THREE.CatmullRomCurve3([
          new THREE.Vector3(centerX - spanWidth * 0.48, 0.94, -0.35 + az),
          new THREE.Vector3(centerX - spanWidth * 0.24, 1.48, -0.35 + az),
          new THREE.Vector3(centerX, 1.66, -0.35 + az),
          new THREE.Vector3(centerX + spanWidth * 0.24, 1.48, -0.35 + az),
          new THREE.Vector3(centerX + spanWidth * 0.48, 0.94, -0.35 + az),
        ]);
        const archMesh = new THREE.Mesh(new THREE.TubeGeometry(archCurve, 16, 0.045, 6, false), steelMat);
        archMesh.castShadow = true;
        root.add(archMesh);
      });
    }

    // Dragon boat gliding below
    const boatGroup = new THREE.Group();
    const hull = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.22, 0.52), woodMat);
    hull.position.y = 0.2;
    boatGroup.add(hull);
    const cabin = new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.34, 0.44), lacquerRedMat);
    cabin.position.y = 0.46;
    boatGroup.add(cabin);
    const boatRoof = createTiledRoof(1.15, 0.56, 0.22, 0xd97706);
    boatRoof.position.y = 0.62;
    boatGroup.add(boatRoof);
    const dragonHead = new THREE.Mesh(new THREE.ConeGeometry(0.15, 0.42, 6), imperialGoldMat);
    dragonHead.rotation.z = -Math.PI / 3;
    dragonHead.position.set(1.08, 0.42, 0);
    boatGroup.add(dragonHead);

    boatGroup.position.set(0, 0.05, 1.35);
    root.add(boatGroup);
    animatedRefs.boat = boatGroup;
  } else if (sceneId === 'lang-khai-dinh') {
    // Stepped mountain terraces
    const basePlinth = new THREE.Mesh(new THREE.BoxGeometry(6.2, 0.35, 6.2), stoneMat);
    basePlinth.position.y = 0.175;
    basePlinth.receiveShadow = true;
    root.add(basePlinth);

    const midTerrace = new THREE.Mesh(new THREE.BoxGeometry(4.8, 0.65, 4.2), darkStoneMat);
    midTerrace.position.set(0, 0.65, -0.6);
    midTerrace.castShadow = true;
    root.add(midTerrace);

    const upperTerrace = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.75, 2.8), darkStoneMat);
    upperTerrace.position.set(0, 1.35, -1.25);
    upperTerrace.castShadow = true;
    root.add(upperTerrace);

    // Central staircase ramp
    const stairRamp = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.18, 3.6), stoneMat);
    stairRamp.rotation.x = -0.38;
    stairRamp.position.set(0, 0.85, 0.75);
    root.add(stairRamp);

    // Twin obelisk pillars (Tru bieu)
    [-2.1, 2.1].forEach((px) => {
      const pillar = new THREE.Mesh(new THREE.BoxGeometry(0.32, 2.2, 0.32), darkStoneMat);
      pillar.position.set(px, 1.45, 0.5);
      pillar.castShadow = true;
      root.add(pillar);
      const cap = new THREE.Mesh(new THREE.OctahedronGeometry(0.24), imperialGoldMat);
      cap.position.set(px, 2.7, 0.5);
      root.add(cap);
    });

    // Thien Dinh Palace
    const palace = new THREE.Mesh(new THREE.BoxGeometry(2.6, 1.1, 1.6), darkStoneMat);
    palace.position.set(0, 2.25, -1.35);
    palace.castShadow = true;
    root.add(palace);

    const palaceRoof = createTiledRoof(3.0, 2.0, 0.75, 0x312e81);
    palaceRoof.position.set(0, 2.8, -1.35);
    root.add(palaceRoof);
  } else if (sceneId === 'thuy-xuan') {
    // Ground & lagoon edge
    const earth = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.25, 5.4), grassMat);
    earth.position.set(-1.5, 0.125, 0);
    earth.receiveShadow = true;
    root.add(earth);

    const lagoon = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.14, 5.4), waterMat);
    lagoon.position.set(2.1, 0.07, 0);
    lagoon.receiveShadow = true;
    root.add(lagoon);

    // 3 colorful radial incense bouquets
    const incenseColors = [0xdc2626, 0x6d28d9, 0xd97706];
    [
      [-2.1, 0.25, -0.9],
      [-1.1, 0.25, 0.3],
      [-2.2, 0.25, 1.3],
    ].forEach(([ix, iy, iz], bIdx) => {
      const bouquet = new THREE.Group();
      const base = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.28, 0.32, 12), woodMat);
      base.position.y = 0.16;
      bouquet.add(base);

      const stickMat = new THREE.MeshStandardMaterial({
        color: incenseColors[bIdx],
        roughness: 0.45,
        metalness: 0.08,
      });

      for (let s = 0; s < 14; s++) {
        const angle = (s / 14) * Math.PI * 2;
        const stick = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 1.35, 6), stickMat);
        stick.position.set(Math.cos(angle) * 0.24, 0.85, Math.sin(angle) * 0.24);
        stick.rotation.z = -Math.cos(angle) * 0.48;
        stick.rotation.x = Math.sin(angle) * 0.48;
        stick.castShadow = true;
        bouquet.add(stick);
      }
      bouquet.position.set(ix, iy, iz);
      root.add(bouquet);
    });

    // Tam Giang stilt house (Nha cho)
    const deck = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.12, 2.1), woodMat);
    deck.position.set(2.0, 0.72, 0);
    deck.castShadow = true;
    root.add(deck);

    [
      [1.15, -0.85],
      [2.85, -0.85],
      [1.15, 0.85],
      [2.85, 0.85],
    ].forEach(([px, pz]) => {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 1.4, 8), woodMat);
      post.position.set(px, 0.7, pz);
      root.add(post);
    });

    const stiltRoof = createTiledRoof(2.5, 2.5, 0.9, 0x92400e);
    stiltRoof.position.set(2.0, 1.45, 0);
    root.add(stiltRoof);
  } else if (sceneId === 'banh-beo' || sceneId === 'banh-ep') {
    // Bamboo woven tray
    const bambooMat = new THREE.MeshStandardMaterial({ color: 0xc2955d, roughness: 0.75, metalness: 0.05 });
    const trayBase = new THREE.Mesh(new THREE.CylinderGeometry(2.8, 2.65, 0.18, 36), bambooMat);
    trayBase.position.y = 0.09;
    trayBase.receiveShadow = true;
    trayBase.castShadow = true;
    root.add(trayBase);

    const trayRim = new THREE.Mesh(new THREE.TorusGeometry(2.75, 0.08, 12, 42), woodMat);
    trayRim.rotation.x = Math.PI / 2;
    trayRim.position.y = 0.2;
    root.add(trayRim);

    const shrimpMat = new THREE.MeshStandardMaterial({ color: 0xea580c, roughness: 0.6 });
    const scallionMat = new THREE.MeshStandardMaterial({ color: 0x16a34a, roughness: 0.65 });
    const sauceMat = new THREE.MeshStandardMaterial({ color: 0xb45309, roughness: 0.12, metalness: 0.1 });

    if (sceneId === 'banh-beo') {
      // 6 Banh Beo saucers + 1 dipping bowl
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        const sx = Math.cos(a) * 1.45;
        const sz = Math.sin(a) * 1.45;

        const saucer = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.36, 0.18, 24), porcelainMat);
        saucer.position.set(sx, 0.27, sz);
        saucer.castShadow = true;
        root.add(saucer);

        const riceCake = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.46, 0.06, 24), porcelainMat);
        riceCake.position.set(sx, 0.35, sz);
        root.add(riceCake);

        const shrimp = new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 8), shrimpMat);
        shrimp.scale.set(1.2, 0.55, 1.2);
        shrimp.position.set(sx - 0.05, 0.4, sz);
        root.add(shrimp);

        const scallion = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 8), scallionMat);
        scallion.scale.set(1, 0.45, 1);
        scallion.position.set(sx + 0.16, 0.39, sz + 0.08);
        root.add(scallion);
      }
      // Center fish sauce bowl
      const sauceBowl = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.4, 0.36, 24), porcelainMat);
      sauceBowl.position.set(0, 0.36, 0);
      root.add(sauceBowl);
      const sauceSurface = new THREE.Mesh(new THREE.CylinderGeometry(0.54, 0.54, 0.05, 24), sauceMat);
      sauceSurface.position.set(0, 0.5, 0);
      root.add(sauceSurface);
    } else {
      // Banh Ep golden discs + herb pile + sauce bowl
      const crispMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.65 });
      for (let i = 0; i < 4; i++) {
        const disc = new THREE.Mesh(new THREE.CylinderGeometry(1.25, 1.25, 0.08, 28), crispMat);
        disc.position.set(-0.35 + i * 0.22, 0.24 + i * 0.09, -0.2 + i * 0.12);
        disc.rotation.z = (i - 1.5) * 0.06;
        disc.castShadow = true;
        root.add(disc);
      }
      const sauceBowl = new THREE.Mesh(new THREE.CylinderGeometry(0.58, 0.38, 0.38, 24), porcelainMat);
      sauceBowl.position.set(1.45, 0.38, 0.85);
      root.add(sauceBowl);
      const sauceSurface = new THREE.Mesh(new THREE.CylinderGeometry(0.52, 0.52, 0.05, 24), shrimpMat);
      sauceSurface.position.set(1.45, 0.52, 0.85);
      root.add(sauceSurface);
    }
  } else {
    // Bowl dishes: Bun Bo Hue / Com Hen / Che Hue using LatheGeometry ceramic bowl
    const points = [
      new THREE.Vector2(0, 0),
      new THREE.Vector2(0.95, 0),
      new THREE.Vector2(1.15, 0.22),
      new THREE.Vector2(1.85, 0.95),
      new THREE.Vector2(2.05, 1.48),
      new THREE.Vector2(1.94, 1.48),
      new THREE.Vector2(1.68, 0.95),
      new THREE.Vector2(0.88, 0.28),
      new THREE.Vector2(0, 0.28),
    ];
    const bowlGeo = new THREE.LatheGeometry(points, 36);
    const ceramicColor = sceneId === 'bun-bo' ? 0x334155 : sceneId === 'che-hue' ? 0x5b21b6 : 0x1e3a8a;
    const bowlMat = new THREE.MeshStandardMaterial({ color: ceramicColor, roughness: 0.22, metalness: 0.15 });
    const bowl = new THREE.Mesh(bowlGeo, bowlMat);
    bowl.castShadow = true;
    bowl.receiveShadow = true;
    root.add(bowl);

    // Broth / syrup / rice base
    const soupColor = sceneId === 'bun-bo' ? 0xc2410c : sceneId === 'che-hue' ? 0xfde68a : 0xfafaf9;
    const soupMat = new THREE.MeshStandardMaterial({
      color: soupColor,
      roughness: sceneId === 'com-hen' ? 0.85 : 0.15,
      metalness: 0.05,
    });
    const baseFill = new THREE.Mesh(new THREE.CylinderGeometry(1.75, 1.5, 0.14, 32), soupMat);
    baseFill.position.y = 1.15;
    root.add(baseFill);

    // Toppings
    if (sceneId === 'bun-bo') {
      const noodleMat = new THREE.MeshStandardMaterial({ color: 0xfef9c3, roughness: 0.5 });
      const beefMat = new THREE.MeshStandardMaterial({ color: 0x7c2d12, roughness: 0.65 });
      const herbMat = new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.7 });

      for (let i = 0; i < 3; i++) {
        const ring = new THREE.Mesh(new THREE.TorusGeometry(0.7 - i * 0.16, 0.09, 10, 24), noodleMat);
        ring.rotation.x = Math.PI / 2;
        ring.position.set(-0.2, 1.24 + i * 0.05, 0.1);
        root.add(ring);
      }
      [-0.45, 0.42].forEach((bx) => {
        const beef = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.14, 16), beefMat);
        beef.position.set(bx, 1.32, -0.2);
        beef.rotation.z = 0.15;
        root.add(beef);
      });
      const herbCluster = new THREE.Mesh(new THREE.SphereGeometry(0.35, 12, 10), herbMat);
      herbCluster.scale.set(1.2, 0.5, 1.2);
      herbCluster.position.set(0.15, 1.34, 0.55);
      root.add(herbCluster);
    } else if (sceneId === 'com-hen') {
      const clamMat = new THREE.MeshStandardMaterial({ color: 0x92400e, roughness: 0.65 });
      const herbMat = new THREE.MeshStandardMaterial({ color: 0x16a34a, roughness: 0.75 });
      const peanutMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.5 });
      const clamMound = new THREE.Mesh(new THREE.SphereGeometry(0.55, 14, 10), clamMat);
      clamMound.scale.set(1.1, 0.55, 1.1);
      clamMound.position.set(0.35, 1.3, -0.2);
      root.add(clamMound);
      const herbMound = new THREE.Mesh(new THREE.SphereGeometry(0.5, 14, 10), herbMat);
      herbMound.scale.set(1.2, 0.5, 1.1);
      herbMound.position.set(-0.5, 1.28, 0.25);
      root.add(herbMound);
      for (let p = 0; p < 8; p++) {
        const nut = new THREE.Mesh(new THREE.SphereGeometry(0.09, 8, 8), peanutMat);
        nut.position.set(Math.cos(p) * 0.7, 1.28, Math.sin(p) * 0.7);
        root.add(nut);
      }
    } else {
      // Che Hue pearls & lotus seeds
      const pearlMat = new THREE.MeshStandardMaterial({ color: 0xfef3c7, roughness: 0.15, transparent: true, opacity: 0.85 });
      const roastMat = new THREE.MeshStandardMaterial({ color: 0x9a3412, roughness: 0.5 });
      for (let c = 0; c < 6; c++) {
        const ang = (c / 6) * Math.PI * 2;
        const px = Math.cos(ang) * 0.7;
        const pz = Math.sin(ang) * 0.7;
        const pearl = new THREE.Mesh(new THREE.SphereGeometry(0.24, 16, 14), pearlMat);
        pearl.position.set(px, 1.28, pz);
        root.add(pearl);
        const core = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.18, 0.18), roastMat);
        core.position.set(px, 1.28, pz);
        root.add(core);
      }
    }

    // Wooden chopsticks resting across rim
    [-0.14, 0.14].forEach((cz, idx) => {
      const stick = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.055, 4.4, 8), woodMat);
      stick.rotation.z = Math.PI / 2;
      stick.rotation.y = idx === 0 ? 0.04 : -0.04;
      stick.position.set(0.25, 1.54, cz);
      stick.castShadow = true;
      root.add(stick);
    });
  }

  return root;
}

export const Scene3DViewer: React.FC<Scene3DViewerProps> = ({ sceneId, title, caption }) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [preset, setPreset] = useState<CameraPreset>('overview');
  const [autoRotate, setAutoRotate] = useState<boolean>(true);
  const [webglError, setWebglError] = useState<boolean>(false);

  const presetRef = useRef<CameraPreset>('overview');
  const autoRotateRef = useRef<boolean>(true);
  const transitionActiveRef = useRef<boolean>(false);

  useEffect(() => {
    presetRef.current = preset;
    transitionActiveRef.current = true;
  }, [preset]);

  useEffect(() => {
    autoRotateRef.current = autoRotate;
  }, [autoRotate]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // Software WebGL probe
    const isSoftwareGl = (() => {
      try {
        const probe = document.createElement('canvas').getContext('webgl2');
        if (!probe) return true;
        const ext = probe.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : probe.RENDERER;
        const gpu = String(probe.getParameter(param));
        probe.getExtension('WEBGL_lose_context')?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch {
        return true;
      }
    })();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglError(true);
      return;
    }

    const width = container.clientWidth || 640;
    const height = container.clientHeight || 380;
    renderer.setSize(width, height);
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const canvasEl = renderer.domElement;
    canvasEl.style.width = '100%';
    canvasEl.style.height = '100%';
    canvasEl.style.display = 'block';
    container.innerHTML = '';
    container.appendChild(canvasEl);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setWebglError(true);
    };
    canvasEl.addEventListener('webglcontextlost', onContextLost);

    const scene = new THREE.Scene();
    const bgHex = 0xf4efe6;
    scene.background = new THREE.Color(bgHex);
    scene.fog = new THREE.FogExp2(bgHex, 0.028);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    scene.environment = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(44, width / height, 0.1, 80);
    const initial = PRESET_COORDS.overview;
    camera.position.set(...initial.pos);

    const controls = new OrbitControls(camera, canvasEl);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.minDistance = 2.8;
    controls.maxDistance = 15;
    controls.maxPolarAngle = Math.PI / 2 - 0.06;
    controls.target.set(...initial.target);

    controls.addEventListener('start', () => {
      transitionActiveRef.current = false;
    });

    // Studio 3-point + hemisphere lighting
    const hemiLight = new THREE.HemisphereLight(0xfffbeb, 0x57534e, 0.85);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff3d6, 2.2);
    keyLight.position.set(7, 11, 6);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.left = -6;
    keyLight.shadow.camera.right = 6;
    keyLight.shadow.camera.top = 6;
    keyLight.shadow.camera.bottom = -6;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xc4b5fd, 0.75);
    rimLight.position.set(-7, 5, -6);
    scene.add(rimLight);

    // Ground contact shadow plane
    const shadowTex = createContactShadowTexture();
    const shadowPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(11, 11),
      new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false, opacity: 0.7 })
    );
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = 0.005;
    scene.add(shadowPlane);

    const animatedRefs: { boat?: THREE.Object3D; steamGroup?: THREE.Group } = {};
    const heroGroup = buildLandmarkModel(sceneId, animatedRefs);
    scene.add(heroGroup);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    const clock = new THREE.Clock();
    let frameId = 0;
    let disposed = false;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl || typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) return;
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function tick() {
      if (disposed) return;
      const delta = Math.min(clock.getDelta(), 0.1);
      const elapsed = clock.getElapsedTime();

      if (autoRotateRef.current && !transitionActiveRef.current) {
        controls.autoRotate = !isSoftwareGl;
        controls.autoRotateSpeed = 1.1;
        if (isSoftwareGl) {
          heroGroup.rotation.y += delta * 0.25;
        }
      } else {
        controls.autoRotate = false;
      }

      if (animatedRefs.boat) {
        animatedRefs.boat.position.x = Math.sin(elapsed * 0.55) * 1.9;
        animatedRefs.boat.rotation.y = Math.cos(elapsed * 0.55) > 0 ? 0 : Math.PI;
      }

      if (transitionActiveRef.current) {
        const cfg = PRESET_COORDS[presetRef.current];
        _targetPos.set(...cfg.pos);
        _targetLook.set(...cfg.target);

        camera.position.x = THREE.MathUtils.damp(camera.position.x, _targetPos.x, 6, delta);
        camera.position.y = THREE.MathUtils.damp(camera.position.y, _targetPos.y, 6, delta);
        camera.position.z = THREE.MathUtils.damp(camera.position.z, _targetPos.z, 6, delta);

        controls.target.x = THREE.MathUtils.damp(controls.target.x, _targetLook.x, 6, delta);
        controls.target.y = THREE.MathUtils.damp(controls.target.y, _targetLook.y, 6, delta);
        controls.target.z = THREE.MathUtils.damp(controls.target.z, _targetLook.z, 6, delta);

        if (camera.position.distanceTo(_targetPos) < 0.03) {
          transitionActiveRef.current = false;
        }
      }

      controls.update();
      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    tick();

    const handleResize = () => {
      if (!container || disposed) return;
      const w = container.clientWidth || 640;
      const h = container.clientHeight || 380;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('resize', handleResize);
      canvasEl.removeEventListener('webglcontextlost', onContextLost);
      controls.dispose();
      shadowTex.dispose();
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry.dispose();
          if (Array.isArray(obj.material)) {
            obj.material.forEach((m) => m.dispose());
          } else {
            obj.material.dispose();
          }
        }
      });
      renderer.dispose();
    };
  }, [sceneId]);

  const handleReset = () => {
    setPreset('overview');
    transitionActiveRef.current = true;
  };

  if (webglError) {
    return (
      <div className="w-full h-[340px] sm:h-[400px] bg-[#EFE9DF] border border-stone-200 rounded-xl flex flex-col items-center justify-center p-6 text-center">
        <Compass className="w-8 h-8 text-[#5B21B6] mb-3" />
        <p className="font-serif text-lg font-semibold text-stone-900">{title}</p>
        <p className="text-sm text-stone-600 max-w-md mt-1">{caption}</p>
      </div>
    );
  }

  return (
    <div className="relative w-full h-[340px] sm:h-[400px] rounded-xl overflow-hidden border border-stone-200 bg-[#F4EFE6]">
      <div ref={mountRef} className="w-full h-full cursor-grab active:cursor-grabbing" aria-label={title} />

      {/* Top-left compact title overlay */}
      <div className="pointer-events-none absolute top-3 left-3 right-3 flex items-start justify-between gap-2">
        <div className="bg-[#1C1917]/85 text-[#FBF9F5] px-3 py-1.5 rounded-lg max-w-md">
          <p className="text-xs font-semibold tracking-wide">{title}</p>
          <p className="text-[11px] text-stone-300 mt-0.5 line-clamp-1">{caption}</p>
        </div>
      </div>

      {/* Bottom single compact control dock */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 max-w-[94%] bg-[#1C1917]/90 text-white rounded-xl px-2 py-1.5 flex items-center gap-1.5 shadow-lg overflow-x-auto">
        <button
          type="button"
          onClick={() => setPreset('overview')}
          className={`px-2.5 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 flex items-center gap-1.5 ${
            preset === 'overview' ? 'bg-[#6D28D9] text-white' : 'text-stone-300 hover:text-white hover:bg-white/10'
          }`}
        >
          <Eye className="w-3.5 h-3.5" />
          Toàn cảnh
        </button>
        <button
          type="button"
          onClick={() => setPreset('closeup')}
          className={`px-2.5 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
            preset === 'closeup' ? 'bg-[#6D28D9] text-white' : 'text-stone-300 hover:text-white hover:bg-white/10'
          }`}
        >
          Cận cảnh
        </button>
        <button
          type="button"
          onClick={() => setPreset('aerial')}
          className={`px-2.5 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
            preset === 'aerial' ? 'bg-[#6D28D9] text-white' : 'text-stone-300 hover:text-white hover:bg-white/10'
          }`}
        >
          Từ trên cao
        </button>
        <div className="w-px h-4 bg-white/20 shrink-0" aria-hidden="true" />
        <button
          type="button"
          onClick={() => setAutoRotate((v) => !v)}
          className={`px-2.5 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 flex items-center gap-1.5 ${
            autoRotate ? 'bg-amber-600 text-white' : 'text-stone-300 hover:text-white hover:bg-white/10'
          }`}
        >
          <RotateCw className="w-3.5 h-3.5" />
          {autoRotate ? 'Đang xoay' : 'Tự xoay'}
        </button>
        <button
          type="button"
          onClick={handleReset}
          title="Đặt lại góc nhìn"
          className="px-2 py-1.5 text-xs font-medium rounded-lg text-stone-300 hover:text-white hover:bg-white/10 transition-colors whitespace-nowrap shrink-0 flex items-center gap-1"
        >
          <Maximize2 className="w-3.5 h-3.5" />
          Đặt lại
        </button>
      </div>
    </div>
  );
};
