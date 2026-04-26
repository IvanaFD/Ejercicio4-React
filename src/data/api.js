const API_KEY = import.meta.env.VITE_CAT_API_KEY
const BASE_URL = 'https://api.thecatapi.com/v1'

const headers = { 'x-api-key': API_KEY }

export async function getBreeds() {
    const res = await fetch(`${BASE_URL}/breeds`, { headers })
    if (!res.ok) throw new Error('Error al obtener las razas')
    return res.json()
}

export async function getBreedById(id) {
    const res = await fetch(`${BASE_URL}/breeds/${id}`, { headers })
    if (!res.ok) throw new Error('Error al obtener la raza')
    return res.json()
}

export function getBreedImageUrl(referenceImageId) {
    return `https://cdn2.thecatapi.com/images/${referenceImageId}.jpg`
}
