window.createAnimeHero = function(THREE, scene) {
    const group = new THREE.Group();
    const model = new THREE.Group(); // Sare body parts iske andar rahenge
    group.add(model);

    // --- FIX: Character ka muh camera se door (Forward) karne ke liye ---
    model.rotation.y = Math.PI; // 180 degree rotation takki wo aage dekhe

    // --- Materials (Free Fire / Anime Style) ---
    const skinMat = new THREE.MeshToonMaterial({ color: 0xffdbac });
    const hairMat = new THREE.MeshToonMaterial({ color: 0x222222 }); // Stylish Black Hair
    const jacketMat = new THREE.MeshToonMaterial({ color: 0x333333 }); // Dark Tactical Jacket
    const pantMat = new THREE.MeshToonMaterial({ color: 0x1a1a1a }); // Cargo Pants
    const eyeMat = new THREE.MeshBasicMaterial({ color: 0x000000 });
    const detailMat = new THREE.MeshToonMaterial({ color: 0x00d2ff }); // Cyan Neon Details

    // --- Head & Face ---
    const head = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.5, 0.45), skinMat);
    head.position.y = 2.4;
    
    // Eyes
    const eyeGeo = new THREE.BoxGeometry(0.1, 0.1, 0.05);
    const lEye = new THREE.Mesh(eyeGeo, eyeMat);
    lEye.position.set(-0.12, 0, 0.22);
    const rEye = lEye.clone();
    rEye.position.x = 0.12;
    head.add(lEye, rEye);

    // Anime Spiky Hair
    const hairBase = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.25, 0.5), hairMat);
    hairBase.position.y = 0.2;
    head.add(hairBase);
    
    // Hair spikes (Simple Box Spikes)
    for(let i = 0; i < 3; i++) {
        const spike = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.3, 0.15), hairMat);
        spike.position.set(-0.2 + (i*0.2), 0.3, 0.1);
        spike.rotation.x = -0.5;
        head.add(spike);
    }
    model.add(head);

    // --- Torso (Tactical Jacket) ---
    const torso = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.9, 0.45), jacketMat);
    torso.position.y = 1.7;
    
    // Neon Chest Plate
    const chestPlate = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.3, 0.05), detailMat);
    chestPlate.position.set(0, 0.1, 0.21);
    torso.add(chestPlate);
    model.add(torso);

    // --- Arms (Animated) ---
    const armGeo = new THREE.BoxGeometry(0.22, 0.8, 0.22);
    const lArm = new THREE.Mesh(armGeo, skinMat);
    lArm.position.set(-0.5, 2.1, 0);
    lArm.geometry.translate(0, -0.3, 0); // Shoulder pivot point
    
    const rArm = lArm.clone();
    rArm.position.x = 0.5;
    model.add(lArm, rArm);

    // Sleeves
    const sleeveGeo = new THREE.BoxGeometry(0.26, 0.5, 0.26);
    const sleeve = new THREE.Mesh(sleeveGeo, jacketMat);
    sleeve.position.y = 0;
    lArm.add(sleeve);
    rArm.add(sleeve.clone());

    // --- Legs (Animated) ---
    const legGeo = new THREE.BoxGeometry(0.3, 1.0, 0.3);
    const lLeg = new THREE.Mesh(legGeo, pantMat);
    lLeg.position.set(-0.22, 1.1, 0);
    lLeg.geometry.translate(0, -0.4, 0); // Hip pivot point
    
    const rLeg = lLeg.clone();
    rLeg.position.x = 0.22;
    model.add(lLeg, rLeg);

    // Boots
    const bootGeo = new THREE.BoxGeometry(0.34, 0.25, 0.45);
    const boot = new THREE.Mesh(bootGeo, hairMat);
    boot.position.set(0, -0.9, 0.05);
    lLeg.add(boot);
    rLeg.add(boot.clone());

    scene.add(group);

    return {
        group, model, lLeg, rLeg, lArm, rArm,
        update: function(isMoving, t) {
            if(isMoving) {
                // Running Speed
                const walkCycle = t * 14; 
                const swing = Math.sin(walkCycle);
                
                // Legs swing back and forth
                lLeg.rotation.x = swing * 0.7;
                rLeg.rotation.x = -swing * 0.7;

                // Arms swing (opposite to legs)
                lArm.rotation.x = -swing * 0.7;
                rArm.rotation.x = swing * 0.7;

                // Body jump/bobbing
                model.position.y = Math.abs(Math.cos(walkCycle)) * 0.12;
                
                // Forward lean
                model.rotation.x = 0.15; 
            } else {
                // Idle Animation (Breathing)
                const breath = Math.sin(t * 2.5) * 0.02;
                lLeg.rotation.x = 0;
                rLeg.rotation.x = 0;
                lArm.rotation.x = 0.05;
                rArm.rotation.x = 0.05;
                model.position.y = breath;
                model.rotation.x = 0;
            }
        }
    };
};
