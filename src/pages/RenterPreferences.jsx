import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const areas = ['Vijay Nagar', 'Palasia', 'Rajwada', 'Bhawarkuan', 'Sapna Sangeeta', 'Scheme 54', 'Annapurna']
const roomTypes = ['Koi bhi', 'Single Room', 'Shared Room', '1BHK', '2BHK']
const mustHaveFacilities = [
    { name: 'wifiRequired', label: 'WiFi chahiye' },
    { name: 'waterRequired', label: '24x7 Water chahiye' },
    { name: 'furnishedRequired', label: 'Furnished chahiye' },
    { name: 'parkingRequired', label: 'Parking chahiye' },
]

function RenterPreferences() {
    const navigate = useNavigate()
    const [formData, setFormData] = useState({
        location: 'Vijay Nagar',
        roomType: 'Koi bhi',
        budgetMin: '',
        budgetMax: '',
        minRoomSize: '',
        wifiRequired: false,
        waterRequired: false,
        furnishedRequired: false,
        parkingRequired: false,
    })
    const [error, setError] = useState('')
    const [success, setSuccess] = useState('')

    // Type karne ya checkbox dabane par form ka data update karta hai
    function updateForm(e) {
        const { name, value, type, checked } = e.target
        setFormData({ ...formData, [name]: type === 'checkbox' ? checked : value })
    }

    // Button dabane par form check karke preferences save karta hai
    function submitForm(e) {
        e.preventDefault()
        setError('')
        setSuccess('')

        if (!formData.budgetMin || !formData.budgetMax || !formData.minRoomSize) {
            setError('Budget aur room size bharna zaroori hai.')
            return
        }
        if (Number(formData.budgetMin) <= 0 || Number(formData.budgetMax) <= 0) {
            setError('Budget 0 se zyada hona chahiye.')
            return
        }
        if (Number(formData.budgetMin) > Number(formData.budgetMax)) {
            setError('Minimum budget, maximum budget se zyada nahi ho sakta.')
            return
        }

        // Abhi preferences browser mein save kar rahe hain, results page inhi ko padhega
        localStorage.setItem('preferences', JSON.stringify(formData))
        console.log('Preferences:', formData)
        navigate('/results')
    }

    return (
        <div className="preference-page">
            <div className="preference-card">
                <h2>Aapko kaisa room chahiye?</h2>
                <p className="preference-subtitle">Apni zaroorat batao, hum best match dhoondhenge</p>

                <form onSubmit={submitForm}>
                    <div className="form-grid">
                        <div>
                            <label>Location (area)</label>
                            <select name="location" value={formData.location} onChange={updateForm}>
                                {areas.map((a) => (
                                    <option key={a} value={a}>{a}</option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label>Room type</label>
                            <select name="roomType" value={formData.roomType} onChange={updateForm}>
                                {roomTypes.map((t) => (
                                    <option key={t} value={t}>{t}</option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label>Minimum budget (Rs)</label>
                            <input type="number" name="budgetMin" placeholder="4000" value={formData.budgetMin} onChange={updateForm} />
                        </div>
                        <div>
                            <label>Maximum budget (Rs)</label>
                            <input type="number" name="budgetMax" placeholder="6000" value={formData.budgetMax} onChange={updateForm} />
                        </div>
                    </div>

                    <label>Minimum room size (sq ft)</label>
                    <input type="number" name="minRoomSize" placeholder="100" value={formData.minRoomSize} onChange={updateForm} />

                    <label>Zaroori facilities</label>
                    <div className="facility-grid">
                        {mustHaveFacilities.map((f) => (
                            <label key={f.name} className={formData[f.name] ? 'facility active' : 'facility'}>
                                <input type="checkbox" name={f.name} checked={formData[f.name]} onChange={updateForm} />
                                {f.label}
                            </label>
                        ))}
                    </div>

                    {error && <p className="msg msg-error">{error}</p>}
                    {success && <p className="msg msg-success">{success}</p>}

                    <button type="submit" className="btn btn-full">Preferences save karo</button>
                </form>
            </div>
        </div>
    )
}

export default RenterPreferences