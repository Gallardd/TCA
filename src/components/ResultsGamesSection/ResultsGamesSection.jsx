import React, { useEffect, useState } from "react";
import GAME_CATEGORIES from "../../data/gameCategories.json";
import GAMES from "../../data/games.json";
import { supabase } from "../../supabaseClient";

const gamesMap = GAMES.games.reduce((acc, game) => {
    acc[game.id] = game;
    return acc;
}, {});

function ResultsGamesSection({ showTotalVotes }) {
    const [votesData, setVotesData] = useState([]);
    const [loading, setLoading] = useState(true);
    const categories = GAME_CATEGORIES.categories;

    useEffect(() => {
        const fetchVotes = async () => {
            setLoading(true);
            const { data, error } = await supabase
                .from("chinchilla-awards-votes-games")
                .select("user_votes");
            if (error) {
                console.error("[DEBUG] Supabase error (games):", error);
            }
            if (!data) {
                console.warn("[DEBUG] Supabase data (games) is null");
            } else {
                console.log("[DEBUG] Supabase data (games):", data);
                const votes = data.map(row => row.user_votes);
                console.log("[DEBUG] user_votes array (games):", votes);
                setVotesData(votes);
            }
            setLoading(false);
        };
        fetchVotes();
    }, []);

    // Conteo de votos por categoría y juego
    const results = categories.map(category => {
        const votesForCategory = votesData
            .map(voteArr => voteArr.find(v => v.category === category.id))
            .filter(Boolean);
        const countByGame = {};
        votesForCategory.forEach(vote => {
            if (vote.selectedGame) {
                countByGame[vote.selectedGame] = (countByGame[vote.selectedGame] || 0) + 1;
            }
        });
        return {
            category,
            countByGame
        };
    });


    // Calcular total de votos (usuarios únicos)
    const totalVotes = votesData.length;

    if (loading) return <div className="text-white">Cargando resultados...</div>;

    return (
        <div className="flex flex-col w-full max-w-4xl mx-auto py-8">
            <h2 className="text-3xl font-bold text-primary mb-6 flex items-end justify-between">
                Resultados de Juegos
                {showTotalVotes && (
                    <span className="ml-4 text-base font-normal text-white/80 align-middle">Total de votos: {totalVotes}</span>
                )}
            </h2>
            {results.map(({ category, countByGame }) => (
                <div key={category.id} className="mb-8">
                    <h3 className="text-xl font-semibold text-white mb-2">{category.name}</h3>
                    <ul className="bg-gray-800 rounded-lg p-4">
                        {Object.entries(countByGame).length === 0 && (
                            <li className="text-white/70">Sin votos registrados.</li>
                        )}
                        {Object.entries(countByGame)
                            .sort((a, b) => b[1] - a[1])
                            .map(([gameId, count]) => (
                                <li key={gameId} className="flex items-center gap-2 py-1 text-white">
                                    <img src={gamesMap[gameId]?.image} alt={gamesMap[gameId]?.name} className="w-8 h-8 object-cover rounded mr-2" />
                                    <span className="font-medium">{gamesMap[gameId]?.name || gameId}</span>
                                    <span className="ml-auto font-bold text-primary">{count} voto{count !== 1 ? 's' : ''}</span>
                                </li>
                            ))}
                    </ul>
                </div>
            ))}
        </div>
    );
}

export default ResultsGamesSection;
