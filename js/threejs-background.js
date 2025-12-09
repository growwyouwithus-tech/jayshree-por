// ========================================
// THREE.JS 3D BACKGROUND ANIMATION
// ========================================

let scene, camera, renderer, particles;

function initThreeJS() {
    const canvas = document.getElementById('threejs-canvas');
    if (!canvas) return;

    // Scene setup
    scene = new THREE.Scene();
    
    // Camera setup
    camera = new THREE.PerspectiveCamera(
        75,
        window.innerWidth / window.innerHeight,
        0.1,
        1000
    );
    camera.position.z = 5;

    // Renderer setup
    renderer = new THREE.WebGLRenderer({
        canvas: canvas,
        alpha: true,
        antialias: true
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(window.devicePixelRatio);

    // Create floating particles
    createParticles();

    // Create floating geometric shapes
    createFloatingShapes();

    // Animation loop
    animate();

    // Handle window resize
    window.addEventListener('resize', onWindowResize);
}

function createParticles() {
    const particlesGeometry = new THREE.BufferGeometry();
    const particlesCount = 1000;
    const posArray = new Float32Array(particlesCount * 3);

    for (let i = 0; i < particlesCount * 3; i++) {
        posArray[i] = (Math.random() - 0.5) * 10;
    }

    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));

    const particlesMaterial = new THREE.PointsMaterial({
        size: 0.02,
        color: 0x41980a, // Green theme color
        transparent: true,
        opacity: 0.7,
        blending: THREE.AdditiveBlending
    });

    particles = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particles);
}

function createFloatingShapes() {
    // Create multiple geometric shapes
    const shapes = [];

    // Torus
    const torusGeometry = new THREE.TorusGeometry(0.5, 0.2, 16, 100);
    const torusMaterial = new THREE.MeshBasicMaterial({
        color: 0x41980a, // Green theme
        wireframe: true,
        transparent: true,
        opacity: 0.4
    });
    const torus = new THREE.Mesh(torusGeometry, torusMaterial);
    torus.position.set(-2, 1, -2);
    scene.add(torus);
    shapes.push({ mesh: torus, rotationSpeed: { x: 0.01, y: 0.02 } });

    // Octahedron
    const octaGeometry = new THREE.OctahedronGeometry(0.6);
    const octaMaterial = new THREE.MeshBasicMaterial({
        color: 0x4ade80, // Light green
        wireframe: true,
        transparent: true,
        opacity: 0.4
    });
    const octahedron = new THREE.Mesh(octaGeometry, octaMaterial);
    octahedron.position.set(2, -1, -3);
    scene.add(octahedron);
    shapes.push({ mesh: octahedron, rotationSpeed: { x: 0.02, y: 0.01 } });

    // Icosahedron
    const icoGeometry = new THREE.IcosahedronGeometry(0.5);
    const icoMaterial = new THREE.MeshBasicMaterial({
        color: 0xf59e0b, // Amber accent
        wireframe: true,
        transparent: true,
        opacity: 0.4
    });
    const icosahedron = new THREE.Mesh(icoGeometry, icoMaterial);
    icosahedron.position.set(0, 2, -4);
    scene.add(icosahedron);
    shapes.push({ mesh: icosahedron, rotationSpeed: { x: 0.015, y: 0.015 } });

    // Box
    const boxGeometry = new THREE.BoxGeometry(0.7, 0.7, 0.7);
    const boxMaterial = new THREE.MeshBasicMaterial({
        color: 0x65a30d, // Medium green
        wireframe: true,
        transparent: true,
        opacity: 0.4
    });
    const box = new THREE.Mesh(boxGeometry, boxMaterial);
    box.position.set(-3, -2, -2);
    scene.add(box);
    shapes.push({ mesh: box, rotationSpeed: { x: 0.01, y: 0.01 } });

    // Store shapes for animation
    window.floatingShapes = shapes;
}

function animate() {
    requestAnimationFrame(animate);

    const time = Date.now() * 0.001;

    // BLENDER-STYLE PARTICLE ANIMATION
    if (particles) {
        // Multi-axis rotation with acceleration
        particles.rotation.y += 0.001 + Math.sin(time * 0.5) * 0.0005;
        particles.rotation.x += 0.0005 + Math.cos(time * 0.3) * 0.0003;
        particles.rotation.z += 0.0003 + Math.sin(time * 0.7) * 0.0002;
        
        // Particle position wave effect (like Blender wave modifier)
        const positions = particles.geometry.attributes.position.array;
        for (let i = 0; i < positions.length; i += 3) {
            const x = positions[i];
            const z = positions[i + 2];
            positions[i + 1] = Math.sin(x * 0.5 + time) * 0.1 + Math.cos(z * 0.5 + time) * 0.1;
        }
        particles.geometry.attributes.position.needsUpdate = true;
    }

    // AFTER EFFECTS-STYLE SHAPE ANIMATIONS
    if (window.floatingShapes) {
        window.floatingShapes.forEach((shape, index) => {
            // Elastic rotation (After Effects wiggle expression)
            const wiggleX = Math.sin(time * 2 + index) * 0.02;
            const wiggleY = Math.cos(time * 1.5 + index) * 0.02;
            
            shape.mesh.rotation.x += shape.rotationSpeed.x + wiggleX;
            shape.mesh.rotation.y += shape.rotationSpeed.y + wiggleY;
            shape.mesh.rotation.z += 0.005 + Math.sin(time + index) * 0.003;
            
            // Complex 3D floating motion (Blender camera tracking)
            const offset = index * Math.PI * 0.5;
            const amplitude = 0.003;
            
            shape.mesh.position.y += Math.sin(time * 2 + offset) * amplitude;
            shape.mesh.position.x += Math.cos(time * 1.5 + offset) * amplitude;
            shape.mesh.position.z += Math.sin(time * 1.2 + offset) * amplitude * 0.5;
            
            // Elastic pulsing scale (After Effects bounce expression)
            const baseScale = 1;
            const scaleAmplitude = 0.15;
            const scaleSpeed = 2 + index * 0.3;
            const scale = baseScale + Math.sin(time * scaleSpeed + offset) * scaleAmplitude;
            const elasticScale = scale + Math.sin(time * scaleSpeed * 2 + offset) * 0.05;
            
            shape.mesh.scale.set(elasticScale, elasticScale, elasticScale);
            
            // Opacity pulsing (After Effects opacity expression)
            shape.mesh.material.opacity = 0.4 + Math.sin(time * 1.5 + offset) * 0.2;
        });
    }

    // Camera subtle movement (Blender camera shake)
    camera.position.x = Math.sin(time * 0.3) * 0.05;
    camera.position.y = Math.cos(time * 0.2) * 0.05;
    camera.lookAt(scene.position);

    renderer.render(scene, camera);
}

function onWindowResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Check if Three.js is loaded
    if (typeof THREE !== 'undefined') {
        initThreeJS();
    } else {
        console.warn('Three.js not loaded');
    }
});
