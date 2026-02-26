
import { useEffect, useState } from "react";

function Home() {
	return (
		<div className="max-w-7xl mx-auto px-8 py-12">
			<div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
				{/* Columna Izquierda - Video */}
				<div className="flex flex-col gap-8">
					<div className="aspect-video w-full rounded-lg overflow-hidden shadow-2xl">
						<iframe
							className="w-full h-full"
							src="https://www.youtube.com/embed/cp5KxuR4rrI"
							title="The Chinchilla Awards 2026"
							frameBorder="0"
							allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
							allowFullScreen
						/>
					</div>
				</div>
				{/* Columna Derecha - Logo y Texto */}
				<div className="flex flex-col items-center lg:items-start gap-8">
					{/* Logo */}
					<div className="flex items-center gap-4">
						<img 
							src="/assets/icon.png" 
							alt="Chinchilla" 
							className="h-24 w-auto"
						/>
						<div className="font-gellix text-primary">
							<p className="text-2xl uppercase tracking-wider">The</p>
							<p className="text-4xl uppercase tracking-wider font-bold">Chinchilla</p>
							<p className="text-4xl uppercase tracking-wider font-bold">Awards</p>
						</div>
					</div>
					<div className="font-louis text-white text-lg leading-relaxed space-y-4">
						<p>
							"<span className="text-primary font-bold">THE CHINCHILLA AWARDS</span>" nació como un 
							evento paródico a "<span className="text-secondary font-bold">THE GAME AWARDS</span>". En 
							este evento celebramos y reconocemos a los creadores de contenido que forman parte de 
							la comunidad día a día.
						</p>
						<p>
							¡Gracias a todos por participar y ser parte de esta celebración! Te esperamos en la transmisión en vivo para conocer a los ganadores.
						</p>
					</div>
				</div>
			</div>
			{/* Bloque de agradecimiento y evento centrado debajo de las columnas */}
			<div className="w-full flex justify-center mt-12">
				<div className="flex flex-col items-center gap-8 bg-black/40 rounded-xl p-8 shadow-xl w-full max-w-3xl md:w-3/5 lg:w-7/12">
					<h2 className="font-gellix text-4xl md:text-5xl text-primary uppercase tracking-widest text-center">
						¡Gracias por votar!
					</h2>
					<p className="text-white text-lg md:text-xl text-center w-full">
						Las votaciones han finalizado.<br/>
						Te esperamos para la transmisión en vivo de la premiación.
					</p>
					<CountdownEvento />
					<a
						href="https://www.twitch.tv/gallardd"
						target="_blank"
						rel="noopener noreferrer"
						className="mt-2 px-8 py-3 bg-primary text-black font-bold rounded-lg text-xl shadow-lg hover:bg-secondary hover:text-white transition-colors"
					>
						Ver evento en Twitch
					</a>
				</div>
			</div>
		</div>
	);
}

// Componente contador regresivo
function CountdownEvento() {
	// Fecha objetivo: 28/02/2026 17:00 GMT-3 (Argentina)
	const target = new Date("2026-02-28T17:00:00-03:00").getTime();
	const [timeLeft, setTimeLeft] = useState(target - Date.now());

	useEffect(() => {
		const interval = setInterval(() => {
			setTimeLeft(target - Date.now());
		}, 1000);
		return () => clearInterval(interval);
	}, [target]);

	if (timeLeft <= 0) {
		return (
			<div className="text-2xl text-primary font-bold text-center">¡El evento está en vivo!</div>
		);
	}

	const days = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
	const hours = Math.floor((timeLeft / (1000 * 60 * 60)) % 24);
	const minutes = Math.floor((timeLeft / (1000 * 60)) % 60);
	const seconds = Math.floor((timeLeft / 1000) % 60);

	return (
		<div className="flex flex-col items-center">
			<span className="text-white text-lg mb-2">Faltan para el evento:</span>
			<div className="flex gap-4 text-3xl font-mono text-primary">
				<span>{days}d</span>
				<span>{hours}h</span>
				<span>{minutes}m</span>
				<span>{seconds}s</span>
			</div>
		</div>
	);
}

export default Home;
