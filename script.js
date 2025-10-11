async function loadLeaderboardData() {
    try {
        const response = await fetch('data/data.csv');
        const csvText = await response.text();
        const rows = csvText.split('\n');
        
        const data = rows.slice(1).filter(row => row.trim() !== '');
        
        const participants = data.map(row => {
            const matches = row.match(/(".*?"|[^",]+)(?=\s*,|\s*$)/g);
            if (!matches) return null;
            
            const values = matches.map(value => value.replace(/^"|"$/g, ''));
            
            return {
                name: values[0],
                email: values[1],
                profileUrl: values[2],
                skillBadges: parseInt(values[6]) || 0,
                badgeNames: values[7],
                arcadeGames: parseInt(values[8]) || 0,
                gameNames: values[9]
            };
        }).filter(item => item !== null);
        
        participants.sort((a, b) => b.skillBadges - a.skillBadges);
        
        displayLeaderboard(participants);
    } catch (error) {
        console.error('Error loading the CSV file:', error);
        document.getElementById('leaderboard-entries').innerHTML = 
            '<div class="error">Error loading leaderboard data. Please try again later.</div>';
    }
}

function displayLeaderboard(participants) {
    const container = document.getElementById('leaderboard-entries');
    
    participants.forEach((participant, index) => {
        const rank = index + 1;
        const entry = document.createElement('div');
        entry.className = 'leaderboard-entry';
        entry.setAttribute('data-rank', rank);
        
        entry.innerHTML = `
            <div class="rank">#${rank}</div>
            <div class="name">${participant.name}</div>
            <div class="badges">${participant.skillBadges}</div>
            <div class="games">${participant.arcadeGames}</div>
            <div class="profile">
                <a href="${participant.profileUrl}" target="_blank">View Profile</a>
            </div>
        `;
        
        container.appendChild(entry);
    });
}

document.addEventListener('DOMContentLoaded', loadLeaderboardData);