import { Link, useParams } from 'react-router-dom'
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

function RoomDetails() {
    // Read the room id from the address, e.g. /room/3 gives id = "3"
    const { id } = useParams()
    const room = mockRooms.find((r) => r.id === Number(id))

    // If no room has this id, show a message instead of a broken page
    if (!room) {
        return (
            <div className="details-page">
                <div className="results-empty">
                    <h2>Room nahi mila</h2>
                    <p>Ye room list mein nahi hai.</p>
                    <Link to="/results" className="btn">Results par wapas jao</Link>
                </div>
            </div>
        )
    }

    // Show the match score only if the renter has already filled the preferences
    const savedPreferences = localStorage.getItem('preferences')
    const matchScore = savedPreferences
        ? calculateMatchScore(JSON.parse(savedPreferences), room)
        : null

    return (
        <div className="details-page">
            <Link to="/results" className="back-link">Wapas results par</Link>

            <div className="details-card">
                <div className="details-top">
                    <div>
                        <h2>{room.location}</h2>
                        <p className="details-address">{room.address}</p>
                    </div>
                    {matchScore !== null && (
                        <span className={getMatchColor(matchScore)}>{matchScore}% match</span>
                    )}
                </div>

                <p className="details-rent">Rs {room.rent} / mahina</p>

                <div className="details-grid">
                    <div className="details-item">
                        <span>Room type</span>
                        <strong>{room.roomType}</strong>
                    </div>
                    <div className="details-item">
                        <span>Room size</span>
                        <strong>{room.roomSize} sq ft</strong>
                    </div>
                    <div className="details-item">
                        <span>Total beds</span>
                        <strong>{room.totalBeds}</strong>
                    </div>
                    <div className="details-item">
                        <span>Available beds</span>
                        <strong>{room.availableBeds}</strong>
                    </div>
                </div>

                <h3>Facilities</h3>
                <div className="result-facilities">
                    {facilityList.map((f) => (
                        <span key={f.key} className={room[f.key] ? 'chip' : 'chip off'}>
                            {f.label}
                        </span>
                    ))}
                </div>

                <div className="contact-box">
                    <h3>Owner ka contact</h3>
                    <p>{room.ownerName}</p>
                    <a href={`tel:${room.contact}`} className="btn">{room.contact} par call karo</a>
                </div>
            </div>
        </div>
    )
}

export default RoomDetails