// Takes the renter's preferences and one room, and returns a match score from 0 to 100
function calculateMatchScore(preferences, room) {
    let score = 0

    // 1. Budget: 25 points if the rent is between the minimum and maximum budget
    if (room.rent >= Number(preferences.budgetMin) && room.rent <= Number(preferences.budgetMax)) {
        score += 25
    }

    // 2. Location: 20 points if the area is the same
    if (room.location === preferences.location) {
        score += 20
    }

    // 3. Room size: 15 points if the room is at least the minimum size
    if (room.roomSize >= Number(preferences.minRoomSize)) {
        score += 15
    }

    // 4. WiFi: 10 points if it is not required or the room has it
    if (!preferences.wifiRequired || room.wifi) {
        score += 10
    }

    // 5. Water: 10 points if it is not required or the room has it
    if (!preferences.waterRequired || room.water) {
        score += 10
    }

    // 6. Room type: 10 points if the renter chose "Koi bhi" or the type is the same
    if (preferences.roomType === 'Koi bhi' || room.roomType === preferences.roomType) {
        score += 10
    }

    // 7. Furnished: 5 points if it is not required or the room is furnished
    if (!preferences.furnishedRequired || room.furnished) {
        score += 5
    }

    // 8. Parking: 5 points if it is not required or the room has it
    if (!preferences.parkingRequired || room.parking) {
        score += 5
    }

    return score
}

export default calculateMatchScore 