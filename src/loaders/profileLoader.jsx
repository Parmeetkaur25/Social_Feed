export async function profileLoader() {
    const response = await fetch(
         "https://dummyjson.com/users/1"
    );

    if (!response.ok) {
        throw new Error("Unable to fetch profile");
    }

    return response.json()
    
}