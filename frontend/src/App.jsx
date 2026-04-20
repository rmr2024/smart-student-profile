import { useState, useEffect } from 'react'
import { AnimatePresence } from 'framer-motion'
import { ProfileCard } from './components/ProfileCard'
import { EditForm } from './components/EditForm'
import { Skeleton } from './components/ui/skeleton'
import { Card, CardHeader, CardContent } from './components/ui/card'

const API_URL = 'http://localhost:5000/api'

function App() {
  const [student, setStudent] = useState(null)
  const [isEditing, setIsEditing] = useState(false)
  const [loading, setLoading] = useState(true)
  const [toast, setToast] = useState(null)

  useEffect(() => {
    fetchStudent()
  }, [])

  const fetchStudent = async () => {
    setLoading(true)
    try {
      const res = await fetch(`${API_URL}/student`)
      const data = await res.json()
      setStudent(data)
    } catch (error) {
      showToast('Failed to load student data', 'error')
    } finally {
      setLoading(false)
    }
  }

  const handleSave = async (updatedData) => {
    try {
      const res = await fetch(`${API_URL}/student`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedData)
      })
      
      if (res.ok) {
        await fetchStudent()
        setIsEditing(false)
        showToast('Profile updated successfully ✓', 'success')
      } else {
        showToast('Failed to update profile', 'error')
      }
    } catch (error) {
      showToast('Failed to update profile', 'error')
    }
  }

  const showToast = (message, type) => {
    setToast({ message, type })
    setTimeout(() => setToast(null), 3000)
  }

  if (loading) {
    return (
      <Card className="w-full max-w-[560px]">
        <CardHeader className="items-center">
          <Skeleton className="h-24 w-24 rounded-full mb-4" />
          <Skeleton className="h-10 w-64 mb-2" />
          <Skeleton className="h-6 w-32" />
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-3 gap-3 mb-6">
            <Skeleton className="h-20" />
            <Skeleton className="h-20" />
            <Skeleton className="h-20" />
          </div>
          <Skeleton className="h-32 mb-4" />
          <Skeleton className="h-12 w-full" />
        </CardContent>
      </Card>
    )
  }

  return (
    <>
      <AnimatePresence mode="wait">
        {!isEditing ? (
          <ProfileCard
            key="profile"
            student={student}
            onEdit={() => setIsEditing(true)}
          />
        ) : (
          <EditForm
            key="edit"
            student={student}
            onSave={handleSave}
            onCancel={() => setIsEditing(false)}
          />
        )}
      </AnimatePresence>

      {toast && (
        <div
          className={`fixed bottom-8 right-8 px-6 py-4 rounded-2xl shadow-lg font-semibold text-sm ${
            toast.type === 'success'
              ? 'bg-green-500 text-white'
              : 'bg-red-500 text-white'
          }`}
          style={{ animation: 'slideIn 0.3s ease' }}
        >
          {toast.message}
        </div>
      )}

      <style>{`
        @keyframes slideIn {
          from {
            transform: translateY(100%);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }
      `}</style>
    </>
  )
}

export default App
