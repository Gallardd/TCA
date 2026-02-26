import React, { useEffect, useState } from "react";
import STREAMER_CATEGORIES from "../../data/streamerCategories.json";
import PARTICIPANTS from "../../data/participants.json";
import { supabase } from "../../supabaseClient";

const participantsMap = PARTICIPANTS.participants.reduce((acc, p) => {
    acc[p.id] = p;
    return acc;
}, {});

function ResultsStreamersSection({ showTotalVotes }) {
    const [votesData, setVotesData] = useState([]);
    const [loading, setLoading] = useState(true);
    const categories = STREAMER_CATEGORIES.categories;

    useEffect(() => {
        const fetchVotes = async () => {
            setLoading(true);
            const { data, error } = await supabase
                .from("chinchilla-awards-votes-streamers")
                .select("user_votes");
            if (error) {
                console.error("[DEBUG] Supabase error:", error);
            }
            if (!data) {
                console.warn("[DEBUG] Supabase data is null");
            } else {
                console.log("[DEBUG] Supabase data:", data);
                const votes = data.map(row => row.user_votes);
                console.log("[DEBUG] user_votes array:", votes);
                setVotesData(votes);
            }
            setLoading(false);
        };
        fetchVotes();
    }, []);

    console.log(votesData);
    

    // Conteo de votos por categoría y participante
    const results = categories.map(category => {
        // Solo contar votos de participantes válidos para la categoría
        const validParticipants = new Set(category.participants);
        const votesForCategory = votesData
            .map(voteArr => Array.isArray(voteArr) ? voteArr.find(v => v.category === category.id) : null)
            .filter(Boolean);
        const countByParticipant = {};
        votesForCategory.forEach(vote => {
            if (vote.selectedParticipant && validParticipants.has(vote.selectedParticipant)) {
                countByParticipant[vote.selectedParticipant] = (countByParticipant[vote.selectedParticipant] || 0) + 1;
            }
        });
        return {
            category,
            countByParticipant
        };
    });


    // Calcular total de votos (usuarios únicos)
    const totalVotes = votesData.length;

    if (loading) return <div className="text-white">Cargando resultados...</div>;

    return (
        <div className="flex flex-col w-full max-w-4xl mx-auto py-8">
            <h2 className="text-3xl font-bold text-primary mb-6 flex items-end justify-between">
                Resultados de Streamers
                {showTotalVotes && (
                    <span className="ml-4 text-base font-normal text-white/80 align-middle">Total de votos: {totalVotes}</span>
                )}
            </h2>
            {results.map(({ category, countByParticipant }) => (
                <div key={category.id} className="mb-8">
                    <h3 className="text-xl font-semibold text-white mb-2">{category.name}</h3>
                    <ul className="bg-gray-800 rounded-lg p-4">
                        {Object.entries(countByParticipant).length === 0 && (
                            <li className="text-white/70">Sin votos registrados.</li>
                        )}
                        {Object.entries(countByParticipant)
                            .sort((a, b) => b[1] - a[1])
                            .map(([participantId, count]) => {
                                const isCoty = category.name.toUpperCase().includes("COTY");
                                const participant = participantsMap[participantId];
                                return (
                                    <li key={participantId} className="flex items-center gap-2 py-1 text-white">
                                        <img src={participant?.photo} alt={participant?.name} className="w-8 h-8 object-cover rounded mr-2" />
                                        <span className="font-medium">{participant?.name || participantId}</span>
                                        {isCoty && participant?.displayName && (
                                            <span className="ml-2 px-2 py-0.5 rounded bg-primary/20 text-primary text-xs font-semibold">{participant.displayName}</span>
                                        )}
                                        <span className="ml-auto font-bold text-primary">{count} voto{count !== 1 ? 's' : ''}</span>
                                    </li>
                                );
                            })}
                    </ul>
                </div>
            ))}
        </div>
    );
}

export default ResultsStreamersSection;
