import { Scene } from "@babylonjs/core/scene";
import { Vector3 } from "@babylonjs/core/Maths/math.vector";
import { Color3 } from "@babylonjs/core/Maths/math.color";
import { MeshBuilder } from "@babylonjs/core/Meshes/meshBuilder";
import { StandardMaterial } from "@babylonjs/core/Materials/standardMaterial";
import { UniversalCamera } from "@babylonjs/core/Cameras/universalCamera";
import { DirectionalLight } from "@babylonjs/core/Lights/directionalLight";
import { HemisphericLight } from "@babylonjs/core/Lights/hemisphericLight";

/** World-space anchor for the laboratory table (kept away from the editor demo box at the origin). */
const TABLE_ORIGIN = new Vector3(250, 0, 0);

const LEG_HEIGHT = 45;
const LEG_THICKNESS = 6;
const TOP_WIDTH = 120;
const TOP_DEPTH = 80;
const TOP_THICKNESS = 8;

export interface LaboratorySetup {
	camera: UniversalCamera;
}

export function setupLaboratory(scene: Scene): LaboratorySetup {
	const floorMaterial = new StandardMaterial("lab-floor-material", scene);
	floorMaterial.diffuseColor = new Color3(0.35, 0.35, 0.38);
	floorMaterial.specularColor = new Color3(0.1, 0.1, 0.1);

	const floor = MeshBuilder.CreateGround(
		"lab-floor",
		{ width: 300, height: 300 },
		scene
	);
	floor.position.copyFrom(TABLE_ORIGIN);
	floor.material = floorMaterial;

	const tableMaterial = new StandardMaterial("lab-table-material", scene);
	tableMaterial.diffuseColor = new Color3(0.55, 0.38, 0.22);
	tableMaterial.specularColor = new Color3(0.2, 0.15, 0.1);

	const topY = LEG_HEIGHT + TOP_THICKNESS / 2;
	const top = MeshBuilder.CreateBox(
		"lab-table-top",
		{ width: TOP_WIDTH, height: TOP_THICKNESS, depth: TOP_DEPTH },
		scene
	);
	top.position = TABLE_ORIGIN.add(new Vector3(0, topY, 0));
	top.material = tableMaterial;

	const legOffsets = [
		new Vector3(-TOP_WIDTH / 2 + LEG_THICKNESS, LEG_HEIGHT / 2, -TOP_DEPTH / 2 + LEG_THICKNESS),
		new Vector3(TOP_WIDTH / 2 - LEG_THICKNESS, LEG_HEIGHT / 2, -TOP_DEPTH / 2 + LEG_THICKNESS),
		new Vector3(-TOP_WIDTH / 2 + LEG_THICKNESS, LEG_HEIGHT / 2, TOP_DEPTH / 2 - LEG_THICKNESS),
		new Vector3(TOP_WIDTH / 2 - LEG_THICKNESS, LEG_HEIGHT / 2, TOP_DEPTH / 2 - LEG_THICKNESS),
	];

	legOffsets.forEach((offset, index) => {
		const leg = MeshBuilder.CreateBox(
			`lab-table-leg-${index}`,
			{ width: LEG_THICKNESS, height: LEG_HEIGHT, depth: LEG_THICKNESS },
			scene
		);
		leg.position = TABLE_ORIGIN.add(offset);
		leg.material = tableMaterial;
	});

	const tableLookTarget = TABLE_ORIGIN.add(new Vector3(0, topY, 0));

	const camera = new UniversalCamera(
		"lab-camera",
		TABLE_ORIGIN.add(new Vector3(0, 90, 160)),
		scene
	);
	camera.setTarget(tableLookTarget);
	camera.minZ = 0.1;
	scene.activeCamera = camera;

	const hemisphericLight = new HemisphericLight(
		"lab-hemisphere-light",
		new Vector3(0, 1, 0),
		scene
	);
	hemisphericLight.intensity = 0.55;
	hemisphericLight.diffuse = new Color3(0.9, 0.92, 1);
	hemisphericLight.groundColor = new Color3(0.25, 0.22, 0.2);

	const directionalLight = new DirectionalLight(
		"lab-directional-light",
		new Vector3(-0.6, -1, -0.4),
		scene
	);
	directionalLight.position = TABLE_ORIGIN.add(new Vector3(80, 160, 80));
	directionalLight.intensity = 0.85;
	directionalLight.diffuse = new Color3(1, 0.97, 0.9);

	return { camera };
}
