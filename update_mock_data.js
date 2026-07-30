const { createClient } = require('@supabase/supabase-js')

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  console.error("Missing Supabase credentials in environment variables")
  process.exit(1)
}

const supabase = createClient(supabaseUrl, supabaseAnonKey)

async function updateMockData() {
  console.log("Fetching patients...")
  
  const { data: patients, error: patientError } = await supabase.from('patients').select('id')
  
  if (patientError) {
    console.error("Error fetching patients:", patientError)
    return
  }

  console.log(`Found ${patients ? patients.length : 0} patients. Updating data...`)

  if (patients && patients.length > 0) {
    for (const p of patients) {
      const pid = p.id
      console.log(`Updating patient: ${pid}`)
      
      // Update patients table
      const { error: updateError } = await supabase.from('patients')
        .update({
          blood_type: 'O+',
          allergies: 'dust, highly acidic food',
          gender: 'Female'
        })
        .eq('id', pid)

      if (updateError) {
        console.error(`Error updating patient table for ${pid}:`, updateError)
      }

      // Update user_profiles table gender
      const { error: profileError } = await supabase.from('user_profiles')
        .update({ gender: 'Female' })
        .eq('patient_id', pid)
        
      if (profileError) {
          console.error(`Error updating profile table for ${pid}:`, profileError)
      }

      // Update or Insert vitals
      const { data: vitalsData, error: vitalsCheckError } = await supabase.from('vitals').select('id').eq('patient_id', pid).limit(1)
      
      if (vitalsCheckError) {
          console.error(`Error checking vitals for ${pid}:`, vitalsCheckError)
      } else if (vitalsData && vitalsData.length > 0) {
        const vid = vitalsData[0].id
        await supabase.from('vitals').update({ weight: '55' }).eq('id', vid)
      } else {
        await supabase.from('vitals').insert({
          patient_id: pid,
          weight: '55',
          blood_pressure: '120/80',
          sugar_level: '95',
          temperature: '98.6',
          heart_rate: '72'
        })
      }
    }
  }
  
  console.log("Mock data update complete!")
}

updateMockData()
