import { useState, useEffect, useCallback } from 'react'
import { supabase } from '../lib/supabase'

export function useSubmissions(userId) {
  const [submissions, setSubmissions] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const fetchSubmissions = useCallback(async () => {
    if (!userId) return
    setLoading(true)
    setError(null)
    try {
      const { data, error: fetchError } = await supabase
        .from('dsa_submissions')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false })

      if (fetchError) throw fetchError
      setSubmissions(data || [])
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [userId])

  useEffect(() => {
    fetchSubmissions()
  }, [fetchSubmissions])

  const addSubmission = async (formData, file) => {
    let screenshotUrl = null

    // Upload screenshot if provided
    if (file) {
      const fileExt = file.name.split('.').pop()
      const fileName = `${userId}/${Date.now()}.${fileExt}`
      const { error: uploadError } = await supabase.storage
        .from('dsa_screenshots')
        .upload(fileName, file, { upsert: false })

      if (uploadError) throw uploadError

      const { data: urlData } = supabase.storage
        .from('dsa_screenshots')
        .getPublicUrl(fileName)

      screenshotUrl = urlData.publicUrl
    }

    // Insert into DB
    const { data, error: insertError } = await supabase
      .from('dsa_submissions')
      .insert([
        {
          user_id: userId,
          title: formData.title,
          problem_url: formData.problemUrl,
          pattern: formData.pattern,
          difficulty: formData.difficulty,
          code: formData.code,
          screenshot_url: screenshotUrl,
        },
      ])
      .select()
      .single()

    if (insertError) throw insertError

    setSubmissions(prev => [data, ...prev])
    return data
  }

  const deleteSubmission = async (id) => {
    const { error: deleteError } = await supabase
      .from('dsa_submissions')
      .delete()
      .eq('id', id)

    if (deleteError) throw deleteError
    setSubmissions(prev => prev.filter(s => s.id !== id))
  }

  const stats = {
    total: submissions.length,
    easy: submissions.filter(s => s.difficulty === 'Easy').length,
    medium: submissions.filter(s => s.difficulty === 'Medium').length,
    hard: submissions.filter(s => s.difficulty === 'Hard').length,
    patterns: submissions.reduce((acc, s) => {
      acc[s.pattern] = (acc[s.pattern] || 0) + 1
      return acc
    }, {}),
  }

  return {
    submissions,
    loading,
    error,
    stats,
    addSubmission,
    deleteSubmission,
    refetch: fetchSubmissions,
  }
}
