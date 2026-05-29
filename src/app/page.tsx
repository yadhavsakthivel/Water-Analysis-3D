"use client";

import { useEffect, useRef } from "react";

import { Scene } from "@babylonjs/core/scene";
import { Engine } from "@babylonjs/core/Engines/engine";
import { Vector3 } from "@babylonjs/core/Maths/math.vector";
import { SceneLoaderFlags } from "@babylonjs/core/Loading/sceneLoaderFlags";
import { HavokPlugin } from "@babylonjs/core/Physics/v2/Plugins/havokPlugin";

import HavokPhysics from "@babylonjs/havok";

import "@babylonjs/core/Loading/Plugins/babylonFileLoader";

import "@babylonjs/core/Cameras/universalCamera";

import "@babylonjs/core/Meshes/groundMesh";

import "@babylonjs/core/Lights/directionalLight";
import "@babylonjs/core/Lights/Shadows/shadowGeneratorSceneComponent";

import "@babylonjs/core/Materials/PBR/pbrMaterial";
import "@babylonjs/core/Materials/standardMaterial";
import "@babylonjs/core/XR/features/WebXRDepthSensing";

import "@babylonjs/core/Rendering/depthRendererSceneComponent";
import "@babylonjs/core/Rendering/prePassRendererSceneComponent";

import "@babylonjs/core/Materials/Textures/Loaders/envTextureLoader";

import "@babylonjs/core/Physics";

import "@babylonjs/materials/sky";

import { loadScene } from "babylonjs-editor-tools";

import { CreatorEngineLoadingScreen } from "@/creatorengine-loading-screen";

/**
 * We import the map of all scripts attached to objects in the editor.
 * This will allow the loader from `babylonjs-editor-tools` to attach the scripts to the
 * loaded objects (scene, meshes, transform nodes, lights, cameras, etc.).
 */
import { scriptsMap } from "@/scripts";
import { setupLaboratory } from "@/scene/setupLaboratory";

export default function Home() {
	const canvasRef = useRef<HTMLCanvasElement>(null);

	useEffect(() => {
		// #region agent log
		fetch("http://127.0.0.1:7882/ingest/e32440c1-74d3-4b3b-b0aa-2e71a16ad35d", {
			method: "POST",
			headers: { "Content-Type": "application/json", "X-Debug-Session-Id": "52ddbe" },
			body: JSON.stringify({
				sessionId: "52ddbe",
				runId: "pre-fix",
				hypothesisId: "F",
				location: "page.tsx:useEffect:entry",
				message: "useEffect entered",
				data: { hasCanvas: !!canvasRef.current },
				timestamp: Date.now(),
			}),
		}).catch(() => {});
		// #endregion

		if (!canvasRef.current) {
			return;
		}

		let disposed = false;

		const engine = new Engine(canvasRef.current, true, {
			stencil: true,
			antialias: true,
			audioEngine: true,
			adaptToDeviceRatio: true,
			disableWebGL2Support: false,
			useHighPrecisionFloats: true,
			powerPreference: "high-performance",
			failIfMajorPerformanceCaveat: false,
		});
		engine.loadingScreen = new CreatorEngineLoadingScreen();

		const scene = new Scene(engine);

		handleLoad(engine, scene);

		let listener: () => void;
		window.addEventListener(
			"resize",
			(listener = () => {
				engine.resize();
			})
		);

		return () => {
			disposed = true;
			// #region agent log
			fetch("http://127.0.0.1:7882/ingest/e32440c1-74d3-4b3b-b0aa-2e71a16ad35d", {
				method: "POST",
				headers: { "Content-Type": "application/json", "X-Debug-Session-Id": "52ddbe" },
				body: JSON.stringify({
					sessionId: "52ddbe",
					runId: "pre-fix",
					hypothesisId: "C",
					location: "page.tsx:useEffect:cleanup",
					message: "useEffect cleanup (dispose)",
					data: {},
					timestamp: Date.now(),
				}),
			}).catch(() => {});
			// #endregion
			scene.dispose();
			engine.dispose();

			window.removeEventListener("resize", listener);
		};
	}, [canvasRef]);

	async function handleLoad(engine: Engine, scene: Scene) {
		// #region agent log
		fetch("http://127.0.0.1:7882/ingest/e32440c1-74d3-4b3b-b0aa-2e71a16ad35d", {
			method: "POST",
			headers: { "Content-Type": "application/json", "X-Debug-Session-Id": "52ddbe" },
			body: JSON.stringify({
				sessionId: "52ddbe",
				runId: "pre-fix",
				hypothesisId: "A",
				location: "page.tsx:handleLoad:start",
				message: "handleLoad started",
				data: {},
				timestamp: Date.now(),
			}),
		}).catch(() => {});
		// #endregion

		try {
			const havok = await HavokPhysics();
			// #region agent log
			fetch("http://127.0.0.1:7882/ingest/e32440c1-74d3-4b3b-b0aa-2e71a16ad35d", {
				method: "POST",
				headers: { "Content-Type": "application/json", "X-Debug-Session-Id": "52ddbe" },
				body: JSON.stringify({
					sessionId: "52ddbe",
					runId: "pre-fix",
					hypothesisId: "A",
					location: "page.tsx:handleLoad:havok",
					message: "HavokPhysics loaded",
					data: { havokReady: !!havok },
					timestamp: Date.now(),
				}),
			}).catch(() => {});
			// #endregion

			scene.enablePhysics(new Vector3(0, -981, 0), new HavokPlugin(true, havok));

			SceneLoaderFlags.ForceFullSceneLoadingForIncremental = true;
			await loadScene("./scene/", "example.babylon", scene, scriptsMap, {
				quality: "high",
			});

			// #region agent log
			fetch("http://127.0.0.1:7882/ingest/e32440c1-74d3-4b3b-b0aa-2e71a16ad35d", {
				method: "POST",
				headers: { "Content-Type": "application/json", "X-Debug-Session-Id": "52ddbe" },
				body: JSON.stringify({
					sessionId: "52ddbe",
					runId: "pre-fix",
					hypothesisId: "B",
					location: "page.tsx:handleLoad:loadScene",
					message: "loadScene completed",
					data: {
						meshCount: scene.meshes.length,
						activeCameraBeforeLab: scene.activeCamera?.name ?? null,
					},
					timestamp: Date.now(),
				}),
			}).catch(() => {});
			// #endregion

			setupLaboratory(scene);

			// #region agent log
			const cam = scene.activeCamera;
			fetch("http://127.0.0.1:7882/ingest/e32440c1-74d3-4b3b-b0aa-2e71a16ad35d", {
				method: "POST",
				headers: { "Content-Type": "application/json", "X-Debug-Session-Id": "52ddbe" },
				body: JSON.stringify({
					sessionId: "52ddbe",
					runId: "pre-fix",
					hypothesisId: "D",
					location: "page.tsx:handleLoad:setupLaboratory",
					message: "setupLaboratory completed",
					data: {
						activeCamera: cam?.name ?? null,
						cameraPosition: cam?.position
							? { x: cam.position.x, y: cam.position.y, z: cam.position.z }
							: null,
						meshCount: scene.meshes.length,
					},
					timestamp: Date.now(),
				}),
			}).catch(() => {});
			// #endregion

			if (scene.activeCamera) {
				scene.activeCamera.attachControl();
			}

			engine.runRenderLoop(() => {
				scene.render();
			});

			// #region agent log
			fetch("http://127.0.0.1:7882/ingest/e32440c1-74d3-4b3b-b0aa-2e71a16ad35d", {
				method: "POST",
				headers: { "Content-Type": "application/json", "X-Debug-Session-Id": "52ddbe" },
				body: JSON.stringify({
					sessionId: "52ddbe",
					runId: "pre-fix",
					hypothesisId: "E",
					location: "page.tsx:handleLoad:renderLoop",
					message: "render loop started",
					data: { hasActiveCamera: !!scene.activeCamera },
					timestamp: Date.now(),
				}),
			}).catch(() => {});
			// #endregion
		} catch (err) {
			// #region agent log
			fetch("http://127.0.0.1:7882/ingest/e32440c1-74d3-4b3b-b0aa-2e71a16ad35d", {
				method: "POST",
				headers: { "Content-Type": "application/json", "X-Debug-Session-Id": "52ddbe" },
				body: JSON.stringify({
					sessionId: "52ddbe",
					runId: "pre-fix",
					hypothesisId: "A,B",
					location: "page.tsx:handleLoad:error",
					message: "handleLoad failed",
					data: {
						error: err instanceof Error ? err.message : String(err),
						stack: err instanceof Error ? err.stack?.slice(0, 500) : undefined,
					},
					timestamp: Date.now(),
				}),
			}).catch(() => {});
			// #endregion
			throw err;
		}
	}

	return (
		<main className="flex w-screen h-screen flex-col items-center justify-between">
			<canvas ref={canvasRef} className="w-full h-full outline-none select-none" />
		</main>
	);
}
