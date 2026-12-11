<script lang="ts">
	/**
	 * Escena 3D del hero: una esfera de "polvo de oro" con órbitas,
	 * metáfora de un criterio que ordena el caos. Three.js se carga
	 * de forma diferida, se pausa fuera de pantalla y se limpia al salir.
	 */
	import { onMount } from 'svelte';

	let { progress = 0 }: { progress?: number } = $props();
	let host: HTMLDivElement;
	let prog = 0;
	$effect(() => {
		prog = progress;
	});

	onMount(() => {
		let disposed = false;
		let cleanup = () => {};

		(async () => {
			const THREE = await import('three');
			if (disposed) return;

			const mobile = window.matchMedia('(max-width: 1023.98px)').matches;
			const reduce =
				window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
				document.documentElement.classList.contains('reduce-motion');

			const renderer = new THREE.WebGLRenderer({ antialias: !mobile, alpha: true, powerPreference: 'high-performance' });
			renderer.setPixelRatio(Math.min(window.devicePixelRatio, mobile ? 1.5 : 2));
			host.appendChild(renderer.domElement);

			const scene = new THREE.Scene();
			const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
			camera.position.set(0, 0, mobile ? 17 : 16);

			const root = new THREE.Group();
			scene.add(root);

			// Textura circular suave para los puntos
			const c = document.createElement('canvas');
			c.width = c.height = 64;
			const g = c.getContext('2d')!;
			const grd = g.createRadialGradient(32, 32, 0, 32, 32, 32);
			grd.addColorStop(0, 'rgba(255,255,255,1)');
			grd.addColorStop(0.35, 'rgba(255,255,255,.55)');
			grd.addColorStop(1, 'rgba(255,255,255,0)');
			g.fillStyle = grd;
			g.fillRect(0, 0, 64, 64);
			const dot = new THREE.CanvasTexture(c);

			// Esfera de Fibonacci
			const N = mobile ? 1100 : 2600;
			const R = 3.2;
			const base = new Float32Array(N * 3);
			const pos = new Float32Array(N * 3);
			const col = new Float32Array(N * 3);
			const gold = new THREE.Color('#e3c77d');
			const gold2 = new THREE.Color('#9c7a30');
			const green = new THREE.Color('#3fa57a');
			for (let i = 0; i < N; i++) {
				const y = 1 - (i / (N - 1)) * 2;
				const r = Math.sqrt(1 - y * y);
				const th = i * Math.PI * (3 - Math.sqrt(5));
				const jitter = 1 + (Math.random() - 0.5) * 0.08;
				base[i * 3] = Math.cos(th) * r * R * jitter;
				base[i * 3 + 1] = y * R * jitter;
				base[i * 3 + 2] = Math.sin(th) * r * R * jitter;
				const cc = Math.random() < 0.08 ? green : gold.clone().lerp(gold2, Math.random());
				col[i * 3] = cc.r;
				col[i * 3 + 1] = cc.g;
				col[i * 3 + 2] = cc.b;
			}
			pos.set(base);
			const geo = new THREE.BufferGeometry();
			geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
			geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
			const mat = new THREE.PointsMaterial({
				size: mobile ? 0.09 : 0.075,
				map: dot,
				vertexColors: true,
				transparent: true,
				depthWrite: false,
				blending: THREE.AdditiveBlending
			});
			const sphere = new THREE.Points(geo, mat);
			root.add(sphere);

			// Órbitas
			const rings: InstanceType<typeof THREE.Mesh>[] = [];
			const ringMat = new THREE.MeshBasicMaterial({ color: '#c9a24b', transparent: true, opacity: 0.55 });
			[
				[4.3, 0.012, 1.2, 0.3],
				[5.1, 0.008, -0.5, 1.1],
				[3.8, 0.01, 0.2, -0.9]
			].forEach(([r, t, rx, rz]) => {
				const m = new THREE.Mesh(new THREE.TorusGeometry(r, t, 8, 200), ringMat);
				m.rotation.set(rx, 0, rz);
				rings.push(m);
				root.add(m);
			});

			// Pequeñas "lunas" sobre las órbitas
			const moonGeo = new THREE.SphereGeometry(0.07, 16, 16);
			const moonMat = new THREE.MeshBasicMaterial({ color: '#f1dc9c' });
			const moons = rings.map((ring) => {
				const m = new THREE.Mesh(moonGeo, moonMat);
				ring.add(m);
				return m;
			});

			// Polvo lejano
			const D = mobile ? 250 : 600;
			const dpos = new Float32Array(D * 3);
			for (let i = 0; i < D; i++) {
				dpos[i * 3] = (Math.random() - 0.5) * 30;
				dpos[i * 3 + 1] = (Math.random() - 0.5) * 18;
				dpos[i * 3 + 2] = (Math.random() - 0.5) * 14 - 4;
			}
			const dgeo = new THREE.BufferGeometry();
			dgeo.setAttribute('position', new THREE.BufferAttribute(dpos, 3));
			const dmat = new THREE.PointsMaterial({ size: 0.05, map: dot, color: '#c9a24b', transparent: true, opacity: 0.5, depthWrite: false, blending: THREE.AdditiveBlending });
			const dust = new THREE.Points(dgeo, dmat);
			scene.add(dust);

			// Tamaño
			const resize = () => {
				const w = host.clientWidth;
				const h = host.clientHeight;
				renderer.setSize(w, h, false);
				camera.aspect = w / h;
				camera.updateProjectionMatrix();
				root.position.x = !mobile && w > 1024 ? 4.2 : 0;
			};
			const ro = new ResizeObserver(resize);
			ro.observe(host);
			resize();

			// Puntero
			let px = 0;
			let py = 0;
			const onMove = (e: PointerEvent) => {
				px = e.clientX / window.innerWidth - 0.5;
				py = e.clientY / window.innerHeight - 0.5;
			};
			window.addEventListener('pointermove', onMove, { passive: true });

			// Bucle (se pausa fuera de pantalla o con la pestaña oculta)
			let visible = true;
			let raf = 0;
			const start = performance.now();
			const io = new IntersectionObserver(([e]) => {
				visible = e.isIntersecting;
				if (visible && !raf && !reduce) raf = requestAnimationFrame(loop);
			});
			io.observe(host);
			const onVis = () => {
				if (!document.hidden && visible && !raf && !reduce) raf = requestAnimationFrame(loop);
			};
			document.addEventListener('visibilitychange', onVis);

			function frame(t: number) {
				const p = prog;
				// respiración + dispersión con el scroll
				const spread = 1 + p * 0.9;
				for (let i = 0; i < N; i++) {
					const k = 1 + Math.sin(t * 0.9 + i * 0.37) * 0.015;
					pos[i * 3] = base[i * 3] * k * spread;
					pos[i * 3 + 1] = base[i * 3 + 1] * k * spread;
					pos[i * 3 + 2] = base[i * 3 + 2] * k * spread;
				}
				geo.attributes.position.needsUpdate = true;
				mat.opacity = 1 - p * 0.7;

				sphere.rotation.y = t * 0.08;
				sphere.rotation.x = Math.sin(t * 0.1) * 0.15;
				rings.forEach((r, i) => (r.rotation.y = t * (0.05 + i * 0.03) * (i % 2 ? -1 : 1)));
				moons.forEach((m, i) => {
					const a = t * (0.35 + i * 0.12) + i * 2;
					const rr = (rings[i].geometry as InstanceType<typeof THREE.TorusGeometry>).parameters.radius;
					m.position.set(Math.cos(a) * rr, Math.sin(a) * rr, 0);
				});
				dust.rotation.y = t * 0.01;

				root.rotation.y += (px * 0.5 - root.rotation.y) * 0.04;
				root.rotation.x += (py * 0.3 - root.rotation.x) * 0.04;
				camera.position.y = -p * 1.5;
				renderer.render(scene, camera);
			}

			function loop() {
				raf = 0;
				if (!visible || document.hidden) return;
				frame((performance.now() - start) / 1000);
				raf = requestAnimationFrame(loop);
			}
			if (reduce) frame(4);
			else raf = requestAnimationFrame(loop);

			cleanup = () => {
				cancelAnimationFrame(raf);
				io.disconnect();
				ro.disconnect();
				window.removeEventListener('pointermove', onMove);
				document.removeEventListener('visibilitychange', onVis);
				scene.traverse((o) => {
					const m = o as InstanceType<typeof THREE.Mesh>;
					m.geometry?.dispose();
				});
				[mat, dmat, ringMat, moonMat].forEach((m) => m.dispose());
				dot.dispose();
				renderer.dispose();
				renderer.domElement.remove();
			};
		})();

		return () => {
			disposed = true;
			cleanup();
		};
	});
</script>

<div bind:this={host} class="absolute inset-0 [&>canvas]:h-full [&>canvas]:w-full" aria-hidden="true"></div>
