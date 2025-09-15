// supabase/functions/process-nil-report/index.ts
import { serve } from 'https://deno.land/std@0.168.0/http/server.ts'
import { createClient } from 'https://esm.sh/@supabase/supabase-js'

const supabaseUrl = Deno.env.get('https://bfkxhkiufmtqlfrkoghc.supabase.co')!
const supabaseKey = Deno.env.get('SeyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJma3hoa2l1Zm10cWxmcmtvZ2hjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTI2MzM3MzcsImV4cCI6MjA2ODIwOTczN30.Eqd1Dlu9SeCwQAUTBaCagZ047SbEt2uc3jWyvn8LO5I')!
const googleApiKey = Deno.env.get('AIzaSyA-eOIl5NRe7Jju6uiGo1FvJpAWsNE_ZKY')!

const supabase = createClient(supabaseUrl, supabaseKey)

serve(async (req) => {
  try {
    const { email } = await req.json()
    if (!email) throw new Error('Missing email in request')

    // 1. Fetch quiz answers
    const { data: userData, error } = await supabase
      .from('quiz_results')
      .select('quiz_answers, school')
      .eq('email', email)
      .single()

    if (error || !userData) throw new Error('Could not fetch user quiz results')

    const { quiz_answers, school } = userData

    // 2. (Optional) Use quiz_answers to determine interest categories
    const interests = extractInterests(quiz_answers)

    // 3. Get businesses near the user’s school (assuming school is city or zip)
    const radius = 40000 // in meters (~25 miles)
    const placeType = 'store' // Change to 'gym', 'restaurant', etc., as needed

    const googleRes = await fetch(
      `https://maps.googleapis.com/maps/api/place/textsearch/json?query=${encodeURIComponent(
        interests[0]
      )}+near+${encodeURIComponent(
        school
      )}&radius=${radius}&key=${googleApiKey}`
    )
    const googleData = await googleRes.json()

    if (!googleData.results || googleData.status !== 'OK') {
      console.warn('Google API failed:', googleData.status)
    }

    // 4. Save report data to user record or send email (optional)
    return new Response(
      JSON.stringify({ message: 'Report generated', businesses: googleData.results.slice(0, 10) }),
      { status: 200 }
    )
  } catch (err) {
    console.error('Edge Function Error:', err)
    return new Response(JSON.stringify({ error: err.message }), { status: 500 })
  }
})

function extractInterests(quiz_answers: Record<string, any>): string[] {
  const rawInterests = Object.values(quiz_answers)
    .flatMap((a: any) => (Array.isArray(a) ? a.map((o) => o.text) : [a?.text]))
    .filter(Boolean)

  const topInterests = Array.from(new Set(rawInterests)).slice(0, 5)
  return topInterests.length ? topInterests : ['sports']
}
