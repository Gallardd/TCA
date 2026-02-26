import React from "react";

import ResultsGamesSection from "../../components/ResultsGamesSection/ResultsGamesSection";
import ResultsStreamersSection from "../../components/ResultsStreamersSection/ResultsStreamersSection";


function Results() {
    return (
        <main className="flex flex-col min-h-svh w-full bg-[#0a0a0a]">
            <ResultsStreamersSection showTotalVotes />
            <div className="my-8 border-t border-primary/30 w-full max-w-4xl mx-auto" />
            <ResultsGamesSection showTotalVotes />
        </main>
    );
}

export default Results;
