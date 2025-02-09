import * as THREE from 'https://unpkg.com/three@0.173.0/build/three.module.js';

let scene, camera, renderer, cube, animationId;
let username = 'Guest';

// Initialize scene and objects
function init() {
  // Scene
  scene = new THREE.Scene();
  
  // Camera
  camera = new THREE.PerspectiveCamera(
    75,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
  );
  camera.position.z = 5;

  // Renderer
  const canvas = document.getElementById('webgl-canvas');
  renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  document.body.appendChild(renderer.domElement);

  // Basic Cube
  const geometry = new THREE.BoxGeometry();
  const material = new THREE.MeshStandardMaterial({ color: 0x0077ff });
  cube = new THREE.Mesh(geometry, material);
  scene.add(cube);

  // Lighting
  const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
  scene.add(ambientLight);
  const pointLight = new THREE.PointLight(0xffffff, 1);
  pointLight.position.set(10, 10, 10);
  scene.add(pointLight);

  // Event Listeners
  window.addEventListener('resize', onWindowResize, false);

  // Chat handling
  initChat();
}

// Adjust scene on window resize
function onWindowResize() {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
}

// Animation loop
function animate() {
  animationId = requestAnimationFrame(animate);
  cube.rotation.x += 0.01;
  cube.rotation.y += 0.01;
  renderer.render(scene, camera);
}

// Chat system simulation
function initChat() {
  const chatInput = document.getElementById('chat-input');
  const chatSend = document.getElementById('chat-send');
  
  chatSend.addEventListener('click', () => {
    sendMessage(chatInput.value);
    chatInput.value = '';
  });
  
  chatInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      sendMessage(chatInput.value);
      chatInput.value = '';
    }
  });
}

// Append chat message to the panel
function sendMessage(message) {
  if (!message.trim()) return;
  
  const chatMessages = document.getElementById('chat-messages');
  const msgElement = document.createElement('div');
  msgElement.textContent = username + ": " + message;
  msgElement.classList.add('chat-message');
  chatMessages.appendChild(msgElement);
  
  // Auto-scroll to bottom
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Login functionality
function initLogin() {
  const loginOverlay = document.getElementById('login-overlay');
  const loginBtn = document.getElementById('login-btn');
  const usernameInput = document.getElementById('username');

  loginBtn.addEventListener('click', () => {
    if (usernameInput.value.trim() !== '') {
      username = usernameInput.value.trim();
      loginOverlay.style.display = 'none';
      startExperience();
    }
  });

  usernameInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter' && usernameInput.value.trim() !== '') {
      username = usernameInput.value.trim();
      loginOverlay.style.display = 'none';
      startExperience();
    }
  });
}

// Start the experience after login
function startExperience() {
  init();
  animate();
}

// Initialize login then wait for user
document.addEventListener('DOMContentLoaded', () => {
  initLogin();
});