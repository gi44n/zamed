import { useEffect, useState } from 'react'
import { 
  Box, 
  Alert, 
  CircularProgress 
} from '@mui/material'
import PrescriptionForm from '../components/Prescriptions/PrescriptionForm'
import { useAuth } from '../contexts/AuthContext'

export default function Dashboard() {
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const { user } = useAuth()

  useEffect(() => {
    const fetchPrescriptions = async () => {
      try {
        const response = await fetch('/api/prescriptions')
        if (!response.ok) throw new Error('Erro ao carregar prescrições')
        const data = await response.json()
        
        if (!Array.isArray(data)) {
          throw new Error('Formato inválido de dados recebidos')
        }
      } catch (err) {
        console.error('Erro no fetch:', err)
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchPrescriptions()
  }, [])

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
        <CircularProgress />
      </Box>
    )
  }

  return (
    <Box sx={{ p: 3 }}>
      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      <PrescriptionForm onNewPrescription={() => {}} />
    </Box>
  )
}
