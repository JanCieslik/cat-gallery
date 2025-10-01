export async function fetchCats() {
    const result = await fetch("https://api.thecatapi.com/v1/images/search?limit=6")
    return result.json()
}


