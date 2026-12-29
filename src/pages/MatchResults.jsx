import { Link } from 'react-router-dom'
import mockRooms from '../data/mockRooms'
import calculateMatchScore from '../utils/calculateMatchScore'

const facilityList = [
    { key: 'wifi', label: 'WiFi' },
    { key: 'water', label: 'Water' },
    { key: 'furnished', label: 'Furnished' },
    { key: 'parking', label: 'Parking' },
]

// Chooses the badge color based on how good the match is
function getMatchColor(score) {
    if (score >= 85) return 'match-badge high'
    if (score >= 60) return 'match-badge medium'
    return 'match-badge low'
}

function MatchResults() {
    // Read the preferences saved by the Preference form
    const savedPreferences = localStorage.getItem('preferences')

    // If the renter has not filled the form yet, ask them to do it first
    if (!savedPreferences) {
        return (
            <div className="results-page">
                <div className="results-empty">
                    <h2>Pehle apni preferences bharo</h2>
                    <p>Match % nikalne ke liye humein aapki zaroorat pata honi chahiye.</p>
                    <Link to="/preferences" className="btn">Preferences bharo</Link>
                </div>
            </div>
        )
    }

    const preferences = JSON.parse(savedPreferences)

    // Calculate the match score of every room, then sort from highest to lowest
    const rankedRooms = mockRooms
        .map((room) => ({ ...room, matchScore: calculateMatchScore(preferences, room) }))
        .sort((a, b) => b.matchScore - a.matchScore)

    return (
        <div className="results-page">
            <div className="results-header">
                <h2>Aapke liye best rooms</h2>
                <p>
                    {preferences.location} · Rs {preferences.budgetMin} - {preferences.budgetMax} · {rankedRooms.length} rooms mile
                </p>
                <Link to="/preferences" className="results-edit">Preferences badlo</Link>
            </div>

            <div className="results-list">
                {rankedRooms.map((room) => (

                    <Link to={`/room/${room.id}`} className="result-card" key={room.id}>
                        <div className="result-info">
                            <h3>{room.location}</h3>
                            <p className="result-meta">
                                {room.roomType} · {room.roomSize} sq ft · {room.availableBeds} bed available
                            </p>
                            <p className="result-rent">Rs {room.rent} / mahina</p>
                            <div className="result-facilities">
                                {facilityList.map((f) => (
                                    <span key={f.key} className={room[f.key] ? 'chip' : 'chip off'}>
                                        {f.label}
                                    </span>
                                ))}
                            </div>
                        </div>
                        <span className={getMatchColor(room.matchScore)}>{room.matchScore}%</span>
                    </Link>
                ))}
            </div>
        </div >
    )
}

export default MatchResults  