const { SUPABASE_URL, SUPABASE_ANON_KEY } = window.APP_CONFIG
const supabaseClient = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY)

async function fetchFoods() {
    const { data, error } = await supabaseClient.from('foods').select('*').order('id', { ascending: true })
    if (error) { console.error(error) }
    else { console.log(data) }
}
fetchFoods()