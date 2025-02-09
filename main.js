import * as THREE from 'https://unpkg.com/three@0.173.0/build/three.module.js';

let scene, camera, renderer, plane, animationId;
let username = 'Guest';

// Variables for user movement
const move = { forward: false, backward: false, left: false, right: false };
const speed = 0.5;

// Create a grid texture for the infinite terrain
function createGridTexture() {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  // Background color
  ctx.fillStyle = "#111";
  ctx.fillRect(0, 0, size, size);

  // Draw grid lines
  ctx.strokeStyle = "#333";
  ctx.lineWidth = 2;
  const step = 32;
  for (let i = 0; i <= size; i += step) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, size);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, i);
    ctx.lineTo(size, i);
    ctx.stroke();
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(50, 50);
  return texture;
}

// Initialize scene and objects
function init() {
  // Scene
  scene = new THREE.Scene();

  // Camera set to top-down view
  camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
  camera.position.set(0, 50, 0);
  camera.up.set(0, 0, -1); // Ensure the top view oriented correctly
  camera.lookAt(new THREE.Vector3(0, 0, 0));

  // Renderer
  const canvasElement = document.getElementById('webgl-canvas');
  renderer = new THREE.WebGLRenderer({ canvas: canvasElement, antialias: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  document.body.appendChild(renderer.domElement);

  // Infinite terrain using a plane with grid texture
  const geometry = new THREE.PlaneGeometry(1000, 1000, 1, 1);
  const material = new THREE.MeshBasicMaterial({ map: createGridTexture(), side: THREE.DoubleSide });
  plane = new THREE.Mesh(geometry, material);
  plane.rotation.x = -Math.PI / 2; // make it horizontal
  scene.add(plane);

  // Ambient Light
  const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
  scene.add(ambientLight);

  // Event Listeners
  window.addEventListener('resize', onWindowResize, false);
  window.addEventListener('keydown', onKeyDown, false);
  window.addEventListener('keyup', onKeyUp, false);
}

// Adjust scene on window resize
function onWindowResize() {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
}

// Handle key press events for movement
function onKeyDown(event) {
  switch (event.key.toLowerCase()) {
    case 'w':
    case 'arrowup':
      move.forward = true;
      break;
    case 's':
    case 'arrowdown':
      move.backward = true;
      break;
    case 'a':
    case 'arrowleft':
      move.left = true;
      break;
    case 'd':
    case 'arrowright':
      move.right = true;
      break;
  }
}

function onKeyUp(event) {
  switch (event.key.toLowerCase()) {
    case 'w':
    case 'arrowup':
      move.forward = false;
      break;
    case 's':
    case 'arrowdown':
      move.backward = false;
      break;
    case 'a':
    case 'arrowleft':
      move.left = false;
      break;
    case 'd':
    case 'arrowright':
      move.right = false;
      break;
  }
}

// Animation loop including movement
function animate() {
  animationId = requestAnimationFrame(animate);

  // Compute movement direction (relative to top-down view)
  let dx = 0, dz = 0;
  if (move.forward) dz -= speed;
  if (move.backward) dz += speed;
  if (move.left) dx -= speed;
  if (move.right) dx += speed;

  // Move camera accordingly
  camera.position.x += dx;
  camera.position.z += dz;
  camera.lookAt(new THREE.Vector3(camera.position.x, 0, camera.position.z));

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
  initChat();
  animate();
}

document.addEventListener('DOMContentLoaded', () => {
  initLogin();
});