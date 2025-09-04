import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { Reflector } from 'three/examples/jsm/objects/Reflector';


const scene = new THREE.Scene();

//Resizing
window.addEventListener("resize", () => {
  //Update Size
  aspect.width = window.innerWidth;
  aspect.height = window.innerHeight;

  //New Aspect Ratio
  camera.aspect = aspect.width / aspect.height;
  camera.updateProjectionMatrix();

  //New RendererSize
  renderer.setSize(aspect.width, aspect.height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
});
const loader = new GLTFLoader();

//Lights
const ambientLight = new THREE.AmbientLight("#ffffff", 2);
scene.add(ambientLight);

//2)DirectionaLight
const DLight = new THREE.DirectionalLight("#ffffff", 2);
DLight.position.set(2,2,5);

var spotlight = new THREE.SpotLight(0xffffff);
spotlight.position.set(-110, 105, 185); 
spotlight.angle = 3.14 *2/35; 
spotlight.decay = 0; 
spotlight.distance = 1000; 
spotlight.castShadow = true; 
spotlight.intensity = 10;
spotlight.target.position.set(200, -20, 0);

const spotLightHelper = new THREE.SpotLightHelper( spotlight );

//Props
//Bed
loader.load( 'assets/Bed Single.glb', function ( glb )
{
const bed = glb.scene;
bed.scale.set(50,50,50);
bed.rotation.y=3.14;
bed.position.z=120;
bed.position.x=100;
scene.add(bed);
} );

//Closet
loader.load( 'assets/Closet.glb', function ( glb )
{
const closet = glb.scene;
closet.scale.set(70,70,70);
closet.position.z=-105;
closet.position.x=95;
scene.add(closet);
} );

//Desk
loader.load( 'assets/Desk.glb', function ( glb )
{
const desk = glb.scene;
desk.scale.set(90,90,90);
desk.rotation.y=3.14 * 1/2;
desk.position.z=120;
desk.position.x=-90;
scene.add(desk);
} );

//Dog bed
loader.load( 'assets/Dog bed.glb', function ( glb )
{
const dog = glb.scene;
dog.scale.set(45,45,45);
dog.rotation.y=-3.14 * 1/2;
dog.position.z=-110;
dog.position.x=0;
scene.add(dog);
} );

//Lamp
loader.load( 'assets/Light Desk.glb', function ( glb )
{
const lamp = glb.scene;
lamp.scale.set(70,70,70);
lamp.rotation.y=3.14 * 2/3;
lamp.position.z=190;
lamp.position.y=76;
lamp.position.x=-120;
scene.add(lamp);
} );


const geometry = new THREE.CylinderGeometry( 10, 0, 1, 8 ); 
const material = new THREE.MeshBasicMaterial( {color: "black"} ); 
const cylinder = new THREE.Mesh( geometry, material ); scene.add( cylinder );
cylinder.rotation.y=3.14 * 2/3;
cylinder.position.z=190;
cylinder.position.y=76;
cylinder.position.x=-120;

//Window
loader.load( 'assets/Window Small.glb', function ( glb )
{
const window = glb.scene;
window.scale.set(100,100,100);

window.position.z=215;
window.position.y=76;
window.position.x=0;
scene.add(window);
} );

//Mirror
const MirrorOptions= {
	clipBias: 0.000,
	textureWidth: window.innerWidth * window.devicePixelRatio,
	textureHeight: window.innerHeight * window.devicePixelRatio,
	color: 0x808080,
	multisample: 4,
}

const mirrorGeometry = new THREE.PlaneGeometry(1,2);
const mirror = new Reflector(mirrorGeometry, MirrorOptions);
mirror.scale.set(90,90,90);
mirror.rotation.y=3.14*1/2;
mirror.position.y=100;
mirror.position.x=-147;
mirror.position.z=-30;
scene.add(mirror);

//Books
loader.load( 'assets/Books.glb', function ( glb )
{
const books = glb.scene;
books.scale.set(250,250,250);
books.position.z=70;
books.position.y=76;
books.position.x=-120;
books.rotation.y=-3.14*1/2;
scene.add(books);
} );

//textureLoader
const textureLoader = new THREE.TextureLoader();
const planktexture = textureLoader.load("plank.jpg");
const planktexture1 = textureLoader.load("plank1.jpg");
const walltexture = textureLoader.load("wall.jpg");
const frametexture = textureLoader.load("DoorF.jpg");
const steeltexture = textureLoader.load("Steel.jpg");
const Photoloader = textureLoader.load("Mona.jpg");
const PhotoloaderI = textureLoader.load("Gogh.jpg");

//Photo
const GeometryBoxI = new THREE.BoxGeometry(60,80,2);
const MaterialBoxI = new THREE.MeshStandardMaterial({map: Photoloader});
const BoxI = new THREE.Mesh(GeometryBoxI,MaterialBoxI);
BoxI.position.z=80;
BoxI.position.y=150;
BoxI.position.x=-149.5;
BoxI.rotation.y=1/2 * 3.14;
scene.add(BoxI);

//PhotoII
const GeometryBoxII = new THREE.BoxGeometry(60,80,2);
const MaterialBoxII = new THREE.MeshStandardMaterial({map: PhotoloaderI});
const BoxII = new THREE.Mesh(GeometryBoxII,MaterialBoxII);
BoxII.position.z=180;
BoxII.position.y=150;
BoxII.position.x=-149.5;
BoxII.rotation.y=1/2 * 3.14;
scene.add(BoxII);


//Meshes

//Box 1 (plank)
const GeometryBox1 = new THREE.BoxGeometry(300,40,2);
const MaterialBox1 = new THREE.MeshStandardMaterial({map: planktexture});
const Box1 = new THREE.Mesh(GeometryBox1,MaterialBox1);
Box1.rotation.x=3.14*1/2;
Box1.position.y=0;

//Box 2 (plank2)
const GeometryBox2 = new THREE.BoxGeometry(300,40,2);
const MaterialBox2 = new THREE.MeshStandardMaterial({map: planktexture1});
const Box2 = new THREE.Mesh(GeometryBox2,MaterialBox2);
Box2.rotation.x=3.14*1/2;
Box2.position.z=40;

//Box 3 (Wall)
const GeometryBox3 = new THREE.BoxGeometry(270,300,2);
const MaterialBox3 = new THREE.MeshStandardMaterial({map: walltexture});
const Box3 = new THREE.Mesh(GeometryBox3,MaterialBox3);
Box3.rotation.z=3.14*1/2;
Box3.position.z=-140;
Box3.position.y=135;

//Box 4 (Wall2)
const GeometryBox4 = new THREE.BoxGeometry(270,360,2);
const MaterialBox4 = new THREE.MeshStandardMaterial({map: walltexture});
const Box4 = new THREE.Mesh(GeometryBox4,MaterialBox4);
Box4.rotation.z=3.14*1/2;
Box4.rotation.y=3.14*1/2;
Box4.position.z=40;
Box4.position.y=135;
Box4.position.x=150;

//Box 5 (DoorFrameL)
const GeometryBox5 = new THREE.BoxGeometry(5,190,2);
const MaterialBox5 = new THREE.MeshStandardMaterial({map: frametexture});
const Box5 = new THREE.Mesh(GeometryBox5,MaterialBox5);
Box5.position.y=95;
Box5.position.x=-135;
Box5.position.z=-138;

//Box 6 (DoorFrameT)
const GeometryBox6 = new THREE.BoxGeometry(5,95,2);
const MaterialBox6 = new THREE.MeshStandardMaterial({map: frametexture});
const Box6 = new THREE.Mesh(GeometryBox6,MaterialBox6);
Box6.rotation.z=3.14*1/2;
Box6.position.y=190;
Box6.position.x=-90;
Box6.position.z=-138;

//Box 7 (DoorItself)
const GeometryBox7 = new THREE.BoxGeometry(90,190,2);
const MaterialBox7 = new THREE.MeshStandardMaterial({map: frametexture});
const Box7 = new THREE.Mesh(GeometryBox7,MaterialBox7);
Box7.position.y=95;
Box7.position.x=-90;
Box7.position.z=-139;

//Box 8 (DoorHandle)
const GeometryBox8 = new THREE.BoxGeometry(10,10,4);
const MaterialBox8 = new THREE.MeshStandardMaterial({map: steeltexture});
const Box8 = new THREE.Mesh(GeometryBox8,MaterialBox8);
//MaterialBox8.metalness=1;
Box8.position.y=100;
Box8.position.x=-60;
Box8.position.z=-139;

//Box 9 (DoorHandle1)
const GeometryBox9 = new THREE.BoxGeometry(4,4,8);
const MaterialBox9 = new THREE.MeshStandardMaterial({map: steeltexture});
const Box9 = new THREE.Mesh(GeometryBox9,MaterialBox9);
//MaterialBox9.metalness=1;
Box9.position.y=100;
Box9.position.x=-60;
Box9.position.z=-135;

//Box 10 (DoorHandle2)
const GeometryBox10 = new THREE.BoxGeometry(4,4,8);
const MaterialBox10 = new THREE.MeshStandardMaterial({map: steeltexture});
const Box10 = new THREE.Mesh(GeometryBox10,MaterialBox10);
//MaterialBox10.metalness=1;
Box10.rotation.y=1/2*3.14;
Box10.position.y=100;
Box10.position.x=-66;
Box10.position.z=-133;

//Groups

//Floor
const plank1 = Box1.clone();
const plank2 = Box2.clone();
const plank3 = Box1.clone();
const plank4 = Box2.clone();
const plank5 = Box2.clone();
const plank6 = Box1.clone();
const plank7 = Box2.clone();
const floor = new THREE.Group()
floor.add(Box1,Box2,plank1,plank2,plank3,plank4,plank5,plank6,plank7);
plank1.position.set(0,0,80);
plank2.position.set(0,0,120);
plank3.position.set(0,0,160);
plank4.position.set(0,0,200);
plank5.position.set(0,0,-40);
plank6.position.set(0,0,-80);
plank7.position.set(0,0,-120);

//Walls
const wall2 = Box3.clone();
const wall3 = Box4.clone();
const walls = new THREE.Group()
walls.add(Box3,Box4,wall2,wall3);
wall2.position.set(1,135,220);
wall3.position.set(-150,135,40);

//Doors
const doorframeR = Box5.clone();
doorframeR.position.set(-45,95,-138);
const door = new THREE.Group()
door.add(Box5,doorframeR,Box6,Box7,Box8,Box9,Box10);

//Sceneadder
scene.add(floor)
scene.add(walls)
scene.add(door)

//Camera
const aspect = {
    width: window.innerWidth,
    height: window.innerHeight,
  };
  const camera = new THREE.PerspectiveCamera(75, aspect.width / aspect.height);
  camera.position.z = 3;
  camera.position.y = 250;
  scene.add(camera);
  
  //Renderer
  const canvas = document.querySelector(".draw");
  const renderer = new THREE.WebGLRenderer({ canvas });
  renderer.setSize(aspect.width, aspect.height);
  
  //Raycaster
  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  const meshes = [cylinder];
  const oneIntersectMesh = [];
  window.addEventListener("mousemove", (e) => {
    pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
    pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;

    //Casting Ray
    raycaster.setFromCamera(pointer, camera);
    const intersects = raycaster.intersectObjects(meshes);
    if (intersects.length > 0) {
      if (oneIntersectMesh.length < 1) {
        oneIntersectMesh.push(intersects[0]);
      }
      oneIntersectMesh[0].object.material.color.set("white");
      scene.add(spotlight);
  
      console.log(oneIntersectMesh);
    } else if (oneIntersectMesh[0] !== undefined) {
      oneIntersectMesh[0].object.material.color.set("black");
      scene.remove(spotlight);
      oneIntersectMesh.shift();
    }
  });
  
  //OrbitControls
  const orbitControls = new OrbitControls(camera, canvas);
  orbitControls.enableDamping = true;
  
  //Clock Class
  const clock = new THREE.Clock();
  
  const animate = () => {
    //GetElapsedTime
    const elapsedTime = clock.getElapsedTime();
  
    //Update Controls
    orbitControls.update();
  
    //Renderer
    renderer.render(scene, camera);
  
    //RequestAnimationFrame
    window.requestAnimationFrame(animate);
  };
  animate();